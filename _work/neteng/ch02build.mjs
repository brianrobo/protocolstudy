import './ch02setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch02a.mjs');
const { PB } = await import('./ch02b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['2.1', 'Service 하나와 circuit'], ['2.2', 'Fully connected core'], ['2.3', 'Sidetone과 echo'], ['2.4', 'Link의 세 성질'], ['2.5', 'Multiplexing과 64 Kbps'], ['2.6', 'Link 기술과 값'], ['2.7', 'Switching'], ['2.8', 'Signaling'], ['2.9', 'Cellular'], ['2.10', 'Challenges']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.2 The Telephone Network — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 네 조각 한눈에 보기</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 2 · 슬라이드 28장</div>
  <h1>The Telephone Network — 한 가지를 완벽하게</h1>
  <p>세 network 가운데 첫째입니다. 전화망은 <b>두 사람의 목소리</b>라는 service 하나를 위해 만들어졌고, 그 하나를 위해 모든 것을 미리 정했습니다. 통화마다 길과 자원을 떼어 두는 <b>circuit</b>, 자리로 통화를 가리는 <b>multiplexing</b>, 자리를 바꿔 주는 <b>switching</b>, 목소리의 길과 갈라 둔 <b>signaling</b>. 슬라이드는 이것을 네 조각(end system, transmission, switching, signaling)으로 나눠 보고, 끝에 cellular와 전화망의 숙제를 붙였습니다. 뒤의 장들(8장 switching, 11장 routing, 14장 traffic management, 15장 SDH와 SS7)이 여기에서 본 것을 깊이 파고듭니다. 이 장의 비유는 <b>호텔</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🏨 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/telephone/telephone.pdf">Keshav 슬라이드 2장</a></td><td>The Telephone Network, 28장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a></td><td>1.2(physical media), 1.3(circuit switching, FDM과 TDM, packet과의 비교), 1.4(propagation delay), 4.1(data plane과 control plane)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1절(세 물리적 성질, sharing의 두 까닭), 7.1.1절(isochronous multiplexing, connection, asynchronous로 넘어가는 까닭)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드에는 "(why?)"로 끝나는 줄이 여럿 있고 답은 적혀 있지 않습니다. 그 답은 모두 <b>이 노트의 풀이</b>이고 그렇게 적었습니다. 그림이 있는 슬라이드(4, 19, 20, 21, 24, 25)는 원본 그림 파일을 내려받아 봤습니다. 그림이 작아 19와 24는 글자를 다 읽지 못했고 해당 절에 그렇게 적었습니다. 슬라이드는 1997년의 것이라 cellular와 위성의 이야기는 그때의 것입니다. 두 강의는 Internet을 가르치므로 전화망은 견줄 것으로만 나옵니다. 그래서 2.3절과 2.9절에는 맞는 강의가 없습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>네 조각 한눈에 보기</h2>
<p>슬라이드 5의 네 조각에 cellular를 더해 한 표에 놓았습니다. 첫 두 칸은 슬라이드의 것이고(번호), "한 가지에 맞춘 선택"과 "data가 오면" 칸은 <b>이 노트의 풀이</b>입니다.</p>
<table>
  <tr><th>조각</th><th>하는 일</th><th>한 가지(voice)에 맞춘 선택</th><th>data가 오면</th><th>깊이 보는 곳</th></tr>
  <tr><td><b>end system</b> ${s(6)}</td><td>목소리를 전기로, dialing, ringing</td><td>wire 한 쌍으로 양방향. echo는 delay를 짧게 해서 견딤 ${s(8)}</td><td>modem이 data를 목소리인 척 실음</td><td><a href="#s2-3">2.3</a></td></tr>
  <tr><td><b>transmission</b> ${s(10)}</td><td>bit를 멀리 나르기, 여럿을 한 선에</td><td>64 Kbps의 자리를 TDM으로 나눔. header 없음 ${s(12)}</td><td>빈 자리를 빌려 쓰지 못함 ${s(27)}</td><td><a href="#s2-5">2.5</a>, <a href="ch15-common-protocols.html#s15-2">15.2</a></td></tr>
  <tr><td><b>switching</b> ${s(19)}</td><td>temporary circuit을 만들기</td><td>space division과 TSI. 통화마다 schedule 한 줄 ${s(20)}, ${s(21)}</td><td>TSI can't skip input ${s(27)}</td><td><a href="#s2-7">2.7</a>, <a href="ch08-switching.html#s8-3">8.3</a></td></tr>
  <tr><td><b>signaling</b> ${s(22)}</td><td>call routing, alarm, billing, directory lookup</td><td>따로 깐 packet network(CCIS)와 SS7 ${s(23)}</td><td>(이미 packet network. 가장 덜 낡음)</td><td><a href="#s2-8">2.8</a>, <a href="ch15-common-protocols.html#s15-4">15.4</a></td></tr>
  <tr><td><b>cellular</b> ${s(25)}</td><td>wire 없이 잇기</td><td>frequency의 temporal, spatial reuse. tracking과 handoff ${s(26)}</td><td>(LTE에서 모두 packet으로)</td><td><a href="#s2-9">2.9</a>, 📡 무선 · 🌙 Idle 노트</td></tr>
</table>
<table>
  <tr><th>이 장의 숫자</th><th>값</th><th>어디에서</th></tr>
  <tr><td>voice의 sample</td><td>8 bit × 8000 samples/sec = 64 Kbps, 256 level</td><td>${sd(11)}, ${sd(12)}</td></tr>
  <tr><td>DS1 / DS2 / DS3</td><td>24 / 96 / 672 voice circuit, 1.544 / 6.312 / 44.736 Mbps</td><td>${sd(13)}</td></tr>
  <tr><td>fiber 안의 빛</td><td>0.7c, 약 8 µs/mile. NY–SF 20 ms, NY–London 27 ms</td><td>${sd(10)}</td></tr>
  <tr><td>geosynchronous 위성</td><td>36,000 km, up-down 250 ms</td><td>${sd(18)}</td></tr>
  <tr><td>switch</td><td>동시 통화 200,000까지</td><td>${sd(20)}</td></tr>
  <tr><td>long distance의 overprovision</td><td>열 배까지</td><td>${sd(15)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">2장을 한 문단으로</b>
  전화망은 voice에 맞춰진 computer network입니다. 기본 service는 two-way voice 하나이고, 낮은 delay와 "받아들여진 call은 끝까지 간다"를 보장합니다. endpoint는 bandwidth와 buffer 자원이 딸린 <b>circuit</b>으로 이어집니다. 얼개는 end system, central office, 그리고 <b>fully connected core</b>이고, 번호는 길에 대한 hint입니다. 네 조각으로 봅니다. <b>end system</b>은 wire 한 쌍을 함께 써서 sidetone과 echo가 생기고, 교훈은 delay를 짧게 하라는 것입니다. <b>transmission</b>은 link의 세 성질(bandwidth, propagation delay, attenuation) 위에서, voice를 64 Kbps의 sample로 바꿔 <b>time division multiplexing</b>으로 묶고 DS hierarchy로 다시 묶습니다. link의 값은 installation에 있어 넉넉히 깝니다. <b>switching</b>은 space division과 time slot interchange로 temporary circuit을 만들고 둘 다 schedule이 필요합니다. <b>signaling</b>은 voice를 건드리지 않는 switch controller들이 따로 깐 CCIS network에서 SS7 message로 하고, endpoint의 state를 좇습니다. <b>cellular</b>는 frequency를 시간과 공간으로 reuse하고 tracking과 handoff의 문제를 얻습니다. 숙제는 multimedia(bursty한 traffic에 TSI가 input을 건너뛰지 못함), backward compatibility, regulation, competition, 쌓인 legacy입니다.
</div>

${q('Q1. 전화망이 computer network라고 할 수 있는 근거는?', `안에서 digital sample을 쓰고, switch와 switch controller가 special purpose computer입니다. 설계의 원리가 더 일반적인 computer network에도 적용됩니다(${sd(2)}).`)}
${q('Q2. 전화망의 기본 service와 그 두 보장은? circuit에 딸린 것은?', `two-way voice 하나입니다. end-to-end delay가 낮고, 받아들여진 call은 끝까지 간다는 보장이 있습니다. circuit은 full duplex이고 bandwidth와 buffer 자원이 딸려 있습니다(${sd(3)}).`)}
${q('Q3. fully connected core의 좋은 점은? 번호는 routing에서 무엇인가?', `routing이 단순합니다. 번호는 call을 어떻게 route할지에 대한 hint입니다(800/888/700/900은 예외). 번호 공간은 hierarchically 나눠 줍니다(${sd(4)}).`)}
${q('Q4. sidetone과 echo는 어디에서 생기는가? echo에서 얻은 교훈은?', `보내는 것과 받는 것이 wire 한 쌍을 함께 써서 생깁니다. 내 말을 cancel하되 조금 남긴 것이 sidetone입니다(${sd(7)}). 받은 신호가 다시 보내지고 완전히 cancel되지 않아 echo가 됩니다. 짧은 거리는 괜찮고 긴 거리는 비싼 echo canceller가 필요합니다. 교훈은 end-to-end delay를 되도록 짧게 하라는 것입니다(${sd(8)}).`)}
${q('Q5. link의 세 성질과 슬라이드의 숫자는?', `information carrying capacity(bandwidth: 1 symbol ≥ 1 bit), propagation delay(fiber에서 0.7c, 약 8 µs/mile, NY–SF 20 ms, NY–London 27 ms), attenuation(긴 선에는 regenerator)입니다(${sd(10)}).`)}
${q('Q6. call 하나가 64 Kbps인 까닭은? quantization level은 어떻게 놓는가?', `1 sample이 8 bit이고 1초에 8000 sample입니다(${sd(11)}). level은 256개이고 logarithmically 놓습니다. 고르는 방법은 mu law와 A law 둘입니다(${sd(12)}). logarithmic인 까닭은, 이 노트의 풀이로, 작은 소리에서 오차가 두드러지지 않게 작은 쪽을 촘촘히 나누기 위해서입니다.`)}
${q('Q7. time division multiplexing에서 output이 n배 빠른 까닭은? overhead bit는 왜 있는가?', `input이 n개이고 저마다 1 byte buffer가 있으며, sample 하나가 도착하는 시간 안에 모든 input을 serve해야 하기 때문입니다. overhead bit는 frame의 끝을 표시합니다(${sd(12)}). 자리로 통화를 가리므로 받는 쪽이 첫 자리가 어디인지 알아야 하기 때문입니다(이 풀이는 이 노트의 것).`)}
${q('Q8. DS1, DS2, DS3의 voice circuit 수와 bandwidth는?', `DS1은 24, 1.544 Mbps. DS2는 DS1 넷으로 96, 6.312 Mbps. DS3는 DS2 일곱으로 672, 44.736 Mbps입니다(${sd(13)}).`)}
${q('Q9. 가장 싼 link를 쓰지 않는 까닭은?', `값이 link 자체가 아니라 installation에 있기 때문입니다. 방마다 twisted pair, fiber, coax를 다 깔고 하나만 쓰여도 돈을 아낍니다. long distance는 열 배까지 overprovision합니다(${sd(15)}).`)}
${q('Q10. geosynchronous 위성과 LEO 위성의 문제는 각각?', `geosynchronous는 36,000 km 상공이라 up-down propagation delay가 250 ms여서 interactive communication에 나쁘고 우주의 slot이 한정됩니다. LEO는 하늘에서 움직여 더 많이 필요하고 handoff가 복잡합니다(${sd(18)}).`)}
${q('Q11. switching system의 두 부분과 두 가지 switching 방식은?', `switch와 switch controller입니다(${sd(19)}). space division과 time division(time slot interchange, TSI)이고, 둘 다 schedule이 필요하며 큰 switch는 둘을 합칩니다(${sd(20)}, ${sd(21)}).`)}
${q('Q12. switch controller가 하는 일 넷과, 그것들을 잇는 network는?', `call routing, alarms, billing, directory lookup입니다. controller는 control plane에 있고 voice sample을 건드리지 않습니다(${sd(22)}). 저희끼리의 network인 CCIS로 이어지고 message는 SS7 규격을 따릅니다. 앞선 in-band tone 방식은 hack당했고 rigid했습니다(${sd(23)}).`)}
${q('Q13. cellular의 두 reuse와 두 문제는?', `temporal(꺼진 mobile에는 frequency를 주지 않음)과 spatial(이웃하지 않은 cell은 같은 frequency)입니다(${sd(25)}). 문제는 mobile을 track하는 것(켤 때 ID와 home을 알리고, home으로 온 call을 CCIS로 forward)과 움직이는 phone의 call을 새 base station으로 hand off하는 것입니다(${sd(26)}).`)}
${q('Q14. 전화망이 multimedia를 다루지 못하는 세 까닭은?', `bandwidth requirement, traffic의 burstiness(TSI can't skip input), statistical behavior의 변화입니다(${sd(27)}). 둘째는, 이 노트의 풀이로, 자리가 곧 주소라 보낼 것이 없는 input의 자리를 다른 input에게 줄 수 없다는 뜻입니다.`)}

<div class="pager">
  <a href="ch01-atoms-bits-networks.html">← 1장 Atoms, Bits, and Networks</a>
  <a href="ch03-internet.html">3장 The Internet →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch02-telephone.html', import.meta.url), all);
console.log('written', all.length);
