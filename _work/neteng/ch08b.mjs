import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');

/* ---------------- 8.5 ---------------- */
o += h2('s8-5', '8.5', 'Packet Switching의 첫 일 — 어디로 보낼지 찾기');
o += book(24, '슬라이드 24–27', `<p><b>Packet switching (슬라이드 24).</b> circuit switch에서 sample의 길은 connection을 맺을 때 정해집니다. sample에 header가 필요 없고 frame 안의 자리면 충분합니다. packet switch에서는 packet이 <b>destination field</b>를 들고 옵니다. output port를 <b>그 자리에서</b> 찾아야 합니다.</p>
<ul>
  <li><b>datagram</b>: destination 주소 <b>전체</b>로 찾습니다.</li>
  <li><b>cell</b>: <b>VCI</b>로 찾습니다.</li>
  <li>그것 말고는 매우 비슷합니다.</li>
</ul>
<p><b>Repeater, bridge, router, gateway (슬라이드 25).</b></p>
<table>
  <tr><th>장치</th><th>계층</th><th>특징</th></tr>
  <tr><td>repeater</td><td>physical</td><td></td></tr>
  <tr><td>bridge</td><td>datalink (L2). MAC 주소로</td><td>붙어 있는 station을 <b>들어서</b> 알아냄</td></tr>
  <tr><td>router</td><td>network (L3)</td><td>routing protocol에 참여</td></tr>
  <tr><td>application level gateway</td><td>application (L7)</td><td>망 전체를 한 hop으로 봄. 예: mail gateway, transcoder</td></tr>
</table>
<p>위로 갈수록 <b>기능을 얻는 대신 전달 속도를 잃습니다</b>. 성능을 가장 좋게 하려면 기능을 되도록 아래로 내립니다.</p>
<p><b>Port mapper (슬라이드 26).</b> destination 주소로 output port를 찾는 부분입니다. VCI는 쉽습니다. 표를 쓰면 됩니다. datagram은 어렵습니다. <b>longest prefix match</b>를 찾아야 하기 때문입니다. 주소 128.32.1.20인 packet이 있고 표에 (128.32.*, 3), (128.32.1.*, 4), (128.32.1.20, 2)가 있으면 셋 다 맞지만 가장 긴 것(port 2)을 골라야 합니다. 흔한 해법은 <b>trie</b>입니다.</p>
<p><b>Trie (슬라이드 27).</b> 주소를 앞에서부터 한 토막씩 따라 내려가는 tree입니다. 성능을 올리는 방법이 둘 있습니다. 최근에 쓴 주소를 <b>CAM</b>에 cache하는 것, 자주 쓰는 entry를 <b>위쪽 level로 올리는</b> 것(더 긴 문자열을 한 번에 맞춤)입니다.</p>`);
o += why({ t: 'VCI는 왜 쉽고 주소는 왜 어려운가', q: '둘 다 "숫자를 보고 표에서 찾는 일"인데, 왜 datagram의 lookup만 어려울까?',
 h: `<p>VCI는 <b>switch가 직접 고른 작은 번호</b>입니다. 0부터 차례로 붙이면 그 번호가 곧 표의 줄 번호입니다. 찾는 것이 아니라 <b>그 줄로 바로 갑니다</b>. 한 번에 끝납니다.</p>
<p>IP 주소는 switch가 고른 번호가 아닙니다. 세상 전체의 주소이고, 표에는 그것을 묶은 <b>prefix</b>가 들어 있습니다(11.7절의 hierarchy). 묶음의 길이가 제각각이고 서로 겹칩니다. "128.32로 시작하는 것은 3번"과 "128.32.1로 시작하는 것은 4번"이 함께 있으면 더 자세한 쪽을 따라야 합니다. 그래서 정확히 같은 것을 찾는 것이 아니라 <b>가장 길게 맞는 것</b>을 찾아야 하고, 주소를 한 토막씩 따라 내려가야 합니다. 표를 줄인 값(hierarchy)을 lookup이 치르고 있습니다.</p>`,
 fig: fig(250, [T(20, 22, '128.32.1.20을 찾아 내려가기', { w: 1 }), ...[[380, 50, 'root', 'k'], [240, 100, '128', 'b'], [470, 100, '10', 'k'], [240, 150, '32  → port 3', 'b'], [240, 200, '1  → port 4', 'b'], [420, 200, '25', 'k']].map(([x, y, t, c]) => B(x - 62, y - 15, 124, 30, c, [t], { s: 11.5 })), ln(380, 65, 240, 85), ln(380, 65, 470, 85), ln(240, 115, 240, 135), ln(240, 165, 240, 185), ln(260, 165, 420, 185), B(58, 222, 124, 24, 'g', ['20  → port 2'], { s: 11.5 }), ln(220, 215, 150, 222),
  dot('r', '380;240;240;240;120;120', '50;100;150;200;234;234', 8, '0;0.2;0.4;0.6;0.8;1', 6), ...[['port 3', .4, 'k'], ['port 4', .6, 'k'], ['port 2 (가장 긺)', .8, 'g']].map(([t, k, c], i) => `<g>${an('opacity', '0;0;1;1', 8, `0;${k - .01};${k + .03};1`)}${T(560, 150 + i * 28, '지금까지 맞은 것: ' + t, { s: 12, c, w: 1 })}</g>`), T(560, 126, '내려가면서 답이 바뀝니다', { s: 11.5, c: 'k' })], '빨간 점이 trie를 한 토막씩 내려갑니다. 더 깊이 맞을수록 답이 더 자세한 것으로 바뀝니다.', true),
 think: ['ATM은 VCI를 link마다 새로 붙입니다(8.12절의 header translation). 번호가 망 전체에서 같아야 한다면 무엇이 어려워질까요?', 'CAM에 최근 주소를 cache하는 방법은 traffic이 어떤 모양일 때 잘 통하고, 언제 통하지 않을까요?'],
 basis: `datagram은 주소 전체로, cell은 VCI로 찾는다는 것은 ${sd(24)}에, VCI는 표로 쉽고 datagram은 longest prefix match라 어렵다는 것과 예는 ${sd(26)}에 있습니다. VCI가 줄 번호라는 설명과 hierarchy의 값이라는 풀이는 <b>이 노트의 풀이</b>입니다. 그림의 trie는 ${sd(27)}의 그림을 단순하게 다시 그린 것입니다.` });
o += trade({ t: 'memory를 내주고 lookup 시간을 산다', lack: '<b>packet 하나에 쓸 수 있는 시간</b>. link가 빠를수록 lookup에 줄 시간이 짧아집니다', spare: 'memory. 최근에 본 주소의 답을 따로 적어 둘 자리', tech: '최근에 쓴 주소와 답을 CAM에 cache하고, 자주 쓰는 entry는 trie의 위쪽으로 올려 한 번에 맞춥니다.', ne: 6, paid: 'cache에 없는 주소는 여전히 느립니다. 주소가 고르게 흩어진 traffic에서는 이득이 줄고, cache를 채우고 비우는 일이 생깁니다',
 g: [['lack', '흔한 주소의 lookup 시간', 85, 15], ['spare', '쓰는 memory', 15, 60], ['paid', '드문 주소의 lookup 시간', 85, 85]], note: 'trie만 → trie와 cache. 길이는 예시입니다.',
 h: '6장의 <b>common case를 빠르게</b>입니다. 드문 경우는 그대로 두고 흔한 경우만 지름길을 냅니다. 슬라이드 34는 한 걸음 더 나간 예를 듭니다. ATM switch는 lookup cache가 <b>언제나 맞도록 보장</b>합니다. VCI가 곧 cache의 열쇠이기 때문입니다.',
 basis: `두 가지 방법은 ${sd(27)}에, ATM switch가 cache hit을 보장한다는 것은 ${sd(34)}에 있습니다. common case와 잇는 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('송장을 읽는 두 가지 방법', `<p>정기 거래처의 상자에는 <b>거래 번호</b>(VCI)만 적혀 있습니다. 직원은 벽의 표에서 그 번호의 줄을 보고 바로 상차장을 압니다. 일반 택배 상자에는 <b>전체 주소</b>가 적혀 있습니다. 직원은 "부산시 → 해운대구 → 우동" 순서로 분류표를 따라 내려갑니다. 분류표에 "부산시는 5번"과 "부산시 해운대구는 7번"이 함께 있으면 더 자세한 쪽을 따릅니다. 자주 오는 주소는 포스트잇에 따로 적어 둡니다.</p>
${fig(160, [B(30, 40, 200, 80, 'b', [], {}), M(130, 62, '거래 번호 17', { s: 12, c: 'b', w: 1 }), M(130, 86, '표의 17번째 줄 → 상차장 4', { s: 11.5, c: 'n' }), M(130, 106, '한 번에 끝', { s: 11.5, c: 'g', w: 1 }), B(280, 40, 450, 80, 'o', [], {}), M(505, 62, '부산시 해운대구 우동 123', { s: 12, c: 'o', w: 1 }), ...['부산시 → 5', '해운대구 → 7', '우동 → 7'].map((t, i) => B(296 + i * 142, 76, 132, 30, 'k', [t], { s: 11.5 })), dot('r', '362;504;646;646', '128;128;128;128', 6, '0;0.4;0.8;1', 6), M(380, 152, '주소는 한 토막씩 따라 내려갑니다', { s: 11.5, c: 'k' })], '빨간 점이 주소의 토막을 차례로 따라갑니다.', true)}`);
o += video({ t: 'longest prefix matching을 다시 보기', k: [['4.2', "What's Inside a Router?", ['NfHR94JAO-s', 'zfzzz9KQOog'], 'input port가 하는 일을 세 칸으로 나눕니다(line termination, link layer, <b>lookup과 forwarding</b>). 2진수 prefix 네 줄의 표로 longest prefix matching을 손으로 따라 하고, 실제 router는 이것을 <b>TCAM</b>으로 한다고 적습니다. 주소를 주면 표의 크기와 상관없이 한 clock에 답이 나옵니다. 예로 TCAM에 routing entry 약 100만 개를 넣는 장비를 듭니다.']],
 m: [[9, 'Introduction to Networks', 'uKYAcK2JXo0', '7.1.2절', 9, 'packet switch가 packet의 주소를 살펴 나갈 link를 고르는 일을 forwarding이라 부르고, 보통 <b>table lookup</b>으로 한다고 한 문단으로 적습니다. 그 표를 만드는 일이 routing입니다.']],
 h: `<p><b>trie에서 TCAM으로.</b> Keshav 슬라이드(1997)의 표준 해법은 trie이고, CAM은 "최근 주소의 cache"로 곁들여집니다. Kurose 강의(2020)에서는 CAM이 주인공입니다. 표 <b>전체</b>를 TCAM에 넣고 한 번에 찾습니다. Keshav가 "흔한 경우의 지름길"로 쓴 하드웨어가 그사이에 "모든 경우"를 감당할 만큼 커진 것입니다(이 대비는 이 노트의 풀이).</p>
<p>Kurose는 또 lookup을 <b>input port에서</b>, 곧 fabric에 들어가기 전에 저마다 한다는 점을 강조합니다(decentralized switching). Keshav의 세대 구분에서 2세대부터 나타나는 특징입니다(8.7절).</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Input port functions"와 "Longest prefix matching" 여섯 장을, MIT는 교재 7.1.2절(${skp(9)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 MAC도 header의 작은 번호로 갈 곳을 정합니다. subheader의 <b>LCID</b>가 "이 덩어리는 어느 logical channel의 것"인지를 가리킵니다. 긴 주소가 아니라 그 연결 안에서만 뜻이 있는 짧은 번호입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절</a>`, `흔한 경우를 빠르게 하는 것은 6장에서 다뤘습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절 Locality와 Common Case 최적화</a>`, `prefix가 겹치는 까닭인 계층 주소는 11장에 있습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-7">🧭 11.7절 Hierarchical Routing</a>`]);

/* ---------------- 8.6 ---------------- */
o += h2('s8-6', '8.6', 'Packet Switch의 Blocking — 미리 알 수 없는 막힘');
o += book(28, '슬라이드 28–29', `<p><b>Blocking (슬라이드 28).</b> packet switch에도 internal blocking과 output blocking이 둘 다 있습니다.</p>
<ul>
  <li><b>internal</b>: output으로 가는 길이 없음</li>
  <li><b>output</b>: trunk를 쓸 수 없음</li>
</ul>
<p>circuit switch와 달리 packet이 막힐지 <b>미리 알 수 없습니다</b>. 막힌 packet은 <b>buffer에 두거나 버려야</b> 합니다.</p>
<p><b>막힘을 다루는 방법 (슬라이드 29).</b></p>
<table>
  <tr><th>방법</th><th>내용</th></tr>
  <tr><td><b>overprovisioning</b></td><td>안쪽 link를 input보다 훨씬 빠르게</td></tr>
  <tr><td><b>buffer</b></td><td>input이나 output에 둠</td></tr>
  <tr><td><b>backpressure</b></td><td>fabric에 buffer가 없으면, 길이 날 때까지 packet이 들어오지 못하게 막음</td></tr>
  <tr><td><b>parallel switch fabric</b></td><td>fabric을 여러 벌 두어 실제 capacity를 늘림</td></tr>
</table>`);
o += why({ t: 'circuit switch는 알고 packet switch는 모르는 것', q: '슬라이드는 "packet이 막힐지 미리 알 수 없다(why?)"고 묻습니다. circuit switch는 어떻게 미리 알았을까?',
 h: `<p>circuit switch는 call을 받을 때 <b>길을 먼저 잡습니다</b>. 길이 없으면 그때 거절합니다. 일단 받은 call의 sample은 약속된 자리로 약속된 때에 옵니다. switch는 앞으로 무엇이 올지 <b>다 알고</b> 있습니다. 막힘은 call setup이라는 한 순간에만 생깁니다.</p>
<p>packet은 예고 없이 옵니다. 어느 input에 언제, 어느 output을 향한 packet이 올지 switch는 모릅니다. 두 input에 같은 output을 향한 packet이 <b>같은 순간에</b> 오면 하나는 기다려야 합니다. 이것은 call 수와 상관없이 <b>packet마다</b> 일어날 수 있습니다. 그래서 packet switch에는 circuit switch에 없던 부품이 꼭 들어갑니다. <b>buffer</b>입니다. 이 장의 나머지는 대부분 "그 buffer를 어디에 둘 것인가"의 이야기입니다.</p>`,
 fig: fig(240, [T(20, 22, '막힘이 생기는 때', { w: 1 }), T(20, 54, 'circuit', { s: 12, c: 'b', w: 1 }), ln(90, 70, 720, 70, C.z, 2), B(100, 50, 110, 40, 'r', ['call setup', '여기서만 거절'], { s: 11 }), ...Array.from({ length: 12 }, (_, i) => cell(230 + i * 40, 60, 30, 20, 'b', '')), M(470, 100, '받아들인 뒤에는 약속된 자리로만 옵니다. 막힐 일이 없습니다', { s: 11.5, c: 'k' }),
  T(20, 148, 'packet', { s: 12, c: 'o', w: 1 }), ln(90, 150, 380, 150, C.z, 2), ln(90, 190, 380, 190, C.z, 2), B(400, 138, 90, 64, 'k', ['switch'], {}), ln(490, 170, 720, 170, C.z, 2),
  `<rect x="100" y="140" width="44" height="20" rx="3" fill="${C.o}">${an('x', '100;352;352;640;640', 8, '0;0.4;0.45;0.75;1')}${an('y', '140;140;160;160;160', 8, '0;0.4;0.45;0.75;1')}</rect>`, `<rect x="100" y="180" width="44" height="20" rx="3" fill="${C.r}">${an('x', '100;352;352;352;640', 8, '0;0.4;0.45;0.75;1')}${an('y', '180;180;180;160;160', 8, '0;0.4;0.72;0.75;1')}</rect>`,
  `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.45;0.72;0.76')}${M(250, 222, '같은 순간, 같은 출구. 빨간 packet은 기다리거나 버려집니다', { s: 12, c: 'r', w: 1 })}</g>`], '주황과 빨강 packet이 같은 순간에 도착합니다. 하나만 먼저 나가고 다른 하나는 기다립니다.', true),
 think: ['backpressure는 막힘을 switch 안에서 switch 앞으로 옮깁니다. 앞에 있는 것이 또 다른 switch라면 그 switch에서는 무슨 일이 생길까요?', 'overprovisioning은 "안쪽을 훨씬 빠르게" 하는 것입니다. input이 N개일 때 몇 배 빠르면 안에서 절대 막히지 않을까요?'],
 basis: `미리 알 수 없다는 것과 "buffer 아니면 drop"은 ${sd(28)}에, 네 가지 방법은 ${sd(29)}에 있습니다. circuit switch가 setup 때 길을 잡기 때문이라는 답은 ${sd(24)}의 "path of a sample is determined at time of connection establishment"에 기댄 <b>이 노트의 풀이</b>입니다.` });
o += ana('예약 손님과 지나가던 손님', `<p><b>예약제 식당</b>은 전화를 받을 때 자리를 확인합니다. 없으면 그때 거절합니다. 일단 예약한 손님은 와서 기다릴 일이 없습니다. <b>예약 없는 식당</b>은 손님이 언제 몇 명 올지 모릅니다. 두 팀이 같은 순간에 한 자리를 원하면 한 팀은 <b>대기 의자</b>에 앉거나 돌아갑니다. 식당이 할 수 있는 일은 넷입니다. 자리를 넉넉히 두거나(overprovisioning), 대기 의자를 두거나(buffer), 문 앞에서 "지금은 들어오지 마세요" 하거나(backpressure), 분점을 내거나(parallel fabric).</p>
${fig(150, [B(40, 40, 150, 60, 'b', ['자리를 넉넉히', 'overprovisioning'], { s: 11.5 }), B(214, 40, 150, 60, 'o', ['대기 의자', 'buffer'], { s: 11.5 }), B(388, 40, 150, 60, 'r', ['문 앞에서 막기', 'backpressure'], { s: 11.5 }), B(562, 40, 160, 60, 'g', ['분점', 'parallel fabric'], { s: 11.5 }), dot('k', '115;289;463;642;642', '116;116;116;116;116', 8, '0;0.25;0.5;0.75;1', 6), M(380, 142, '넷 가운데 어느 것도 공짜가 아닙니다', { s: 11.5, c: 'k' })], '점이 네 가지 방법을 차례로 가리킵니다.', true)}`);
o += video({ t: 'buffer를 얼마나 둘 것인가', k: [['1.3', 'The Network Core', ['f1nUcCdQJ8Y'], '빠른 link(100 Mb/s)에서 느린 link(1.5 Mb/s)로 가는 router의 그림으로 queueing과 loss를 설명합니다. 도착하는 속도가 내보내는 속도를 한동안 넘으면 packet이 줄을 서고, memory가 차면 버려집니다.']],
 m: [[9, 'Introduction to Networks', 'uKYAcK2JXo0', '7.1.3절', 12, 'buffer 크기를 정하는 세 가지 전략을 견줍니다. ① 최악에 맞춘다, ② 보통에 맞추고 넘치면 <b>되받아친다</b>(quench), ③ 보통에 맞추고 넘치면 <b>버린다</b>. 그리고 ①과 ②가 왜 생각보다 어려운지를 하나씩 따집니다.']],
 h: `<p><b>MIT 교재가 깊은 곳.</b> Keshav 슬라이드 29는 네 가지 방법을 나란히 늘어놓습니다. MIT 교재는 그 가운데 buffer와 backpressure를 붙잡고 <b>왜 어려운가</b>를 묻습니다. 최악의 경우는 평균보다 몇 자릿수나 크고 거의 일어나지 않습니다(은행 창구 21,000곳이 한 지점의 계좌에 동시에 출금하는 예). 되받아치기는 이미 붐비는 망에 메시지를 더 보태는 일이고, switch들이 고리를 이루면 서로를 기다리는 <b>deadlock</b>이 될 수 있습니다.</p>
<p>교재는 또 queueing theory의 평균 지연 1/(1−ρ)를 그래프로 보이고는, 곧바로 "이것이 망의 행동을 예측하는 데 쓸모 있는 것처럼 말했지만 <b>그렇지 않다</b>"고 뒤집습니다. 실제 망은 queue의 크기를 묶고 도착을 다스려서 지연을 한정하기 때문입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3의 "Packet-switching: queueing" 두 장을, MIT는 교재 7.1.2절 끝과 7.1.3절(${skp(11)}–13)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC와 MAC도 "지금 나갈 수 없는 것"을 buffer에 두고, buffer가 얼마나 찼는지를 기지국에 알립니다(BSR). 넘치게 두지 않으려는 장치입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절</a>`, `오래 기다린 packet을 버리는 결정은 LTE에서 PDCP가 맡습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-6">📡 무선 5.6절 SDU Discard</a>`]);

/* ---------------- 8.7 ---------------- */
o += h2('s8-7', '8.7', 'Packet Switch의 세 세대 — Bottleneck이 옮겨 간 길');
o += book(31, '슬라이드 31–36', `<p><b>세 세대 (슬라이드 31).</b> 비용과 성능의 맞바꿈이 서로 다릅니다. 기술의 진화가 아니라 <b>switching capacity의 진화</b>입니다. 같은 기술로도 뒤 세대가 더 큰 capacity를 내지만 더 비쌉니다. 세 세대 모두 지금 제품에 있습니다.</p>
<table>
  <tr><th>세대</th><th>구조</th><th>bottleneck</th></tr>
  <tr><td><b>1세대</b> (32)</td><td>컴퓨터 한 대. CPU가 line card에서 packet을 memory의 queue로 읽어 들이고 다시 내보냄. 대부분의 Ethernet switch와 싼 router</td><td>CPU, host adaptor, I/O bus 가운데 어느 것</td></tr>
  <tr><td><b>2세대</b> (34)</td><td><b>port mapping을 line card에서</b> 함. line card끼리 bus(또는 ring)로 packet을 바로 넘김</td><td>bus (35)</td></tr>
  <tr><td><b>3세대</b> (35–36)</td><td>line card 사이에 <b>parallel path</b>(fabric)를 둠. fabric은 self-routing</td><td>output buffer를 둘러싼 다툼. 이것만 풀면 끝없이 키울 수 있음</td></tr>
</table>
<p><b>1세대의 계산 (슬라이드 33).</b> 133 MHz Pentium으로 만든 router입니다. packet은 평균 500 byte, interrupt 하나에 10 µs, word 하나 접근에 50 ns, packet마다 처리에 명령 200개(1.504 µs)가 든다고 합시다.</p>
<ul>
  <li>복사 loop는 명령 4개와 memory 접근 2번, 곧 130.08 ns입니다.</li>
  <li>packet 복사: 500 / 4 × 130.08 ns = <b>16.26 µs</b>. interrupt: 10 µs.</li>
  <li>합계 27.764 µs. 속도는 <b>144.1 Mbps</b>.</li>
  <li>여러 packet에 나눠지는 interrupt 비용은 routing protocol의 비용과 비긴다고 봅니다.</li>
</ul>
<p><b>2세대 (슬라이드 34).</b> ATM switch는 lookup cache가 언제나 맞는 것을 보장합니다. <b>Ipsilon IP switching</b>은 밑에 ATM 망이 있다고 보고, 평소에는 packet을 조립합니다. <b>flow</b>를 알아채면 upstream에게 "이 flow는 특정 VCI로 보내라"고 하고 port mapper에 entry를 넣습니다. 슬라이드는 이것을 implicit signaling이라고 부릅니다.</p>`);
o += why({ t: '일을 가장자리로 밀어내기', q: '세대가 바뀔 때마다 무엇이 한가운데에서 가장자리(line card)로 옮겨 갔을까?',
 h: `<p>1세대에서는 packet이 <b>CPU와 memory 하나</b>를 거칩니다. 슬라이드 33의 숫자를 보면 27.8 µs 가운데 <b>16.3 µs가 복사</b>입니다. 길 찾기(1.5 µs)가 아니라 packet을 옮기는 일이 시간의 대부분입니다. 8.3절의 TSI와 같은 병입니다. 모든 것이 한 곳을 지나갑니다.</p>
<p>2세대는 <b>lookup을 line card로</b> 내보냅니다. packet은 CPU를 거치지 않고 bus로 바로 건너갑니다. 그러자 bus가 한 줄이라는 것이 드러납니다. 한 번에 한 packet만 건넙니다. 3세대는 그 bus를 <b>여러 길</b>(fabric)로 바꿉니다. 그러자 같은 output으로 가는 packet들이 output에서 부딪힙니다. 세대마다 한가운데의 일이 줄고, bottleneck은 <b>CPU → bus → output</b>으로 옮겨 갔습니다. 없어진 적은 없습니다.</p>`,
 fig: fig(260, [T(20, 22, '세대마다 달라지는 좁은 목', { w: 1 }), ...[['1세대', 'CPU와 memory', 40], ['2세대', 'bus', 290], ['3세대', 'fabric', 540]].flatMap(([g, mid, x], k) => [M(x + 90, 52, g, { s: 12.5, c: 'n', w: 1 }), ...[0, 1, 2].map(i => B(x, 70 + i * 36, 44, 26, 'b', ['in'], { s: 10.5 }) + B(x + 136, 70 + i * 36, 44, 26, 'g', ['out'], { s: 10.5 })),
  k === 0 ? B(x + 58, 88, 64, 62, 'r', ['CPU'], { s: 12 }) : k === 1 ? `<rect x="${x + 82}" y="64" width="16" height="110" rx="4" fill="#fde8e4" stroke="${C.r}" stroke-width="2"/>` + M(x + 90, 192, 'bus', { s: 11, c: 'r', w: 1 }) : B(x + 58, 66, 64, 106, 'k', ['여러', '길'], { s: 11.5 }),
  ...[0, 1, 2].map(i => ln(x + 44, 83 + i * 36, x + (k === 1 ? 82 : 58), k === 0 ? 119 : 83 + i * 36) + ln(x + (k === 1 ? 98 : 122), k === 0 ? 119 : 83 + i * 36, x + 136, 83 + i * 36)),
  k === 2 ? `<rect x="${x + 132}" y="66" width="52" height="34" rx="6" fill="none" stroke="${C.r}" stroke-width="2.5"/>` : '']),
  dot('o', '62;130;198;198', '83;119;119;119', 6, '0;0.4;0.8;1', 5), dot('o', '312;380;448;448', '83;83;155;155', 6, '0;0.4;0.8;1', 5), dot('o', '562;630;698;698', '83;83;83;83', 6, '0;0.4;0.8;1', 5), dot('p', '562;630;698;698', '155;119;83;83', 6, '0;0.4;0.8;1', 5),
  M(130, 216, '모든 packet이 CPU를 지남', { s: 11.5, c: 'r', w: 1 }), M(380, 216, '한 번에 하나만 건넘', { s: 11.5, c: 'r', w: 1 }), M(630, 216, '같은 output에서 부딪힘', { s: 11.5, c: 'r', w: 1 }), M(380, 244, '빨간 곳이 그 세대의 bottleneck입니다', { s: 11.5, c: 'k' })], '세 그림에서 packet이 지나는 길입니다. 3세대에서는 두 packet이 같은 output에 함께 도착합니다.', true),
 think: ['슬라이드 31은 "세 세대 모두 지금 제품에 있다"고 합니다. 집의 공유기는 몇 세대여도 충분할까요? 왜일까요?', 'Ipsilon IP switching은 flow를 알아챈 뒤에야 지름길을 냅니다. packet 두세 개로 끝나는 짧은 flow가 대부분이면 어떻게 될까요?'],
 basis: `세 세대의 구조와 bottleneck은 ${sd(32)}, ${sd(34)}, ${sd(35)}, ${sd(36)}에, 계산은 ${sd(33)}에 있습니다. "복사가 대부분"이라는 읽기와 bottleneck이 옮겨 간다는 풀이는 <b>이 노트의 풀이</b>입니다. 그림은 세 슬라이드의 그림을 단순하게 다시 그린 것입니다.` });
o += trade({ t: '돈을 내주고 한가운데를 비운다', lack: '<b>한가운데의 처리 능력</b>. CPU 하나, 다음에는 bus 하나가 모든 packet을 감당합니다', spare: '가장자리의 하드웨어. line card마다 lookup 회로와 buffer를 넣을 돈', tech: '일을 line card로 내보내고(lookup), 한 줄인 bus를 여러 길인 fabric으로 바꿉니다.', ne: 3, paid: '<b>비용</b>이 오릅니다. 그리고 bottleneck이 사라지지 않고 output buffer의 다툼으로 옮겨 갑니다',
 g: [['lack', '한가운데를 지나는 일', 95, 15], ['spare', 'line card의 하드웨어', 10, 70], ['paid', 'output에서의 다툼', 5, 60]], note: '1세대 → 3세대. 길이는 예시입니다.',
 h: '슬라이드 31의 한 줄이 이 맞바꿈을 그대로 적고 있습니다. "같은 기술로도 뒤 세대가 더 큰 capacity를 내지만 더 비싸다." 그래서 세 세대가 함께 팔립니다. 필요한 capacity가 작으면 1세대가 가장 쌉니다.',
 basis: `비용과 성능의 맞바꿈이라는 것과 세 세대가 함께 쓰인다는 것은 ${sd(31)}에, 3세대의 다툼은 ${sd(36)}에 있습니다.` });
o += ana('센터가 커지는 세 단계', `<p><b>작은 센터</b>는 직원 한 명이 상자를 받아 송장을 읽고 직접 들고 가 싣습니다. 물량이 늘면 그 한 명이 목입니다. <b>중간 센터</b>는 하역장마다 송장 읽는 직원을 두고, 상자를 <b>컨베이어 한 줄</b>에 올립니다. 이제 컨베이어가 목입니다. 한 번에 한 상자만 지나갑니다. <b>큰 센터</b>는 컨베이어를 <b>여러 줄로 엮은 분류기</b>로 바꿉니다. 상자가 스스로 갈림길을 찾아갑니다. 이제는 인기 있는 상차장 앞에 상자가 쌓입니다.</p>
${fig(150, [B(40, 40, 190, 60, 'b', ['직원 한 명', '읽고, 들고, 싣고'], { s: 12 }), B(285, 40, 190, 60, 'o', ['하역장마다 읽고', '컨베이어 한 줄'], { s: 12 }), B(530, 40, 190, 60, 'g', ['여러 줄 분류기', '상자가 스스로'], { s: 12 }), A(232, 70, 283, 70, 'k'), A(477, 70, 528, 70, 'k'), M(135, 122, '목: 직원', { s: 11.5, c: 'r', w: 1 }), M(380, 122, '목: 컨베이어', { s: 11.5, c: 'r', w: 1 }), M(625, 122, '목: 상차장 앞', { s: 11.5, c: 'r', w: 1 }), dot('r', '135;380;625;625', '136;136;136;136', 7, '0;0.4;0.8;1', 5)], '빨간 점이 가리키는 목이 단계마다 옮겨 갑니다.', true)}`);
o += video({ t: '같은 세 단계를 fabric의 종류로', k: [['4.2', "What's Inside a Router?", ['NfHR94JAO-s', 'zfzzz9KQOog'], 'switching fabric을 세 가지로 나눕니다. <b>memory</b>(1세대 router. CPU가 직접 다루고 packet을 system memory에 복사. datagram마다 bus를 두 번 건넘), <b>bus</b>(bus의 대역이 한계. 32 Gb/s bus면 access router에는 충분), <b>interconnection network</b>(crossbar, multistage).']],
 h: `<p><b>거의 같은 그림입니다.</b> Keshav의 1, 2, 3세대와 Kurose의 memory, bus, interconnection network는 하나씩 맞습니다. Kurose 슬라이드도 memory 방식을 "first generation routers"라고 부릅니다.</p>
<p>달라진 것은 숫자입니다. Keshav의 1세대 예는 <b>144 Mb/s</b>이고, Kurose는 2세대에 해당하는 bus가 <b>32 Gb/s</b>, 3세대에 해당하는 장비가 수백 Tb/s까지 간다고 적습니다. 구조의 이름과 순서는 23년 동안 그대로이고 자릿수만 달라졌습니다.</p>
<p>Kurose는 fabric의 목표를 한 줄로 적습니다. input이 N개이면 <b>switching rate가 line rate의 N배</b>인 것이 바람직하다. Keshav 슬라이드 29의 overprovisioning과 같은 말입니다.</p>
<p>MIT 6.033은 router의 안쪽 구조를 다루지 않습니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 4.2의 "Switching fabrics", "Switching via memory", "Switching via a bus", "Switching via interconnection network" 여섯 장을 읽고 적었습니다. MIT는 교재 7장의 차례에서 router 구조를 다루는 절이 없음을 확인했습니다. 영상은 보지 못했습니다.' });
o += lte([`bottleneck을 풀면 다른 곳이 bottleneck이 된다는 것은 6장의 중심 생각입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck과 설계의 목표</a>`, `LTE는 망 구조에서 같은 방향으로 움직였습니다. 3G의 한가운데에 있던 RNC를 없애고 그 기능을 가장자리인 eNB에 넣었습니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-2">📡 무선 1.2절</a>`]);

/* ---------------- 8.8 ---------------- */
o += h2('s8-8', '8.8', 'Switch Fabric ① — Crossbar, Broadcast, 그리고 Banyan');
o += book(38, '슬라이드 38–44', `<p><b>Switch fabric (슬라이드 38).</b> scheduling과 buffering은 빼고, data를 input에서 output으로 옮기는 부분입니다. 보통 link와 <b>switching element</b>로 이루어집니다.</p>
<table>
  <tr><th>fabric</th><th>방법</th><th>특징</th></tr>
  <tr><td><b>crossbar</b> (39)</td><td>가장 단순함. bus 2N개를 나란히 놓은 것으로 볼 수 있음. packet 하나를 옮길 동안 crosspoint를 열어 둠</td><td>packet 크기가 같고 도착 모양을 알면 schedule을 미리 계산. 아니면 그때그때 계산</td></tr>
  <tr><td><b>buffered crossbar</b> (40)</td><td>두 input의 packet이 같은 output을 원하면 하나를 input buffer에서 미루거나, <b>crosspoint에 buffer</b>를 둠</td><td></td></tr>
  <tr><td><b>broadcast</b> (41)</td><td>packet에 output port 번호를 tag로 붙여 모두에게 뿌림. output마다 tag를 맞춰 봄</td><td>output마다 주소 N개를 한꺼번에 맞춰야 함. 작은 switch나 큰 switch의 한 단으로만 쓸모 있음</td></tr>
</table>
<p><b>Switching element (슬라이드 42).</b> 단순한 부품 하나로 복잡한 fabric을 만들 수 있습니다. 부품은 input 둘, output 둘입니다. 규칙은 하나입니다. <b>bit가 0이면 위 output으로, 1이면 아래 output으로.</b> 두 packet이 같은 output을 원하면 buffer에 두거나 버립니다.</p>
<p><b>부품으로 만든 fabric의 성질 (슬라이드 43).</b> b × b 부품으로 N × N switch를 만들면 단이 ⌈log<sub>b</sub>N⌉개, 단마다 부품이 ⌈N/b⌉개입니다. fabric은 <b>self-routing</b>이고, 재귀적이고, 동기식일 수도 비동기식일 수도 있고, 규칙적이라 VLSI로 만들기 좋습니다.</p>
<p><b>Banyan (슬라이드 44).</b> 가장 단순한 self-routing 재귀 fabric입니다. 두 packet이 같은 output을 원하면 output blocking이 생깁니다.</p>
${note('슬라이드 43의 글자는 "⌈log<sub>b</sub>N⌉ elements with ⌈N/b⌉ elements per stage"로 뽑힙니다. 앞의 elements는 단(stage)의 수로 읽어야 계산이 맞습니다. 8 × 8을 2 × 2 부품으로 만들면 3단, 단마다 4개, 모두 12개입니다.')}`);
o += why({ t: 'packet이 스스로 길을 찾는다는 것', q: '수천 개의 부품으로 된 fabric에서 누가 packet마다 길을 정해 줄까? 왜 "self-routing"이 중요할까?',
 h: `<p>8.4절의 multistage crossbar에서는 call마다 빈 길을 <b>찾아야</b> 했습니다(depth-first search). circuit은 call setup 때 한 번만 찾으면 되지만, packet은 <b>하나하나마다</b> 길이 필요합니다. 한가운데의 controller가 packet마다 길을 계산하면 그것이 새 bottleneck입니다.</p>
<p>Banyan은 길을 찾지 않습니다. output 번호를 2진수로 쓴 것이 <b>곧 길</b>입니다. 첫 단의 부품은 첫 bit만, 둘째 단은 둘째 bit만 봅니다. 0이면 위, 1이면 아래. 부품은 packet 하나의 bit 하나만 보고 결정하므로 <b>이웃도, 전체도 알 필요가 없습니다</b>. 11.1절의 "router는 다음 한 걸음만 안다"가 하드웨어로 내려온 꼴입니다. 값은 길이 <b>딱 하나</b>라는 것입니다. 그 길 위의 부품을 다른 packet이 쓰고 있으면 돌아갈 길이 없습니다. 이것을 푸는 것이 다음 절입니다.</p>`,
 fig: (() => { const Y = i => 52 + i * 22, X = [150, 290, 430, 570], P = [0, 4, 4, 5];
  return fig(270, [T(20, 22, '목적지 101로 가는 packet', { w: 1 }), ...[0, 1, 2].flatMap(s => Array.from({ length: 8 }, (_, i) => ln(X[s], Y(i), X[s + 1], Y(i), '#d3d8de', 1.2) + ln(X[s], Y(i), X[s + 1], Y(i ^ (4 >> s)), '#d3d8de', 1.2))),
  ...[0, 1, 2, 3].flatMap(s => Array.from({ length: 8 }, (_, i) => `<circle cx="${X[s]}" cy="${Y(i)}" r="3.5" fill="${C.k}"/>`)), ...Array.from({ length: 8 }, (_, i) => T(108, Y(i) + 4, 'in ' + i, { s: 10.5, c: 'k' }) + T(584, Y(i) + 4, i.toString(2).padStart(3, '0'), { s: 11, c: i === 5 ? 'r' : 'k', w: i === 5 ? 1 : 0 })),
  ...[0, 1, 2].map(s => ln(X[s], Y(P[s]), X[s + 1], Y(P[s + 1]), C.r, 2.6) + M((X[s] + X[s + 1]) / 2, 240, (s + 1) + '단: bit ' + '101'[s] + ' → ' + ('101'[s] === '0' ? '위쪽 줄' : '아래쪽 줄'), { s: 11.5, c: 'r', w: 1 })),
  dot('r', X.concat(X[3]).join(';'), P.concat(P[3]).map(Y).join(';'), 7, '0;0.3;0.6;0.9;1', 6), T(640, 70, 'bit 하나가', { s: 11.5, c: 'k' }), T(640, 88, '단 하나의', { s: 11.5, c: 'k' }), T(640, 106, '갈림을 정합니다', { s: 11.5, c: 'k' }), M(360, 262, '단마다 "그대로 가는 선"과 "건너가는 선" 둘 중 하나를 고릅니다', { s: 11, c: 'k' })], '빨간 점이 단마다 bit 하나를 보고 줄을 고릅니다. 배선은 이 노트가 고른 한 가지(butterfly 꼴)이고 슬라이드의 그림과 모양이 다릅니다. 길이 하나뿐이라는 성질은 같습니다.', true); })(),
 think: ['슬라이드 44는 "(why does it work?)"라고 묻습니다. 어느 input에서 출발해도 같은 output에 닿는 까닭을 bit로 설명해 보세요.', 'broadcast fabric은 output마다 주소 N개를 한꺼번에 맞춰야 합니다. Banyan에서는 부품 하나가 몇 개를 맞춰 볼까요?'],
 basis: `부품의 규칙(0이면 위, 1이면 아래)은 ${sd(42)}에, self-routing과 단의 수는 ${sd(43)}에, Banyan과 output blocking은 ${sd(44)}에 있습니다. controller가 bottleneck이 된다는 것과 "길이 하나뿐"이라는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += ana('갈림길마다 한 글자만 보는 분류기', `<p>자동 분류기에는 갈림길이 여러 번 나옵니다. 상자에는 <b>"아래-위-아래"</b>처럼 갈림길 순서대로 방향이 적혀 있습니다. 첫 갈림길의 기계는 첫 글자만, 둘째는 둘째 글자만 봅니다. 기계는 상자가 어디서 왔는지, 최종 목적지가 어디인지 모릅니다. 중앙 통제실이 없어도 상자는 제자리에 닿습니다. 다만 두 상자가 같은 갈림길에서 같은 쪽을 원하면 하나는 밀려납니다.</p>
${fig(150, [B(40, 50, 120, 44, 'b', ['상자', '"아래 위 아래"'], { s: 11.5 }), ...[0, 1, 2].map(i => `<circle cx="${250 + i * 140}" cy="72" r="20" fill="#fff" stroke="${C.k}" stroke-width="2"/>` + M(250 + i * 140, 77, (i + 1) + '번', { s: 11, c: 'k', w: 1 }) + M(250 + i * 140, 120, ['아래', '위', '아래'][i], { s: 12, c: 'r', w: 1 })), ln(160, 72, 230, 72), ln(270, 72, 370, 72), ln(410, 72, 510, 72), A(550, 72, 640, 72, 'k'), B(644, 50, 80, 44, 'g', ['상차장'], { s: 11.5 }), dot('r', '100;250;390;530;684;684', '108;72;72;72;108;108', 7, '0;0.2;0.45;0.7;0.9;1', 6), M(380, 144, '갈림길마다 글자 하나만 읽습니다', { s: 11.5, c: 'k' })], '빨간 상자가 갈림길 세 곳을 차례로 지납니다.', true)}`);
o += video({ t: '지금의 router가 쓰는 fabric', k: [['4.2', "What's Inside a Router?", ['NfHR94JAO-s', 'zfzzz9KQOog'], 'interconnection network로 crossbar와 <b>Clos network</b>를 들고, 작은 switch(3 × 3 crossbar)를 여러 단으로 엮어 8 × 8 switch를 만드는 그림을 보입니다. 큰 장비의 예로 switching plane 8개를 나란히 쓰고 plane마다 3단 interconnection network인 router를 듭니다.']],
 h: `<p><b>같은 생각, 다른 이름.</b> Keshav는 "단순한 부품을 재귀적으로 엮는다"를 Banyan으로 설명하고, Kurose는 multistage switch와 Clos network라는 이름으로 설명합니다. "작은 것을 엮어 큰 것을 만든다"는 뼈대는 같습니다. Kurose 슬라이드는 이 구조들이 처음에는 <b>multiprocessor의 processor를 이으려고</b> 개발됐다고 적습니다.</p>
<p>Kurose에는 self-routing의 규칙(bit 하나로 위아래를 정함)이 나오지 않습니다. 이것은 Keshav에서 봐야 합니다. 거꾸로 Kurose의 <b>plane을 여러 벌 두는</b> 그림은 Keshav 슬라이드 29의 parallel switch fabric이 실제 장비에서 어떻게 됐는지를 보여 줍니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 4.2의 "Switching via interconnection network" 두 장을 읽고 적었습니다. 영상은 보지 못했습니다.' });
o += lte([`"저마다 자기 앞의 작은 정보만 보고 정한다"는 설계는 11장의 hop-by-hop forwarding과 같습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-1">🧭 11.1절</a>`, `LTE 노트에는 fabric의 구조가 나오지 않습니다. 기지국과 교환 장비의 안쪽은 규격의 범위 밖이기 때문입니다.`]);
export const PB = o;
