import './ch14setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch14a.mjs');
const { PB } = await import('./ch14b.mjs');
const { PC } = await import('./ch14c.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['14.1', 'Traffic management란'], ['14.2', 'Utility와 social welfare'], ['14.3', '경제 원리와 두 진영'], ['14.4', 'Traffic model'], ['14.5', 'Traffic class'], ['14.6', 'Subclass: ATM Forum과 IETF'], ['14.7', 'Time scale'], ['14.8', 'Renegotiation과 RCBR'], ['14.9', 'Signaling'], ['14.10', 'RSVP'], ['14.11', 'Admission control'], ['14.12', 'Peak load pricing'], ['14.13', 'Capacity planning'], ['14.14', 'Open problem']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.14 Traffic Management — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ Time scale별 장치 한눈에 보기</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 14 · 슬라이드 90장</div>
  <h1>Traffic Management — 모자란 것을 누구에게 얼마나</h1>
  <p>9장(scheduling), 11장(routing), 12장(error control), 13장(flow control)은 저마다 한 가지 장치였습니다. 14장은 그것들을 <b>한 틀에 놓는</b> 장입니다. 물음은 하나입니다. 바라는 것이 서로 다른 user들에게 모자란 자원을 어떻게 나눠 <b>만족의 합</b>을 가장 크게 할까. 답은 경제학의 말(utility, 값)로 시작해, traffic을 등급으로 나누고, <b>빠르기가 다른 다섯 층</b>의 장치(scheduling에서 capacity planning까지)로 내려갑니다. 그리고 끝에서 저자는 스스로 묻습니다. 이 모든 것이 정말 필요한가, link를 더 깔면 되지 않는가. 이 장의 비유는 <b>항공사</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">✈️ 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/traffic_management/traffic_management.pdf">Keshav 슬라이드 14장</a></td><td>Traffic Management, 90장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">Kurose 강의 4장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/2/" target="_blank" rel="noopener">2장</a></td><td>4.1 Network Layer Overview(service model의 표, best-effort에 대한 돌아봄), 4.2(network neutrality), 1.3(circuit과 packet switching), 1.4(traffic intensity), 2.1(app이 바라는 것), 2.6(DASH)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 13강 Congestion Control</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1.1–7.1.2절(busy signal, queuing), 7.6.4–7.6.5절(Sidebar 7.8 tragedy of the commons, overprovisioning, pricing, Sidebar 7.10 invisible hand)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 ATM Forum과 IETF의 service class가 한창 논의되던 때의 내용이고, 값과 숫자(T1의 값, user당 50 Kbps)도 그때의 것입니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다. 이 장의 주제 가운데 여럿(RSVP, signaling의 안쪽, equivalent bandwidth, Erlang의 공식)은 두 강의에 나오지 않아, 그런 절에는 그 사실을 적었습니다. 슬라이드의 그림은 원본 그림 파일로 45(multicast reservation의 다섯 방식), 55·56(admission의 두 곡선), 63(cyclic demand), 76(Erlang curves)을 봤고, 나머지는 PDF의 글자를 읽었습니다. 이 노트의 그림은 슬라이드의 글을 이 노트가 새로 그린 것입니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>Time scale별 장치 한눈에 보기</h2>
<p>슬라이드 31–32의 다섯 층에 이 장과 앞 장들의 절을 달았습니다. 층과 장치의 이름은 슬라이드의 것이고, "무엇을 맞추나"와 "믿는 것" 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>time scale</th><th>장치 ${s('31–32')}</th><th>이 책의 어디</th><th>무엇을 맞추나</th></tr>
  <tr><td>&lt; 1 RTT (cell-level)</td><td>scheduling과 buffer management, regulation과 policing, policy routing</td><td><a href="ch09-scheduling.html">9장</a>, <a href="ch13-flow-control.html#s13-3">13.3–13.5절</a>, <a href="ch11-routing.html#s11-12">11.12절</a></td><td>지금 queue에 있는 것의 순서</td></tr>
  <tr><td>≥ 1 RTT (burst-level)</td><td>feedback flow control, retransmission, renegotiation</td><td><a href="ch13-flow-control.html#s13-6">13.6–13.11절</a>, <a href="ch12-error-control.html">12장</a>, <a href="#s14-8">14.8절</a></td><td>들어오는 rate</td></tr>
  <tr><td>session (call-level)</td><td>signaling, admission control, service pricing, routing</td><td><a href="#s14-9">14.9절</a>, <a href="#s14-10">14.10절</a>, <a href="#s14-11">14.11절</a></td><td>받는 call의 수</td></tr>
  <tr><td>day</td><td>peak load pricing</td><td><a href="#s14-12">14.12절</a></td><td>user가 쓰는 시간대</td></tr>
  <tr><td>weeks – months</td><td>capacity planning</td><td><a href="#s14-13">14.13절</a></td><td>link의 크기와 topology</td></tr>
</table>
<table>
  <tr><th>admission 방식</th><th>reserve하는 양</th><th>좋은 점</th><th>나쁜 점</th><th>믿는 것</th></tr>
  <tr><td><a href="#s14-11">① peak-rate</a></td><td>peak rate ${s(55)}</td><td>단순, delay 0, loss 0 ${s(55)}</td><td>bandwidth 낭비 ${s(55)}</td><td>없음</td></tr>
  <tr><td><a href="#s14-11">② worst-case</a></td><td>average rate (LBAP + WFQ) ${s(56)}</td><td>end-to-end delay 보장 ${s(56)}</td><td>낮은 delay bound에는 peak보다 더 ${s(56)}</td><td>source가 LBAP를 지킴</td></tr>
  <tr><td><a href="#s14-11">③ statistical</a></td><td>equivalent bandwidth의 합 ${s(59)}</td><td>작은 loss 확률로 큰 절약 ${s(59)}</td><td>uncorrelated 가정, 험한 수학 ${s(59)}</td><td>source들이 서로 무관함</td></tr>
  <tr><td><a href="#s14-11">④ measurement-based</a></td><td>peak + 잰 average ${s(60)}</td><td>자기를 묘사 못 하는 traffic에도 ${s(60)}</td><td>얼마나 재나, 언제 잊나 ${s(60)}</td><td>과거가 미래와 비슷함</td></tr>
</table>
<table>
  <tr><th></th><th>ATM Forum (bandwidth를 봄) ${s(23)}</th><th>IETF (delay를 봄) ${s(23)}</th></tr>
  <tr><td>guaranteed service</td><td>CBR, VBR ${s(24)}</td><td>intolerant, tolerant ${s(26)}</td></tr>
  <tr><td>best effort</td><td>ABR, UBR ${s(25)}</td><td>interactive burst, interactive bulk, asynchronous bulk ${s(27)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">14장을 한 문단으로</b>
  traffic management는 바라는 것이 다른 user들에게 자원을 나눠 <b>utility의 합(social welfare)</b>을 크게 하는 일입니다. user마다의 utility function을 다 알 수 없으니 traffic을 등급으로 묶습니다. 크게는 <b>guaranteed service</b>와 <b>best effort</b>, 잘게는 ATM Forum의 CBR·VBR·ABR·UBR과 IETF의 tolerant·intolerant 등입니다. 장치는 <b>다섯 time scale</b>에 걸쳐 있습니다. RTT보다 짧은 층의 scheduling과 policing, RTT 층의 flow control과 <b>renegotiation</b>, session 층의 <b>signaling</b>(sender initiated의 SETUP, receiver initiated이고 soft state인 <b>RSVP</b>)과 <b>admission control</b>(peak-rate, worst-case, statistical, measurement-based), day 층의 <b>peak load pricing</b>, month 층의 <b>capacity planning</b>(traffic matrix, Erlang의 공식). 느린 층이 평균을 맞추고 빠른 층이 흔들림을 받습니다. 그리고 물음이 남습니다. 이 장치들에 돈을 쓸 것인가(small and smart), 그 돈으로 link를 더 깔 것인가(big and dumb). 답은 무엇이 얼마나 모자란가에 달려 있습니다.
</div>

${q('Q1. Keshav는 traffic class를 크게 어떻게 나누고, ATM Forum과 IETF는 각각 무엇을 기준으로 다시 나누는가?', `guaranteed service와 best effort로 나눕니다. ATM Forum은 bandwidth에 대한 민감함으로(GS: CBR, VBR / BE: ABR, UBR), IETF는 delay에 대한 민감함으로(GS: intolerant, tolerant / BE: interactive burst, interactive bulk, asynchronous bulk) 나눕니다(${sd(23)}).`)}
${q('Q2. CBR과 VBR을 "일정한 것"과 "변하는 것"으로 말하면?', `CBR은 bandwidth가 일정하고 quality가 변합니다. VBR은 quality가 일정하고 bandwidth가 변합니다(${sd(24)}).`)}
${q('Q3. ABR과 UBR의 차이는?', `ABR은 network의 신호(RM cell)를 따르면 loss가 0입니다. delay와 bandwidth의 보장은 없습니다. UBR은 ABR 같지만 feedback이 없고 loss의 보장이 없으며, 아마 더 쌉니다(${sd(25)}).`)}
${q('Q4. 다섯 time scale과 층마다의 장치를 하나씩 들면?', `RTT보다 짧음: scheduling, policing. RTT 이상: feedback flow control, retransmission, renegotiation. session: signaling, admission control. day: peak load pricing. weeks or months: capacity planning(${sd(31)}, ${sd(32)}).`)}
${q('Q5. static descriptor가 multiple-time-scale traffic에 모자란 까닭과 renegotiation의 답은?', `크기 B의 burst가 시간 T 동안 이어지면 loss가 0이려면 (P, 0)이나 (A, B)로 묘사해야 하고, T가 크면 P보다 조금만 낮게 serve해도 buffer가 아주 많이 필요합니다(${sd(35)}). renegotiation은 service rate를 traffic에 맞춥니다. 10초에 한 번쯤이면 bandwidth 요구가 거의 average rate까지 줄어듭니다. 값은 signaling overhead입니다(${sd(36)}).`)}
${q('Q6. resource translation이란? two-pass는 어떻게 하나?', `application이 청한 end-to-end quality를 hop마다의 요구로 옮기는 일입니다. two-pass는 가는 길(forward)에 최대로 잡고(거절될 수 있음), 오는 길(reverse)에 풉니다. open problem입니다(${sd(42)}).`)}
${q('Q7. RSVP의 특징 넷은?', `receiver initiated입니다. reservation state를 connection마다가 아니라 group마다 둡니다. PATH가 source 쪽으로의 next hop을 세우고 RESV가 reservation을 하며, RESV는 필요한 만큼만 거슬러 올라갑니다(${sd(47)}). router의 state는 주기적으로 refresh하는 soft state입니다(${sd(49)}).`)}
${q('Q8. VBR admission control의 네 방식은? ③의 열쇠가 되는 통찰은?', `peak-rate, worst-case, statistical guarantee, measurement-based입니다(${sd(54)}). call의 수가 늘수록 여러 source가 한꺼번에 burst를 보낼 확률이 줄어 rate의 합이 갈수록 매끄러워진다는 것입니다(${sd(57)}).`)}
${q('Q9. equivalent bandwidth란?', `source의 traffic이 가는 크기 B의 buffer를, loss의 확률이 l보다 작고 delay가 d보다 작도록 비워야 하는 rate입니다. admission control은 link의 equivalent bandwidth의 합이 capacity보다 작은지를 봅니다(${sd(58)}, ${sd(59)}).`)}
${q('Q10. peak 수요 100, off-peak 10, 값이 언제나 1일 때 C = 100과 C = 60의 두 utility는? peak 1, off-peak 0.2로 바꿔 수요가 60 / 50이 되면?', `C = 100: user −110, network 20. C = 60: user −150, network 60(${sd(65)}). 값을 달리하면 revenue 70, C = 60, user −70, network 60입니다. user의 utility가 network의 값을 치르지 않고 늘었습니다(${sd(66)}).`)}
${q('Q11. capacity planning의 네 단계는? ④가 어려운 까닭은?', `busy hour에 재기, traffic matrix 만들기, topology 정하기, capacity 매기기입니다(${sd(70)}). traffic의 실제 path가 routing protocol에 달려 있고, capacity가 큰 link가 routing에게 더 끌려 traffic을 더 날라 capacity가 더 필요해지는 돌고 도는 관계가 있습니다(${sd(74)}).`)}
${q('Q12. Erlang의 공식에서 A는 무엇이고, N = 5, A = 3의 blocking probability는?', `call load A = λm(평균 call arrival rate × 평균 call holding time)이고 단위는 erlang입니다. N = 5, A = 3이면 0.11입니다. load가 정해져 있을 때 N이 늘면 blocking probability는 exponential하게 줄어듭니다(${sd(75)}).`)}
${q('Q13. 100 Mbps link는 Internet user 몇 명을 받치나? (슬라이드의 rule of thumb)', `활동하는 user 한 명이 50 Kbps, fudge factor 2로 100 Kbps. busy hour에 40%가 활동하므로 2.5C / 100 Kbps = <b>2500명</b>입니다(${sd(78)}).`)}
${q('Q14. metaproblem은 무엇이고, macroscopic QoS의 세 regime은?', `user의 utility를 service alignment로 늘릴지 overprovisioning으로 늘릴지, 어느 쪽이 싼지 아무도 정말로는 모른다는 것입니다(small and smart 대 big and dumb, ${sd(89)}). 세 regime은 scarcity(micromanagement), medium(generic policy), plenty("우리는 벌써 거기에 왔나?")입니다(${sd(90)}).`)}

<div class="pager">
  <a href="ch13-flow-control.html">← 13장 Flow Control</a>
  <a href="ch15-common-protocols.html">15장 Common Protocols →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + PC + map + sum;
writeFileSync(new URL('../../study/neteng/ch14-traffic-management.html', import.meta.url), all);
console.log('written', all.length);
