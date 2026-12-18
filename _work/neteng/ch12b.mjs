import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const RDT = ['nyUHUtmxWg0', 'vxgH6r-II2Q'], TCPV = ['UYJP-6mhF6E', 'E4I6t0mI_is'];

/* ---------------- 12.6 ---------------- */
o += h2('s12-6', '12.6', '3-way Handshake — 시작 번호를 서로 확인하기');
o += book(18, '슬라이드 18–19', `<p><b>표준 해법 (슬라이드 18).</b> 12.5절의 해법들을 엮은 것입니다.</p>
<ul>
  <li>port number는 <b>차례로</b> 고릅니다.</li>
  <li>initial sequence number는 <b>clock에서</b> 고릅니다.</li>
  <li>crash 뒤에는 <b>1 MPL을 기다립니다</b>.</li>
</ul>
<p>이렇게 하려면 통신하는 양 끝이 서로에게 <b>initial sequence number를 알려 줘야</b> 합니다. 가장 쉬운 방법은 connection을 시작하는 <b>SYN</b>(SYNchronize) packet에 실어 보내는 것입니다(TCP). 이것이 <b>2-way handshake</b>입니다.</p>
<p><b>3-way handshake (슬라이드 19).</b> 진짜 문제는 <b>SYN 자신은 sequence number로 보호받지 못한다</b>는 것입니다. 3-way handshake는 <b>늦게 온 SYN</b>으로부터 지켜 줍니다.</p>
${note('두 슬라이드에는 본디 그림이 있었던 것으로 보이지만, 받은 PDF와 원본 그림 파일에는 글만 남아 있습니다. 2-way가 어떻게 실패하고 3-way가 어떻게 막는지의 순서는 아래 🤔와 🎬 블록에 적었고, 근거는 Kurose 강의 슬라이드입니다.')}`);
o += why({ t: '두 번으로는 왜 모자란가', q: '"내 시작 번호는 x" → "알았다, 내 시작 번호는 y". 두 번이면 서로의 번호를 다 알렸습니다. 세 번째 packet은 무엇을 더 확인하는 것일까?',
 h: `<p>sequence number는 늦게 온 옛 packet을 가려내는 도구였습니다. 그런데 SYN은 그 번호를 <b>처음 알리는</b> packet입니다. server는 SYN을 받기 전에는 무엇을 기대해야 할지 모릅니다. 그러니 SYN이 <b>지금 보낸 것인지, 지난 connection에서 떠돌다 이제 닿은 것인지</b> 가릴 기준이 없습니다. 슬라이드 19의 "SYN 자신은 sequence number로 보호받지 못한다"가 이 뜻입니다.</p>
<p>2-way라면 server는 옛 SYN에 속아 connection을 열고, client는 그런 connection을 연 적이 없습니다. server 혼자 열린 connection을 들고 있거나, 뒤이어 닿은 옛 data까지 받아들입니다. 3-way는 판단을 <b>아는 쪽에게 돌려보냅니다</b>. server는 "x를 받았다. 내 번호는 y"라고 답만 하고 아직 열지 않습니다. 그 답을 받은 client는 자기가 방금 x로 SYN을 보냈는지 <b>압니다</b>. 보냈으면 "y를 받았다"로 마무리하고, 보낸 적이 없으면 거절합니다. 세 번째 packet은 "네가 받은 SYN은 정말 지금의 내가 보낸 것이다"라는 확인입니다. 두 번째와 세 번째가 서로의 번호를 <b>되읊는</b> 것으로, 양쪽이 모두 상대가 지금 살아 있음을 확인합니다.</p>`,
 fig: seq('늦게 온 옛 SYN과 3-way handshake', [['client', 'b'], ['server', 'g']], [[0, 1, '옛 SYN (seq = 90). 지난 연결에서 떠돌다 이제 도착', 'r', 1], [1, 0, 'SYN + ACK (seq = 300, ack = 91). 아직 열지 않음', 'g'], [0, 0, '"90으로 SYN을 보낸 적 없음"', 'b'], [0, 1, '거절. server는 열지 않고 잊음', 'b'], [0, 1, '새 SYN (seq = 500)', 'b'], [1, 0, 'SYN + ACK (seq = 310, ack = 501)', 'g'], [0, 1, 'ACK (ack = 311). 이제 양쪽이 엶', 'b']], '빨간 점선이 옛 SYN입니다. 2-way였다면 server는 둘째 줄에서 이미 connection을 열었을 것입니다. 번호는 이 노트의 예이고, 순서는 Kurose 강의 슬라이드 3.5의 3-way handshake를 따랐습니다.', { w: 100, dy: 34 }),
 think: ['initial sequence number를 왜 0이 아니라 clock에서 고를까요? 12.5절의 "차례로 준다. crash하면 실패"와 견줘 보세요.', '세 번째 packet(ACK)을 잃으면 어떻게 될까요? server는 무엇을 보고 다시 시도해야 할까요?'],
 basis: `표준 해법의 세 가지와 SYN, 2-way handshake는 ${sd(18)}에, "SYN은 sequence number로 보호받지 못한다"와 "늦게 온 SYN으로부터 지킨다"는 ${sd(19)}에 있습니다. 2-way가 실패하는 줄거리와 세 packet의 내용(SYN seq = x, SYN+ACK seq = y ack = x + 1, ACK ack = y + 1)은 Kurose 강의 슬라이드 3.5의 "2-way handshake scenarios", "TCP 3-way handshake"에 있고, "아는 쪽에게 판단을 돌려보낸다"는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += ana('이사 전의 확인 전화', `<p>이사 날 아침, 화물 기사가 새집 관리인에게 전화합니다. "김민수 댁 짐 갑니다. 상자는 <b>500번부터</b>입니다." 관리인은 바로 문을 열지 않습니다. 지난달 이사 때 걸려 온 전화의 <b>음성 사서함</b>이 이제야 재생된 것일 수도 있으니까요. 그래서 되묻습니다. "<b>500번부터라고요?</b> 그럼 제 인수증은 310번부터입니다." 기사가 "<b>네, 310번부터 받겠습니다</b>"라고 답해야 문을 엽니다. 녹음된 옛 전화는 이 되물음에 답하지 못합니다.</p>
${fig(150, [B(40, 44, 150, 56, 'b', ['화물 기사'], { s: 12 }), B(570, 44, 150, 56, 'g', ['새집 관리인'], { s: 12 }), ...[['"500번부터 갑니다"', 'b', 44, 1], ['"500번부터라고요? 저는 310번부터"', 'g', 72, -1], ['"네, 310번부터"', 'b', 100, 1]].map(([t, c, y, d], i) => `<g>${an('opacity', '0.15;0.15;1;1', 6, `0;${0.1 + i * 0.25};${0.2 + i * 0.25};1`)}${A(d > 0 ? 200 : 560, y + 8, d > 0 ? 560 : 200, y + 8, c)}${M(380, y + 2, t, { s: 11.5, c, w: 1 })}</g>`), M(380, 142, '되물음에 답할 수 있어야 지금 걸려 온 전화입니다', { s: 11.5, c: 'k' })], '세 마디가 차례로 켜집니다.', true)}`);
o += video({ t: '2-way가 깨지는 두 장면', k: [['3.5', 'Connection-oriented Transport: TCP', TCPV, '"2-way handshake가 늘 통할까?"를 묻고 망의 성질을 꼽습니다. 지연이 들쭉날쭉하고, message를 잃어 <b>다시 보내고</b>, 순서가 바뀌고, <b>상대 쪽이 보이지 않습니다</b>. 그리고 실패 둘을 그립니다. ① 다시 보낸 연결 요청이 client가 끝난 뒤에 닿음 → <b>half-open connection</b>(client 없는 연결) ② 다시 보낸 data까지 닿음 → <b>duplicate data가 받아들여짐</b>. 이어서 3-way: SYN(seq = x) → SYNACK(seq = y, ack = x + 1) → ACK(ack = y + 1). 끝에 사람의 3-way handshake를 붙입니다. 암벽 등반의 "On belay?" "Belay on." "Climbing."']],
 h: `<p><b>Kurose가 빈 곳을 채웁니다.</b> Keshav 슬라이드 18–19는 그림이 빠져 글 일곱 줄만 남았습니다. Kurose 강의 슬라이드는 같은 내용을 장면으로 보입니다. Keshav의 "늦게 온 SYN"이 Kurose에서는 <b>다시 보낸</b> 연결 요청입니다. 12.2절에서 본 대로, 늦게 오는 packet의 까닭은 대개 retransmission입니다.</p>
<p>Keshav에만 있는 것은 <b>번호를 어떻게 고르는가</b>입니다(clock에서, crash 뒤 1 MPL 기다림). Kurose는 "initial sequence number x를 고른다"고만 하고 고르는 방법은 말하지 않습니다. MIT 6.033 교재 7장은 connection을 여는 handshake를 다루지 않습니다. 7.5.7절이 connection을 <b>닫는</b> 쪽을 다룹니다.</p>`,
 basis: `Kurose 강의 슬라이드 3.5의 "TCP connection management", "Agreeing to establish a connection", "2-way handshake scenarios" 세 장, "TCP 3-way handshake", "A human 3-way handshake protocol"을 읽고 적었습니다. MIT 교재 7장에서 connection을 여는 handshake는 찾지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 random access도 서로를 확인하는 몇 걸음입니다. 같은 preamble을 보낸 단말이 여럿일 수 있어서, 망이 단말의 식별자를 되읊어 주는 것으로 "네가 맞다"를 확인합니다(contention resolution). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-9">📡 무선 6.9절 Random Access</a>`, `LTE 인증에서도 옛 message의 재사용을 막으려고 번호(SQN)를 씁니다. <a class="xlink to-security" href="../security/ch07-aka.html#s7-2">🔐 보안 7.2절</a>`]);

/* ---------------- 12.7 ---------------- */
o += h2('s12-7', '12.7', 'Loss 알아채기 — NACK과 Timeout');
o += book(20, '슬라이드 20–23', `<p><b>Loss 검출 (슬라이드 20).</b> 두 곳에서 할 수 있습니다.</p>
<table>
  <tr><th>어디에서</th><th>무엇을 보고</th><th>무엇을 하나</th></tr>
  <tr><td>receiver</td><td>sequence space의 <b>빈틈</b></td><td>sender에게 <b>nack</b>를 보냄</td></tr>
  <tr><td>sender</td><td>cumulative ack. 한동안 ack가 없으면</td><td><b>timeout</b>. timeout 간격을 골라야 함</td></tr>
</table>
<p><b>Nack (슬라이드 21).</b> 좋아 보이지만 잘 통하지 않습니다.</p>
<ul>
  <li>loss가 나는 동안에 <b>load를 더합니다</b>. 반대 방향이기는 하지만.</li>
  <li>nack를 잃으면 receiver가 그것을 다시 보내야 합니다. <b>timeout 문제를 receiver로 옮길 뿐</b>입니다.</li>
  <li>그러니 timeout은 <b>어차피 필요합니다</b>.</li>
</ul>
<p><b>Timeout (슬라이드 22).</b> packet을 보낼 때 timer를 겁니다. timer가 끝났는데 ack가 없으면 다시 보냅니다. timeout 값은 어떻게 고를까요? 직관은 이렇습니다. 답은 <b>round trip time (RTT) 한 번쯤</b> 뒤에 올 것입니다.</p>
<p><b>Timeout 방식 (슬라이드 23).</b></p>
<table>
  <tr><th>방식</th><th>어떻게</th><th>언제 좋은가</th></tr>
  <tr><td><b>static</b></td><td>RTT를 미리 알고 timer를 그 값으로 둠</td><td>RTT가 거의 변하지 않을 때</td></tr>
  <tr><td><b>dynamic</b></td><td>RTT를 재서, timeout을 잰 RTT들의 함수로 둠</td><td></td></tr>
</table>`);
o += why({ t: '빈틈을 본 쪽이 말하면 되지 않나', q: 'loss를 가장 먼저, 가장 확실하게 아는 것은 빈틈을 본 receiver입니다. receiver가 "3번이 없다"고 바로 말해 주면 sender는 timer를 어림할 필요가 없습니다. 왜 슬라이드는 nack가 "잘 통하지 않는다"고 할까?',
 h: `<p>receiver가 <b>볼 수 없는 loss</b>가 있기 때문입니다. 빈틈은 뒤의 packet이 와야 보입니다. 3번을 잃고 4번이 오면 빈틈이지만, <b>마지막 packet</b>을 잃으면 뒤에 올 것이 없어 receiver는 영영 모릅니다. burst로 여러 개를 잇달아 잃어도 마찬가지입니다. 그 경우를 건지려면 결국 sender에 timer가 있어야 합니다.</p>
<p>nack 자신도 packet입니다. nack를 잃으면 sender는 아무 일 없는 줄 압니다. receiver가 "nack를 보냈는데 왜 안 오지?" 하고 기다리다가 다시 보내야 하는데, <b>얼마나 기다릴지</b>를 정해야 합니다. sender에서 없애려던 그 timer가 receiver에 생깁니다. 그리고 loss는 흔히 망이 붐빌 때 납니다. 바로 그때 nack가 packet을 더 보탭니다. 그래서 슬라이드의 결론은 "nack를 쓰지 말라"가 아니라 <b>"timeout은 어차피 필요하다"</b>입니다. nack는 timer를 대신하지 못하고, 잘해야 timer가 끝나기 전에 미리 알려 주는 <b>지름길</b>입니다. 12.10절의 fast retransmit이 그런 지름길입니다.</p>`,
 fig: fig(250, [T(20, 22, 'receiver가 볼 수 있는 loss, 볼 수 없는 loss', { w: 1 }), T(20, 68, '가운데를 잃음', { s: 12, c: 'g', w: 1 }), ...[1, 2, 3, 4, 5].map((n, i) => n === 3 ? `<rect x="${170 + i * 60}" y="50" width="50" height="28" rx="4" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="4 3"/>` + M(195 + i * 60, 69, '3', { s: 12, c: 'r', w: 1 }) : cell(170 + i * 60, 50, 50, 28, 'k', String(n))), `<g>${an('opacity', '0;0;1;1', 6, '0;0.3;0.4;1')}${M(600, 62, '4가 오는 순간 빈틈이 보임', { s: 11.5, c: 'g', w: 1 })}${M(600, 80, '→ nack 3', { s: 11.5, c: 'g', w: 1 })}</g>`,
  T(20, 138, '끝을 잃음', { s: 12, c: 'r', w: 1 }), ...[1, 2, 3, 4, 5].map((n, i) => n === 5 ? `<rect x="${170 + i * 60}" y="120" width="50" height="28" rx="4" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="4 3">${an('opacity', '0.2;1;0.2', 3)}</rect>` + M(195 + i * 60, 139, '5', { s: 12, c: 'r', w: 1 }) : cell(170 + i * 60, 120, 50, 28, 'k', String(n))), M(600, 132, '뒤에 올 것이 없음', { s: 11.5, c: 'r', w: 1 }), M(600, 150, 'receiver는 모름 → sender의 timer', { s: 11.5, c: 'r', w: 1 }),
  M(380, 190, 'nack는 일부 loss만 알립니다. 나머지는 timeout만 건집니다', { s: 12, c: 'n', w: 1 }), M(380, 214, '그리고 nack를 잃으면 receiver에도 timer가 필요해집니다', { s: 11.5, c: 'k' }), M(380, 236, '그림은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위는 4가 오면 알아채고, 아래의 5는 계속 깜박이기만 합니다.', true),
 think: ['nack는 "반대 방향"의 load라고 슬라이드가 굳이 적었습니다. data가 가는 방향이 붐벼서 loss가 났다면 반대 방향의 nack는 덜 해로울까요? 두 방향이 같은 link를 나눠 쓴다면요?', 'static timeout이 잘 통하는 "RTT가 거의 변하지 않는" 환경의 예를 들어 보세요. LTE의 어느 계층이 그런가요?'],
 basis: `두 검출 방법은 ${sd(20)}에, nack의 세 문제는 ${sd(21)}에, RTT 한 번이라는 직관은 ${sd(22)}에, static과 dynamic은 ${sd(23)}에 있습니다. 마지막 packet의 loss를 receiver가 볼 수 없다는 설명은 <b>이 노트의 풀이</b>이고, 같은 관찰(NAK를 써도 stream의 마지막 segment에는 timer가 필요하다)이 Saltzer·Kaashoek 교재 7.5.2절(${skp(71)})에 있습니다.` });
o += ana('"3번 상자가 안 왔어요"', `<p>새집에서 4번 상자를 받는 순간 3번이 빠진 것을 압니다. 바로 옛집에 전화합니다. "<b>3번 상자가 안 왔어요.</b>" 빠르고 정확합니다. 하지만 <b>마지막 상자</b>가 안 오면 새집은 그것이 마지막인지조차 모릅니다. 전화가 <b>통화 중</b>이라 못 전할 수도 있습니다. 그래서 옛집도 따로 규칙을 둡니다. "보낸 지 사흘이 지나도 받았다는 연락이 없으면 다시 보낸다." 새집의 전화는 이 규칙을 대신하지 못하고, 사흘을 기다리지 않게 해 주는 지름길일 뿐입니다.</p>
${fig(150, [B(40, 44, 150, 56, 'b', ['새집', '빈 번호를 봄'], { s: 12 }), B(570, 44, 150, 56, 'g', ['옛집', '사흘 timer'], { s: 12 }), `<g>${an('opacity', '0.2;1;1;0.2', 4)}${A(560, 60, 200, 60, 'b')}${M(380, 54, '"3번이 안 왔어요" (nack)', { s: 11.5, c: 'b', w: 1 })}</g>`, `<rect x="570" y="108" width="150" height="10" rx="4" fill="${C.o}">${an('width', '150;0;150', 6)}</rect>`, M(380, 104, '전화가 안 가도, 마지막 상자라도', { s: 11, c: 'k' }), M(380, 122, '옛집의 timer가 건집니다', { s: 11.5, c: 'o', w: 1 }), M(380, 144, '전화는 지름길, timer는 마지막 그물', { s: 11.5, c: 'k' })], '아래 막대가 옛집의 timer입니다.', true)}`);
o += video({ t: 'NAK를 보는 세 가지 눈', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, 'NAK를 <b>없애는</b> 쪽으로 갑니다. rdt2.2는 NAK 대신 "마지막으로 제대로 받은 packet"의 ACK를 다시 보냅니다. sender에게 <b>duplicate ACK는 NAK와 같은 뜻</b>입니다. TCP가 이 방식이라고 적습니다. packet을 잃는 channel(rdt3.0)에서는 sender가 ACK를 "적당한 시간" 기다렸다가 다시 보냅니다. packet이 늦었을 뿐이면 duplicate가 되지만 sequence number가 이미 그것을 처리합니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.2절', 67, 'NAK를 <b>좋게</b> 봅니다. timer를 줄이는 두 방법 가운데 하나로 꼽습니다. 받는 쪽이 뒤의 segment가 온 것을 보고 앞의 것의 loss를 짐작해 NAK를 보내면, sender는 stream의 <b>마지막 segment에만</b> timer를 쓰면 됩니다. timer를 잘못 고른 값을 stream마다 한 번만 치릅니다. 얼마나 기다렸다 NAK를 보낼지는 시간이 아니라 <b>뒤에 온 segment의 수</b>로 정할 수 있습니다.']],
 h: `<p><b>평가가 갈립니다.</b> Keshav는 nack가 "잘 통하지 않는다"고 하고, MIT 교재는 adaptive timer보다 "아마 나을 것"이라고 합니다. 두 자료의 사실은 같습니다. 둘 다 timer가 완전히 사라지지는 않는다고 합니다. 다른 것은 강조입니다. Keshav는 <b>nack를 잃을 때</b>와 붐빌 때의 load를 보고, MIT 교재는 <b>timer를 쓰는 횟수</b>가 줄어드는 것을 봅니다.</p>
<p>Kurose의 duplicate ACK는 둘 사이의 타협으로 읽힙니다. NAK라는 message를 따로 두지 않고, 어차피 보내는 ACK에 "아직 여기까지"를 되풀이해 실으면 그것이 NAK 구실을 합니다. 잃어도 다음 ACK가 같은 말을 합니다(12.3절의 cumulative ack와 같은 성질).</p>
<p>MIT 교재 7.5.5절은 한 가지를 더 구분합니다. checksum이 틀렸을 때 곧바로 NAK를 보내는 것은 <b>link 계층에서는</b> 쓸모 있지만(상대가 하나뿐), end-to-end에서는 위험합니다. 깨진 packet에서는 <b>source address도 깨졌을 수</b> 있기 때문입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "rdt2.2: a NAK-free protocol", "rdt3.0: channels with errors and loss"를, MIT는 교재 7.5.2절의 NAK 문단(${skp(71)})과 7.5.5절(${skp(74)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC AM은 둘을 함께 씁니다. receiver가 빠진 SN을 STATUS PDU로 알리고(nack), sender는 poll에 답이 없으면 timer(t-PollRetransmit)로 다시 묻습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절 Polling</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-2">📡 5.4.2절 Status Reporting</a>`, `receiver 쪽의 timer도 있습니다. 빈 SN을 얼마나 기다릴지 정하는 t-Reordering입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-3">📡 무선 5.3절 Reordering</a>`]);

/* ---------------- 12.8 ---------------- */
o += h2('s12-8', '12.8', 'Timeout 값 고르기 — 옛 TCP와 Jacobson');
o += book(24, '슬라이드 24–26', `<p><b>옛 TCP 방식 (슬라이드 24).</b> RTT를 주기적으로 잽니다. 매끄럽게 한 RTT(<b>srtt</b>)를 둡니다.</p>
<p style="text-align:center"><b>srtt = a × srtt + (1 − a) × RTT</b>, &nbsp; <b>timeout = b × srtt</b>, &nbsp; a = 0.9, b = 2</p>
<p>a를 고르는 데 민감합니다. a = 1이면 timeout은 처음 srtt의 2배로 굳고, a = 0이면 history가 없습니다. 실제로 그리 잘 통하지 않습니다.</p>
<p><b>새 TCP 방식, Jacobson (슬라이드 25).</b> 새 항을 들입니다. 평균으로부터의 <b>mean deviation</b>(m)입니다.</p>
<p style="text-align:center"><b>m = | srtt − RTT |</b>, &nbsp; <b>sm = a × sm + (1 − a) × m</b>, &nbsp; <b>timeout = srtt + b × sm</b></p>
<p><b>본질적인 문제 (슬라이드 26).</b> 새 방식으로도 timer를 제대로 고르기는 어렵습니다.</p>
<ul>
  <li>srtt의 <b>처음 값</b>은 무엇이어야 하나?</li>
  <li>변동이 큽니다.</li>
  <li>timeout이 뜻하는 것이 <b>loss</b>일 수도, <b>늦은 ack</b>일 수도, <b>잃은 ack</b>일 수도 있습니다. 가리기 어렵습니다.</li>
</ul>
<p><b>교훈: timeout은 드물게 써라.</b></p>`);
o += why({ t: '평균의 두 배로는 왜 안 되나', q: '옛 방식의 "평균 RTT의 2배"는 넉넉해 보입니다. Jacobson은 왜 굳이 deviation이라는 항을 따로 재서 더했을까?',
 h: `<p>"얼마나 넉넉해야 하는가"는 평균이 아니라 <b>흔들림</b>에 달려 있기 때문입니다. RTT가 늘 100 ms 언저리(98, 101, 100)라면 2배인 200 ms는 터무니없이 깁니다. packet을 잃고도 100 ms를 헛되이 더 기다립니다. 거꾸로 평균은 100 ms인데 20에서 400까지 널뛴다면 200 ms는 모자랍니다. 멀쩡히 오고 있는 ack를 기다리지 못하고 다시 보냅니다. 평균에 고정된 배수를 곱하는 방식은 <b>두 경우를 가리지 못합니다</b>.</p>
<p>Jacobson의 식은 여유를 <b>흔들림에 비례하게</b> 둡니다. RTT가 고르면 sm이 작아 timeout이 srtt에 바짝 붙고, 널뛰면 sm이 커져 저절로 벌어집니다. 그런데 이렇게 고쳐도 슬라이드 26의 문제는 남습니다. timer가 끝났다는 사실은 "ack가 아직 안 왔다"만 말할 뿐 <b>왜</b>인지는 말하지 않습니다. 그래서 timeout은 틀릴 수 있는 추측이고, 틀리면 헛된 재전송이나 긴 멈춤으로 값을 치릅니다. "드물게 써라"는 timeout을 없애라는 말이 아니라, loss를 알아채는 <b>첫째 수단으로 삼지 말라</b>는 뜻으로 읽힙니다. 첫째 수단은 다음 절들의 ack 정보입니다.</p>`,
 fig: fig(270, [T(20, 22, '고른 RTT와 널뛰는 RTT', { w: 1 }), ln(70, 220, 720, 220, C.k, 1.5), ln(70, 220, 70, 46, C.k, 1.5), ln(395, 46, 395, 220, C.k, 1, ' stroke-dasharray="4 4"'), M(232, 240, 'RTT가 고를 때', { s: 11.5, c: 'k', w: 1 }), M(557, 240, 'RTT가 널뛸 때', { s: 11.5, c: 'k', w: 1 }),
  `<polyline points="80,160 110,158 140,162 170,159 200,161 230,158 260,160 290,162 320,159 350,160 380,161" fill="none" stroke="${C.b}" stroke-width="2.5"/>`, `<polyline points="410,160 440,196 470,120 500,188 530,96 560,180 590,130 620,200 650,92 680,170 710,140" fill="none" stroke="${C.b}" stroke-width="2.5"/>`,
  ln(80, 100, 710, 100, C.r, 2, ' stroke-dasharray="7 5"'), T(84, 92, '옛 방식: 2 × srtt (양쪽이 같음)', { s: 11.5, c: 'r', w: 1 }), `<polyline points="80,146 380,146 410,146 440,120 500,84 560,66 710,60" fill="none" stroke="${C.g}" stroke-width="3" stroke-dasharray="700" stroke-dashoffset="700">${an('stroke-dashoffset', '700;0;0', 8, '0;0.7;1')}</polyline>`, T(84, 138, 'Jacobson: srtt + b × sm', { s: 11.5, c: 'g', w: 1 }),
  `<g>${an('opacity', '0.2;1;0.2', 3)}<circle cx="530" cy="96" r="7" fill="none" stroke="${C.r}" stroke-width="2.5"/><circle cx="650" cy="92" r="7" fill="none" stroke="${C.r}" stroke-width="2.5"/></g>`, T(410, 50, "빨간 원: 옛 방식에서 헛된 timeout", { s: 11, c: 'r', w: 1 }), T(150, 196, '왼쪽: 옛 방식은 너무 김', { s: 11, c: 'k' }),
  M(395, 258, '파랑 = 잰 RTT(위로 갈수록 김). 곡선은 이 노트의 예이고, 식은 슬라이드 24, 25의 것입니다', { s: 11, c: 'k' })], '초록 선이 왼쪽에서는 RTT에 붙고 오른쪽에서는 벌어집니다.', true),
 think: ['슬라이드 24의 a = 0.9는 새로 잰 RTT에 0.1의 무게만 줍니다. 길이 갑자기 바뀌어 RTT가 두 배가 되면 srtt가 따라가는 데 얼마나 걸릴까요? 그동안 무슨 일이 생길까요?', '다시 보낸 packet의 ack가 왔습니다. 이것으로 RTT를 재면 어떤 모호함이 생길까요? (처음 보낸 것의 ack일까요, 다시 보낸 것의 ack일까요)'],
 basis: `옛 방식의 식과 a = 0.9, b = 2, 약점은 ${sd(24)}에, Jacobson의 식은 ${sd(25)}에, 세 문제와 "use timeouts rarely"는 ${sd(26)}에 있습니다. 두 경우(고른 RTT, 널뛰는 RTT)로 푼 설명과 숫자, 그림은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"얼마 뒤에 다시 보낼까"', `<p>옛집은 "받았다는 연락이 없으면 다시 보낸다"는 규칙의 <b>기한</b>을 정해야 합니다. 평소에 연락이 이틀 만에 온다고 "평균의 두 배, 나흘"로 정하면 될까요? 연락이 <b>늘 정확히 이틀</b> 만에 오는 동네라면 나흘은 너무 깁니다. 사흘째면 이미 사고입니다. 어떤 때는 하루, 어떤 때는 엿새가 걸리는 동네라면 나흘은 짧습니다. 멀쩡한 짐을 또 보내게 됩니다. 기한은 평균이 아니라 <b>"얼마나 들쭉날쭉한가"</b>에 맞춰야 합니다. 그래도 기한이 지났다는 것만으로는 짐이 없어졌는지, 연락이 늦는지, 연락이 없어졌는지 알 수 없습니다.</p>
${fig(150, [B(40, 36, 300, 64, 'g', ['늘 이틀', '기한: 이틀 + 조금'], { s: 12 }), B(420, 36, 300, 64, 'o', ['하루에서 엿새', '기한: 평균 + 넉넉히'], { s: 12 }), `<rect x="60" y="108" width="80" height="10" rx="4" fill="${C.g}">${an('width', '80;86;80', 2)}</rect>`, `<rect x="440" y="108" width="80" height="10" rx="4" fill="${C.o}">${an('width', '40;240;90;200;40', 4)}</rect>`, M(380, 142, '아래 막대는 연락이 오는 데 걸린 날. 흔들림이 클수록 기한을 벌립니다', { s: 11.5, c: 'k' })], '왼쪽 막대는 거의 그대로, 오른쪽 막대는 크게 흔들립니다.', true)}`);
o += video({ t: 'timer를 고르는 법, 그리고 믿지 않는 법', k: [['3.5', 'Connection-oriented Transport: TCP', TCPV, '물음에서 시작합니다. timeout은 RTT보다 길어야 하는데 RTT가 변합니다. 너무 짧으면 <b>때 이른 timeout</b>과 쓸데없는 재전송, 너무 길면 loss에 늦게 반응합니다. 식은 둘입니다. EstimatedRTT = (1 − α) × EstimatedRTT + α × SampleRTT (α는 보통 0.125). TimeoutInterval = EstimatedRTT + <b>4 × DevRTT</b>, DevRTT는 SampleRTT가 EstimatedRTT에서 벗어난 정도의 이동 평균(β는 보통 0.25). SampleRTT를 잴 때 <b>재전송은 빼라</b>고 적습니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.2절', 69, '고정 timer를 <b>원리</b>로 비판합니다. end-to-end 계층이 timer 값을 고정하려면 아래 계층(길, queue, link의 속도)의 사정을 알아야 하므로 <b>layering을 어깁니다</b>. 나중에 누가 더 빠른 link로 바꾸면 숨은 함정이 됩니다. 대안은 adaptive timer(이동 평균의 150%쯤), <b>exponential backoff</b>(재시도마다 두 배), 그리고 NAK입니다. 결론: "고정 timer는 끔찍한 장치다. 피하거나 줄이는 것이 낫지만 완전히 없앨 수는 없다."']],
 h: `<p><b>같은 식, 다른 숫자.</b> Kurose의 식은 Keshav 슬라이드 25(Jacobson)와 같은 꼴입니다. Keshav의 a가 Kurose에서는 1 − α입니다. a = 0.9라면 α = 0.1이고, Kurose가 적은 보통 값은 0.125입니다. Keshav가 b로 남겨 둔 곱수는 Kurose에서 4입니다. Keshav 슬라이드 24의 옛 방식(2 × srtt)은 Kurose 강의에 나오지 않습니다.</p>
<p>Keshav 슬라이드 26의 "timeout은 loss, 늦은 ack, 잃은 ack를 가리지 못한다"는 Kurose에서 장면 셋이 됩니다. ack를 잃은 경우, <b>때 이른 timeout</b>, 그리고 뒤의 cumulative ack가 앞의 잃은 ack를 덮어 주는 경우. "재전송은 SampleRTT에서 빼라"는 위의 생각거리(어느 것의 ack인지 모름)에 대한 답입니다.</p>
<p>세 자료가 한목소리인 곳이 Keshav의 마지막 줄입니다. Keshav "timeout은 드물게 써라", MIT 교재 "피하고 줄여라". MIT 교재는 덧붙입니다. adaptive timer도 <b>첫 segment</b>에는 어림한 값을 써야 하고(Keshav의 "srtt의 처음 값은?"), 그 어림의 값을 뒤의 segment들에 나눠 갚는 것이 이점이라고 합니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.5의 "TCP round trip time, timeout" 세 장과 "TCP: retransmission scenarios" 두 장을, MIT는 교재 7.5.2절(${skp(69)}–71)과 Sidebar 7.6을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 HARQ는 반대쪽 끝에 있습니다. 재전송의 때가 정해져 있어 timer를 어림할 필요가 없습니다. 무선 6.8절이 왜 MAC에 "하나 보내고 기다리기"를 여럿 나란히 두었는지를 다룹니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a>`, `RLC의 timer들은 RRC가 bearer마다 값을 정해 줍니다(static 방식). 몇 번까지 다시 보낼지도 설정값(maxRetxThreshold)입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-3">📡 무선 5.4.3절 Retransmission</a>`]);

/* ---------------- 12.9 ---------------- */
o += h2('s12-9', '12.9', 'Error Control Window와 Go-back-N');
o += book(27, '슬라이드 27–29', `<p><b>Retransmission (슬라이드 27).</b> sender는 timeout으로 loss를 알아챕니다. <b>어느 packet을</b> 다시 보낼까요? 먼저 error control window라는 개념을 알아야 합니다.</p>
<p><b>Error control window (슬라이드 28).</b> <b>보냈지만 아직 ack를 받지 못한 packet의 집합</b>입니다. 슬라이드의 예(색칠한 번호가 window):</p>
<table>
  <tr><th>때</th><th>window</th></tr>
  <tr><td>처음</td><td>1 2 <b>3 4 5 6 7</b> 8 9</td></tr>
  <tr><td>3의 ack를 받음</td><td>1 2 3 <b>4 5 6 7</b> 8 9</td></tr>
  <tr><td>8을 보냄</td><td>1 2 3 <b>4 5 6 7 8</b> 9</td></tr>
</table>
<p>최대 크기를 묶고 싶을 수 있습니다. 그것이 <b>window size</b>입니다. window가 꽉 차면 sender는 ack가 돌아올 때까지 <b>막힙니다</b>.</p>
<p><b>Go-back-N retransmission (슬라이드 29).</b> timeout이 나면 error control window <b>전체</b>를 다시 보냅니다. receiver는 <b>순서대로 온 packet만</b> 받습니다.</p>
<table>
  <tr><th>좋은 점</th><th>나쁜 점</th></tr>
  <tr><td>단순함</td><td>congestion을 보탤 수 있음</td></tr>
  <tr><td>receiver에 <b>buffer가 필요 없음</b></td><td>bandwidth를 낭비함</td></tr>
</table>
<p>TCP에서 씁니다.</p>
${note('슬라이드 29의 마지막 줄 "if packet loss rate is p, and"는 문장이 끊겨 있습니다. 뒤에 식이 이어졌을 것으로 보이지만 받은 PDF와 원본 그림에 남아 있지 않아 이 노트에 옮기지 못했습니다.')}`);
o += why({ t: '멀쩡히 간 것까지 왜 다시 보내나', q: '3번 하나를 잃었을 뿐인데 go-back-N은 4, 5, 6, 7번까지 다시 보냅니다. 그 packet들은 receiver에 이미 닿았을 수 있습니다. 왜 이런 낭비를 받아들였을까?',
 h: `<p>receiver를 <b>아무것도 기억하지 않아도 되게</b> 만들려는 것입니다. go-back-N의 receiver가 아는 것은 숫자 하나, "다음에 받을 번호"뿐입니다. 그 번호가 오면 위로 넘기고 하나 늘립니다. 다른 번호가 오면 버립니다. buffer도 없고, 받은 것의 목록도 없고, 순서를 다시 맞추는 일도 없습니다. 3번이 빠진 뒤에 온 4–7번은 <b>버려졌으니</b>, sender가 window 전체를 다시 보내는 것은 낭비가 아니라 그 설계의 당연한 짝입니다.</p>
<p>sender 쪽도 단순합니다. "어느 것을 잃었나"를 따질 필요 없이 timer 하나만 있으면 됩니다. loss가 <b>드물다면</b> 이 거래는 좋습니다. 거의 늘 순서대로 오므로 buffer는 어차피 비어 있을 것이고, 가끔 window 하나를 통째로 다시 보내는 값은 작습니다. loss가 잦거나 window가 크면 달라집니다. 한 개를 잃을 때마다 window만큼을 다시 보내고, loss가 붐빔 때문이었다면 그 재전송이 붐빔을 더합니다(슬라이드의 "congestion을 보탤 수 있음"). 길고 빠른 link일수록 window가 커지므로 값도 커집니다.</p>`,
 fig: fig(260, [T(20, 22, '3을 잃었을 때 (window = 3–7)', { w: 1 }), T(20, 66, '처음 보냄', { s: 12, c: 'k', w: 1 }), ...[3, 4, 5, 6, 7].map((n, i) => n === 3 ? `<rect x="${170 + i * 64}" y="48" width="54" height="28" rx="4" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="4 3"/>` + M(197 + i * 64, 67, '3 ✕', { s: 12, c: 'r', w: 1 }) : cell(170 + i * 64, 48, 54, 28, 'k', String(n))), T(510, 66, '4–7은 닿았지만', { s: 11.5, c: 'k' }),
  T(20, 126, 'receiver', { s: 12, c: 'b', w: 1 }), B(170, 106, 150, 32, 'b', ['"3을 기다림"'], { s: 12 }), ...[4, 5, 6, 7].map((n, i) => `<g>${an('opacity', '0.9;0.9;0.15;0.15', 8, `0;${0.1 + i * 0.07};${0.15 + i * 0.07};1`)}${cell(350 + i * 44, 108, 38, 28, 'r', String(n))}</g>`), T(540, 126, '순서가 아니라 버림', { s: 11.5, c: 'r', w: 1 }),
  T(20, 186, 'timeout 뒤', { s: 12, c: 'g', w: 1 }), ...[3, 4, 5, 6, 7].map((n, i) => `<g>${an('opacity', '0;0;1;1', 8, `0;${0.5 + i * 0.07};${0.55 + i * 0.07};1`)}${cell(170 + i * 64, 168, 54, 28, 'g', String(n))}</g>`), T(510, 186, 'window 전체를 다시', { s: 11.5, c: 'g', w: 1 }),
  M(380, 226, 'receiver가 기억하는 것은 "다음에 받을 번호" 하나입니다', { s: 12, c: 'n', w: 1 }), M(380, 248, 'window의 번호는 슬라이드 28의 예이고, 장면은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '4–7이 버려지고, 뒤에 다섯 개가 다시 나갑니다.', true),
 think: ['window size가 1이면 go-back-N은 어떤 protocol이 될까요? 그때 "낭비"는 얼마입니까?', '슬라이드 28은 window가 꽉 차면 sender가 막힌다고 합니다. error control을 위한 이 장치가 13장의 flow control에도 쓰일 수 있는 까닭은 무엇일까요?'],
 basis: `window의 정의와 예는 ${sd(28)}에(색칠은 원본 그림으로 확인했습니다), go-back-N의 규칙과 득실은 ${sd(29)}에 있습니다. receiver가 숫자 하나만 기억한다는 설명과 loss가 드물 때 좋은 거래라는 판단은 <b>이 노트의 풀이</b>이고, receiver가 기억할 것이 하나(rcv_base)라는 점은 Kurose 강의 슬라이드 3.4의 "Go-Back-N: receiver"에 있습니다.` });
o += trade({ t: 'bandwidth를 내주고 receiver를 비운다', lack: 'receiver의 <b>buffer</b>와 양쪽의 <b>단순함</b>', spare: 'bandwidth. loss가 드물면 가끔의 재전송은 견딜 만합니다', tech: 'receiver는 순서대로 온 것만 받고 나머지는 버립니다. sender는 timeout에 window 전체를 다시 보냅니다.', ne: 2, paid: '멀쩡히 간 packet의 <b>재전송</b>(bandwidth), 그리고 붐빌 때 <b>congestion을 보탬</b>',
 g: [['lack', 'receiver의 buffer', 70, 0], ['spare', '남는 bandwidth', 60, 35], ['paid', 'loss 하나에 다시 보내는 양', 8, 60]], note: '하나만 다시 보내기 → window 전체를 다시 보내기. 길이는 예시입니다.',
 h: '6장의 말로 <b>공간</b>(receiver의 buffer)을 아끼고 <b>bandwidth</b>를 치렀습니다. 다음 절의 selective retransmission은 이 거래를 뒤집습니다.',
 basis: `네 가지 득실은 ${sd(29)}에 있습니다. 공간과 bandwidth의 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"3번부터 다시 다 보내 주세요"', `<p>새집 현관이 좁아서 상자를 <b>쌓아 둘 자리가 없습니다</b>. 그래서 규칙이 단순합니다. 번호 순서대로 오는 상자만 안으로 들이고, 순서가 아닌 상자는 <b>돌려보냅니다</b>. 3번이 안 왔는데 4, 5, 6번이 오면 모두 돌려보냅니다. 옛집은 연락이 없으면 <b>3번부터 다시 전부</b> 싣습니다. 화물차는 같은 상자를 두 번 나르지만, 새집에는 임시로 쌓을 자리도, "무엇이 왔고 무엇이 안 왔나"를 적을 장부도 필요 없습니다.</p>
${fig(150, [B(40, 40, 170, 60, 'b', ['새집 현관', '쌓을 자리 없음'], { s: 12 }), ...[4, 5, 6].map((n, i) => `<rect x="${260 + i * 70}" y="52" width="54" height="36" rx="5" fill="#fde8e4" stroke="${C.r}" stroke-width="2">${an('x', `${260 + i * 70};${260 + i * 70};${480 + i * 70}`, 5, '0;0.4;1')}${an('opacity', '1;1;0.2', 5, '0;0.4;1')}</rect>`), B(570, 40, 150, 60, 'g', ['옛집', '3번부터 다시'], { s: 12 }), M(380, 126, '순서가 아닌 상자는 돌려보냅니다', { s: 11.5, c: 'r', w: 1 }), M(380, 144, '장부도 창고도 필요 없습니다', { s: 11.5, c: 'k' })], '상자 셋이 옛집 쪽으로 되돌아갑니다.', true)}`);
o += video({ t: '왜 window가 필요해졌나', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, 'window에 닿는 길을 <b>숫자</b>로 보입니다. 하나 보내고 기다리는 rdt3.0은 1 Gbps link, 전파 지연 15 ms, 8000 bit packet에서 sender가 바쁜 시간이 <b>0.00027</b>입니다. "protocol이 channel의 성능을 가로막는다." 그래서 <b>pipelining</b>, ack를 기다리지 않고 여러 개를 띄웁니다. 그 한 가지가 Go-Back-N입니다. window N, cumulative ACK, <b>가장 오래된 packet에만 timer</b>, timeout(n)이면 n과 그 뒤를 모두 다시 보냅니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.6절', 75, '같은 길을 "lock-step"(하나 보내고 기다림)에서 겹쳐 보내기로 갑니다. 그리고 window가 loss 복구를 <b>복잡하게</b> 만든다고 적습니다. 다시 보낸 segment를 window에 <b>또 세어야 하나?</b> 답은 "세지 않는다"입니다. 처음 것이 안 갔다면 이미 세었고, 갔다면 receiver가 duplicate를 곧 버리니 자리를 차지하지 않습니다.']],
 h: `<p><b>Keshav는 window를 error control의 것으로 소개합니다.</b> "보냈지만 ack를 못 받은 packet의 집합". Kurose는 <b>성능</b>에서 출발해 window에 닿고(stop-and-wait가 느려서), MIT 교재는 window를 주로 <b>flow control</b>의 것으로 다룹니다(받는 쪽이 감당할 양). 같은 window가 세 가지 일을 합니다. Keshav 13장이 그 둘째와 셋째입니다.</p>
<p>Kurose의 go-back-N에는 Keshav 슬라이드 29와 다른 점이 하나 있습니다. Keshav는 "receiver는 순서대로 온 packet만 받는다"고 못 박는데, Kurose는 순서가 아닌 packet을 <b>버리든 buffer에 두든 구현이 정할 일</b>이라고 적습니다. 어느 쪽이든 receiver가 보내는 것은 "순서대로 받은 가장 높은 번호"의 ACK입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "Performance of rdt3.0 (stop-and-wait)", "Pipelining: increased utilization", "Go-Back-N: sender", "Go-Back-N: receiver"를, MIT는 교재 7.5.6.4절(${skp(81)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC는 go-back-N을 쓰지 않습니다. receiver가 window 안의 PDU를 buffer에 두고 빠진 것만 다시 받습니다. window의 정의와 움직임은 여기에 있습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-5">📡 무선 5.5절 Window Operation</a>`, `"하나 보내고 기다리기"가 느리다는 문제를 LTE의 HARQ는 여러 개를 나란히 돌려서 풉니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a>`, `여러 개를 겹쳐 띄우는 원리는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절 Pipelining</a>`]);

/* ---------------- 12.10 ---------------- */
o += h2('s12-10', '12.10', 'Selective Retransmission — 잃은 것만 다시 보내기');
o += book(30, '슬라이드 30–32', `<p><b>Selective retransmission (슬라이드 30).</b> 어떻게든 <b>어느 packet을 잃었는지</b> 알아내어 그것만 다시 보냅니다. 어떻게 알아낼까요?</p>
<ul>
  <li>ack마다 받은 packet의 <b>bitmap</b>을 싣습니다. 예: cum_ack = 5, bitmap = 101 → 5와 7은 받았고 6은 못 받음. header의 자리를 낭비합니다.</li>
  <li>sender가 주기적으로 receiver에게 bitmap을 <b>물어봅니다</b>.</li>
  <li><b>fast retransmit</b>.</li>
</ul>
<p><b>Fast retransmit (슬라이드 31).</b> cumulative ack를 쓴다고 합시다. sender가 <b>같은 cumulative ack를 되풀이해</b> 받으면 packet을 잃었을 가능성이 큽니다. 1, 2, 3, 4, 5, 6을 보냈는데 ack가 1, 2, 3, 3, 3으로 옵니다. cumulative ack + 1 = <b>4</b>를 보냅니다. TCP에서 씁니다.</p>
<p><b>SMART (슬라이드 32).</b> ack가 cumulative sequence number를 싣고, 거기에 <b>그 ack를 일으킨 packet의 sequence number</b>도 싣습니다.</p>
<table>
  <tr><th>보낸 packet</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
  <tr><th>ack의 cumulative 번호</th><td>1</td><td>2</td><td>3</td><td>(잃음)</td><td>3</td><td>3</td><td>3</td></tr>
  <tr><th>ack를 일으킨 packet</th><td>1</td><td>2</td><td>3</td><td></td><td>5</td><td>6</td><td>7</td></tr>
</table>
<p>sender가 이것으로 <b>bitmap을 만듭니다</b>. <b>timer가 필요 없습니다!</b> 다시 보낸 packet마저 잃으면, cumulative ack가 늘었는지 주기적으로 확인합니다.</p>`);
o += why({ t: '번호 하나를 더 실었을 뿐인데', q: 'SMART는 ack에 "방금 받은 packet의 번호" 하나를 더 실었을 뿐입니다. 그것으로 어떻게 bitmap과 같은 정보를 얻고, timer까지 없앨 수 있을까?',
 h: `<p>정보가 <b>ack 하나</b>에 다 들어 있을 필요가 없기 때문입니다. bitmap은 ack마다 "지금까지 받은 것 전부"를 되풀이해 싣습니다. SMART는 ack마다 <b>새 소식 하나</b>("이번에 7번이 왔다")만 싣고, sender가 그 소식들을 <b>모아서</b> 그림을 맞춥니다. cumulative 번호는 3에 멈춰 있는데 "5가 왔다", "6이 왔다", "7이 왔다"가 차례로 오면, 4만 빠졌다는 것을 압니다. receiver가 bitmap을 만들어 보내는 대신 sender가 만듭니다. header에는 번호 하나의 자리만 듭니다.</p>
<p>timer가 필요 없다는 것도 같은 데서 나옵니다. loss를 알리는 것이 <b>시간</b>이 아니라 <b>뒤따라온 packet의 ack</b>입니다. 뒤의 packet이 닿아 ack가 돌아오는 순간, 기다림 없이 빠진 것을 압니다. RTT를 어림할 일이 없습니다(12.8절의 교훈). fast retransmit도 같은 생각의 더 거친 꼴입니다. 같은 cumulative ack의 되풀이는 "뒤의 것이 닿고 있다"는 뜻이지만, <b>어느 것이</b> 닿았는지는 말하지 않아 첫 빈틈 하나만 압니다. 이 방법들에도 12.7절의 한계는 남습니다. 뒤따르는 packet이 없으면 소식도 없습니다. 그래서 슬라이드의 마지막 줄이 "주기적으로 확인한다"를 남겨 둡니다.</p>`,
 fig: fig(270, [T(20, 22, 'sender가 ack를 모아 bitmap을 만든다', { w: 1 }), T(20, 62, '보낸 것', { s: 12, c: 'k', w: 1 }), ...[1, 2, 3, 4, 5, 6, 7].map((n, i) => n === 4 ? `<rect x="${150 + i * 70}" y="46" width="56" height="26" rx="4" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="4 3"/>` + M(178 + i * 70, 64, '4 ✕', { s: 12, c: 'r', w: 1 }) : cell(150 + i * 70, 46, 56, 26, 'k', String(n))),
  T(20, 112, '돌아온 ack', { s: 12, c: 'b', w: 1 }), T(20, 128, '(누적, 일으킨 것)', { s: 10.5, c: 'k' }), ...[[1, 1], [2, 2], [3, 3], null, [3, 5], [3, 6], [3, 7]].map((a, i) => a ? `<g>${an('opacity', '0.1;0.1;1;1', 8, `0;${0.05 + i * 0.09};${0.1 + i * 0.09};1`)}${B(150 + i * 70, 98, 56, 30, i > 3 ? 'o' : 'b', ['(' + a[0] + ', ' + a[1] + ')'], { s: 12 })}</g>` : ''),
  T(20, 182, 'sender의 bitmap', { s: 12, c: 'g', w: 1 }), ...[1, 2, 3, 4, 5, 6, 7].map((n, i) => n === 4 ? `<rect x="${150 + i * 70}" y="164" width="56" height="28" rx="4" fill="${C.r}" opacity="0.2">${an('opacity', '0.2;0.2;1;1', 8, '0;0.7;0.78;1')}</rect>` + M(178 + i * 70, 183, '없음', { s: 12, c: 'n', w: 1 }) : `<g>${an('opacity', '0.1;0.1;1;1', 8, `0;${0.05 + i * 0.09};${0.1 + i * 0.09};1`)}${cell(150 + i * 70, 164, 56, 28, 'g', '받음')}</g>`),
  M(380, 226, '누적 번호는 3에 멈췄는데 5, 6, 7이 왔다고 합니다 → 4만 빠졌습니다', { s: 12, c: 'n', w: 1 }), M(380, 250, '슬라이드 32의 예(1234567 / 123 333 / 123 567)를 그림으로 옮겼습니다', { s: 11, c: 'k' })], 'ack가 하나씩 돌아오며 아래 bitmap이 채워지고, 끝에 4번 칸이 빨갛게 켜집니다.', true),
 think: ['fast retransmit에서 같은 ack가 한 번 되풀이됐을 때 바로 다시 보내지 않고 몇 번을 기다리는 까닭은 무엇일까요? 12.2절의 어느 error와 헷갈릴 수 있을까요?', 'selective retransmission을 하려면 receiver에 무엇이 있어야 합니까? 12.9절의 go-back-N이 아낀 것과 견줘 보세요.'],
 basis: `세 가지 알아내는 방법과 bitmap의 예는 ${sd(30)}에, fast retransmit의 예는 ${sd(31)}에, SMART의 예와 "No need for timers!"는 ${sd(32)}에 있습니다. "새 소식 하나씩을 sender가 모은다"는 설명과 timer가 필요 없는 까닭은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'state와 header를 내주고 bandwidth를 아낀다', lack: '<b>bandwidth</b>. go-back-N은 하나를 잃을 때마다 window만큼을 다시 보냅니다', spare: 'receiver의 memory와 header의 자리', tech: 'receiver가 순서가 아닌 packet도 <b>buffer에 두고</b>, 무엇을 받았는지 ack에 실어 알립니다. sender는 빠진 것만 다시 보냅니다.', ne: 2, paid: 'receiver의 <b>buffer</b>와 순서 맞추기, ack의 <b>header 자리</b>(bitmap이면 많이, SMART면 번호 하나), 양쪽의 <b>복잡함</b>',
 g: [['lack', 'loss 하나에 다시 보내는 양', 80, 12], ['spare', 'receiver의 memory', 20, 70], ['paid', 'ack에 싣는 정보', 8, 40]], note: 'go-back-N → selective retransmission. 길이는 예시입니다.',
 h: '12.9절의 거래를 뒤집었습니다. bandwidth가 귀하거나(무선), window가 커서 통째로 다시 보내기가 비쌀 때(길고 빠른 link) 이쪽이 낫습니다. memory가 싸질수록 이쪽으로 기웁니다.',
 basis: `"bitmap은 header의 자리를 낭비한다"는 ${sd(30)}에, go-back-N의 "bandwidth를 낭비한다"는 ${sd(29)}에 있습니다. 어느 때 어느 쪽이 나은가는 <b>이 노트의 풀이</b>입니다.` });
o += ana('"4번만 다시 보내 주세요"', `<p>이번 새집에는 <b>창고</b>가 있습니다. 4번이 안 왔어도 5, 6, 7번을 창고에 받아 둡니다. 그리고 상자를 받을 때마다 문자를 보냅니다. "<b>3번까지 다 받았고, 방금 5번이 왔어요.</b>" "3번까지 다 받았고, 방금 6번이 왔어요." 옛집은 이 문자들을 벽의 표에 표시합니다. 5, 6, 7에 동그라미가 쳐지고 4만 비어 있습니다. 며칠을 기다려 볼 것도 없이 <b>4번만</b> 다시 보냅니다. 값은 창고와, 문자에 한마디를 더 적는 수고입니다.</p>
${fig(150, [...[1, 2, 3, 4, 5, 6, 7].map((n, i) => `<circle cx="${110 + i * 78}" cy="64" r="22" fill="${n === 4 ? '#fde8e4' : '#eaf6ee'}" stroke="${n === 4 ? C.r : C.g}" stroke-width="2.5">${n === 4 ? an('stroke-width', '2;5;2', 2) : an('opacity', '0.2;0.2;1;1', 6, `0;${0.05 + i * 0.1};${0.12 + i * 0.1};1`)}</circle>` + M(110 + i * 78, 69, String(n), { c: n === 4 ? 'r' : 'g', w: 1 })), M(380, 114, '옛집 벽의 표. 문자가 올 때마다 동그라미를 칩니다', { s: 11.5, c: 'k' }), M(380, 136, '4만 비었습니다. 4번만 다시 보냅니다', { s: 12, c: 'r', w: 1 })], '동그라미가 차례로 켜지고 4번만 깜박입니다.', true)}`);
o += video({ t: 'selective repeat와 fast retransmit', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, '<b>selective repeat</b>를 go-back-N 옆에 놓습니다. receiver가 제대로 받은 packet을 <b>하나하나 따로 ack</b>하고, 순서를 맞춰 위로 넘기려고 buffer에 둡니다. sender는 ack를 못 받은 packet <b>하나마다 timer</b>를 두고 그 packet만 다시 보냅니다.'], ['3.5', 'Connection-oriented Transport: TCP', TCPV, '<b>TCP fast retransmit</b>: 같은 data에 대한 ACK를 <b>세 번 더</b> 받으면("triple duplicate ACKs") 번호가 가장 작은 미확인 segment를 timeout을 기다리지 않고 다시 보냅니다. 이유도 적습니다. duplicate ACK 셋은 빠진 segment <b>뒤의 segment 셋이 닿았다</b>는 뜻이니 그 segment는 잃었을 가능성이 큽니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.6.4절', 81, 'window를 쓸 때 잃은 segment를 되찾는 두 길을 듭니다. segment마다 보낸 시각을 적어 두고 round-trip time이 지나면 다시 보내거나, 받는 쪽이 <b>번호가 더 높은 segment 여럿이 온 것을 보고</b> NAK를 보냅니다. 뒤의 것은 시간이 아니라 도착한 수로 판단합니다.']],
 h: `<p><b>누가 loss를 판단하는가.</b> 세 자료에 네 가지 방식이 나옵니다. Kurose의 selective repeat는 <b>sender의 timer</b>(packet마다)가, MIT 교재의 NAK는 <b>receiver</b>가, fast retransmit과 Keshav의 SMART는 <b>sender가 ack의 내용을 보고</b> 판단합니다. 뒤의 둘이 timer를 가장 덜 씁니다. Keshav가 SMART에 "timer가 필요 없다!"는 느낌표를 붙인 까닭이고, 12.8절의 교훈을 따르는 길입니다.</p>
<p>Kurose는 fast retransmit의 문턱을 <b>셋</b>으로 적습니다. Keshav 슬라이드 31의 예(1, 2, 3, 3, 3)에서는 같은 ack가 두 번 되풀이된 뒤에 4를 보내고, 문턱이 몇인지는 적지 않습니다. 문턱을 두는 까닭은 위 생각거리의 답입니다. 순서가 조금 뒤바뀌었을 뿐인 경우(reordering)와 가리려는 것입니다(이 문장은 이 노트의 풀이). SMART라는 이름은 Kurose와 MIT 자료에 나오지 않습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "Selective repeat", "Selective repeat: sender and receiver"와 3.5의 "TCP fast retransmit"을, MIT는 교재 7.5.6.4절(${skp(81)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC AM이 selective retransmission입니다. STATUS PDU가 "여기까지 받음"(ACK_SN)과 빠진 SN들을 함께 싣고, sender는 NACK된 것만 다시 보냅니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-2">📡 무선 5.4.2절 Status Reporting</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-3">📡 5.4.3절 Retransmission</a>`, `"sender가 receiver에게 상태를 물어본다"(슬라이드 30의 둘째 방법)는 RLC의 polling입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절 Polling</a>`, `bitmap을 싣는 방식은 PDCP의 status report에 있습니다. 첫 빠진 번호(FMS)와 그 뒤의 bitmap을 보냅니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-6-3">📡 무선 4.6.3절</a>`]);
export const PB = o;
