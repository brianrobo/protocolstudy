// node _work/thinking/ch02build.mjs  → study/thinking/ch02-issue-conclusion.html
import { writeFileSync } from 'node:fs';
import { pg, q } from './tlib.mjs';
const { PA } = await import('./ch02a.mjs');
const { PB } = await import('./ch02b.mjs');
const toc = [['2.1', '평가하기 전에 먼저 찾는다'], ['2.2', 'Issue의 두 종류'], ['2.3', 'Issue 찾기'], ['2.4', 'Conclusion이란'], ['2.5', 'Conclusion을 찾는 여섯 단서'], ['2.6', '내 글에서는'], ['2.7', '써 보기 — 연습 문제']];
const BOOK = '../../Asking%20the%20Right%20Questions%208th%20ed%20(Browne,%20Keeley).pdf';
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.2 What Are the Issue and the Conclusion? — Critical Thinking 학습 노트</title>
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
  <div class="kicker">CHAPTER 2 · 책 p.15–23 · 첫째 질문</div>
  <h1>What Are the Issue and the Conclusion? — 무엇을 묻고, 무엇을 믿으라는 글인가</h1>
  <p>열한 질문의 첫째입니다. 평가는 그다음 일이고, 먼저 <b>평가할 것을 찾습니다</b>. 글이 답하려는 질문이 <b>issue</b>이고, 글쓴이가 내게 받아들이게 하려는 답이 <b>conclusion</b>입니다. issue는 "어떠한가"를 묻는 descriptive와 "어떠해야 하나"를 묻는 prescriptive로 나뉩니다. conclusion은 다른 진술이 받치고 있는 진술이고, 받침이 없으면 mere opinion입니다. 책은 conclusion을 찾는 단서 여섯을 주고, 같은 것을 내 글에도 쓰라고 합니다. 비유는 1장과 같은 <b>중고차 매장</b>입니다. 판매자의 긴 말에서 "그래서 권하는 것이 무엇인가"를 찾습니다.</p>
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
  <tr><td><a href="${BOOK}#page=29">Browne · Keeley, <i>Asking the Right Questions</i> 8판 2장</a></td><td>What Are the Issue and the Conclusion?, p.15–23 (PDF 29–37쪽)</td><td>이 장의 <b>교재</b>입니다. "p.N"은 책 쪽이고 링크는 PDF의 N+14쪽으로 갑니다.</td></tr>
  <tr><td><a href="ch01-benefit.html">🔍 1장 The Benefit of Asking the Right Questions</a></td><td>strong-sense, 감정의 자리, 열한 질문의 지도</td><td>이 장의 🤔 블록이 기대는 곳입니다.</td></tr>
  <tr><td><a href="../neteng/ch06-system-design.html">🧭 네트워크 공학 6장 System Design</a></td><td>자원과 제약, common case</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
  <tr><td><a href="https://www.3gpp.org/specifications-technologies/specifications-by-series/change-requests" target="_blank" rel="noopener">3GPP, Change Requests 안내</a></td><td>change request의 표지가 적는 것</td><td>2.4절의 📚 블록에서 한 문장을 빌렸습니다(2026-12-27에 읽음).</td></tr>
</table>
<p class="src">책의 절은 여섯(머리말, Kinds of Issues, Searching for the Issue, Searching for the Conclusion, Clues to Discovery, Your Own Writing and Speaking)에 연습 문제가 붙어 있고, 이 노트는 그대로 일곱 절로 적었습니다. 책의 예문과 연습 지문은 옮겨 싣지 않고 요지만 적었습니다. 영어 원문 인용은 책의 Attention 상자 넷과 짧은 문장 하나, indicator word의 목록입니다. 2.7절의 "써 보기" 다섯 문제는 책이 아니라 이 노트가 지은 것입니다. 🤔, ⚖️, 🚗, 📚 블록은 책에 없는 이 노트의 풀이이고, 블록마다 근거 줄에서 책에 있는 것과 아닌 것을 나눠 적었습니다.</p>
</div>
`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">2장을 한 문단으로</b>
  남의 추론을 평가하려면 먼저 찾아야 합니다. 찾지 않으면 이미지와 말투에 반응하게 되고, 상대가 전하려던 것의 뒤틀린 판을 평가하게 됩니다. <b>issue</b>는 그 글을 낳은 질문이나 논쟁이고, <b>conclusion</b>은 글쓴이가 내게 받아들이게 하려는 메시지입니다. issue에는 세상이 어떠한가를 묻는 <b>descriptive</b>와 어떠해야 하나를 묻는 <b>prescriptive</b>가 있고, 어느 쪽이냐에 따라 뒤의 평가가 달라집니다. issue는 제목과 첫머리에 드러나 있기도 하고, 드러나 있지 않으면 "글쓴이가 무엇에 반응하고 있나"와 글쓴이의 배경에서 미루어 찾습니다. 가장 확실한 길은 conclusion을 먼저 찾는 것입니다. 설득하는 글의 뼈대는 <b>This because of that</b>이고, 받쳐지는 쪽이 conclusion입니다. 받침이 없는 주장은 conclusion이 아니라 <b>mere opinion</b>입니다. conclusion을 찾는 단서는 여섯입니다. issue를 묻기, indicator word, 자리(맨 앞과 맨 끝), conclusion이 아닌 것을 빼기, 글쓴이의 배경, <b>"and therefore?"</b>. 내가 쓸 때는 결론을 맨 앞이나 맨 끝에 드러내고, 그 결론이 내가 다루려던 issue의 답인지 맞춰 봅니다.
</div>

${q('Q1. 책은 issue와 conclusion을 각각 어떻게 정의하나?', `issue는 대화나 논의를 낳은 질문 또는 논쟁이고, 말해지는 것의 자극입니다(Attention 상자, ${pg(16)}). conclusion은 말하거나 쓰는 사람이 내가 받아들이기를 바라는 메시지입니다(Attention 상자, ${pg(18)}).`)}
${q('Q2. issue와 conclusion을 찾지 않고 읽으면 무엇에 반응하게 되나?', `상대가 뜻한 추론 대신 이미지, 극적인 예, 말투에 반응하게 됩니다(${pg(16)}). 그러면 상대가 전하려던 것의 뒤틀린 판에 반응하는 것입니다(${pg(15)}).`)}
${q('Q3. descriptive issue와 prescriptive issue의 차이는? 왜 가르나?', `descriptive issue는 과거, 현재, 미래에 대한 묘사가 정확한지를 묻습니다(${pg(16)}). prescriptive issue는 무엇을 해야 하는지, 무엇이 옳고 그른지, 좋고 나쁜지를 묻습니다(${pg(17)}). 가르는 까닭은 issue의 종류에 따라 내가 하게 될 평가의 종류가 달라지기 때문입니다(${pg(17)}). 책은 이 구분이 조금 단순화한 것이라고도 적습니다.`)}
${q('Q4. issue가 글에 드러나 있지 않을 때 책이 주는 길 셋은?', `"글쓴이가 무엇에 반응하고 있나"를 묻습니다. 글쓴이의 배경(속한 단체 등)을 살핍니다(${pg(17)}–${pg(18, '18')}). 그리고 가장 확실한 길로 conclusion을 먼저 찾습니다(${pg(18)}).`)}
${q('Q5. issue를 적는 올바른 방법은 하나뿐인가?', `아닙니다. 책은 그 생각을 버리라고 합니다. 글 전체가 다루는 질문을 찾았고 그 질문과 글의 연결을 보일 수 있으면 issue를 찾은 것입니다. 다만 issue의 정의에 맞는지는 확인합니다(${pg(18)}).`)}
${q('Q6. "This because of that"에서 this와 that은 무엇인가? 받침 없는 주장을 책은 무엇이라 부르나?', `this는 conclusion, that은 conclusion을 받치는 것이고, 이 뼈대가 inference의 과정입니다. 받치는 진술이 하나도 없는 주장은 conclusion이 아니며 책은 mere opinion이라고 부릅니다(${pg(18)}).`)}
${q('Q7. "더 자연스러운 길이 있다"는 문장은 책의 예에서 왜 conclusion이 아닌가?', `다른 것("공장식 축산은 합법이어서는 안 된다")을 증명하는 데 쓰였기 때문입니다(${pg(19)}). conclusion은 문장의 종류가 아니라 구실로 정해진다는 정리는 이 노트의 풀이입니다.`)}
${q('Q8. conclusion을 찾는 여섯 단서는?', `issue가 무엇인지 묻기. indicator word 찾기. 흔한 자리(맨 앞과 맨 끝) 보기. conclusion이 아닌 것(예, 통계, 정의, 배경 정보, 증거)을 기억하기. 글의 맥락과 글쓴이의 배경 살피기. "and therefore?"를 묻기(${pg(19)}–${pg(21, '21')}).`)}
${q('Q9. 책은 내가 글을 쓸 때 conclusion을 어떻게 하라고 하나?', `분명히 드러내라고 합니다. 맨 앞이나 맨 끝에 두고 앞에 indicator word를 붙입니다. 그리고 그 conclusion이 내가 다루려던 issue에 대한 직접 응답인지 확인합니다. 책의 예에서 "반려동물을 키우면 더 오래 사나"에 "기쁨을 준다"고 답하면 다른 issue에 답한 것입니다(${pg(21)}).`)}
${q('Q10. (써 보기) 요즘 읽은 기사나 문서 하나를 골라 issue와 conclusion을 한 문장씩 적고, 어느 단서로 찾았는지 적어 보세요.', `답은 글마다 다릅니다. 점검할 것은 셋입니다. 내가 적은 issue가 글 전체를 덮는가. 내가 적은 conclusion이 그 issue의 답인가. conclusion을 받치는 진술이 글에 있는가(없다면 mere opinion입니다). 2.7절의 "써 보기" 다섯 문제도 같은 방법으로 풉니다. 이 문제와 점검 항목은 책이 아니라 이 노트가 지은 것입니다.`)}

<div class="pager">
  <a href="ch01-benefit.html">← 1장 The Benefit of Asking the Right Questions</a>
  <span class="src">다음: 3장 What Are the Reasons? (예정)</span>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + sum;
writeFileSync(new URL('../../study/thinking/ch02-issue-conclusion.html', import.meta.url), all);
console.log('written', all.length);
