// 2장을 목차와 1장 pager에 잇습니다 (다시 돌려도 같음)
import { readFileSync, writeFileSync } from 'node:fs';
const R = (f, a, b) => { const u = new URL(f, import.meta.url); let s = readFileSync(u, 'utf8'); if (s.includes(b)) return console.log('이미 됨', f); if (!s.includes(a)) throw new Error('없음: ' + f); writeFileSync(u, s.replace(a, b)); console.log('고침', f); };
R('../../study/thinking/index.html',
  `<div class="ch"><span class="badge">예정</span><div class="n">2장 · p.15–23</div><div class="t">What Are the Issue and the Conclusion?</div><div class="s">issue의 두 종류 · issue 찾기 · 결론 찾기와 그 단서 · 내 글에 쓰기</div></div>`,
  `<a class="ch ready" href="ch02-issue-conclusion.html"><span class="badge">작성됨</span><div class="n">2장 · p.15–23</div><div class="t">What Are the Issue and the Conclusion?</div><div class="s">descriptive와 prescriptive · issue 찾기 · This because of that · conclusion을 찾는 여섯 단서 · 내 글에 쓰기 · 써 보기 다섯 문제</div><div class="x">↔ 모든 노트의 🤔 블록 (답에서 질문을 되찾기)</div></a>`);
R('./ch01build.mjs',
  `<span class="src">다음: 2장 What Are the Issue and the Conclusion? (예정)</span>`,
  `<a href="ch02-issue-conclusion.html">2장 What Are the Issue and the Conclusion? →</a>`);
