import './ch15setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch15a.mjs');
const { PB } = await import('./ch15b.mjs');
const { PC } = await import('./ch15c.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['15.1', '세 network의 stack'], ['15.2', 'Digital hierarchy와 plesiochrony'], ['15.3', 'SDH와 SONET'], ['15.4', 'SS7'], ['15.5', 'IP'], ['15.6', 'Fragmentation'], ['15.7', 'TTL, traceroute, ICMP'], ['15.8', 'TCP'], ['15.9', 'HTTP'], ['15.10', 'ATM과 virtual path'], ['15.11', 'AAL'], ['15.12', 'SSCOP'], ['15.13', 'IP-over-ATM ①'], ['15.14', 'IP-over-ATM ②']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.15 Common Protocols — 네트워크 공학 학습 노트</title>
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
  <div class="kicker">CHAPTER 15 · 슬라이드 43장</div>
  <h1>Common Protocols — 원리가 실제 Protocol이 될 때</h1>
  <p>6장부터 14장까지는 <b>원리</b>였습니다. multiplexing, switching, scheduling, naming, routing, error control, flow control, traffic management. 15장은 그 원리들이 실제 protocol 안에 <b>어떻게 함께 앉았는지</b>를 봅니다. 저자의 말로 "grand finale"입니다. 세 network를 차례로 봅니다. <b>telephone</b>(digital hierarchy, SDH, SS7), <b>Internet</b>(IP, ICMP, TCP, HTTP), <b>ATM</b>(virtual path, AAL, SSCOP). 그리고 맨 끝에 둘을 겹친 <b>IP-over-ATM</b>. 눈여겨볼 것은 field의 이름이 아니라, 같은 원리가 세 곳에서 서로 다른 꼴로 나타나는 모습입니다. 이 장의 비유는 <b>철도</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🚆 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/common_protocols/common_protocols.pdf">Keshav 슬라이드 15장</a></td><td>Common Protocols, 43장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/2/" target="_blank" rel="noopener">2장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/3/" target="_blank" rel="noopener">3장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/5/" target="_blank" rel="noopener">5장</a></td><td>1.3(TDM), 1.4(traceroute), 1.5(layering), 2.2(HTTP), 3.4(reliable data transfer), 3.5(TCP), 4.3(IP), 4.5(IP hourglass), 5.6(ICMP)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 10강 Layering and Link Layer, 11강 Network Layer, Routing, 12강 End-to-end Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1.1절(isochronous multiplexing), 7.1.7절(best-effort contract), 7.2.5절(layer와 end-to-end argument), 7.3절(MTU), 7.4.4절(error reporting, MTU discovery), 7.5.4절(segment), 7.5.6절(flow control), 7.8.4절(ARP)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 TCP와 IP의 header는 그때의 것이고, ATM과 IP-over-ATM은 그 뒤로 거의 쓰이지 않게 된 기술입니다. 그래서 이 장의 뒤쪽 절(15.10–15.14)에는 맞는 강의가 없는 곳이 많고, 그런 절에는 그 사실을 적었습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다. 이 장은 그림과 표로만 된 슬라이드가 많아 원본 그림 파일을 내려받아 봤습니다(3, 4, 5, 6, 8, 9, 11, 12, 14, 15, 17, 22, 25, 30, 31, 33). 그 가운데 6과 14는 글자가 작아 다 읽지 못했고 해당 절에 그렇게 적었습니다. 이 노트의 그림은 슬라이드의 글과 그림을 이 노트가 새로 그린 것입니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>세 network 한눈에 비교</h2>
<p>이 장의 세 network를 같은 물음으로 나란히 놓았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 앞 장들과 이 노트의 풀이입니다.</p>
<table>
  <tr><th>물음</th><th>telephone</th><th>Internet</th><th>ATM</th></tr>
  <tr><td>나르는 단위</td><td>정해진 자리의 byte ${s(10)}</td><td>packet (header 20 byte) ${s(17)}</td><td>cell</td></tr>
  <tr><td>connection</td><td>있음</td><td>없음(IP). TCP가 끝에서 만듦 ${s(21)}</td><td>있음 ${s(26)}</td></tr>
  <tr><td>network가 약속하는 것</td><td>자리(일정한 rate)</td><td>없음: unreliable, best effort ${s(16)}</td><td>in-sequence, QoS. reliable은 아님 ${s(26)}</td></tr>
  <tr><td>data plane의 층</td><td>Voice/Fax가 Sonet/PDH 위에 바로 ${s(3)}</td><td>HTTP / Sockets / TCP·UDP / IP ${s(15)}</td><td>AAL / ATM ${s(25)}</td></tr>
  <tr><td>control plane</td><td>SS7: 따로 깐 network ${s(3)}, ${s(12)}</td><td>RSVP·OSPF, ICMP. IP에 실려 감 ${s(15)}</td><td>Q.2931 / SSCOP / AAL5. ATM에 실려 감 ${s(25)}</td></tr>
  <tr><td>묶어서 다루는 법</td><td>digital hierarchy, SDH ${s(4)}, ${s(8)}</td><td>(주소의 aggregation, 10장)</td><td>virtual path ${s(27)}</td></tr>
  <tr><td>reliable transport</td><td>SCCP와 MTP-2 (signaling에) ${s(12)}</td><td>TCP ${s(21)}</td><td>SSCOP (signaling에) ${s(34)}</td></tr>
  <tr><td>똑똑함이 있는 곳</td><td>network(control plane)</td><td>끝 host: end-to-end ${s(16)}</td><td>network</td></tr>
</table>
<table>
  <tr><th>같은 원리</th><th>이 장에서 나타난 꼴</th></tr>
  <tr><td>긴 것을 작은 단위에 나눠 싣기</td><td>IP fragmentation <a href="#s15-6">15.6</a> · AAL 3/4와 AAL 5 <a href="#s15-11">15.11</a></td></tr>
  <tr><td>정해진 자리에 "어디에 있는지"를 두기 (indirection)</td><td>SDH의 pointer <a href="#s15-3">15.3</a> · ARP server와 next-hop server <a href="#s15-13">15.13</a></td></tr>
  <tr><td>묶어서 위층만 보기 (hierarchy)</td><td>DS1–DS4 <a href="#s15-2">15.2</a> · virtual path <a href="#s15-10">15.10</a></td></tr>
  <tr><td>data와 control을 가르기</td><td>세 stack의 두 칸 <a href="#s15-1">15.1</a> · SS7 <a href="#s15-4">15.4</a></td></tr>
  <tr><td>가운데를 가늘게, 끝을 두껍게</td><td>IP <a href="#s15-5">15.5</a> · path MTU discovery <a href="#s15-6">15.6</a> · HTTP <a href="#s15-9">15.9</a></td></tr>
  <tr><td>흔한 경우에 맞추기, locality</td><td>AAL 5 <a href="#s15-11">15.11</a> · holding time <a href="#s15-14">15.14</a></td></tr>
  <tr><td>받는 쪽의 상태를 알아내기</td><td>TCP의 window와 persistence <a href="#s15-8">15.8</a> · SSCOP의 poll과 stat <a href="#s15-12">15.12</a></td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">15장을 한 문단으로</b>
  세 network의 실제 protocol을 봅니다. 셋 다 stack이 <b>data plane</b>과 <b>control plane</b>의 두 탑입니다. <b>telephone</b>은 call을 정해진 자리에 실어 묶고(DS1–DS4), 시계가 조금씩 다른 문제를 채움과 overhead로(plesiochronous), 뒤에는 <b>pointer</b>로(SDH) 풉니다. control은 따로 깐 packet network인 <b>SS7</b>이 맡습니다. <b>Internet</b>의 IP는 unreliable, best effort, end-to-end이고 그래서 어떤 link 위에나 놓입니다. fragmentation은 해로워 path MTU discovery로 피하고, TTL은 loop을 끝내며 ICMP와 함께 traceroute의 재료가 됩니다. TCP의 header 20 byte에는 12장과 13장의 장치(sequence number, ack, window, checksum)가 모여 있고, HTTP는 protocol을 단순하게 두고 복잡함을 browser에 둡니다. <b>ATM</b>은 connection-oriented, in-sequence, unreliable, QoS assured이고, VC를 <b>virtual path</b>로 묶어 table과 signaling을 줄입니다. cell 위에 packet을 얹는 AAL은 꼼꼼한 3/4에서 layering을 어기지만 효율적인 <b>AAL 5</b>로 갔고, signaling은 ack 없이 poll과 status로 도는 <b>SSCOP</b>가 나릅니다. <b>IP-over-ATM</b>은 broadcast가 없는 ATM에서 IP를 돌리려고 server들(ARP server, next-hop server, MARS)을 두고, connection을 언제 닫을지(holding time)를 재서 정합니다.
</div>

${q('Q1. 세 stack의 표에서 telephone의 data plane과 control plane은 각각 무엇으로 채워져 있는가?', `data plane은 application의 Voice/Fax가 datalink의 Sonet/PDH 위에 바로 놓이고 그 사이는 비어 있습니다. control plane(SS7)은 ASE/ISDN-UP와 TCAP, SCCP/MTP-3, MTP-2, MTP-1입니다(${sd(3)}).`)}
${q('Q2. plesiochronous란? justification은 무엇을 하는가?', `거의 synchronous라는 뜻입니다(${sd(5)}). output을 늘 조금 더 빠르게 돌리고, overhead로 어느 stream의 bit인지를 가립니다. overhead는 첫 level(DS1)을 빼고 어디에나 씁니다(${sd(6)}).`)}
${q('Q3. plesiochrony의 세 문제는?', `세계 곳곳의 hierarchy가 서로 맞지 않습니다. data가 흩어져 있어 call 하나를 꺼내기 어렵습니다. call의 묶음을 switch할 수 없습니다(${sd(7)}).`)}
${q('Q4. SDH의 frame은 어떤 꼴이고, pointer는 justification을 어떻게 하는가?', `9 rows, 90 columns이고 payload container를 125 microsecond마다 실어 보냅니다. overhead는 모두 header에 있습니다. 너무 빠르게 보내면 overhead의 byte 하나를 쓰고, 너무 느리게 보내면 byte 하나를 건너뛰고 pointer를 옮깁니다. payload envelope과 그 안의 call을 언제나 찾을 수 있어 add drop mux가 싸집니다(${sd(10)}).`)}
${q('Q5. SS7의 층을 아래에서부터 들고, call forwarding에서 SS7이 하는 일을 말하면?', `MTP-1(physical), MTP-2(framing, link-level error detection과 retransmission), MTP-3(routing), SCCP(connection, sequence number, segmentation과 reassembly, flow control), TCAP(RPC), ASE입니다(${sd(12)}). call이 오면 call setup protocol이 database에서 forwarding number를 찾아 있으면 reroute하는데, SS7이 registry ASE, database, call setup entity 사이의 communication을 맡습니다(${sd(13)}).`)}
${q('Q6. IP의 네 성질은?', `unreliable, best effort, end-to-end, IP on everything입니다(${sd(16)}).`)}
${q('Q7. fragmentation이 해로운 까닭 셋과 path MTU discovery의 방법은?', `일이 늘어나고, reassembly lockup이 생기고, error multiplication이 있습니다. path MTU discovery는 Don't fragment를 세운 큰 packet을 보내고, error가 오면 더 작은 것으로 해 봅니다(${sd(18)}).`)}
${q('Q8. TTL은 무엇을 위한 것이고 traceroute는 그것을 어떻게 쓰는가?', `hop마다 줄여 routing loop을 끝냅니다. router가 TTL을 0으로 줄이면 ICMP error packet을 보내므로, source가 TTL을 늘려 가며 packet을 보내고 error를 기다리면 길 위의 router가 차례로 드러납니다(${sd(19)}).`)}
${q('Q9. TCP의 window size field는 몇 bit이고, 0일 때 무엇이 필요한가?', `16 bit라 64 Kbyte까지이고(scaling을 쓰면 더) receiver가 다스립니다. 0이면 sender persistence가 필요합니다(${sd(23)}). window를 다시 여는 알림을 잃으면 둘 다 기다리게 되므로 sender가 가끔 작은 probe를 보내 지금의 window를 받아 냅니다(이 풀이는 이 노트의 것).`)}
${q('Q10. HTTP의 request 셋과 response의 세 부분은?', `request는 GET, HEAD, POST이고, response는 status, headers, body입니다. protocol은 단순하고 browser가 복잡합니다(${sd(24)}).`)}
${q('Q11. ATM의 네 성질과 virtual path의 좋은 점, 나쁜 점은?', `connection-oriented, in-sequence, unreliable, quality of service assured입니다(${sd(26)}). virtual path는 VCI의 높은 자리 bit들이고, 한 VP의 VCI들이 path와 resource reservation을 함께 씁니다. switch의 table 공간을 아끼고 lookup이 빨라지며 signaling을 피합니다. 자원을 낭비할 수 있습니다(${sd(27)}).`)}
${q('Q12. AAL 3/4와 AAL 5의 차이는?', `AAL 3/4는 EPDU마다 header와 trailer가 있고 거기에 더해 cell마다 header가 있습니다(${sd(31)}). AAL 5는 layering을 어기지만 효율적이고, header 안의 bit 하나가 frame의 끝을 표시합니다(${sd(32)}). format으로는 AAL 3/4의 cell이 data 44 byte, AAL 5는 frame 끝에 UU, CPI, LENGTH, CRC 32를 둡니다(${sd(31)}, ${sd(33)}).`)}
${q('Q13. SSCOP는 TCP와 무엇이 다른가?', `ack이 없습니다. sender가 poll하고 receiver가 status(cumulative ack과 window size)를 보냅니다. 순서가 어긋나면 receiver가 unsolicited status(ustat)를 보냅니다. flow control은 static window이고, 핵심 변수는 poll interval입니다(${sd(34)}).`)}
${q('Q14. IP-over-ATM의 세 핵심 문제와 address resolution의 풀이는?', `ATM은 connection-oriented이고 IP는 아니며, addressing scheme이 다르고, ATM LAN은 point-to-point인데 IP는 broadcast를 가정합니다(${sd(35)}). broadcast를 쓸 수 없으니 ATM host 하나를 ARP server로 정하고, Inverse ARP가 database를 저절로 만듭니다(${sd(37)}).`)}
${q('Q15. holding time problem이란? 슬라이드가 권하는 풀이는?', `IP packet을 보내려고 연 ATM connection을 언제 닫느냐의 문제입니다. locality 때문에 packet이 더 올 것 같아 잡아 두면 다음 call setup을 피하지만 holding time cost를 냅니다. inter-arrival time의 histogram을 만들어 앞으로의 도착이 그 분포를 따르리라고 보고, 기대 비용이 기대 이득을 넘으면 닫는 measurement-based heuristic이 거의 optimal하게 통합니다(${sd(43)}).`)}

<div class="pager">
  <a href="ch14-traffic-management.html">← 14장 Traffic Management</a>
  <a href="ch16-protocol-implementation.html">16장 Protocol Implementation →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + PC + map + sum;
writeFileSync(new URL('../../study/neteng/ch15-common-protocols.html', import.meta.url), all);
console.log('written', all.length);
