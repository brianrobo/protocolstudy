import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const node = (x, y, n, c = 'b') => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${C[c]}" stroke-width="2.2"/>` + M(x, y + 5, n, { w: 1, c });
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;

/* ---------------- 11.10 ---------------- */
o += h2('s11-10', '11.10', 'Multicast ① — Group, 주소, 그리고 LAN 안에서');
o += book(63, '슬라이드 63–73', `<p><b>Unicast</b>는 한 곳에서 한 곳으로 보냅니다. <b>Multicast</b>에서는 host가 <b>group</b>에 속하고, 구성원 누가 보내든 <b>모두가</b> 받습니다. 여럿이 하는 화상 회의, 원격 수업, 자원 찾기에 씁니다.</p>
<p><b>Multicast group (슬라이드 64).</b> 보내는 쪽과 받는 쪽의 집합을 서로 잇되, <b>그들과는 독립</b>입니다. 누군가 보내기 시작하거나 받겠다고 하면 생깁니다. 아무도 없어도 됩니다. 보내는 쪽은 <b>받는 쪽이 누구인지 몰라도 됩니다</b>. group이 만남의 자리(rendezvous point)입니다.</p>
<p><b>주소 (슬라이드 65).</b> Internet의 group은 <b>Class D 주소</b>를 하나 가집니다. host 주소처럼 생겼지만 host가 아닙니다. 보내는 쪽은 그 주소로 보내고, 세계 어디의 받는 쪽이든 그 주소의 packet을 달라고 합니다. 풀어야 할 문제는 넷입니다.</p>
<ol>
  <li>지금 어떤 group이 살아 있는가</li>
  <li>group에 들어가고 싶다는 뜻을 어떻게 알리는가</li>
  <li>group의 받는 쪽이 누구인지 어떻게 알아내는가</li>
  <li>구성원에게 data를 어떻게 전달하는가</li>
</ol>
<p><b>Expanding ring search (슬라이드 66).</b> multicast로 자원을 찾는 방법입니다. router는 전달할 때 TTL을 줄입니다. 보내는 쪽이 TTL을 작게 잡으면 그 hop 수 안의 받는 쪽에만 닿습니다. 가까운 자원부터 찾게 됩니다. 바쁜 서버는 조용히 있으면 되므로 부하가 저절로 나뉩니다.</p>
<p><b>Multicast의 종류 (슬라이드 67–68).</b> point-to-multipoint와 multipoint-to-multipoint가 있습니다. 앞의 것은 unicast 여러 번으로, 뒤의 것은 point-to-multipoint 여러 개로 흉내 낼 수 있습니다. <b>차이는 효율</b>입니다. 예에서 A가 B, G, H, I에게, B가 A, G, H, I에게 말하려 할 때, unicast로는 보내는 쪽마다 4개를 보내고 link AC, BC에는 같은 packet이 세 번 실립니다. multicast로는 보내는 쪽마다 1개입니다.</p>
<p><b>Shortest path tree (슬라이드 69–70).</b> 이상은 link마다 packet이 <b>딱 한 번</b> 지나는 것입니다. 그러면 보내는 쪽을 뿌리로 한 tree가 됩니다. 가장 좋은 tree는 모든 받는 쪽까지 최단 경로인 <b>shortest-path tree</b>입니다. 넓은 망에서 어려운 까닭은 셋입니다. 보내는 쪽이 드나들어 tree를 계속 고쳐야 하고, tree의 잎이 흔히 broadcast LAN이라 그 성질을 살리고 싶고, 받는 쪽이 <b>보내는 쪽에게 알리지 않고</b> 드나들 수 있어야 합니다. 그렇지 않으면 규모가 커지지 못합니다.</p>
<p><b>LAN 안의 multicast (슬라이드 71–72).</b> Ethernet은 목적지 주소의 multicast bit가 켜진 packet을 모두에게 뿌립니다. 문제는 둘입니다. Class D 주소에 맞는 MAC 주소는 무엇인가, 이 LAN에 그 group의 구성원이 있기는 한가.</p>
<p>첫째의 답은 <b>정해진 변환 규칙</b>입니다. MAC 주소 앞을 <code>01-00-5E</code>로 두고 Class D 주소의 <b>아래 23 bit</b>를 그대로 옮깁니다. Class D 주소 여러 개가 같은 MAC 주소가 되지만, 규칙이 널리 알려져 있으므로 <b>변환 표가 필요 없습니다</b>.</p>
<p><b>IGMP (슬라이드 73).</b> 둘째의 답입니다. router가 주기적으로 <b>query</b>를 broadcast하면 host가 관심 있는 group 목록으로 답합니다. 구성원이 없으면 router는 부모에게 말해 그 group의 tree에서 자기 가지를 쳐 냅니다. traffic을 줄이려고 host는 <b>무작위 시간을 기다렸다가</b> 답하고, 답을 <b>broadcast</b>하며, 다른 누가 이미 그 group에 관심을 보였으면 <b>답하지 않습니다</b>.</p>`);
o += why({ t: '받는 사람 명단 없이 보내기', q: '보내는 쪽이 받는 사람의 명단을 갖고 하나씩 보내면 확실한데, 왜 "누가 받는지 모르는" 주소를 따로 만들었을까?',
 h: `<p>명단을 보내는 쪽이 가지면 두 가지가 무너집니다. 받는 쪽이 드나들 때마다 <b>보내는 쪽에게 알려야</b> 합니다. 듣는 사람이 백만 명인 방송이라면 보내는 쪽은 가입과 탈퇴를 처리하다 끝납니다. 그리고 같은 packet이 같은 link를 <b>받는 사람 수만큼</b> 지나갑니다.</p>
<p>group 주소는 그 사이에 <b>한 단계를 끼운 것</b>입니다. 보내는 쪽은 주소만 알고, 받는 쪽은 <b>자기 곁의 router</b>에게만 뜻을 알립니다. 누가 어디에 있는지는 망이 tree로 기억합니다. IGMP의 "남이 답했으면 나는 안 한다"가 가능한 것도 그래서입니다. router가 알고 싶은 것은 <b>누구</b>가 아니라 <b>있는가 없는가</b>입니다.</p>`,
 fig: fig(250, [T(20, 22, '같은 내용을 네 곳에 보낼 때', { w: 1 }), T(20, 50, 'unicast 네 번', { s: 12, c: 'r', w: 1 }), T(400, 50, 'multicast 한 번', { s: 12, c: 'g', w: 1 }),
  ...[0, 380].flatMap(dx => [ln(60 + dx, 130, 170 + dx, 130), ln(170 + dx, 130, 260 + dx, 90), ln(170 + dx, 130, 260 + dx, 170), ln(260 + dx, 90, 330 + dx, 68), ln(260 + dx, 90, 330 + dx, 112), ln(260 + dx, 170, 330 + dx, 148), ln(260 + dx, 170, 330 + dx, 192), node(60 + dx, 130, 'A', 'b'), node(170 + dx, 130, 'C', 'k'), node(260 + dx, 90, 'D', 'k'), node(260 + dx, 170, 'E', 'k'), ...[68, 112, 148, 192].map((y, i) => node(330 + dx, y, 'BGHI'[i], 'g'))]),
  ...[[68, 90], [112, 90], [148, 170], [192, 170]].map(([y, my], i) => `<circle cx="60" cy="130" r="5" fill="${C.r}">${an('cx', '60;170;260;330;330', 6, `0;${(.1 + i * .1).toFixed(1)};${(.3 + i * .1).toFixed(1)};${(.5 + i * .1).toFixed(1)};1`)}${an('cy', `130;130;${my};${y};${y}`, 6, `0;${(.1 + i * .1).toFixed(1)};${(.3 + i * .1).toFixed(1)};${(.5 + i * .1).toFixed(1)};1`)}</circle>`),
  ...[[68, 90], [112, 90], [148, 170], [192, 170]].map(([y, my]) => `<circle cx="440" cy="130" r="5" fill="${C.g}">${an('cx', '440;550;640;710;710', 6, '0;0.2;0.45;0.7;1')}${an('cy', `130;130;${my};${y};${y}`, 6, '0;0.2;0.45;0.7;1')}</circle>`),
  M(190, 228, 'link A–C에 같은 packet이 네 번', { s: 11.5, c: 'r', w: 1 }), M(570, 228, 'link마다 한 번, 갈림길에서 나뉨', { s: 11.5, c: 'g', w: 1 })], '왼쪽은 빨간 점 네 개가 차례로 같은 길을 지납니다. 오른쪽은 초록 점 하나가 갈림길에서 갈라집니다. 그림의 망은 이 노트의 예입니다.', true),
 think: ['IGMP에서 host가 답을 router에게만 보내지 않고 broadcast하는 까닭은 무엇일까요?', 'Class D 주소 여러 개가 같은 MAC 주소가 됩니다. 원하지 않는 group의 packet이 들어오면 어디에서 걸러야 할까요?'],
 basis: `group이 보내는 쪽, 받는 쪽과 독립이라는 것은 ${sd(64)}에, 받는 쪽이 보내는 쪽에게 알리지 않아야 규모가 커진다는 것은 ${sd(70)}에, IGMP의 억제는 ${sd(73)}에 있습니다. "한 단계를 끼웠다"는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += ana('라디오 주파수', `<p>방송국은 <b>청취자 명단</b>이 없습니다. 주파수 하나에 대고 말할 뿐입니다. 듣고 싶은 사람은 라디오를 그 주파수에 맞춥니다. 방송국에 알릴 필요가 없습니다. 마을 중계소는 "우리 마을에 이 방송을 듣는 사람이 <b>한 명이라도</b> 있나?"만 압니다. 중계소가 "듣는 분 계세요?" 하고 물으면, 한 사람이 "저요" 하는 순간 나머지는 입을 닫습니다. 한 명이면 중계할 까닭으로 충분합니다.</p>
${fig(170, [B(30, 56, 120, 50, 'o', ['중계소', '"듣는 분?"'], {}), ...[0, 1, 2, 3].map(i => B(250 + i * 122, 56, 104, 50, i === 2 ? 'g' : 'k', ['집 ' + (i + 1), i === 2 ? '"저요"' : '(조용)'], { s: 12 })), ...[62, 80, 30, 70].map((w, i) => `<rect x="${262 + i * 122}" y="118" width="${w}" height="8" rx="4" fill="${C.z}" opacity="0.45"/><rect x="${262 + i * 122}" y="118" width="0" height="8" rx="4" fill="${i === 2 ? C.g : C.o}">${an('width', '0;30;30;0', 6, '0;0.5;0.9;1')}</rect>`), M(490, 146, '저마다 다른 시간을 기다립니다. 가장 먼저 끝난 집 3만 답합니다', { s: 11.5, c: 'k' }), `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.5;0.55;0.9;1')}${A(500, 50, 154, 70, 'g')}</g>`], '막대가 기다리는 시간입니다. 집 3이 먼저 답하면 나머지는 답하지 않습니다.', true)}`);
o += novideo(`이 절에 맞는 강의 영상은 <b>없습니다</b>. Kurose의 강의 목록(1–6장)에는 multicast를 다루는 절이 없고, MIT 6.033의 network 강의(9–13강)와 교재 7장의 차례에도 multicast routing 절이 없습니다. 이 주제는 Keshav 슬라이드가 유일한 자료입니다.<br><span class="basis"><b>근거</b>: Kurose는 강의 목록 페이지의 절 제목을, MIT는 재생 목록의 강의 제목과 교재 7장의 차례를 확인했습니다.</span>`);
o += lte([`LTE의 방송 서비스 MBMS도 "받는 쪽을 하나씩 세지 않고 한 번에 뿌린다"는 생각입니다. 여러 cell이 같은 신호를 함께 보내는 MBSFN을 씁니다. <a class="xlink to-radio" href="../radio/ch07-overview.html#s7-4">📡 무선 7.4절</a>`, `"무작위로 기다렸다가, 남이 했으면 나는 안 한다"는 6장의 randomization입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-9">🧭 6.9절</a>`]);

/* ---------------- 11.11 ---------------- */
o += h2('s11-11', '11.11', 'Multicast ② — 넓은 망에서 Tree 만들기');
o += book(74, '슬라이드 74–90', `<p><b>문제 (슬라이드 74).</b> 끝점마다 router가 있고, router는 IGMP로 자기 LAN의 구성원을 안다고 합시다. 목표는 어느 보내는 쪽에서 온 packet이든 <b>구성원으로 가는 길 위의 router 모두</b>에게 나눠 주는 것입니다.</p>
<table>
  <tr><th>단계</th><th>방법</th><th>얻는 것과 남는 문제</th></tr>
  <tr><td><b>flooding</b> (75)</td><td>처음 본 packet이면 들어온 곳을 뺀 모든 interface로 보냄</td><td>단순하고 언제나 됨. 중복이 생기고, 중복인지 알려면 <b>본 packet을 기억</b>해야 함</td></tr>
  <tr><td><b>reverse path forwarding</b> (76)</td><td>S에서 온 packet이 <b>S로 가는 최단 경로의 interface</b>로 들어왔을 때만 나머지 모두로 보냄</td><td>지난 packet을 기억할 필요가 없음</td></tr>
  <tr><td>더 영리하게 (77)</td><td>아래쪽 router가 source로 가는 최단 경로에 내가 없으면 그쪽으로 보내지 않음</td><td>아래쪽 router에게 최단 경로가 둘이면 헷갈릴 수 있음</td></tr>
  <tr><td><b>pruning</b> (78)</td><td>필요 없는 router가 tree의 부모에게 "그만 보내라"고 함</td><td>group 단위로 하거나 (source, group) 단위로 함. <b>가려 받는 정도와 router의 memory를 맞바꿈</b></td></tr>
  <tr><td><b>rejoin</b> (79)</td><td>prune 뒤에 받는 쪽이 생기면 join(group, source)을 위로 보냄. 또는 주기적으로 다시 flood</td><td></td></tr>
</table>
<p><b>Tunnel (슬라이드 80–82).</b> RPF는 source로 가는 최단 경로를 routing table에서 압니다. 그런데 <b>multicast를 모르는 router</b>가 섞여 있으면 통하지 않습니다. multicast를 아는 router끼리 <b>virtual link</b>를 놓습니다. A에서 F로 가는 길에 multicast를 모르는 D가 있다고 합시다. 목적지를 Class D로 두면 D가 버립니다. 목적지를 F로 두면 F가 group 주소를 알 수 없습니다. 그래서 겉 목적지는 F로 하고 group 주소는 <b>안에</b> 싣습니다. <b>IP 안에 IP</b>를 넣고 protocol type을 IP-in-IP로 적습니다.</p>
<p><b>Multicast routing protocol (슬라이드 83–90).</b></p>
<table>
  <tr><th>protocol</th><th>방법</th><th>슬라이드가 적은 값</th></tr>
  <tr><td><b>DVMRP</b></td><td>RIP와 매우 비슷(distance vector, hop 수). flood-and-prune으로 구성원을 알아내고 RPF로 전달. multicast를 아는 router만으로 최단 경로를 찾음</td><td>prune 기록을 source마다, group마다 가짐. 주기적으로 flood해야 함</td></tr>
  <tr><td><b>MOSPF</b></td><td>OSPF의 확장. group 구성원 정보를 LSP에 실어 flood. router마다 tree를 스스로 계산</td><td>flood-and-prune이 필요 없음. 대신 복잡함. link마다 group마다 저장, (source, group)마다 tree 계산</td></tr>
  <tr><td><b>Core-based tree</b></td><td><b>core router</b> 하나를 정함. host가 core에게 join을 보내면 길 위의 router가 그 interface를 표시</td><td>group에 속하지 않은 router는 관여하지 않음. group마다 기록 하나. 대신 모든 traffic이 <b>core를 지나 bottleneck</b>이 되고 길이 최선이 아님</td></tr>
  <tr><td><b>PIM</b></td><td>tree가 빽빽한지 드문지에 따라 방법을 고름. dense mode = DVMRP, sparse mode ≈ CBT</td><td>sparse mode에서 받는 쪽이 core의 tree에서 <b>shortest-path tree로 갈아탈</b> 수 있음</td></tr>
</table>
<p><b>PIM의 core (슬라이드 89–90).</b> router가 unicast routing table을 보고 source로 가는 더 짧은 길을 찾으면, source에게 바로 join을 보내고 core 쪽으로 prune을 보냅니다. core는 더는 bottleneck이 아니고, core가 고장 나도 살아남습니다. 그래서 이름이 <b>rendezvous point</b>로 바뀌었습니다. rendezvous point는 주기적으로 "살아 있다"는 메시지를 아래로 보내고, 잎 router는 timer가 끝나면 다른 rendezvous point에 join합니다. 남은 물음은 dense와 sparse를 어떻게 고르는가, 가장 좋은 rendezvous point를 어떻게 정하는가입니다.</p>`);
o += why({ t: '거꾸로 가는 길로 중복을 거른다', q: 'router가 이미 본 packet을 기억하지 않고도 중복을 버릴 수 있는 까닭은 무엇일까?',
 h: `<p>router는 이미 <b>source로 가는 최단 경로</b>를 알고 있습니다. unicast routing table에 있습니다. 길이 대칭이라면 source에서 나에게 <b>오는</b> 최단 경로도 같은 interface입니다. 그러니 그 interface로 들어온 packet만이 "가장 먼저, 바른 길로 온 것"입니다. 다른 interface로 들어온 같은 packet은 돌아서 온 중복입니다.</p>
<p>기억해야 할 것이 <b>packet마다</b>에서 <b>source마다</b>로 줄고, 그마저 이미 갖고 있는 표입니다. 새로 저장하는 것이 없습니다. 값은 이 판단이 unicast routing table이 옳다는 것에 기대고 있다는 점입니다. multicast를 모르는 router가 끼면 "최단 경로"가 실제로 multicast가 지나올 수 있는 길과 달라집니다. 그래서 tunnel과 DVMRP가 따로 필요해집니다.</p>`,
 fig: fig(240, [T(20, 22, 'S로 가는 최단 경로의 interface로 들어온 것만 통과', { w: 1 }), ln(90, 120, 250, 70), ln(90, 120, 250, 170), ln(250, 70, 430, 120), ln(250, 170, 430, 120), ln(250, 70, 250, 170, C.z, 2, ' stroke-dasharray="5 4"'), ln(430, 120, 600, 120), node(90, 120, 'S', 'b'), node(250, 70, 'A', 'k'), node(250, 170, 'B', 'k'), node(430, 120, 'C', 'o'), node(600, 120, 'D', 'g'),
  T(300, 62, 'C에게 S로 가는 최단 경로 = A 쪽', { s: 11.5, c: 'g', w: 1 }), dot('g', '90;250;430;600;600', '120;70;120;120;120', 8, '0;0.25;0.5;0.75;1', 6), dot('r', '90;250;430;430', '120;170;120;120', 8, '0;0.3;0.62;1', 6),
  `<g>${an('opacity', '0;0;1;1', 8, '0;0.6;0.65;1')}${M(430, 166, '✕ B 쪽에서 온 것은 버림', { s: 12, c: 'r', w: 1 })}</g>`, M(380, 222, 'C는 "이 packet을 전에 봤나?"를 묻지 않습니다. "어느 문으로 들어왔나?"만 봅니다', { s: 11.5, c: 'k' })], '초록 점은 최단 경로로 와서 통과합니다. 빨간 점은 돌아서 와 C에서 버려집니다. 그림의 망은 이 노트의 예입니다.', true),
 think: ['가는 길과 오는 길의 cost가 다르면(비대칭) 이 규칙은 어떻게 될까요?', 'flood-and-prune은 듣는 사람이 거의 없는 group에서도 먼저 온 망에 뿌립니다. 듣는 사람이 세계에 열 명뿐이라면 어떤 방법이 나을까요?'],
 basis: `RPF의 규칙과 "지난 packet을 기억할 필요가 없다"는 ${sd(76)}에, multicast를 모르는 router의 문제는 ${sd(80)}에 있습니다. 길이 대칭이라는 가정과 "packet마다에서 source마다로"는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '최단 경로와 분산을 내주고 router의 기억을 아낀다', lack: 'router의 <b>memory</b>와 주기적인 flood가 쓰는 <b>대역</b>. (source, group)마다 기록을 둬야 합니다', spare: '경로의 품질. 조금 돌아가도 됩니다', tech: 'group마다 core router 하나를 두고 모두가 그리로 join합니다. router는 group마다 기록 하나만 가집니다.', ne: 3, paid: '모든 traffic이 <b>core에 몰려</b> 새 bottleneck이 됩니다. 길이 최단이 아니고, core가 죽으면 group이 끊깁니다',
 g: [['lack', 'router가 갖는 기록 (source × group)', 90, 25], ['spare', '경로가 최단에 가까운 정도', 100, 65], ['paid', 'core에 몰리는 traffic', 5, 90]], note: 'DVMRP → core-based tree. 길이는 예시입니다.',
 h: '이 장에서 bottleneck이 <b>자리를 옮기는</b> 모습이 가장 잘 보이는 곳입니다. DVMRP의 bottleneck(router memory, flood)을 풀자 core가 bottleneck이 됐고, PIM은 받는 쪽이 shortest-path tree로 갈아타게 해 그것을 다시 풉니다. 그 값으로 "언제 갈아타는가, 어느 mode인가"라는 새 물음이 남았습니다.',
 basis: `DVMRP식의 문제는 ${sd(86)}에, core-based tree의 장단점은 ${sd(87)}에, PIM이 core를 bottleneck에서 벗어나게 한다는 것은 ${sd(89)}에 있습니다. bottleneck이 옮겨 간다고 묶은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('전단지 돌리기와 모임 장소', `<p>동네에 전단지를 돌리는 방법이 둘입니다. 하나는 <b>모든 집에 일단 넣고</b>, "우리 집은 넣지 마세요"라고 한 집을 다음부터 빼는 것입니다(flood-and-prune). 관심 있는 집이 많은 동네에서는 빠릅니다. 다른 하나는 <b>마을 회관</b>을 정하고, 받고 싶은 집이 회관에 이름을 적는 것입니다(core-based tree). 관심 있는 집이 드문 동네에 맞습니다. 다만 전단지가 모두 회관을 거치므로 회관이 붐빕니다. 그래서 회관에서 서로를 알게 된 뒤에는 <b>직접 주고받습니다</b>(PIM). 회관은 처음 만나는 자리일 뿐입니다.</p>
${fig(170, [B(30, 40, 210, 96, 'o', [], {}), T(44, 60, '빽빽한 동네: 다 넣고 빼기', { s: 12, c: 'o', w: 1 }), ...Array.from({ length: 10 }, (_, i) => `<rect x="${48 + (i % 5) * 36}" y="${72 + Math.floor(i / 5) * 28}" width="24" height="18" rx="3" fill="${[3, 8].includes(i) ? C.z : C.o}">${[3, 8].includes(i) ? an('opacity', '1;1;0.25;0.25', 6, '0;0.4;0.5;1') : ''}</rect>`),
  B(290, 40, 210, 96, 'g', [], {}), T(304, 60, '드문 동네: 회관에 이름 적기', { s: 12, c: 'g', w: 1 }), ...Array.from({ length: 10 }, (_, i) => `<rect x="${308 + (i % 5) * 36}" y="${72 + Math.floor(i / 5) * 28}" width="24" height="18" rx="3" fill="${[1, 7].includes(i) ? C.g : C.z}" opacity="${[1, 7].includes(i) ? 1 : 0.3}"/>`),
  B(550, 40, 180, 96, 'b', ['회관은 만나는 자리', '그 뒤로는 직접'], {}), dot('b', '580;640;700;580', '120;120;120;120', 6, '0;0.4;0.8;1', 5), M(380, 160, '어느 쪽이 나은지는 관심 있는 집이 얼마나 빽빽한가에 달렸습니다', { s: 11.5, c: 'k' })], '왼쪽은 싫다는 집이 흐려집니다(prune). 가운데는 원하는 집만 색이 있습니다(join).', true)}`);
o += video({ t: '통째로 맞는 강의는 없고, 부품은 있습니다', k: [['4.3', 'The Internet Protocol', ['sdIpLuIR1ZY', 'H9DivCEFuUg'], 'IPv4에서 IPv6로 넘어가는 방법으로 <b>tunneling</b>을 설명합니다. IPv6를 모르는 IPv4 router들을 지나려고 IPv6 datagram을 IPv4 datagram <b>안에</b> 싣습니다. 이 절에서 multicast를 모르는 router를 지나려고 IP 안에 IP를 넣는 것과 같은 수입니다.']],
 h: `<p>multicast routing 자체를 다루는 강의 영상은 <b>없습니다</b>. Kurose의 강의 목록(1–6장)과 MIT 교재 7장의 차례에 그런 절이 없습니다. DVMRP, MOSPF, core-based tree, PIM은 Keshav 슬라이드로 봐야 합니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 4.3의 "Transition from IPv4 to IPv6", "Tunneling and encapsulation" 네 장을 읽고 적었습니다. 4.3절의 영상 두 개 가운데 어느 쪽에 이 부분이 있는지는 확인하지 못했습니다. 영상은 보지 못했습니다.' });
o += lte([`tunnel은 LTE에서 날마다 쓰입니다. 사용자의 IP packet은 eNB 뒤에서 <b>GTP-U</b> tunnel에 싸여 갑니다. 중간 router는 겉 주소만 봅니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절</a>`, `집에 두는 기지국(HeNB)은 믿을 수 없는 인터넷을 가로질러야 해서 IPsec <b>tunnel mode</b>로 쌉니다. <a class="xlink to-security" href="../security/ch13-henb.html#s13-4-7">🔐 Security 13.4.7절</a>`, `core router처럼 "모두가 거쳐 가는 한 점"이 bottleneck이 된다는 것은 6장의 주제입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck</a>`]);

/* ---------------- 11.12 ---------------- */
o += h2('s11-12', '11.12', 'Policy Routing — "가장 좋은 길"이 하나가 아닐 때');
o += book(92, '슬라이드 92–96', `<p>보통의 routing은 packet을 목적지로 가는 <b>"가장 좋은"</b> 길로 보냅니다. 무엇이 좋은지는 부하와 link 상태가 정합니다. <b>policy routing</b>에서는 길을 <b>policy directive</b>에 따라 고릅니다.</p>
<ul>
  <li>source와 destination 주소</li>
  <li>지나가는 domain(transit domain)</li>
  <li>quality of service</li>
  <li>시각(time of day)</li>
  <li>요금과 정산(charging and accounting)</li>
</ul>
<p>슬라이드는 "일반적인 문제는 <b>아직 풀리지 않았다</b>"고 적습니다. 옳게 동작하는 것과 정보를 감추는 것 사이의 미묘한 균형이라고 합니다.</p>
<table>
  <tr><th>방법</th><th>내용</th><th>문제</th></tr>
  <tr><td><b>multiple metrics</b> (93–94)</td><td>link마다 cost를 여러 개 광고. router가 shortest path tree를 여러 개 만듦</td><td>모든 router가 <b>같은 규칙</b>으로 계산해야 함. 먼 router가 policy를 잘못 읽을 수 있음. source routing이 풀 수도 있지만 다른 문제를 낳음</td></tr>
  <tr><td><b>provider selection</b> (95)</td><td>한 사업자가 길의 거의 전부를 맡는다고 보고, <b>사업자를 고르는 것</b>으로 policy를 고름</td><td>Internet에서는 사업자의 access point를 지나는 loose source route, 또는 host에 주소나 이름을 여러 개 줌</td></tr>
  <tr><td><b>crankback</b> (96)</td><td>QoS를 보장하는 길을 찾을 때, 충분한 next hop이 없으면 router가 packet을 <b>되돌려 보냄</b></td><td>ATM(PNNI)에서는 call-setup packet에만 씀. Internet에서는 <b>packet마다</b> 해야 할 수도 있음. 될까?</td></tr>
</table>`);
o += why({ t: '옳게 고르려면 알아야 하고, 감추려면 알릴 수 없다', q: '슬라이드는 왜 policy routing을 "정확함과 정보 감추기 사이의 균형"이라고 했을까?',
 h: `<p>최단 경로는 모두가 <b>같은 것</b>을 원하므로 쉽습니다. 숫자 하나를 줄이면 됩니다. policy는 <b>저마다 다른 것</b>을 원합니다. A사는 "경쟁사를 지나지 않는 길"을, B사는 "밤에는 싼 길"을 원합니다.</p>
<p>남의 policy에 맞는 길을 고르려면 그 policy를 <b>알아야</b> 합니다. 그런데 policy는 계약과 요금이라 <b>감추고 싶은 것</b>입니다. 다 알리면 길은 옳게 고르지만 사업 비밀이 새고 계산이 불어납니다. 감추면 먼 router가 잘못 짐작한 길로 보냅니다. BGP가 고른 타협이 11.8절에 나왔습니다. policy 자체는 말하지 않고, <b>무엇을 광고하고 무엇을 광고하지 않는가</b>로만 드러냅니다.</p>`,
 fig: fig(230, [T(20, 22, '같은 망, 서로 다른 "가장 좋은 길"', { w: 1 }), ln(90, 120, 270, 64), ln(90, 120, 270, 176), ln(270, 64, 470, 64), ln(270, 176, 470, 176), ln(470, 64, 650, 120), ln(470, 176, 650, 120), node(90, 120, '출', 'b'), node(650, 120, '도', 'b'),
  B(300, 44, 140, 40, 'o', ['빠르지만 비쌈'], { s: 12 }), B(300, 156, 140, 40, 'g', ['느리지만 쌈'], { s: 12 }), dot('o', '90;270;470;650;650', '120;64;64;120;120', 8, '0;0.2;0.4;0.6;1', 6), dot('g', '90;270;470;650;650', '120;176;176;120;120', 8, '0;0.3;0.6;0.9;1', 6),
  T(520, 46, '화상 회의', { s: 11.5, c: 'o', w: 1 }), T(520, 206, '밤사이 백업', { s: 11.5, c: 'g', w: 1 }), M(380, 222, 'cost가 하나였다면 두 packet은 같은 길로 갔을 것입니다', { s: 11.5, c: 'k' })], '주황 점은 빠른 길로, 초록 점은 싼 길로 갑니다. 그림은 이 노트의 예입니다.', true),
 think: ['슬라이드 94는 source routing이 "다른 문제를 낳는다(무엇을?)"고 묻습니다. 보내는 쪽이 길 전체를 정하려면 무엇을 알아야 할까요?', 'crankback을 packet마다 하면 되돌아가는 packet이 지나는 router는 무엇을 기억해야 할까요?'],
 basis: `policy directive의 목록과 "still open", "fine balance between correctness and information hiding"은 ${sd(92)}에 있습니다. 균형을 풀어 쓴 것은 <b>이 노트의 풀이</b>입니다. BGP가 광고로 policy를 드러낸다는 것은 Kurose 강의 슬라이드 5.4에서 읽었습니다.` });
o += ana('택배사 고르기', `<p>물건을 보낼 때 길을 하나하나 정하지 않습니다. <b>택배사를 고릅니다</b>. "내일 아침까지"면 비싼 특송을, "싸게"면 일반 택배를 고릅니다. 고른 뒤로는 그 회사가 알아서 합니다(provider selection). 한편 냉장 화물은 냉장 창고가 있는 길로만 가야 합니다. 가다가 다음 창고에 냉장실이 없으면 <b>되돌아와</b> 다른 길을 찾습니다(crankback).</p>
${fig(150, [B(40, 40, 130, 56, 'b', ['보내는 사람', '"내일 아침까지"'], { s: 12 }), A(174, 56, 296, 46, 'o'), A(174, 80, 296, 100, 'k', 1), B(300, 24, 170, 40, 'o', ['특송 회사 (빠름)'], { s: 12 }), B(300, 84, 170, 40, 'k', ['일반 택배 (쌈)'], { s: 12 }), A(474, 44, 596, 64, 'o'), B(600, 40, 130, 56, 'g', ['받는 사람'], {}), dot('o', '105;385;665;665', '108;18;108;108', 6, '0;0.4;0.8;1', 5), M(380, 144, '길이 아니라 회사를 고르면 policy가 정해집니다', { s: 11.5, c: 'k' })], '주황 점이 고른 회사를 거쳐 갑니다.', true)}`);
o += video({ t: 'policy가 실제로 쓰이는 모습', k: [['5.4', 'Routing Among the ISPs: BGP', ['2rV4tJkP-CQ'], '고객 망과 제공자 망의 그림으로 policy를 봅니다. 제공자 B는 자기 고객이 아닌 두 망 사이의 traffic을 날라 봐야 수입이 없으므로 그 길을 <b>광고하지 않습니다</b>. 두 제공자에 이어진 고객 망(dual-homed)은 제공자 사이의 길을 광고하지 않습니다.']],
 h: `<p><b>물음과 답의 사이.</b> Keshav 슬라이드는 policy routing을 "아직 열려 있는 문제"로 두고 세 가지 단순한 방법을 듭니다. Kurose 강의는 그 뒤 실제로 굳은 답을 보여 줍니다. 길을 계산해서 policy를 맞추는 것이 아니라 <b>광고를 걸러서</b> 맞춥니다. Kurose는 AS 안과 AS 사이의 routing이 다른 이유로 policy를 첫째에 놓고, AS 사이에서는 <b>policy가 성능보다 앞선다</b>고 적습니다.</p>
<p>MIT 6.033의 교재 7장에는 policy routing 절이 없습니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 5.4의 "achieving policy via advertisements" 두 장과 "Why different Intra-, Inter-AS routing?" 한 장을 읽고 적었습니다. MIT는 교재 7장의 차례를 확인했습니다. 영상은 보지 못했습니다.' });
o += lte([`LTE 단말도 "가장 센 cell"이 아니라 <b>허락된 망</b>의 cell을 고릅니다. 어느 통신사 망을 쓸 수 있는지는 가입과 로밍 계약이 정합니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-4">📡 무선 2.4절</a>`, `집 기지국(HeNB)은 등록된 가입자만 쓸 수 있게 막기도 합니다. 신호가 가장 세도 쓸 수 없는 cell이 생깁니다. <a class="xlink to-radio" href="../radio/ch09-henb.html#s9-1-3">📡 무선 9.1.3절</a>`]);

/* ---------------- 11.13 ---------------- */
o += h2('s11-13', '11.13', 'Mobile Routing — 움직이는 상대 찾기');
o += book(98, '슬라이드 98–101', `<p>움직이는 host를 어떻게 찾을까요? 문제는 둘로 나뉩니다.</p>
<ul>
  <li><b>location</b>: host가 어디에 있는가</li>
  <li><b>routing</b>: 거기까지 packet을 어떻게 보내는가</li>
</ul>
<p><b>전화망 (슬라이드 99).</b> 휴대전화는 저마다 <b>global ID</b>를 가집니다. 전원을 켜면 그 ID를 <b>remote MTSO</b>에 알립니다. 이때 slotted ALOHA 올림 채널을 씁니다. remote MTSO는 <b>home MTSO</b>에 알립니다.</p>
<ul>
  <li><b>전화기로 오는 call</b>: remote MTSO로 넘겨지고, 거기서 가장 가까운 기지국으로 갑니다.</li>
  <li><b>전화기에서 나가는 call</b>: 가장 가까운 기지국에서 home MTSO로 넘겨집니다.</li>
  <li>부하가 늘면 MTSO를 더 둘 수 있습니다.</li>
</ul>
<p><b>Internet (슬라이드 100).</b> 이동 전화와 매우 비슷합니다. 다른 점은 둘입니다. <b>나가는 traffic은 home을 거치지 않습니다</b>. 그리고 data를 넘겨주는 데 <b>tunnel</b>을 써야 합니다. slotted ALOHA 대신 <b>registration packet</b>을 쓰고, 이것이 <b>home address agent</b>에게 전달됩니다. 옮겨 갔을 때는 home address agent가 알게 될 때까지 <b>옛 care-of agent가 새 care-of agent로</b> packet을 넘겨줍니다.</p>
<p><b>문제 (슬라이드 101).</b> 하나는 보안입니다. mobile과 home address agent가 <b>공통의 비밀</b>을 나눠 갖고, care-of agent(COA)로 넘겨주기 전에 확인합니다. 다른 하나는 loop입니다.</p>`);
o += why({ t: '주소는 그대로 두고 한 단계를 끼운다', q: 'host가 옮겨 가면 새 주소를 받아 상대에게 알려 주면 될 텐데, 왜 옛 주소로 온 packet을 집에서 넘겨주는 번거로운 길을 택했을까?',
 h: `<p>11.7절에서 주소는 <b>위치</b>를 뜻하게 됐습니다. 그래야 표가 줄어듭니다. 그런데 상대방과 위쪽 protocol은 그 주소를 <b>"누구인가"</b>로 씁니다. 주소가 바뀌면 이어져 있던 연결이 끊기고, 나를 찾던 상대는 어디로 보낼지 모릅니다. 한 숫자가 두 가지 일을 하고 있어서 생긴 충돌입니다.</p>
<p>mobile routing은 숫자를 <b>둘로 나눕니다</b>. home address는 "누구"로 남고, care-of address가 "어디"를 맡습니다. 둘을 잇는 표는 <b>한 곳</b>(home address agent)에만 둡니다. 세상의 나머지는 아무것도 바꾸지 않습니다. 값은 길이 <b>삼각형</b>으로 돌아간다는 것, 그리고 "나는 여기 있다"는 등록이 거짓이면 남의 packet을 가로챌 수 있다는 것입니다. 그래서 슬라이드의 문제 목록 첫 줄이 보안입니다.</p>`,
 fig: fig(226, [T(20, 22, '들어오는 길은 집을 거치고, 나가는 길은 바로 간다', { w: 1 }), B(40, 46, 120, 44, 'b', ['상대방'], {}), B(300, 46, 160, 44, 'o', ['home address agent', '"지금은 저쪽"'], { s: 11.5 }), B(590, 46, 140, 44, 'k', ['care-of agent'], { s: 11.5 }), B(590, 140, 140, 44, 'g', ['mobile host', '(방문 중)'], { s: 11.5 }),
  A(164, 68, 296, 68, 'b'), `<line x1="464" y1="68" x2="584" y2="68" stroke="${C.o}" stroke-width="12" opacity="0.3"/>`, A(464, 68, 586, 68, 'o'), A(660, 92, 660, 138, 'k'), `<line x1="588" y1="162" x2="100" y2="162" stroke="${C.g}" stroke-width="2" stroke-dasharray="6 5"/>`, A(100, 162, 100, 94, 'g', 1),
  M(230, 60, '① home address로', { s: 11.5, c: 'b', w: 1 }), M(525, 54, '② tunnel', { s: 11.5, c: 'o', w: 1 }), M(340, 154, '③ 답은 home을 거치지 않고 바로', { s: 11.5, c: 'g', w: 1 }),
  dot('r', '100;380;660;660;100;100', '68;68;68;162;162;68', 9, '0;0.22;0.44;0.56;0.9;1', 6), M(380, 206, '상대방은 mobile host가 옮겨 간 줄 모릅니다. 주소는 그대로입니다', { s: 11.5, c: 'k' })], '빨간 점이 ①②로 돌아 들어가고 ③으로 바로 나옵니다.', true),
 think: ['전화망은 나가는 call도 home MTSO를 거치는데 Internet은 거치지 않습니다. 저마다 무엇을 얻고 무엇을 잃을까요?', '옛 care-of agent가 새 care-of agent로 넘겨주고, 새 곳이 다시 옛 곳으로 넘겨주면 무슨 일이 생길까요? (슬라이드 101의 loop)'],
 basis: `location과 routing의 구분은 ${sd(98)}에, home address agent와 care-of agent, tunnel, "나가는 traffic은 home을 거치지 않는다"는 ${sd(100)}에, 보안과 loop는 ${sd(101)}에 있습니다. 주소가 "누구"와 "어디"를 함께 맡아서 생긴 충돌이라는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '곧은 길을 내주고 "어디서나 같은 번호"를 산다', lack: '<b>바뀌지 않는 주소</b>. 위치가 바뀌면 주소가 바뀌어 연결이 끊깁니다', spare: '경로의 길이와 home agent의 처리 능력', tech: '주소와 위치 사이에 한 단계(home address agent)를 끼웁니다. 상대는 늘 같은 주소로 보내고, home이 지금 있는 곳으로 tunnel에 실어 넘깁니다.', ne: 8, paid: '들어오는 packet이 <b>돌아서</b> 옵니다. home agent가 죽으면 닿지 않고, 거짓 등록을 막을 인증이 있어야 합니다',
 g: [['lack', '옮겨 가면 끊기는 연결', 90, 10], ['spare', '경로가 곧은 정도', 100, 55], ['paid', 'home agent에 기대는 정도', 5, 85]], note: '고정 주소만 → home agent를 거침. 길이는 예시입니다.',
 h: '6장의 <b>indirection</b>이 이 장에서 가장 뚜렷하게 쓰인 곳입니다. "한 단계를 더 끼우면 풀린다"와 "끼운 그 한 점이 새 약점이 된다"가 함께 보입니다.',
 basis: `mobile IP의 구조와 문제는 ${sd(100)}, ${sd(101)}에 있습니다. 계층 주소에서 host가 옮겨 가면 옛 주소를 쓸 수 없다는 것은 Saltzer·Kaashoek 교재 7.4.3절(${skp(57)})에 있습니다. indirection과 잇는 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('이사 간 사람의 우편물', `<p>이사를 가도 친구들은 <b>옛 주소</b>로 편지를 보냅니다. 옛 동네 우체국에 "<b>이사 갔으니 이리로 보내 주세요</b>"라고 신고해 두면, 우체국이 편지를 새 봉투에 넣어 새 주소로 보냅니다(tunnel). 친구들은 내가 이사 간 줄 몰라도 됩니다. 내가 보내는 답장은 옛 우체국을 거치지 않고 바로 갑니다. 걱정은 하나입니다. <b>남이 내 이름으로 신고</b>하면 내 편지가 모두 그 사람에게 갑니다. 그래서 우체국은 신분을 확인합니다.</p>
${fig(160, [B(30, 50, 110, 50, 'b', ['친구', '옛 주소로'], { s: 12 }), A(144, 75, 256, 75, 'b'), B(260, 50, 150, 50, 'o', ['옛 동네 우체국', '전송 신고 확인'], { s: 12 }), A(414, 75, 556, 75, 'o'), B(560, 50, 170, 50, 'g', ['새 집', '새 봉투째 받음'], { s: 12 }), `<rect x="150" y="110" width="26" height="16" rx="2" fill="${C.b}">${an('x', '150;300;300;620;620', 8, '0;0.3;0.45;0.8;1')}</rect>`, `<rect x="294" y="106" width="38" height="24" rx="3" fill="none" stroke="${C.o}" stroke-width="2.5">${an('opacity', '0;0;1;1', 8, '0;0.3;0.45;1')}${an('x', '294;294;294;614;614', 8, '0;0.3;0.45;0.8;1')}</rect>`, M(380, 152, '파란 편지가 우체국에서 주황 봉투에 싸여 다시 떠납니다', { s: 11.5, c: 'k' })], '편지(파랑)가 우체국에서 새 봉투(주황 테두리)에 들어가 새 집으로 갑니다.', true)}`);
o += video({ t: '강의 영상은 없고, 교재에 한 문단이 있습니다', k: [],
 m: [[11, 'Network Layer, Routing', 'kIErDkOepts', '7.4.3절', 57, '계층 주소의 부작용 첫째로 듭니다. 주소가 위치와 무관하던 때에는 들고 다니는 컴퓨터가 어디에 붙든 같은 주소를 쓸 수 있었지만, 계층 주소에서는 다른 region에 붙으면 옛 주소를 쓸 수 없다고 적습니다.']],
 h: `<p>Kurose의 강의 영상은 1–6장에만 있습니다. mobile IP와 이동 통신망의 mobility를 다루는 <b>7장(Wireless and Mobile Networks)은 영상이 없고</b> 슬라이드만 있습니다. 더 보려면 그 슬라이드를 읽는 편이 낫습니다.</p>
<p>Keshav와 MIT 교재는 같은 문제를 반대쪽에서 봅니다. MIT 교재는 "계층 주소를 쓰면 mobility가 깨진다"는 <b>원인</b>을 적고, Keshav 슬라이드는 "그래서 home agent를 끼운다"는 <b>처방</b>을 적습니다. 둘을 이어 읽으면 11.7절과 이 절이 한 줄로 이어집니다.</p>`,
 basis: `MIT는 교재 7.4.3절(${skp(57)})을 읽고 적었습니다. 영상은 보지 못했고, 11강이 이 문단을 다루는지는 확인하지 못했습니다. Kurose는 강의 목록 페이지에서 7장에 영상이 없음을 확인했습니다.` });
o += lte([`LTE는 location과 routing을 같은 식으로 나눕니다. <b>location</b>: idle 단말은 Tracking Area가 바뀔 때만 망에 알리고, 망은 올 것이 있을 때 그 목록 안에서 paging합니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-5">📡 무선 2.5절</a> · <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-3">📡 무선 3.3절</a>`, `<b>routing</b>: 단말이 eNB를 옮기면 망이 S-GW에서 나가는 경로를 새 eNB로 바꿉니다(Path Switch Request). 단말의 IP 주소는 그대로입니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-8">📡 무선 3.8절</a>`, `전원을 켠 단말이 처음 망에 말을 거는 통로는 지금도 경쟁 방식입니다. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-13">🧭 7.13절 slotted ALOHA</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-9">📡 무선 6.9절 Random Access</a>`, `"한 단계를 끼워 푼다"는 6장의 indirection입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절</a>`]);
export const PC = o;
