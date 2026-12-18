import { C, T, M, B, A, an, dot, fig, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const rc = (x, y, w, h, col, op = 0.25, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[col]}" fill-opacity="${op}" stroke="${C[col]}"${extra}/>`;
const K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']], K42 = ['4.2', "What's Inside a Router?", ['NfHR94JAO-s', 'zfzzz9KQOog']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'], L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];

/* ---------------- 4.6 ---------------- */
o += h2('s4-6', '4.6', 'Fixed-size packet — 모두 같은 크기의 Cell');
o += book(11, '슬라이드 11', `<p><b>2. Fixed-size packets (슬라이드 11).</b></p>
<table>
  <tr><th>Pros</th><th>슬라이드의 풀이</th></tr>
  <tr><td>buffer hardware가 단순</td><td>packet이 들어오고 나갈 때 <b>정해진 크기의 buffer</b>만 다루면 됩니다</td></tr>
  <tr><td>line scheduling이 단순</td><td>cell 하나를 보내는 데 드는 bandwidth가 <b>늘 같은 덩이</b>입니다</td></tr>
  <tr><td>큰 parallel packet switch를 만들기 쉬움</td><td>(풀이 없음)</td></tr>
</table>
<table>
  <tr><th>Cons</th></tr>
  <tr><td>작은 양의 data를 보낼 때의 overhead</td></tr>
  <tr><td>segmentation과 reassembly의 비용</td></tr>
  <tr><td>segmentation 뒤 마지막의 덜 찬 cell이 bandwidth를 버림</td></tr>
</table>`);
o += why({ t: '크기가 같으면 무엇이 쉬워지나', q: 'packet의 크기가 제각각이면 보낼 것에 딱 맞게 보낼 수 있어 낭비가 없습니다. ATM은 왜 일부러 모두 같은 크기로 잘랐을까?',
 h: `<p><b>switch를 hardware로, 빠르게 만들려는 것입니다.</b> 크기가 제각각이면 switch의 모든 곳에 "이번 것은 얼마나 긴가"라는 물음이 낍니다. 같으면 그 물음이 사라집니다. 슬라이드의 세 가지가 그 자리들입니다.</p>
<ul>
  <li><b>buffer.</b> 제각각이면 빈 memory를 크기에 맞춰 찾아 주고, 나간 뒤에 생긴 들쭉날쭉한 빈칸을 정리해야 합니다. 같으면 memory가 같은 크기의 칸으로 나뉘어 있고 "빈칸 하나 주세요"로 끝납니다.</li>
  <li><b>scheduling.</b> 9장의 scheduler는 "다음은 누구?"를 고릅니다. 제각각이면 누구를 고르느냐에 따라 link가 묶이는 시간이 달라, 공평하게 나누려면 길이까지 셈에 넣어야 합니다(9.7절의 finish number). 같으면 cell 하나가 곧 시간 한 칸입니다. 차례만 세면 됩니다.</li>
  <li><b>parallel switch.</b> 8.8절의 fabric은 여러 input의 것을 한 박자에 함께 옮깁니다. 크기가 같아야 모두가 같은 박자로 움직입니다. 긴 것 하나가 박자를 깨면 나머지가 기다립니다.</li>
</ul>
<p>값은 양 끝에서 치릅니다. 보내는 쪽이 자르고(segmentation) 받는 쪽이 붙입니다(reassembly). 딱 떨어지지 않으면 마지막 cell을 빈 채로 채워 보냅니다. 1500 byte의 packet을 48 byte씩 자르면 32개가 되고(31개는 꽉 차고 마지막은 12 byte), 53 × 32 = 1696 byte가 나갑니다. 11.6%가 header와 빈칸입니다. 한 글자(1 byte)를 보내도 53 byte가 나갑니다(이 셈은 header 5 byte만 넣은 <b>이 노트의 계산</b>입니다).</p>
<p>맞바꿈의 방향이 3.8절과 같습니다. 가운데를 단순하게 하고 끝에 일을 줍니다. 다만 Internet은 가운데에서 <b>약속</b>을 덜었고, ATM은 가운데에서 <b>길이를 재는 일</b>을 덜었습니다(이 견줌은 이 노트의 풀이).</p>`,
 fig: fig(270, [T(20, 22, 'buffer 안의 두 모습', { w: 1 }), T(40, 74, '제각각', { s: 12, c: 'r', w: 1 }), `<rect x="130" y="52" width="420" height="34" fill="none" stroke="${C.k}"/>`, rc(134, 56, 120, 26, 'b', 0.5), rc(262, 56, 34, 26, 'o', 0.5), rc(330, 56, 150, 26, 'g', 0.5), rc(500, 56, 22, 26, 'p', 0.5), T(570, 66, '빈칸이 들쭉날쭉', { s: 11.5, c: 'r', w: 1 }), T(570, 84, '맞는 자리를 찾아야 함', { s: 11, c: 'k' }),
  T(40, 144, 'cell', { s: 12, c: 'g', w: 1 }), `<rect x="130" y="122" width="420" height="34" fill="none" stroke="${C.k}"/>`, ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g>${an('opacity', '0;0;1;1', 8, `0;${0.05 + i * 0.1};${0.1 + i * 0.1};1`)}${rc(134 + i * 52, 126, 46, 26, i < 5 ? 'b' : 'o', 0.5)}</g>`), T(570, 136, '칸이 모두 같음', { s: 11.5, c: 'g', w: 1 }), T(570, 154, '빈칸 아무 데나', { s: 11, c: 'k' }),
  T(40, 210, '마지막 cell', { s: 12, c: 'o', w: 1 }), rc(134, 192, 46, 26, 'k', 0.4), rc(180, 192, 60, 26, 'b', 0.5), `<rect x="240" y="192" width="180" height="26" fill="${C.r}" fill-opacity="0.12" stroke="${C.r}" stroke-dasharray="5 4">${an('fill-opacity', '0.05;0.35;0.05', 3, '0;0.5;1')}</rect>`, M(157, 210, 'hdr', { s: 10.5 }), M(210, 210, '12', { s: 10.5 }), M(330, 210, '빈칸 36 byte', { s: 11, c: 'r', w: 1 }), T(440, 210, '1500 byte를 자른 32번째 cell', { s: 11, c: 'k' }),
  M(380, 254, 'pros와 cons는 슬라이드 11의 것이고, 1500 byte의 셈과 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '같은 크기의 cell이 칸을 차례로 채웁니다. 맨 아래의 빈칸이 깜박입니다.', true),
 think: ['40 byte의 packet(예: 받았다는 답 하나)을 cell로 보내면 몇 cell이고 몇 byte가 나갑니까? 49 byte라면 어떻습니까?', '32개의 cell 가운데 하나가 버려지면 받는 쪽은 나머지 31개로 무엇을 할 수 있습니까? 9.11절의 물음을 떠올려 보세요.'],
 basis: `pros 셋과 cons 셋은 ${sd(11)}에 있습니다. memory의 빈칸, finish number와의 견줌, 박자의 풀이, 1500 byte와 1 byte의 셈은 <b>이 노트의 풀이와 계산</b>입니다.` });
o += trade({ t: 'link의 bandwidth 얼마를 내주고 switch의 단순함을 얻는다', lack: '<b>switch의 속도</b>. 길이가 제각각이면 buffer, scheduler, fabric 모두가 길이를 따져야 해서 hardware로 빨리 만들기 어렵습니다', spare: 'link의 bandwidth 조금과 양 끝의 일손', tech: '모든 packet을 같은 크기의 cell로 자릅니다. 양 끝이 segmentation과 reassembly를 합니다.', ne: 2, paid: '<b>header overhead와 빈칸</b>. 작은 data에도 cell 하나가 들고, 마지막 cell의 남는 자리는 버립니다. 자르고 붙이는 비용이 끝에 생깁니다',
 g: [['lack', 'switch가 길이를 따지는 일', 80, 10], ['spare', '끝에서 자르고 붙이는 일', 5, 55], ['paid', '버리는 bandwidth', 5, 40]], note: '제각각인 packet → 같은 크기의 cell. 길이는 예시입니다.',
 h: '6.2절의 물음입니다. 무엇이 모자라는가를 먼저 정하면 무엇을 내줄지가 보입니다. ATM은 switch의 속도가 모자란다고 봤습니다. 8.9절의 trade가 같은 맞바꿈을 switch 안에서 본 것입니다.',
 basis: `pros와 cons는 ${sd(11)}에 있습니다. switch의 속도가 모자랐다는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('모두 같은 길이의 진료 칸', `<p>병원은 진료를 <b>10분 한 칸</b>으로 정합니다. 의사의 하루가 같은 칸으로 나뉘니 예약표를 짜기 쉽고, 여러 진료실이 같은 종소리에 맞춰 환자를 바꿉니다. 오래 걸리는 환자는 칸을 여러 개 잡습니다. 한마디만 물을 환자도 한 칸을 다 씁니다. 25분이 필요한 환자는 세 칸을 잡고 마지막 5분은 빕니다.</p>
${fig(110, [...[0, 1, 2, 3, 4, 5].map(i => rc(140 + i * 80, 26, 74, 34, i < 3 ? 'b' : i < 4 ? 'o' : 'g', 0.4)), `<rect x="338" y="26" width="36" height="34" fill="${C.r}" fill-opacity="0.1" stroke="${C.r}" stroke-dasharray="4 3">${an('fill-opacity', '0.05;0.4;0.05', 3, '0;0.5;1')}</rect>`, M(380, 96, '칸이 같아 짜기 쉽고, 남는 자리는 빕니다', { s: 12, c: 'n', w: 1 })], '셋째 칸의 남는 자리가 깜박입니다.', true)}`);
o += video({ t: 'router 안에 남은 cell', k: [[...K42, 'switching fabric의 세 갈래 가운데 "<b>Switching via interconnection network</b>"에서 적습니다. 들어올 때 datagram을 <b>fixed length cell로 fragment</b>하고, cell을 fabric으로 switch한 뒤, 나갈 때 datagram으로 <b>reassemble</b>한다.']],
 m: [[...L12, '7.5.4절', 73, 'network가 <b>maximum transmission unit</b>을 두니 긴 message를 나눠야 한다고 적습니다. 나눈 조각마다 "어느 message의 몇 번째 조각인가"(예: "message 914, segment 3 of 7")를 header에 싣습니다. 붙이기가 더 어렵습니다. 조각이 아무 순서로나 오고 다른 message의 조각과 섞여 오기 때문입니다. message 전체가 들어갈 buffer를 잡고, 오는 대로 제자리에 놓고, 아직 안 온 조각의 <b>checklist</b>를 둡니다.']],
 h: `<p><b>슬라이드 11의 pros는 router 안으로, cons는 그대로 남았습니다.</b> Kurose의 한 줄이 그 결말입니다. network 전체를 cell로 나르는 일은 없어졌지만, router는 <b>제 안에서만</b> packet을 cell로 잘랐다 붙입니다. 같은 크기여야 fabric이 한 박자로 움직인다는 셋째 pro는 살리고, link 위의 header overhead라는 con은 치르지 않는 길입니다. 8.9절의 🎬에서 본 것과 같은 곳입니다.</p>
<p>MIT 교재는 "segmentation and reassembly cost"가 무엇인지를 풉니다. 자르는 것은 쉽고 <b>붙이는 것이 어렵습니다</b>. buffer, 자리 찾기, checklist가 듭니다. 다만 교재의 조각은 크기가 link의 최대값에 맞춰진 것이지 모두 같은 크기는 아닙니다. 그리고 ATM은 같은 path를 가므로(4.5절) cell이 순서대로 와서 교재가 말한 "아무 순서"의 어려움은 덜합니다(이 견줌은 이 노트의 풀이).</p>`,
 basis: `Kurose 강의 슬라이드 4.2의 "Switching via interconnection network" 장과 MIT 교재 7.5.4절(${skp(73)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`cell로 바꾸는 switch. <a class="xlink to-neteng" href="ch08-switching.html#s8-9">🧭 8.9절 Switch Fabric ②</a> · 길이를 셈에 넣는 scheduler. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-7">🧭 9.7절 WFQ와 Finish Number</a>`, `무엇이 모자라는가. <a class="xlink to-neteng" href="ch06-system-design.html#s6-2">🧭 6.2절 자원과 제약</a> · cell 위에 packet을 얹는 층. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-11">🧭 15.11절 AAL</a>`, `LTE의 RLC는 반대로 합니다. 정해진 크기로 자르지 않고, 그때 받은 짐칸의 크기에 맞춰 나누고 합칩니다(ATM과 견준 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a>`]);

/* ---------------- 4.7 ---------------- */
o += h2('s4-7', '4.7', 'Small packet size — 48 + 5 = 53의 까닭');
o += book(12, '슬라이드 12', `<p><b>3. Small packet size (슬라이드 12).</b></p>
<ul>
  <li>8 kHz에서 <b>byte 하나가 125 microsecond</b>입니다.</li>
  <li>cell이 작을수록 endpoint가 그것을 채우려고 기다리는 시간이 줄어듭니다. <b>packetization delay</b>.</li>
  <li>packet이 작을수록 <b>header overhead</b>가 커집니다.</li>
  <li>표준 단체가 둘을 저울질해 <b>48 byte + 5 byte header = 53 byte</b>로 정했습니다. ⇒ 최대 efficiency <b>90.57%</b>.</li>
</ul>`);
o += why({ t: '채우는 시간', q: 'cell을 크게 하면 header의 몫이 줄어 좋습니다. 왜 겨우 48 byte로 했을까? 그리고 "packetization delay"는 왜 voice에서만 문제가 될까?',
 h: `<p><b>voice는 제 속도로만 생기기 때문입니다.</b> 전화의 sample은 125 µs마다 1 byte씩 나옵니다(2.5절). file은 이미 다 있어서 cell을 순식간에 채우지만, voice는 48 byte가 모이려면 48 × 125 µs = <b>6 ms</b>를 기다려야 합니다. 첫 byte는 마지막 byte가 나올 때까지 떠나지 못합니다. 이 기다림은 link가 아무리 빨라도 줄지 않습니다. 보내는 쪽이 <b>말을 모으는 시간</b>이기 때문입니다.</p>
<p>크기를 바꿔 셈해 보면 저울이 보입니다(header를 5 byte로 두고 한 <b>이 노트의 계산</b>).</p>
<table>
  <tr><th>payload</th><th>채우는 시간 (64 kbps voice)</th><th>header의 몫</th></tr>
  <tr><td>16 byte</td><td>2 ms</td><td>5 / 21 = 23.8%</td></tr>
  <tr><td><b>48 byte</b></td><td><b>6 ms</b></td><td>5 / 53 = 9.43% (efficiency 90.57%)</td></tr>
  <tr><td>1500 byte</td><td>187.5 ms</td><td>5 / 1505 = 0.33%</td></tr>
</table>
<p>1500 byte의 packet에 voice를 실으면 0.19초가 모으는 데만 듭니다. 2.3절에서 본 대로 delay가 길어지면 echo를 따로 메워야 합니다. 반대로 16 byte는 bandwidth의 4분의 1을 header에 씁니다. 48은 그 사이의 값입니다. 슬라이드는 "balanced"라고만 적었습니다(전화 쪽은 더 작은 값을, data 쪽은 더 큰 값을 바랐고 그 가운데로 정해졌다고 널리 전해지지만, 이것은 슬라이드에 없는 <b>이 노트의 덧붙임</b>입니다).</p>
<p>작은 cell의 이득이 하나 더 있습니다. switch에서 <b>남의 cell 하나를 기다리는 시간</b>이 짧습니다. voice의 cell 앞에 큰 packet이 먼저 나가기 시작했다면 그것이 끝날 때까지 기다려야 합니다. 모두가 53 byte이면 그 기다림은 53 byte의 시간을 넘지 않습니다. 4.6절의 "같은 크기"와 이 절의 "작은 크기"가 함께 voice의 delay를 묶습니다(이 문단은 이 노트의 풀이).</p>`,
 fig: fig(270, [T(20, 22, 'cell 크기의 저울', { w: 1 }), T(220, 52, '채우는 시간', { s: 11.5, c: 'b', w: 1 }), T(500, 52, 'header의 몫', { s: 11.5, c: 'r', w: 1 }),
  ...[['16 byte', 8, '2 ms', 119, '23.8%'], ['48 byte', 24, '6 ms', 47, '9.4%'], ['1500 byte', 230, '187.5 ms', 3, '0.3%']].map(([n, w1, t1, w2, t2], i) => `${T(40, 90 + i * 50, n, { s: 12, c: i === 1 ? 'g' : 'n', w: 1 })}<rect x="220" y="${74 + i * 50}" height="22" fill="${C.b}" fill-opacity="0.6" width="${w1}">${an('width', `0;${w1};${w1}`, 6, `0;${0.3 + i * 0.15};1`)}</rect>${T(226 + (w1 > 150 ? 0 : w1 + 2), 90 + i * 50, t1, { s: 11, c: w1 > 150 ? 'n' : 'b', w: 1 })}<rect x="500" y="${74 + i * 50}" height="22" fill="${C.r}" fill-opacity="0.6" width="${w2}">${an('width', `0;${w2};${w2}`, 6, `0;${0.3 + i * 0.15};1`)}</rect>${T(508 + w2, 90 + i * 50, t2, { s: 11, c: 'r', w: 1 })}`),
  `<rect x="30" y="118" width="700" height="34" rx="6" fill="none" stroke="${C.g}" stroke-width="2" stroke-dasharray="6 4">${an('opacity', '0.2;1;0.2', 3, '0;0.5;1')}</rect>`,
  M(380, 232, '작게 하면 왼쪽이 줄고 오른쪽이 늡니다', { s: 12, c: 'n', w: 1 }), M(380, 254, '125 µs, 48 + 5, 90.57%는 슬라이드 12의 것이고 나머지 숫자는 이 노트의 계산입니다 (막대 길이는 눈금이 다릅니다)', { s: 11, c: 'k' })], '두 막대가 자랍니다. 가운데 줄(48 byte)의 테두리가 깜박입니다.', true),
 think: ['voice를 64 kbps가 아니라 8 kbps로 눌러 보내면 48 byte를 채우는 데 얼마가 걸립니까? cell이 작아야 할 까닭이 더 커집니까, 작아집니까?', 'header 5 byte에 무엇이 들어가야 할지 4.3절–4.5절에서 본 것으로 짐작해 보세요. 주소는 들어갈 수 있습니까?'],
 basis: `125 µs, packetization delay, header overhead, 48 + 5 = 53, 90.57%는 ${sd(12)}에 있습니다. 6 ms와 표의 셈, echo와의 이음, 남의 cell을 기다리는 시간의 풀이는 <b>이 노트의 계산과 풀이</b>이고, 전화 쪽과 data 쪽의 절충이라는 이야기는 슬라이드에 없는 <b>이 노트의 덧붙임</b>입니다.` });
o += trade({ t: 'bandwidth의 9.43%를 내주고 voice의 delay를 얻는다', lack: '<b>voice의 delay 예산</b>. cell을 채우는 동안과 남의 packet이 지나가는 동안 voice는 기다립니다', spare: 'link의 bandwidth', tech: 'cell을 작게(payload 48 byte) 합니다. 채우는 데 6 ms, 남의 cell 하나를 기다리는 것도 53 byte의 시간뿐입니다.', ne: 5, paid: '<b>header overhead</b>. cell마다 5 byte가 붙어 efficiency가 90.57%를 넘지 못합니다',
 g: [['lack', 'cell을 채우는 기다림', 85, 15], ['spare', 'payload가 차지하는 몫', 99, 90], ['paid', 'header가 차지하는 몫', 2, 20]], note: '큰 packet → 작은 cell. 길이는 예시입니다.',
 h: '6.5절의 batching을 거꾸로 돌린 것입니다. batching은 크게 묶어 묶음마다 드는 값(여기서는 header)을 줄이고 그 대신 반응이 늦어집니다. 작은 cell은 묶음을 줄여 반응을 얻고 묶음마다의 값을 더 냅니다.',
 basis: `두 힘의 저울질과 90.57%는 ${sd(12)}에 있습니다. batching과의 견줌은 <b>이 노트의 풀이</b>입니다.` });
o += ana('피 한 방울마다 보내기', `<p>검사실로 보낼 <b>시료 통</b>의 크기를 정합니다. 통이 크면 한 번 나를 때 많이 보내니 나르는 사람의 품이 덜 듭니다. 그런데 링거처럼 <b>한 방울씩</b> 모이는 시료는 큰 통이 찰 때까지 한참을 기다립니다. 첫 방울은 통이 찰 때까지 병실에 있습니다. 통을 작게 하면 금방 차서 떠나지만, 통마다 붙이는 <b>이름표</b>와 나르는 품이 늘어납니다.</p>
${fig(120, [`<rect x="150" y="20" width="60" height="70" rx="4" fill="none" stroke="${C.b}" stroke-width="2"/><rect x="150" width="60" fill="${C.b}" fill-opacity="0.5" y="90" height="0">${an('height', '0;70;70', 8, '0;0.9;1')}${an('y', '90;20;20', 8, '0;0.9;1')}</rect>`, M(180, 108, '큰 통: 늦게 참', { s: 11, c: 'b', w: 1 }), ...[0, 1, 2, 3].map(i => `<rect x="${420 + i * 50}" y="66" width="34" height="24" rx="3" fill="none" stroke="${C.g}" stroke-width="2"/><rect x="${420 + i * 50}" y="66" width="34" height="24" fill="${C.g}" fill-opacity="0">${an('fill-opacity', '0;0;0.6;0.6', 8, `0;${i * 0.22};${0.2 + i * 0.22};1`)}</rect><rect x="${426 + i * 50}" y="58" width="22" height="8" fill="${C.r}" fill-opacity="0.7"/>`), M(512, 108, '작은 통: 금방 차지만 이름표(붉은색)가 많음', { s: 11, c: 'g', w: 1 })], '큰 통은 천천히 차고, 작은 통은 차례로 금방 찹니다.', true)}`);
o += video({ t: 'stream을 조각내면 생기는 일', m: [[...L9, '7.1.1절', 9, 'asynchronous 전송을 digital 전화 같은 <b>continuous stream</b>에도 쓸 수 있다고 적습니다. stream을 segment로 나누면 됩니다. 그러면 segment들이 고른 rate와 고른 delay로 닿지 않을 수 있다는 문제가 생깁니다. 그 흔들림이 충분히 작거나 application이 가끔 빠지는 segment를 견딜 수 있으면 이 방법은 쓸 만하고, 전화에서는 이것을 "<b>packet voice</b>"라 부르며 전통의 isochronous voice network의 많은 부분을 차츰 대신하고 있다고 적습니다.']],
 h: `<p><b>교재는 조각내는 값으로 "흔들림"을 들고, 슬라이드는 "채우는 시간"을 듭니다.</b> 둘은 다른 delay입니다. 슬라이드 12의 packetization delay는 보내는 쪽에서, cell이 차기를 기다리며 생깁니다. 교재의 고르지 않은 delay는 network 안에서, 조각마다 다른 줄을 만나며 생깁니다. voice를 packet으로 나르려면 둘 다 묶어야 하고, ATM은 앞의 것을 작은 cell로(이 절), 뒤의 것을 virtual circuit의 약속으로(4.5절) 묶으려 했습니다(이 이음은 이 노트의 풀이).</p>
<p>교재는 isochronous의 장에서 64 kbps 전화의 frame이 125 µs마다 온다고 적습니다(${skp(6)}). 슬라이드의 "byte 하나가 125 µs"와 같은 숫자입니다. 다만 교재는 조각을 얼마나 작게 해야 하는지는 셈하지 않습니다.</p>
<p>Kurose 강의 슬라이드 1–6장에는 packetization delay가 나오지 않습니다. 1.4절의 네 delay(processing, queueing, transmission, propagation)는 모두 packet이 <b>만들어진 뒤</b>의 것입니다. 이 절의 delay는 그 앞에 하나가 더 있다는 이야기입니다(이 견줌은 이 노트의 풀이).</p>`,
 basis: `MIT 교재 7.1.1절(${skp(6)}, ${skp(8)}–${skp(9)})을 읽고 적었습니다. Kurose 1.4의 네 delay는 강의 슬라이드에서 확인했습니다. 영상은 보지 못했습니다.` });
o += lte([`125 µs와 64 kbps. <a class="xlink to-neteng" href="ch02-telephone.html#s2-5">🧭 2.5절</a> · delay와 echo. <a class="xlink to-neteng" href="ch02-telephone.html#s2-3">🧭 2.3절</a>`, `묶음의 크기를 고르기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절 Pipelining과 Batching</a>`, `LTE의 VoIP도 작고 규칙적인 packet을 다룹니다. 작은 packet에서 header의 몫이 커지는 같은 물음을 만납니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-6">📡 무선 8.6절 VoIP를 위한 무선 최적화</a>`]);

/* ---------------- 4.8 ---------------- */
o += h2('s4-8', '4.8', 'Statistical multiplexing — Delay와 선의 속도를 맞바꾸기');
o += book(13, '슬라이드 13–14', `<p><b>4. Statistical multiplexing (슬라이드 13).</b> cell이 <b>burst</b>로 온다고 합시다. burst 하나에 cell이 <b>10개</b>이고 <b>1초</b> 간격으로 고르게 옵니다. burst와 burst 사이의 gap은 <b>100초</b>입니다. output line의 service rate는 얼마여야 할까요?</p>
<p><b>답 (슬라이드 14).</b></p>
<ul>
  <li><b>worst-case delay</b>와 output trunk의 <b>speed</b>를 맞바꿀 수 있습니다.</li>
  <li>SMG = sum of peak input / output rate.</li>
  <li>long term average rate가 peak와 다르기만 하면 언제나 service rate와 delay를 맞바꿀 수 있습니다. <b>QoS가 있는 packet-switched network를 만드는 열쇠</b>입니다.</li>
</ul>
${note('두 슬라이드의 그림을 내려받아 봤습니다. 슬라이드 13의 그림은 burst를 내는 <b>input 넷</b>이 multiplexor 하나로 모여 output 하나로 나가는 모습입니다. 슬라이드 14의 그림은 가로축이 output line rate(cells/sec), 세로축이 maximum queueing delay인 그래프이고, 곡선이 왼쪽에서 높고 오른쪽으로 갈수록 낮아집니다. 가로축의 첫 눈금은 0.36으로 읽힙니다. 세로축의 숫자는 또렷이 읽지 못했습니다. SMG는 statistical multiplexing gain으로 읽었고, 식은 "input들의 peak rate의 합 ÷ output rate"로 읽었습니다(이 노트의 읽기).')}`);
o += why({ t: '슬라이드 13의 물음을 풀어 보기', q: 'burst는 초당 1 cell로 옵니다. output line도 초당 1 cell이면 문제가 없습니다. 더 느린 선을 써도 될까? 된다면 얼마나 느려도 될까?',
 h: `<p><b>기다릴 수 있는 만큼 느려도 됩니다.</b> 먼저 input 하나만 떼어 두 끝을 셈합니다(아래는 모두 <b>이 노트의 계산</b>이고, burst 10초와 gap 100초를 더해 한 주기를 110초로 읽었습니다).</p>
<ul>
  <li><b>peak에 맞추면</b>: 초당 1 cell. 오는 대로 나가니 기다림이 0입니다. 그런데 선은 10초쯤 일하고 100초를 놉니다.</li>
  <li><b>average에 맞추면</b>: 한 주기가 110초이고 그동안 10 cell이니 초당 약 0.091 cell입니다. 이보다 느리면 줄이 끝없이 자랍니다. 이것이 바닥입니다.</li>
  <li><b>그 사이, 초당 0.1 cell</b>(10초에 하나): 첫 cell은 0초에 와서 10초에 다 나갑니다. 열째 cell은 9초에 와서 90초부터 나가기 시작해 100초에 끝납니다. 가장 오래 기다린 것이 약 <b>90초</b>입니다. 다음 burst는 110초에 오니 그 전에 줄이 비워집니다. 선의 속도는 <b>10분의 1</b>입니다.</li>
</ul>
<p>선을 열 배 싸게 하고 90초의 delay를 치렀습니다. 그 사이의 어느 값이든 고를 수 있습니다. 초당 0.5 cell이면 열째 cell이 9초에 와서 18초에 시작하니 9초쯤 기다립니다. 슬라이드의 "worst-case delay와 speed를 맞바꾼다"가 이 곡선입니다.</p>
<p>맞바꿀 수 있는 까닭은 하나입니다. <b>peak와 average가 다르다</b>는 것. 늘 초당 1 cell로 오는 source라면 선도 초당 1 cell이어야 하고 맞바꿀 것이 없습니다. 2장의 voice가 그렇고, 그래서 전화망은 circuit을 떼어 주고 끝냈습니다. bursty한 source는 놀 때가 있고, <b>buffer</b>가 그 놀 때로 일을 옮겨 줍니다. 줄을 세운다는 것은 지금의 일을 나중의 빈 시간으로 미루는 것입니다.</p>
<p>슬라이드의 그림은 이런 input이 <b>넷</b>입니다. peak의 합은 초당 4 cell이고, average의 합은 4 × 10 / 110 = 초당 약 0.36 cell입니다. 슬라이드 14의 그래프에서 가로축이 0.36에서 시작하는 것과 맞습니다. 그보다 느린 선은 쓸 수 없다는 뜻이고, 거기에서 오른쪽으로 갈수록(선이 빠를수록) 가장 긴 기다림이 줄어듭니다. source가 여럿이면 burst가 늘 겹치지는 않으니 실제로는 최악보다 덜 기다립니다. 슬라이드의 SMG가 아낀 정도를 재는 숫자입니다. 모두가 한꺼번에 peak로 보낼 때의 합을 실제로 깐 선의 속도로 나눈 값이고, 1이면 circuit처럼 다 깐 것이고, 클수록 아낀 것입니다. 열쇠라는 말의 뜻은 이것입니다. delay를 <b>얼마까지</b> 견딜지를 연결마다 물으면(4.5절의 QoS information) 선을 얼마나 아껴도 되는지가 나옵니다(이 문단은 이 노트의 풀이).</p>`,
 fig: fig(290, [T(20, 22, 'burst 하나를 느린 선으로 내보내기', { w: 1 }), ln(80, 100, 720, 100, C.z, 1.5), ln(80, 190, 720, 190, C.z, 1.5), T(20, 84, '들어옴', { s: 11.5, c: 'b', w: 1 }), T(20, 104, '1 cell/s', { s: 10.5, c: 'k' }), T(20, 174, '나감', { s: 11.5, c: 'g', w: 1 }), T(20, 194, '0.1 cell/s', { s: 10.5, c: 'k' }),
  ...[...Array(10).keys()].map(i => `<rect x="${80 + i * 5.6}" y="72" width="4" height="28" fill="${C.b}"/>`), ...[...Array(10).keys()].map(i => `<rect x="${80 + i * 56}" y="166" width="56" height="24" fill="${C.g}" fill-opacity="0" stroke="${C.g}">${an('fill-opacity', '0;0;0.55;0.55', 10, `0;${0.05 + i * 0.08};${0.12 + i * 0.08};1`)}</rect>`),
  ...[0, 50, 100].map(t => `${ln(80 + t * 5.6, 190, 80 + t * 5.6, 196, C.k, 1)}${M(80 + t * 5.6, 210, t + ' s', { s: 10.5, c: 'k' })}`), `<line x1="696" y1="60" x2="696" y2="196" stroke="${C.r}" stroke-dasharray="5 4"/>`, M(690, 52, '다음 burst (110 s)', { s: 10.5, c: 'r', w: 1 }),
  `<line x1="130" y1="100" x2="584" y2="166" stroke="${C.o}" stroke-width="1.5" stroke-dasharray="5 4"/>`, T(96, 152, '열째 cell: 9 s에 와서 90 s에 나가기 시작', { s: 11, c: 'o', w: 1 }),
  M(380, 246, '10초의 몰림을 100초에 펴서 내보냅니다. 선은 열 배 느려도 됩니다', { s: 12, c: 'n', w: 1 }), M(380, 272, 'burst의 숫자는 슬라이드 13의 것이고, input 하나만 그린 것과 0.1 cell/s, 시각은 이 노트의 계산입니다', { s: 11, c: 'k' })], '위의 좁은 묶음(burst)이 아래에서 넓게 펴져 하나씩 나갑니다.', true),
 think: ['output을 초당 0.2 cell로 하면 열째 cell은 얼마나 기다립니까? buffer에는 가장 많을 때 몇 cell이 있습니까?', '슬라이드의 그림처럼 input이 넷이고 output이 초당 2 cell입니다. 네 burst가 우연히 같은 때에 오면 마지막 cell은 얼마나 기다립니까? 그것을 "worst case"로 약속해야 합니까, 드문 일로 넘겨야 합니까?'],
 basis: `burst의 숫자와 물음은 ${sd(13)}에, delay와 speed의 맞바꿈, SMG, "열쇠"는 ${sd(14)}에 있습니다. input 넷과 그래프의 꼴, 가로축의 0.36은 두 슬라이드의 그림에서 읽었습니다. 세 service rate의 셈, 한 주기를 110초로 읽은 것, 0.36의 셈, buffer가 일을 옮긴다는 풀이, SMG의 풀이는 <b>이 노트의 계산과 풀이</b>입니다.` });
o += trade({ t: '기다림을 내주고 선의 속도를 아낀다', lack: '<b>link의 bandwidth</b>. 모든 source의 peak에 맞춰 깔면 대부분의 시간에 놉니다', spare: '견딜 수 있는 delay와 switch의 buffer', tech: 'output을 peak의 합보다 느리게 깔고, 몰릴 때의 cell은 buffer에 세워 빈 시간에 내보냅니다(statistical multiplexing).', ne: 4, paid: '<b>worst-case delay</b>. 느리게 깔수록 burst의 끝이 오래 기다리고, buffer가 넘치면 잃습니다',
 g: [['lack', '깔아야 하는 선의 속도', 90, 15], ['spare', '쓰는 buffer', 5, 60], ['paid', '가장 오래 기다리는 시간', 2, 70]], note: 'peak에 맞춤 → average 가까이에 맞춤. 길이는 예시입니다.',
 h: '6.4절의 statistical multiplexing입니다. 전화망은 왼쪽 끝(기다림 0, 선은 peak)에, 3장의 Internet은 오른쪽 어딘가에 약속 없이 있습니다. ATM은 그 사이의 자리를 <b>연결마다 골라</b> 약속하려 했습니다.',
 basis: `delay와 service rate의 맞바꿈은 ${sd(14)}에 있습니다. buffer가 넘치면 잃는다는 것과 세 network의 자리는 <b>이 노트의 풀이</b>입니다.` });
o += ana('예약이 다 오지는 않는다', `<p>오전에 환자가 몰리고 오후에는 한산합니다. 오전의 가장 붐비는 때에 맞춰 의사를 두면 아무도 기다리지 않지만, 오후에는 의사들이 놉니다. 의사를 줄이면 오전 환자가 <b>대기실</b>에서 기다렸다가 한산한 시간에 진료를 받습니다. 대기실이 buffer입니다. "얼마까지 기다릴 수 있습니까?"를 접수에서 물으면 의사를 몇 명 둘지가 나옵니다. 급한 환자만 따로 약속하고 나머지는 대기실로 보냅니다.</p>
${fig(120, [B(80, 30, 130, 44, 'b', ['오전에 몰려 옴'], { s: 11.5 }), `<rect x="290" y="30" width="180" height="44" rx="4" fill="none" stroke="${C.o}" stroke-width="2"/>`, ...[0, 1, 2, 3, 4].map(i => `<circle cx="${310 + i * 35}" cy="52" r="10" fill="${C.o}">${an('opacity', '1;1;0;0;1', 8, `0;${0.1 + i * 0.15};${0.2 + i * 0.15};0.98;1`)}</circle>`), B(550, 30, 130, 44, 'g', ['의사 한 명'], { s: 11.5 }), A(214, 52, 286, 52, 'k'), A(474, 52, 546, 52, 'k'), M(380, 104, '대기실(가운데)이 몰림을 펴 줍니다', { s: 12, c: 'n', w: 1 })], '대기실의 환자가 하나씩 줄어듭니다.', true)}`);
o += video({ t: '같은 맞바꿈의 두 얼굴', k: [[...K13, '숫자로 견줍니다. <b>1 Gb/s</b>의 link, user마다 active일 때 <b>100 Mb/s</b>, active인 것은 시간의 <b>10%</b>. circuit switching이면 <b>10명</b>입니다. packet switching이면 <b>35명</b>을 받아도 10명보다 많이 동시에 active일 확률이 <b>0.0004보다 작습니다</b>. 다음 장에서 packet switching이 bursty data에 좋다고 적고, 지나친 congestion이 가능하다는 것을 값으로 적습니다.']],
 m: [[...L9, '7.1.2절', 11, 'queuing delay를 식으로 적습니다. 도착이 random하고 memoryless하면 평균 queuing delay는 service time을 단위로 <b>1 / (1 − ρ)</b>이고(ρ는 나가는 선의 utilization), utilization이 100%에 가까워지면 delay가 급히 자랍니다. 평균 delay를 어느 값 아래로 묶으려면 link의 capacity 얼마를 <b>평균적으로 비워 두어야</b> 한다고 적습니다. 그리고 asynchronous system이 isochronous network의 갑작스러운 <b>busy signal</b>을 점점 늘어나는 delay라는 완만한 trade-off로 바꾼 것처럼 보인다고 적습니다.']],
 h: `<p><b>Kurose의 예에서 SMG를 셈할 수 있습니다.</b> 35명의 peak를 더하면 3.5 Gb/s이고 선은 1 Gb/s이니 3.5입니다(이 노트의 계산). circuit switching은 10명에 1입니다. 슬라이드 14의 식이 Kurose의 숫자에 그대로 들어맞습니다.</p>
<p>세 자료가 "값"을 서로 다르게 잽니다. Keshav는 <b>worst-case delay</b>를 봅니다. burst가 정해져 있으니 가장 나쁜 경우를 셈할 수 있고, 그것을 약속할 수 있습니다. Kurose는 <b>확률</b>을 봅니다. 0.0004의 확률로 넘친다는 것이고, 넘칠 때 무슨 일이 생기는지는 약속하지 않습니다. MIT 교재는 <b>평균</b>을 봅니다. 1 / (1 − ρ)는 평균 delay입니다. ATM이 worst case를 고른 것은 약속하려 했기 때문이고, 그러려면 source가 얼마나 bursty한지를 미리 말해야 합니다. 13.3절의 traffic descriptor가 그것입니다(이 문단은 이 노트의 풀이).</p>
<p>교재의 "busy signal이 완만한 trade-off로 바뀌었다"는 문장이 이 절의 한 줄 요약입니다. 전화망은 받거나 거절하거나 둘 중 하나였고(2.1절), packet은 그 사이를 delay로 채웁니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.3의 "Packet switching versus circuit switching" 두 장과 MIT 교재 7.1.2절(${skp(11)})을 읽고 적었습니다. SMG 3.5와 세 잣대의 견줌은 <b>이 노트의 계산과 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`statistical multiplexing의 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a> · bursty함을 숫자로 말하기. <a class="xlink to-neteng" href="ch13-flow-control.html#s13-3">🧭 13.3절 Traffic Descriptor</a> · <a class="xlink to-neteng" href="ch13-flow-control.html#s13-5">🧭 13.5절 LBAP와 Leaky Bucket</a>`, `link를 얼마나 깔까. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-13">🧭 14.13절 Capacity Planning</a>`, `LTE의 eNB는 무선 자원을 UE마다 떼어 두지 않고 그때그때 나눠 줍니다. 같은 원리가 무선 구간에 쓰인 것입니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`]);

/* ---------------- 4.9 ---------------- */
o += h2('s4-9', '4.9', 'Integrated service와 Challenges — IP와의 만남');
o += book(15, '슬라이드 15–17', `<p><b>5. Integrated service (슬라이드 15).</b> 전에는 voice, video, data traffic이 <b>따로따로의 network</b>로 갔습니다. integration은 관리하기 쉽고, 새로운 service를 낳습니다. ATM network는 어떻게 integrated service를 줄까요?</p>
<ul>
  <li><b>많은 bandwidth</b>: hardware-oriented switching.</li>
  <li><b>서로 다른 traffic type의 지원</b>: signaling, admission control, easier scheduling, resource reservation.</li>
</ul>
<p><b>Challenges (슬라이드 16).</b></p>
<table>
  <tr><th>숙제</th><th>슬라이드의 말</th></tr>
  <tr><td>quality of service</td><td>정의는 됐지만 <b>쓰이지 않습니다!</b> 아직 연구가 필요합니다</td></tr>
  <tr><td>scaling</td><td>경험이 거의 없습니다</td></tr>
  <tr><td>다른 LAN 기술과의 경쟁</td><td>Fast Ethernet, FDDI</td></tr>
  <tr><td>standardization</td><td>political, slow</td></tr>
</table>
<p><b>Challenges: IP (슬라이드 17).</b> IP는 거대하고 빠르게 자라는 <b>non-ATM infrastructure</b>입니다. interoperation은 골칫거리입니다(슬라이드의 말로 "a pain in the neck"). design philosophy가 뿌리부터 다르기 때문입니다.</p>
<ul>
  <li>connectionless 대 connection-oriented</li>
  <li>resource reservation 대 best-effort</li>
  <li>QoS requirement를 나타내는 방식이 다름</li>
  <li>routing protocol이 다름</li>
</ul>`);
o += why({ t: '다섯 개념이 여기에서 만난다', q: '슬라이드 15는 integrated service를 주는 길로 둘을 듭니다. 많은 bandwidth, 그리고 traffic type의 지원. 앞의 네 개념이 여기에 어떻게 들어가 있을까? 그리고 잘 짠 설계가 왜 "정의는 됐지만 쓰이지 않는다"가 됐을까?',
 h: `<p><b>둘째 줄의 네 낱말이 앞 절들의 결과입니다.</b></p>
<ul>
  <li><b>hardware-oriented switching</b>(많은 bandwidth): 작은 Id를 표에서 바로 찾고(4.4절), 크기가 같아 fabric이 한 박자로 돕니다(4.6절).</li>
  <li><b>signaling</b>: 연결을 세울 때 "무엇을 바라는가"를 말할 자리가 있습니다(4.5절).</li>
  <li><b>admission control</b>: setup 때 받을지 말지를 정합니다. 받은 것만 약속하면 됩니다(14.11절).</li>
  <li><b>easier scheduling</b>: cell이 같은 크기라 차례만 세면 됩니다(4.6절).</li>
  <li><b>resource reservation</b>: per-VCI state에 떼어 둔 것을 적고(4.5절), 얼마를 떼어야 하는지는 delay와의 맞바꿈으로 정합니다(4.8절).</li>
</ul>
<p>voice는 작은 cell로 빨리 떠나고 약속된 줄에 서며, data는 남는 자리를 나눠 씁니다. 한 network에 둘이 함께 삽니다. 설계는 맞물려 있습니다.</p>
<p><b>그런데 약속은 끝에서 끝까지 이어져야 값이 있습니다.</b> QoS는 길 위의 모든 switch가 지켜야 하고, 양 끝의 application이 그것을 청할 수 있어야 합니다. 슬라이드 4가 말했듯 desktop은 IP가 가졌습니다. application은 IP로 말하고, IP는 3.8절의 철학대로 network에 아무것도 청하지 않습니다. ATM이 가운데에 깔려도 그 위를 지나는 것은 best-effort의 IP packet이고, 그러면 ATM의 QoS는 청하는 이가 없습니다. "defined, but not used"입니다(이 문단은 이 노트의 풀이).</p>
<p>슬라이드 17의 네 줄은 이 어긋남의 목록입니다. IP packet은 setup 없이 오는데 ATM은 연결이 있어야 나릅니다(4.5절의 셋째 길, datagram용 VCI가 이 틈을 메우는 한 가지입니다). IP는 주소로, ATM은 제 주소와 제 routing으로 길을 찾으니 표가 두 벌입니다. 3.9절에서 Internet의 숙제였던 것들(QoS, 약속)이 ATM의 장점이고, ATM의 숙제(scaling, 경험, 느린 표준)가 Internet의 장점입니다. 두 장의 Challenges는 서로의 거울입니다.</p>`,
 fig: fig(280, [T(20, 22, '뿌리부터 다른 두 철학', { w: 1 }), B(60, 46, 240, 34, 'g', ['ATM'], { s: 13 }), B(460, 46, 240, 34, 'b', ['IP'], { s: 13 }), ...[['connection-oriented', 'connectionless'], ['resource reservation', 'best-effort'], ['QoS를 말하는 제 방식', 'QoS를 말하는 다른 방식'], ['제 routing protocol', '다른 routing protocol']].map(([a, b], i) => `<g>${an('opacity', '0.25;0.25;1;1', 8, `0;${0.1 + i * 0.18};${0.18 + i * 0.18};1`)}${B(60, 92 + i * 38, 240, 30, 'g', [a], { s: 11.5 })}${B(460, 92 + i * 38, 240, 30, 'b', [b], { s: 11.5 })}${ln(304, 107 + i * 38, 456, 107 + i * 38, C.r, 1.5, ' stroke-dasharray="5 4"')}${M(380, 102 + i * 38, '≠', { s: 13, c: 'r', w: 1 })}</g>`),
  M(380, 262, '네 줄은 슬라이드 17의 것입니다', { s: 11, c: 'k' })], '네 가지 어긋남이 차례로 켜집니다.', true),
 think: ['IP packet 하나를 ATM network로 나르려면 무엇이 먼저 있어야 합니까? packet마다 연결을 세우면 어떻게 되고, 연결 하나를 계속 열어 두면 무엇을 잃습니까?', '3.9절의 Internet의 숙제와 이 절의 ATM의 숙제를 나란히 적어 보세요. 한쪽의 숙제가 다른 쪽의 장점인 것을 몇 쌍 찾을 수 있습니까?'],
 basis: `integrated service와 두 길은 ${sd(15)}에, 네 숙제는 ${sd(16)}에, IP와의 어긋남은 ${sd(17)}에 있습니다. 네 낱말을 앞 절에 이은 것, "쓰이지 않는" 까닭의 풀이, 두 장이 거울이라는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('진료소 환자를 받는 종합병원', `<p>종합병원이 문을 열었는데 동네 사람들은 이미 진료소 방식에 익숙합니다. 예약 없이 오고, 번호표를 받을 줄 모르고, "얼마나 급한가"를 묻는 접수 용지를 비워 둡니다. 병원은 이들을 위해 <b>예약 없는 창구</b> 하나를 엽니다. 환자는 늘어나지만, 병원이 자랑하던 예약과 급한 순서는 그 창구에서 쓰이지 않습니다. 용지에 아무도 적지 않기 때문입니다.</p>
${fig(120, [B(90, 26, 180, 44, 'b', ['예약 없이 오는 환자'], { s: 11.5 }), B(490, 26, 180, 44, 'g', ['예약으로 짜인 병원'], { s: 11.5 }), `<g>${an('opacity', '0.25;1;0.25', 3, '0;0.5;1')}${B(310, 30, 140, 36, 'o', ['예약 없는 창구'], { s: 11 })}</g>`, M(380, 104, '이어 주는 창구에서는 병원의 장점이 쉬고 있습니다', { s: 12, c: 'n', w: 1 })], '가운데 창구가 깜박입니다.', true)}`);
o += video({ t: '그 뒤 Internet이 스스로 해 본 것', k: [[...K41, 'service model 표의 오른쪽 두 열이 Internet 쪽의 시도입니다. <b>Intserv Guaranteed</b>(RFC 1633)는 bandwidth, loss, order, timing을 모두 "yes"로 적고, <b>Diffserv</b>(RFC 2475)는 "possible", "possibly", "possibly", "no"로 적습니다. 그 다음 장이 best-effort의 성공을 돌아보는 장입니다.'], [...K13, '"packet switching으로 circuit 같은 behavior를 주려면?"이라는 물음에 "It\'s complicated"라고 답하고, packet switching을 되도록 circuit처럼 만들려는 여러 기법을 배울 것이라고 적습니다.']],
 m: [[...L9, '7.1.3절', 14, 'buffer가 차면 packet을 버리는 network를 <b>best-effort network</b>라 부르고, 버려진 것을 다시 보내는 일은 다른 곳이 맡아야 한다고 적습니다. 반대쪽은 guaranteed-delivery network입니다.']],
 h: `<p><b>슬라이드 4의 "Internet technology + ATM philosophy"가 Kurose의 표에 열로 놓여 있습니다.</b> Intserv는 ATM의 약속(네 칸 모두 yes)을 IP 위에서 하려던 것이고, Diffserv는 그보다 덜 약속합니다. Keshav가 1997년에 "생각은 계속 영향을 준다"고 한 것의 실제 이름들입니다. 14.10절의 RSVP가 그 signaling이었습니다.</p>
<p>Kurose는 그 표의 끝에서 best-effort가 이겼다고 돌아봅니다(4.1절의 🎬). 까닭으로 든 것 가운데 "bandwidth를 넉넉히"와 "service를 사용자 가까이에"는 약속하는 대신 <b>모자람을 없애는</b> 길입니다. 4.8절의 맞바꿈에서 왼쪽 끝(선을 넉넉히)으로 돌아간 셈입니다. link가 싸지자 아낄 까닭이 줄었습니다(이 문단의 뒤 두 문장은 이 노트의 풀이).</p>
<p>MIT 교재는 약속하지 않는 쪽에서 시작합니다. best-effort network를 먼저 정의하고, 그 위에서 끝이 무엇을 해야 하는지로 7장의 나머지를 씁니다. ATM의 길(가운데가 약속한다)은 교재가 가지 않은 길입니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.1의 service model 표와 1.3의 "Packet switching versus circuit switching" 장, MIT 교재 7.1.3절(${skp(14)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`Internet 쪽의 숙제. <a class="xlink to-neteng" href="ch03-internet.html#s3-9">🧭 3.9절 Challenges</a> · 전화망 쪽의 숙제. <a class="xlink to-neteng" href="ch02-telephone.html#s2-10">🧭 2.10절</a>`, `받는 쪽이 예약하는 IP의 signaling. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-10">🧭 14.10절 RSVP</a> · <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-11">🧭 14.11절 Admission Control</a> · 아직 답이 없는 것들. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-14">🧭 14.14절</a>`, `IP를 ATM 위에 얹는 길들. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-13">🧭 15.13절 IP-over-ATM ①</a> · <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-14">🧭 15.14절 IP-over-ATM ②</a>`, `LTE는 voice를 IP packet으로 나르면서 voice에 맞는 대우를 따로 마련합니다. integrated service의 물음을 IP 위에서 푼 한 가지입니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-2">📡 무선 8.2절 IMS VoIP</a>`]);

export const PB = o;
