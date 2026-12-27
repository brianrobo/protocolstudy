// node _work/thinking/ch01build.mjs  → study/thinking/ch01-benefit.html
import { writeFileSync } from 'node:fs';
import { pg, q } from './tlib.mjs';
const { PA } = await import('./ch01a.mjs');
const { PB } = await import('./ch01b.mjs');
const toc = [['1.1', '의견은 넘치고, 전문가도 서로 다르다'], ['1.2', 'Sponge와 Panning for Gold'], ['1.3', '글 한 편에 던진 여덟 질문'], ['1.4', '"정답"이라는 신화'], ['1.5', 'Thinking and Feeling'], ['1.6', '"Who Cares?"'], ['1.7', 'Weak-Sense와 Strong-Sense'], ['1.8', '새 답을 입어 보기, 연습'], ['1.9', '열한 가지 질문']];
const BOOK = '../../Asking%20the%20Right%20Questions%208th%20ed%20(Browne,%20Keeley).pdf';
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.1 The Benefit of Asking the Right Questions — Critical Thinking 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← Critical Thinking 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 1 · 책 p.1–13</div>
  <h1>The Benefit of Asking the Right Questions — 받아들이기 전에 묻는다</h1>
  <p>책의 첫 장은 질문을 하나도 가르치지 않습니다. 대신 <b>왜 물어야 하는지</b>와 <b>어떤 마음으로 물어야 하는지</b>를 정합니다. 의견은 넘치고 전문가끼리도 갈립니다. 그대로 받아들이면(sponge) 마지막에 들은 말을 믿게 됩니다. 물으며 읽으면(panning for gold) 내가 고릅니다. 다만 정답은 드물고, 감정은 먼저 나서며, 시간은 모자랍니다. 그리고 가장 어려운 것은 같은 질문을 <b>내 믿음에도</b> 던지는 일입니다. 이 장의 비유는 트랙 전체와 같은 <b>중고차 매장</b>입니다. 시작하기 전에 <a href="index.html#start">목차 맨 위의 짧은 영상</a>을 먼저 보기를 권합니다.</p>
  <div class="legend">
    <span class="l-book">📖 책 내용</span>
    <span class="l-why">🤔 왜 그럴까, 정말 그럴까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🚗 일상 비유</span>
    <span class="l-ref">📚 엔지니어의 일에서는</span>
  </div>
</header>

<div class="block spec" style="margin-top:0"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="${BOOK}#page=15">Browne · Keeley, <i>Asking the Right Questions</i> 8판 1장</a></td><td>The Benefit of Asking the Right Questions, p.1–13 (PDF 15–27쪽)</td><td>이 장의 <b>교재</b>입니다. "p.N"은 책 쪽이고 링크는 PDF의 N+14쪽으로 갑니다.</td></tr>
  <tr><td><a href="../neteng/ch06-system-design.html">🧭 네트워크 공학 6장 System Design</a></td><td>자원과 제약, bottleneck, soft state</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
  <tr><td>이 사이트의 다른 노트</td><td>책의 설명을 spec 원문과 맞춰 본 절들</td><td>📚 블록에서 "실제로 물어본 예"로 가리킵니다.</td></tr>
</table>
<p class="src">책의 절은 열넷이고 이 노트는 아홉 절로 묶었습니다(1.1은 책의 처음 두 절, 1.3은 예와 그 뒤의 한 절, 1.8은 뒤쪽 네 절). 책의 예문(총기 규제에 대한 글)은 옮겨 싣지 않고 요지만 적었습니다. 영어 원문 인용은 책의 Attention 상자와 짧은 문장 몇 개뿐입니다. 🤔, ⚖️, 🚗, 📚 블록은 책에 없는 이 노트의 풀이이고, 블록마다 근거 줄에서 책에 있는 것과 아닌 것을 나눠 적었습니다.</p>
</div>
`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">1장을 한 문단으로</b>
  전문가의 판단도 서로 같지 않으므로, 어느 의견을 내 것으로 할지는 읽는 사람이 정해야 합니다. 책이 말하는 <b>critical thinking</b>은 서로 이어진 질문 한 벌을 <b>알고</b>, 알맞은 때에 <b>묻고 답할 수 있고</b>, 그렇게 <b>하고 싶어 하는</b> 것입니다. 읽는 방식은 둘입니다. <b>sponge</b>는 받아들여 지식의 바탕을 쌓지만 무엇을 믿을지 가릴 방법이 없고, <b>panning for gold</b>는 물으며 읽어 내 결론을 세웁니다. 둘은 서로를 채웁니다. 사람의 행동에 대한 질문에는 <b>정답이 드물고</b> 가장 좋은 답도 확률적이지만, 그래도 정하고 움직여야 하며 더 나은 답은 있습니다. 감정은 없애는 것이 아니라 <b>추론 뒤로</b> 옮깁니다. 시간이 귀하므로 따지기 전에 <b>"Who cares?"</b>를 묻습니다. 같은 기술을 내 믿음을 지키는 데만 쓰면 <b>weak-sense</b>, 내 믿음을 포함한 모든 주장에 쓰면 <b>strong-sense</b>입니다. 이 기술은 읽어서가 아니라 <b>연습</b>으로 익히고, 책은 그것을 질문 <b>열한 개</b>로 가르칩니다.
</div>

${q('Q1. 책이 말하는 critical thinking의 세 차원은?', `서로 이어진 critical question 한 벌에 대한 <b>awareness</b>(앎), 알맞은 때에 그것을 묻고 답하는 <b>ability</b>(솜씨), 그것을 적극적으로 쓰려는 <b>desire</b>(마음)입니다(${pg(2)}, Attention 상자는 ${pg(3)}).`)}
${q('Q2. sponge 방식의 장점 둘과 약점 하나는?', `장점: 많이 받아들일수록 복잡한 것을 이해할 바탕이 생깁니다. 비교적 수동적이어서 빠르고 쉽습니다. 약점: 무엇을 믿고 무엇을 버릴지 정할 방법이 없어, 늘 이 방식으로만 읽으면 마지막에 읽은 것을 믿게 됩니다(${pg(3)}).`)}
${q('Q3. "나는 지금 panning for gold로 읽고 있나"를 점검하는 네 질문은?', `누군가 내게 무엇을 믿게 하려는 까닭을 물었나. 문제가 될 만한 곳을 생각하며 적었나. 들은 말을 평가했나. 그 주제에 대해 내 결론을 세웠나(Exhibit 1.1, ${pg(4)}).`)}
${q('Q4. 책이 총기 규제 글에 던진 여덟 질문은 범죄학 지식이 있어야 던질 수 있나?', `아닙니다. 책은 critical question의 큰 장점이 주제를 잘 몰라도 물을 수 있는 것이라고 적습니다(${pg(7)}). 여덟 질문은 낱말의 뜻, 연구의 표본, 숫자의 근거, 빠진 정보, 유명인의 전문성을 묻습니다(${pg(6)}). 이 질문들이 주제가 아니라 주장의 짜임을 묻는다는 설명은 이 노트의 풀이입니다.`)}
${q('Q5. 사람의 행동에 대한 질문에서 "정답"에 닿기 어려운 까닭 둘은?', `원인이 너무 얽혀 있어 똑똑한 짐작을 넘기 어렵습니다. 그리고 우리가 그 답에 마음을 쓰기 때문에 믿고 싶은 것과 맞는 설명을 반기고 맞지 않는 주장에는 버팁니다(${pg(7)}–${pg(8, '8')}). 그래서 가장 좋은 답도 확률적입니다.`)}
${q('Q6. 책은 감정을 어떻게 하라고 하나?', `없애라고 하지 않습니다. 알아차리고, 할 수 있는 만큼, 잠시 선반에 올려 두라고 합니다. 감정은 입장을 받아들이거나 물리치는 첫째 근거가 되어서는 안 되고, 추론이 이루어진 뒤에 가장 세야 합니다. critical thinker는 기계가 아니며 많은 쟁점에 깊이 마음을 씁니다(${pg(9)}).`)}
${q('Q7. "Who cares?"는 언제, 왜 묻나?', `쟁점을 따지는 데 시간을 들이기 <b>전에</b> 묻습니다. 시간이 귀하기 때문입니다. 나와 내 공동체에 미치는 결과가 작은 쟁점에는 시간과 힘을 덜 씁니다(${pg(9)}).`)}
${q('Q8. weak-sense와 strong-sense의 차이는? strong-sense는 처음 믿음을 버리게 하나?', `weak-sense는 critical thinking을 지금의 내 믿음을 지키는 데 쓰는 것이고, strong-sense는 같은 기술을 모든 주장과 믿음, 특히 내 것을 평가하는 데 쓰는 것입니다. strong-sense가 처음 믿음을 꼭 버리게 하는 것은 아닙니다. 따져 본 결과 처음 믿음이 더 단단해지기도 합니다(${pg(10)}).`)}
${q('Q9. 질문은 열한 개인데 책은 왜 14장인가?', `1장은 머리말이고, 일곱째 질문(증거는 얼마나 좋은가)이 8장과 9장 두 장에 걸치고, 14장은 복습이기 때문입니다. 열한 질문의 목록은 ${pg(13)}에 있고, 장과의 대응은 책의 차례에서 읽은 것입니다.`)}
${q('Q10. (써 보기) "새 안테나를 단 기지국 대부분에서 속도가 크게 올랐다. 그러니 모든 기지국에 달아야 한다." 이 주장에 질문 셋을 던져 보세요.', `답은 하나가 아닙니다. 예를 들면: "대부분"은 몇 곳 가운데 몇 곳인가, "크게"는 몇 %인가(셋째 질문). 속도는 언제, 어떤 부하에서, 몇 번 쟀나(일곱째 질문). 같은 때에 바뀐 다른 것은 없었나(여덟째 질문). 오르지 않은 곳은 어떤 곳이었나, 드는 값은 얼마인가(열째 질문). 전부 달기와 안 달기 말고 일부에만 다는 길은 없나(열한째 질문). 이 문제와 답의 예는 책이 아니라 이 노트가 지은 것입니다.`)}

<div class="pager">
  <a href="index.html">← Critical Thinking 목차</a>
  <a href="ch02-issue-conclusion.html">2장 What Are the Issue and the Conclusion? →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + sum;
writeFileSync(new URL('../../study/thinking/ch01-benefit.html', import.meta.url), all);
console.log('written', all.length);
