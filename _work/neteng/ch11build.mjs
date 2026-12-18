import './ch11setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch11a.mjs');
const { PB } = await import('./ch11b.mjs');
const { PC } = await import('./ch11c.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['11.1', 'Routing이란'], ['11.2', '전화망의 routing'], ['11.3', 'Distance vector'], ['11.4', 'Link state ① 지도 돌리기'], ['11.5', 'Link state ② 최단 경로'], ['11.6', 'Link cost 고르기'], ['11.7', 'Hierarchical routing'], ['11.8', 'Internet의 routing protocol'], ['11.9', 'Broadcast LAN 안에서'], ['11.10', 'Multicast ① group과 LAN'], ['11.11', 'Multicast ② 넓은 망'], ['11.12', 'Policy routing'], ['11.13', 'Mobile routing']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.11 Routing — 네트워크 공학 학습 노트</title>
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
  <div class="kicker">CHAPTER 11 · 슬라이드 101장</div>
  <h1>Routing — 동네만 보고 전국 길을 정하는 법</h1>
  <p>router는 자기 이웃만 봅니다. 그런데도 packet은 지구 반대편까지 갑니다. 11장은 이 일이 어떻게 되는지를 봅니다. 앞쪽은 길을 찾는 두 방법(<b>distance vector</b>와 <b>link state</b>), 가운데는 망이 커질 때의 처방(<b>hierarchy</b>), 뒤쪽은 특별한 경우(<b>multicast, policy, mobile</b>)입니다. 이 장의 비유는 <b>도로와 이정표</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🚦 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/routing/routing.pdf">Keshav 슬라이드 11장</a></td><td>Routing, 101장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/5/" target="_blank" rel="noopener">Kurose 강의 5장</a></td><td>Network Layer: Control Plane. 5.2 Routing Algorithms, 5.3 OSPF, 5.4 BGP</td><td>🎬 블록의 첫째 자료입니다. 영상과 강의 슬라이드가 저자 사이트에 공개돼 있습니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>Computer System Engineering. 11강 Network Layer, Routing</td><td>🎬 블록의 둘째 자료입니다. MIT OpenCourseWare가 공개한 강의입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>Principles of Computer System Design, Part II. 7.4절 The Network Layer</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다. 이 장에서는 hierarchy, hysteresis, indirection, soft state가 나옵니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 "지금의 Internet"은 그때 기준입니다(예: core router의 network 8만 개). <b>강의 영상은 보지 못했습니다.</b> 자막을 받을 길이 없었습니다. 그래서 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼고, 영상에서 실제로 그렇게 말하는지는 확인하지 못했습니다. 영상과 강의 자료는 이 사이트에 올리지 않고 원본으로 잇기만 합니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>방식 한눈에 비교</h2>
<p>이 장의 방식을 두 표로 모았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>길 찾는 방법</th><th>router가 아는 것</th><th>이웃에게 주는 것</th><th>약점</th><th>쓰는 protocol</th></tr>
  <tr><td><a href="#s11-3">Distance vector</a></td><td>목적지마다 거리와 next hop ${s(18)}</td><td>자기 distance vector 전체 ${s(18)}</td><td>count to infinity ${s(21)}</td><td>RIP ${s(52)}, EGP ${s(55)}, DVMRP ${s(84)}</td></tr>
  <tr><td>Path vector</td><td>목적지마다 <b>길 전체</b> ${s(22)}</td><td>길과 policy attribute ${s(56)}</td><td>표가 커집니다. policy 설정이 복잡 ${s(56)}</td><td>BGP ${s(56)}</td></tr>
  <tr><td><a href="#s11-4">Link state</a></td><td>망 전체의 지도 ${s(24)}</td><td>자기 link의 상태만, 모두에게 flood ${s(25)}</td><td>database를 맞게 지켜야 함(sequence number, aging) ${s(26)}</td><td>OSPF ${s(53)}, PNNI ${s(57)}, MOSPF ${s(85)}</td></tr>
</table>
<table>
  <tr><th>특별한 경우</th><th>풀어야 할 것</th><th>핵심 생각</th><th>치르는 값</th></tr>
  <tr><td><a href="#s11-7">큰 망</a></td><td>table과 routing 메시지가 너무 큼 ${s(43)}</td><td>domain으로 나누고 바깥은 묶어서만 앎 ${s(43)}</td><td>최단이 아닐 수 있고, 주소가 위치에 묶임</td></tr>
  <tr><td><a href="#s11-6">부하에 맞추기</a></td><td>붐비는 link를 피하고 싶음 ${s(39)}</td><td>cost를 부하에 따라 바꿈</td><td>oscillation ${s(37)}. 둔하게, 작게, 엇갈리게 고침 ${s(40)}</td></tr>
  <tr><td><a href="#s11-10">Multicast</a></td><td>여럿에게 link마다 한 번만 ${s(69)}</td><td>group 주소, RPF ${s(76)}, prune ${s(78)} 또는 core ${s(86)}</td><td>router의 기록, 또는 core의 bottleneck ${s(87)}</td></tr>
  <tr><td><a href="#s11-12">Policy</a></td><td>"가장 좋은"이 저마다 다름 ${s(92)}</td><td>여러 metric, 사업자 고르기, crankback ${s('93–96')}</td><td>정확함과 정보 감추기의 균형 ${s(92)}</td></tr>
  <tr><td><a href="#s11-13">Mobile</a></td><td>주소는 그대로인데 위치가 바뀜 ${s(98)}</td><td>home agent가 tunnel로 넘겨줌 ${s(100)}</td><td>돌아가는 길, 보안, loop ${s(101)}</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">11장을 한 문단으로</b>
  routing은 <b>이웃만 보는 router들</b>이 모여 전체 길을 맞추는 일입니다. <b>distance vector</b>는 이웃에게 거리만 듣고(가볍지만 count to infinity), <b>link state</b>는 지도를 모두에게 돌려 저마다 계산합니다(일관되지만 database를 지켜야 함). 망이 커지면 <b>hierarchy</b>로 바깥을 묶어서만 압니다. 표가 줄어드는 대신 길이 최단이 아닐 수 있고 주소가 위치에 묶입니다. 그 뒤의 절들은 이 틀이 깨지는 곳을 메웁니다. cost를 부하에 맞추면 <b>흔들리고</b>, AS 사이에서는 숫자가 통하지 않아 <b>길 전체와 policy</b>를 싣고, 받는 쪽이 여럿이면 <b>tree</b>를 만들고, host가 움직이면 <b>home agent</b>를 끼웁니다.
</div>

${q('Q1. distance vector에서 count to infinity가 생기는 까닭과 슬라이드가 든 해법은?', `이웃에게 들은 거리가 <b>사실은 나를 거쳐 가는 길</b>인지 알 수 없기 때문입니다. link가 끊기면 서로의 옛 정보를 믿고 거리를 하나씩 올립니다. 해법은 path vector, split horizon, triggered update, source tracing, DUAL입니다(${sd(21)}–${sd(22)}).`)}
${q('Q2. link state에서 LSP에 sequence number와 age를 함께 두는 까닭은?', `sequence number로 <b>새것과 옛것</b>을 가립니다. 그런데 router가 껐다 켜져 번호를 잊으면 새 LSP가 옛것으로 보입니다. 그래서 age를 두어 오래된 기록은 스스로 사라지게 합니다(${sd(26)}–${sd(28)}).`)}
${q('Q3. 초기 ARPAnet의 cost(queue 길이)가 oscillation을 부른 까닭 가운데 둘을 들면?', `짧은 시간 평균이라 spike에 크게 반응했고, 모든 table을 <b>동시에</b> 계산해 싼 link로 한꺼번에 몰렸습니다. 그 밖에 범위가 넓었고, queue 길이가 앞날의 부하를 알려 준다고 잘못 가정했고, 잇단 cost에 제한이 없었습니다(${sd(39)}).`)}
${q('Q4. external record와 summary record는 누구에게 무엇을 알려 주나?', `external record는 domain <b>안</b>의 노드에게 바깥 목적지로 가는 gateway를, summary record는 <b>backbone</b>에게 안쪽 노드로 들어오는 gateway를 알려 줍니다. 둘 다 gateway에서 그 노드까지의 거리를 담습니다(${sd(46)}).`)}
${q('Q5. BGP가 distance vector가 아니라 path vector인 까닭은?', `길 전체를 실으면 <b>loop가 없음이 보장</b>되고 policy attribute를 붙일 수 있습니다(${sd(56)}). AS마다 cost의 뜻이 달라 숫자를 더해서는 고를 수 없기 때문이라는 설명은 이 노트의 풀이입니다.`)}
${q('Q6. reverse path forwarding은 중복 packet을 어떻게 기억 없이 버리나?', `source S에서 온 packet이 <b>S로 가는 최단 경로의 interface</b>로 들어왔을 때만 전달합니다. 다른 interface로 들어온 것은 버립니다. 지난 packet을 기억할 필요가 없습니다(${sd(76)}).`)}
${q('Q7. core-based tree가 DVMRP보다 나은 점과 못한 점은? PIM은 무엇을 고쳤나?', `router가 group마다 기록 하나만 갖고, group 밖의 router는 관여하지 않습니다. 대신 모든 traffic이 core를 지나 <b>bottleneck</b>이 되고 길이 최선이 아닙니다(${sd(87)}). PIM sparse mode는 받는 쪽이 shortest-path tree로 갈아탈 수 있게 해 core를 "만나는 자리"로만 씁니다(${sd(88)}–${sd(90)}).`)}
${q('Q8. mobile IP에서 들어오는 packet과 나가는 packet의 길은 어떻게 다른가?', `들어오는 packet은 home address agent를 거쳐 <b>tunnel</b>로 care-of agent에 갑니다. 나가는 packet은 home을 <b>거치지 않습니다</b>(${sd(100)}). 그래서 등록이 진짜인지 확인할 공통의 비밀이 필요합니다(${sd(101)}).`)}

<div class="pager">
  <a href="ch10-naming-addressing.html">← 10장 Naming and Addressing</a>
  <a href="ch12-error-control.html">12장 Error Control →</a>
</div>
</main>
</div>
</body>
</html>
`;
const out = new URL('../../study/neteng/ch11-routing.html', import.meta.url);
writeFileSync(out, head + PA + PB + PC + map + sum);
console.log('written', (head + PA + PB + PC + map + sum).length);
