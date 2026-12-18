import './ch13setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch13a.mjs');
const { PB } = await import('./ch13b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['13.1', 'Flow control 문제'], ['13.2', 'Open loop과 closed loop'], ['13.3', 'Traffic descriptor'], ['13.4', 'Peak rate와 average rate'], ['13.5', 'LBAP와 leaky bucket'], ['13.6', 'Closed loop의 갈래'], ['13.7', 'On-off, stop-and-wait, static window'], ['13.8', 'DECbit'], ['13.9', 'TCP'], ['13.10', 'Vegas, NETBLT, packet pair'], ['13.11', 'ATM EERC, 비교, hybrid']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.13 Flow Control — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ Closed loop 방식 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 13 · 슬라이드 57장</div>
  <h1>Flow Control — 얼마나 빨리 보낼 것인가</h1>
  <p>12장은 잃은 것을 되찾는 법이었습니다. 13장은 그 앞의 물음입니다. 애초에 <b>얼마나 빨리</b> 보내야 넘치지 않고 놀지도 않을까. 알맞은 값은 길 위의 가장 느린 곳(bottleneck)이 정하는데, sender는 그곳을 보지 못합니다. 길은 둘입니다. 미리 <b>약속받기</b>(open loop: traffic descriptor, leaky bucket)와 <b>재면서 따라가기</b>(closed loop: window, DECbit, TCP, packet pair, ATM의 explicit rate). 이 장의 비유는 <b>고속도로</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🚗 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/flow_control/flow_control.pdf">Keshav 슬라이드 13장</a></td><td>Flow Control, 57장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/3/" target="_blank" rel="noopener">Kurose 강의 3장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a></td><td>3.5 TCP(flow control), 3.6 Principles of Congestion Control, 3.7 TCP Congestion Control, 3.4(stop-and-wait의 성능), 1.3(circuit과 packet switching)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>12강 End-to-end Layer, 13강 Congestion Control</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.5.6절 Overlapping and Flow Control, 7.6절 Congestion Control(7.6.2–7.6.5, Sidebar 7.8, 7.9)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 TCP는 Tahoe와 Reno까지이고, ATM Forum의 방식이 한창 논의되던 때의 내용입니다. <b>이 장은 용어가 다른 자료와 다릅니다.</b> Keshav는 receiver에 맞추는 일과 network에 맞추는 일을 모두 flow control이라고 부르고, Kurose와 MIT 교재는 뒤의 것을 congestion control이라고 부릅니다(13.1절). <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다. <b>슬라이드의 그림도 대부분 보지 못했습니다.</b> 이 장은 원본 그림 파일이 1쪽과 50–57쪽만 서버에 남아 있어, 그림이 있었을 슬라이드 5, 16, 17, 19, 38, 44, 48은 PDF의 글자만 읽었습니다. 해당 절에 그 사실을 적었고, 그 절의 그림은 슬라이드의 글을 이 노트가 그린 것입니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>Closed loop 방식 한눈에 비교</h2>
<p>슬라이드 56이 늘어놓은 여덟 방식을 13.6절의 세 선택(state를 어떻게 재나, 무엇을 조절하나, 어디에서 조절하나)으로 나눠 봤습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>방식</th><th>세대</th><th>state를 재는 법</th><th>조절하는 것</th><th>눈여겨볼 점</th></tr>
  <tr><td><a href="#s13-7">on-off</a></td><td>first</td><td>receiver의 ON/OFF ${s(27)}</td><td>보냄/멈춤</td><td>RTT가 작을 때만. bursty ${s(27)}</td></tr>
  <tr><td><a href="#s13-7">stop-and-wait</a></td><td>first</td><td>ack ${s(28)}</td><td>window = 1</td><td>RTT마다 많아야 하나 ${s(29)}</td></tr>
  <tr><td><a href="#s13-7">static window</a></td><td>first</td><td>ack</td><td>고정 window</td><td>optimal은 bR. b가 바뀌면 틀림 ${s(30)}, ${s(31)}</td></tr>
  <tr><td><a href="#s13-8">DECbit</a></td><td>second</td><td>explicit: router가 세운 bit ${s(32)}</td><td>dynamic window, AIMD ${s(36)}</td><td>협조를 가정. connection별 state ${s(37)}</td></tr>
  <tr><td><a href="#s13-9">TCP (Tahoe, Reno)</a></td><td>second</td><td>implicit: loss ${s(39)}</td><td>dynamic window, AIMD ${s(39)}</td><td>router의 도움 없음. loss를 일으킴 ${s(43)}</td></tr>
  <tr><td><a href="#s13-10">TCP Vegas</a></td><td>second</td><td>implicit: expected와 actual throughput의 차이 ${s(45)}</td><td>보내는 rate ${s(45)}</td><td>loss 전에 알아챔</td></tr>
  <tr><td><a href="#s13-10">NETBLT</a></td><td>second</td><td>implicit: 받은 rate와 보낸 rate ${s(46)}</td><td>rate ${s(46)}</td><td>error control과 떼어 놓음. buffer마다 한 번이라 느림 ${s(46)}</td></tr>
  <tr><td><a href="#s13-10">packet pair</a></td><td>second</td><td>implicit: 쌍의 간격 ${s(47)}</td><td>rate. 예측으로 ${s(49)}</td><td>round robin을 가정 ${s(47)}</td></tr>
  <tr><td><a href="#s13-11">ATM Forum EERC</a></td><td>second</td><td>explicit: RM cell의 rate ${s(52)}</td><td>rate (ACR) ${s(53)}</td><td>정확한 rate. ER 계산이 어려움 ${s(54)}, ${s(55)}</td></tr>
</table>
<table>
  <tr><th>descriptor</th><th>parameter</th><th>좋은 점</th><th>약점</th></tr>
  <tr><td><a href="#s13-4">peak rate</a></td><td>최소 간격 또는 구간 최고 rate ${s(13)}</td><td>verifiable, preservable, usable ${s(11)}</td><td>representative하지 않음 ${s(11)}. 극단에 민감 ${s(13)}</td></tr>
  <tr><td><a href="#s13-4">average rate</a></td><td>t와 a ${s(14)}</td><td>outlier에 덜 휘둘림 ${s(14)}</td><td>jumping window는 경계에서 두 배를 허락</td></tr>
  <tr><td><a href="#s13-5">LBAP</a> (leaky bucket)</td><td>r과 s ${s(15)}</td><td>outlier에 휘둘리지 않음 ${s(15)}. 네 요건을 "어느 정도" 갖춤 ${s(20)}</td><td>여러 time scale의 traffic ${s(20)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">13장을 한 문단으로</b>
  flow control은 sender의 rate를 receiver와 network가 처리할 수 있는 rate에 맞추는 일입니다. 너무 느리면 시간을, 너무 빠르면 buffer를 잃습니다. <b>open loop</b>는 traffic을 <b>descriptor</b>로 미리 말하고 network가 받아들인 뒤 그 안에서 보냅니다. descriptor는 representative, verifiable, preservable, usable해야 하고, peak rate와 average rate를 거쳐 <b>LBAP</b>(rt + s)와 그 regulator인 <b>leaky bucket</b>에 닿습니다. <b>closed loop</b>는 약속 없이 보내면서 따라갑니다. first generation은 receiver에만 맞추고(on-off, stop-and-wait, static window. optimal window는 <b>bR</b>), second generation은 network의 state에 반응합니다. 선택은 셋입니다. explicit이냐 implicit이냐, window냐 rate냐, hop-by-hop이냐 end-to-end냐. <b>DECbit</b>은 router가 세운 bit로, <b>TCP</b>는 loss로, <b>Vegas</b>와 <b>packet pair</b>는 시간을 재서, <b>ATM EERC</b>는 RM cell에 담긴 rate로 압니다. 어느 것이 가장 좋으냐에 간단한 답은 없습니다.
</div>

${q('Q1. 너무 느리게 보내면, 너무 빠르게 보내면 각각 무엇이 문제인가?', `너무 느리면 시간을 낭비하고, 너무 빠르면 buffer overflow로 이어질 수 있습니다(${sd(2)}).`)}
${q('Q2. open loop flow control의 두 단계에서 network가 하는 일은?', `call setup에서는 parameter를 정해 놓고 call을 받아들이거나 거절합니다. data transmission에서는 user를 police하고, scheduling policy로 QoS를 줍니다(${sd(7)}).`)}
${q('Q3. traffic descriptor의 네 요건은? peak rate는 무엇이 모자란가?', `representativity, verifiability, preservability, usability입니다(${sd(10)}). peak rate는 verifiable, preservable, usable하지만 representative하지 않습니다(${sd(11)}).`)}
${q('Q4. jumping window와 moving window의 차이는?', `jumping window는 잇닿은 길이 t의 구간마다 a bit만 보내고 regulator가 구간마다 처음으로 되돌립니다. moving window는 길이 t의 모든 구간에서 a bit만 보내고, regulator가 t초보다 전에 보낸 packet을 잊습니다(${sd(14)}).`)}
${q('Q5. LBAP의 r과 s는 무엇이고, 그 regulator는?', `길이 t의 어느 active interval에서든 보낸 bit가 rt + s보다 작습니다. r은 long term rate, s는 burst limit입니다(${sd(15)}). regulator는 leaky bucket입니다. token bucket이 rate r로 차고 token의 최대 수는 s보다 작습니다(${sd(16)}).`)}
${q('Q6. window가 rate보다 좋은 점 둘과 rate가 좋은 점 둘은?', `window는 촘촘한 timer가 필요 없고 self-limiting합니다. rate는 control이 더 촘촘하고, flow control과 error control이 묶이지 않습니다(${sd(25)}).`)}
${q('Q7. bottleneck이 초당 500 packet, RTT가 0.2초이면 optimal window는?', `w &gt; bR = 500 × 0.2 = <b>100 packet</b>입니다. 이것이 bandwidth delay product입니다(${sd(30)}). 숫자는 이 노트의 예입니다.`)}
${q('Q8. DECbit에서 router와 source의 규칙은?', `router는 mean queue length가 1.0을 넘으면 demand가 fair share를 넘는 source에게, 2.0을 넘으면 모두에게 bit를 세웁니다(${sd(35)}). source는 지난 window와 지금 window에 걸쳐 bit를 재고, 50%가 넘게 세워져 있으면 window를 줄이고 아니면 늘립니다. additive increase, multiplicative decrease입니다(${sd(36)}).`)}
${q('Q9. TCP의 slow start와 congestion avoidance는 window를 어떻게 늘리나? Tahoe와 Reno의 차이는?', `slow start는 RTT마다 두 배(ack 하나에 + 1), congestion avoidance는 RTT마다 + 1입니다(${sd(40)}). Tahoe는 timeout과 fast retransmit 모두에서 window를 1로 떨어뜨리고, Reno는 timeout에는 1로, fast retransmit에는 앞 크기의 절반으로 줄입니다(${sd(41)}).`)}
${q('Q10. TCP의 약점 넷은?', `loss가 꼭 overload는 아니라는 점(무선), overload에 self-blame하는 점(FCFS에서 문제), overload를 loss가 나야만 알아채 steady state에서 스스로 loss를 일으키는 점, connection마다 적어도 bR/3의 buffer가 필요한 점입니다(${sd(43)}).`)}
${q('Q11. packet pair는 bottleneck의 rate를 어떻게 알아내나? 무엇을 가정하나?', `모든 bottleneck이 round robin 순서로 service한다고 가정합니다. 그러면 receiver에서의 packet 사이 간격(= ack 간격)이 1 / (가장 느린 server의 rate)입니다(${sd(47)}).`)}
${q('Q12. ATM Forum EERC가 DECbit보다 나은 점과 문제는?', `source가 정확한 rate를 알고, Initial cell rate가 0이 아니라 보수적인 증가를 피할 수 있습니다(${sd(54)}). 문제는 data path에 RM cell이 섞이는 것, ER을 계산하기 어려운 것, interoperability의 값으로 efficiency가 낮아지는 것입니다(${sd(55)}).`)}

<div class="pager">
  <a href="ch12-error-control.html">← 12장 Error Control</a>
  <a href="ch14-traffic-management.html">14장 Traffic Management →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch13-flow-control.html', import.meta.url), all);
console.log('written', all.length);
