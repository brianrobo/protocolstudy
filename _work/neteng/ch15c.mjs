import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K34 = ['3.4', 'Principles of Reliable Data Transfer', ['nyUHUtmxWg0', 'vxgH6r-II2Q']];

/* ---------------- 15.11 ---------------- */
o += h2('s15-11', '15.11', 'AAL — Cell 위에 Packet을 얹는 층');
o += book(28, '슬라이드 28–33', `<p><b>AAL (슬라이드 28).</b> 원래는 "<b>stack의 나머지</b>"를 주기로 돼 있었습니다. 뒤로 물러났습니다(scaled back). 판은 넷입니다. 1, 2, 3/4, 5. 실제로 중요한 것은 <b>1, 3/4, 5</b>뿐입니다.</p>
<table>
  <tr><th>AAL</th><th>무엇을 위한 것</th><th>어떻게</th></tr>
  <tr><td><b>AAL 1</b> (슬라이드 29)</td><td>synchronous app</td><td>timestamp와 clocking을 줍니다. sequencing. 언제나 CBR. data byte 안에 FEC.</td></tr>
  <tr><td><b>AAL 3/4</b> (슬라이드 30–31)</td><td>data traffic(<b>telco의 눈으로 본!</b>)</td><td>먼저 encapsulated protocol data unit(EPDU, common part convergence sublayer-protocol data unit CPCS-PDU)를 만듭니다. 다음에 그것을 fragment하고 ATM header를 붙입니다. error detection, segmentation, reassembly. EPDU마다 header와 trailer가 있고, <b>거기에 더해 cell마다 header</b>가 있습니다!</td></tr>
  <tr><td><b>AAL 5</b> (슬라이드 32–33)</td><td></td><td><b>layering을 어기지만 효율적</b>입니다. header 안의 bit 하나가 frame의 끝을 표시합니다.</td></tr>
</table>
<p><b>AAL 3/4의 format (슬라이드 31, 그림).</b></p>
<table>
  <tr><th>단위</th><th>field (bit 수)</th></tr>
  <tr><td>frame header</td><td>CPI (8) · Btag (8) · BASize (16)</td></tr>
  <tr><td>frame trailer</td><td>PAD (0–24) · AL (8) · Etag (8) · Length (16)</td></tr>
  <tr><td>cell마다</td><td>TYPE (2 bits) · SEQUENCE # (4 bits) · MID (10 bits) · DATA (44 bytes) · LENGTH (6 bits) · CRC (10 bits)</td></tr>
</table>
<p><b>AAL5의 frame format (슬라이드 33, 그림).</b> DATA (&lt; 64 Kbytes) · PAD (0–47 bytes) · UU (8) · CPI (8) · LENGTH (16) · CRC (32).</p>
${note('슬라이드 30, 31, 33의 그림은 원본으로 읽었습니다. 슬라이드 30의 그림은 DATA에 AAL3/4 frame header와 trailer를 붙여 EPDU를 만들고, 그것을 잘라 조각마다 ATM header와 H, T(AAL3/4 cell header, cell trailer)를 붙이는 모습입니다. AAL 2는 슬라이드에 이름만 있습니다. AAL 5의 칸에 "무엇을 위한 것"이 비어 있는 것은 슬라이드에 적혀 있지 않기 때문입니다.')}
<p><b>overhead를 셈해 보기.</b> 이 문단은 <b>이 노트의 계산</b>입니다. ATM cell은 header 5 byte와 payload 48 byte입니다(이 두 숫자는 이 장의 슬라이드에 없는 이 노트의 덧붙임입니다). AAL 3/4는 cell마다 2 + 4 + 10 + 6 + 10 = 32 bit = 4 byte를 쓰니 data는 44 byte이고(그림의 "44 bytes"와 맞습니다), frame마다 header 4 byte와 trailer 4 byte가 더 붙습니다. AAL5는 cell마다 쓰는 것이 없고 frame마다 trailer 8 byte뿐입니다. 1500 byte의 packet 하나를 싣는다면 다음과 같습니다.</p>
<table>
  <tr><th></th><th>frame에 붙는 것</th><th>cell 하나의 data</th><th>필요한 cell</th></tr>
  <tr><td>AAL 3/4</td><td>4 + 4 = 8 byte → 1508 byte</td><td>44 byte</td><td>1508 ÷ 44 → <b>35개</b></td></tr>
  <tr><td>AAL 5</td><td>8 byte → 1508 byte, 48의 배수로 채워 1536 byte</td><td>48 byte</td><td>1536 ÷ 48 = <b>32개</b></td></tr>
</table>`);
o += why({ t: '"layering을 어긴다"가 왜 칭찬처럼 적혔나', q: 'AAL 3/4는 층을 깔끔하게 지킵니다. AAL이 필요한 것(어느 packet의 몇째 조각인지, 조각이 온전한지)을 모두 AAL의 header에 적습니다. AAL 5는 "layering을 어기지만 효율적"이라고 적혀 있습니다. 무엇을 어겼고, 왜 그것이 이겼을까?',
 h: `<p>AAL 5는 <b>자기 일에 필요한 표시를 아래층(ATM)의 header에 적었습니다</b>. packet을 cell로 잘라 보낼 때 receiver가 알아야 할 가장 중요한 것은 "어디가 packet의 끝인가"입니다. AAL 3/4는 cell마다 TYPE 2 bit(처음, 가운데, 끝)를 AAL의 header에 넣었고, 그 김에 sequence number, 여러 packet의 cell이 섞일 때 가르는 MID, cell마다의 CRC까지 넣어 4 byte를 썼습니다. AAL 5는 묻습니다. 이 가운데 정말 필요한 것이 무엇인가? 한 VC 위에서는 cell의 순서가 바뀌지 않습니다(15.10절의 in-sequence). 그러니 sequence number가 없어도 되고, packet을 하나씩 차례로 보내면 MID도 없어도 됩니다. error는 packet 전체에 CRC 32 bit 하나를 걸면 cell마다 10 bit씩 거는 것보다 잘 잡습니다. 남는 것은 "끝"의 표시 하나이고, 그것은 <b>ATM cell header에 있는 bit 하나</b>를 빌려 씁니다.</p>
<p>층의 눈으로 보면 이것은 반칙입니다. ATM layer의 header는 ATM layer의 것이고, 위층이 그 bit에 뜻을 실으면 두 층이 서로를 알아야 합니다. 그러나 값은 큽니다. cell마다 4 byte(48의 8%)가 통째로 돌아왔습니다. 위의 셈으로 packet 하나에 cell 셋이 줄었습니다. 슬라이드 30의 "telco의 눈으로 본!"이 까닭을 귀띔합니다. AAL 3/4는 전화 회사가 data를 상상하며 온갖 경우에 대비해 만든 것이고, AAL 5는 실제로 data를 보내던 computer 쪽이 "흔한 경우 하나"에 맞춰 다시 만든 것입니다. 6.6절의 common case입니다.</p>`,
 fig: fig(270, [T(20, 22, '같은 packet을 cell에 싣는 두 방법', { w: 1 }), T(20, 56, 'AAL 3/4', { s: 12.5, c: 'o', w: 1 }), ...[0, 1, 2, 3].map(i => { const x = 110 + i * 158; return `<g><rect x="${x}" y="40" width="26" height="30" fill="${C.k}"/><rect x="${x + 26}" y="40" width="12" height="30" fill="${C.r}">${an('opacity', '0.4;1;0.4', 2)}</rect><rect x="${x + 38}" y="40" width="88" height="30" fill="${C.b}" opacity="0.8"/><rect x="${x + 126}" y="40" width="12" height="30" fill="${C.r}">${an('opacity', '0.4;1;0.4', 2)}</rect></g>` }), T(110, 88, '검정: ATM header (5 byte) · 빨강: cell마다 AAL header와 trailer (2 + 2 byte) · 파랑: data 44 byte', { s: 11, c: 'k' }),
  T(20, 136, 'AAL 5', { s: 12.5, c: 'g', w: 1 }), ...[0, 1, 2, 3].map(i => { const x = 110 + i * 158; return `<g><rect x="${x}" y="120" width="26" height="30" fill="${C.k}"/>${i === 3 ? `<rect x="${x + 16}" y="120" width="10" height="30" fill="${C.g}">${an('opacity', '0.3;1;0.3', 1.5)}</rect>` : ''}<rect x="${x + 26}" y="120" width="${i === 3 ? 84 : 112}" height="30" fill="${C.b}" opacity="0.8"/>${i === 3 ? `<rect x="${x + 110}" y="120" width="28" height="30" fill="${C.p}"/>` : ''}</g>` }), T(110, 168, '검정: ATM header · 파랑: data 48 byte · 보라: 마지막 cell의 trailer 8 byte (LENGTH, CRC 32)', { s: 11, c: 'k' }), T(110, 186, '초록: 마지막 cell의 ATM header 안에서 "frame의 끝"을 알리는 bit 하나', { s: 11, c: 'g', w: 1 }),
  M(380, 222, 'AAL 3/4는 cell마다 값을 치르고, AAL 5는 packet마다 한 번 치릅니다', { s: 12, c: 'n', w: 1 }), M(380, 244, '칸의 크기는 슬라이드 31, 33의 그림에서 가져왔고 5 byte의 ATM header는 이 노트의 덧붙임입니다. 너비는 비례가 아닙니다', { s: 11, c: 'k' })], '위에서는 cell마다 빨간 칸이, 아래에서는 마지막 cell의 초록 bit 하나만 깜박입니다.', true),
 think: ['AAL 5에서는 한 VC 위에 두 packet의 cell을 섞어 보낼 수 없습니다(MID가 없으니). 이것은 얼마나 큰 제약일까요? 섞고 싶으면 무엇을 따로 세우면 됩니까?', 'AAL 5에서 cell 하나를 잃으면 CRC가 틀려 packet 전체를 버립니다. 15.6절의 fragmentation이 해로운 까닭과 같은 꼴입니다. switch가 cell을 버려야 한다면 어느 cell을 버리는 것이 덜 해로울까요? (9.11–9.12절의 packet drop을 cell에 대어 생각해 보세요.)'],
 basis: `AAL의 취지와 네 판은 ${sd(28)}에, AAL 1은 ${sd(29)}에, AAL 3/4는 ${sd(30)}, ${sd(31)}에, AAL 5의 두 줄은 ${sd(32)}에, format은 ${sd(31)}, ${sd(33)}의 그림에 있습니다. "어긴 것"이 ATM header의 bit라는 풀이, 무엇이 왜 없어도 되는지의 설명, cell 수의 계산은 <b>이 노트의 풀이와 계산</b>입니다.` });
o += trade({ t: '층의 깔끔함을 내주고 cell마다 4 byte를 되찾는다', lack: '<b>cell의 payload</b>. 48 byte뿐인데 AAL 3/4는 그 가운데 4 byte를 cell마다 씁니다', spare: 'ATM cell header에 남는 bit 하나, 그리고 "한 VC에서는 순서가 지켜지고 packet을 하나씩 보낸다"는 사정', tech: 'cell마다의 AAL header를 없애고, frame의 끝을 ATM header의 bit로 알리고, frame 전체에 CRC 하나를 겁니다(AAL 5).', ne: 6, paid: '<b>layering</b>(AAL이 ATM header를 알아야 함), 한 VC에 여러 packet을 섞어 보내는 능력, cell 하나의 loss가 frame 전체의 loss가 되는 것',
 g: [['lack', 'cell마다의 overhead', 80, 5], ['spare', '층 사이의 독립', 90, 55], ['paid', '할 수 있는 일의 가짓수', 85, 40]], note: 'AAL 3/4 → AAL 5. 길이는 예시입니다.',
 h: '6.6절의 common case 최적화입니다. 드문 경우(cell이 섞임, 순서가 바뀜)에 대비한 장치를 걷어 내고 흔한 경우에 맞췄습니다. 슬라이드의 한 줄 "violates layering, but efficient"가 맞바꿈의 양쪽입니다.',
 basis: `AAL 3/4의 cell마다 header와 AAL 5의 "violates layering, but efficient"는 ${sd(31)}, ${sd(32)}에 있습니다. 6.6절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('작은 화차에 긴 화물을 나눠 싣기', `<p>이 철도의 화차는 모두 작고 크기가 같습니다. 긴 강관은 잘라서 여러 화차에 나눠 실어야 합니다. 옛 규정은 꼼꼼했습니다. 조각마다 "몇째 조각, 누구의 화물, 이 조각의 무게"를 적은 <b>꼬리표</b>를 답니다. 꼬리표가 화차 자리의 한 귀퉁이를 차지합니다. 새 규정은 묻습니다. 한 선로에서는 화차의 순서가 바뀌지 않는데 번호가 왜 필요한가? 그래서 꼬리표를 없애고, <b>마지막 화차의 문짝에 빨간 깃발</b> 하나를 꽂습니다. 문짝은 원래 철도의 것이고 화주가 손댈 자리가 아니지만, 그 깃발 하나로 화차마다 한 귀퉁이씩이 돌아왔습니다. 전체 길이와 검사표는 마지막 화차에 한 번만 넣습니다.</p>
${fig(130, [...[0, 1, 2, 3, 4].map(i => `<g><rect x="${90 + i * 120}" y="44" width="104" height="36" rx="4" fill="${C.b}" opacity="0.85"/>${i === 4 ? `<rect x="${90 + i * 120 + 100}" y="26" width="4" height="30" fill="${C.k}"/><path d="M ${194 + i * 120} 26 L ${216 + i * 120} 33 L ${194 + i * 120} 40 Z" fill="${C.r}">${an('opacity', '0.3;1;0.3', 1.5)}</path>` : ''}</g>`), ln(60, 86, 720, 86, C.k, 2), M(380, 112, '꼬리표 없이, 마지막 화차의 깃발 하나로 끝을 알립니다', { s: 12, c: 'n', w: 1 })], '마지막 화차의 빨간 깃발이 깜박입니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> AAL은 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다.</p><p>가까운 것은 MIT 교재 7.5.4절(${skp(73)})입니다. 긴 message를 segment로 나누고 받는 쪽에서 합치는 일을 적는데, segment마다 "어느 message의 몇째"라는 표시를 붙이고 받는 쪽은 buffer와 checklist를 둔다고 합니다. 순서가 바뀌고 여러 message가 섞여 오는 datagram network에 맞춘 방식이고, AAL 3/4의 MID와 sequence number가 하는 일과 같습니다. AAL 5가 그것들을 뺄 수 있었던 것은 아래가 순서를 지켜 주는 virtual circuit이기 때문입니다. 아래층이 무엇을 해 주느냐에 따라 위층의 header가 달라진다는 것을 두 방식을 나란히 놓으면 볼 수 있습니다(이 견줌은 <b>이 노트의 풀이</b>입니다).</p>`);
o += lte([`LTE의 RLC도 packet을 무선 자원의 크기에 맞춰 나누고 합칩니다. 조각의 경계는 header의 표시로 알립니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-8">📡 무선 5.8절 RLC PDU Formats</a>`, `흔한 경우에 맞추는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절 Locality와 Common Case</a>`, `무엇을, 언제 버릴지 고르는 일. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-11">🧭 9.11절</a> · <a class="xlink to-neteng" href="ch09-scheduling.html#s9-12">🧭 9.12절</a>`, `CRC. <a class="xlink to-neteng" href="ch12-error-control.html#s12-1">🧭 12.1절</a>`]);

/* ---------------- 15.12 ---------------- */
o += h2('s15-12', '15.12', 'SSCOP — Ack 없이, 물어서 확인하는 Transport');
o += book(34, '슬라이드 34', `<p><b>SSCOP (슬라이드 34).</b></p>
<ul>
  <li><b>signaling message를 위한 reliable transport</b>입니다.</li>
  <li>기능은 TCP와 비슷합니다. error control(아래에 적음), flow control(<b>static window</b>).</li>
  <li>packet의 종류는 넷입니다. <b>sequenced data / poll / stat / ustat</b>.</li>
  <li><b>ack이 없습니다!</b></li>
  <li><b>sender가 poll하고, receiver가 status를 보냅니다.</b> status에는 cumulative ack과 window size가 들어 있습니다.</li>
  <li>순서가 어긋나면 receiver가 <b>unsolicited status</b>(ustat)를 보냅니다.</li>
  <li>핵심 변수는 <b>poll interval</b>입니다.</li>
</ul>`);
o += why({ t: 'ack을 없애고 왜 물어보나', q: '12장에서 본 모든 방식은 receiver가 packet을 받으면 ack을 보냅니다. SSCOP는 "ack이 없다!"고 적고, 대신 sender가 가끔 poll을 보내 묻습니다. 물을 때까지 receiver는 가만히 있습니다. 무엇이 나아질까?',
 h: `<p><b>확인의 빈도를 sender가 정하게</b> 됩니다. ack 방식에서는 data의 rate가 곧 ack의 rate입니다. packet 천 개를 보내면 ack이 천 개쯤 돌아오고, 그 대부분은 "잘 받았다"는 뻔한 소식입니다. receiver는 packet마다 ack을 만들어야 하고 sender는 그것을 다 읽어야 합니다. SSCOP에서는 sender가 "지금 상태를 알려 달라"(poll)고 할 때만 receiver가 답합니다. 그 답(stat)은 packet 하나에 대한 것이 아니라 <b>지금까지의 상태 전체</b>입니다. 어디까지 빠짐없이 받았고(cumulative ack), 무엇이 비었고, 얼마를 더 받을 수 있는지(window).</p>
<p>이 꼴에는 좋은 점이 둘 더 있습니다. 첫째, stat 하나를 잃어도 탈이 없습니다. 다음 stat이 상태 전체를 다시 실어 오니까요. ack마다 다른 것을 알리는 방식보다 잃음에 무딥니다(6.10절의 soft state와 같은 생각). 둘째, receiver가 단순해집니다. timer도 ack의 꾀도 없습니다. 그러면 loss를 늦게 아는 것이 값입니다. poll을 드물게 하면 구멍이 났는데도 다음 poll까지 모릅니다. 그래서 <b>ustat</b>이 있습니다. 순서가 어긋난 것(구멍)을 보면 receiver가 묻지 않아도 바로 알립니다. 12.7절의 NACK입니다. 평소의 확인은 느긋하게, 탈이 났을 때만 바로. 그리고 느긋함의 정도가 슬라이드의 마지막 줄 poll interval입니다. 짧으면 overhead가 늘고 길면 회복이 늦습니다.</p>`,
 fig: seq('SSCOP: 물을 때만 답하고, 구멍이 나면 바로 알린다', [['sender', 'b'], ['receiver', 'g']], [[0, 1, 'data 1, 2, 3 (ack 없음)', 'b'], [0, 1, 'poll', 'o'], [1, 0, 'stat: 3까지 받음, window 8', 'g', 1], [0, 1, 'data 4 ✕ (잃음)', 'k', 1], [0, 1, 'data 5', 'b'], [1, 0, 'ustat: 4가 비었음', 'r', 1], [0, 1, 'data 4 다시 보냄', 'b']], '평소에는 poll에만 답하고, 순서가 어긋나면 묻지 않아도 ustat을 보냅니다. 순서와 숫자는 슬라이드 34의 글을 이 노트가 그린 것입니다.', { dur: 11, left: 170 }),
 think: ['flow control이 "static window"입니다. TCP처럼 dynamic window를 쓰지 않는 까닭은 무엇일까요? SSCOP가 나르는 것이 무엇이고(signaling message), 그것이 다니는 길이 어떤 길인지 생각해 보세요.', 'poll 자체를 잃으면 어떻게 됩니까? stat을 잃으면? 두 경우 모두 sender가 할 일이 같다는 것을 확인해 보세요.'],
 basis: `일곱 줄이 모두 ${sd(34)}에 있습니다. ack의 rate와 data의 rate, stat이 상태 전체라 잃음에 무디다는 것, ustat을 NACK으로 읽은 것, poll interval의 맞바꿈은 <b>이 노트의 풀이</b>입니다.` });
o += ana('도착 확인 전화', `<p>화물을 날마다 수십 편 보내는 공장이 있습니다. 편마다 "받았음" 엽서를 받으면 엽서를 읽는 것이 일이 됩니다. 그래서 규칙을 바꿉니다. 공장이 <b>하루에 한 번 전화</b>를 겁니다. "지금까지 어디까지 받았습니까? 창고는 얼마나 비었습니까?" 창고는 장부를 보고 한 번에 답합니다. 어제 전화가 끊겼어도 오늘의 답이 다 덮습니다. 다만 한 가지 예외가 있습니다. 창고에 7번 화물이 왔는데 6번이 없으면, 전화를 기다리지 않고 창고가 <b>먼저</b> 겁니다. "6번이 안 왔습니다."</p>
${fig(130, [B(60, 36, 150, 50, 'b', ['공장'], { s: 12 }), B(550, 36, 150, 50, 'g', ['창고'], { s: 12 }), ln(210, 50, 550, 50, C.z, 1.5), ln(210, 74, 550, 74, C.z, 1.5), dot('o', '216;544;216', '50', 5), M(380, 42, '하루 한 번: "어디까지 받았나?"', { s: 11, c: 'o', w: 1 }), `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.55;0.6;0.9;1')}${M(380, 94, '창고가 먼저: "6번이 안 왔습니다"', { s: 11.5, c: 'r', w: 1 })}</g>`, M(380, 118, '평소의 확인은 느긋하게, 탈이 났을 때만 바로', { s: 12, c: 'n', w: 1 })], '주황 점이 천천히 오가고, 가끔 붉은 알림이 켜집니다.', true)}`);
o += video({ t: '강의의 protocol은 모두 ack으로 돈다', k: [[...K34, 'reliable data transfer를 한 걸음씩 짓습니다. 그 모든 판에서 receiver는 packet을 받을 때마다 답합니다. Go-Back-N은 <b>cumulative ACK</b>(ACK(n)은 n까지 모두 받았다는 뜻)을, Selective Repeat는 옳게 받은 packet을 <b>하나하나 따로</b> ack합니다. sender는 ack을 받아 window를 밀고, 안 오면 timer로 다시 보냅니다.']],
 h: `<p><b>SSCOP는 Kurose가 지어 올린 틀에서 한 칸을 뒤집은 것입니다.</b> Kurose의 protocol에서 "언제 확인을 보낼지"는 receiver가 정합니다(받을 때마다). SSCOP에서는 sender가 정합니다(poll할 때). 확인에 담긴 것은 같습니다. SSCOP의 stat에 든 cumulative ack은 Go-Back-N의 그것이고, 빈 곳을 알리는 것은 Selective Repeat가 하나하나 ack하는 것과 같은 정보를 뒤집어 적은 것입니다.</p>
<p>poll, stat, ustat이라는 방식 자체는 이 노트가 읽은 Kurose 강의 슬라이드와 MIT 교재 7.5절에 나오지 않습니다. 이 방식을 그대로 볼 수 있는 곳은 뜻밖에 LTE입니다(📚 블록). 무선 5.4절의 RLC AM이 sender의 poll과 receiver의 STATUS로 돕니다.</p>`,
 basis: `Kurose 강의 슬라이드 3.4의 "Go-Back-N: sender", "Selective repeat" 장을 읽고 적었습니다. MIT 6.033 교재 7장에는 SSCOP가 나오지 않습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC AM이 같은 꼴입니다. sender가 header의 poll bit로 묻습니다(정해진 수의 PDU나 byte를 보냈을 때 등). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절 Polling</a>`, `receiver는 STATUS PDU 하나에 "어디까지 받았고 무엇이 빠졌는지"를 다 실어 답합니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-2">📡 무선 5.4.2절 Status Reporting</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-8">📡 무선 5.8절의 STATUS PDU</a>`, `NACK과 timeout. <a class="xlink to-neteng" href="ch12-error-control.html#s12-7">🧭 12.7절</a> · selective retransmission <a class="xlink to-neteng" href="ch12-error-control.html#s12-10">🧭 12.10절</a>`, `SSCOP가 나르는 것(Q.2931의 signaling message). <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-9">🧭 14.9절</a>`]);

/* ---------------- 15.13 ---------------- */
o += h2('s15-13', '15.13', 'IP-over-ATM ① — Broadcast가 없는 곳에서 IP 돌리기');
o += book(35, '슬라이드 35–40', `<p><b>IP-over-ATM (슬라이드 35).</b> 핵심 생각: <b>ATM을 link-level technology로 다룹니다</b>. routing과 QoS의 면은 무시합니다. 핵심 문제는 셋입니다.</p>
<ul>
  <li>ATM은 connection-oriented이고 IP는 아닙니다.</li>
  <li>addressing scheme이 다릅니다.</li>
  <li>ATM LAN은 point-to-point인데 IP는 <b>broadcast를 가정</b>합니다.</li>
</ul>
<p>기본 기술은 넷입니다. IP를 ATM에 encapsulate하기, IP address를 ATM address로 resolve하기, ATM에 기댄 IP subnet 만들기, multicast group을 ATM에 map하기.</p>
<table>
  <tr><th>문제</th><th>풀이</th></tr>
  <tr><td><b>encapsulation</b> (슬라이드 36)</td><td>IP packet의 data 부분을 AAL5 frame에 넣기: 양 끝이 AAL5를 이해할 때만 통합니다. 그 대신 <b>IP packet 전체</b>를 AAL5 frame에 넣습니다. 일반적인 풀이는 multiprotocol encapsulation을 허락합니다.</td></tr>
  <tr><td><b>address resolution</b> (슬라이드 37)</td><td>ARP 같은 것이 필요한데 <b>broadcast를 쓸 수 없습니다</b>. ATM host 하나를 <b>ARP server</b>로 정합니다. Inverse ARP가 database를 저절로 만듭니다.</td></tr>
  <tr><td><b>ATM-based IP subnet</b> (슬라이드 38)</td><td>IP는 subnet 안에서는 bandwidth를 마음껏 쓸 수 있다고 가정합니다. ATM의 모든 host가 한 IP subnet에 있으면 broadcast가 모두에게 닿아 congestion입니다. <b>logical IP subnet</b>으로 나눕니다. 값은 ATM에 붙은 host 사이의 path가 길어지는 것입니다.</td></tr>
  <tr><td><b>next-hop routing</b> (슬라이드 39)</td><td>긴 path를 피합니다. <b>next-hop server</b>가 subnet의 경계와 상관없이 IP-to-ATM translation을 간직합니다. DNS처럼.</td></tr>
  <tr><td><b>multicast address</b> (슬라이드 40)</td><td>ARP server는 multicast address를 resolve할 수 없습니다(왜?). 특정 Class D address에 해당하는 endpoint의 집합을 능동적으로 유지합니다. <b>Multicast Address Resolution Server</b>가 이 translation을 주고 고칩니다.</td></tr>
</table>`);
o += why({ t: '없는 것을 server로 흉내 낸다', q: '다섯 풀이 가운데 셋이 "server를 하나 둔다"입니다(ARP server, next-hop server, multicast address resolution server). Ethernet 위의 IP에는 이런 server가 하나도 필요 없었습니다. ATM 위에서는 왜 줄줄이 필요해질까?',
 h: `<p>IP가 아래 link에게 <b>말없이 기대던 것 하나</b>가 ATM에 없기 때문입니다. broadcast입니다. 15.5절에서 IP는 아래 link에 "아무것도 바라지 않는다"고 했지만, 실은 LAN에서 한 가지를 당연히 여겼습니다. "이 주소 가진 분 계십니까?"라고 외치면 <b>모두가 듣는다</b>는 것. ARP가 그 위에 서 있습니다(10.8절). 상대가 누구인지 몰라도 물을 수 있고, 표를 미리 만들어 둘 필요가 없습니다. ATM은 connection으로만 말하는 network입니다. 말을 걸려면 상대의 ATM address를 알아 connection부터 세워야 합니다. 그 address를 알려고 묻는 것인데, 물으려면 address가 있어야 합니다.</p>
<p>이 고리를 끊는 길이 <b>모두가 미리 아는 주소 하나</b>, 곧 server입니다. 모든 host가 ARP server의 ATM address만은 설정으로 알고 시작합니다. 켜지면 server에 connection을 세우고(이때 server가 Inverse ARP로 그 host의 IP address를 물어 표를 채웁니다), 그 뒤로는 모르는 것을 server에게 묻습니다. "외치면 모두가 듣는다"를 "<b>아는 한 곳에 묻는다</b>"로 바꾼 것입니다. 6.8절의 indirection이고, 10.7절의 DNS와 같은 꼴입니다(슬라이드 39가 "DNS처럼"이라고 적습니다). multicast가 따로 server를 갖는 까닭도 여기에서 보입니다. multicast address의 답은 주소 하나가 아니라 <b>지금 그 group에 든 host의 집합</b>이고, 그것은 들고 남에 따라 바뀝니다. 한 번 묻고 받아 적으면 되는 표가 아니라 계속 고쳐 받아야 하는 명단입니다.</p>`,
 fig: fig(260, [T(20, 22, '외치기와 묻기', { w: 1 }), T(40, 52, 'Ethernet: 외치면 모두가 듣는다', { s: 12, c: 'b', w: 1 }), ln(40, 100, 340, 100, C.k, 3), ...[0, 1, 2, 3].map(i => `<g>${ln(70 + i * 80, 100, 70 + i * 80, 124, C.k, 2)}${B(44 + i * 80, 124, 52, 28, i === 0 ? 'b' : i === 2 ? 'g' : 'k', [['A', 'B', 'C', 'D'][i]], { s: 11.5 })}</g>`), `<circle cx="70" cy="100" r="6" fill="none" stroke="${C.b}" stroke-width="2.5">${an('r', '6;90', 3)}${an('opacity', '1;0', 3)}</circle>`, T(40, 176, '"C의 주소는?" → C가 스스로 답함', { s: 11.5, c: 'n' }),
  T(420, 52, 'ATM: 아는 한 곳(server)에 묻는다', { s: 12, c: 'o', w: 1 }), B(530, 66, 100, 34, 'o', ['ARP server'], { s: 11.5 }), ...[0, 1, 2].map(i => `<g>${ln(470 + i * 110, 132, 580, 100, C.z, 1.5)}${B(444 + i * 110, 132, 52, 28, i === 0 ? 'b' : i === 2 ? 'g' : 'k', [['A', 'B', 'C'][i]], { s: 11.5 })}</g>`), dot('b', '470;580;470', '132;100;132', 4), `<line x1="496" y1="150" x2="664" y2="150" stroke="${C.g}" stroke-width="2.5" stroke-dasharray="6 4" opacity="0">${an('opacity', '0;0;1;1', 4, '0;0.6;0.7;1')}</line>`, T(420, 176, '"C의 ATM 주소는?" → server가 답함 → A가 C로 connection', { s: 11.5, c: 'n' }),
  M(380, 216, 'broadcast가 없으면, 모두가 미리 아는 주소 하나가 그 자리를 대신합니다', { s: 12, c: 'n', w: 1 }), M(380, 238, 'ARP server는 슬라이드 37의 것이고 그림은 이 노트가 그린 것입니다', { s: 11, c: 'k' })], '왼쪽에서는 물음이 사방으로 퍼지고, 오른쪽에서는 server를 다녀옵니다.', true),
 think: ['슬라이드 38: ATM에 붙은 두 host가 서로 다른 logical IP subnet에 있으면, 둘 사이에 ATM connection을 곧바로 세울 수 있는데도 packet은 router를 거쳐 갑니다. 왜일까요? IP의 규칙에서 "다른 subnet"으로 가는 packet은 어디로 보내게 돼 있습니까?', 'ARP server가 죽으면 무슨 일이 생깁니까? Ethernet의 ARP에는 이런 한 점의 고장이 있었습니까? broadcast를 server로 바꾼 값을 적어 보세요.'],
 basis: `핵심 생각과 세 문제, 네 기술은 ${sd(35)}에, 다섯 풀이는 ${sd(36)}–${sd(40)}에 있습니다. broadcast가 IP의 숨은 가정이라는 설명, "물으려면 address가 있어야 한다"는 고리, "(왜?)"의 답은 <b>이 노트의 풀이</b>입니다.` });
o += ana('방송이 없는 역', `<p>보통의 역에는 <b>안내 방송</b>이 있습니다. "김○○ 손님, 3번 창구로 와 주십시오." 누가 어디에 있는지 몰라도 찾을 수 있습니다. 새로 지은 역은 방마다 문이 닫혀 있고 방송이 없습니다. 누구를 만나려면 그 사람의 방 번호를 알고 문을 두드려야 합니다. 방 번호를 모르면? 역 한가운데에 <b>안내소</b>를 둡니다. 안내소의 자리만은 모두가 압니다. 들어오는 사람은 안내소에 이름과 방 번호를 적고, 찾는 사람은 안내소에 묻습니다. 단체 손님(스무 명이 여러 방에 흩어짐)을 찾는 일은 따로 <b>단체 명단 창구</b>가 맡습니다. 명단은 사람이 들고 날 때마다 바뀌니까요.</p>
${fig(150, [B(320, 30, 120, 36, 'o', ['안내소'], { s: 12 }), ...[0, 1, 2, 3, 4].map(i => `<g>${B(70 + i * 135, 86, 80, 30, 'k', ['방 ' + (i + 1)], { s: 11 })}${ln(110 + i * 135, 86, 380, 66, C.z, 1)}</g>`), dot('b', '110;380;650', '86;66;86', 5), M(380, 140, '방송이 없으니 안내소에 묻고, 방 번호를 받아 찾아갑니다', { s: 11.5, c: 'n', w: 1 })], '파란 점이 방 1에서 안내소를 거쳐 방 5로 갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> IP-over-ATM, ARP server, logical IP subnet, next-hop server는 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다.</p><p>바탕이 되는 것은 두 자료에 다 있습니다. MIT 교재 7.8.4절(${skp(105)}–106)은 ARP를 "Ethernet의 <b>broadcast 기능을 이용해</b> forwarding table을 필요할 때 채우는 우아한 방법"이라고 적고, "where is M?"을 broadcast로 묻고 해당 station이 답하는 순서를 그립니다. Kurose 6.4절의 강의 슬라이드(이 절은 영상 목록에 없어 🎬로 걸지 않았습니다)도 ARP query의 destination MAC address가 FF-FF-FF-FF-FF-FF이고 LAN의 모든 node가 받는다고 적습니다. 두 자료가 당연한 것으로 쓰는 그 broadcast가 없을 때 무슨 일이 생기는지가 Keshav의 이 절입니다. 이 책의 10.8절(ARP)을 먼저 다시 읽고 이 절을 보면 무엇이 빠졌는지가 또렷합니다.</p>`);
o += lte([`ARP와 broadcast. <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-8">🧭 10.8절 Datalink Address 찾기 — ARP</a> · 이름을 server에 물어 푸는 DNS <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-7">🧭 10.7절</a>`, `multicast group의 구성원을 알아내는 일. <a class="xlink to-neteng" href="ch11-routing.html#s11-10">🧭 11.10절 Multicast ①</a>`, `LTE의 무선 구간도 point-to-point이고 connection이 먼저입니다. 망이 연결이 없는 단말을 찾을 때에는 단말이 정해진 때에 깨어 듣는 paging을 씁니다. <a class="xlink to-idle" href="../idle/u09-broadcast-paging.html#s3">🌙 Idle 9.3절 Paging과 DRX</a>`, `indirection. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절</a>`]);

/* ---------------- 15.14 ---------------- */
o += h2('s15-14', '15.14', 'IP-over-ATM ② — LAN Emulation, CIF, Holding Time');
o += book(41, '슬라이드 41–43', `<p><b>LAN emulation (슬라이드 41).</b> destination이 같은 LAN에 있으면 <b>datalink layer의 아래</b>에 ATM을 쓸 수 있습니다. MAC address를 ATM address로 바꿔야 합니다. Ethernet/FDDI를 위한 <b>broadcast도 흉내 내야</b> 합니다.</p>
<p><b>Cells in Frame, CIF (슬라이드 42).</b></p>
<ul>
  <li>지금까지의 풀이는 비싼 ATM host-adapter card가 필요합니다. <b>Ethernet card를 다시 쓸 수 있을까?</b></li>
  <li>point-to-point Ethernet link 위에서 AAL5 frame을 Ethernet header에 encapsulate합니다.</li>
  <li>반대쪽 끝의 CIF-Attachment Device가 풀어서 ATM network에 넣습니다.</li>
  <li>end-system의 software는 자기에게 host adapter가 있다고 여깁니다.</li>
  <li>ATM stack과 Ethernet driver 사이의 <b>shim</b>이 VCI와 ATM cell header가 든 CIF header를 끼웁니다. AAL5 frame을 fragment해야 할 수도 있습니다. frame의 일부만 forward할 수도 있습니다.</li>
  <li>더 쌉니다. LANE과 달리 endpoint에 QoS 보장도 줍니다.</li>
</ul>
<p><b>Holding time problem (슬라이드 43).</b></p>
<ul>
  <li>resolution 뒤에 ATM connection을 열고 IP packet을 보냅니다. <b>언제 닫을까?</b></li>
  <li><b>locality</b>: packet이 더 올 것 같습니다. 다음 call setup을 피하려고 connection을 한동안 잡아 둡니다. 그러나 잡아 둔 시간만큼 초 단위의 holding time cost를 냅니다.</li>
  <li>optimal한 풀이는 pricing policy와 packet arrival의 특성에 달려 있습니다.</li>
  <li><b>measurement-based heuristic</b>이 거의 optimal하게 통합니다. inter-arrival time의 histogram을 만듭니다. 앞으로의 도착이 잰 분포를 따르리라고 봅니다. 기대 비용이 기대 이득을 넘으면 connection을 닫습니다.</li>
</ul>`);
o += why({ t: '언제 끊을지를 왜 재서 정하나', q: 'packet 하나를 보내려고 ATM connection을 세웠습니다. 보낸 뒤 바로 끊으면 다음 packet 때 또 세워야 합니다. 안 끊으면 쓰지 않는 connection의 값을 계속 냅니다. "30초 조용하면 끊는다" 같은 고정된 규칙을 두면 될 텐데, 슬라이드는 왜 histogram을 만들라고 할까?',
 h: `<p>알맞은 기다림이 <b>traffic마다 다르고, 그것을 packet의 간격이 알려 주기</b> 때문입니다. 기다릴지 말지는 내기입니다. 지금 끊으면 holding cost를 아끼지만, 곧 packet이 오면 setup의 값(시간과 signaling)을 다시 냅니다. 계속 잡고 있으면 그 반대입니다. 어느 쪽이 이득인지는 "<b>지금까지 t초 조용했다. 앞으로 곧 올 확률은 얼마인가</b>"에 달려 있습니다. 그 확률은 상대마다 다릅니다. 파일을 받는 중이라면 packet의 간격은 몇 ms이고, 1초 조용했다면 끝난 것입니다. 사람이 자판을 두드리는 중이라면 몇 초씩 쉬는 것이 예사이고, 1초 조용한 것은 아무 뜻이 없습니다. 고정된 30초는 앞의 경우에는 29초를 헛되이 잡고, 드문드문한 경우에는 번번이 끊었다 다시 세웁니다.</p>
<p>그래서 재서 정합니다. 그 connection에서 packet이 어떤 간격으로 왔는지 histogram을 모읍니다. "t초 조용했을 때 다음 x초 안에 올 비율"을 histogram에서 읽고, 잡아 두는 값과 다시 세우는 값을 견줘 끊습니다. 바탕은 6.6절의 locality입니다. 방금 말한 상대와 또 말할 가능성이 높다. 이것은 IP와 ATM이 만나는 자리에서만 생기는 문제입니다. IP는 connection이 없으니 "끝났다"는 말을 하지 않고, ATM은 connection에 값을 매깁니다. 끝을 알려 주지 않는 traffic을 끝이 있어야 하는 network에 싣다 보니, 끝을 <b>짐작</b>하게 된 것입니다.</p>`,
 fig: fig(270, [T(20, 22, '조용해진 뒤 얼마나 기다릴까', { w: 1 }), ln(60, 110, 720, 110, C.k, 1.5), T(660, 126, '시간', { s: 11, c: 'k' }), ...[70, 84, 96, 112, 124, 140].map(x => `<rect x="${x}" y="86" width="6" height="24" fill="${C.b}"/>`), ...[470, 484, 500].map(x => `<rect x="${x}" y="86" width="6" height="24" fill="${C.b}" opacity="0.5"/>`), T(70, 76, 'packet들', { s: 11, c: 'b', w: 1 }), T(456, 76, '다음 묶음 (올지 모름)', { s: 11, c: 'b' }),
  `<rect x="146" y="92" width="0" height="12" fill="${C.o}" opacity="0.7">${an('width', '0;0;320;320;0', 9, '0;0.1;0.7;0.95;1')}</rect>`, T(150, 132, '잡아 두는 동안: holding cost가 쌓임', { s: 11.5, c: 'o', w: 1 }),
  `<g>${an('opacity', '0;0;1;1;0', 9, '0;0.35;0.4;0.95;1')}${ln(300, 60, 300, 118, C.r, 2, ' stroke-dasharray="5 4"')}${T(306, 60, '여기에서 끊음?', { s: 11.5, c: 'r', w: 1 })}</g>`,
  T(60, 166, 'inter-arrival time의 histogram', { s: 12, c: 'n', w: 1 }), ...[60, 44, 26, 12, 6, 4, 3, 8, 14, 6].map((h, i) => `<rect x="${60 + i * 30}" y="${240 - h}" width="24" height="${h}" fill="${i < 5 ? C.b : C.g}" opacity="0.85"/>`), ln(56, 240, 370, 240, C.k, 1.5), T(60, 256, '짧은 간격 (묶음 안)', { s: 10.5, c: 'b' }), T(240, 256, '긴 간격 (묶음 사이)', { s: 10.5, c: 'g' }),
  T(400, 190, '짧은 간격의 봉우리를 지났는데도 안 오면', { s: 11.5, c: 'n' }), T(400, 208, '곧 올 가능성은 낮다 → 끊는 쪽이 이득', { s: 11.5, c: 'r', w: 1 }), T(400, 232, 'histogram과 비용의 견줌은 슬라이드 43의 것이고', { s: 11, c: 'k' }), T(400, 248, '막대의 모양은 이 노트의 예입니다', { s: 11, c: 'k' })], '주황 막대(잡아 두는 시간)가 길어지다가 빨간 선에서 끊을지를 묻습니다.', true),
 think: ['holding cost가 0이라면(잡아 둬도 돈을 내지 않는다면) 가장 좋은 규칙은 무엇입니까? 그런데도 connection을 영원히 잡아 둘 수 없는 까닭은 무엇일까요? (switch의 table, VCI의 수)', 'CIF는 "LANE과 달리 endpoint에 QoS 보장을 준다"고 합니다. LANE이 ATM을 datalink 아래에 숨기면 왜 위층은 ATM의 QoS를 쓸 수 없게 될까요? 15.5절의 "가리는 층"을 떠올려 보세요.'],
 basis: `LAN emulation은 ${sd(41)}에, CIF는 ${sd(42)}에, holding time problem의 네 줄은 ${sd(43)}에 있습니다. 내기로 읽은 것, 파일과 자판의 예, IP와 ATM이 만나는 자리에서만 생기는 문제라는 판단은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '쓰지 않는 connection의 값을 내주고 다시 세우는 일을 줄인다', lack: '<b>call setup에 드는 시간과 signaling</b>. packet마다 새로 세우면 packet마다 그 값을 냅니다', spare: '잠깐의 holding cost(조용한 connection을 한동안 잡아 둘 여유), packet 간격을 잰 기록', tech: '보낸 뒤 바로 끊지 않고 잡아 둡니다. 얼마나 잡아 둘지는 inter-arrival time의 histogram에서 기대 비용과 기대 이득을 견줘 정합니다.', ne: 6, paid: '<b>쓰지 않는 동안의 holding cost</b>, 간격을 재고 계산하는 일, 짐작이 틀렸을 때의 값(끊자마자 packet이 옴)',
 g: [['lack', '되풀이되는 call setup', 85, 20], ['spare', '조용한 connection을 잡아 둔 시간', 0, 45], ['paid', '짐작이 틀렸을 때의 값', 0, 15]], note: 'packet마다 세우고 끊기 → 재서 정한 만큼 잡아 두기. 길이는 예시입니다.',
 h: '6.6절의 locality입니다. 방금 쓴 것은 곧 다시 쓸 가능성이 높으니 치우지 않고 둡니다. cache와 같은 꼴이고, 언제 치울지가 늘 어려운 것도 같습니다. 14.11절의 measurement-based admission과 마찬가지로 "과거가 미래와 비슷하다"는 믿음에 섭니다.',
 basis: `locality, holding time cost, measurement-based heuristic은 ${sd(43)}에 있습니다. 6.6절, 14.11절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('전세 열차를 언제 돌려보낼까', `<p>공장이 화물을 보낼 때마다 <b>전세 열차</b>를 부릅니다. 부르는 데 반나절이 걸리고, 세워 두면 시간당 요금이 나옵니다. 화물 한 번 싣고 바로 돌려보내면 한 시간 뒤 다음 화물 때 또 반나절을 기다립니다. 종일 세워 두면 요금이 쌓입니다. 공장장은 장부를 봅니다. "우리 화물은 대개 10분 간격으로 몇 개가 이어 나오고, 그러고 나면 서너 시간 쉰다." 그래서 규칙은 이렇습니다. <b>30분 동안 화물이 없으면 돌려보낸다.</b> 옆 공장은 화물이 한 시간에 하나씩 꾸준히 나오니 규칙이 다릅니다.</p>
${fig(130, [ln(50, 70, 720, 70, C.k, 2), ...[70, 96, 122, 148].map(x => `<rect x="${x}" y="50" width="18" height="18" rx="3" fill="${C.b}"/>`), ...[520, 546, 572].map(x => `<rect x="${x}" y="50" width="18" height="18" rx="3" fill="${C.b}" opacity="0.45"/>`), `<rect x="170" y="78" width="0" height="10" fill="${C.o}">${an('width', '0;130;130;0', 7, '0;0.5;0.9;1')}</rect>`, `<g>${an('opacity', '0;0;1;1;0', 7, '0;0.5;0.55;0.9;1')}${T(306, 88, '← 30분. 돌려보냄', { s: 11.5, c: 'r', w: 1 })}</g>`, T(70, 40, '화물이 이어 나옴', { s: 11, c: 'b', w: 1 }), T(520, 40, '몇 시간 뒤', { s: 11, c: 'b' }), M(380, 116, '얼마나 기다릴지는 장부(지난 간격)를 보고 정합니다', { s: 12, c: 'n', w: 1 })], '주황 막대가 30분까지 자라고 열차를 돌려보냅니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> LAN emulation, Cells in Frame, holding time problem은 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다. 1990년대 후반에 IP와 ATM을 함께 돌리려던 때의 주제이고, 뒤의 강의들은 다루지 않습니다.</p><p>holding time의 물음(끝을 말하지 않는 traffic의 끝을 어떻게 짐작하나)은 꼴을 바꿔 지금도 있습니다. Kurose 2.2절의 persistent HTTP는 response를 보낸 뒤 TCP connection을 열어 두는데, 언제 닫을지가 같은 물음입니다(15.9절의 🎬). 그리고 📚 블록의 LTE가 가장 가까운 예입니다. 무선 6.7절의 DRX는 data가 오간 뒤 수신기를 얼마 동안 켜 둘지를 inactivity timer로 정합니다. 잡아 두는 값이 돈이 아니라 배터리일 뿐, 내기의 꼴이 같습니다(이 이음은 <b>이 노트의 풀이</b>입니다).</p>`);
o += lte([`LTE의 같은 내기. data가 오간 뒤 얼마 동안 깨어 있을지를 timer로 정하고, 조용하면 짧은 주기, 더 조용하면 긴 주기로 내려갑니다. 값은 배터리와 delay입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-7">📡 무선 6.7절 DRX</a>`, `연결을 아주 놓는 일. 망이 RRC 연결을 풀면 단말은 idle로 돌아가고, 다시 보내려면 연결 설정부터 다시 합니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-12">📡 무선 3.12절 RRC Connection Release</a> · <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-4">📡 무선 3.4절 연결 설정</a>`, `locality. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절</a> · 과거를 재서 정하는 admission <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-11">🧭 14.11절</a>`, `너무 자주 오르내리지 않게 하는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-11">🧭 6.11절 Hysteresis</a>`]);
export const PC = o;
