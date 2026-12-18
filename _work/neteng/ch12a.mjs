import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const RDT = ['nyUHUtmxWg0', 'vxgH6r-II2Q'], TCPV = ['UYJP-6mhF6E', 'E4I6t0mI_is'];

/* ---------------- 12.1 ---------------- */
o += h2('s12-1', '12.1', 'Bit Error 찾기 — CRC와 Checksum');
o += book(2, '슬라이드 2–4', `<p><b>CRC (슬라이드 2).</b> CRC가 찾아내는 것:</p>
<ul>
  <li><b>모든</b> 1 bit error</li>
  <li><b>거의 모든</b> 2 bit error</li>
  <li>error의 수가 <b>홀수</b>인 모든 경우</li>
  <li>generator의 길이가 M일 때, 길이 M까지의 <b>모든 burst</b></li>
  <li>더 긴 burst는 놓칠 확률이 2<sup>−m</sup></li>
</ul>
<p><b>구현 (슬라이드 3).</b></p>
<table>
  <tr><th>하드웨어</th><th>소프트웨어</th></tr>
  <tr><td><b>shift register</b>로 지나가는 대로(on-the-fly) 계산. ASIC이나 FPGA로 쉽게 구현</td><td>16 bit word마다의 나머지를 <b>미리 계산</b>해 두고, 나머지를 running sum에 더함. 16 bit block마다 <b>lookup 한 번</b></td></tr>
</table>
<p><b>소프트웨어 방식 (슬라이드 4).</b> 효율이 중요합니다. <b>data byte 하나하나를 한 번만</b> 건드려야 합니다. CRC 말고 TCP, UDP, IP가 쓰는 방식이 있습니다. 셋 다 같습니다.</p>
<ol>
  <li>data byte를 <b>16 bit 정수</b>로 봅니다.</li>
  <li><b>end-around carry</b>로 더합니다(넘친 올림을 맨 아래에 다시 더함).</li>
  <li>그 결과의 <b>one's complement</b>가 checksum입니다.</li>
</ol>
<p>모든 1 bit error를 잡습니다. 더 긴 error는 1/65536의 확률로 놓칩니다.</p>
${note('슬라이드 2는 generator의 길이를 대문자 M으로, 확률은 소문자 m으로 적습니다. 같은 값으로 읽었습니다.')}`);
o += why({ t: 'TCP는 왜 약한 checksum을 쓰나', q: 'CRC가 burst까지 잡아 주는 더 좋은 검출 방법인데, TCP, UDP, IP는 왜 그보다 약한 "16 bit씩 더하기"를 골랐을까?',
 h: `<p>누가 계산하는지가 다릅니다. link 계층의 CRC는 <b>하드웨어</b>가 합니다. bit가 선을 지나가는 동안 shift register가 함께 돌아갑니다. 속도 걱정이 없으니 강한 검출을 고릅니다. TCP와 IP의 checksum은 <b>CPU가 소프트웨어로</b> 합니다. packet의 모든 byte를 읽어야 하므로 이것이 packet 처리에서 가장 비싼 일이 되기 쉽습니다. 6장의 말로 bottleneck입니다. 그래서 슬라이드 4가 "data byte를 한 번만 건드려라"를 맨 위에 적습니다.</p>
<p>덧셈은 CPU가 가장 잘하는 일입니다. 16 bit씩 더하기는 data를 복사하는 loop 안에 끼워 넣을 수 있어서, byte를 <b>따로 한 번 더 읽지 않아도</b> 됩니다. 값은 검출력입니다. 덧셈은 순서를 모릅니다. 16 bit word 둘의 자리가 바뀌어도 합은 같습니다. 그래도 이 약함을 견딜 수 있는 까닭이 있습니다. 대부분의 link가 <b>이미 CRC로 한 번 걸렀기</b> 때문입니다. transport의 checksum은 link가 지켜 주지 못하는 곳(router의 memory 안)에서 생긴 드문 사고를 잡는 두 번째 그물입니다.</p>`,
 fig: fig(250, [T(20, 22, '같은 data, 두 가지 검사', { w: 1 }), T(20, 66, 'link: CRC', { s: 12, c: 'b', w: 1 }), ...Array.from({ length: 16 }, (_, i) => `<rect x="${150 + i * 26}" y="50" width="22" height="24" rx="3" fill="${C.b}" opacity="0.3">${an('opacity', '0.3;1;0.3;0.3', 5, `0;${(i + 1) / 20};${(i + 2) / 20};1`)}</rect>`), B(590, 46, 140, 32, 'b', ['shift register'], { s: 12 }), M(360, 96, 'bit가 지나가는 동안 하드웨어가 계산. 강하게 검출', { s: 11.5, c: 'k' }),
  T(20, 150, 'TCP: 더하기', { s: 12, c: 'o', w: 1 }), ...[0, 1, 2, 3].map(i => `<rect x="${150 + i * 106}" y="134" width="98" height="24" rx="3" fill="${C.o}" opacity="0.3">${an('opacity', '0.3;1;0.3;0.3', 5, `0;${(i + 1) / 6};${(i + 2) / 6};1`)}</rect>` + M(199 + i * 106, 151, '16 bit', { s: 11, c: 'n', w: 1 })), B(590, 130, 140, 32, 'o', ['CPU의 덧셈'], { s: 12 }), M(360, 180, '복사하는 loop에서 word마다 덧셈 한 번. 싸지만 약하게 검출', { s: 11.5, c: 'k' }),
  M(380, 214, 'link가 CRC로 먼저 거르고, transport는 그 뒤의 드문 사고를 잡습니다', { s: 12, c: 'n', w: 1 }), M(380, 236, '그림은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위는 bit 하나씩, 아래는 16 bit씩 불이 켜집니다.', true),
 think: ['슬라이드 2는 "error의 수가 홀수인 모든 경우"를 잡는다고 합니다. bit 하나짜리 parity도 같은 것을 잡습니다. CRC가 parity보다 더 주는 것은 무엇일까요?', '16 bit checksum이 긴 error를 1/65536의 확률로 놓친다는 것은 어떤 가정에서 나온 숫자일까요? error가 아무렇게나 생긴다면 엉뚱한 data가 우연히 같은 합이 될 확률을 생각해 보세요.'],
 basis: `CRC의 검출 범위는 ${sd(2)}에, 두 구현은 ${sd(3)}에, "한 번만 건드려라"와 TCP/UDP/IP의 방식은 ${sd(4)}에 있습니다. 누가 계산하는가로 둘을 가른 설명과 "두 번째 그물"은 <b>이 노트의 풀이</b>이고, link의 checksum이 있는데도 transport가 checksum을 두는 까닭은 Saltzer·Kaashoek 교재 7.5.5절(${skp(74)})에 있습니다.` });
o += trade({ t: '검출력을 내주고 CPU 시간을 아낀다', lack: 'packet마다 쓸 수 있는 <b>CPU 시간</b>. 모든 byte를 읽는 일은 비쌉니다', spare: '검출력의 여유. link가 CRC로 이미 대부분을 걸렀습니다', tech: 'data를 16 bit 정수로 보고 end-around carry로 <b>더하기만</b> 합니다. 복사하면서 함께 계산합니다.', ne: 3, paid: '<b>검출력</b>. 긴 error를 1/65536로 놓치고, word의 순서가 바뀐 것은 알지 못합니다',
 g: [['lack', 'byte마다의 계산', 80, 20], ['spare', 'link가 거르고 남은 error', 10, 10], ['paid', '놓치는 error', 2, 12]], note: '소프트웨어 CRC → 16 bit 덧셈. 길이는 예시입니다.',
 h: '6장의 방법 그대로입니다. 가장 비싼 곳(byte를 읽는 loop)을 찾아 그곳의 일을 줄입니다. 줄일 수 있었던 것은 다른 계층이 이미 같은 일을 하고 있었기 때문입니다.',
 basis: `"touch each data byte only once"와 1/65536은 ${sd(4)}에 있습니다. word의 순서를 모른다는 것과 bottleneck으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('이삿짐 상자의 무게 재기', `<p>이삿짐을 보낼 때 상자가 도중에 바뀌지 않았는지 알고 싶습니다. 꼼꼼한 방법은 상자마다 <b>물건 목록을 봉인 딱지</b>에 적는 것입니다. 물건이 하나라도 바뀌면 딱지와 어긋납니다. 대신 딱지를 만드는 기계가 있어야 합니다(CRC). 손쉬운 방법은 상자의 <b>무게</b>만 적는 것입니다. 저울에 올리기만 하면 됩니다. 물건이 빠지면 무게가 달라져 알 수 있지만, 책 두 권의 <b>자리가 바뀐 것</b>은 무게로는 모릅니다(checksum).</p>
${fig(150, [B(60, 36, 240, 64, 'b', ['봉인 딱지 (CRC)', '기계가 필요. 꼼꼼함'], { s: 12 }), B(460, 36, 240, 64, 'o', ['무게 (checksum)', '저울만 있으면 됨. 빠름'], { s: 12 }), `<g>${an('opacity', '0;1;1;0', 5)}${M(580, 122, '책 두 권의 자리가 바뀌어도 무게는 같음', { s: 11.5, c: 'r', w: 1 })}</g>`, M(180, 122, '무엇이 바뀌어도 어긋남', { s: 11.5, c: 'g', w: 1 }), M(380, 144, '화물차 회사는 딱지를, 받는 사람은 저울을 씁니다', { s: 11, c: 'k' })], '오른쪽 아래 글이 무게의 약점입니다.', true)}`);
o += video({ t: '검출의 원리부터', k: [['6.2', 'Error Detection and Correction', ['x-rQ3RiI7I0'], '검출의 틀을 먼저 세웁니다. data D에 검사용 bit(EDC)를 붙여 보내고, 받는 쪽이 둘을 맞춰 봅니다. <b>검출은 100% 믿을 수 없고</b>, EDC가 클수록 잘 잡습니다. 세 가지를 차례로 봅니다. <b>parity</b>(2차원으로 놓으면 1 bit error를 재전송 없이 <b>고치기</b>까지), <b>Internet checksum</b>, <b>CRC</b>. CRC는 generator G(r + 1 bit)로 나눠떨어지게 r bit를 붙이는 것이고, r + 1 bit보다 짧은 burst를 모두 잡습니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.5절', 73, '왜 link에 checksum이 있는데 transport에 <b>또</b> 두는지를 end-to-end argument로 답합니다. link의 checksum은 data가 <b>link 위에 있는 동안만</b> 지킵니다. forwarding node의 memory에 있을 때, 쪼개고 다시 모을 때, 응용의 buffer로 복사할 때는 무방비입니다.']],
 h: `<p><b>Keshav는 결과를, Kurose는 원리를.</b> Keshav 슬라이드 2는 CRC가 <b>무엇을 잡는지</b>만 나열합니다. Kurose 6.2절은 <b>어떻게</b> 계산하는지(mod 2 나눗셈의 나머지)를 예제로 보입니다. Keshav의 "길이 M까지의 burst"와 Kurose의 "r + 1 bit보다 짧은 burst"는 같은 성질을 다르게 적은 것으로 읽힙니다(generator의 길이를 세는 방법이 다릅니다. 이 문장은 이 노트의 풀이).</p>
<p>MIT 교재는 계산법을 다루지 않고 <b>어디에 둘 것인가</b>를 묻습니다. 그리고 한 걸음 더 갑니다. 같은 논리라면 checksum의 가장 좋은 자리는 transport도 아니고 <b>응용 program</b>입니다. 그런데 현실의 응용은 transport의 checksum을 믿고 자기 것을 두지 않습니다. Keshav 슬라이드 4의 "TCP, UDP, IP가 모두 같은 방식"은 그 믿음을 받는 쪽입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 6.2의 "Error detection", "Parity checking", "Internet checksum", "Cyclic Redundancy Check (CRC)" 다섯 장을, MIT는 교재 7.5.5절(${skp(73)}–74)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서도 CRC는 아래쪽이 맡습니다. RLC의 STATUS PDU는 CRC가 붙은 transport block에 실려 가므로 잘못 읽힐 일이 드뭅니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4">📡 무선 5.4절 ARQ</a>`, `가장 비싼 곳을 찾아 줄이는 방법은 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck</a>`]);

/* ---------------- 12.2 ---------------- */
o += h2('s12-2', '12.2', 'Packet Error — Bit Error와 무엇이 다른가');
o += book(5, '슬라이드 5–8', `<p><b>Packet error (슬라이드 5).</b> bit error와 다릅니다. <b>종류</b>가 다릅니다. 지워지는 것(erasure)만이 아니라 duplication, insertion 따위가 있습니다. <b>고치는 법</b>도 다릅니다. redundancy가 아니라 <b>retransmission</b>입니다.</p>
<p><b>Packet error의 종류 (슬라이드 6–7).</b></p>
<table>
  <tr><th>종류</th><th>무엇인가</th><th>왜 생기나</th></tr>
  <tr><td><b>loss</b></td><td>packet이 오지 않음</td><td>고칠 수 없는 bit error. overflow로 buffer에서 버려짐(특히 bursty한 traffic). 쪼개진(fragmented) packet은 error를 불림</td></tr>
  <tr><td><b>duplication</b></td><td>같은 packet을 두 번 받음</td><td>보통 retransmission 때문</td></tr>
  <tr><td><b>insertion</b></td><td>다른 대화의 packet을 받음</td><td>header가 깨짐</td></tr>
  <tr><td><b>reordering</b></td><td>순서가 바뀌어 받음</td><td>보통 retransmission 때문. 순서를 바꾸는 router도 있음</td></tr>
</table>
<p>loss에 대해 슬라이드 6이 덧붙입니다. 같은 load라면 <b>burstiness가 클수록 loss가 많습니다</b>. loss rate는 burstiness, load, buffer 크기에 달려 있습니다. fragmentation에서는 packet이 <b>길수록</b> loss가 많습니다.</p>
<p><b>검출과 정정 (슬라이드 8).</b> 검출은 <b>sequence number</b>와 <b>timeout</b>으로, 정정은 <b>retransmission</b>으로 합니다.</p>`);
o += why({ t: '왜 redundancy가 아니라 다시 보내기인가', q: 'bit error는 여분의 bit를 덧붙여 받는 쪽이 스스로 고치게 할 수 있습니다. packet error는 왜 그렇게 하지 않고 다시 보내는 쪽을 택할까?',
 h: `<p>잃는 <b>덩어리의 크기</b>가 다릅니다. bit error는 packet 안의 bit 몇 개가 뒤집힌 것이라, 여분의 bit 조금으로 어디가 틀렸는지 찾아 고칠 수 있습니다. packet loss는 packet이 <b>통째로</b> 사라집니다. 사라진 것을 여분으로 되살리려면 packet만큼의 여분을 미리 보내야 합니다. loss가 드문데도 <b>늘</b> 그 값을 치릅니다. 다시 보내기는 <b>잃었을 때만</b> 값을 치릅니다. 대신 되돌아오는 길(ack)과 기다리는 시간이 필요합니다.</p>
<p>그런데 다시 보내기가 <b>새 error를 만듭니다</b>. 표의 "왜 생기나" 칸을 보면 duplication과 reordering의 까닭이 둘 다 retransmission입니다. ack가 늦었을 뿐인데 다시 보내면 같은 packet이 두 번 갑니다. 3번을 다시 보내는 사이 4, 5번이 먼저 닿으면 순서가 바뀝니다. loss를 고치려던 약이 두 가지 병을 더 낳았습니다. 그래서 error control은 retransmission 하나로 끝나지 않고, 이 장의 나머지가 필요합니다. sequence number는 그 세 가지(loss, duplication, reordering)를 한꺼번에 알아보게 하는 도구입니다.</p>`,
 fig: fig(260, [T(20, 22, '보낸 것: 1 2 3 4 5', { w: 1 }), ...[['loss', [1, 2, 4, 5], 'r', '3이 오지 않음'], ['duplication', [1, 2, 3, 3, 4, 5], 'o', '3이 두 번'], ['insertion', [1, 2, 'X', 3, 4, 5], 'p', '남의 packet X'], ['reordering', [1, 2, 4, 3, 5], 'b', '3과 4가 바뀜']].flatMap(([n, arr, c, t], r) => { const y = 46 + r * 46; return [T(20, y + 17, n, { s: 12, c, w: 1 }), ...arr.map((v, i) => { const odd = (n === 'duplication' && i === 3) || v === 'X' || (n === 'reordering' && (i === 2 || i === 3)); return `<rect x="${150 + i * 50}" y="${y}" width="42" height="26" rx="4" fill="${odd ? C[c] : C.k}" opacity="${odd ? 0.9 : 0.35}">${odd ? an('opacity', '0.4;1;0.4', 3) : ''}</rect>` + M(171 + i * 50, y + 18, String(v), { s: 12, c: 'n', w: 1 }); }), n === 'loss' ? `<rect x="250" y="${y}" width="42" height="26" rx="4" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="4 3">${an('opacity', '0.2;1;0.2', 3)}</rect>` : '', T(480, y + 17, t, { s: 11.5, c: 'k' })]; }),
  M(380, 240, 'loss의 그림은 빈자리를 보이려고 4, 5를 한 칸씩 띄우지 않았습니다. 예는 이 노트의 것입니다', { s: 11, c: 'k' })], '깜박이는 칸이 어긋난 곳입니다.', true),
 think: ['슬라이드 6은 "packet이 길수록 loss가 많다"고 합니다. packet 하나를 조각 열 개로 쪼갰는데 조각 하나를 잃으면 나머지 아홉은 어떻게 될까요?', '같은 load인데 burst가 크면 왜 loss가 많을까요? 9장의 buffer와 8장의 output queue를 떠올려 보세요.'],
 basis: `bit error와의 두 차이는 ${sd(5)}에, 네 종류와 그 까닭은 ${sd(6)}, ${sd(7)}에, 검출과 정정의 도구는 ${sd(8)}에 있습니다. 왜 retransmission인가의 설명과 "약이 병을 낳는다"는 정리는 <b>이 노트의 풀이</b>이고, at-least-once delivery가 duplicate를 만든다는 관찰은 Saltzer·Kaashoek 교재 7.5.2절(${skp(68)})에 있습니다.` });
o += ana('번호를 매긴 이삿짐 상자', `<p>이삿짐 상자 다섯 개를 화물차 여러 대로 나눠 보냅니다. 새집에서 생길 수 있는 일은 넷입니다. 상자가 <b>안 옵니다</b>(loss). 안 온 줄 알고 다시 보냈더니 처음 것도 뒤늦게 와서 <b>두 개</b>가 됩니다(duplication). <b>옆집 상자</b>가 섞여 옵니다(insertion). 3번보다 4번이 <b>먼저</b> 옵니다(reordering). 상자에 <b>번호</b>를 적어 두면 넷 가운데 셋을 바로 알아봅니다. 빈 번호, 같은 번호, 뒤바뀐 번호. 옆집 상자는 번호만으로는 모자라고 <b>누구네 이사인지</b>도 적혀 있어야 합니다.</p>
${fig(150, [...[1, 2, 3, 4, 5].map((n, i) => `<rect x="${80 + i * 80}" y="40" width="60" height="50" rx="5" fill="${n === 3 ? '#fde8e4' : '#eef4fb'}" stroke="${n === 3 ? C.r : C.b}" stroke-width="2">${n === 3 ? an('opacity', '1;0.15;1', 3) : ''}</rect>` + M(110 + i * 80, 72, String(n), { c: n === 3 ? 'r' : 'b', w: 1 })), B(520, 40, 200, 50, 'o', ['번호를 보면', '빈 곳, 겹친 곳, 뒤바뀐 곳'], { s: 11.5 }), M(380, 122, '3번이 깜박입니다. 왔다 안 왔다, 번호가 있으니 알 수 있습니다', { s: 11.5, c: 'k' })], '깜박이는 상자가 빠진 번호입니다.', true)}`);
o += video({ t: '믿을 수 없는 channel을 한 겹씩', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, 'channel을 <b>조금씩 나쁘게</b> 만들며 protocol을 키웁니다. bit가 뒤집히는 channel(rdt2.0: checksum + ACK/NAK), ACK와 NAK마저 깨지는 경우(rdt2.1: sequence number), NAK 없이 가기(rdt2.2), packet을 <b>잃는</b> channel(rdt3.0: timer). 단계마다 "사람은 대화에서 이럴 때 어떻게 하나?"를 묻습니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.2–7.5.3절', 67, '보장의 이름으로 나눕니다. 잃지 않기는 <b>at-least-once</b>(끈질긴 sender: nonce, timer, 재시도, ack), 겹치지 않기는 <b>at-most-once</b>(받는 쪽이 본 nonce의 표를 지님). 둘을 합친 것이 exactly-once입니다. 앞의 것이 뒤의 문제를 <b>만든다</b>는 점을 분명히 적습니다. at-least-once는 duplicate를 낳는 경향이 있습니다.']],
 h: `<p><b>세 가지 차림표.</b> Keshav는 <b>error의 종류</b>(loss, duplication, insertion, reordering)로 나누고, MIT 교재는 <b>보장의 종류</b>(at-least-once, at-most-once, 순서, integrity)로 나누고, Kurose는 <b>channel의 나쁨</b>을 한 단계씩 올립니다. 같은 도구(checksum, sequence number, ack, timer)가 세 곳에 모두 나옵니다.</p>
<p>MIT 교재에는 Keshav 슬라이드에 없는 정직한 한계가 있습니다. sender가 재시도를 다 하고도 ack를 못 받았을 때, 일어난 일은 둘 가운데 하나입니다. data가 <b>가지 않았거나</b>, 갔는데 <b>ack가 돌아오지 않았거나</b>. 그리고 둘을 가릴 방법은 없습니다. "이 딜레마는 통신 시스템에 본디 들어 있다." Kurose의 rdt 단계에는 insertion이 없습니다. 그것은 Keshav 12.5절의 몫입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "rdt2.0", "rdt2.0 has a fatal flaw!", "rdt2.2: a NAK-free protocol", "rdt3.0: channels with errors and loss" 장들을, MIT는 교재 7.5.2절(${skp(67)}–68)과 7.5.3절(${skp(71)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC는 세 가지를 모두 다룹니다. 뒤섞여 온 PDU를 SN으로 줄 세우고(reordering), 같은 SN은 버리고(duplication), 빠진 SN을 다시 받습니다(loss). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-3">📡 무선 5.3절 Reordering</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4">📡 5.4절 ARQ</a>`, `LTE에서 순서가 뒤바뀌는 까닭도 재전송입니다. MAC의 HARQ가 stop-and-wait 여러 개를 나란히 돌리기 때문입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a>`, `buffer가 넘쳐 버리는 쪽의 이야기는 9장에 있습니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-11">🧭 9.11절</a>`]);

/* ---------------- 12.3 ---------------- */
o += h2('s12-3', '12.3', 'Sequence Number — 번호 하나로 네 가지를 본다');
o += book(9, '슬라이드 9–10', `<p><b>Sequence number (슬라이드 9).</b> header마다 들어 있습니다. <b>다시 보내는 것이 아닌</b> packet마다 하나씩 늘어납니다. <b>sequence space</b>는 가능한 모든 sequence number의 집합입니다. 3 bit라면 {0, 1, 2, 3, 4, 5, 6, 7}입니다.</p>
<p><b>Sequence number 쓰기 (슬라이드 10).</b></p>
<table>
  <tr><th>error</th><th>어떻게 알아보나</th></tr>
  <tr><td><b>loss</b></td><td>sequence space의 <b>빈틈</b>으로 receiver가 알아챔. 예: 0, 1, 2, 5, 6, 7을 받음 → 3, 4를 잃음</td></tr>
  <tr><td><b>reordering</b>, <b>duplication</b></td><td>번호의 순서와 겹침으로</td></tr>
  <tr><td><b>insertion</b></td><td>받은 번호가 기대한 것과 <b>"아주 다르면"</b> (뒤에서 더 봄)</td></tr>
</table>
<p>loss에 대해 덧붙입니다. <b>ack는 cumulative sequence number</b>를 싣습니다. 여기에는 <b>redundant한 정보</b>가 들어 있습니다. 한동안 ack가 없으면 sender는 loss를 의심합니다.</p>`);
o += why({ t: 'cumulative ack는 왜 겹치게 말하나', q: 'ack가 "방금 5번 받았다"고만 말해도 될 텐데, 왜 "5번까지 <b>모두</b> 받았다"는 식으로, 앞의 ack가 이미 한 말을 되풀이하게 만들었을까?',
 h: `<p>ack도 packet이고, ack도 <b>잃기 때문</b>입니다. ack가 "3번 받음", "4번 받음", "5번 받음"처럼 하나씩만 말한다면, "4번 받음"을 잃는 순간 sender는 4번이 갔는지 알 길이 없습니다. 4번을 다시 보내야 하고, 받는 쪽에는 duplicate가 생깁니다. ack 하나를 잃을 때마다 data 하나를 헛되이 다시 보냅니다.</p>
<p>cumulative ack는 말을 <b>겹치게</b> 합니다. "5번까지 모두 받았다"에는 "3번 받음"과 "4번 받음"이 들어 있습니다. 앞의 ack 둘을 잃어도 이것 하나만 닿으면 됩니다. 슬라이드가 "redundant information"이라고 적은 것이 이것입니다. ack에는 따로 sequence number도 timer도 붙이지 않았는데, 내용이 겹치는 것만으로 ack의 loss를 견딥니다. 값은 정밀함입니다. "5번까지"라는 말로는 "3번은 빠졌지만 4, 5번은 받았다"를 전할 수 없습니다. 이 한계가 12.10절의 selective retransmission을 부릅니다.</p>`,
 fig: fig(250, [T(20, 22, 'ack 하나를 잃었을 때', { w: 1 }), T(20, 62, '하나씩 ack', { s: 12, c: 'r', w: 1 }), ...[3, 4, 5].map((n, i) => `<g ${n === 4 ? 'opacity="0.2"' : ''}>${B(170 + i * 150, 46, 120, 28, n === 4 ? 'r' : 'k', ['"' + n + ' 받음"' + (n === 4 ? ' ✕' : '')], { s: 12 })}</g>`), M(680, 64, '4는?', { s: 12, c: 'r', w: 1 }), M(400, 96, 'sender는 4번을 모릅니다. 다시 보냅니다', { s: 11.5, c: 'r' }),
  T(20, 146, 'cumulative', { s: 12, c: 'g', w: 1 }), ...[3, 4, 5].map((n, i) => `<g ${n === 4 ? 'opacity="0.2"' : ''}>${B(170 + i * 150, 130, 120, 28, n === 4 ? 'r' : 'g', ['"' + n + '까지 모두"' + (n === 4 ? ' ✕' : '')], { s: 12 })}</g>`), `<rect x="466" y="126" width="128" height="36" rx="6" fill="none" stroke="${C.g}" stroke-width="2.5">${an('opacity', '0.2;1;0.2', 3)}</rect>`, M(680, 148, '4도 앎', { s: 12, c: 'g', w: 1 }), M(400, 182, '"5까지 모두"가 잃어버린 ack의 말을 대신합니다', { s: 11.5, c: 'g' }),
  M(380, 216, '겹치게 말하면 ack를 잃어도 됩니다. 대신 "가운데만 빠졌다"는 말은 못 합니다', { s: 12, c: 'n', w: 1 }), M(380, 238, '예는 이 노트의 것입니다', { s: 11, c: 'k' })], '깜박이는 ack 하나가 앞의 둘을 덮습니다.', true),
 think: ['sequence number는 "다시 보내는 것이 아닌 packet마다" 늘어납니다. 다시 보내는 packet에 새 번호를 주면 무엇이 깨질까요?', '3 bit sequence number로 packet 열 개를 보내면 번호가 한 바퀴 돕니다. 받는 쪽이 "1번"을 봤을 때 처음 1번인지 둘째 바퀴의 1번인지 어떻게 가릴까요? (12.4절)'],
 basis: `sequence space와 "다시 보내지 않는 packet마다 늘어난다"는 ${sd(9)}에, 네 error의 검출과 cumulative ack의 "redundant information"은 ${sd(10)}에 있습니다. redundant가 왜 좋은지와 그 한계는 <b>이 노트의 풀이</b>입니다. 같은 생각(잃어도 되게 누적 값을 보낸다)이 Saltzer·Kaashoek 교재 7.5.6.4절(${skp(81)})의 window 허가 message 설명에 있습니다.` });
o += ana('"12번 상자까지 다 받았어요"', `<p>새집에서 상자를 받을 때마다 옛집에 문자를 보냅니다. "10번 받음", "11번 받음", "12번 받음". 문자 하나가 안 가면 옛집은 그 상자를 걱정합니다. 그래서 이렇게 씁니다. <b>"12번까지 다 받았어요."</b> 앞의 문자 둘이 안 가도 이 한 줄이면 옛집은 안심합니다. 다만 "11번만 안 왔고 12번은 왔어요"는 이 방식으로 말할 수 없습니다. 그때는 "10번까지 다 받았어요"를 되풀이할 수밖에 없습니다.</p>
${fig(150, [B(40, 44, 150, 56, 'b', ['새집', '(받는 쪽)'], { s: 12 }), B(560, 44, 150, 56, 'g', ['옛집', '(보내는 쪽)'], { s: 12 }), ...[0, 1, 2].map(i => `<g>${an('opacity', i < 2 ? '1;1;0.1;0.1' : '1;1;1;1', 5, '0;0.3;0.5;1')}<rect x="${220 + i * 6}" y="${40 + i * 22}" width="150" height="20" rx="4" fill="${i < 2 ? '#fde8e4' : '#eaf6ee'}" stroke="${i < 2 ? C.r : C.g}">${an('x', `${220 + i * 6};${390 + i * 6}`, 5)}</rect></g>`), M(380, 126, '앞의 두 문자는 가다가 사라져도 됩니다', { s: 11.5, c: 'k' }), M(380, 144, '마지막 한 줄이 "여기까지 다"를 말합니다', { s: 11.5, c: 'g', w: 1 })], '문자 셋이 가다가 둘이 흐려집니다. 하나면 충분합니다.', true)}`);
o += video({ t: 'sequence number가 처음 필요해지는 순간', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, 'sequence number가 <b>왜</b> 들어오는지를 보입니다. rdt2.0의 "치명적 결함": ACK나 NAK가 <b>깨지면</b> sender는 받는 쪽에서 무슨 일이 있었는지 모릅니다. 그냥 다시 보내면 duplicate가 될 수 있습니다. 그래서 packet에 sequence number를 붙이고 receiver는 duplicate를 버립니다. stop-and-wait에서는 번호가 0과 1, <b>1 bit면 충분</b>합니다.'], ['3.5', 'Connection-oriented Transport: TCP', TCPV, 'TCP의 번호는 packet이 아니라 <b>byte</b>를 셉니다. sequence number는 segment에 든 첫 byte의 번호이고, ACK는 <b>다음에 기대하는 byte</b>의 번호입니다(cumulative). 예: Seq=42, ACK=79로 문자 하나를 보내면 Seq=79, ACK=43이 돌아옵니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.2–7.5.3절', 67, 'sequence number를 처음에는 <b>nonce</b>(한 번만 쓰는 표지)라고 부릅니다. ack가 어느 segment의 것인지 가리는 데 쓰고, 받는 쪽은 본 nonce를 표에 적어 duplicate를 가립니다. 표가 끝없이 자라는 문제를 풀려고 nonce를 <b>차례로 늘어나는 번호</b>로 바꿉니다. 그러면 "이 번호까지는 ack를 받았다"는 한마디로 옛 nonce를 모두 지울 수 있습니다.']],
 h: `<p><b>번호가 필요한 까닭이 자료마다 다릅니다.</b> Keshav는 loss의 <b>빈틈</b>을 보려고, Kurose는 깨진 ACK 뒤의 <b>duplicate</b>를 가리려고, MIT 교재는 duplicate 표(<b>tombstone</b>이라고 부릅니다)를 <b>지우려고</b> 번호를 차례로 매깁니다. 셋을 합치면 Keshav 슬라이드 10의 표가 됩니다.</p>
<p>Kurose의 1 bit 번호와 Keshav 슬라이드 9의 3 bit 예는 다음 절의 물음을 엽니다. 번호는 몇 bit여야 하는가. stop-and-wait에서는 한 번에 하나만 떠 있으니 1 bit로 되고, 여럿이 떠 있으면 더 필요합니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "rdt2.0 has a fatal flaw!", "rdt2.1: discussion"과 3.5의 "TCP sequence numbers, ACKs" 두 장을, MIT는 교재 7.5.2절(${skp(67)})과 7.5.3절(${skp(71)}–72)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC AM도 cumulative ack를 씁니다. STATUS PDU의 ACK_SN은 "여기까지"를 말하고, 빠진 번호는 따로 적습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절</a>`, `PDCP는 header에 SN만 싣고, 그 위의 자리(HFN)는 양쪽이 저마다 셉니다. SN이 한 바퀴 돌면 HFN이 하나 늘어납니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-3">📡 무선 4.3절</a>`]);

/* ---------------- 12.4 ---------------- */
o += h2('s12-4', '12.4', 'Sequence Number의 크기와 MPL');
o += book(11, '슬라이드 11–13', `<p><b>Sequence number의 크기 (슬라이드 11).</b> sender가 ack에 실린 sequence number를 <b>헷갈리지 않을 만큼</b> 길어야 합니다. 예:</p>
<table>
  <tr><th>기호</th><th>뜻</th><th>예의 값</th></tr>
  <tr><td>R</td><td>보내는 속도</td><td>초당 100 packet 미만</td></tr>
  <tr><td>T</td><td>sender가 포기하기까지 기다리는 시간</td><td>200초</td></tr>
  <tr><td>A</td><td>receiver가 ack를 미룰 수 있는 시간</td><td>100초</td></tr>
  <tr><td>MPL</td><td>packet이 망 안에서 살아 있을 수 있는 최대 시간(<b>maximum packet lifetime</b>)</td><td>5분 = 300초</td></tr>
</table>
<p>packet을 내보낸 뒤 <b>900초</b>가 지나서도 그 ack가 올 수 있습니다. 그동안 900 × 100 = <b>90,000개</b>를 내보냈습니다. sequence space가 이보다 작으면 헷갈릴 수 있습니다. 그러니 sequence number는 log(90,000)보다 커야 하고, <b>적어도 17 bit</b>입니다. 일반적으로:</p>
<p style="text-align:center"><b>2<sup>seq_size</sup> &gt; R (2 MPL + T + A)</b></p>
<p><b>MPL (슬라이드 12).</b> 어떻게 묶을까요?</p>
<ul>
  <li>header에 <b>만든 시각</b>을 넣기: 너무 복잡합니다!</li>
  <li>header에 <b>counter</b>를 넣고 hop마다 줄이기: 투박하지만 됩니다. Internet이 씁니다. 망의 최대 지름과 forwarding 시간의 한계를 가정합니다.</li>
</ul>
<p><b>크기, 이어서 (슬라이드 13).</b> <b>ack가 없다면</b> 크기는 두 가지에 달려 있습니다.</p>
<ul>
  <li><b>reordering span</b>: packet의 순서가 얼마나 뒤바뀔 수 있나. 예: span이 128이면 7 bit보다 커야 함</li>
  <li><b>burst loss span</b>: 몇 개를 잇달아 잃을 수 있나. 예: 16개를 잇달아 잃을 수 있으면 4 bit보다 커야 함</li>
</ul>
<p>실제로는, 최악의 경우가 닥치기 전에 그 기술이 <b>낡아 사라지기를</b> 바랍니다!</p>`);
o += why({ t: '식에 MPL이 왜 두 번 들어가나', q: '2 MPL + T + A = 900초라는 계산에서, packet이 사는 시간 MPL은 왜 한 번이 아니라 두 번 더해질까? 그리고 번호가 모자라면 정확히 무슨 일이 생길까?',
 h: `<p>ack가 돌아오기까지의 <b>가장 늦은 길</b>을 따라가 보면 됩니다. sender는 packet을 처음 보낸 뒤 T초 동안 다시 보내기를 되풀이하다 포기합니다. 마지막으로 보낸 사본이 망 안에서 <b>MPL</b>만큼 떠돌다가 닿습니다. receiver가 ack를 <b>A</b>만큼 미룹니다. 그 ack가 다시 망 안에서 <b>MPL</b>만큼 떠돌다가 돌아옵니다. 가는 길에 한 번, 오는 길에 한 번입니다. T + MPL + A + MPL.</p>
<p>그 900초 동안 sender는 계속 새 packet을 보내며 번호를 씁니다. 번호가 한 바퀴 돌아 <b>같은 번호를 다시 쓰고 있는데</b> 옛 packet의 ack가 뒤늦게 닿으면, sender는 그것을 새 packet의 ack로 믿습니다. 새 packet은 사실 잃었는데 받았다고 여기고 넘어갑니다. <b>아무도 모르는 loss</b>가 됩니다. error control이 막으려던 바로 그 일입니다. 그래서 "가장 늦은 ack가 올 수 있는 시간 동안에는 번호를 되쓰지 않는다"가 조건이고, 그 시간에 보낼 수 있는 packet 수가 sequence space의 아래 한계입니다. MPL을 묶어야 하는 까닭도 여기 있습니다. packet이 얼마든지 오래 살 수 있다면 어떤 크기도 안전하지 않습니다.</p>`,
 fig: fig(260, [T(20, 22, '가장 늦은 ack가 오는 길 (예: 900초)', { w: 1 }), ...[['T = 200', 'k', 200, '포기할 때까지 다시 보냄'], ['MPL = 300', 'b', 300, '마지막 사본이 떠돎'], ['A = 100', 'o', 100, 'ack를 미룸'], ['MPL = 300', 'b', 300, 'ack가 떠돎']].reduce((a, [t, c, w, d], i) => { const px = w * 0.66; a.o.push(`<rect x="${a.x}" y="52" width="${px - 3}" height="30" rx="4" fill="${C[c]}" opacity="0.85"/>`, M(a.x + px / 2, 72, t, { s: 11.5, c: 'n', w: 1 }), M(a.x + px / 2, 100 + (i % 2) * 16, d, { s: 11, c: 'k' })); a.x += px; return a; }, { x: 80, o: [] }).o,
  `<circle cy="67" r="7" fill="${C.r}">${an('cx', '80;674', 8)}</circle>`, ln(80, 140, 674, 140, C.k, 1.5), M(80, 158, '0초', { s: 11, c: 'k' }), M(674, 158, '900초', { s: 11, c: 'k' }), T(20, 190, '그동안 보낸 packet: 900 × 100 = 90,000개', { s: 12, c: 'n', w: 1 }), T(20, 212, '2¹⁶ = 65,536 &lt; 90,000 &lt; 131,072 = 2¹⁷  →  17 bit', { s: 12, c: 'g', w: 1 }),
  M(380, 242, '이 시간 안에 번호가 한 바퀴 돌면, 늦게 온 옛 ack를 새 packet의 것으로 착각합니다', { s: 11.5, c: 'r', w: 1 })], '빨간 점이 900초 길을 지나갑니다. 숫자는 슬라이드 11의 예이고, 2의 거듭제곱은 이 노트가 적었습니다.', true),
 think: ['R이 100배가 되면(초당 10,000 packet) 번호는 몇 bit가 더 필요합니까? link가 빨라질수록 무엇이 문제가 될까요?', '슬라이드 12의 hop counter는 "시간"이 아니라 "hop 수"를 묶습니다. 그것으로 MPL(시간)이 묶인다고 말하려면 어떤 가정이 더 필요할까요?'],
 basis: `예의 네 값과 900초, 90,000, 17 bit, 일반식은 ${sd(11)}에, MPL을 묶는 두 방법은 ${sd(12)}에, ack가 없을 때의 두 span은 ${sd(13)}에 있습니다. 900초를 네 구간으로 풀어 읽은 것(슬라이드는 합만 적습니다)과 번호가 모자랄 때의 결과, 2의 거듭제곱 비교는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'header의 bit를 내주고 헷갈림을 막는다', lack: '<b>정확함</b>. 번호가 한 바퀴 돌면 옛 packet과 새 packet을 가릴 수 없습니다', spare: 'header의 자리. packet마다 몇 bit씩입니다', tech: '가장 늦은 ack가 올 수 있는 시간 동안 보낼 packet 수보다 sequence space를 크게 잡습니다.', ne: 2, paid: 'packet마다의 <b>header bit</b>(예에서 17 bit 이상), 그리고 MPL을 묶기 위한 <b>hop counter</b>',
 g: [['lack', '헷갈릴 수 있는 경우', 70, 2], ['spare', 'header의 빈자리', 60, 35], ['paid', 'sequence number의 bit 수', 10, 45]], note: '짧은 번호 → 넉넉한 번호. 길이는 예시입니다.',
 h: '슬라이드 13의 마지막 줄이 이 저울질의 속내를 드러냅니다. 최악의 경우에 꼭 맞추지 않고, 그 전에 기술이 낡기를 바란다는 것입니다. header의 bit는 모든 packet이 치르는 값이라 넉넉히 잡기가 쉽지 않습니다.',
 basis: `조건식은 ${sd(11)}에, "최악이 닥치기 전에 낡기를 바란다"는 ${sd(13)}에 있습니다. 저울질로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('한 자리 숫자만 쓰는 번호표', `<p>상자에 번호를 붙이는데 <b>딱지가 0부터 7까지 여덟 장</b>뿐입니다. 아홉째 상자에는 다시 0을 붙입니다. 옛집에 "0번 받았어요"라는 문자가 왔습니다. 첫째 상자일까요, 아홉째 상자일까요? 문자가 <b>일주일씩</b> 늦게 올 수 있다면 가릴 수 없습니다. 해법은 둘입니다. 딱지의 종류를 늘리거나(번호를 길게), "일주일 지난 문자와 상자는 <b>폐기</b>한다"는 규칙을 둡니다(MPL을 묶기). 둘은 한 쌍입니다. 폐기 기한이 있어야 딱지를 몇 장 만들지 계산할 수 있습니다.</p>
${fig(150, [...Array.from({ length: 10 }, (_, i) => `<rect x="${70 + i * 62}" y="40" width="50" height="46" rx="5" fill="${i % 8 === 0 ? '#fde8e4' : '#eef4fb'}" stroke="${i % 8 === 0 ? C.r : C.b}" stroke-width="2">${i % 8 === 0 ? an('opacity', '0.3;1;0.3', 3) : ''}</rect>` + M(95 + i * 62, 69, String(i % 8), { c: i % 8 === 0 ? 'r' : 'b', w: 1 })), M(380, 116, '첫째와 아홉째 상자가 둘 다 0번입니다', { s: 12, c: 'r', w: 1 }), M(380, 138, '"0번 받았어요"가 어느 쪽인지는 문자가 얼마나 늦을 수 있는지에 달렸습니다', { s: 11.5, c: 'k' })], '깜박이는 두 상자의 번호가 같습니다.', true)}`);
o += video({ t: 'window와 sequence space', k: [['3.4', 'Principles of Reliable Data Transfer', RDT, 'selective repeat의 <b>"딜레마"</b>를 그림으로 보입니다. 번호가 0, 1, 2, 3이고 window가 3입니다. ack를 모두 잃어 sender가 0번을 다시 보내면, receiver는 이미 window를 밀어 놓았기 때문에 그것을 <b>새 0번</b>으로 받아들입니다. receiver는 sender 쪽을 볼 수 없어서 두 경우를 가리지 못합니다. 그리고 묻습니다. sequence number의 크기와 window 크기 사이에 어떤 관계가 있어야 하나?']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.3절', 71, '번호의 크기는 다루지 않고, <b>늦게 온 packet</b>을 다룹니다. sender가 재시도를 다섯 번 하고 그만둔다면, 받는 쪽은 round-trip time 다섯 번(에 여유)보다 오래된 nonce를 지워도 됩니다. "틀릴 가능성을 받아들이되 그 확률을 아주 작게 만든다." 오래 떠돈 packet이 뒤늦게 나타나면 실패합니다.']],
 h: `<p><b>같은 헷갈림을 다른 쪽에서.</b> Keshav 슬라이드 11은 <b>시간</b>으로 셉니다. 가장 늦은 ack가 올 때까지 번호를 되쓰지 않는다. Kurose는 <b>window</b>로 셉니다. window에 견주어 번호가 모자라면 receiver가 옛 packet을 새것으로 착각합니다. 둘 다 "번호가 한 바퀴 도는 사이에 옛것이 아직 살아 있으면 안 된다"는 한 가지 조건입니다. Keshav의 것은 packet이 망에서 오래 떠돌 수 있다는 것까지 넣은 더 조심스러운 계산입니다.</p>
<p>MIT 교재에는 식이 없지만 Keshav 슬라이드 13의 마지막 줄과 같은 태도가 있습니다. 완벽하게 막지 않고 <b>확률을 낮춥니다</b>. Keshav의 MPL(packet의 최대 수명)이라는 개념은 두 강의 자료에 그 이름으로는 나오지 않습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.4의 "Selective repeat: a dilemma!" 두 장을, MIT는 교재 7.5.3절의 tombstone 문단(${skp(72)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC는 window를 SN 공간의 절반으로 잡습니다. 10 bit SN이면 512입니다. 옛 번호와 새 번호를 가리기 위한 조건입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-5">📡 무선 5.5절 Window Operation</a>`, `PDCP는 SN의 bit 수를 늘리지 않고 양쪽이 HFN을 따로 세어 32 bit의 COUNT를 만듭니다. header의 bit를 아끼면서 번호를 길게 쓰는 방법입니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-3">📡 무선 4.3절</a>`]);

/* ---------------- 12.5 ---------------- */
o += h2('s12-5', '12.5', 'Packet Insertion — 끝난 연결의 packet이 돌아올 때');
o += book(14, '슬라이드 14–17', `<p><b>Packet insertion (슬라이드 14).</b> receiver는 <b>다른 connection의 packet</b>을 가려낼 수 있어야 합니다. 왜일까요? VCI 1로 packet을 받다가 connection이 닫히고, 새 connection이 <b>또 VCI 1</b>을 받습니다. 그때 옛 connection의 늦은 packet이 닿으면 받아들여질 수 있습니다. 해법은 connection을 닫을 때 그 packet들을 <b>쓸어 내는 것</b>(flush)입니다. Internet 같은 connectionless 망에서는 그렇게 할 수 없습니다.</p>
<p><b>Internet에서의 insertion (슬라이드 15).</b> packet은 source IP, destination IP, source port, destination port를 싣습니다. host A가 B로 connection을 엽니다(source port 123, destination port 456). transport connection이 끝납니다. 새 connection이 열리고 A와 B가 <b>같은 port number</b>를 줍니다. 옛 connection의 늦은 packet이 닿습니다. <b>insertion!</b></p>
<p><b>해법들 (슬라이드 16–17).</b></p>
<table>
  <tr><th>방법</th><th>약점</th></tr>
  <tr><td>connection마다 <b>incarnation number</b>. host에서 connection을 열 때마다 늘림</td><td>header의 자리를 먹음. crash하면 되풀이할 수 있음 → stable storage가 필요한데 비쌈</td></tr>
  <tr><td>port number를 <b>1 MPL이 지난 뒤에만</b> 다시 줌</td><td>crash를 견디려면 stable storage가 필요</td></tr>
  <tr><td>port number를 <b>차례로</b> 줌(새 connection은 새 port). Unix는 1024에서 시작</td><td>1 MPL 안에 한 바퀴 돌면 실패. crash 뒤 1024에서 다시 시작해도 실패</td></tr>
  <tr><td><b>initial sequence number</b>를 차례로 줌. port는 같아도 번호가 다름</td><td>crash하면 실패</td></tr>
  <tr><td><b>boot한 뒤 1 MPL을 기다림</b>(30초–2분). 옛 packet이 망에서 빠져나감</td><td>(대부분의 Unix 시스템이 씀)</td></tr>
</table>`);
o += why({ t: '모든 해법이 왜 crash에서 무너지나', q: '표의 약점 칸에 "crash"가 네 번 나옵니다. 번호를 차례로 주기만 하면 겹칠 일이 없을 텐데, 왜 crash가 이렇게 큰 문제일까? 그리고 마지막 해법은 어떻게 그것을 피할까?',
 h: `<p>앞의 네 해법은 모두 <b>"지난번에 무엇을 썼는지 기억한다"</b>에 기댑니다. incarnation number든 port든 initial sequence number든, 다음에 줄 값은 지난번 값 다음입니다. 그 기억은 memory에 있고, crash는 memory를 지웁니다. 다시 켜진 host는 처음부터 다시 셉니다. 그러면 crash <b>직전에</b> 쓴 값과 겹치고, 그 값으로 보낸 packet이 아직 망 안에 살아 있을 수 있습니다. 기억을 disk에 적어 두면 되지만(stable storage), connection을 열 때마다 disk에 쓰는 것은 느리고 비쌉니다.</p>
<p>마지막 해법은 방향을 바꿉니다. 내 기억을 지키려 하지 않고 <b>망이 잊기를 기다립니다</b>. MPL이 지나면 옛 packet은 한 개도 남지 않습니다. 그때부터는 어떤 값으로 시작해도 겹칠 상대가 없습니다. 기억할 것이 아예 없으니 crash가 지울 것도 없습니다. 값은 다시 켠 뒤 30초에서 2분을 <b>아무것도 못 하고 기다리는 것</b>입니다. crash는 드물고 기다림은 그때만 치르니, 흔한 경우(connection 열기)를 느리게 하는 stable storage보다 싼 거래입니다. 이 해법이 성립하는 것도 12.4절의 MPL 덕분입니다. packet의 수명에 끝이 있어야 "기다리면 사라진다"고 말할 수 있습니다.</p>`,
 fig: fig(260, [T(20, 22, 'crash 뒤에 번호를 다시 세면', { w: 1 }), ln(60, 110, 720, 110, C.k, 2), T(20, 60, '쓴 번호', { s: 11.5, c: 'k' }), ...[0, 1, 2, 3].map(i => `<rect x="${80 + i * 50}" y="46" width="44" height="26" rx="4" fill="${C.b}" opacity="0.8"/>` + M(102 + i * 50, 64, String(1024 + i), { s: 11, c: 'n', w: 1 })), `<path d="M300 40 l-14 30 l12 -4 l-10 30" fill="none" stroke="${C.r}" stroke-width="3"/>`, M(300, 132, 'crash', { s: 12, c: 'r', w: 1 }),
  `<g>${an('opacity', '1;1;0.15;0.15', 8, '0;0.45;0.55;1')}${[0, 1].map(i => `<rect x="${340 + i * 50}" y="46" width="44" height="26" rx="4" fill="${C.r}" opacity="0.85"/>` + M(362 + i * 50, 64, String(1024 + i), { s: 11, c: 'n', w: 1 })).join('')}${M(390, 92, '바로 다시 시작: 1024가 겹침', { s: 11.5, c: 'r', w: 1 })}</g>`,
  `<g>${an('opacity', '0.15;0.15;1;1', 8, '0;0.45;0.55;1')}<rect x="330" y="46" width="200" height="26" rx="4" fill="#f4f6f9" stroke="${C.o}" stroke-dasharray="5 4"/>${M(430, 64, '1 MPL 동안 기다림', { s: 11.5, c: 'o', w: 1 })}${[0, 1].map(i => `<rect x="${550 + i * 50}" y="46" width="44" height="26" rx="4" fill="${C.g}" opacity="0.85"/>` + M(572 + i * 50, 64, String(1024 + i), { s: 11, c: 'n', w: 1 })).join('')}${M(600, 92, '옛 packet은 이미 사라짐', { s: 11.5, c: 'g', w: 1 })}</g>`,
  `<rect x="150" y="150" width="60" height="22" rx="4" fill="${C.b}" opacity="0.6">${an('x', '150;470;470', 8, '0;0.5;1')}${an('opacity', '0.6;0.6;0;0', 8, '0;0.5;0.55;1')}</rect>`, T(20, 166, '옛 packet', { s: 11.5, c: 'k' }), M(380, 204, '파란 상자는 망 안을 떠도는 옛 connection의 packet입니다. MPL이 지나면 없어집니다', { s: 11.5, c: 'k' }), M(380, 230, '기억을 지키지 않고, 망이 잊기를 기다립니다', { s: 12, c: 'n', w: 1 }), M(380, 250, '번호는 이 노트의 예입니다(1024는 슬라이드 17)', { s: 11, c: 'k' })], '처음에는 바로 다시 시작해 겹치고, 뒤에는 기다린 다음 시작합니다.', true),
 think: ['connection-oriented 망은 "닫을 때 flush"할 수 있는데 Internet은 왜 못 할까요? flush하라는 말을 누구에게 해야 하는지 생각해 보세요.', 'port를 차례로 주는 방법은 "1 MPL 안에 한 바퀴 돌면 실패"합니다. port가 16 bit이고 MPL이 2분이라면 초당 몇 개의 connection을 열 때 위험해질까요?'],
 basis: `두 가지 insertion의 줄거리는 ${sd(14)}, ${sd(15)}에, 다섯 해법과 약점은 ${sd(16)}, ${sd(17)}에 있습니다. 네 해법이 "기억"에 기댄다는 정리와 마지막 해법을 "망이 잊기를 기다린다"로 읽은 것은 <b>이 노트의 풀이</b>입니다. 같은 해법(다시 켠 뒤 일정 시간 동안 모든 packet을 무시한다)이 Saltzer·Kaashoek 교재 7.5.3절(${skp(73)})에 있습니다.` });
o += trade({ t: '다시 켠 뒤의 시간을 내주고 disk 쓰기를 없앤다', lack: 'connection을 열 때마다의 <b>속도</b>. 번호를 stable storage에 적으면 열 때마다 disk를 써야 합니다', spare: 'crash 뒤의 시간. crash는 드뭅니다', tech: 'boot한 뒤 <b>1 MPL을 기다려</b> 옛 packet이 망에서 사라지게 합니다. 기억할 것이 없어집니다.', ne: 6, paid: '다시 켤 때마다 <b>30초에서 2분</b> 동안 통신하지 못함',
 g: [['lack', 'connection마다의 disk 쓰기', 80, 0], ['spare', 'crash 뒤의 시간', 5, 5], ['paid', 'boot 뒤의 기다림', 0, 50]], note: 'stable storage → 1 MPL 기다리기. 길이는 예시입니다.',
 h: '흔한 경우(connection 열기)를 빠르게 하고 드문 경우(crash 뒤)를 느리게 했습니다. 6장의 common case 최적화입니다. 시간을 내주고 공간(stable storage)을 아낀 것으로도 읽힙니다.',
 basis: `stable storage가 비싸다는 것은 ${sd(16)}에, 1 MPL 기다리기와 30초–2분은 ${sd(17)}에 있습니다. common case로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('지난 이사의 상자가 뒤늦게 올 때', `<p>같은 화물 회사로 한 달 사이에 이사를 두 번 했습니다. 상자에는 "김민수 댁 3번"이라고만 적었습니다. 두 번째 이사 짐을 받는 중에 <b>첫 번째 이사의 3번 상자</b>가 뒤늦게 도착합니다. 번호도 이름도 맞으니 그대로 받습니다. 막으려면 상자에 <b>"몇 번째 이사"</b>를 적어야 합니다. 그런데 몇 번째인지 적어 둔 수첩을 잃어버리면(crash) 다시 "첫 번째"부터 셉니다. 가장 확실한 방법은 수첩이 필요 없는 것입니다. 화물 회사가 <b>두 달 넘은 짐은 폐기</b>하니, 수첩을 잃었으면 <b>두 달 뒤에</b> 다음 이사를 합니다.</p>
${fig(150, [B(40, 40, 180, 56, 'k', ['첫 번째 이사', '3번 상자 (늦게 옴)'], { s: 12 }), B(290, 40, 180, 56, 'b', ['두 번째 이사', '3번 상자를 기다리는 중'], { s: 12 }), `<rect x="100" y="104" width="50" height="26" rx="4" fill="${C.r}">${an('x', '100;355;355', 5, '0;0.6;1')}</rect>`, B(540, 40, 190, 56, 'o', ['"몇 번째 이사"를 적거나', '폐기 기한을 기다리거나'], { s: 11.5 }), M(380, 146, '번호도 이름도 맞습니다. 그래서 속습니다', { s: 11.5, c: 'r', w: 1 })], '빨간 상자가 옛 이사에서 새 이사로 끼어듭니다.', true)}`);
o += video({ t: '옛 packet이 새 연결에 끼어드는 장면', k: [['3.5', 'Connection-oriented Transport: TCP', TCPV, '같은 문제를 <b>2-way handshake의 실패</b>로 보입니다. client가 연결을 열고 data를 보내고 끝냅니다. 그 뒤에 <b>다시 보낸 data(x + 1)</b>가 뒤늦게 server에 닿습니다. server는 이미 x를 잊었고, 그것을 받아들입니다. 슬라이드의 말로 "문제: duplicate data가 받아들여짐!"']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.3절', 71, '같은 문제를 <b>duplicate 표의 수명</b>으로 봅니다. 받는 쪽이 crash로 표를 잃으면 crash 전에 처리한 packet의 duplicate를 알아보지 못합니다. 표를 disk에 두면 message마다 disk를 써야 해서 느립니다. 두 가지 실용적인 답: 다시 켤 때마다 <b>새 port number</b>를 쓰거나, 다시 켠 뒤 sender가 포기할 만큼의 시간 동안 <b>모든 packet을 무시</b>합니다.']],
 h: `<p><b>세 자료가 같은 결론에 닿습니다.</b> Keshav의 "stable storage는 비싸다 → 1 MPL 기다려라"와 MIT 교재의 "disk 쓰기는 느리다 → 다시 켠 뒤 한동안 무시하라"는 같은 판단입니다. MIT 교재는 port number를 바꾸는 방법에 한 줄을 보탭니다. 마지막으로 쓴 port number는 disk에 적어도 느려지지 않습니다. <b>다시 켤 때 한 번만</b> 바뀌기 때문입니다. Keshav 슬라이드 16이 비싸다고 한 stable storage를, 쓰는 횟수를 줄여서 싸게 만든 것입니다.</p>
<p>Kurose 강의는 해법의 목록을 보이지 않고 곧장 3-way handshake로 갑니다. Keshav의 다섯 해법은 그 사이의 길입니다. 왜 번호를 clock에서 고르는지, 왜 handshake가 세 번이어야 하는지가 다음 절에서 이어집니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.5의 "2-way handshake scenarios" 세 장을, MIT는 교재 7.5.3절(${skp(72)}–73)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 PDCP에서는 COUNT가 같은 구실을 합니다. 같은 key로 같은 COUNT를 두 번 쓰지 않게 하고, 옛 packet을 다시 넣는 것(replay)을 막는 바탕이 됩니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-3">📡 무선 4.3절 Security와 COUNT</a>`, `흔한 경우를 빠르게 하는 원리는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절 Common Case</a>`]);
export const PA = o;
