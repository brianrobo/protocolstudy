import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');

/* ---------------- 8.1 ---------------- */
o += h2('s8-1', '8.1', 'Switching이란 — 들어온 것을 맞는 출구로 옮기기');
o += book(2, '슬라이드 2–7', `<p>traffic을 망의 한쪽에서 다른 쪽으로 어떻게 옮길까요? 끝 시스템을 switch에 잇고, switch끼리 잇습니다. switch의 <b>input port</b>에 들어온 data를 하나 또는 여러 <b>output port</b>로 옮겨야 합니다.</p>
<p><b>종류 (슬라이드 3).</b> 전화 switch는 <b>sample</b>을, datagram router는 <b>datagram</b>을, ATM switch는 <b>cell</b>을 옮깁니다.</p>
<p><b>분류 (슬라이드 4).</b> 두 축으로 나눕니다.</p>
<ul>
  <li><b>packet 대 circuit</b>: packet에는 header가 있고 sample에는 없습니다.</li>
  <li><b>connectionless 대 connection-oriented</b>: connection-oriented switch는 <b>call setup</b>이 필요합니다. setup은 <b>control plane</b>에서 switch controller가 처리합니다. connectionless switch는 스스로 완결된 datagram을 다룹니다.</li>
</ul>
<table>
  <tr><th></th><th>connectionless (router)</th><th>connection-oriented (switching system)</th></tr>
  <tr><th>packet switch</th><td>Internet router</td><td>ATM switching system</td></tr>
  <tr><th>circuit switch</th><td>(없음)</td><td>telephone switching system</td></tr>
</table>
<p><b>그 밖의 일 (슬라이드 5).</b> routing 알고리즘에 참여해 table을 만들고, output trunk를 둘러싼 다툼을 풀고(scheduling), 자원을 보장하려고 admission control을 합니다. 이것들은 뒤 장에서 다루고, 이 장은 <b>data를 옮기는 일</b>만 봅니다.</p>
<p><b>요구 조건 (슬라이드 6).</b></p>
<ul>
  <li>switch의 <b>capacity</b>는 모든 data path가 동시에 움직일 때 정보를 옮길 수 있는 최대 속도입니다. 첫째 목표는 비용과 신뢰성의 제약 안에서 capacity를 가장 크게 하는 것입니다.</li>
  <li>circuit switch는 input에서 output까지 길을 못 찾으면 call을 거절해야 합니다. 목표는 <b>call blocking</b>을 가장 작게.</li>
  <li>packet switch는 output trunk를 기다리는 packet을 둘 buffer가 없으면 packet을 버려야 합니다. 목표는 <b>packet loss</b>를 가장 작게.</li>
  <li><b>packet의 순서를 바꾸지 않습니다.</b></li>
</ul>
<p><b>일반적인 switch (슬라이드 7).</b> 그림은 네 부분을 왼쪽에서 오른쪽으로 놓습니다. <b>input buffer → port mapper → switch fabric → output buffer</b>. 이 장의 뒤쪽 절은 이 네 상자를 하나씩 봅니다.</p>`);
o += why({ t: '표의 빈칸: circuit이면서 connectionless인 switch는 왜 없나', q: '2 × 2 표의 네 칸 가운데 하나가 비어 있습니다. 왜 그 조합은 만들 수 없을까?',
 h: `<p>sample에는 <b>header가 없습니다</b>. 그러면 switch는 이 sample이 어디로 가는지 무엇으로 알까요? <b>언제 도착했는가</b>, 곧 frame 안의 자리로 압니다(8.2절). "세 번째 자리에 온 것은 5번 출구로"라는 약속이 <b>미리</b> 있어야 합니다. 그 약속을 맺는 일이 call setup입니다.</p>
<p>그러니 header가 없으면 connection이 꼭 있어야 합니다. 거꾸로 connection 없이 보내려면 packet이 갈 곳을 스스로 들고 다녀야 합니다. 표의 빈칸은 "주소를 아무 데도 적지 않고 보낸다"는 뜻이라 성립하지 않습니다. 주소를 <b>packet에 적을 것인가, switch에 적어 둘 것인가</b>의 선택이 이 장 전체를 가릅니다.</p>`,
 fig: fig(240, [T(20, 22, '주소는 어디에 적혀 있나', { w: 1 }), T(20, 52, 'circuit: 자리가 곧 주소', { s: 12, c: 'b', w: 1 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => cell(40 + i * 42, 62, 38, 26, ['b', 'o', 'g', 'p'][i % 4], '')), ...[0, 1, 2, 3].map(i => M(59 + i * 42, 104, (i + 1) + '번', { s: 10.5, c: 'k' })),
  B(420, 56, 300, 44, 'b', ['switch가 기억: "3번 자리 → 출구 5"', '(call setup 때 적어 둠)'], { s: 11.5 }), `<rect x="122" y="60" width="42" height="30" rx="4" fill="none" stroke="${C.r}" stroke-width="2.5">${an('x', '122;122;290;290', 6, '0;0.4;0.6;1')}</rect>`,
  T(20, 148, 'packet: 봉투에 주소', { s: 12, c: 'o', w: 1 }), ...[[40, 90, 'o'], [150, 40, 'g'], [260, 130, 'p']].map(([x, w, c], i) => `<rect x="${x}" y="158" width="16" height="26" rx="3" fill="${C.n}"/>` + cell(x + 16, 158, w, 26, c, '')), M(48, 198, 'header', { s: 10.5, c: 'k' }),
  B(420, 150, 300, 44, 'o', ['switch는 아무것도 기억하지 않음', 'header를 읽고 그때 정함'], { s: 11.5 }), M(380, 226, '길이도 간격도 제각각이어도 됩니다. 그 대신 packet마다 주소를 읽어야 합니다', { s: 11.5, c: 'k' })], '빨간 테가 3번 자리를 가리킵니다. frame이 돌아올 때마다 같은 자리가 같은 통화입니다.', true),
 think: ['ATM은 packet(header 있음)이면서 connection-oriented입니다. header에 무엇을 적으면 header를 작게 하면서 switch의 lookup도 쉬워질까요? (8.5절)', '"packet의 순서를 바꾸지 않는다"가 요구 조건에 들어 있습니다. 순서를 바꾸면 누가 값을 치르게 될까요?'],
 basis: `분류 표와 "packets have headers and samples don't"는 ${sd(4)}에, sample의 목적지가 도착 시각(frame 안의 순서)으로 정해진다는 것은 ${sd(9)}에 있습니다. 빈칸이 왜 비는지의 설명은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '보장을 내주고 link를 꽉 채운다', lack: '<b>link의 용량</b>. circuit은 말하지 않는 동안에도 자리를 잡고 있습니다', spare: 'switch의 계산 능력과 memory. packet마다 주소를 읽고 잠깐 쌓아 둘 수 있습니다', tech: 'data를 header 붙은 packet으로 만들어, 보낼 것이 있는 쪽만 link를 쓰게 합니다.', ne: 4, paid: '<b>일정한 지연의 보장</b>이 사라집니다. 몰리면 queue에서 기다리고, buffer가 차면 버려집니다',
 g: [['lack', '쉬는 동안 비어 가는 자리', 80, 10], ['spare', 'packet마다 하는 처리', 5, 60], ['paid', '지연의 들쭉날쭉함과 loss', 0, 45]], note: 'circuit switching → packet switching. 길이는 예시입니다.',
 h: 'circuit switch의 실패는 <b>call blocking</b>(시작할 때 거절), packet switch의 실패는 <b>packet loss</b>(가는 도중에 버림)입니다. 슬라이드 6의 두 목표가 다른 까닭이 여기 있습니다. 실패가 사라진 것이 아니라 <b>나타나는 때와 모습</b>이 바뀌었습니다.',
 basis: `두 switch의 목표(call blocking, packet loss)는 ${sd(6)}에 있습니다. 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>이고, 쉬는 자리가 낭비된다는 것은 Saltzer·Kaashoek 교재 7.1.1절(${skp(7)})과 Kurose 강의 슬라이드 1.3에서 읽었습니다.` });
o += ana('택배 분류 센터', `<p>분류 센터에는 트럭이 들어오는 <b>하역장</b>(input port)과 나가는 <b>상차장</b>(output port)이 있습니다. 일은 하나입니다. 들어온 상자를 맞는 상차장으로 옮기는 것. 방법은 둘입니다. <b>정기 화물</b>은 "매일 3번 칸에 실려 오는 것은 부산행"이라고 미리 정해 둡니다. 상자에 주소가 없어도 됩니다. <b>일반 택배</b>는 상자마다 <b>송장</b>이 붙어 있고, 직원이 하나씩 읽어 보냅니다. 이 장은 이 센터의 안쪽을 봅니다.</p>
${fig(170, [B(30, 50, 110, 60, 'b', ['하역장', '(input)'], {}), B(190, 50, 120, 60, 'k', ['송장 읽기', '(port mapper)'], { s: 12 }), B(360, 50, 150, 60, 'o', ['컨베이어', '(switch fabric)'], { s: 12 }), B(560, 50, 170, 60, 'g', ['상차장 대기줄', '(output buffer)'], { s: 12 }), A(142, 80, 188, 80, 'k'), A(312, 80, 358, 80, 'k'), A(512, 80, 558, 80, 'k'), dot('r', '85;250;435;645;645', '126;126;126;126;126', 7, '0;0.25;0.55;0.85;1', 6), M(380, 156, '슬라이드 7의 네 상자와 같은 순서입니다', { s: 11.5, c: 'k' })], '빨간 상자가 하역장, 송장 읽기, 컨베이어, 상차장 순서로 지나갑니다.', true)}`);
o += video({ t: '같은 구분을 세 강의가 여는 방법', k: [['1.3', 'The Network Core', ['f1nUcCdQJ8Y'], 'packet switching(store-and-forward, queueing과 loss)을 먼저 보이고 circuit switching을 "대안"으로 놓습니다. 숫자 예가 하나 있습니다. 1 Gb/s link, 사용자마다 활동할 때 100 Mb/s이고 10%만 활동. circuit이면 <b>10명</b>, packet이면 <b>35명</b>을 받아도 11명 이상이 동시에 활동할 확률이 0.0004보다 작습니다.'], ['4.1', 'Network Layer Overview', ['olbr3WZwrdU'], '<b>forwarding</b>(router 하나가 input에서 output으로 옮기는 일)과 <b>routing</b>(끝에서 끝까지 길을 정하는 일)을 가르고, 이것을 data plane과 control plane으로 부릅니다.']],
 m: [[9, 'Introduction to Networks', 'uKYAcK2JXo0', '7.1.1절', 5, '전화망의 <b>isochronous</b> multiplexing과 data 망의 <b>asynchronous</b> multiplexing으로 가릅니다. 45 Mb/s link에 64 kb/s 통화가 703개까지 들어가고 704번째는 "network busy"를 듣습니다. 이것을 <b>hard-edged</b>라고 부릅니다.']],
 h: `<p><b>세 설명의 차이.</b> Keshav는 switch라는 <b>장치</b>를 분류합니다(header가 있나, connection이 있나). Kurose는 <b>자원을 나누는 방식</b>으로 보고 숫자로 packet 쪽의 이득을 보입니다. MIT 교재는 <b>실패가 나타나는 모습</b>으로 봅니다. isochronous는 703번째까지 아무 저항이 없다가 704번째를 딱 잘라 거절하고, asynchronous는 붐빌수록 지연이 서서히 늘어납니다.</p>
<p>Kurose 4.1의 forwarding과 routing의 구분은 Keshav 슬라이드 5와 같은 말입니다. 이 장은 forwarding만 다루고, routing은 11장이었습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3과 4.1을, MIT는 교재 7.1.1절(${skp(5)}–8)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서 음성을 옮기는 방법도 이 두 가지 사이의 선택이었습니다. packet으로 싣는 IMS VoIP와, 전화할 때만 circuit 망으로 넘어가는 CS Fallback입니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-1">📡 무선 8.1절</a>`, `switch의 control plane과 data plane을 가르는 것은 LTE 망 구조의 뼈대이기도 합니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절 Data와 Control의 분리</a>`, `여럿이 link를 나눠 쓸 때 "모두가 동시에 쓰지는 않는다"에 기대는 것은 6장의 statistical multiplexing입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a>`]);

/* ---------------- 8.2 ---------------- */
o += h2('s8-2', '8.2', 'Multiplexor — 자리가 주소가 되는 원리');
o += book(9, '슬라이드 9–12', `<p><b>Circuit switching (슬라이드 9).</b> 8 bit sample을 input port에서 output port로 옮깁니다. sample에는 header가 없습니다. sample의 목적지는 switch에 <b>도착한 시각</b>, 정확히는 <b>frame 안의 상대적인 순서</b>로 정해집니다. switch보다 단순한 것부터 봅니다.</p>
<p><b>Multiplexor와 demultiplexor (슬라이드 10–11).</b> 대부분의 trunk는 음성 sample을 <b>time division multiplex</b>합니다. central office에서 trunk를 demultiplex해 활성 circuit들로 나눠 줍니다.</p>
<ul>
  <li><b>synchronous multiplexor</b>: input line이 N개이고, output은 input보다 <b>N배 빠르게</b> 돕니다.</li>
  <li><b>demultiplexor</b>: input 하나와 N배 느린 output N개. sample을 <b>round robin</b> 순서로 output buffer에 넣습니다.</li>
  <li>둘 다 <b>주소 정보가 필요 없습니다</b>.</li>
  <li>multiplexor를 여러 단으로 이을 수 있습니다. 그러려면 표준이 필요합니다. 예: 미국과 일본의 <b>DS hierarchy</b>.</li>
</ul>
<p><b>Inverse multiplexing (슬라이드 12).</b> 빠른 bit stream 하나를 여러 trunk에 <b>흩어</b> 보냅니다. 반대쪽에서 다시 합칩니다. trunk마다 지연이 다르므로 <b>순서를 다시 맞춥니다</b>(resequencing). 지금 있는 기술로 빠른 virtual link를 만들 수 있습니다.</p>`);
o += why({ t: '주소 없이도 제자리를 찾는 이유', q: 'multiplexor와 demultiplexor는 왜 주소 정보 없이도 sample을 맞는 line으로 보낼 수 있을까?',
 h: `<p>양쪽이 <b>같은 순서로 같은 박자에</b> 돌기 때문입니다. multiplexor가 1번, 2번, 3번 line에서 차례로 하나씩 집어 내보내면, demultiplexor는 받은 것을 1번, 2번, 3번 line에 차례로 놓습니다. "몇 번째인가"가 곧 "어디로 가는가"입니다. 주소를 <b>시간</b>이 대신합니다.</p>
<p>값은 둘입니다. 양쪽의 시계가 <b>맞아야</b> 하고, frame의 시작이 어디인지 알아야 합니다. 그리고 어느 line이 보낼 것이 없어도 그 자리는 <b>비워서라도 보내야</b> 합니다. 자리를 건너뛰면 뒤의 모든 sample이 한 칸씩 밀려 엉뚱한 통화로 갑니다.</p>`,
 fig: fig(236, [T(20, 22, '세 줄을 한 줄로, 다시 세 줄로', { w: 1 }), ...[0, 1, 2].map(i => ln(30, 70 + i * 40, 170, 70 + i * 40) + cell(60, 60 + i * 40, 34, 20, 'bog'[i], 'ABC'[i]) + ln(590, 70 + i * 40, 730, 70 + i * 40) + cell(660, 60 + i * 40, 34, 20, 'bog'[i], 'ABC'[i])), `<path d="M170 56 L230 86 L230 134 L170 164 Z" fill="#f4f6f9" stroke="${C.k}" stroke-width="1.6"/>`, M(200, 114, 'MUX', { s: 11, c: 'k', w: 1 }), `<path d="M590 56 L530 86 L530 134 L590 164 Z" fill="#f4f6f9" stroke="${C.k}" stroke-width="1.6"/>`, M(560, 114, 'DEMUX', { s: 10, c: 'k', w: 1 }), ln(230, 110, 530, 110, C.z, 3),
  ...[0, 1, 2, 3, 4, 5].map(i => `<rect x="240" y="100" width="34" height="20" rx="3" fill="${C['bog'[i % 3]]}" opacity="0"><animate attributeName="x" values="240;490" dur="6s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.85;0.85;0" keyTimes="0;0.05;0.95;1" dur="6s" begin="${i}s" repeatCount="indefinite"/></rect>`),
  M(380, 92, '한 줄은 세 배 빠르게', { s: 11.5, c: 'r', w: 1 }), M(380, 150, 'A B C A B C … 순서가 곧 주소', { s: 12, c: 'n', w: 1 }), M(380, 206, '어느 줄이 보낼 것이 없어도 그 자리는 빈 채로 지나갑니다', { s: 11.5, c: 'k' })], '가운데 줄로 파랑, 주황, 초록 sample이 늘 같은 순서로 지나갑니다.', true),
 think: ['inverse multiplexing은 왜 순서를 다시 맞춰야 할까요? multiplexing에서는 그 문제가 없었는데요.', 'multiplexor를 여러 단으로 이으려면 왜 "표준"이 필요할까요? 무엇을 서로 맞춰야 할까요?'],
 basis: `주소 정보가 필요 없다는 것은 ${sd(11)}에 "(why?)"와 함께 있습니다. 답과, 빈 자리도 보내야 한다는 설명은 <b>이 노트의 풀이</b>입니다. sample의 목적지가 frame 안의 순서로 정해진다는 것은 ${sd(9)}에 있습니다.` });
o += ana('정기 화물 열차의 칸 번호', `<p>매일 같은 시각에 떠나는 화물 열차가 있습니다. <b>1번 칸은 언제나 A사</b>, 2번 칸은 B사, 3번 칸은 C사의 짐입니다. 짐에 주소를 쓸 필요가 없습니다. 도착역 직원은 칸 번호만 보고 내립니다. A사가 오늘 보낼 짐이 없어도 1번 칸은 <b>빈 채로</b> 달립니다. 칸을 당겨 채우면 도착역에서 B사 짐이 A사 창고로 들어갑니다.</p>
${fig(150, [...[0, 1, 2, 3, 4, 5].map(i => `<rect x="${60 + i * 100}" y="50" width="88" height="40" rx="5" fill="${i === 3 ? '#fff' : C['bog'[i % 3]]}" opacity="${i === 3 ? 1 : 0.85}" stroke="${C['bog'[i % 3]]}" stroke-width="2"${i === 3 ? ' stroke-dasharray="5 4"' : ''}/>` + M(104 + i * 100, 75, (i % 3 + 1) + '번 칸' + (i === 3 ? ' (빔)' : ''), { s: 12, c: 'n', w: 1 })), ln(40, 96, 720, 96, C.k, 3), M(380, 132, '네 번째로 온 1번 칸은 비었지만 자리는 지킵니다', { s: 11.5, c: 'k' })], '칸의 순서가 A, B, C, A, B, C로 되풀이됩니다. 점선 칸은 빈 칸입니다.')}`);
o += video({ t: 'TDM을 숫자로 보기', k: [['1.3', 'The Network Core', ['f1nUcCdQJ8Y'], 'circuit switching을 나누는 두 방법을 그림 한 장으로 놓습니다. <b>FDM</b>은 주파수를 좁은 띠로 나누고, <b>TDM</b>은 시간을 slot으로 나눕니다. call마다 주기적인 slot을 받고, 자기 slot 동안에는 넓은 띠 전체의 속도로 보냅니다.']],
 m: [[9, 'Introduction to Networks', 'uKYAcK2JXo0', '7.1.1절', 6, '숫자를 끝까지 따라갑니다. 전화는 64 kb/s, link는 45 Mb/s. 한 통화의 8 bit frame이 <b>5,624 bit 시간, 곧 125 µs마다</b> 한 번 지나가고, 그 사이에 다른 통화의 frame 702개가 들어갑니다. 그리고 이 약속을 맺는 것이 connection이라고 잇습니다.']],
 h: `<p><b>이어 읽기.</b> Keshav 슬라이드 13은 DS3 trunk가 <b>672</b> 통화를 싣는다고 적고, MIT 교재는 45 Mb/s link에 <b>703</b>개가 들어간다고 계산합니다. 차이는 계산법입니다. 교재는 45,000,000 / 64,000을 그대로 나눈 값이고, 실제 DS3는 단계를 쌓는 데 쓰는 bit가 있어 그보다 적게 싣습니다(뒤 문장은 이 노트의 풀이).</p>
<p>MIT 교재는 여기서 한 걸음 더 갑니다. 주소와 framing이 isochronous에서는 <b>"시계를 보고" 암묵적으로</b> 이루어진다고 적습니다. Keshav 슬라이드 11의 "(why?)"에 대한 답입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3의 "Circuit switching: FDM and TDM" 한 장을, MIT는 교재 7.1.1절(${skp(6)}–8)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 MAC은 반대쪽 길을 골랐습니다. 여러 logical channel의 data를 한 덩어리에 실을 때 자리로 가리지 않고 <b>subheader의 LCID</b>로 가립니다. 보낼 것이 없는 channel은 자리를 차지하지 않습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절 MAC PDU 형식</a>`, `그래도 "정해진 박자에 정해진 자리"가 쓸모 있는 곳이 있습니다. 음성처럼 규칙적인 traffic에는 주기적으로 자원을 미리 주는 SPS를 씁니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4-2">📡 무선 6.4.2절</a>`]);

/* ---------------- 8.3 ---------------- */
o += h2('s8-3', '8.3', 'Circuit Switch와 Time Division Switching — 자리를 바꿔 주기');
o += book(13, '슬라이드 13–16', `<p><b>Circuit switch (슬라이드 13).</b> N개의 call을 다루는 switch는 논리적으로 input N개와 output N개를 가집니다. N은 <b>20만</b>까지 갑니다. 실제로는 input trunk가 multiplex돼 있습니다. 예: DS3 trunk는 동시에 <b>672</b> call을 싣습니다. multiplex된 trunk는 <b>frame</b>(sample의 묶음)을 나릅니다.</p>
<p>목표는 frame에서 sample을 꺼내, frame 안의 <b>자리에 따라</b> output으로 옮기는 것입니다. 들어온 sample마다 <b>맞는 output line</b>과 output frame의 <b>맞는 slot</b>에 가야 합니다. 곧 demultiplex → switch → multiplex입니다.</p>
<p><b>Call blocking (슬라이드 14).</b> input에서 output까지 길을 찾지 못하는 것입니다.</p>
<table>
  <tr><th>종류</th><th>뜻</th></tr>
  <tr><td><b>internal blocking</b></td><td>output frame에 slot은 있는데 switch <b>안에 길이 없음</b></td></tr>
  <tr><td><b>output blocking</b></td><td>output frame에 <b>빈 slot이 없음</b></td></tr>
</table>
<p>transit switch에서는 output blocking이 줄어듭니다. 원하는 next hop으로 가는 slot <b>여럿 가운데 아무 데나</b> 넣으면 되기 때문입니다.</p>
<p><b>Time division switching (슬라이드 15).</b> demultiplex할 때 frame 안의 자리가 output trunk를 정합니다. 그렇다면 frame 안에서 sample의 <b>자리를 바꿔 주면</b> switching이 됩니다. 이것이 <b>time slot interchange(TSI)</b>입니다.</p>
<p><b>TSI는 얼마나 크게 만들 수 있나 (슬라이드 16).</b> 한계는 memory를 읽고 쓰는 시간입니다. circuit이 <b>12만</b> 개이면 125 µs마다 memory를 한 번씩 읽고 써야 합니다. 연산 하나에 약 <b>0.5 ns</b>입니다. 슬라이드는 "지금의 기술로는 불가능"이라고 적고, 다른 방법을 찾아야 한다고 맺습니다.</p>`);
o += why({ t: '0.5 ns는 어디에서 나왔나', q: 'TSI는 memory 하나만 있으면 되는 단순한 장치인데, 왜 12만 circuit에서 막힐까?',
 h: `<p>TSI는 frame 하나를 통째로 memory에 <b>써 넣었다가</b> 다른 순서로 <b>읽어 냅니다</b>. 음성은 초당 8,000번 sample하므로 frame은 125 µs마다 옵니다. 그 125 µs 안에 circuit 12만 개의 sample을 모두 한 번씩 쓰고 한 번씩 읽어야 합니다.</p>
<p>125 µs ÷ 120,000 ≈ <b>1.04 ns</b>. 여기에 쓰기와 읽기 둘이 들어가야 하니 연산 하나에 약 0.5 ns입니다. 슬라이드의 숫자가 이것입니다. TSI는 모든 sample이 <b>memory 하나</b>를 차례로 지나가야 하므로, 크기를 키우면 memory가 그만큼 빨라져야 합니다. <b>한 줄로 세우는 구조</b>는 크기에 비례해 빨라져야 한다는 것, 이것이 뒤에 packet switch의 bus에서 다시 나옵니다(8.7절).</p>`,
 fig: fig(240, [T(20, 22, 'TSI: 써 넣고, 다른 순서로 읽어 낸다', { w: 1 }), M(120, 56, '들어온 frame', { s: 12, c: 'k', w: 1 }), ...[0, 1, 2, 3].map(i => cell(40 + i * 42, 66, 38, 26, 'bogp'[i], String(i + 1))), B(290, 50, 180, 130, 'k', [], {}), M(380, 70, 'memory', { s: 12, c: 'k', w: 1 }), ...[0, 1, 2, 3].map(i => cell(320, 80 + i * 23, 120, 19, 'bogp'[i], String(i + 1), an('opacity', '0;0;0.85;0.85', 8, `0;${(.05 + i * .1).toFixed(2)};${(.1 + i * .1).toFixed(2)};1`))),
  M(640, 56, '나가는 frame', { s: 12, c: 'k', w: 1 }), ...[2, 0, 3, 1].map((v, i) => cell(560 + i * 42, 66, 38, 26, 'bogp'[v], String(v + 1), an('opacity', '0;0;0.85;0.85', 8, `0;${(.5 + i * .1).toFixed(2)};${(.55 + i * .1).toFixed(2)};1`))), A(212, 79, 286, 100, 'k'), A(474, 100, 556, 79, 'k'),
  M(120, 118, '① 차례로 씀', { s: 11.5, c: 'b', w: 1 }), M(640, 118, '② 3, 1, 4, 2 순서로 읽음', { s: 11.5, c: 'g', w: 1 }), M(380, 206, '12만 개를 125 µs 안에 쓰고 읽으려면 연산 하나에 0.5 ns', { s: 12, c: 'r', w: 1 }), M(380, 226, '자리 수와 순서는 이 노트의 예입니다', { s: 11, c: 'k' })], 'memory가 차례로 차고, 나가는 frame이 다른 순서로 채워집니다.', true),
 think: ['memory를 두 개 써서 번갈아 읽고 쓰면 한계가 얼마나 늘어날까요? 그것으로 충분할까요?', 'transit switch에서 output blocking이 줄어드는 까닭을 "묶어서 쓰면 남는다"는 말로 설명해 보세요.'],
 basis: `12만 circuit, 125 µs, 0.5 ns는 ${sd(16)}에 있습니다. 나눗셈과 "한 줄로 세우는 구조"라는 풀이는 <b>이 노트의 풀이</b>입니다. 그림의 TSI 동작은 ${sd(15)}의 그림을 단순하게 다시 그린 것입니다.` });
o += ana('열차 칸을 바꿔 달기', `<p>환승역에 화물 열차가 들어옵니다. 들어온 열차의 <b>3번 칸</b> 짐은 나가는 열차의 <b>1번 칸</b>에 실려야 합니다. 역은 짐을 모두 승강장에 <b>내려놓았다가</b> 다른 순서로 다시 싣습니다. 짐꾼이 한 명이라면, 열차가 길어질수록 그 한 명이 더 빨리 움직여야 합니다. 열차는 정해진 시각에 떠나기 때문입니다.</p>
${fig(150, [...[0, 1, 2, 3].map(i => cell(50 + i * 54, 40, 48, 30, 'bogp'[i], (i + 1) + '번')), B(300, 34, 160, 80, 'k', ['승강장', '(잠깐 내려놓음)'], { s: 12 }), ...[2, 0, 3, 1].map((v, i) => cell(500 + i * 54, 40, 48, 30, 'bogp'[v], (i + 1) + '번')), dot('r', '160;380;580;160', '96;130;96;96', 6, '0;0.4;0.8;1', 7), M(380, 142, '짐꾼(빨간 점)은 하나뿐입니다', { s: 11.5, c: 'k' })], '빨간 점이 들어온 열차와 승강장, 나가는 열차 사이를 오갑니다.', true)}`);
o += novideo(`이 절에 맞는 강의 영상은 <b>없습니다</b>. Kurose와 MIT 6.033은 circuit switching을 "자원을 미리 잡아 두는 방식"으로만 소개하고(8.1절, 8.2절), 전화 switch의 안쪽(TSI, call blocking의 종류)은 다루지 않습니다.<br><span class="basis"><b>근거</b>: Kurose 강의 슬라이드 1.3과 MIT 교재 7.1.1절을 읽었고, 거기에 time slot interchange가 나오지 않음을 확인했습니다.</span>`);
o += lte([`"모든 것이 한 곳을 차례로 지나가야 하면 그곳이 bottleneck"이라는 것은 6장의 주제입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck</a>`, `여럿을 묶으면 막힐 확률이 준다는 것(transit switch의 output blocking)은 6장의 multiplexing 이득입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a>`]);

/* ---------------- 8.4 ---------------- */
o += h2('s8-4', '8.4', 'Space Division Switching — Crossbar에서 TST까지');
o += book(17, '슬라이드 17–22', `<p><b>Space division switching (슬라이드 17).</b> sample마다 목적지에 따라 switch 안에서 <b>다른 길</b>을 갑니다.</p>
<p><b>Crossbar (슬라이드 18).</b> 가장 단순한 space-division switch입니다. 가로줄(input)과 세로줄(output)이 만나는 곳마다 켜고 끌 수 있는 <b>crosspoint</b>가 있습니다. multiplex된 input이라면 <b>switching schedule</b>이 필요합니다. 안에서 막히지 않습니다(internally nonblocking). 하지만</p>
<ul>
  <li>crosspoint가 <b>N²</b>개 필요합니다.</li>
  <li>crosspoint를 맞추는 시간이 제곱으로 늘어납니다.</li>
  <li>한 곳의 고장에 약합니다.</li>
</ul>
<p><b>Multistage crossbar (슬라이드 19–20).</b> crossbar에서는 한 switching time 동안 행이나 열마다 crosspoint <b>하나만</b> 켜집니다. crosspoint 하나가 여러 input line에 붙을 수 있다면 수를 줄일 수 있습니다. 이것이 multistage crossbar입니다. 작은 crossbar를 여러 단으로 잇습니다.</p>
<ul>
  <li>crosspoint 수가 N²보다 작습니다.</li>
  <li><b>internal blocking</b>이 생길 수 있습니다. 가운데 단이 충분히 많으면 없습니다.</li>
  <li>input에서 output까지 길을 찾으려면 depth-first search를 해야 합니다.</li>
  <li>crossbar보다는 낫지만 여전히 잘 커지지 않습니다. 12만 call의 switch에 crosspoint가 약 <b>2억 5천만</b> 개 듭니다.</li>
</ul>
<p><b>Time-space switching (슬라이드 21).</b> crossbar의 input trunk마다 앞에 <b>TSI</b>를 둡니다. sample을 늦춰서, space division switch의 schedule에 맞는 때에 도착하게 합니다.</p>
<p><b>Time-space-time(TST) switching (슬라이드 22).</b> input trunk와 output trunk 양쪽에서 sample의 자리를 바꿀 수 있게 합니다. 여유가 늘어 call blocking 확률이 낮아집니다.</p>`);
o += why({ t: '점을 줄이면 길이 막힌다', q: 'crossbar는 절대 막히지 않는데, 왜 굳이 막힐 수 있는 multistage로 바꿨을까?',
 h: `<p>crossbar의 crosspoint N²개 가운데 한순간에 쓰이는 것은 많아야 <b>N개</b>입니다. 행마다 하나, 열마다 하나만 켜지기 때문입니다. 나머지 N² − N개는 "혹시 그 조합이 필요할까 봐" 놓여 있습니다. N이 12만이면 144억 개 가운데 12만 개만 일합니다.</p>
<p>multistage는 가운데에 <b>나눠 쓰는 길</b>을 둡니다. 어느 input이든 가운데 단의 아무 switch나 지나 output으로 갈 수 있습니다. 점은 크게 줄지만, 가운데 길을 <b>남이 먼저 쓰고 있으면</b> 막힙니다. 이것이 internal blocking입니다. 그리고 "어느 가운데 길이 비었나"를 call마다 <b>찾아야</b> 합니다. 하드웨어의 값을 blocking 확률과 길 찾는 계산으로 바꾼 것입니다. TST는 여기에 "다른 slot으로 옮겨 보기"를 보태 빈 길을 찾을 기회를 늘립니다.</p>`,
 fig: fig(250, [T(20, 22, '같은 일, 다른 점의 수', { w: 1 }), T(20, 50, 'crossbar: 6 × 6 = 36점', { s: 12, c: 'r', w: 1 }), ...[0, 1, 2, 3, 4, 5].map(i => ln(40, 70 + i * 22, 200, 70 + i * 22) + ln(60 + i * 24, 60, 60 + i * 24, 196)), ...Array.from({ length: 36 }, (_, i) => `<circle cx="${60 + (i % 6) * 24}" cy="${70 + Math.floor(i / 6) * 22}" r="4" fill="${[0, 9, 14, 19, 29, 34].includes(i) ? C.r : '#d7dce2'}"/>`), M(130, 222, '한순간에 켜진 것은 6개뿐', { s: 11.5, c: 'r', w: 1 }),
  T(300, 50, 'multistage: 3단으로 나눔', { s: 12, c: 'g', w: 1 }), ...[0, 1].map(i => B(310, 70 + i * 66, 70, 50, 'b', ['3 × 2'], { s: 11.5 }) + B(640, 70 + i * 66, 70, 50, 'b', ['2 × 3'], { s: 11.5 })), ...[0, 1].map(i => B(480, 76 + i * 62, 60, 40, 'o', ['2 × 2'], { s: 11.5 })), ...[[380, 86, 480, 90], [380, 104, 480, 150], [380, 152, 480, 102], [380, 170, 480, 164], [540, 90, 640, 86], [540, 102, 640, 152], [540, 150, 640, 104], [540, 164, 640, 170]].map(([a, b, c, d]) => ln(a, b, c, d)),
  dot('g', '310;430;510;590;710;710', '95;88;96;88;95;95', 7, '0;0.2;0.4;0.6;0.8;1', 6), M(510, 222, '점 6+6+4+4+6+6 = 32. 가운데 길이 차면 막힙니다', { s: 11.5, c: 'g', w: 1 }), M(380, 244, '크기와 점의 수는 이 노트의 예입니다. N이 커질수록 차이가 벌어집니다', { s: 11, c: 'k' })], '초록 점이 세 단을 차례로 지나갑니다. 가운데 단의 길은 여럿이 나눠 씁니다.', true),
 think: ['슬라이드는 crossbar가 "한 곳의 고장에 약하다(why?)"고 묻습니다. crosspoint 하나가 고장 나면 어떤 call이 영향을 받을까요? multistage에서는요?', 'time-space switching에서 TSI가 sample을 "늦춘다"고 했습니다. space switch의 길이 지금 막혀 있을 때 늦추면 무엇이 달라질까요?'],
 basis: `N² crosspoint와 nonblocking은 ${sd(18)}에, 행이나 열마다 하나만 켜진다는 것과 internal blocking, 2억 5천만 개는 ${sd(19)}, ${sd(20)}에 있습니다. 144억이라는 곱셈과 "나눠 쓰는 길"이라는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '절대 안 막힘을 내주고 점의 수를 줄인다', lack: '<b>crosspoint의 수</b>(하드웨어의 값). N²로 늘어납니다', spare: '길을 찾는 계산과, 가끔 막혀도 되는 여유', tech: '작은 crossbar를 여러 단으로 잇고 가운데 길을 call들이 나눠 씁니다. 모든 조합을 위한 점을 따로 두지 않습니다.', ne: 4, paid: '<b>internal blocking</b>이 생기고, call마다 빈 길을 <b>찾아야</b>(depth-first search) 합니다',
 g: [['lack', 'crosspoint의 수', 95, 25], ['spare', 'call마다 길 찾는 계산', 5, 55], ['paid', '안에서 막힐 확률', 0, 30]], note: 'crossbar → multistage crossbar. 길이는 예시입니다.',
 h: '모든 call이 동시에 같은 가운데 길을 원하지는 않는다는 데 기댄 것입니다. 6장의 statistical multiplexing과 같은 내기입니다. 가운데 단을 늘리면 내기에서 질 확률이 줄고, 충분히 늘리면 다시 nonblocking이 됩니다.',
 basis: `multistage의 장단점은 ${sd(19)}, ${sd(20)}에 있습니다. 가운데 단이 충분하면 막히지 않는다는 것도 ${sd(20)}에 있습니다. statistical multiplexing과 잇는 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('모든 하역장과 상차장을 잇는 통로', `<p>하역장 6곳과 상차장 6곳을 <b>모두 직통 통로</b>로 이으면 36개가 듭니다. 절대 막히지 않지만 대부분의 통로는 늘 비어 있습니다. 대신 가운데에 <b>환승 홀</b> 두 곳을 두고, 하역장에서 홀로, 홀에서 상차장으로 잇습니다. 통로는 줄지만, 홀이 붐비면 짐이 기다려야 하고, 직원은 "어느 홀이 비었나"를 먼저 살펴야 합니다.</p>
${fig(160, [...[0, 1, 2].map(i => B(40, 30 + i * 40, 90, 30, 'b', ['하역장 ' + (i + 1)], { s: 11.5 }) + B(630, 30 + i * 40, 90, 30, 'g', ['상차장 ' + (i + 1)], { s: 11.5 })), B(330, 36, 100, 34, 'o', ['환승 홀 가'], { s: 11.5 }), B(330, 96, 100, 34, 'o', ['환승 홀 나'], { s: 11.5 }), ...[0, 1, 2].flatMap(i => [ln(130, 45 + i * 40, 330, 53), ln(130, 45 + i * 40, 330, 113), ln(430, 53, 630, 45 + i * 40), ln(430, 113, 630, 45 + i * 40)]), dot('r', '85;380;675;675', '45;53;125;125', 6, '0;0.4;0.8;1', 6), dot('p', '85;380;675;675', '125;113;45;45', 6, '0.05;0.45;0.85;1', 6), M(380, 152, '두 짐이 서로 다른 홀을 골라 지나갑니다', { s: 11.5, c: 'k' })], '빨간 짐은 홀 가로, 보라 짐은 홀 나로 갑니다.', true)}`);
o += novideo(`circuit switch의 crossbar와 TST를 다루는 강의 영상은 <b>없습니다</b>. 다만 <b>crossbar와 multistage</b>라는 구조 자체는 Kurose 4.2절 What's Inside a Router?(<a href="https://youtu.be/NfHR94JAO-s" target="_blank" rel="noopener">영상 1</a> · <a href="https://youtu.be/zfzzz9KQOog" target="_blank" rel="noopener">영상 2</a>)에서 packet을 옮기는 fabric으로 다시 나옵니다. 그 강의 슬라이드는 이 구조들이 원래 multiprocessor의 processor를 잇려고 만든 것이라고 적습니다. 이 장의 8.8절에서 이어집니다.<br><span class="basis"><b>근거</b>: Kurose 강의 슬라이드 4.2의 "Switching via interconnection network" 한 장을 읽었습니다. 영상은 보지 못했고, 두 영상 가운데 어느 쪽에 이 부분이 있는지는 확인하지 못했습니다.</span>`);
o += lte([`이 절의 구조(crossbar, TST)는 LTE 노트에 나오지 않습니다. 교환기 안쪽의 일이기 때문입니다. 잇닿는 것은 생각 쪽입니다. "모두가 동시에 같은 길을 원하지는 않는다"에 기대 자원을 줄이는 것은 6장의 statistical multiplexing입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a>`]);
export const PA = o;
