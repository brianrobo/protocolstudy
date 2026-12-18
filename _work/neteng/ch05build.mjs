import './ch05setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch05a.mjs');
const { PB } = await import('./ch05b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['5.1', 'Peer entity와 Protocol'], ['5.2', '예: File 보내기'], ['5.3', 'Service와 Layering'], ['5.4', 'SAP, PDU, SDU'], ['5.5', 'Layering의 좋은 점'], ['5.6', 'Layering의 문제'], ['5.7', 'ISO OSI reference model'], ['5.8', 'Physical과 Datalink'], ['5.9', 'Network layer'], ['5.10', 'Transport layer'], ['5.11', 'Session, Presentation, Application'], ['5.12', '왜 일곱 층인가']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.5 Protocol Layering — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 일곱 층 한눈에 보기</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 5 · 슬라이드 31장</div>
  <h1>Protocol Layering — 숨겨서 얻는 것과 잃는 것</h1>
  <p>Part 1의 마지막 장입니다. 앞의 세 장이 network 셋을 하나씩 봤다면, 이 장은 그 모두에 쓰이는 <b>짜는 방식</b>을 봅니다. 같은 높이의 둘(<b>peer</b>)이 지키는 약속이 <b>protocol</b>이고, 그 protocol이 위에게는 <b>service</b>로 보입니다. service 위에 protocol을 다시 얹는 것이 <b>layering</b>입니다. 층은 속을 숨겨서 바꾸기 쉽게 하고, 바로 그 숨김 때문에 performance를 놓치기도 합니다. 뒤 절반은 ISO OSI의 <b>일곱 층</b>을 우편과 Internet의 예로 하나씩 보고, 마지막에 "왜 일곱인가"를 셉니다. 슬라이드의 답은 "적어도 다섯, 일곱은 지나쳐 보인다"입니다. 슬라이드가 우편을 예로 쓰므로 이 노트의 비유는 그와 겹치지 않게 <b>도시락 배달</b>로 잡았습니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🍱 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/protocol_layering/protocol_layering.pdf">Keshav 슬라이드 5장</a></td><td>Protocol Layering, 31장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/3/" target="_blank" rel="noopener">3장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/6/" target="_blank" rel="noopener">6장</a></td><td>1.1(protocol의 정의), 1.5(layering, encapsulation, 다섯 층), 3.1과 3.2(transport와 network의 견줌, demultiplexing), 3.4(rdt2.0), 4.1(forwarding과 routing, 두 plane), 4.5(IP hourglass), 6.1(link layer의 service와 NIC)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>10강 Layering and Link Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.2절 Getting Organized: Layers (7.2.1 layers, 7.2.2 link layer, 7.2.3 network layer, 7.2.4 end-to-end layer, 7.2.5 additional layers와 end-to-end argument)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드에는 물음만 있고 답이 없는 곳이 둘 있습니다("what is the SDU header?"는 5.4절, "detect lost letters (how?)"는 5.10절). 둘 다 <b>이 노트의 풀이</b>로 답했습니다. 그림이 있는 슬라이드(2, 15)는 원본 그림 파일을 내려받아 봤고, 2의 작은 글자는 일부만 읽었습니다. 이 장은 두 강의가 모두 한 절씩을 들여 가르치는 주제라 모든 절에 맞는 강의가 있습니다. 세 자료는 층의 수를 다르게 셉니다(Keshav 일곱, Kurose 다섯, MIT 교재 셋). 그 차이를 5.7절의 🎬에 적었습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>일곱 층 한눈에 보기</h2>
<p>슬라이드 16–29의 내용을 한 표로 모았습니다. 괄호 안은 슬라이드 번호입니다. 맨 오른쪽 두 칸(Kurose와 MIT 교재가 그 층을 무엇이라 부르는가)은 강의 자료에서 읽은 것입니다.</p>
<table>
  <tr><th>층</th><th>하는 일</th><th>우편의 예</th><th>Internet의 예</th><th>Kurose의 다섯 층</th><th>MIT 교재의 세 층</th></tr>
  <tr><td>Application</td><td>network를 쓰는 application. 다른 layer에 service를 주지 않음 ${s(29)}</td><td>우편을 쓰는 사람 ${s(29)}</td><td>(HTTP 등. 슬라이드 10)</td><td>application</td><td rowspan="4">end-to-end</td></tr>
  <tr><td>Presentation</td><td>application data를 만짐. data representation의 차이를 감춤. encrypt ${s(28)}</td><td>translator ${s(28)}</td><td>표준 없음. network byte order만 ${s(28)}</td><td>(없음)</td></tr>
  <tr><td>Session</td><td>duplex, expedited data delivery, synchronization ${s(26)}</td><td>chief clerk ${s(27)}</td><td>표준 없음 ${s(27)}</td><td>(없음)</td></tr>
  <tr><td>Transport</td><td>error control, flow control, multiplexing ${s(23)}, ${s(24)}</td><td>없음. 한다면 customer가 ${s(25)}</td><td>TCP, UDP ${s(25)}</td><td>transport</td></tr>
  <tr><td>Network</td><td>link를 이어 end-to-end link를 만듦. route, address, forward, schedule, drop ${s(19)}, ${s(20)}</td><td>routing table, forward, static routing ${s(22)}</td><td>IP. 무엇 위에나, best-effort만 ${s(22)}</td><td>network</td><td>network</td></tr>
  <tr><td>Datalink</td><td>frame. MAC과 logical link control ${s(17)}</td><td>mail bag이 편지를 "frame" ${s(18)}</td><td>Ethernet, FDDI, SONET, HDLC ${s(18)}</td><td>link</td><td rowspan="2">link</td></tr>
  <tr><td>Physical</td><td>bit를 옮김. coding, connector, bit-level synchronization ${s(16)}</td><td>기차, 비행기, 밴, 자전거, 배 ${s(16)}</td><td>wire, wireless link, satellite channel ${s(16)}</td><td>physical</td></tr>
</table>
<table>
  <tr><th>이 장의 낱말</th><th>뜻</th><th>어디에서</th></tr>
  <tr><td>peer entity</td><td>같은 높이에서 서로 통신하는 둘 (customer A와 B, postal worker A와 B)</td><td>${sd(2)}</td></tr>
  <tr><td>protocol</td><td>peer 사이의 communication을 다스리는 rule과 format의 모음. syntax, semantics, actions를 말해 줌</td><td>${sd(3)}, ${sd(5)}</td></tr>
  <tr><td>service</td><td>peer들이 protocol을 써서 higher-level peer에게 주는 것</td><td>${sd(6)}</td></tr>
  <tr><td>layering</td><td>protocol A가 제 실행의 한 step으로 protocol B를 쓰는 dependency</td><td>${sd(7)}</td></tr>
  <tr><td>SAP</td><td>upper layer와 lower layer 사이의 interface</td><td>${sd(8)}</td></tr>
  <tr><td>PDU, SDU</td><td>peer 사이에 주고받는 packet, upper layer가 건네준 packet. PDU = SDU + header 또는 trailer</td><td>${sd(8)}</td></tr>
  <tr><td>layering violation</td><td>정보를 숨기지 않아 한 layer의 변경이 모든 곳의 변경을 부르는 것</td><td>${sd(11)}</td></tr>
  <tr><td>data plane, control plane</td><td>모든 byte를 만지며 forward하고 schedule하는 쪽, data byte를 만지지 않고 routing과 call을 맡는 쪽</td><td>${sd(21)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">5장을 한 문단으로</b>
  같은 높이에서 통신하는 둘이 <b>peer</b>이고, peer 사이의 rule과 format의 모음이 <b>protocol</b>입니다. protocol은 message의 syntax, semantics, 받았을 때의 action을 말해 줍니다. 서툰 file transfer protocol의 예가 보이듯, 잘못될 때의 경우까지 빠짐없이 정해야 합니다. protocol은 위에서 보면 <b>service</b>입니다. protocol A가 제 실행의 한 step으로 protocol B를 쓰는 것이 <b>layering</b>이고 subroutine과 같습니다. 층 사이의 interface가 SAP, 위에서 받은 것이 SDU, peer에게 보내는 것이 PDU이며 PDU = SDU + header입니다. 층의 key idea는 <b>information hiding</b>입니다. service만 정하면 구현을 몰라도 되어 변경이 decouple되고, 문제가 작은 조각으로 나뉘며, 아래 층을 여럿이 reuse합니다. 그러나 숨긴 정보가 performance에 필요할 때가 있습니다. flow control이 lossy link의 loss를 congestion으로 잘못 읽는 것이 그 예입니다. protocol design의 art는 performance에 필요한 만큼만 정보를 새게 하는 것입니다. <b>ISO OSI</b>는 reference model, service architecture, protocol architecture의 세 겹이고 일곱 층을 둡니다. physical은 bit를 옮기고, datalink는 frame으로 묶으며 MAC과 logical link control을 둡니다. network는 link를 이어 end-to-end link를 만들고 route와 address를 주며, connection-oriented network에서는 data plane과 control plane을 가릅니다. transport는 raw한 service 위에 error control, flow control, multiplexing을 얹습니다(TCP는 셋 다, UDP는 multiplexing만). session과 presentation은 흔하지 않고 Internet에는 표준이 없습니다. 층의 수를 세어 보면 top과 bottom으로 2, datalink로 3, hop-by-hop과 end-to-end로 5입니다. <b>적어도 5가 필요하고 7은 지나쳐 보이며, 기능은 다른 layer에 둘 수 있습니다.</b>
</div>

${q('Q1. peer entity란? protocol이란?', `customer A와 B, postal worker A와 B처럼 같은 높이에서 통신하는 둘이 peer입니다(${sd(2)}). protocol은 통신하는 peer 사이의 communication을 다스리는 rule과 format의 모음이고(valid message의 집합, message마다의 meaning), peer 사이의 cooperation이 필요한 function에는 어느 것에나 필요합니다(${sd(3)}).`)}
${q('Q2. 슬라이드 4의 단순한 file transfer protocol의 세 문제는?', `bit 하나의 corruption에 file 전체를 다시 보내야 합니다. link가 죽으면 어떻게 되는지가 없습니다. not-OK message 자체가 corrupt되면 어떻게 되는지가 없습니다(${sd(4)}).`)}
${q('Q3. protocol이 말해 주는 세 가지는?', `message의 syntax(어떤 field가 어떤 format으로 있나), semantics(message가 무엇을 뜻하나), 그리고 message를 받았을 때 할 action입니다(${sd(5)}).`)}
${q('Q4. protocol을 service로 본다는 것은? layering이란?', `peer entity들이 protocol을 써서 higher-level peer entity에게 service를 준다는 것입니다. postal worker들은 customer에게 unreliable letter transfer service라는 abstraction을 줍니다(${sd(6)}). protocol A가 제 실행의 한 step으로 protocol B를 쓰는 dependency가 layering이고 subroutine과 같습니다(${sd(7)}).`)}
${q('Q5. SAP, PDU, SDU의 뜻과 셋의 관계는? 우편의 예에서 SDU header는 무엇인가?', `SAP는 upper layer와 lower layer 사이의 interface, PDU는 peer entity 사이에 주고받는 packet, SDU는 upper layer가 건네준 packet이고 PDU = SDU + optional header or trailer입니다. 우편에서 customer의 PDU이자 postal service의 SDU가 letter이고 postal service의 PDU가 mailbag입니다(${sd(8)}). SDU header에 대한 답은 슬라이드에 없고, mailbag에 달린 꼬리표(어느 우체국에서 어느 우체국으로)라는 것은 이 노트의 풀이입니다.`)}
${q('Q6. protocol stack의 key idea와 layering의 세 가지 좋은 점은?', `layer가 주는 service를 정하고 나면 구현의 세부를 더 알 필요가 없다는 것, 곧 information hiding이고 변경을 decouple합니다(${sd(9)}). 좋은 점은 복잡한 문제를 작은 조각으로 나눔, 구현 세부의 abstraction(service interface만 지키면 implementation을 바꿀 수 있음), 기능의 reuse입니다(${sd(10)}).`)}
${q('Q7. layering의 문제는? 슬라이드의 예는?', `layering은 정보를 숨기는데, 때로는 숨긴 정보가 performance를 높이는 데 쓰일 수 있습니다. flow control protocol이 packet loss를 언제나 congestion 때문이라고 생각하면, loss가 lossy link 때문일 때 망가집니다(${sd(11)}). protocol design의 art는 좋은 performance를 낼 만큼만 정보를 leak하되 한 layer의 작은 변경이 다른 layer의 변경을 부르지 않게 하는 것입니다(${sd(12)}).`)}
${q('Q8. protocol이 open하다는 것은? OSI의 세 겹은?', `protocol의 세부가 공개되어 있고, 변경을 관리하는 조직의 membership과 transaction이 공중에게 열려 있다는 것입니다(${sd(13)}). 세 겹은 reference model(layer, service 등의 formal한 정의), service architecture(각 layer의 service와 SAP), protocol architecture(그것을 구현하는 protocol의 모음)입니다(${sd(14)}).`)}
${q('Q9. datalink layer가 들여오는 것과 두 sublayer는?', `frame(함께 속하는 bit의 묶음)이라는 생각을 들여오고 begin과 end marker로 경계를 긋습니다. broadcast link에서 주소와 차례를 맡는 것이 Medium Access sublayer(MAC)이고, corrupt된 packet을 다시 보내고 rate를 고르는 것이 그 위의 logical link control sublayer입니다(${sd(17)}). datalink는 software의 첫 층이고 physical link의 성질에 크게 의존합니다(${sd(18)}).`)}
${q('Q10. network layer의 일은? 두 종류의 network layer는 어떻게 다른가?', `link를 logically concatenate해 end-to-end link의 abstraction을 만들고, route를 계산하고, datalink의 별난 점을 감추고, unique한 address를 줍니다(${sd(19)}). intermediate system에서는 routing table 만들기, forward, schedule, drop을 합니다(${sd(20)}). datagram network에서는 routing과 forwarding을 둘 다 주고, connection-oriented network에서는 모든 byte를 만지는 data plane과 data byte를 만지지 않는 control plane(routing, call-establishment, call-teardown)을 가릅니다(${sd(21)}).`)}
${q('Q11. transport layer의 세 일은? TCP와 UDP는 각각 무엇을 주는가?', `network의 raw한 end-to-end service 위에 error control, flow control(${sd(23)}), multiplexing(port number, ${sd(24)})을 얹습니다. TCP는 error control, flow control, multiplexing을 주고 UDP는 multiplexing만 줍니다. postal system에는 transport layer가 없고 한다면 customer가 합니다(${sd(25)}).`)}
${q('Q12. session layer와 presentation layer가 하는 일은? Internet에서는?', `session layer는 duplex, expedited data delivery, synchronization을 주지만 흔하지 않고(${sd(26)}) Internet에는 표준이 없습니다(${sd(27)}). presentation layer는 header가 아니라 application data를 만지며 data representation의 차이(예: endian-ness)를 감추고 encrypt할 수 있습니다. Internet은 2 byte와 4 byte 정수의 network byte order만 정합니다(${sd(28)}).`)}
${q('Q13. "왜 일곱 층인가"에 대한 슬라이드의 셈은?', `top과 bottom이 필요해 2, physical link를 감출 datalink가 필요해 3, end-to-end와 hop-by-hop의 action이 둘 다 필요하니 network와 transport가 들어 5입니다. session과 presentation은 그리 중요하지 않고 자주 무시됩니다. 그래서 적어도 5가 필요하고 7은 지나쳐 보입니다. 기능을 다른 layer에 둘 수 있다는 점도 적습니다(${sd(31)}).`)}

<div class="pager">
  <a href="ch04-atm.html">← 4장 ATM Networks</a>
  <a href="ch06-system-design.html">6장 System Design →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch05-protocol-layering.html', import.meta.url), all);
console.log('written', all.length);
