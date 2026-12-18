import './ch03setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch03a.mjs');
const { PB } = await import('./ch03b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['3.1', '크기와 생김새'], ['3.2', 'Traceroute로 본 길'], ['3.3', '세 가지 약속'], ['3.4', 'Packet'], ['3.5', 'Store and forward'], ['3.6', 'Addressing'], ['3.7', 'Routing과 default route'], ['3.8', 'Endpoint control'], ['3.9', 'Challenges']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.3 The Internet — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 전화망과 Internet 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 3 · 슬라이드 20장</div>
  <h1>The Internet — 되도록 적게 약속하기</h1>
  <p>세 network 가운데 둘째입니다. 전화망이 한 가지 service를 위해 모든 것을 미리 정했다면, Internet은 <b>거의 아무것도 정하지 않았습니다</b>. 들어오려면 셋만 지키면 됩니다. 주소, routing, IP. 심장에는 두 혁신이 있습니다. 스스로를 설명하는 data인 <b>packet</b>, 그리고 그것을 모아 두었다 보내는 <b>store and forward</b>. 그 위에서 주소는 두 부분으로 나뉘고, router는 모르는 것을 default로 넘기고, 나머지 일은 모두 끝의 computer가 합니다(<b>endpoint control</b>). 이 "적게 약속하기"가 해마다 두 배의 성장을 주었고, 같은 것이 숙제를 남겼습니다. 이 장의 비유는 <b>교실의 쪽지 돌리기</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">📝 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/internet/internet.pdf">Keshav 슬라이드 3장</a></td><td>The Internet, 20장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a></td><td>1.1(protocol), 1.3(packet switching, store-and-forward, queueing, network of networks), 1.4(traceroute, queueing delay), 1.6(security), 1.7(history), 4.2(longest prefix matching), 4.3(CIDR, NAT, IPv6), 4.5(IP hourglass)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 10강 Layering and Link Layer, 11강 Network Layer, Routing</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1.1절(asynchronous link와 packet), 7.1.3절(buffer와 best-effort network), 7.2.5절(end-to-end argument), 7.4.3절(hierarchical address), 7.4.5절(NAT)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년의 것이라 숫자(computer 2천만 대, network 80,000개)와 숙제의 목록이 그때의 것입니다. 그 뒤의 일은 Kurose의 2020년 강의 슬라이드에 적힌 만큼만 🎬 블록에 옮겼습니다. 3.2절의 traceroute 출력에는 슬라이드에 풀이가 없어, 숫자를 읽은 것은 모두 <b>이 노트의 짐작</b>입니다. 그림이 있는 슬라이드(12, 15)는 원본 그림 파일을 내려받아 봤고, 15의 작은 글자는 읽지 못했습니다. 이 장은 두 강의가 가르치는 바로 그 network라 모든 절에 맞는 강의가 있습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>전화망과 Internet 한눈에 비교</h2>
<p>2장과 3장을 같은 물음으로 나란히 놓았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다(전화망 쪽은 <a href="ch02-telephone.html">2장</a>의 슬라이드). 번호가 없는 칸은 <b>이 노트의 풀이</b>입니다.</p>
<table>
  <tr><th>물음</th><th>telephone network</th><th>Internet</th></tr>
  <tr><td>service</td><td>하나: two-way voice (2장 슬라이드 3)</td><td>정하지 않음. packet을 넘길 뿐</td></tr>
  <tr><td>나르는 단위</td><td>8 bit sample. self-descriptive하지 않음 ${s(9)}</td><td>packet = data + metadata ${s(9)}</td></tr>
  <tr><td>갈 곳이 적힌 곳</td><td>자리(어느 선의 몇 번째 slot)와 switch의 schedule</td><td>packet의 header</td></tr>
  <tr><td>자원</td><td>circuit에 bandwidth와 buffer를 떼어 둠 (2장 슬라이드 3)</td><td>떼어 두지 않음. store and forward ${s(10)}</td></tr>
  <tr><td>몰릴 때</td><td>걸 때 거절. 받은 call은 끝까지 감 (2장 슬라이드 3)</td><td>buffer에서 기다리고, 넘치면 잃음. congestion ${s(10)}</td></tr>
  <tr><td>주소</td><td>hierarchical한 번호. 길에 대한 hint (2장 슬라이드 4)</td><td>network number + host number ${s(12)}</td></tr>
  <tr><td>routing</td><td>fully connected core라 단순 (2장 슬라이드 4)</td><td>routing table과 default route ${s(15)}, ${s(16)}</td></tr>
  <tr><td>똑똑함이 있는 곳</td><td>network (switch controller)</td><td>endpoint. dumb network ${s(17)}</td></tr>
  <tr><td>관리</td><td>한 주인 (monopoly, 2장 슬라이드 28)</td><td>coalition of entities ${s(5)}</td></tr>
  <tr><td>잘하는 것</td><td>낮고 고른 delay, 약속</td><td>scale, 싼 값, 어떤 link 위에서나 ${s(7)}, ${s(17)}</td></tr>
  <tr><td>숙제</td><td>bursty data(TSI can't skip input), legacy, regulation (2장 슬라이드 27–28)</td><td>QoS, reliability, security, billing, 주소 ${s(18)}–${s(20)}</td></tr>
</table>
<table>
  <tr><th>이 장의 숫자</th><th>값</th><th>어디에서</th></tr>
  <tr><td>성장</td><td>1969년부터 해마다 두 배. 1996년에 computer 1천만 대가 들어옴</td><td>${sd(2)}</td></tr>
  <tr><td>traceroute</td><td>15 hop. 11번째까지 21 ms, 12번째 623 ms, 14번째 1375 ms</td><td>${sd(4)}</td></tr>
  <tr><td>class A / B / C</td><td>network 8 / 16 / 24 bit, 첫 bit 0 / 10 / 110</td><td>${sd(13)}, ${sd(14)}</td></tr>
  <tr><td>network의 수</td><td>80,000개 넘음</td><td>${sd(16)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">3장을 한 문단으로</b>
  Internet은 1969년부터 해마다 두 배로 자란, multilevel hierarchy로 짜인 network들의 <b>loose collection</b>입니다. single entity가 아니라 coalition이 관리합니다. 그것을 하나로 묶는 것은 셋입니다. <b>addressing</b>(어떻게 가리키나), <b>routing</b>(어떻게 가나), <b>IP</b>(무엇으로 말하나). 이 셋만 갖추면 누구나 들어오고, decentralized이고 chaotic하지만 scale합니다. 심장에는 두 혁신이 있습니다. <b>packet</b>은 header를 가진 self-descriptive data라서 sample과 달리 저장할 수 있고, 그래서 <b>store and forward</b>가 됩니다. 자원을 효율적으로 쓰지만 delay를 다스리기 어렵고, buffer가 필요하고, congestion이 생깁니다. IP address는 network number와 host number의 두 부분이고, 경계를 미리 알 수 없어 class A, B, C를 두었다가 낭비가 커서 mask를 쓰는 CIDR로 갔습니다. routing은 next hop을 적은 routing table로 하고, 모르는 곳은 <b>default router</b>에 맡겨 표를 줄이는 대신 길이 덜 좋아집니다. 설계 철학은 전화망의 정반대인 <b>endpoint control</b>입니다. network는 dumb하고 TCP가 끝에서 결함을 메웁니다. 어떤 link 위에서나 돌지만 QoS가 없습니다. 숙제는 주소의 부족, decentralization이 낳은 것들(reliability, security, billing, directory, routing), 그리고 multimedia입니다.
</div>

${q('Q1. Internet의 생김새를 슬라이드는 무엇이라고 했는가?', `multilevel hierarchy로 짜인 network들의 loose collection입니다. machine 10–100대가 hub나 router에, 그 위로 department backbone, campus backbone, regional service provider, national backbone, international trunk가 이어집니다(${sd(3)}).`)}
${q('Q2. traceroute의 예에서 시간이 크게 뛰는 곳은?', `11번째 hop까지 21 ms이던 것이 12번째(이름에 512k가 든 router)에서 623 ms가 되고, 14번째에서 1375 ms가 됩니다(${sd(4)}). 가는 link에서의 queueing이나 위성 구간으로 짐작되지만 슬라이드에는 풀이가 없습니다(이 노트의 짐작).`)}
${q('Q3. intranet과 Internet의 차이는? Internet을 묶는 셋은?', `intranet은 single entity가, Internet은 coalition of entities가 관리합니다(${sd(5)}). 묶는 것은 addressing, routing, Internet Protocol(IP)입니다(${sd(6)}).`)}
${q('Q4. Internet에 들어오려면 무엇을 해야 하는가?', `administrator에게서 IP address를 받고, 바깥 connection이 하나가 아니면 routing protocol을 말해 next hop을 정하고, 중간의 router가 destination address를 알아보도록 IP format을 씁니다. 이 셋을 갖추면 Internet 위에 있는 것입니다(${sd(7)}).`)}
${q('Q5. 두 핵심 혁신은? packet과 sample의 차이는?', `packets와 store and forward입니다(${sd(8)}). packet은 data에 metadata(header)를 더한 self-descriptive data입니다. sample은 그렇지 않아서 forward하려면 어디에서 언제 왔는지를 알아야 하고, 저장할 수 없고, burst를 다루기 어렵습니다(${sd(9)}).`)}
${q('Q6. store and forward의 좋은 점과 세 문제는?', `metadata 덕분에 바랄 때 forward할 수 있어 critical resource를 효율적으로 씁니다. 문제는 network 안의 delay를 다스리기 어렵고, switch에 buffer를 위한 memory가 필요하고, flow가 모이면 congestion이 될 수 있다는 것입니다(${sd(10)}).`)}
${q('Q7. IP address의 두 부분과 세 class는? 135.104.53.100은 어느 class인가?', `network number와 host number입니다(${sd(12)}). class A는 network 8 bit와 host 24 bit, B는 16과 16, C는 24와 8이고(${sd(13)}), 첫 bit가 0이면 A, 10이면 B, 110이면 C입니다(${sd(14)}). 135는 2진수로 10000111이라 10으로 시작하므로 class B입니다(이 노트의 풀이).`)}
${q('Q8. class 방식의 문제와 풀이는?', `host를 256보다 많이 두려면 64K host를 허용하는 class B를 받아야 해서 주소 공간이 낭비됩니다. 풀이는 모든 주소에 나누는 곳을 가리키는 mask를 붙이는 CIDR입니다(${sd(14)}).`)}
${q('Q9. default route는 무엇이고 무엇을 치르는가?', `엄밀히는 모든 network(80,000개 넘음)의 next hop이 필요하지만, 가까운 동네의 자세한 route만 갖고 모르는 destination에는 default router를 씁니다. routing table의 크기를 줄이는 대신 path가 non-optimal해집니다(${sd(16)}).`)}
${q('Q10. endpoint control이란? 얻는 것과 치르는 것은?', `되도록 많은 것을 endpoint에서 하고 network는 dumb하게 두는 철학이고 전화망의 정반대입니다. IP 위의 TCP가 network의 결함을 메웁니다. 어떤 link 기술 위에서나 돌 수 있지만 quality of service가 없고, TCP를 고치려면 모든 endpoint를 바꿔야 합니다(${sd(17)}).`)}
${q('Q11. decentralization이 낳은 숙제를 들면?', `reliability가 거의 불가능하고(route가 있다는 것조차 보장 못 함), single point of failure가 재난을 일으킬 수 있고, 누가 들어오는지 다스리지 못하고, security를 보장하기 어렵습니다(${sd(18)}). accounting과 billing의 통일된 풀이가 없고, white/yellow page에 해당하는 것이 없고, routing이 nonoptimal합니다(${sd(19)}).`)}
${q('Q12. Internet이 multimedia를 다루기 어려운 까닭을 슬라이드는 어떻게 적었는가?', `store-and-forward ⇒ shared buffers ⇒ traffic interaction ⇒ service quality를 주기 어려움. 그리고 endpoint가 바라는 것을 signal해야 하는데 packet의 stream을 가려내는 간단한 방법이 없고, router가 협력할 의무도 없으며, pricing의 문제가 있습니다(${sd(20)}).`)}

<div class="pager">
  <a href="ch02-telephone.html">← 2장 The Telephone Network</a>
  <a href="index.html">4장 ATM Networks (예정) →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch03-internet.html', import.meta.url), all);
console.log('written', all.length);
