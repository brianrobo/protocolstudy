// 무선 10–15장: 있는 페이지만큼 목차 카드, 앞뒤 장 링크, 홈의 진행 막대를 맞춥니다. 여러 번 돌려도 같습니다.
//   node _work/radio-done.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const R = import.meta.dirname.replace(/\\/g, '/') + '/../study/';
const CH = { 9: ['ch09-henb', 'Home eNB'], 10: ['ch10-pws', 'Public Warning System'], 11: ['ch11-mbms', 'MBMS'], 12: ['ch12-ca', 'Carrier Aggregation'],
  13: ['ch13-relay', 'Relay'], 14: ['ch14-mdt', 'Minimization of Drive Test'], 15: ['ch15-eicic', 'eICIC'], 16: ['ch16-mtc', 'Machine Type Communication'] };
// 검사를 마치고 공개한 장만 여기에 적습니다(쓰는 중인 파일은 세지 않음).
const DONE = [9, 10, 11, 12, 13, 14, 15, 16];
const has = n => DONE.includes(n) && existsSync(R + 'radio/' + CH[n][0] + '.html');
const rw = (f, fn) => { const a = readFileSync(f, 'utf8'), b = fn(a); if (a !== b) { writeFileSync(f, b); console.log('고침', f.split('/study/')[1]); } };

// 1. 목차 카드
rw(R + 'radio/index.html', s => {
  for (let n = 10; n <= 16; n++) if (has(n))
    s = s.replace(new RegExp(`<div class="ch"><span class="badge">예정</span>(<div class="n">Chapter ${n} [\\s\\S]*?)</div>(\\s*\\n)`),
      (_, body, nl) => `<a class="ch ready" href="${CH[n][0]}.html"><span class="badge">작성됨</span>${body}</a>${nl}`);
  return s;
});

// 2. 앞뒤 장 링크 (pager의 둘째 칸)
for (let n = 9; n <= 15; n++) if (has(n)) rw(R + 'radio/' + CH[n][0] + '.html', s => {
  const i = s.lastIndexOf('<div class="pager">'), j = s.indexOf('</div>', i);
  const [file, title] = CH[n + 1];
  const want = has(n + 1) ? `<a href="${file}.html">Chapter ${n + 1} ${title} →</a>` : `<span class="src">다음: Chapter ${n + 1} ${title} (예정)</span>`;
  const seg = s.slice(i, j).replace(new RegExp(`<a href="${file}\\.html">[^<]*</a>|<span class="src">다음:[^<]*</span>`), want);
  return s.slice(0, i) + seg + s.slice(j);
});
// 앞 장이 아직 공개되지 않았으면 pager의 첫 칸을 글자로 둡니다.
for (let n = 10; n <= 16; n++) if (has(n)) rw(R + 'radio/' + CH[n][0] + '.html', s => {
  const i = s.lastIndexOf('<div class="pager">'), j = s.indexOf('</div>', i);
  const [file, title] = CH[n - 1];
  const want = has(n - 1) ? `<a href="${file}.html">← Chapter ${n - 1} ${title}</a>` : `<span class="src">이전: Chapter ${n - 1} ${title} (작성 중)</span>`;
  const seg = s.slice(i, j).replace(new RegExp(`<a href="${file}\\.html">[^<]*</a>|<span class="src">이전:[^<]*</span>`), want);
  return s.slice(0, i) + seg + s.slice(j);
});

// 3. 홈의 진행 막대
const done = [1, 2, 3, 4, 5, 6, 7, 8, 9].length + [10, 11, 12, 13, 14, 15, 16].filter(has).length;
const left = [10, 11, 12, 13, 14, 15, 16].filter(n => !has(n));
rw(R + 'index.html', s => s.replace(/(<a class="track radio"[\s\S]*?<div class="bar"><i style="width:)\d+(%"><\/i><\/div>\s*<div class="pg">)[^<]*/,
  (_, a, b) => `${a}${Math.round(done / 16 * 100)}${b}${done} / 16장 작성됨${left.length ? ' · 남은 장: ' + left.join(', ') + '장' : ''}`));
console.log('작성됨', done, '/ 16');
