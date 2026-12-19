// NTN 트랙: 검사를 마치고 공개한 단원만큼 목차 카드, 앞뒤 단원 링크, 홈의 진행 막대를 맞춥니다. 여러 번 돌려도 같습니다.
//   node _work/ntn-done.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const R = import.meta.dirname.replace(/\\/g, '/') + '/../study/';
const U = { 1: ['u01-overview', 'NTN이란 무엇인가'], 2: ['u02-architecture', '구조: 위성은 중계기인가 기지국인가'], 3: ['u03-channel', '위성 채널: 긴 지연과 큰 도플러'],
  4: ['u04-timing', '타이밍과 동기'], 5: ['u05-rach-mac', 'Random Access와 MAC 타이머'], 6: ['u06-harq-rlc-pdcp', 'HARQ · RLC · PDCP'],
  7: ['u07-idle-mobility', 'Idle / Inactive 이동성과 Paging'], 8: ['u08-connected-mobility', 'Connected 이동성'], 9: ['u09-network-procedures', '망 쪽 절차'],
  10: ['u10-iot-rf-releases', 'IoT NTN · RF · Release별 정리'] };
// 검사를 마치고 공개한 단원만 여기에 적습니다(쓰는 중인 파일은 세지 않음).
const DONE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const has = n => DONE.includes(n) && U[n] && existsSync(R + 'ntn/' + U[n][0] + '.html');
const rw = (f, fn) => { const a = readFileSync(f, 'utf8'), b = fn(a); if (a !== b) { writeFileSync(f, b); console.log('고침', f.split('/study/')[1]); } };

// 1. 목차 카드
rw(R + 'ntn/index.html', s => {
  for (let n = 1; n <= 10; n++) if (has(n))
    s = s.replace(new RegExp(`<div class="ch"><span class="badge">예정</span>(<div class="n">단원 ${n} · [\\s\\S]*?)</div>(\\s*\\n)`),
      (_, body, nl) => `<a class="ch ready" href="${U[n][0]}.html"><span class="badge">작성됨</span>${body}</a>${nl}`);
  return s;
});

// 2. 앞뒤 단원 링크 (공개되지 않은 단원으로 가는 칸은 글자로 둠)
for (let n = 1; n <= 10; n++) if (has(n)) rw(R + 'ntn/' + U[n][0] + '.html', s => {
  const i = s.lastIndexOf('<div class="pager">'), j = s.indexOf('</div>', i);
  let seg = s.slice(i, j);
  for (const [m, arrow] of [[n - 1, 'prev'], [n + 1, 'next']]) {
    if (!U[m]) continue;
    const [file, title] = U[m], word = arrow === 'prev' ? '이전' : '다음';
    const want = has(m) ? (arrow === 'prev' ? `<a href="${file}.html">← 단원 ${m} ${title}</a>` : `<a href="${file}.html">단원 ${m} ${title} →</a>`)
      : `<span class="src">${word}: 단원 ${m} ${title} (작성 중)</span>`;
    seg = seg.replace(new RegExp(`<a href="${file}\\.html">[^<]*</a>|<span class="src">${word}:[^<]*</span>`), want);
  }
  return s.slice(0, i) + seg + s.slice(j);
});

// 3. 홈의 진행 막대
const done = Object.keys(U).map(Number).filter(has);
rw(R + 'index.html', s => s.replace(/(<a class="track ntn"[\s\S]*?<div class="bar"><i style="width:)\d+(%"><\/i><\/div>\s*<div class="pg">)[^<]*/,
  (_, a, b) => `${a}${done.length * 10}${b}${done.length} / 10단원 작성됨${done.length < 10 ? ' · 작성됨: 단원 ' + done.join(', ') : ''}`));
console.log('작성됨', done.length, '/ 10');
