import './ch10setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch10a.mjs');
const { PB } = await import('./ch10b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['10.1', 'Name과 address'], ['10.2', 'Hierarchical naming'], ['10.3', 'Addressing과 aggregation'], ['10.4', 'IPv4와 class'], ['10.5', 'Subnetting과 CIDR'], ['10.6', 'DHCP, IPv6, ATM'], ['10.7', 'Name resolution과 DNS'], ['10.8', 'ARP']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.10 Naming and Addressing — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 식별자 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 10 · 슬라이드 21장</div>
  <h1>Naming and Addressing — 무엇이라 부르고 어디로 보낼까</h1>
  <p>9장까지는 packet이 switch 안에서 어떻게 다뤄지는지 봤습니다. 10장은 그 앞의 물음입니다. 상대를 <b>무엇이라 부르고</b>, packet에 <b>무엇을 적어</b> 보낼까. 답은 식별자 셋의 사슬입니다. 사람이 쓰는 <b>name</b>, router가 읽는 <b>address</b>, 마지막 hop에서 쓰는 <b>datalink address</b>. 그리고 그 사이를 잇는 두 번의 resolution(<b>DNS</b>, <b>ARP</b>). 장이 짧지만(슬라이드 21장) 6장의 기법이 거의 다 나옵니다. hierarchy, indirection, soft state, caching. 이 장의 비유는 <b>우편과 주소</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">📮 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/naming_and_addressing/naming_and_addressing.pdf">Keshav 슬라이드 10장</a></td><td>Naming and Addressing, 21장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/2/" target="_blank" rel="noopener">Kurose 강의 2장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/6/" target="_blank" rel="noopener">6장</a></td><td>2.4 DNS, 4.3 The Internet Protocol(addressing, DHCP, IPv6), 6.4 Switched LANs(MAC address, ARP)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다. 6.4절은 영상이 없고 슬라이드만 있습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>10강 Layering and Link Layer, 11강 Network Layer, Routing</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA). 4강(Naming)과 14강(Distributed naming)이 이 장의 주제와 맞닿아 있지만, 그 읽을거리(교재 Part I의 2–4장)는 구하지 못해 <b>설명에 쓰지 않았습니다</b>. 영상 주소만 남깁니다: <a href="https://youtu.be/zm2VP0kHl1M" target="_blank" rel="noopener">4강</a> · <a href="https://youtu.be/Tpnla9TdOyY" target="_blank" rel="noopener">14강</a>.</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.4.3절 Hierarchical Address Assignment, 7.8.4절 The Address Resolution Protocol</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다. 이 장에서는 indirection, hierarchy, soft state, common case가 나옵니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 DNS를 맡는 기관이나 IPv6의 전망은 그때 기준입니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼고, 영상에서 실제로 그렇게 말하는지는 확인하지 못했습니다. 그림이 든 슬라이드(5, 9, 12, 14, 20)는 원본 그림을 내려받아 보고 설명했습니다. 12와 14의 그림은 해상도가 낮아 숫자를 다 읽지 못했고, 읽은 범위를 본문에 적었습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>식별자 한눈에 비교</h2>
<p>이 장에 나온 식별자와 resolution을 두 표로 모았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>식별자</th><th>누가 읽나</th><th>모양</th><th>hierarchy가 따르는 것</th><th>옮기면</th></tr>
  <tr><td><a href="#s10-1">name</a></td><td>사람 ${s(4)}</td><td>길고 가변 ${s(4)}</td><td>naming authority(관리) ${s(6)}</td><td>그대로. resolution table만 고침 ${s(4)}</td></tr>
  <tr><td><a href="#s10-3">전화번호</a> (E.164)</td><td>사람이 누르고 switch가 읽음</td><td>가변 길이 ${s(8)}</td><td>country code → area prefix ${s(8)}</td><td></td></tr>
  <tr><td><a href="#s10-4">IPv4 address</a></td><td>router</td><td>4 byte 고정 ${s(9)}</td><td>network number → host number ${s(9)}</td><td>바뀜(자리를 담으므로)</td></tr>
  <tr><td><a href="#s10-6">IPv6 address</a></td><td>router</td><td>128 bit ${s(16)}</td><td>registry → provider → subscriber → subnet ${s(16)}</td><td></td></tr>
  <tr><td><a href="#s10-6">ATM NSAP address</a></td><td>switch</td><td>가변 7–20 byte ${s(17)}</td><td>naming authority → addressing domain → subnet ${s(17)}</td><td></td></tr>
  <tr><td><a href="#s10-8">IEEE 802 address</a></td><td>같은 LAN의 interface</td><td>vendor code + interface 번호 ${s(20)}</td><td>vendor(만든 곳). 자리와 무관</td><td>그대로</td></tr>
</table>
<table>
  <tr><th>resolution</th><th>무엇에서 무엇을</th><th>찾는 범위</th><th>방법</th><th>cache</th></tr>
  <tr><td><a href="#s10-7">DNS</a></td><td>name → IP address</td><td>온 세상</td><td>hierarchy를 따라 name server에게 물음. 책임을 delegate ${s(19)}</td><td>두고 time out ${s(19)}</td></tr>
  <tr><td><a href="#s10-8">ARP</a></td><td>IP address → datalink address</td><td>local subnet ${s(21)}</td><td>broadcast로 묻고 주인(또는 proxy)이 답함 ${s(21)}</td><td>두고 time out ${s(21)}</td></tr>
  <tr><td><a href="#s10-8">ARP server</a></td><td>위와 같음</td><td>point-to-point LAN ${s(21)}</td><td>server에 등록하고 server에게 물음 ${s(21)}</td><td></td></tr>
  <tr><td><a href="#s10-6">DHCP</a> (거꾸로: address를 받음)</td><td>새 host → IP address</td><td>subnet</td><td>discover, offer, request, ack ${s(15)}</td><td>lease가 끝나면 회수 ${s(15)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">10장을 한 문단으로</b>
  host를 가리키는 것은 둘입니다. 사람이 쓰는 <b>name</b>과 기계가 읽는 <b>address</b>. 둘을 표로 이으면(indirection) 기계를 옮겨도 표만 고치면 됩니다. 둘 다 <b>hierarchy</b>입니다. name space를 잘라 맡기면 서로 묻지 않고도 유일함이 보장됩니다. address의 hierarchy는 하나를 더 줍니다. 자리를 따라 지으면 <b>aggregation</b>으로 routing table이 줄어듭니다(값은 더 긴 route). IPv4 address는 network number와 host number로 나뉘고, 경계는 처음에 class(앞 bit)로 정했다가 너무 딱딱해서 <b>subnetting</b>(안에서 더 자르기), <b>CIDR</b>(밖에서 묶기, 모든 router의 합의), <b>DHCP</b>(pool을 lease로 빌려주기)로 풀었습니다. name은 분산된 <b>DNS</b>가 풀고(delegation, 복제, cache와 time out), 마지막 hop의 datalink address는 <b>ARP</b>가 broadcast로 풉니다.
</div>

${q('Q1. name과 address가 둘 다 필요한 까닭 셋은?', `① name은 길고 사람이 이해하지만 header에 싣기에 낭비이고 parse하기 어렵습니다. ② address는 짧고 고정 크기라 싣고 parse하기 쉽습니다. ③ 사이에 둔 표가 <b>indirection</b>을 줍니다. 여러 name이 한 address를 가리킬 수 있고, 기계를 옮기면 표만 고칩니다(${sd(4)}).`)}
${q('Q2. name을 지을 때 다른 authority에게 물어보는 방식의 약점 둘과, 대신 쓴 방법은?', `scale하지 않고, network partition에 약합니다. 대신 name space를 서로 겹치지 않는 조각으로 잘라 hierarchy로 만듭니다(${sd(5)}). 얼마든지 scale하고, 유일함을 보장하고, 이해하기 쉽습니다(${sd(6)}).`)}
${q('Q3. address를 hierarchy로 만드는 두 가지 까닭과 그 값은?', `온 세상에서 유일해야 하기 때문이고, <b>aggregation</b>으로 routing table을 줄이기 위해서입니다. 값은 <b>더 긴 route</b>입니다(${sd(7)}).`)}
${q('Q4. 미국의 011은 어떤 최적화인가?', `아래 level의 name space 일부를 위 level을 가리키는 데 떼어 둔 것입니다. 어떤 area code도 011로 시작하지 않으므로 011은 국제 전화를 뜻하고, 나머지 call은 더 적은 자릿수로 걸 수 있습니다(${sd(8)}).`)}
${q('Q5. 첫 byte가 150인 IPv4 address는 어느 class이고 network number는 몇 bit인가?', `<b>class B</b>입니다(첫 byte 128–191, 앞 bit 10). network number는 16 bit입니다(${sd(10)}).`)}
${q('Q6. subnet mask와 CIDR mask의 생각은 같은데 무엇이 다른가?', `CIDR은 <b>모든 router가 쓰기로 합의해야</b> 합니다. subnet mask는 network 밖에서는 보이지 않습니다(${sd(13)}). subnetting은 한 망 안에서 address를 무리 짓는 것이고(${sd(12)}), CIDR은 class C 여러 개를 block 하나로 나타내는 것입니다.`)}
${q('Q7. /21 block에는 address가 몇 개이고 class C network 몇 개에 해당하는가?', `32 − 21 = 11 bit이므로 2<sup>11</sup> = <b>2,048개</b>, class C(256개) <b>여덟 개</b>입니다. "eight class C networks"는 ${sd(14)}의 그림에 있고, 계산은 이 노트의 것입니다.`)}
${q('Q8. DHCP의 message 순서와 lease의 구실은?', `discover(broadcast) → offer → request(broadcast) → ack, 다 쓰면 release입니다. address에는 lease가 있어 유효한 시간이 제한되고, lease가 끝나면 server가 address를 다시 씁니다(${sd(15)}). release를 못 보내고 사라진 host의 address도 돌아옵니다(풀이는 이 노트의 것).`)}
${q('Q9. centralized name server의 장점 하나와 단점 둘은? DNS는 어떻게 풀었나?', `장점은 consistency, 단점은 single point of failure와 load의 집중입니다(${sd(18)}). DNS는 분산합니다. server가 domain을 책임지고 child에게 delegate하며, root는 복제하고, 답은 cache에 두고 time out시킵니다(${sd(19)}).`)}
${q('Q10. ARP는 어떻게 동작하고, broadcast가 안 되는 LAN에서는 어떻게 하나?', `IP address를 담은 query를 local LAN에 broadcast하면 그 address의 주인(또는 proxy)이 답합니다. 답은 ARP cache에 두고 time out시킵니다. point-to-point LAN에서는 번역을 <b>ARP server</b>에 등록하고 server에게 묻습니다(${sd(21)}).`)}

<div class="pager">
  <a href="ch09-scheduling.html">← 9장 Scheduling</a>
  <a href="ch11-routing.html">11장 Routing →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch10-naming-addressing.html', import.meta.url), all);
console.log('written', all.length);
