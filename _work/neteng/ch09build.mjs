import './ch09setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch09a.mjs');
const { PB } = await import('./ch09b.mjs');
const { PC } = await import('./ch09c.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['9.1', 'Scheduling이란'], ['9.2', '요구 ① 구현과 fairness'], ['9.3', '요구 ② bound와 admission'], ['9.4', '선택 ① priority와 쉬는 scheduler'], ['9.5', '선택 ② aggregation과 순서'], ['9.6', 'GPS와 weighted round robin'], ['9.7', 'WFQ와 finish number'], ['9.8', 'Round number, 구현, 평가'], ['9.9', 'WFQ의 보장'], ['9.10', 'Delay-EDD와 rate-controlled'], ['9.11', 'Drop ① 누구의 것을'], ['9.12', 'Drop ② 언제, 어디에서']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.9 Scheduling — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 방식 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 9 · 슬라이드 64장</div>
  <h1>Scheduling — "다음은 누구?"에 답하는 법</h1>
  <p>8장은 switch가 packet을 output으로 옮기는 데까지 봤습니다. 9장은 그 output의 <b>queue</b>에서 벌어지는 일입니다. 물음은 둘입니다. <b>다음에 누구를 보낼까</b>, 넘치면 <b>누구를 버릴까</b>. 앞쪽은 좋은 scheduler의 조건(fairness, 성능 보장)과 기본 선택을 세우고, 가운데는 best-effort를 위한 <b>WFQ</b>, 그 뒤는 guaranteed service를 위한 discipline, 끝은 <b>packet drop</b>입니다. 이 장의 비유는 <b>은행 창구</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🏦 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/scheduling/scheduling.pdf">Keshav 슬라이드 9장</a></td><td>Scheduling, 64장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">Kurose 강의 4장</a></td><td>4.1 Network Layer Overview, 4.2 What's Inside a Router?</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다. 4.2절의 뒤쪽(output port queuing, buffer management, packet scheduling)이 이 장과 겹칩니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>12강 End-to-end Layer, 13강 Congestion Control</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.5.8절 jitter, 7.6절 Congestion Control</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다. scheduling discipline 자체는 다루지 않고, 왜 버리는가와 누구를 버리는가를 다룹니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다. 이 장에서는 자원과 제약(시간, 공간, 계산), hierarchy, randomization이 나옵니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것입니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼고, 영상에서 실제로 그렇게 말하는지는 확인하지 못했습니다. 9.7, 9.8, 9.10절은 맞는 강의를 찾지 못해 그렇게 적었습니다. 그림이나 식이 중심인 슬라이드(12, 16, 20, 21, 37, 44)는 원본 그림을 내려받아 보고 설명했습니다. 이 노트의 그림은 그것을 단순하게 다시 그렸거나 이 노트가 만든 예입니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>방식 한눈에 비교</h2>
<p>이 장의 discipline과 drop 전략을 두 표로 모았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>discipline</th><th>순서를 정하는 것</th><th>주는 것</th><th>값</th></tr>
  <tr><td><a href="#s9-5">FCFS</a></td><td>도착한 순서</td><td>단순함</td><td>protection 없음, delay 보장 없음 ${s(25)}</td></tr>
  <tr><td><a href="#s9-4">Priority</a></td><td>level. 높은 level이 비어야 낮은 level ${s(20)}</td><td>높은 level의 낮은 delay ${s(20)}</td><td>starvation ${s(20)}</td></tr>
  <tr><td><a href="#s9-6">GPS</a></td><td>queue마다 한없이 작은 양씩 ${s(27)}</td><td>가장 공평함 ${s(32)}</td><td>구현할 수 없음 ${s(28)}</td></tr>
  <tr><td><a href="#s9-6">Weighted round robin</a></td><td>queue마다 packet 몇 개씩 ${s(30)}</td><td>길게 보면 공평함</td><td>평균 packet 크기를 미리 알아야 함. 한 바퀴 동안 불공평 ${s(31)}</td></tr>
  <tr><td><a href="#s9-7">WFQ</a></td><td>GPS였다면 끝났을 순서(finish number) ${s(32)}</td><td>protection, bandwidth bound, end-to-end delay bound ${s(40)} ${s(43)}</td><td>connection마다의 state, priority queue, iterated deletion ${s(40)}. delay와 bandwidth가 묶임 ${s(46)}</td></tr>
  <tr><td><a href="#s9-10">Delay-EDD</a></td><td>deadline = 예상 도착 시각 + delay bound ${s(47)}</td><td>packet마다 hard delay bound. bandwidth와 독립 ${s(47)}</td><td>peak rate로 예약. state와 priority queue ${s(47)}</td></tr>
  <tr><td><a href="#s9-10">Rate-controlled</a> (RCSP, Jitter-EDD)</td><td>regulator가 eligible하게 한 뒤 scheduler가 ${s(48)}</td><td>delay와 bandwidth를 떼어 놓음. jitter bound도 가능 ${s(52)}</td><td>port마다 regulator. 평균 delay가 늚 ${s(52)}</td></tr>
</table>
<table>
  <tr><th>drop의 갈래</th><th>선택지</th><th>좋은 점</th><th>값이나 한계</th></tr>
  <tr><td><a href="#s9-11">Aggregation</a></td><td>한 class(FIFO) ↔ 분류해서 골라 버림 ${s(57)}</td><td>분류가 잘수록 protection이 좋음 ${s(57)}</td><td>class마다의 state</td></tr>
  <tr><td><a href="#s9-11">Drop priority</a></td><td>CLP bit ${s(58)}, AAL5 frame 통째로 ${s(60)}</td><td>여유가 있으면 다 나르고, 붐비면 저절로 덜어 냄 ${s(59)}</td><td>모두가 높은 priority로 표시하면? ${s(59)}</td></tr>
  <tr><td><a href="#s9-12">Early / late</a></td><td>꽉 찬 뒤 ↔ 미리(early random drop, RED) ${s(61)} ${s(62)}</td><td>끝점에 미리 신호. RED는 burst를 봐주고 queue 길이를 다스림 ${s(62)}</td><td>자리가 있는데도 버림 ${s(61)}</td></tr>
  <tr><td><a href="#s9-12">Drop position</a></td><td>tail, head, random, 가장 긴 queue 전체 ${s(63)} ${s(64)}</td><td>tail은 쉬움. head는 loss를 일찍 알림 ${s(63)}</td><td>head는 더 어렵고 random은 가장 어려움 ${s(63)} ${s(64)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">9장을 한 문단으로</b>
  나눠 쓰면 다툼이 생기고, scheduling discipline은 <b>"다음은 누구?"</b>와 <b>"누구를 버릴까?"</b>에 답합니다. 좋은 discipline은 구현이 쉽고, 공평하고(<b>max-min fairness</b>, 그래서 protection), performance bound를 주고, admission control을 쉽게 합니다. best-effort에는 fairness가 으뜸입니다. 가장 공평한 <b>GPS</b>는 만들 수 없어서 흉내 냅니다. weighted round robin은 싸지만 한 바퀴 동안 불공평하고, <b>WFQ</b>는 "GPS였다면 끝났을 순서"(finish number)로 보내 protection을 주는 대신 state와 정렬과 복잡한 계산을 치릅니다. guaranteed service에는 WFQ도 delay bound를 주지만(Parekh-Gallager) <b>delay와 bandwidth가 묶여</b> 비쌉니다. regulator와 scheduler를 나눈 <b>rate-controlled</b> discipline이 둘을 떼어 놓습니다. buffer가 차면 버려야 하고, 누구의 것을(가장 긴 queue, 낮은 priority), 언제(미리: <b>RED</b>), 어디에서(tail, head) 버릴지를 고릅니다.
</div>

${q('Q1. scheduling discipline이 하는 두 가지 일은?', `<b>서비스 순서를 정하는 것</b>과 <b>queue를 관리하는 것</b>(어떤 요청을 무시할지)입니다(${sd(4)}). 이것으로 bandwidth, delay, loss를 나눠 줍니다(${sd(8)}).`)}
${q('Q2. 용량 10을 요구가 2, 4, 8인 세 connection에게 max-min fair하게 나누면?', `<b>2, 4, 4</b>입니다. 똑같이 3.33씩 나누면 첫째가 1.33을 남깁니다. 그것을 나머지 둘이 반씩 나누면 4씩이 되고, 둘째는 채워지고 셋째는 4가 모자랍니다. 원리는 ${sd(12)}(숫자는 이 노트의 예).`)}
${q('Q3. "5 Mbps 보장"이 구간 없이는 뜻이 없는 까닭은?', `bandwidth bound는 미리 정한 구간에서 잰 최소 bandwidth로 적어야 합니다(${sd(15)}). packet은 덩어리로 나가므로 아주 짧은 구간에서는 어떤 속도도 보장할 수 없고, 아주 긴 구간에서는 몰아줘도 약속이 지켜집니다(풀이는 이 노트의 것).`)}
${q('Q4. non-work-conserving discipline이 얻는 것과 치르는 값은?', `packet을 eligible해질 때까지 늦춰 <b>delay-jitter</b>를 줄이고, 그래서 뒤 switch의 <b>buffer</b>를 줄입니다(${sd(22)}). 값은 늘어난 평균 delay, 비는 bandwidth, 구현 비용입니다(${sd(23)}).`)}
${q('Q5. weight {0.5, 0.75, 1.0}, 평균 packet 크기 {50, 500, 1500}일 때 weighted round robin이 한 바퀴에 보내는 packet 수는?', `weight를 평균 크기로 나눕니다. {0.01, 0.0015, 0.000666}. 정수로 다시 정규화하면 <b>{60, 9, 4}</b>입니다(${sd(30)}).`)}
${q('Q6. WFQ에서 길이 p인 packet의 finish number는?', `active한 connection에 도착하면 <b>앞 packet의 finish number + p</b>, inactive한 connection에 도착하면 <b>지금의 round number R + p</b>입니다(${sd(35)}). connection은 마지막 packet의 finish number가 지금의 round number보다 크면 active입니다(${sd(34)}).`)}
${q('Q7. iterated deletion은 왜 필요한가?', `round number는 active connection 수에 반비례하는 속도로 늘어납니다(${sd(36)}). 두 계산 사이에 connection의 수가 0까지 줄 수 있으므로, 앞의 수로 계산한 뒤 inactive가 된 connection이 있으면 다시 계산하기를 되풀이합니다(${sd(37)}).`)}
${q('Q8. Parekh-Gallager bound에서 delay를 줄이려면 무엇을 올려야 하고, 그것이 왜 문제인가?', `<b>g</b>(길 위에서 받는 가장 작은 bandwidth)를 올려야 합니다. bound의 σ / g와 (K − 1) P / g가 줄어듭니다(${sd(44)}). 그런데 g가 크면 다른 connection을 내보내게 되고, 어떤 경우 peak rate의 80배가 필요합니다. WFQ는 delay와 bandwidth를 묶습니다(${sd(46)}).`)}
${q('Q9. rate-controlled scheduling은 어떻게 delay와 bandwidth를 떼어 놓나?', `<b>regulator</b>가 traffic의 모양을 잡고 <b>scheduler</b>가 성능 보장을 줍니다(${sd(48)}). 64 kbps connection을 rate-jitter regulator로 묶고 가장 높은 priority queue에 넣으면, bandwidth는 64 kbps만 쓰면서 낮은 delay를 얻습니다(${sd(51)}).`)}
${q('Q10. RED가 early random drop에서 고친 세 가지는?', `① 재는 값을 queue 길이의 <b>moving average</b>로(작은 burst는 지나감) ② drop 확률을 <b>평균 queue 길이의 함수</b>로(가벼운 과부하에 심하게 반응하지 않음) ③ 버리는 대신 <b>표시</b>할 수 있게(${sd(62)}).`)}

<div class="pager">
  <a href="ch08-switching.html">← 8장 Switching</a>
  <a href="ch10-naming-addressing.html">10장 Naming and Addressing →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + PC + map + sum;
writeFileSync(new URL('../../study/neteng/ch09-scheduling.html', import.meta.url), all);
console.log('written', all.length);
