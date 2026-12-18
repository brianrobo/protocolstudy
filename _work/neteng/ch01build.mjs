import './ch01setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch01a.mjs');
const toc = [['1.1', 'Information economy'], ['1.2', 'Atom으로 담기와 bit로 담기'], ['1.3', '두 가지 숙제'], ['1.4', '세 network와 책의 지도']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.1 Atoms, Bits, and Networks — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 1 · 슬라이드 8장</div>
  <h1>Atoms, Bits, and Networks — 무엇을 위한 Network인가</h1>
  <p>책의 첫 장은 network의 부품이 아니라 <b>쓰임새</b>에서 시작합니다. 경제가 물건(atom)을 만드는 일에서 information을 만드는 일로 옮겨 가고, information은 atom에 담을 때보다 <b>bit</b>에 담을 때 훨씬 잘 다룰 수 있으며, 그러려면 bit를 <b>많이, 어디로나, 싸게, quality of service와 함께</b> 나르는 network가 있어야 합니다. 이 한 줄이 책 전체의 숙제이고, 2장부터 16장까지가 그 풀이입니다. 슬라이드는 여덟 장으로 짧습니다. 이 장의 비유는 <b>노래</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🎵 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/atoms_bits_networks/atoms_bits_networks.pdf">Keshav 슬라이드 1장</a></td><td>Atoms, Bits, and Networks, 8장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a></td><td>1.1(What is the Internet?), 1.3(packet switching과 circuit switching), 1.7(History)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>Overview, 7.1절(network 설계를 지배하는 세 사정), 7.1.1절(isochronous와 asynchronous), 7.3.1절(analog 세상의 digital data)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 이 장의 슬라이드는 글만 있고 그림이 없습니다. 짧은 항목뿐이라 까닭의 풀이는 대부분 <b>이 노트의 풀이</b>이고 그런 곳마다 그렇게 적었습니다. 슬라이드는 1997년의 것이라 "다음에 올 것"으로 ATM을 꼽습니다. 그 뒤의 일은 이 노트의 덧붙임으로 적었습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다. 이 노트는 Part 2와 3(6–16장)을 먼저 쓰고 나서 쓴 것이라, 뒤의 장을 가리키는 곳이 많습니다. 처음 읽는다면 가리킨 곳은 지나쳐도 됩니다.</p>
</div>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">1장을 한 문단으로</b>
  경제의 큰 몫이 atom을 만들고 나르는 일에서 <b>information을 만들고 퍼뜨리는 일</b>로 옮겨 가고 있습니다. information은 knowledge의 representation이고, analog(atom)로도 digital(bit)로도 담을 수 있는데 <b>digital이 낫습니다</b>. computer가 다루고, 한없이 복제할 수 있고, network가 효율적으로 나릅니다. Digital Revolution은 atom에 담긴 information을 bit로 바꾸고 atom 대신 bit를 network로 나르는 일입니다. 그러려면 두 가지가 필요합니다. 모든 종류의 information을 bit로 담는 방법, 그리고 <b>많은 bit를 어디로나 싸게 quality of service와 함께 나르는</b> 방법. 뒤의 것이 computer network를 engineer하는 목표입니다. 성공한 network는 <b>telephone network</b>와 <b>Internet</b> 둘이고, 슬라이드는 그다음으로 <b>ATM 같은 것</b>을 꼽습니다. 책은 세 기술을 모두 보고, 그 위에서 원리(layering, system design, multiple access, switching, scheduling, naming과 routing, error control, flow control, traffic management)와 실제(common protocols, implementation)를 다룹니다.
</div>

${q('Q1. information economy란? 슬라이드가 든 산업 셋과 앞날의 예는?', `주된 "product"가 information을 만들고 퍼뜨리는 것인 경제입니다. publishing, banking, film making을 들었고, 앞날의 예로 smart shoes와 식료품의 wireless tag를 들었습니다(${sd(2)}).`)}
${q('Q2. information의 정의는? 담는 두 방법은?', `knowledge의 representation입니다. 노래를 아는 것과 그 노래를 담은 것은 다릅니다. analog (atoms)와 digital (bits)의 두 방법으로 담을 수 있습니다(${sd(3)}).`)}
${q('Q3. digital이 나은 까닭 셋은?', `computer가 digital information을 다룹니다. 한없이 복제할 수 있습니다(infinitely replicable). network가 bit를 효율적으로 나릅니다(${sd(3)}). 이 노트의 풀이로는 셋의 뿌리가 하나입니다. bit는 0인지 1인지만 가리면 되어 깨끗하게 다시 만들 수 있고, 그래서 담긴 물건에서 떨어져 나올 수 있습니다.`)}
${q('Q4. Digital Revolution의 핵심 두 가지와 "let bits be bits"의 뜻은?', `atom으로 된 information을 bit로 된 information으로 바꾸는 것, 그리고 atom 대신 bit를 network로 나르는 것입니다(${sd(4)}). "let bits be bits"는 bit를 다시 atom(예: 원반)에 묶어 나르지 말고 bit인 채로 나르라는 뜻으로 읽었습니다(이 풀이는 이 노트의 것).`)}
${q('Q5. 필요한 두 가지는?', `모든 종류의 information을 bit로 담는 방법, 그리고 많은 bit를 어디로나, 싸게, quality of service와 함께 나르는 방법입니다. 이 목표를 이루도록 computer network를 engineer해야 합니다(${sd(5)}).`)}
${q('Q6. "cheaply"와 "quality of service"는 왜 서로 당기는가?', `이 노트의 풀이입니다. 싸게 하는 길은 선과 switch를 여럿이 함께 쓰는 것인데, 함께 쓰면 남이 쓸 때 기다리거나 잃습니다. quality를 지키려고 몫을 떼어 두면 안 쓸 때 놀아 도로 비싸집니다. 9장, 13장, 14장이 이 줄다리기를 다룹니다.`)}
${q('Q7. 성공한 두 network와 "다음"으로 꼽힌 것은?', `telephone network와 Internet입니다. 다음은 "ATM network 같은 것"이고, 그 생각들이 "next-generation" Internet에 대한 생각에 영향을 주었다고 적습니다(${sd(6)}). ATM이 널리 쓰이지 않게 된 것은 슬라이드보다 뒤의 일입니다(이 노트의 덧붙임).`)}
${q('Q8. 슬라이드 7–8의 목차에 있는 항목을 들면?', `protocols and protocol layering, system design(rules of thumb), multiple access(how to share a wire), switching, scheduling, naming, addressing and routing, error control, flow control, traffic management(${sd(7)}), 그리고 common protocols, protocol implementation techniques입니다(${sd(8)}).`)}

<div class="pager">
  <a href="index.html">← 네트워크 공학 목차</a>
  <a href="ch02-telephone.html">2장 The Telephone Network →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + sum;
writeFileSync(new URL('../../study/neteng/ch01-atoms-bits-networks.html', import.meta.url), all);
console.log('written', all.length);
