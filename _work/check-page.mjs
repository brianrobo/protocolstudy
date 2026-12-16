// 페이지 검사:  node _work/check-page.mjs security/ch07-aka.html [...]      (study/ 기준 경로, 없으면 전체)
//   태그 짝, 중복 id, 끊긴 링크(절 id까지), <text> 안 HTML, 블록 개수를 봅니다.
// 아직 없는 장으로 가는 링크:  <a class="xlink to-security" data-to="ch09-mobility.html#s9-4">🔐 …</a> 로 적어 두면
//   node _work/check-page.mjs --wire   가 대상(파일+id)이 생긴 것부터 href로 바꿔 줍니다.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
const root = resolve(import.meta.dirname, '../study'), args = process.argv.slice(2), wire = args.includes('--wire');
let pages = args.filter(a => !a.startsWith('--'));
if (!pages.length) pages = readdirSync(root, { recursive: true }).map(f => String(f).replace(/\\/g, '/')).filter(f => f.endsWith('.html') && !/\/_/.test(f)).sort();
const ids = p => { try { return new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); } catch { return null; } };
let fail = 0;
for (const p of pages) {
  const file = resolve(root, p); let s = readFileSync(file, 'utf8'); const err = [], warn = [];
  const ok = t => { const [f, h] = t.split('#'); const tf = f ? resolve(dirname(file), decodeURIComponent(f)) : file; if (!existsSync(tf)) return false; return !h || !/\.html$/.test(tf) || ids(tf).has(h); };
  if (wire) { let n = 0; s = s.replace(/<a ([^>]*?)data-to="([^"]+)"/g, (m, a, t) => ok(t) ? (n++, `<a ${a}href="${t}"`) : m); if (n) { writeFileSync(file, s); console.log(`wired ${n} links in ${p}`); } }
  const body = s.replace(/<!--[\s\S]*?-->/g, ''), stack = [], voids = /^(meta|link|br|hr|img|input|col|wbr)$/;
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|[^">])*?)(\/?)>/g)) { const t = m[2]; if (m[4] || voids.test(t)) continue; if (!m[1]) stack.push(t); else { const top = stack.pop(); if (top !== t) { err.push(`tag mismatch <${top}> closed by </${t}> near "${body.slice(m.index - 60, m.index).replace(/\s+/g, ' ')}"`); break; } } }
  if (stack.length) err.push('unclosed: ' + stack.slice(-5).join(','));
  const seen = {}; for (const m of body.matchAll(/\sid="([^"]+)"/g)) seen[m[1]] = (seen[m[1]] || 0) + 1;
  for (const k in seen) if (seen[k] > 1) err.push('dup id ' + k);
  for (const m of body.matchAll(/href="([^"]+)"/g)) { if (/^(https?:|mailto:)/.test(m[1])) continue; if (/\.pdf/.test(m[1])) { if (!existsSync(resolve(dirname(file), decodeURIComponent(m[1].split('#')[0])))) err.push('missing pdf ' + m[1]); continue; } if (!ok(m[1])) err.push('bad link ' + m[1]); }
  for (const m of body.matchAll(/data-to="([^"]+)"/g)) warn.push('pending ' + m[1]);
  for (const m of body.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)) if (/<(?!\/?(tspan|animate|animateTransform|animateMotion|set|title)\b)/.test(m[1])) err.push('html in <text>: ' + m[1].slice(0, 50));
  const c = k => (body.match(new RegExp(`class="block ${k}"`, 'g')) || []).length, svgs = body.split('<svg').slice(1).map(x => x.split('</svg>')[0]);
  console.log(`${err.length ? 'FAIL' : 'ok  '} ${p} | book ${c('book')} why ${c('why')} trade ${c('trade')} analogy ${c('analogy')} attack ${c('attack')} ref ${c('ref')} spec ${c('spec')} | basis ${(body.match(/class="basis"/g) || []).length} | svg ${svgs.length} (animated ${svgs.filter(x => /<animate/.test(x)).length}) | quiz ${(body.match(/class="quiz"/g) || []).length} | 확인하지 못함 ${(body.match(/확인하지 못함/g) || []).length}`);
  err.slice(0, 12).forEach(e => console.log('     ' + e)); if (warn.length) console.log('     ' + warn.length + ' pending links: ' + [...new Set(warn.map(w => w.slice(8)))].slice(0, 12).join(', ')); fail += err.length;
}
process.exit(fail ? 1 : 0);
