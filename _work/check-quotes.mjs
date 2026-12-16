// spec 인용 검사:  node _work/check-quotes.mjs security/ch07-aka.html
//   blockquote.spec-quote 안의 영어 문장이 cite가 가리키는 PDF 쪽(앞뒤 1쪽 포함)의 텍스트에 정말 있는지 봅니다.
//   "…"(생략)로 나눈 조각마다 확인. 표·그림에서 옮긴 글은 NOT FOUND가 나올 수 있으니 눈으로 봅니다.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, basename } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const norm = s => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/[‘’“”"'`]/g, '').replace(/[‐‑–—−\u00ad-]/g, '').replace(/[•·\uf0b7]/g, '').replace(/\s+/g, '').toLowerCase();
const cache = {}; let total = 0, bad = 0;
for (const p of process.argv.slice(2)) {
  const html = readFileSync(resolve(root, 'study', p), 'utf8');
  for (const m of html.matchAll(/<blockquote class="spec-quote"[^>]*>([\s\S]*?)<\/blockquote>/g)) {
    const i = m[1].indexOf('class="cite"'), q = i < 0 ? m[1] : m[1].slice(0, m[1].lastIndexOf('<', i)), cite = i < 0 ? '' : m[1].slice(i);
    const links = [...cite.matchAll(/href="([^"]+\.pdf)#page=(\d+)"/g)];
    if (!links.length) { console.log(`NO CITE PAGE  "${q.replace(/\s+/g, ' ').trim().slice(0, 70)}"`); total++; bad++; continue; }
    let text = '';
    for (const l of links) { const t = resolve(root, 'specs/_text', basename(decodeURIComponent(l[1])).replace(/\.pdf$/, '.txt')); if (!existsSync(t)) { console.log('no text for ' + l[1]); continue; } const pg = cache[t] ??= readFileSync(t, 'utf8').split('\f'); const n = +l[2]; text += norm(pg.slice(Math.max(0, n - 2), n + 1).map(x => x.split('\n').filter(y => !/^\s*(ETSI\s*$|3GPP TS .*Release|ETSI TS 1)/.test(y)).join(' ')).join(' ')); }
    for (const part of q.split(/…|\.\.\.|\[[^\]]*\]/)) { const n = norm(part); if (n.length < 12) continue; total++; if (!text.includes(n)) { bad++; console.log(`NOT FOUND  ${links.map(l => basename(l[1]) + ' p' + l[2]).join(' / ')}  "${part.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 110)}"`); } }
  }
}
console.log(`${total - bad} / ${total} quote parts found`);
