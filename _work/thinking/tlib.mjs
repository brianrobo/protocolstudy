// Critical Thinking 트랙(study/thinking/)의 장을 조립하는 도우미.
// 그림 함수(T, M, B, R, A, an, dot, fig, h2)는 네트워크 공학의 nlib.mjs 것을 그대로 씁니다.
export { C, T, M, B, R, A, an, dot, fig, h2 } from '../neteng/nlib.mjs';

// 책: Browne · Keeley, Asking the Right Questions 8판. PDF 쪽 = 책 쪽 + 14 (1장부터 끝까지 같음)
const PDF = '../../Asking%20the%20Right%20Questions%208th%20ed%20(Browne,%20Keeley).pdf';
export const OFFSET = 14;
export const pg = (p, label) => `<a href="${PDF}#page=${p + OFFSET}">${label || 'p.' + p}</a>`;
// 트랙 전체의 비유: 중고차 매장
export const EMOJI = '🚗';

export const book = (p, label, html) => `<div class="block book"><span class="tag">📖 책 내용 · ${pg(p, label)}</span>\n${html}\n</div>\n`;
// 책의 짧은 원문 인용 (영어 그대로, 쪽 표기)
export const quote = (text, p) => `<blockquote class="spec-quote">${text}\n<span class="cite">— Browne · Keeley, <i>Asking the Right Questions</i> 8판 · ${pg(p)}</span></blockquote>`;
export const ana = (t, html) => `<div class="block analogy"><span class="tag">${EMOJI} 일상 비유 — ${t}</span>\n${html}\n</div>\n`;
export const eng = (items) => `<div class="block ref"><span class="tag">📚 엔지니어의 일에서는</span>\n<ul>\n${items.map(s => '  <li>' + s + '</li>').join('\n')}\n</ul>\n<p class="src">이 블록은 책에 없습니다. 책의 질문을 기술 문서, 측정, 설계 검토에 옮겨 본 <b>이 노트의 풀이</b>입니다.</p>\n</div>\n`;
export const note = s => `<p class="src"><b>이 노트의 풀이</b>: ${s}</p>`;
export const why = (o) => `<div class="block why"><span class="tag">🤔 왜 그럴까, 정말 그럴까 — ${o.t}</span>
<p class="q">Q. ${o.q}</p>
${o.h}
${o.fig}
<ul class="think">
${o.think.map(s => `  <li>${s}</li>`).join('\n')}
</ul>
<p class="basis"><b>근거</b>: ${o.basis}</p>
</div>\n`;
const NE = { 2: '자원과 제약', 3: 'Bottleneck', 4: 'Statistical Multiplexing', 5: 'Batching', 6: 'Common Case', 7: 'Hierarchy', 8: 'Indirection', 9: 'Randomization', 10: 'Soft State', 11: 'Hysteresis', 12: 'Data와 Control의 분리', 13: 'Extensibility' };
// ne: 네트워크 공학 6장의 절 번호. 맞는 기법이 없으면 뺍니다(억지로 잇지 않음).
export const trade = (o) => `<div class="block trade"><span class="tag">⚖️ 무엇이 모자라서 무엇을 내줬나 — ${o.t}</span>
<div class="swap">
  <div class="lack"><b>모자란 것 (bottleneck)</b>${o.lack}</div>
  <div class="spare"><b>남는 것</b>${o.spare}</div>
  <div class="tech"><b>맞바꾼 방법</b>${o.tech}${o.ne ? ` <a class="xlink to-neteng" href="../neteng/ch06-system-design.html#s6-${o.ne}">🧭 6.${o.ne}절 ${NE[o.ne]}</a>` : ''}</div>
  <div class="paid"><b>치른 값 → 새 bottleneck</b>${o.paid}</div>
</div>
<div class="gauge">
${o.g.map(([k, s, a, b]) => `  <div class="${k}"><span>${s}</span><div class="g"><i style="--from:${a}%;--to:${b}%"></i></div></div>`).join('\n')}
</div>
<p class="gauge-note">움직이는 막대: ${o.note}</p>
<p>${o.h}</p>
<p class="basis"><b>근거</b>: ${o.basis}</p>
</div>\n`;
export const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
// 다른 트랙으로 가는 링크
export const x = (track, href, label) => `<a class="xlink to-${track}" href="../${track}/${href}">${label}</a>`;
