import './ch08setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch08a.mjs');
const { PB } = await import('./ch08b.mjs');
const { PC } = await import('./ch08c.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['8.1', 'Switching이란'], ['8.2', 'Multiplexor'], ['8.3', 'Circuit switch와 TSI'], ['8.4', 'Crossbar에서 TST까지'], ['8.5', '어디로 보낼지 찾기'], ['8.6', 'Packet switch의 blocking'], ['8.7', '세 세대'], ['8.8', 'Fabric ① Banyan'], ['8.9', 'Fabric ② 줄 세우기'], ['8.10', 'Buffering ① input'], ['8.11', 'Buffering ② output과 그 밖'], ['8.12', 'Multicast switch']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.8 Switching — 네트워크 공학 학습 노트</title>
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
  <div class="kicker">CHAPTER 8 · 슬라이드 63장</div>
  <h1>Switching — 들어온 것을 맞는 출구로 옮기는 법</h1>
  <p>switch가 하는 일은 한 줄입니다. input port에 들어온 것을 맞는 output port로 옮기는 것. 8장은 그 상자의 <b>안쪽</b>을 봅니다. 앞쪽은 전화의 <b>circuit switch</b>(자리가 주소), 뒤쪽은 <b>packet switch</b>(header가 주소)입니다. 뒤쪽은 다시 셋으로 나뉩니다. 어디로 보낼지 <b>찾기</b>, 실제로 옮기는 <b>fabric</b>, 부딪힌 것을 두는 <b>buffer</b>. 이 장의 비유는 <b>택배 분류 센터</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">📦 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/switching/switching.pdf">Keshav 슬라이드 8장</a></td><td>Switching, 63장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">Kurose 강의 4장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a></td><td>4.1 Network Layer Overview, 4.2 What's Inside a Router?, 1.3 The Network Core</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다. packet switch의 안쪽(8.5–8.11절)은 4.2절과 거의 겹칩니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1절 Interesting Properties of Networks</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다. circuit과 packet의 대비, buffer의 크기를 다룹니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다. 이 장에서는 bottleneck, statistical multiplexing, common case가 되풀이해 나옵니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 장비의 숫자(예: 144 Mbps, 1.2 Gbps)는 그때 기준입니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼고, 영상에서 실제로 그렇게 말하는지는 확인하지 못했습니다. 그림이 중심인 슬라이드(7, 15, 18, 19, 21, 27, 32, 34, 35, 42, 44, 48, 49, 53, 55, 57)는 원본 그림을 내려받아 보고 설명했습니다. 이 노트의 그림은 그것을 단순하게 다시 그렸거나 이 노트가 만든 예입니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>방식 한눈에 비교</h2>
<p>이 장의 방식을 두 표로 모았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>옮기는 구조</th><th>어디에 쓰나</th><th>좋은 점</th><th>한계</th></tr>
  <tr><td><a href="#s8-3">TSI</a></td><td>circuit</td><td>memory 하나로 자리를 바꿈 ${s(15)}</td><td>memory 속도. 12만 circuit이면 연산에 0.5 ns ${s(16)}</td></tr>
  <tr><td><a href="#s8-4">Crossbar</a></td><td>circuit ${s(18)}, packet ${s(39)}</td><td>안에서 막히지 않음 ${s(18)}</td><td>crosspoint N² ${s(18)}</td></tr>
  <tr><td><a href="#s8-4">Multistage crossbar</a></td><td>circuit</td><td>crosspoint가 N²보다 적음 ${s(20)}</td><td>internal blocking, 길 찾기 ${s(20)}</td></tr>
  <tr><td><a href="#s8-4">TST</a></td><td>circuit</td><td>자리를 양쪽에서 바꿔 blocking을 낮춤 ${s(22)}</td><td></td></tr>
  <tr><td><a href="#s8-7">CPU와 memory</a> (1세대)</td><td>packet</td><td>쌈 ${s(32)}</td><td>CPU, adaptor, I/O bus ${s(32)}</td></tr>
  <tr><td><a href="#s8-7">Bus</a> (2세대)</td><td>packet</td><td>lookup을 line card에서 ${s(34)}</td><td>bus ${s(35)}</td></tr>
  <tr><td><a href="#s8-8">Broadcast</a></td><td>packet</td><td>단순함</td><td>output마다 주소 N개를 함께 맞춤. 작은 switch용 ${s(41)}</td></tr>
  <tr><td><a href="#s8-8">Banyan</a></td><td>packet</td><td>self-routing, 재귀적, VLSI에 맞음 ${s(43)}</td><td>blocking ${s(44)}</td></tr>
  <tr><td><a href="#s8-9">Batcher-Banyan</a></td><td>packet</td><td>internal blocking 없음 ${s(46)}</td><td>sort, trap, shuffle network가 더 필요 ${s(46)}</td></tr>
</table>
<table>
  <tr><th>buffer의 자리</th><th>buffer에 필요한 속도</th><th>문제</th><th>처방</th></tr>
  <tr><td><a href="#s8-10">Input</a></td><td>speedup 없음 ${s(53)}</td><td>HOL blocking. utilization 많아야 58.6% ${s(53)}</td><td>output별 queue와 arbiter(Parallel Iterated Matching) ${s(54)}</td></tr>
  <tr><td><a href="#s8-11">Output</a></td><td>trunk보다 훨씬 빨라야 함 ${s(55)}</td><td>buffer의 속도</td><td>knockout principle ${s(55)}</td></tr>
  <tr><td><a href="#s8-11">Shared memory</a></td><td>multiported memory의 읽고 쓰는 시간 ${s(56)}</td><td>큰 switch로 안 커짐 ${s(56)}</td><td>넓게 읽고 쓰기(Datapath) ${s(57)}</td></tr>
  <tr><td><a href="#s8-11">Fabric 안</a></td><td>fan-in만큼만 ${s(58)}</td><td>비쌈, scheduling이 어려움 ${s(58)}</td><td>하드웨어 backpressure ${s(58)}</td></tr>
  <tr><td><a href="#s8-11">Hybrid</a></td><td></td><td>분석과 관리가 어려움 ${s(59)}</td><td>그래도 실제로는 흔함 ${s(59)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">8장을 한 문단으로</b>
  switch는 input에 들어온 것을 맞는 output으로 옮깁니다. <b>circuit switch</b>는 주소가 없는 sample을 frame 안의 <b>자리</b>로 가립니다. 자리를 바꾸는 TSI는 memory 속도에, 길을 따로 내는 crossbar는 N²에 막혀서 둘을 엮습니다(TST). <b>packet switch</b>는 header를 읽어 그 자리에서 output을 찾고(VCI는 표, datagram은 longest prefix match), fabric으로 옮기고, 부딪힌 것을 buffer에 둡니다. 세 세대는 bottleneck이 <b>CPU → bus → output</b>으로 옮겨 간 길입니다. fabric은 bit 하나로 갈림을 정하는 부품을 엮어 스스로 길을 찾게 하고(Banyan), 부딪힘은 미리 정렬해서 피합니다(Batcher-Banyan). buffer를 input에 두면 <b>HOL blocking</b>이, output에 두면 <b>N배 빠른 buffer</b>가 값입니다.
</div>

${q('Q1. 2 × 2 분류 표에서 "circuit이면서 connectionless"인 칸이 비는 까닭은?', `sample에는 header가 없어서 목적지를 frame 안의 자리로 가려야 합니다(${sd(4)}, ${sd(9)}). 자리와 output의 약속은 미리 맺어야 하므로 connection이 꼭 필요합니다(이유의 풀이는 이 노트의 것).`)}
${q('Q2. multiplexor와 demultiplexor에 주소 정보가 필요 없는 까닭은?', `양쪽이 같은 순서(round robin)로 같은 박자에 돌기 때문입니다. 몇 번째 sample인지가 곧 어느 line인지를 말해 줍니다(${sd(10)}–${sd(11)}. 답은 이 노트의 풀이).`)}
${q('Q3. circuit 12만 개의 TSI에서 연산 하나에 약 0.5 ns가 나오는 계산은?', `frame은 125 µs마다 옵니다. 그 안에 12만 개를 한 번씩 쓰고 읽어야 하므로 125 µs / 120,000 ≈ 1.04 ns에 읽기와 쓰기가 들어가야 합니다. 하나에 약 0.5 ns입니다(${sd(16)}. 나눗셈은 이 노트의 풀이).`)}
${q('Q4. 주소 128.32.1.20이고 표에 (128.32.*, 3), (128.32.1.*, 4), (128.32.1.20, 2)가 있으면 어느 port인가?', `<b>port 2</b>입니다. 셋 다 맞지만 가장 길게 맞는 것을 고릅니다(longest prefix match, ${sd(26)}).`)}
${q('Q5. 슬라이드 33의 1세대 router에서 packet 하나에 드는 시간과 속도는?', `처리 1.504 µs + 복사 16.26 µs + interrupt 10 µs = <b>27.764 µs</b>. 500 byte(4000 bit)를 그 시간에 옮기므로 약 <b>144.1 Mbps</b>입니다(${sd(33)}). 시간의 대부분이 복사입니다.`)}
${q('Q6. Banyan이 self-routing이라는 것은 무슨 뜻이고, 약점은?', `부품이 packet의 목적지 bit 하나만 보고 0이면 위, 1이면 아래로 보냅니다(${sd(42)}). 한가운데에서 길을 계산해 줄 필요가 없습니다. 약점은 두 packet이 같은 output을 원하면 막힌다는 것입니다(${sd(44)}).`)}
${q('Q7. Batcher-Banyan에서 banyan 앞에 놓는 세 network와 그 일은?', `<b>sort</b>(output 순서로 정렬), <b>trap</b>(같은 output을 향한 중복을 걸러 냄), <b>shuffle</b>(벌려 놓음)입니다. 이렇게 넣으면 internal blocking이 없습니다(${sd(46)}, ${sd(49)}).`)}
${q('Q8. head-of-line blocking이란? 어떻게 고치나?', `input queue의 맨 앞 packet이 막혀 있으면, 뒤의 packet이 비어 있는 output으로 갈 수 있어도 나가지 못하는 것입니다. utilization이 많아야 58.6%입니다(${sd(53)}). input마다 output별 queue를 두고 arbiter가 짝을 지어 줍니다(${sd(54)}).`)}
${q('Q9. knockout principle은 무엇에 기대고 무엇을 내주나?', `input N개가 모두 같은 output으로 가는 packet을 가질 일은 드물다는 데 기댑니다. 넘치는 packet은 버리되 loss를 input들에 고르게 나눕니다(${sd(55)}). output buffer를 N배 빠르게 만들지 않아도 되는 대신 드문 loss를 받아들입니다.`)}

<div class="pager">
  <a href="ch07-multiple-access.html">← 7장 Multiple Access</a>
  <a href="ch09-scheduling.html">9장 Scheduling →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + PC + map + sum;
writeFileSync(new URL('../../study/neteng/ch08-switching.html', import.meta.url), all);
console.log('written', all.length);
