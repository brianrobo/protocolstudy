import { C, T, M, B, A, an, dot, fig, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const rc = (x, y, w, h, col, op = 0.25, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[col]}" fill-opacity="${op}" stroke="${C[col]}"${extra}/>`;
const K11 = ['1.1', 'What is the Internet?', ['74sEFYBBRAY']], K15 = ['1.5', 'Protocol layers and Their Service Models', ['IZ_PnVXtMeY']], K34 = ['3.4', 'Principles of Reliable Data Transfer', ['nyUHUtmxWg0', 'vxgH6r-II2Q']], K61 = ['6.1', 'Introduction to the Link Layer', ['lMGWJZLTulY']];
const L10 = [10, 'Layering and Link Layer', 'r0o9DJmvYNg'];

/* ---------------- 5.1 ---------------- */
o += h2('s5-1', '5.1', 'Peer entity와 Protocol — 같은 높이끼리의 약속');
o += book(2, '슬라이드 2–3', `<p><b>Peer entities (슬라이드 2).</b> customer A와 customer B는 <b>peer</b>입니다. postal worker A와 postal worker B도 peer입니다.</p>
<p><b>Protocols (슬라이드 3).</b> protocol은 <b>통신하는 peer 사이의 communication을 다스리는 rule과 format의 모음</b>입니다.</p>
<ul>
  <li>valid message의 집합</li>
  <li>message마다의 meaning</li>
</ul>
<p>peer 사이의 <b>cooperation</b>이 필요한 function에는 어느 것에나 protocol이 필요합니다.</p>
${note('슬라이드 2의 그림을 내려받아 봤습니다. 가운데 세로선으로 Country 1과 Country 2가 나뉘고, 위에 Customer A와 Customer B, 아래에 Worker A와 Worker B가 있으며, 아래쪽을 Postal Network가 감쌉니다. 작은 글자는 일부만 읽었습니다.')}`);
o += why({ t: '"peer"라는 낱말', q: '편지는 customer A의 손에서 postal worker A에게 갑니다. A가 실제로 말을 건네는 상대는 제 나라의 우체국 직원입니다. 그런데 슬라이드는 customer A의 짝을 worker A가 아니라 멀리 있는 customer B라고 합니다. 왜 그렇게 짝지을까?',
 h: `<p><b>누구와 "같은 말"을 하는가로 짝짓기 때문입니다.</b> customer A가 쓴 편지의 글을 읽고 뜻을 아는 것은 customer B입니다. worker A는 편지를 열지 않습니다. 겉봉의 주소만 봅니다. 그리고 worker A가 붙인 분류 표시를 읽는 것은 customer B가 아니라 worker B입니다. 말이 통하는 상대가 가로로 놓입니다. 그것이 peer입니다.</p>
<p>그래서 관계가 두 가지입니다. <b>가로</b>(peer 사이)에는 protocol이 있습니다. 서로 멀리 있어 직접 만나지 못하니, 무엇을 어떤 꼴로 보내고 그것이 무슨 뜻인지를 미리 정해 두어야 합니다. <b>세로</b>(customer와 worker 사이)에는 맡기고 받는 일이 있습니다. 같은 곳에 있으니 손에서 손으로 건넵니다. 5.3절에서 이것이 service가 되고, 5.4절에서 그 건네는 자리에 이름(SAP)이 붙습니다.</p>
<p>"cooperation이 필요한 function에는 protocol이 필요하다"는 줄은 거꾸로 읽어도 됩니다. 혼자 할 수 있는 일에는 protocol이 필요 없습니다. worker A가 편지를 어느 선반에 두는지는 A 혼자의 일이고 B는 몰라도 됩니다. protocol은 <b>둘이 맞춰야만 되는 것</b>에만 있습니다. 그래서 protocol은 실제로 하는 일의 작은 부분만 정하고, 나머지는 저마다 알아서 합니다. 16장의 구현이 자유로운 까닭입니다(이 문단은 이 노트의 풀이).</p>`,
 fig: fig(270, [T(20, 22, '가로는 protocol, 세로는 맡기기', { w: 1 }), ln(380, 40, 380, 68, C.z, 1.5, ' stroke-dasharray="6 4"'), ln(380, 98, 380, 158, C.z, 1.5, ' stroke-dasharray="6 4"'), ln(380, 188, 380, 220, C.z, 1.5, ' stroke-dasharray="6 4"'), M(200, 52, 'Country 1', { s: 11.5, c: 'k' }), M(560, 52, 'Country 2', { s: 11.5, c: 'k' }),
  B(120, 70, 160, 40, 'b', ['Customer A'], { s: 12 }), B(480, 70, 160, 40, 'b', ['Customer B'], { s: 12 }), B(120, 160, 160, 40, 'o', ['Worker A'], { s: 12 }), B(480, 160, 160, 40, 'o', ['Worker B'], { s: 12 }),
  `<g>${an('opacity', '0.2;1;1;0.2;0.2', 6, '0;0.15;0.45;0.6;1')}${ln(284, 90, 476, 90, C.b, 2, ' stroke-dasharray="6 4"')}${M(380, 82, 'peer: 편지의 글', { s: 11, c: 'b', w: 1 })}</g>`, `<g>${an('opacity', '0.2;0.2;1;1;0.2', 6, '0;0.4;0.55;0.9;1')}${ln(284, 180, 476, 180, C.o, 2, ' stroke-dasharray="6 4"')}${M(380, 172, 'peer: 분류 표시', { s: 11, c: 'o', w: 1 })}</g>`,
  A(200, 112, 200, 158, 'k'), A(560, 158, 560, 112, 'k'), T(210, 140, '맡김', { s: 11, c: 'k' }), T(570, 140, '받음', { s: 11, c: 'k' }),
  M(380, 252, '네 상자와 두 나라는 슬라이드 2의 그림을 본뜬 것이고, 점선의 말은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위의 점선(customer끼리)과 아래의 점선(worker끼리)이 번갈아 켜집니다.', true),
 think: ['전화 통화에서 peer는 누구와 누구입니까? 말하는 두 사람, 두 전화기, 두 교환기를 각각 짝지어 보세요. 짝마다 "같은 말"은 무엇입니까?', 'customer A가 편지를 영어로 쓰다가 한국어로 바꾸면 worker A와 worker B는 무엇을 바꿔야 합니까?'],
 basis: `두 쌍의 peer는 ${sd(2)}에, protocol의 뜻과 cooperation은 ${sd(3)}에 있습니다. 말이 통하는 상대로 짝짓는다는 것, 가로와 세로의 견줌, 혼자 하는 일에는 protocol이 없다는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('도시락 가게와 배달 기사', `<p>도시락을 주문합니다. 손님이 고른 <b>메뉴 이름</b>을 알아듣는 것은 주방입니다. 그 사이의 배달 기사는 메뉴를 모릅니다. 봉투의 <b>주소</b>만 봅니다. 손님과 주방이 한 짝이고(메뉴판이라는 약속), 주문을 받아 넘기는 앱과 가게의 단말기가 한 짝입니다(주문서의 양식이라는 약속). 손님은 앱에 맡기고, 주방은 단말기에서 받습니다.</p>
${fig(130, [B(120, 20, 140, 34, 'b', ['손님'], { s: 12 }), B(500, 20, 140, 34, 'b', ['주방'], { s: 12 }), B(120, 76, 140, 34, 'o', ['주문 앱'], { s: 12 }), B(500, 76, 140, 34, 'o', ['가게 단말기'], { s: 12 }), `<g>${an('opacity', '0.2;1;0.2', 4, '0;0.5;1')}${ln(264, 37, 496, 37, C.b, 2, ' stroke-dasharray="6 4"')}</g>`, M(380, 30, '메뉴판', { s: 11, c: 'b', w: 1 }), ln(264, 93, 496, 93, C.o, 2, ' stroke-dasharray="6 4"'), M(380, 86, '주문서 양식', { s: 11, c: 'o', w: 1 }), M(380, 124, '같은 높이끼리 같은 말을 씁니다', { s: 12, c: 'n', w: 1 })], '위쪽 점선이 깜박입니다.', true)}`);
o += video({ t: 'protocol을 무엇으로 정의하나', k: [[...K11, '"What\'s a protocol?"에서 사람의 protocol부터 듭니다("몇 시예요?", "질문 있습니다", 소개). 그리고 정의합니다. protocol은 network entity 사이에 주고받는 message의 <b>format</b>과 <b>order</b>, 그리고 message를 보내거나 받았을 때 하는 <b>action</b>을 정한다. 다음 장은 사람의 인사와 TCP connection 요청을 나란히 그립니다.']],
 m: [[...L10, '7.2절', 22, 'procedure call에서 시작합니다. 부르는 program과 불리는 procedure 사이에는 argument의 순서와 뜻을 어떻게 읽을지에 대한 합의가 있고, 그것은 두 program 사이의 <b>contract</b>와 같습니다. programming language에서는 그런 contract를 "specification"이라 부르고 <b>network에서는 protocol</b>이라 부른다고 적습니다. 더 넓게는 두 쪽이 서로에 대해 기댈 수 있는 모든 것이 protocol에 든다고 덧붙입니다.']],
 h: `<p><b>세 자료의 정의가 조금씩 다릅니다.</b> Keshav는 "rule과 format의 모음"이라 하고 두 가지(valid message의 집합, message의 meaning)를 듭니다. Kurose는 <b>order</b>를 정의 안에 넣습니다. 무엇을 보내는가뿐 아니라 어떤 차례로 보내는가입니다. Keshav는 이것을 두 장 뒤(슬라이드 5)의 "받았을 때의 action"으로 풉니다(5.2절).</p>
<p>MIT 교재는 낱말을 바꿉니다. protocol은 <b>contract</b>입니다. 이 낱말이 주는 것은 "기댈 수 있다"는 뜻입니다. 상대가 약속대로 할 것이라고 믿고 내 쪽을 짤 수 있습니다. 그리고 교재는 protocol을 program의 specification과 같은 것으로 놓습니다. network가 특별한 것이 아니라, 떨어져 있는 두 module이 맞물리는 방식의 한 가지라는 눈입니다. 6.033이 system 강의라는 것이 여기에서 드러납니다.</p>
<p>"peer"라는 낱말은 Keshav의 슬라이드에만 있습니다. Kurose는 "network entities"라고만 하고, 교재는 뒤에서 "correspondent"(상대)라고 부릅니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.1의 "What's a protocol?" 두 장과 MIT 교재 7.2절의 앞부분(${skp(22)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`protocol을 실제로 짜는 일. <a class="xlink to-neteng" href="ch16-protocol-implementation.html#s16-1">🧭 16.1절 Protocol Implementation</a>`, `LTE에서 peer는 UE의 한 층과 망 쪽의 같은 층입니다. 무선 구간에서는 UE와 eNB의 PDCP, RLC, MAC, PHY가 저마다 짝입니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

/* ---------------- 5.2 ---------------- */
o += h2('s5-2', '5.2', '예: 망가지는 Network로 File 보내기 — Protocol이 말해 주는 세 가지');
o += book(4, '슬라이드 4–5', `<p><b>Example (슬라이드 4).</b> packet을 <b>corrupt</b>하지만 잃거나 순서를 바꾸지는 않는 network로 file을 주고받습니다. 단순한 protocol 하나를 짜 봅니다.</p>
<ol>
  <li>file을 packet 여러 개로 보낸다.</li>
  <li>checksum을 보낸다.</li>
  <li>receiver가 OK 또는 not-OK message를 보낸다.</li>
  <li>sender는 OK message를 기다린다.</li>
  <li>답이 없으면 file 전체를 다시 보낸다.</li>
</ol>
<p>문제가 셋입니다. bit 하나의 corruption에 <b>file 전체</b>를 다시 보내야 합니다. link가 죽으면? not-OK message 자체가 corrupt되면?</p>
<p><b>What does a protocol tell us? (슬라이드 5).</b></p>
<table>
  <tr><th>무엇</th><th>물음</th><th>슬라이드의 예</th></tr>
  <tr><td><b>syntax</b></td><td>어떤 field가 있나? 어떤 format인가?</td><td></td></tr>
  <tr><td><b>semantics</b></td><td>message가 무엇을 뜻하나?</td><td>not-OK는 receiver가 corrupt된 file을 받았다는 뜻</td></tr>
  <tr><td><b>actions</b></td><td>message를 받으면 무엇을 하나?</td><td>not-OK를 받으면 file 전체를 다시 보낸다</td></tr>
</table>`);
o += why({ t: '다섯 줄짜리 protocol의 구멍', q: '다섯 줄은 그럴듯해 보입니다. checksum으로 확인하고, 틀렸으면 다시 보냅니다. 슬라이드가 든 세 문제는 각각 무엇이 빠져서 생길까?',
 h: `<p><b>세 문제가 protocol 설계의 세 물음입니다.</b></p>
<ul>
  <li><b>bit 하나에 file 전체.</b> checksum이 file 전체에 하나뿐이라 어디가 틀렸는지 모릅니다. 틀린 곳을 모르니 다 보낼 수밖에 없습니다. packet마다 checksum을 붙이고 packet마다 답을 받으면 틀린 packet만 다시 보냅니다. <b>확인의 단위</b>를 얼마로 할 것인가의 물음이고, 12.10절의 selective retransmission까지 이어집니다.</li>
  <li><b>link가 죽으면.</b> sender는 "답이 없으면 다시 보낸다"고만 정했습니다. 얼마나 기다리는지, 몇 번까지 하는지가 없습니다. link가 죽어 있으면 끝없이 다시 보냅니다. <b>언제 그만둘 것인가</b>의 물음이고, timeout의 값을 고르는 12.8절의 일입니다.</li>
  <li><b>not-OK가 corrupt되면.</b> 가정은 "network가 packet을 corrupt한다"였습니다. 답도 packet입니다. 깨진 답을 받은 sender는 OK인지 not-OK인지 모릅니다. 다시 보내면 receiver는 같은 file을 두 번 받을 수 있고, 그것이 새것인지 되풀이인지 가릴 길이 없습니다. <b>control message도 같은 위험 아래에 있다</b>는 물음이고, 12.3절의 sequence number가 답입니다.</li>
</ul>
<p>슬라이드 5의 세 낱말은 이 구멍들이 어디에 있는지를 가리킵니다. syntax(checksum이 어디에 몇 개 있나)가 첫째 문제를, actions(답이 없을 때 무엇을 하나)가 둘째를, semantics(깨진 답은 무슨 뜻인가)가 셋째를 낳았습니다. protocol을 정한다는 것은 이 셋을 <b>빠짐없이</b> 정하는 것입니다. 잘 될 때의 흐름은 다섯 줄이면 되고, 나머지는 모두 잘못될 때의 이야기입니다(세 문제를 세 낱말에 짝지은 것은 이 노트의 풀이).</p>`,
 fig: fig(280, [T(20, 22, '답이 깨지면 sender는 모른다', { w: 1 }), B(60, 50, 110, 40, 'b', ['sender'], { s: 12 }), B(590, 50, 110, 40, 'g', ['receiver'], { s: 12 }), ln(115, 90, 115, 230, C.b, 1.5), ln(645, 90, 645, 230, C.g, 1.5),
  A(115, 110, 645, 130, 'b'), M(380, 110, 'file (packet 여러 개) + checksum', { s: 11.5, c: 'b', w: 1 }),
  `<g>${an('opacity', '0;0;1;1', 8, '0;0.25;0.35;1')}${A(645, 160, 115, 180, 'r', '6 4')}${M(380, 160, 'not-OK … 가 가는 길에 깨짐', { s: 11.5, c: 'r', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1', 8, '0;0.5;0.6;1')}${M(60, 200, '?', { s: 22, c: 'r', w: 1 })}${T(130, 204, 'OK였나, not-OK였나', { s: 11.5, c: 'r', w: 1 })}</g>`,
  `<g>${an('opacity', '0;0;1;1', 8, '0;0.7;0.8;1')}${T(130, 226, '다시 보내면: receiver는 새 file인지 되풀이인지 모름', { s: 11.5, c: 'n', w: 1 })}</g>`,
  M(380, 264, '다섯 줄과 세 문제는 슬라이드 4의 것이고, 그림은 셋째 문제를 이 노트가 그린 것입니다', { s: 11, c: 'k' })], 'file이 가고, 깨진 답이 돌아오고, sender에 물음표가 뜹니다.', true),
 think: ['not-OK가 깨져서 온 것을 sender가 "not-OK로 치자"고 정하면 어떤 일이 생깁니까? "OK로 치자"고 정하면 어떻습니까?', '이 network는 packet을 잃지 않는다고 했습니다. 잃을 수도 있다면 다섯 줄 가운데 어느 줄이 더 무너집니까?'],
 basis: `다섯 줄과 세 문제는 ${sd(4)}에, syntax, semantics, actions는 ${sd(5)}에 있습니다. 세 문제의 풀이, 12장과의 이음, 세 낱말과의 짝은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'protocol의 단순함을 내주고 다시 보내는 양을 줄인다', lack: '<b>link의 bandwidth와 시간</b>. bit 하나에 file 전체를 다시 보내면 큰 file일수록 끝나지 않습니다', spare: 'header의 bit와 양 끝의 일손(packet마다 확인하고 기억하는 일)', tech: '확인의 단위를 file에서 packet으로 줄입니다. packet마다 checksum과 번호를 붙이고 packet마다 답합니다.', ne: 5, paid: '<b>단순함</b>. packet마다 header가 붙고, 양 끝이 어느 packet이 닿았는지를 기억해야 하며, 답이 깨지는 경우까지 정해야 합니다',
 g: [['lack', '오류 하나에 다시 보내는 양', 95, 10], ['spare', 'packet마다 붙는 header', 2, 25], ['paid', 'protocol이 정해야 할 경우의 수', 10, 60]], note: 'file 단위의 확인 → packet 단위의 확인. 길이는 예시입니다.',
 h: '6.5절의 batching을 거꾸로 돌린 것입니다. 크게 묶으면 묶음마다의 일(확인)이 줄지만 하나가 틀리면 묶음 전체를 잃습니다. 4.7절의 cell 크기와 같은 저울입니다.',
 basis: `bit 하나에 file 전체를 다시 보낸다는 문제는 ${sd(4)}에 있습니다. packet 단위로 줄이는 풀이와 그 값은 <b>이 노트의 풀이</b>이고 12장에서 다룬 내용입니다.` });
o += ana('도시락 백 개 주문', `<p>행사에 쓸 도시락 <b>백 개</b>를 주문합니다. 가게는 한 번에 실어 보내고, 손님은 다 세어 보고 "맞아요" 또는 "틀려요"라고 답하기로 했습니다. 한 개가 잘못 오면 "틀려요"입니다. 어느 것이 틀렸는지 말할 길이 없으니 가게는 <b>백 개를 다시</b> 보냅니다. "틀려요"라는 문자가 깨져서 "□□요"로 가면 가게는 맞다는 것인지 틀리다는 것인지 모릅니다. 상자마다 번호를 붙이고 "37번이 틀려요"라고 답하게 하면 한 개만 다시 보내면 됩니다. 대신 번호표와 장부가 생깁니다.</p>
${fig(120, [...[...Array(12).keys()].map(i => `<rect x="${150 + i * 26}" y="26" width="20" height="20" rx="3" fill="${C[i === 7 ? 'r' : 'g']}" fill-opacity="0.5" stroke="${C[i === 7 ? 'r' : 'g']}">${i === 7 ? '' : an('fill-opacity', '0.5;0.5;0.1;0.1;0.5', 6, '0;0.4;0.5;0.9;1')}</rect>`), T(480, 40, '하나가 틀리면', { s: 11.5, c: 'r', w: 1 }), M(380, 76, '번호가 없으면 전부 다시, 번호가 있으면 그것만 다시', { s: 12, c: 'n', w: 1 }), M(380, 104, '(초록 상자가 흐려지는 것은 "다시 보내야 하는 것"입니다)', { s: 11, c: 'k' })], '틀린 하나(붉은 상자) 때문에 나머지가 모두 흐려집니다.', true)}`);
o += video({ t: '같은 예를 한 걸음씩', k: [[...K34, '<b>rdt2.0</b>이 슬라이드 4와 같은 가정에서 시작합니다. channel이 packet의 bit를 뒤집을 수 있고(잃지는 않음), checksum으로 알아챕니다. 고치는 방법을 사람의 대화에서 가져옵니다. receiver가 잘 받았다고 알리는 <b>ACK</b>, 틀렸다고 알리는 <b>NAK</b>, sender는 NAK을 받으면 다시 보냅니다(stop and wait). 그리고 한 장의 제목이 "<b>rdt2.0 has a fatal flaw!</b>"입니다. ACK/NAK이 corrupt되면? sender는 receiver에서 무슨 일이 있었는지 모릅니다. 그냥 다시 보내면 duplicate가 될 수 있으니, packet에 <b>sequence number</b>를 붙이고 receiver가 duplicate를 버립니다(rdt2.1).']],
 m: [[...L10, '7.2.5절', 31, 'file transfer를 조심스럽게 하는 길을 적습니다. 보내는 곳의 file system에 저장된 내용으로 checksum을 셈하고, 받는 곳이 file을 쓴 뒤 다시 읽어 checksum을 새로 셈해 견줍니다. 그리고 link layer가 frame마다 checksum을 두면 오류를 <b>frame 하나만 다시 보내</b> 고칠 수 있을 때에 찾아내고, 그것이 없으면 끝에서 checksum을 확인할 때까지 오류를 모르다가 <b>file transfer 전체를 다시</b> 해야 할 수 있다고 적습니다.']],
 h: `<p><b>슬라이드 4의 셋째 문제가 Kurose에서는 "fatal flaw"라는 제목의 장입니다.</b> Keshav는 "not-OK가 깨지면?"이라고 묻기만 하고 12장으로 미룹니다. Kurose는 그 자리에서 답까지 갑니다. 다시 보내고, 번호로 되풀이를 가립니다. Keshav의 OK와 not-OK가 Kurose의 ACK과 NAK입니다.</p>
<p>단위가 다릅니다. Keshav의 예는 <b>file 전체</b>에 답 하나이고, Kurose의 rdt2.0은 처음부터 <b>packet 하나</b>에 답 하나입니다. 그래서 Keshav의 첫째 문제(bit 하나에 file 전체)는 Kurose의 protocol에는 없습니다. Keshav는 일부러 서툰 protocol을 짜서 세 가지 구멍을 한꺼번에 보인 것입니다.</p>
<p>그 첫째 문제는 MIT 교재에 있습니다. "frame 하나만 다시"와 "file 전체를 다시"의 견줌이 그것입니다. 교재는 이것을 <b>어느 층에 둘 것인가</b>의 물음으로 씁니다. 끝의 확인은 어차피 있어야 하고, 아래 층의 확인은 다시 보내는 양을 줄이는 performance의 문제라는 것입니다. 이 장의 5.12절에서 다시 만납니다.</p>`,
 basis: `Kurose 강의 슬라이드 3.4의 rdt2.0 장들과 "rdt2.0 has a fatal flaw!" 장, MIT 교재 7.2.5절(${skp(31)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`이 예의 구멍을 메우는 장. <a class="xlink to-neteng" href="ch12-error-control.html#s12-1">🧭 12.1절 CRC와 Checksum</a> · <a class="xlink to-neteng" href="ch12-error-control.html#s12-3">🧭 12.3절 Sequence Number</a> · <a class="xlink to-neteng" href="ch12-error-control.html#s12-8">🧭 12.8절 Timeout 값 고르기</a> · <a class="xlink to-neteng" href="ch12-error-control.html#s12-10">🧭 12.10절 Selective Retransmission</a>`, `LTE의 RLC AM은 조각마다 번호를 붙이고 빠진 것만 다시 청합니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4">📡 무선 5.4절 ARQ Operation</a>`]);

/* ---------------- 5.3 ---------------- */
o += h2('s5-3', '5.3', 'Service로 보기, 그리고 Layering');
o += book(6, '슬라이드 6–7', `<p><b>Another way to view a protocol (슬라이드 6).</b> protocol을 <b>service를 주는 것</b>으로 볼 수 있습니다. 앞의 예 protocol은 reliable file transfer service를 줍니다. <b>peer entity들은 protocol을 써서 higher-level peer entity에게 service를 줍니다</b>. 예를 들어 postal worker들은 protocol을 써서 customer들에게 unreliable letter transfer service라는 <b>abstraction</b>을 내놓습니다.</p>
<p><b>Protocol layering (슬라이드 7).</b></p>
<ul>
  <li>많은 service를 주는 network에는 많은 protocol이 필요합니다.</li>
  <li>어떤 service들은 서로 independent합니다. 그러나 어떤 것들은 서로에게 <b>depend</b>합니다.</li>
  <li>protocol A가 제 실행의 <b>한 step</b>으로 protocol B를 쓸 수 있습니다. 예를 들어 packet transfer는 reliable file transfer protocol의 실행 가운데 한 step입니다.</li>
  <li>이런 꼴의 dependency를 <b>layering</b>이라 부릅니다. reliable file transfer가 packet transfer protocol <b>위에</b> layer됩니다. <b>subroutine과 같습니다</b>.</li>
</ul>`);
o += why({ t: 'protocol의 두 얼굴', q: '5.1절에서 protocol은 peer 사이의 rule이었습니다. 슬라이드 6은 같은 것을 service라고 부릅니다. rule과 service는 다른 말인데, 어떻게 같은 것의 두 이름일까?',
 h: `<p><b>누가 보느냐가 다릅니다.</b> postal worker의 눈에 protocol은 rule입니다. 분류 표시를 어떻게 붙이고, 어느 차에 싣고, 받으면 무엇을 하는가. customer의 눈에는 그 모든 것이 보이지 않습니다. 보이는 것은 "우체통에 넣으면 저쪽에 닿는다(가끔 안 닿는다)"뿐입니다. 그것이 service입니다. 같은 것을 <b>옆에서 보면 protocol</b>이고 <b>위에서 보면 service</b>입니다.</p>
<p>슬라이드의 낱말 "abstraction"이 핵심입니다. customer는 unreliable letter transfer라는 한 줄만 알면 됩니다. 기차로 가는지 비행기로 가는지 모릅니다. 그리고 customer들은 그 service를 써서 <b>제 protocol</b>을 짭니다. "편지를 보내고 답장이 없으면 다시 쓴다"는 5.2절의 예가 그것입니다. 그 protocol은 다시 누군가에게 service(reliable transfer)가 됩니다.</p>
<p>이렇게 쌓이는 것이 layering입니다. 슬라이드의 비유는 <b>subroutine</b>입니다. program이 sort()를 부를 때 그 안의 algorithm을 몰라도 되듯, reliable file transfer는 "packet 하나를 보내라"를 부를 뿐 그것이 어떻게 가는지 모릅니다. 다른 점이 하나 있습니다. subroutine은 한 computer 안에서 끝나지만, protocol은 부른 쪽과 답하는 쪽이 <b>서로 다른 computer</b>에 있습니다. 그래서 아래로 부르는 interface 말고도 <b>옆과의 약속</b>이 하나 더 있습니다(이 견줌은 이 노트의 풀이이고, 🎬에서 MIT 교재가 같은 것을 "세 번째 interface"라고 부릅니다).</p>
<p>"어떤 service는 independent하다"는 줄도 놓치지 말아야 합니다. 모든 것이 한 줄로 쌓이지는 않습니다. 이름을 주소로 바꾸는 일과 file을 나르는 일은 서로의 step이 아닙니다. 층은 <b>depend하는 것들 사이에만</b> 생깁니다.</p>`,
 fig: fig(270, [T(20, 22, '아래의 protocol이 위에게는 service', { w: 1 }), B(100, 50, 180, 40, 'b', ['file transfer (A)'], { s: 12 }), B(480, 50, 180, 40, 'b', ['file transfer (B)'], { s: 12 }), ln(284, 70, 476, 70, C.b, 2, ' stroke-dasharray="6 4"'), M(380, 62, 'reliable file transfer protocol', { s: 11, c: 'b', w: 1 }),
  B(100, 150, 180, 40, 'o', ['packet transfer (A)'], { s: 12 }), B(480, 150, 180, 40, 'o', ['packet transfer (B)'], { s: 12 }), ln(284, 170, 476, 170, C.o, 2, ' stroke-dasharray="6 4"'), M(380, 162, 'packet transfer protocol', { s: 11, c: 'o', w: 1 }),
  `<g>${an('opacity', '0.2;1;1;0.2', 5, '0;0.2;0.7;1')}${A(190, 92, 190, 148, 'g')}${A(570, 148, 570, 92, 'g')}${T(200, 124, '"이 packet을 보내 줘" (한 step)', { s: 11, c: 'g', w: 1 })}</g>`,
  `<rect x="80" y="138" width="600" height="64" rx="8" fill="none" stroke="${C.k}" stroke-dasharray="5 4"/>`, T(90, 222, '위에서 보면 이 상자 전체가 "packet을 나르는 service" 하나', { s: 11.5, c: 'n', w: 1 }),
  M(380, 254, 'reliable file transfer가 packet transfer 위에 layer된다는 것은 슬라이드 7의 것입니다', { s: 11, c: 'k' })], '위에서 아래로 맡기는 화살표가 켜집니다.', true),
 think: ['unreliable letter transfer 위에 "등기 우편"이라는 service를 만들려면 customer 쪽 peer들이 어떤 protocol을 짜야 합니까?', 'subroutine은 부른 쪽이 답을 받을 때까지 기다립니다. protocol의 아래 층에 맡긴 packet은 어떻습니까? 무엇이 달라집니까?'],
 basis: `service로 보는 눈과 abstraction은 ${sd(6)}에, dependency와 layering, subroutine의 비유는 ${sd(7)}에 있습니다. 옆에서 보기와 위에서 보기의 견줌, subroutine과 다른 점은 <b>이 노트의 풀이</b>입니다.` });
o += ana('배달은 가게가 몰라도 되는 일', `<p>도시락 가게는 "문 앞까지 가져다준다"는 약속으로 장사합니다. 그 일의 <b>한 걸음</b>이 배달입니다. 가게는 배달 대행에 "이 봉투를 이 주소로"라고만 말합니다. 기사가 오토바이로 가는지 걸어서 가는지, 어느 길로 가는지는 묻지 않습니다. 배달 대행에게는 가게가 손님이고, 가게에게는 배달이 부르면 되는 일 하나입니다. 배달 대행도 길 안내 앱에 "가장 빠른 길"을 맡깁니다.</p>
${fig(120, [...[['가게: 문 앞까지', 'b'], ['배달 대행: 이 주소로', 'o'], ['길 안내: 빠른 길', 'g']].map(([t, c], i) => `<g>${an('opacity', '0.3;0.3;1;1', 6, `0;${0.1 + i * 0.25};${0.2 + i * 0.25};1`)}${B(130 + i * 60, 14 + i * 30, 380 - i * 120, 26, c, [t], { s: 11.5 })}</g>`), T(530, 34, '위는 아래를', { s: 11.5, c: 'n', w: 1 }), T(530, 54, '부르기만 합니다', { s: 11.5, c: 'n', w: 1 })], '위에서 아래로 차례로 켜집니다.', true)}`);
o += video({ t: '비행기 여행과 RPC', k: [[...K15, '<b>air travel</b>로 풉니다. 표를 사고, 짐을 부치고, gate에서 타고, 활주로에서 뜨고, 길을 잡아 날아가고, 내려서 그 반대로 합니다. 이것을 가로로 묶으면 ticketing, baggage, gate, runway, routing이라는 service가 됩니다. 그리고 적습니다. 층마다 service를 구현하는데, <b>제 층 안의 action으로</b>, 그리고 <b>아래 층이 주는 service에 기대어</b> 합니다.']],
 m: [[...L10, '7.2.1절', 24, 'remote procedure call에서 층을 끌어냅니다. main program과 불리는 procedure 사이의 약속이 application protocol, 두 RPC stub 사이의 약속이 presentation protocol, 그 밑에서 message를 나르는 것이 transport protocol입니다. 그리고 network의 layering에서 중요한 성질을 적습니다. 보통의 layered 구조에서 module은 interface가 둘(위로 하나, 아래로 하나)이지만, network에서는 <b>셋</b>입니다. 셋째는 건너편의 correspondent와 맺는 <b>protocol</b>입니다. 층은 위에 interface를 내놓으면서 아래의 interface와 이 protocol을 둘 다 감춥니다.']],
 h: `<p><b>Kurose의 한 줄이 슬라이드 6과 7을 합친 것입니다.</b> "제 층 안의 action으로"가 protocol이고 "아래 층의 service에 기대어"가 layering입니다. 비행기의 예는 Keshav의 우편과 같은 구실을 합니다. 떠나는 쪽과 닿는 쪽에 같은 이름의 일이 거울처럼 놓여 있고(ticket 사기와 ticket 불만, 짐 부치기와 짐 찾기), 그것이 peer입니다.</p>
<p>MIT 교재의 "세 번째 interface"는 Keshav의 subroutine 비유가 놓친 곳을 짚습니다. subroutine에는 interface가 둘뿐입니다. protocol layer에는 옆으로 하나가 더 있고, 그것이 5.1절의 peer 사이의 약속입니다. 교재는 한 걸음 더 나가, 층이 위에게 <b>둘을 한꺼번에 감춘다</b>고 적습니다. 위 층은 아래 층의 interface도, 아래 층끼리의 protocol도 모릅니다.</p>
<p>교재가 예로 고른 것이 눈에 띕니다. Keshav와 Kurose는 사람의 일(우편, 여행)로 풀고, 교재는 program의 일(procedure call)로 풉니다. 층이 network만의 것이 아니라 program을 짜는 방식의 연장이라는 뜻입니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.5의 air travel 두 장과 MIT 교재 7.2.1절(${skp(23)}–${skp(24)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`abstraction과 그 사이의 표. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절 Binding, Indirection, Virtualization</a>`, `세 network의 층을 한 그림으로. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-1">🧭 15.1절 세 network의 Protocol Stack</a>`, `LTE의 PDCP는 RLC가 주는 service 위에, RLC는 MAC이 주는 service 위에 섭니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-1">📡 무선 4.1절 PDCP 기능과 구조</a>`]);

/* ---------------- 5.4 ---------------- */
o += h2('s5-4', '5.4', 'SAP, PDU, SDU — 층 사이를 오가는 것의 이름');
o += book(8, '슬라이드 8', `<p><b>Some terminology (슬라이드 8).</b></p>
<table>
  <tr><th>낱말</th><th>슬라이드의 뜻</th></tr>
  <tr><td><b>Service access point (SAP)</b></td><td>upper layer와 lower layer 사이의 interface</td></tr>
  <tr><td><b>Protocol data unit (PDU)</b></td><td>peer entity 사이에 주고받는 packet</td></tr>
  <tr><td><b>Service data unit (SDU)</b></td><td>upper layer가 한 layer에 건네준 packet</td></tr>
</table>
<p><b>PDU = SDU + optional header or trailer.</b></p>
<p>예: letter transfer service. customer 사이의 protocol data unit = <b>letter</b>. postal service의 service data unit = <b>letter</b>. (postal service의) protocol data unit = <b>mailbag</b>(letter의 aggregation). <b>(what is the SDU header?)</b></p>`);
o += why({ t: '같은 것에 이름이 둘', q: '편지 한 통이 customer에게는 PDU이고 우체국에게는 SDU입니다. 같은 물건에 왜 이름을 둘씩 붙일까? 그리고 슬라이드의 물음 "SDU header는 무엇인가?"의 답은?',
 h: `<p><b>이름이 물건이 아니라 "누구의 눈으로 보는가"에 붙기 때문입니다.</b> PDU는 <b>옆</b>을 보는 이름입니다. 내가 내 peer에게 보내는 것, 내가 그 format을 정하고 내 peer가 읽는 것. SDU는 <b>위</b>를 보는 이름입니다. 위 층이 "이것을 날라 줘"라며 건넨 것, 나는 그 안을 읽지 않는 것. 5.1절의 가로와 세로가 낱말이 된 것입니다.</p>
<p>그래서 층을 하나 내려갈 때마다 이름이 바뀝니다. customer의 PDU(편지)가 우체국 창구를 넘는 순간 우체국의 SDU가 됩니다. 우체국은 거기에 제 것을 붙여 제 PDU(mailbag)를 만듭니다. 식이 이것입니다. <b>PDU = SDU + header(또는 trailer)</b>. header는 그 층의 peer만 읽습니다. 받는 쪽 우체국은 header를 떼고 SDU를 위로 올립니다. 올라간 SDU는 다시 customer의 PDU입니다.</p>
<p><b>슬라이드의 물음의 답</b>: 우체국이 편지들에 덧붙이는 것, 곧 <b>mailbag에 달린 꼬리표</b>입니다. 어느 우체국에서 어느 우체국으로 가는 자루인지를 적은 것. 편지 겉봉의 주소가 아닙니다. 겉봉은 customer가 쓴 것이라 우체국에게는 SDU의 한 부분입니다(슬라이드에는 물음만 있고 이 답은 <b>이 노트의 풀이</b>입니다).</p>
<p>이 예에는 덤이 하나 있습니다. mailbag은 "letter의 aggregation"입니다. SDU 하나에 PDU 하나가 아닙니다. 아래 층은 받은 것을 <b>묶을</b> 수도 있고, 4.6절의 cell처럼 <b>자를</b> 수도 있습니다. 위 층은 어느 쪽인지 모릅니다. SAP는 이 넘김이 일어나는 자리의 이름입니다. 위 층은 SAP에 SDU를 내려놓고, 그 뒤의 일은 모릅니다.</p>`,
 fig: fig(290, [T(20, 22, '한 층 내려갈 때마다 이름이 바뀐다', { w: 1 }), T(40, 74, 'customer 층', { s: 12, c: 'b', w: 1 }), rc(330, 56, 160, 28, 'b', 0.5), M(410, 75, 'letter', { s: 11.5, w: 1 }), T(510, 74, '= customer의 PDU', { s: 11.5, c: 'b', w: 1 }),
  ln(40, 108, 720, 108, C.g, 1.5, ' stroke-dasharray="6 4"'), T(600, 102, 'SAP (넘기는 자리)', { s: 11, c: 'g', w: 1 }), `<g>${an('opacity', '0.2;1;1;0.2;0.2', 6, '0;0.2;0.5;0.7;1')}${A(410, 88, 410, 136, 'g')}</g>`,
  T(40, 158, 'postal 층', { s: 12, c: 'o', w: 1 }), rc(330, 140, 160, 28, 'b', 0.5), M(410, 159, 'letter', { s: 11.5, w: 1 }), T(510, 158, '= postal의 SDU', { s: 11.5, c: 'o', w: 1 }),
  `<g>${an('opacity', '0;0;1;1', 6, '0;0.5;0.65;1')}${rc(250, 194, 60, 28, 'o', 0.7)}${M(280, 213, '꼬리표', { s: 10.5, w: 1 })}</g>`, rc(310, 194, 70, 28, 'b', 0.5), rc(380, 194, 70, 28, 'b', 0.5), rc(450, 194, 70, 28, 'b', 0.5), M(345, 213, 'letter', { s: 10.5 }), M(415, 213, 'letter', { s: 10.5 }), M(485, 213, 'letter', { s: 10.5 }), T(540, 212, '= postal의 PDU (mailbag)', { s: 11.5, c: 'o', w: 1 }),
  M(380, 250, 'PDU = SDU + header', { s: 12.5, c: 'n', w: 1 }), M(380, 274, '낱말과 letter, mailbag의 예는 슬라이드 8의 것이고, 꼬리표는 "(what is the SDU header?)"에 대한 이 노트의 답입니다', { s: 11, c: 'k' })], '편지가 SAP를 넘어 내려가고, 꼬리표(header)가 붙어 mailbag이 됩니다.', true),
 think: ['mailbag이 다시 화물 열차에 실립니다. 철도 회사에게 mailbag은 PDU입니까, SDU입니까? 철도의 header는 무엇이겠습니까?', 'trailer는 header와 달리 뒤에 붙습니다. checksum을 trailer에 두면 무엇이 편합니까? 보내면서 셈한다는 것을 떠올려 보세요.'],
 basis: `SAP, PDU, SDU의 뜻과 식, letter와 mailbag의 예, "(what is the SDU header?)"는 ${sd(8)}에 있습니다. 옆과 위로 보는 이름이라는 풀이, 꼬리표라는 답, 묶기와 자르기의 덤은 <b>이 노트의 풀이</b>입니다.` });
o += ana('봉투에 봉투를', `<p>가게는 도시락을 <b>상자</b>에 담아 배달 대행에 넘깁니다. 대행은 상자를 열지 않고 제 <b>보냉 가방</b>에 넣고, 가방에 "○○동 3건"이라는 표를 붙입니다. 그 표는 기사들끼리만 보는 것입니다. 도착하면 가방에서 상자를 꺼내 건넵니다. 가게가 "내 상자"라고 부르는 것을 대행은 "맡은 짐"이라고 부릅니다. 같은 상자입니다.</p>
${fig(120, [rc(300, 34, 120, 40, 'b', 0.5), M(360, 59, '상자', { s: 12, w: 1 }), `<rect x="240" y="20" width="260" height="68" rx="8" fill="${C.o}" fill-opacity="0">${an('fill-opacity', '0;0;0.18;0.18', 6, '0;0.3;0.5;1')}</rect><rect x="240" y="20" width="260" height="68" rx="8" fill="none" stroke="${C.o}" stroke-width="2" stroke-dasharray="6 4"/>`, `<g>${an('opacity', '0;0;1;1', 6, '0;0.5;0.65;1')}${rc(180, 40, 56, 28, 'o', 0.7)}${M(208, 59, '표', { s: 11.5, w: 1 })}</g>`, T(520, 50, '가방 = 대행의 PDU', { s: 11.5, c: 'o', w: 1 }), T(520, 70, '상자 = 대행의 SDU', { s: 11.5, c: 'b', w: 1 }), M(380, 112, '열지 않고 싸서, 제 표를 붙입니다', { s: 12, c: 'n', w: 1 })], '상자가 가방에 담기고 표가 붙습니다.', true)}`);
o += video({ t: '같은 식, 다른 이름들', k: [[...K15, '"<b>Services, Layering and Encapsulation</b>"의 장들에서 한 층씩 내려갑니다. application의 message M에 transport layer가 header Ht를 붙여 <b>segment</b>를 만들고, network layer가 Hn을 붙여 <b>datagram</b>을, link layer가 Hl을 붙여 <b>frame</b>을 만듭니다. Ht는 transport layer protocol이 제 service를 구현하는 데 쓴다고 적습니다. 받는 쪽에서는 거꾸로 하나씩 벗깁니다.']],
 m: [[...L10, '7.2.2절', 26, '낱말을 정합니다. layered communication system에서 위 층이 아래 층에 보내 달라고 넘긴 data가 <b>payload</b>입니다. 아래 층이 payload의 앞에, 건너편의 같은 층만 쓰라고 붙이는 것이 <b>header</b>, 뒤에 붙이는 것이 <b>trailer</b>입니다. link layer의 예로 header는 "어느 network layer program에 줄 것인가", trailer는 "error detection을 위한 checksum"을 듭니다. header, payload, trailer를 합친 것이 link layer의 frame입니다.']],
 h: `<p><b>슬라이드 8의 식이 세 자료에 모두 있고 이름만 다릅니다.</b> Keshav의 SDU가 MIT 교재의 <b>payload</b>이고, Keshav의 PDU가 Kurose의 segment, datagram, frame입니다. Kurose는 SDU와 PDU라는 일반 낱말을 쓰지 않고 층마다 고유한 이름을 줍니다. 교재도 같은 길을 갑니다(frame, packet, segment, message). SDU와 PDU는 OSI에서 온 낱말이고, 층이 몇 개든 같은 말로 부를 수 있다는 것이 쓸모입니다. LTE의 규격이 이 낱말을 그대로 씁니다.</p>
<p>교재의 한 구절이 header의 뜻을 가장 짧게 말합니다. "건너편의 같은 층<b>만</b> 쓰라고". header는 peer에게 보내는 쪽지이고, 그 밑의 층에게는 payload의 한 부분일 뿐입니다. Kurose의 그림에서 Ht가 network layer에게는 [Ht | M]이라는 한 덩어리로 보이는 것이 그것입니다.</p>
<p>SAP에 맞닿는 낱말은 두 강의의 이 대목에는 없습니다. 교재는 층 사이의 interface를 procedure의 이름(LINK_SEND, NETWORK_SEND)으로 적습니다. 자리의 이름 대신 부르는 방법을 적은 것입니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.5의 "Services, Layering and Encapsulation" 장들과 MIT 교재 7.2.2절(${skp(26)}–${skp(27)})을 읽고 적었습니다. SDU와 PDU가 OSI의 낱말이라는 것은 <b>이 노트의 덧붙임</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`cell로 자르는 층과 그 header. <a class="xlink to-neteng" href="ch04-atm.html#s4-6">🧭 4.6절 Fixed-size packet</a> · <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-11">🧭 15.11절 AAL</a>`, `LTE의 RLC는 PDCP가 내려 준 것(RLC SDU)을 자르거나 붙여 RLC PDU를 만듭니다. 슬라이드 8의 낱말 그대로입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a> · PDU의 생김새. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-8">📡 무선 5.8절 RLC PDU Formats</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절 MAC PDU 형식</a>`]);

/* ---------------- 5.5 ---------------- */
o += h2('s5-5', '5.5', 'Protocol stack과 Layering의 좋은 점');
o += book(9, '슬라이드 9–10', `<p><b>Protocol stack (슬라이드 9).</b> protocol layer들의 한 모음입니다. 각 layer는 아래 layer를 쓰고 위 layer에게 service를 줍니다. <b>key idea</b>: layer가 주는 service를 한번 정하고 나면, 그 layer가 service를 <b>실제로 어떻게 구현하는지</b>는 더 알 필요가 없습니다. <b>information hiding</b>. 변경을 <b>decouple</b>합니다.</p>
<p><b>The importance of being layered (슬라이드 10).</b></p>
<table>
  <tr><th>좋은 점</th><th>슬라이드의 풀이와 예</th></tr>
  <tr><td>복잡한 문제를 다룰 만한 작은 조각으로 나눔</td><td>단순한 service를 조합해 복잡한 service를 줍니다. 예: WWW(HTTP)는 Java가 TCP 위에, TCP가 IP 위에 layer된 것이고 DNS, ARP, DHCP, RIP, OSPF, BGP, PPP, ICMP를 씁니다</td></tr>
  <tr><td>구현의 세부를 abstraction</td><td>implementation과 specification의 분리. service interface만 지키면 implementation을 바꿀 수 있습니다</td></tr>
  <tr><td>기능을 reuse</td><td>upper layer들이 lower layer의 기능을 함께 씁니다. 예: Microsoft Windows의 WinSock</td></tr>
</table>`);
o += why({ t: '"decouples changes"', q: '슬라이드 9는 key idea를 세 낱말로 줄입니다. information hiding, decouples changes. 숨기는 것이 왜 좋은 일일까? 다 알면 더 잘 만들 수 있을 텐데.',
 h: `<p><b>아는 것은 기대는 것이기 때문입니다.</b> 위 층이 아래 층의 속을 알면 그것에 맞춰 짜게 됩니다. "Ethernet은 frame이 1500 byte까지니까 그에 맞추자." 그러면 아래 층을 바꿀 때 위 층도 고쳐야 합니다. 아는 것이 많을수록 함께 고칠 곳이 늘어납니다. 층이 일곱이고 서로의 속을 다 안다면 하나를 고칠 때 여섯을 살펴야 합니다. 숨기면 그 줄이 끊깁니다. 아래 층은 약속한 service만 지키면 속을 마음대로 바꿉니다.</p>
<p>3.8절에서 Internet이 "어떤 link 기술 위에서나 돈다"고 한 것이 이 덕입니다. IP는 아래가 Ethernet인지 위성인지 모릅니다. 그래서 새 link가 나와도 IP와 그 위의 모든 것은 그대로입니다. 반대쪽도 같습니다. web이 나왔을 때 router는 하나도 바뀌지 않았습니다.</p>
<p>슬라이드 10의 세 가지는 같은 것의 세 얼굴입니다.</p>
<ul>
  <li><b>나눔</b>: 한 사람이 한 번에 머리에 담을 수 있는 것은 한 층입니다. WWW의 예에 protocol이 열 개 넘게 나옵니다. 층이 없다면 web browser를 짜는 사람이 routing까지 알아야 합니다.</li>
  <li><b>abstraction</b>: 위에서 본 decouple입니다. specification(무엇을 주는가)과 implementation(어떻게 하는가)을 가릅니다.</li>
  <li><b>reuse</b>: TCP는 한 번 짜면 web도 mail도 씁니다. 층이 없다면 application마다 재전송을 따로 짜야 합니다. WinSock의 예는 여러 application이 같은 interface로 아래 층을 함께 쓴다는 것입니다.</li>
</ul>
<p>셋 모두 <b>사람의 일</b>을 줄입니다. packet이 더 빨리 가는 것이 아니라, 만들고 고치는 일이 쉬워집니다. 층은 기계를 위한 것이 아니라 설계자를 위한 것입니다(이 문단은 이 노트의 풀이). 그 값은 다음 절에 있습니다.</p>`,
 fig: fig(270, [T(20, 22, '가운데 층을 바꿔도 위아래는 그대로', { w: 1 }), B(240, 50, 280, 36, 'b', ['위 층 (그대로)'], { s: 12 }), B(240, 150, 280, 36, 'g', ['아래 층 (그대로)'], { s: 12 }),
  `<g>${an('opacity', '1;1;0;0;1', 8, '0;0.35;0.45;0.9;1')}${B(240, 100, 280, 36, 'o', ['구현 1'], { s: 12 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.35;0.45;0.9;1')}${B(240, 100, 280, 36, 'p', ['구현 2 (새로 짬)'], { s: 12 })}</g>`,
  ln(230, 93, 530, 93, C.r, 2), ln(230, 143, 530, 143, C.r, 2), T(545, 97, 'service interface: 그대로', { s: 11.5, c: 'r', w: 1 }), T(545, 147, 'service interface: 그대로', { s: 11.5, c: 'r', w: 1 }),
  T(40, 122, '속만 바뀜', { s: 12, c: 'n', w: 1 }), A(120, 118, 236, 118, 'k'),
  M(380, 216, '붉은 선(약속)만 지키면 그 사이는 마음대로 바꿉니다', { s: 12, c: 'n', w: 1 }), M(380, 250, '"service interface만 지키면 implementation을 바꿀 수 있다"는 슬라이드 10의 것입니다', { s: 11, c: 'k' })], '가운데 층의 구현이 바뀌어도 위아래와 붉은 선은 그대로입니다.', true),
 think: ['슬라이드의 WWW 예에 나온 protocol들(DNS, ARP, DHCP, RIP, OSPF, BGP, PPP, ICMP)이 각각 무슨 일을 하는지 10장, 11장, 15장에서 찾아보세요. HTTP를 짜는 사람은 이 가운데 몇 개를 알아야 합니까?', 'service interface 자체를 바꿔야 한다면 어떤 일이 생깁니까? IPv4에서 IPv6으로 가는 일이 왜 오래 걸리는지 떠올려 보세요.'],
 basis: `protocol stack과 key idea(information hiding, decouples changes)는 ${sd(9)}에, 세 가지 좋은 점과 WWW, WinSock의 예는 ${sd(10)}에 있습니다. 아는 것이 기대는 것이라는 풀이, link와 web의 예, 사람의 일을 줄인다는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '층을 넘는 값을 내주고 바꾸기 쉬움을 얻는다', lack: '<b>설계자의 주의와 고치는 값</b>. 모든 것이 서로를 알면 하나를 바꿀 때 전부를 살펴야 합니다', spare: 'header의 bit와 층을 넘길 때의 처리 시간', tech: '일을 층으로 나누고 층 사이를 좁은 service interface로만 잇습니다. 속은 숨깁니다(information hiding).', ne: 13, paid: '<b>층마다의 header와 넘기는 비용</b>, 그리고 <b>숨긴 정보를 쓰지 못함</b>(5.6절)',
 g: [['lack', '하나를 바꿀 때 살필 곳', 90, 15], ['spare', '층마다 붙는 header', 5, 40], ['paid', '쓰지 못하는 정보', 2, 45]], note: '한 덩어리 → 층. 길이는 예시입니다.',
 h: '6.13절의 extensibility입니다. 나중에 바뀔 것을 미리 갈라 두는 것. 6.8절의 indirection이기도 합니다. 층 사이에 interface라는 한 겹을 끼워 위아래를 떼어 놓습니다. 16장은 이 값(층을 넘는 비용)을 구현에서 어떻게 줄이는지를 다뤘습니다.',
 basis: `information hiding이 변경을 decouple한다는 것은 ${sd(9)}에, 숨긴 정보를 쓰지 못하는 값은 ${sd(11)}에 있습니다. header와 넘기는 비용을 값으로 든 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('대행을 바꿔도 메뉴는 그대로', `<p>가게가 배달 대행을 다른 회사로 <b>바꿉니다</b>. 메뉴도, 주방도, 손님이 주문하는 방법도 그대로입니다. "이 봉투를 이 주소로"라는 한마디만 같으면 됩니다. 거꾸로 가게가 메뉴를 바꿔도 대행은 모릅니다. 그리고 대행 하나를 도시락 가게도, 꽃집도, 약국도 함께 씁니다. 가게마다 기사를 따로 두지 않아도 됩니다.</p>
${fig(120, [...[['도시락', 'b'], ['꽃집', 'g'], ['약국', 'p']].map(([t, c], i) => B(170 + i * 150, 14, 120, 30, c, [t], { s: 11.5 })), ...[0, 1, 2].map(i => ln(230 + i * 150, 44, 380, 68, C.k, 1.5)), `<g>${an('opacity', '1;1;0;0;1', 6, '0;0.4;0.5;0.9;1')}${B(260, 68, 240, 30, 'o', ['배달 대행 A'], { s: 11.5 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.4;0.5;0.9;1')}${B(260, 68, 240, 30, 'r', ['배달 대행 B'], { s: 11.5 })}</g>`, M(380, 116, '아래를 바꿔도 위는 모르고, 위의 여럿이 아래 하나를 함께 씁니다', { s: 12, c: 'n', w: 1 })], '아래의 대행이 A에서 B로 바뀝니다.', true)}`);
o += video({ t: '왜 층인가에 대한 세 답', k: [[...K15, '"<b>Why layering?</b>"에서 둘을 듭니다. 명시적인 구조가 system의 조각들과 그 관계를 가려내게 해 준다(이야기할 때 쓰는 layered reference model). 그리고 <b>modularization</b>이 system의 유지와 갱신을 쉽게 한다. 한 층의 service 구현을 바꿔도 나머지에게는 <b>transparent</b>합니다. 예: gate의 절차를 바꿔도 나머지 system에는 영향이 없다.']],
 m: [[...L10, '7.2.1절', 24, 'layered design이 특히 잘 통했고 거의 모든 network 구현에 어떤 꼴로든 쓰인다고 적습니다. 핵심 생각은 각 층이 <b>아래 층의 동작을 위 층에게서 감추고</b>, 아래 층의 중요한 성질에 대한 <b>제 나름의 해석</b>을 내놓는다는 것입니다. module은 모두 어느 층엔가 속하고, 잇는 것은 <b>이웃한 층 사이로만</b> 합니다. 그림의 예에서 맨 위 층의 module A는 둘째 층의 J, K, L을 부를 수 있지만 셋째 층의 X, Y, Z가 <b>있는지조차 모릅니다</b>.']],
 h: `<p><b>세 자료가 같은 것을 말하고 힘을 주는 곳이 다릅니다.</b> Kurose의 "transparent"와 Keshav의 "decouples changes"는 같은 말입니다. gate의 절차를 바꾸는 예가 Keshav의 "implementation을 바꿀 수 있다"의 그림입니다.</p>
<p>Kurose에만 있는 것은 첫째 까닭입니다. 층은 <b>이야기하는 틀</b>이기도 하다는 것. 복잡한 것을 가르치고 의논할 때 "그것은 몇째 층의 일이다"라고 말할 수 있습니다. Keshav의 책이 뒤쪽 장들을 층의 차례로 풀지 않고 기능(switching, scheduling, routing)의 차례로 푼 것과 견줄 만합니다(뒤 문장은 이 노트의 풀이).</p>
<p>MIT 교재에만 있는 것은 "<b>이웃한 층 사이로만</b>"이라는 규칙입니다. Keshav의 슬라이드 9는 "아래 layer를 쓴다"고만 적었습니다. 교재는 두 층 아래는 있는지도 모른다고 못 박습니다. 이 규칙이 깨지는 것이 다음 절의 layering violation입니다. Keshav에만 있는 것은 <b>reuse</b>입니다. 위의 여럿이 아래 하나를 함께 쓴다는 것은 두 강의의 이 대목에 따로 적혀 있지 않습니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.5의 "Why layering?" 장과 MIT 교재 7.2.1절(${skp(24)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`나중에 바뀔 것을 갈라 두기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-13">🧭 6.13절 Extensibility</a> · 층을 넘는 값을 구현에서 줄이기. <a class="xlink to-neteng" href="ch16-protocol-implementation.html#s16-6">🧭 16.6절 Rules of Thumb</a>`, `어떤 link 위에서나 도는 IP. <a class="xlink to-neteng" href="ch03-internet.html#s3-8">🧭 3.8절</a> · <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-5">🧭 15.5절 IP</a>`, `LTE의 무선 protocol stack도 층마다 일을 나눕니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

/* ---------------- 5.6 ---------------- */
o += h2('s5-6', '5.6', 'Layering의 문제 — 숨긴 정보가 아쉬울 때');
o += book(11, '슬라이드 11–12', `<p><b>Problems with layering (슬라이드 11).</b></p>
<ul>
  <li>layering은 정보를 <b>숨깁니다</b>. 숨기지 않으면 한 layer의 변경이 모든 곳의 변경을 요구할 수 있습니다. <b>layering violation</b>.</li>
  <li>그러나 때로는 숨긴 정보가 <b>performance를 높이는 데</b> 쓰일 수 있습니다.</li>
  <li>예: flow control protocol은 packet loss가 <b>언제나 network congestion 때문</b>이라고 생각할 수 있습니다. 그런데 loss가 <b>lossy link</b> 때문이라면 flow control이 망가집니다. packet loss의 <b>까닭</b>에 대한 정보를 flow control protocol에게서 숨겼기 때문입니다.</li>
</ul>
<p><b>Layering (슬라이드 12).</b> information-hiding(abstraction)과 좋은 performance를 얻는 것 사이에는 <b>tension</b>이 있습니다. <b>protocol design의 art</b>는 좋은 performance를 낼 만큼의 정보를 <b>새어 나오게(leak)</b> 하되, 한 layer의 작은 변경이 다른 layer의 변경을 부를 만큼은 아니게 하는 것입니다.</p>`);
o += why({ t: '같은 loss, 다른 까닭', q: '5.5절은 숨기는 것이 좋다고 했습니다. 슬라이드 11은 숨긴 것이 문제라고 합니다. flow control의 예에서 정확히 무엇이 잘못될까?',
 h: `<p><b>증상은 같고 처방이 반대이기 때문입니다.</b> 13.9절의 TCP를 떠올립니다. TCP는 packet을 잃으면 network가 붐빈다고 보고 <b>보내는 속도를 줄입니다</b>. 붐벼서 잃은 것이라면 옳은 처방입니다. 덜 보내야 줄이 줄어듭니다.</p>
<p>그런데 무선 link에서는 붐비지 않아도 packet이 깨져 사라집니다. 잡음 때문입니다. 이때의 옳은 처방은 <b>그대로, 또는 얼른 다시</b> 보내는 것입니다. 속도를 줄이면 link는 한가한데 sender만 느려집니다. TCP는 둘을 가리지 못합니다. 아래 층이 "packet을 못 날랐다"는 결과만 올려 주고 <b>왜</b>는 숨겼기 때문입니다. 끝의 TCP에게는 둘 다 그저 "답이 안 왔다"입니다.</p>
<p>풀 길은 셋이고 저마다 값이 있습니다(셋으로 가른 것은 이 노트의 풀이).</p>
<ul>
  <li><b>아래가 알려 준다(leak).</b> "이번 loss는 link 탓"이라고 위에 말합니다. TCP가 link의 사정을 알게 되고, 그만큼 서로 묶입니다.</li>
  <li><b>아래가 스스로 메운다.</b> link layer가 다시 보내서 위에서는 loss가 안 보이게 합니다. 정보를 새지 않고도 됩니다. 대신 link가 다시 보내는 동안 delay가 흔들리고, 위 층의 timer와 엇갈릴 수 있습니다.</li>
  <li><b>위가 짐작한다.</b> loss의 꼴(delay가 먼저 늘었는가)로 까닭을 가늠합니다. 층은 지키지만 짐작은 틀릴 수 있습니다.</li>
</ul>
<p>슬라이드 12가 "<b>art</b>"라는 낱말을 고른 까닭이 여기 있습니다. 얼마나 새게 할지를 셈해 주는 식이 없습니다. 조금 새면 performance를 놓치고, 많이 새면 5.5절에서 얻은 것(바꾸기 쉬움)을 잃습니다. 잘 고른 예가 13.8절의 DECbit입니다. router가 "붐빈다"는 <b>bit 하나</b>만 올려 줍니다. 까닭은 알려 주되 속은 보여 주지 않습니다(DECbit를 예로 든 것은 이 노트의 풀이).</p>`,
 fig: fig(280, [T(20, 22, '아래의 두 까닭이 위에서는 하나로 보인다', { w: 1 }), B(250, 44, 260, 40, 'b', ['flow control (위 층)'], { s: 12 }), `<rect x="60" y="112" width="640" height="10" fill="${C.k}" fill-opacity="0.35"/>`, T(70, 106, '층의 경계: "왜"는 넘어가지 못함', { s: 11, c: 'k', w: 1 }),
  B(90, 160, 230, 40, 'o', ['congestion: 줄이 넘침'], { s: 11.5 }), B(440, 160, 230, 40, 'r', ['lossy link: 잡음에 깨짐'], { s: 11.5 }),
  `<g>${an('opacity', '0.15;1;1;0.15;0.15', 8, '0;0.1;0.4;0.5;1')}${A(205, 158, 340, 88, 'o')}</g>`, `<g>${an('opacity', '0.15;0.15;1;1;0.15', 8, '0;0.5;0.6;0.9;1')}${A(555, 158, 420, 88, 'r')}</g>`, M(380, 140, '"loss"', { s: 12, c: 'n', w: 1 }),
  `<g>${an('opacity', '0;1;1;0;0', 8, '0;0.1;0.4;0.5;1')}${T(530, 60, '→ 속도를 줄임 (옳음)', { s: 11.5, c: 'g', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.5;0.6;0.9;1')}${T(530, 60, '→ 속도를 줄임 (틀림)', { s: 11.5, c: 'r', w: 1 })}</g>`,
  M(380, 232, '위 층은 두 경우에 똑같이 움직입니다', { s: 12, c: 'n', w: 1 }), M(380, 262, 'flow control과 lossy link의 예는 슬라이드 11의 것이고, 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '왼쪽 까닭과 오른쪽 까닭이 번갈아 올라가지만 위 층의 반응은 같습니다.', true),
 think: ['link layer가 스스로 다시 보내 loss를 숨기면, TCP는 그 packet이 "늦게 온" 것으로 봅니다. TCP의 timeout(12.8절)이 그 사이에 터지면 어떤 일이 생깁니까?', '"한 layer의 작은 변경이 다른 layer의 변경을 부를 만큼은 아니게"의 반례를 생각해 보세요. 위 층이 아래 층의 frame 크기를 알고 그에 맞춰 짰다면, 아래가 바뀔 때 무엇이 깨집니까?'],
 basis: `layering violation, 숨긴 정보와 performance, flow control과 lossy link의 예는 ${sd(11)}에, tension과 "art of protocol design"은 ${sd(12)}에 있습니다. TCP의 처방으로 푼 것, 세 길의 갈래, DECbit의 예는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '층의 독립 조금을 내주고 performance를 얻는다', lack: '<b>performance</b>. 위 층이 아래의 사정을 모른 채 틀린 처방을 합니다(잡음의 loss에 속도를 줄임)', spare: '층 사이의 독립(아직 넉넉히 남아 있는 만큼만)', tech: '필요한 정보만 골라 층 사이로 새게 합니다(leak). 까닭은 알리되 속은 보이지 않습니다.', ne: 2, paid: '<b>decoupling</b>. 샌 정보에 위 층이 기대게 되고, 아래를 바꿀 때 위를 살펴야 할 곳이 생깁니다',
 g: [['lack', '모르고 하는 틀린 처방', 80, 20], ['spare', '층 사이의 독립', 95, 70], ['paid', '함께 고쳐야 할 곳', 2, 30]], note: '완전히 숨김 → 조금 새게 함. 길이는 예시입니다.',
 h: '5.5절의 맞바꿈을 조금 되돌리는 것입니다. 6.2절의 물음(지금 무엇이 모자라는가)에 따라 답이 달라집니다. 바꾸기 쉬움이 더 아쉬우면 숨기고, performance가 더 아쉬우면 새게 합니다. 슬라이드가 art라고 부른 저울질입니다.',
 basis: `tension과 leak은 ${sd(12)}에 있습니다. 맞바꿈의 칸으로 옮긴 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"배달 실패"라는 한마디', `<p>대행이 가게에 "<b>배달 실패</b>"라고만 알립니다. 가게는 "주문이 너무 몰려서 그렇구나" 하고 주문 받는 것을 줄입니다. 그런데 실은 그 골목이 공사로 막혀서였습니다. 주문은 한가했습니다. 가게는 까닭을 몰라 틀린 처방을 했습니다. 대행이 "길이 막혀서"라고 <b>한마디만 더</b> 해 주면 가게는 줄이지 않고 다른 길로 다시 보내 달라고 할 것입니다. 그렇다고 대행의 배차표를 통째로 가게에 보여 주면, 대행이 배차 방식을 바꿀 때마다 가게가 일하는 방식도 바꿔야 합니다.</p>
${fig(120, [B(110, 22, 150, 40, 'o', ['대행'], { s: 12 }), B(500, 22, 150, 40, 'b', ['가게'], { s: 12 }), A(264, 42, 496, 42, 'k'), `<g>${an('opacity', '1;1;0;0;1', 6, '0;0.4;0.5;0.9;1')}${M(380, 34, '"배달 실패"', { s: 11.5, c: 'r', w: 1 })}${M(575, 82, '→ 주문을 줄임 (틀림)', { s: 11, c: 'r', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.4;0.5;0.9;1')}${M(380, 34, '"배달 실패: 길 막힘"', { s: 11.5, c: 'g', w: 1 })}${M(575, 82, '→ 다시 보냄 (옳음)', { s: 11, c: 'g', w: 1 })}</g>`, M(380, 112, '한마디를 더 새게 하면 처방이 달라집니다', { s: 12, c: 'n', w: 1 })], '알림의 말이 바뀌면 가게의 반응이 바뀝니다.', true)}`);
o += video({ t: '층의 규칙, 그리고 link가 스스로 메우는 길', m: [[...L10, '7.2.4절', 30, '층의 한 가지 규칙을 적습니다. 각 층은 위 층이 넘긴 payload를 <b>해석하리라 기대되지 않고, 해석해도 안 되는</b> 정보로 봅니다. network layer는 segment의 안을 들여다보지 않고, link layer는 packet을 <b>불투명한 bit의 줄</b>로 봅니다. 그리고 이 규칙을 어기면 층 사이에 <b>interdependence</b>가 생겨 system의 modularity를 잃는다고 적습니다.']],
 k: [[...K61, 'link layer의 service를 늘어놓다가 "<b>reliable delivery between adjacent nodes</b>"에서 적습니다. bit error가 적은 link에서는 거의 쓰이지 않는다. <b>wireless link는 error rate가 높다</b>. 그리고 묻습니다. "<b>왜 link 수준과 end-end 양쪽에 reliability를 두는가?</b>"']],
 h: `<p><b>MIT 교재의 규칙이 슬라이드 11의 "layering violation"의 뜻입니다.</b> Keshav는 낱말만 적었고, 교재는 무엇이 violation인지를 적습니다. 아래 층이 payload의 안을 읽는 것. 그리고 그 값이 Keshav의 "모든 곳의 변경"과 같은 말입니다(interdependence). 다만 방향이 다릅니다. 교재의 규칙은 <b>아래가 위를</b> 들여다보지 말라는 것이고, Keshav의 예는 <b>위가 아래를</b> 몰라서 생긴 문제입니다. 층의 벽은 양쪽으로 막혀 있습니다(이 견줌은 이 노트의 풀이).</p>
<p>Kurose의 물음이 이 절의 둘째 길(아래가 스스로 메운다)입니다. link가 다시 보내 주면 위 층은 lossy link를 겪지 않습니다. Kurose는 답을 적지 않고 물음으로 남겼습니다. 슬라이드 11의 예가 한 가지 답입니다. 끝에서만 메우면 flow control이 잡음을 congestion으로 잘못 읽습니다. 무선에서는 link가 먼저 메워야 위가 속지 않습니다. 5.2절의 🎬에서 본 MIT 교재의 답(frame 하나만 다시 보내면 되는 performance의 이득)과 겹칩니다.</p>
<p>슬라이드 12의 "leak"과 "art"에 맞닿는 문장은 읽은 강의 자료에서 찾지 못했습니다.</p>`,
 basis: `MIT 교재 7.2.4절(${skp(29)}–${skp(30)})과 Kurose 강의 슬라이드 6.1의 "Link layer: services" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`loss를 congestion으로 읽는 TCP와 그 약점. <a class="xlink to-neteng" href="ch13-flow-control.html#s13-9">🧭 13.9절 TCP</a> · bit 하나만 알리기. <a class="xlink to-neteng" href="ch13-flow-control.html#s13-8">🧭 13.8절 DECbit</a>`, `LTE는 둘째 길을 갑니다. 무선 구간의 loss를 아래에서 먼저 메웁니다. HARQ가 다시 보내고, 남은 것을 RLC AM이 다시 보냅니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4">📡 무선 5.4절 ARQ Operation</a>`, `LTE의 PDCP는 위 층의 header를 들여다보고 줄입니다. 층의 벽을 일부러 넘어 무선 자원을 아끼는 예입니다(layering과 견준 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-2">📡 무선 4.2절 Header Compression</a>`]);

export const PA = o;
