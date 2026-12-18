import './ch04setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch04a.mjs');
const { PB } = await import('./ch04b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['4.1', '왜 ATM인가'], ['4.2', '다섯 개념과 현재 위치'], ['4.3', 'Virtual circuit ① 번호 하나'], ['4.4', 'Virtual circuit ② Translation table'], ['4.5', 'Virtual circuit ③ 성질과 setup'], ['4.6', 'Fixed-size packet'], ['4.7', 'Small packet size'], ['4.8', 'Statistical multiplexing'], ['4.9', 'Integrated service와 Challenges']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.4 ATM Networks — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 세 network 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 4 · 슬라이드 17장</div>
  <h1>ATM Networks — 약속하는 Packet Network</h1>
  <p>세 network 가운데 셋째입니다. 전화망은 약속을 지키지만 한 가지 service뿐이고 비쌉니다. Internet은 싸고 무엇이든 나르지만 약속하지 않습니다. ATM은 그 사이에서 <b>여러 가지 약속을 알맞은 값에</b> 주려 했습니다. 그러려고 다섯 개념을 함께 씁니다. 주소 대신 번호를 싣는 <b>virtual circuit</b>, 모두 같은 크기의 <b>cell</b>, 그 cell을 <b>작게</b>(48 + 5 byte), 선을 나눠 쓰는 <b>statistical multiplexing</b>, 그리고 voice, video, data를 한 network에 싣는 <b>integrated service</b>. 슬라이드 스스로 "end-to-end ATM은 끝내 못 볼 수도 있다"고 적습니다. 그래도 한 장을 쓰는 까닭은 이 생각들이 뒤의 장들(switching, scheduling, traffic management)의 바탕이기 때문입니다. 이 장의 비유는 <b>종합병원</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🏥 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/atm/atm.pdf">Keshav 슬라이드 4장</a></td><td>ATM Networks, 17장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a></td><td>1.3(circuit switching과 packet switching의 견줌), 4.1(network-layer service model 표, best-effort의 돌아봄), 4.2(switch 안의 fixed length cell)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 12강 End-to-end Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1.1절(isochronous와 asynchronous, connection, packet voice), 7.1.2절(queuing delay), 7.1.3절(best-effort network), 7.5.4절(segment로 나누고 다시 붙이기)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년의 것이라 ATM이 아직 "될 수도 있는" 기술로 적혀 있습니다. 그 뒤의 일은 Kurose의 2020년 강의 슬라이드에 적힌 만큼만 🎬 블록에 옮겼습니다. 슬라이드의 "(why?)" 두 곳(4.4절, 4.5절)에는 답이 없어 <b>이 노트의 풀이</b>로 적었고, 숫자의 셈(4.6절–4.8절)은 <b>이 노트의 계산</b>입니다. 그림이 있는 슬라이드(7, 8, 13, 14)는 원본 그림 파일을 내려받아 봤습니다. 8의 host 옆 작은 글자와 14의 세로축 숫자는 읽지 못했습니다. 두 강의 모두 ATM을 따로 가르치지 않아 4.2절과 4.4절에는 맞는 강의가 없습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>세 network 한눈에 비교</h2>
<p>2장, 3장, 4장을 같은 물음으로 나란히 놓았습니다. 슬라이드에 적힌 칸에는 이 장의 슬라이드 번호를 달았습니다. 번호가 없는 칸은 앞 장의 내용이거나 <b>이 노트의 풀이</b>입니다.</p>
<table>
  <tr><th>물음</th><th>telephone network</th><th>Internet</th><th>ATM</th></tr>
  <tr><td>quality of service</td><td>하나 ${s(2)}</td><td>없음 ${s(2)}</td><td>여러 가지 ${s(2)}</td></tr>
  <tr><td>값</td><td>비쌈 ${s(2)}</td><td>flexible하고 쌈 ${s(2)}</td><td>"reasonable cost"를 목표 ${s(2)}</td></tr>
  <tr><td>나르는 단위</td><td>sample ${s(7)}</td><td>datagram ${s(7)}</td><td>cell, 53 byte ${s(12)}</td></tr>
  <tr><td>갈 곳을 말하는 것</td><td>어디에서 언제 왔는가 ${s(6)}</td><td>주소 전체 ${s(7)}</td><td>identifier(VCI) ${s(7)}</td></tr>
  <tr><td>보내기 전의 setup</td><td>있음</td><td>없음</td><td>있음. 짧은 message를 늦춤 ${s(9)}</td></tr>
  <tr><td>switch의 state</td><td>circuit마다</td><td>없음</td><td>per-VCI state, QoS information ${s(9)}</td></tr>
  <tr><td>길</td><td>circuit을 따라</td><td>packet마다 다를 수 있음</td><td>모든 packet이 같은 path ${s(9)}</td></tr>
  <tr><td>link를 나누는 방식</td><td>정해진 cyclical schedule ${s(6)}</td><td>store and forward</td><td>statistical multiplexing, delay와 속도를 맞바꿈 ${s(14)}</td></tr>
  <tr><td>철학</td><td>똑똑한 network</td><td>connectionless, best-effort ${s(17)}</td><td>connection-oriented, resource reservation ${s(17)}</td></tr>
  <tr><td>숙제</td><td>bursty data, 한 가지 service</td><td>QoS가 없음</td><td>QoS가 쓰이지 않음, scaling, 느린 표준, IP와의 interoperation ${s(16)}, ${s(17)}</td></tr>
</table>
<table>
  <tr><th>이 장의 숫자</th><th>값</th><th>어디에서</th></tr>
  <tr><td>voice의 byte 하나</td><td>125 µs (8 kHz)</td><td>${sd(12)}</td></tr>
  <tr><td>cell</td><td>48 byte + 5 byte header = 53 byte, 최대 efficiency 90.57%</td><td>${sd(12)}</td></tr>
  <tr><td>cell 하나를 voice로 채우는 시간</td><td>48 × 125 µs = 6 ms</td><td>이 노트의 계산</td></tr>
  <tr><td>burst의 예</td><td>cell 10개가 1초 간격, burst 사이 100초. input은 넷(그림)</td><td>${sd(13)}</td></tr>
  <tr><td>그 예의 average와 peak의 합</td><td>4 × 10 / 110 ≈ 초당 0.36 cell, 초당 4 cell</td><td>이 노트의 계산 (0.36은 ${sd(14)}의 그래프 가로축과 맞음)</td></tr>
  <tr><td>input 하나만 볼 때의 맞바꿈</td><td>초당 1 cell이면 기다림 0, 초당 0.1 cell이면 최대 약 90초</td><td>이 노트의 계산</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">4장을 한 문단으로</b>
  정보의 종류마다 바라는 quality of service가 다른데, 전화망은 하나만 주고 비싸며 Internet은 주지 않지만 쌉니다. ATM은 <b>여러 service quality를 알맞은 값에</b> 주어 둘을 품으려 했습니다. 다섯 개념을 함께 씁니다. ① <b>virtual circuit</b>: STM은 쉬는 user가 bandwidth를 잡고 capacity가 quantize되므로 packet으로 넘되, 주소 전체가 아니라 identifier(VCI)만 싣습니다. header를 아끼는 대신 미리 세워야 하고, switch가 translation table로 번호를 갈아 끼웁니다. 모든 packet이 같은 path를 가고, switch가 per-VCI state에 QoS information을 두며, signaling이 data와 control을 가릅니다. setup이 짧은 message를 늦추므로 Virtual Path 같은 길로 줄입니다. ② <b>fixed-size packet</b>: buffer와 scheduling과 parallel switch가 단순해지는 대신 segmentation과 reassembly, 덜 찬 마지막 cell의 값을 치릅니다. ③ <b>small packet size</b>: byte 하나가 125 µs이니 작을수록 packetization delay가 줄고 header overhead가 늘어, 48 + 5 = 53 byte(efficiency 90.57%)로 정했습니다. ④ <b>statistical multiplexing</b>: average가 peak와 다르면 worst-case delay와 선의 속도를 맞바꿀 수 있고, 이것이 QoS가 있는 packet network의 열쇠입니다. ⑤ <b>integrated service</b>: hardware-oriented switching의 bandwidth와 signaling, admission control, scheduling, resource reservation으로 voice, video, data를 한 network에 싣습니다. 그러나 QoS는 정의만 되고 쓰이지 않았고, desktop은 IP가 가졌으며, 철학이 다른 IP와의 interoperation이 골칫거리입니다. 기술은 못 볼 수도 있지만 <b>Internet technology + ATM philosophy</b>로 생각은 남습니다.
</div>

${q('Q1. 슬라이드는 세 network의 quality of service를 어떻게 견줬는가?', `telephone network는 single quality of service를 주고 비쌉니다. Internet은 quality of service를 주지 않지만 flexible하고 쌉니다. ATM은 range of service qualities를 reasonable cost에 주려는 것이고, 둘을 subsume할 수도 있습니다(${sd(2)}).`)}
${q('Q2. ATM의 다섯 개념은?', `virtual circuits, fixed-size packets(cells), small packet size, statistical multiplexing, integrated services입니다. 함께 쓰면 여러 종류의 traffic을 end-to-end quality of service와 함께 나를 수 있습니다(${sd(5)}).`)}
${q('Q3. STM의 두 문제는?', `idle user가 bandwidth를 잡고 있다는 것, 그리고 link를 정해진 cyclical schedule로 나누어 link capacity가 quantize된다(bandwidth를 dial할 수 없다)는 것입니다(${sd(6)}).`)}
${q('Q4. packet을 쓰는 두 길은? ATM cell은 어느 쪽인가?', `destination address 전체를 header에 싣는 길(datagram)과 identifier만 싣는 길입니다. ATM cell은 VCI와 data로 이루어진 뒤쪽입니다(${sd(7)}).`)}
${q('Q5. identifier를 쓰면 무엇을 얻고 무엇이 필요해지는가?', `header space를 아낍니다. 그러나 미리 세워져 있어야 하고, 중간 지점에서 Id를 바꿔야 해서 translation table과 connection setup이 필요합니다(${sd(8)}). 왜 바꿔야 하는지는 슬라이드에 물음만 있고, 끝까지 같은 번호를 쓰려면 길 위의 모든 link에서 그 번호가 비어 있어야 하기 때문이라는 것은 이 노트의 풀이입니다.`)}
${q('Q6. virtual circuit의 성질을 넷 이상 들면?', `모든 packet이 같은 path를 따릅니다. switch가 per-VCI state를 두고 거기에 QoS information을 둘 수 있습니다. signaling이 data와 control을 가릅니다. 저절로 reliability를 보장하지는 않습니다. 작은 Id는 hardware에서 빨리 찾습니다. setup이 data transfer보다 먼저여서 짧은 message를 늦춥니다(${sd(9)}).`)}
${q('Q7. setup latency를 줄이는 세 길은?', `path를 따라 VCI의 범위를 미리 떼어 두는 Virtual Path, setup packet과 함께 data cell을 보내기, VCI 하나를 datagram을 나르는 데 바치고 hop마다 reassemble하기입니다(${sd(10)}).`)}
${q('Q8. fixed-size packet의 pros와 cons는?', `pros는 buffer hardware가 단순하고, line scheduling이 단순하고(cell마다 같은 덩이의 bandwidth), 큰 parallel packet switch를 만들기 쉽다는 것입니다. cons는 작은 data의 overhead, segmentation과 reassembly의 비용, 마지막의 덜 찬 cell이 버리는 bandwidth입니다(${sd(11)}).`)}
${q('Q9. cell이 53 byte가 된 까닭은? voice가 cell 하나를 채우는 데 얼마가 걸리는가?', `8 kHz에서 byte 하나가 125 µs이므로 cell이 작을수록 채우려고 기다리는 packetization delay가 줄지만, 작을수록 header overhead가 커집니다. 표준 단체가 둘을 저울질해 48 byte + 5 byte header로 정했고 최대 efficiency는 90.57%입니다(${sd(12)}). 48 × 125 µs = 6 ms입니다(이 노트의 계산).`)}
${q('Q10. 슬라이드 13의 burst를 내는 input 하나를 초당 0.1 cell의 선으로 내보내면?', `10 cell이 1초 간격으로 오고 10초에 하나씩 나가므로, 열째 cell은 9초에 와서 90초에 나가기 시작합니다. 최대 약 90초를 기다리고 선은 peak의 10분의 1이면 됩니다(이 노트의 계산). 슬라이드의 말로는 worst-case delay와 output trunk의 speed를 맞바꾼 것입니다(${sd(14)}).`)}
${q('Q11. statistical multiplexing이 가능한 조건과 그 뜻은?', `long term average rate가 peak와 다르기만 하면 service rate와 delay를 맞바꿀 수 있습니다. 슬라이드는 이것을 QoS가 있는 packet-switched network를 만드는 열쇠라고 적습니다(${sd(14)}).`)}
${q('Q12. ATM은 어떻게 integrated service를 주는가?', `많은 bandwidth(hardware-oriented switching)와 서로 다른 traffic type의 지원(signaling, admission control, easier scheduling, resource reservation)으로 줍니다(${sd(15)}).`)}
${q('Q13. ATM과 IP의 design philosophy는 어떻게 다른가?', `connectionless 대 connection-oriented, resource reservation 대 best-effort, QoS requirement를 나타내는 방식이 다르고, routing protocol이 다릅니다. 그래서 interoperation이 어렵습니다(${sd(17)}). 그 밖의 숙제는 QoS가 정의됐지만 쓰이지 않는다는 것, scaling의 경험 부족, Fast Ethernet과 FDDI와의 경쟁, 정치적이고 느린 표준화입니다(${sd(16)}).`)}

<div class="pager">
  <a href="ch03-internet.html">← 3장 The Internet</a>
  <a href="ch05-protocol-layering.html">5장 Protocol Layering →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch04-atm.html', import.meta.url), all);
console.log('written', all.length);
