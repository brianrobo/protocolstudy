// 보안 장이 생길 때마다:  node _work/publish-security.mjs
// 있는 ch*.html을 보고 목차 카드, 홈 진행률, 홈 "만나는 곳" 표, 아직 안 이어진 data-to 링크를 갱신합니다. 여러 번 돌려도 같습니다.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const root = resolve(import.meta.dirname, '../study');
const F = { 1: 'ch02-background.html#s1', 2: 'ch02-background.html', 3: 'ch03-gsm.html', 4: 'ch04-umts.html', 5: 'ch05-wlan.html', 6: 'ch06-architecture.html', 7: 'ch07-aka.html', 8: 'ch08-protection.html', 9: 'ch09-mobility.html', 10: 'ch10-algorithms.html', 11: 'ch11-interworking.html', 12: 'ch12-volte.html', 13: 'ch13-henb.html', 14: 'ch14-relay.html', 15: 'ch15-mtc.html', 16: 'ch16-future.html' };
// 명령줄로 준 장만 공개: node _work/publish-security.mjs 6 7   (이미 '작성됨'인 장은 유지)
const want = process.argv.slice(2).map(Number);
let idx = readFileSync(resolve(root, 'security/index.html'), 'utf8');
for (const n of want) {
  if (!existsSync(resolve(root, 'security', F[n].split('#')[0]))) throw new Error('no file for ch' + n);
  idx = idx.replace(new RegExp(`<div class="ch"><span class="badge">예정</span>(<div class="n">Chapter ${n} · [\\s\\S]*?)</div>(\\r?\\n)`), (m, a, nl) => `<a class="ch ready" href="${F[n]}"><span class="badge">작성됨</span>${a}</a>${nl}`);
}
writeFileSync(resolve(root, 'security/index.html'), idx);
const done = [...idx.matchAll(/class="ch ready"[\s\S]*?Chapter (\d+) ·/g)].map(m => +m[1]);
let hub = readFileSync(resolve(root, 'index.html'), 'utf8');
hub = hub.replace(/(href="security\/index\.html">[\s\S]*?<i style="width:)\d+(%"><\/i><\/div>\s*<div class="pg">)[^<]*/, (m, a, b) => `${a}${Math.round(done.length / 16 * 100)}${b}${done.length} / 16장 작성됨${done.length === 16 ? ' · 완료' : ' · ' + done.join(', ') + '장'}`);
const link = (from, n, id, text) => { const f = F[n].split('#')[0]; if (!done.includes(n)) return; const s = readFileSync(resolve(root, 'security', f), 'utf8'); if (id && !s.includes(`id="${id}"`)) { console.log('anchor missing', f, id); return; } hub = hub.replace(from, () => from.replace(text, `<a href="security/${f}${id ? '#' + id : ''}">${text}</a>`)); };
link('<td>6장 EPS Security Architecture</td>', 6, '', '6장'); link('<td>7.1 Identification</td>', 7, 's7-1', '7.1'); link('<td>7.2 EPS AKA ·', 7, 's7-2', '7.2'); link('· 7.3 Key Hierarchy</td>', 7, 's7-3', '7.3');
link('<td>8.2 NAS ·', 8, 's8-2', '8.2'); link('· 8.3 AS 보호</td>', 8, 's8-3', '8.3'); link('<td>8.3.2 ·', 8, 's8-3-2', '8.3.2'); link('· 10장 알고리즘', 10, '', '10장'); link('<td>9.4 Handover ·', 9, 's9-4', '9.4'); link('· 8.3.3 Re-establishment', 8, 's8-3-3', '8.3.3');
link('<td>11.1 Interworking', 11, 's11-1', '11.1'); link('<td>12장 ·', 12, '', '12장'); link(' · 13장 · 14장 ·', 13, '', '13장'); link('</a> · 14장 ·', 14, '', '14장'); link(' · 15장</td>', 15, '', '15장');
writeFileSync(resolve(root, 'index.html'), hub);
// 공개된 장(과 다른 트랙)의 data-to만 잇기: 아직 공개 안 한 초안으로는 잇지 않음
for (const n of done) { const p = resolve(root, 'security', F[n].split('#')[0]); let s = readFileSync(p, 'utf8'), c = 0, left = new Set(); s = s.replace(/<a ([^>]*?)data-to="([^"]+)"/g, (m, a, t) => { const [f, h] = t.split('#'), ready = done.some(k => F[k].split('#')[0] === f) || f === 'index.html'; if (!ready) return m; if (h && !readFileSync(resolve(root, 'security', f), 'utf8').includes(`id="${h}"`)) { left.add(t); return m; } c++; return `<a ${a}href="${t}"`; }); if (c) writeFileSync(p, s); if (c || left.size) console.log(F[n], 'wired', c, 'anchor missing:', [...left].join(', ') || '-'); }
console.log('done chapters:', done.join(', '));
console.log(execFileSync('node', [resolve(import.meta.dirname, 'check-page.mjs'), 'index.html', 'security/index.html', ...new Set(done.map(n => 'security/' + F[n].split('#')[0]))], { encoding: 'utf8' }));
