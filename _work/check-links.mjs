// 한 페이지의 내부 링크와 #anchor가 실제로 있는지 확인:  node _work/check-links.mjs neteng/ch11-routing.html
import { readFileSync, existsSync } from 'node:fs'; import { resolve, dirname } from 'node:path';
const root = resolve(import.meta.dirname, '../study'), page = process.argv[2], file = resolve(root, page), html = readFileSync(file, 'utf8');
const ids = h => new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); const cache = {}; let bad = 0, n = 0;
for (const m of html.matchAll(/href="([^"]+)"/g)) { const u = m[1]; if (/^(https?:|mailto:)/.test(u) || u.startsWith('../assets')) continue; n++;
  const [p, a] = u.split('#'); const f = p ? resolve(dirname(file), decodeURIComponent(p)) : file;
  if (!existsSync(f)) { console.log('파일 없음', u); bad++; continue; }
  if (a && f.endsWith('.html')) { cache[f] ??= ids(readFileSync(f, 'utf8')); if (!cache[f].has(a)) { console.log('anchor 없음', u); bad++; } } }
console.log(bad ? `문제 ${bad}건` : `ok 내부 링크 ${n}개`);
const ext = [...new Set([...html.matchAll(/href="(https?:[^"#]+)/g)].map(m => m[1]))]; console.log('외부 주소 ' + ext.length + '종'); if (process.argv[3]) ext.forEach(u => console.log(' ', u));
