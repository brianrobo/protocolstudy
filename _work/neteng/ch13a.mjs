import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K36 = ['Fm92xvIp6JY'], K37 = ['cIHiSR4j3g4'], TCPV = ['UYJP-6mhF6E', 'E4I6t0mI_is'];
const L13 = [13, 'Congestion Control', 'HxOA8HrVzPg'], L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];

/* ---------------- 13.1 ---------------- */
o += h2('s13-1', '13.1', 'Flow Control 문제 — 알맞은 속도 찾기');
o += book(2, '슬라이드 2–5', `<p><b>Flow control 문제 (슬라이드 2).</b> file transfer를 생각합니다. sender는 file의 조각인 packet을 잇달아 보냅니다. sender는 <b>receiver와 network가 data를 처리할 수 있는 rate</b>에 맞추려 해야 합니다. 너무 느려도, 너무 빨라도 안 됩니다.</p>
<table>
  <tr><th>너무 느리면</th><th>너무 빠르면</th></tr>
  <tr><td>시간을 낭비함</td><td><b>buffer overflow</b>로 이어질 수 있음</td></tr>
</table>
<p>알맞은 rate를 어떻게 찾을까요?</p>
<p><b>다른 고려 (슬라이드 3).</b> simplicity, overhead, scaling, fairness, stability. 흥미로운 tradeoff가 많습니다. stability를 얻으려 overhead를 치르고, simplicity를 얻으려 unfairness를 받아들입니다.</p>
<p><b>어디에서 (슬라이드 4).</b> 보통 <b>transport layer</b>에서 합니다. 어떤 경우에는 datalink layer에서도 합니다.</p>
<p><b>모형 (슬라이드 5).</b> source, sink, server, service rate, <b>bottleneck</b>, round trip time.</p>
${note('슬라이드 5는 용어 여섯 개만 적혀 있고 그림은 받은 PDF의 글자에 없습니다. 원본 그림 파일도 이 장은 1쪽과 50–57쪽만 서버에 남아 있어 보지 못했습니다. 아래 그림은 여섯 용어를 이 노트가 이은 것입니다.')}`);
o += why({ t: '빨리 보내면 좋은 것 아닌가', q: '12장의 error control이 있으니 잃은 packet은 다시 보내면 됩니다. 그러면 sender는 낼 수 있는 가장 빠른 속도로 보내고, 넘친 것만 다시 보내면 되지 않을까?',
 h: `<p>넘친 packet은 <b>그냥 사라지지 않고 값을 치르게</b> 하기 때문입니다. 길 가운데의 가장 느린 곳(bottleneck)이 초당 100개를 처리하는데 sender가 200개를 보내면, 100개는 buffer에 쌓이다 넘쳐 버려집니다. 버려진 packet은 거기까지 오는 동안 앞의 link와 buffer를 이미 썼습니다. 그리고 sender는 그것을 다시 보냅니다. 다시 보낸 것이 또 같은 곳에서 넘칩니다. 받는 쪽에 닿는 양은 여전히 초당 100개인데 망이 나르는 양은 그보다 훨씬 많아집니다. 여럿이 이렇게 하면 쓸모 있는 일의 양이 오히려 <b>줄어듭니다</b>.</p>
<p>그래서 flow control의 목표는 "가장 빠르게"가 아니라 <b>"bottleneck이 처리하는 만큼만"</b>입니다. 어려움은 그 값을 <b>아무도 알려 주지 않는다</b>는 데 있습니다. bottleneck은 receiver일 수도, 길 가운데의 어느 link일 수도 있고, 다른 사람의 traffic에 따라 시시각각 바뀝니다. sender는 멀리 떨어져 있어, 무엇을 알아내든 round trip time만큼 <b>늦게</b> 압니다. 이 장의 모든 방식은 이 한 물음에 대한 답입니다. bottleneck의 rate를 <b>미리 약속받을</b> 것인가(open loop), <b>재면서 따라갈</b> 것인가(closed loop).</p>`,
 fig: fig(250, [T(20, 22, 'source에서 sink까지, 가장 느린 곳이 정한다', { w: 1 }), B(30, 70, 100, 50, 'b', ['source'], { s: 12 }), B(190, 70, 110, 50, 'k', ['server', '초당 300'], { s: 11.5 }), B(360, 70, 110, 50, 'r', ['bottleneck', '초당 100'], { s: 11.5 }), B(530, 70, 110, 50, 'k', ['server', '초당 300'], { s: 11.5 }), B(680, 70, 60, 50, 'g', ['sink'], { s: 12 }),
  A(130, 95, 188, 95, 'b'), A(300, 95, 358, 95, 'b'), A(470, 95, 528, 95, 'g'), A(640, 95, 678, 95, 'g'),
  ...[0, 1, 2, 3, 4].map(i => `<rect x="${336 - i * 11}" y="130" width="9" height="18" rx="2" fill="${C.r}" opacity="0">${an('opacity', '0;0;0.9;0.9;0', 8, `0;${0.1 + i * 0.13};${0.15 + i * 0.13};0.92;1`)}</rect>`), T(250, 164, 'queue가 쌓임 → 넘치면 버려짐', { s: 11.5, c: 'r', w: 1 }),
  `<path d="M 680 124 Q 380 230 80 124" fill="none" stroke="${C.o}" stroke-width="2" stroke-dasharray="6 5"/>`, `<circle r="6" fill="${C.o}"><animateMotion dur="8s" repeatCount="indefinite" path="M 680 124 Q 380 230 80 124"/></circle>`, M(380, 200, 'ack가 돌아오는 데 round trip time', { s: 11.5, c: 'o', w: 1 }),
  M(380, 232, 'source는 bottleneck을 직접 보지 못합니다. 늦게 온 소식으로 짐작합니다', { s: 11.5, c: 'k' }), M(540, 60, 'service rate', { s: 11, c: 'k' })], '빨간 막대가 bottleneck 앞에 쌓이고, 주황 점(ack)이 한 바퀴 돕니다. 숫자는 이 노트의 예입니다.', true),
 think: ['슬라이드 2는 "receiver와 network"라고 둘을 나란히 적습니다. receiver가 느린 경우와 network가 느린 경우, sender가 알아채는 방법은 같을까요?', '"stability를 얻으려 overhead를 치른다"(슬라이드 3)의 예를 이 장에서 찾아보세요. 13.8절의 DECbit이 한 가지입니다.'],
 basis: `문제의 정의, 너무 느림과 너무 빠름은 ${sd(2)}에, 다섯 고려와 두 tradeoff는 ${sd(3)}에, 계층은 ${sd(4)}에, 여섯 용어는 ${sd(5)}에 있습니다. 넘친 packet이 앞의 자원을 낭비하고 재전송이 load를 더한다는 설명은 <b>이 노트의 풀이</b>이고, 같은 내용이 Kurose 강의 슬라이드 3.6의 "Causes/costs of congestion"에 있습니다.` });
o += ana('고속도로에 차를 얼마나 들여보낼까', `<p>이 장의 비유는 <b>고속도로</b>입니다. 도시에서 도시로 차(packet)를 보냅니다. 길 어딘가에 <b>차로가 줄어드는 곳</b>(bottleneck)이 있습니다. 그곳이 1분에 30대를 통과시키는데 진입로에서 60대를 들여보내면, 줄어드는 곳 앞에 줄이 생기고 줄은 뒤로 뻗습니다. 덜 들여보내면 길이 비어 아깝습니다. 딱 30대를 들여보내면 되는데, 진입로에서는 <b>그 30이라는 숫자가 보이지 않습니다</b>. 줄어드는 곳은 수십 km 앞에 있고, 사고가 나면 그 숫자도 바뀝니다.</p>
${fig(150, [`<rect x="40" y="50" width="330" height="44" rx="4" fill="${C.z}" opacity="0.35"/>`, `<polygon points="370,50 470,62 470,82 370,94" fill="${C.r}" opacity="0.3"/>`, `<rect x="470" y="62" width="250" height="20" rx="3" fill="${C.z}" opacity="0.35"/>`, ...[0, 1, 2, 3, 4, 5].map(i => `<rect x="${340 - i * 34}" y="${i % 2 ? 56 : 76}" width="24" height="12" rx="3" fill="${C.b}">${an('x', `${340 - i * 34};${346 - i * 34};${340 - i * 34}`, 2 + i * 0.2)}</rect>`), `<rect x="480" y="66" width="24" height="12" rx="3" fill="${C.g}">${an('x', '470;700', 3)}</rect>`, M(205, 38, '진입로에서 들어온 차', { s: 11.5, c: 'b', w: 1 }), M(420, 38, '차로가 줄어드는 곳', { s: 11.5, c: 'r', w: 1 }), M(380, 122, '줄어드는 곳이 통과시키는 만큼만 들여보내야 합니다', { s: 12, c: 'n', w: 1 }), M(380, 142, '그 숫자는 진입로에서 보이지 않습니다', { s: 11.5, c: 'k' })], '왼쪽 차들은 거의 서 있고, 오른쪽으로는 한 대씩 빠져나갑니다.', true)}`);
o += video({ t: 'flow control과 congestion control', k: [['3.6', 'Principles of Congestion Control', K36, 'congestion을 이렇게 풉니다. "너무 많은 source가 너무 많은 data를 너무 빨리 보내서 network가 감당하지 못하는 것". 드러나는 꼴은 긴 delay(router buffer의 queue)와 packet loss(buffer overflow)입니다. 그리고 못 박습니다. <b>flow control과 다르다!</b> congestion control은 "너무 많은 sender가 너무 빨리", flow control은 "<b>sender 하나가 receiver 하나에게</b> 너무 빨리"입니다. 이어 세 scenario로 값을 셉니다. 용량에 가까워질수록 delay가 커지고, 재전송이 쓸모 있는 throughput을 깎고, 아래쪽에서 잃은 packet은 위쪽의 전송 용량과 buffer를 낭비합니다.']],
 m: [[...L12, '7.5.6.2절', 77, 'flow control을 "sender가 data를 만드는 rate를 조절하는 장치"로 정의하고, bottleneck이 있을 수 있는 곳을 <b>셋</b>으로 꼽습니다. sender가 만드는 속도, network의 전송 용량, receiver가 받아들이는 속도. 진짜 어려움은 "bottleneck이 어디에 있든 잘 통하는 <b>하나의</b> 알고리즘"을 만드는 것이라고 적습니다.']],
 h: `<p><b>용어가 다릅니다.</b> 이 장을 읽을 때 가장 먼저 알아 둘 점입니다. Keshav는 "receiver와 network가 처리할 수 있는 rate에 맞추는 일" 전체를 <b>flow control</b>이라고 부릅니다. Kurose는 둘로 나눕니다. receiver에 맞추는 것이 flow control(3.5절), network에 맞추는 것이 <b>congestion control</b>(3.6–3.7절)입니다. 그래서 이 장 뒤쪽의 DECbit, TCP의 slow start, Vegas는 Kurose 강의에서는 모두 "congestion control" 아래에 나옵니다.</p>
<p>MIT 교재는 그 사이입니다. flow control(7.5.6절)에서 window를 다루고 congestion(7.6절)을 따로 두지만, 뒤에서 둘을 다시 잇습니다. congestion에 협조하는 방법이 바로 <b>flow control window를 필요한 만큼만 작게</b> 잡는 것이라고(7.6.4절). Keshav가 하나로 부른 까닭이 여기에서 보입니다. sender가 할 수 있는 일은 어느 쪽이든 "덜 보내기" 하나입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.6의 "Principles of congestion control", "Causes/costs of congestion: insights"를, MIT는 교재 7.5.6.2–7.5.6.3절(${skp(77)}–79)과 7.6.4절(${skp(94)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`가장 느린 곳이 전체를 정한다는 생각은 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck과 설계의 목표</a>`, `LTE의 uplink에서는 eNB가 단말의 buffer를 볼 수 없습니다. 그래서 단말이 buffer에 쌓인 양을 보고합니다(BSR). 보이지 않는 것을 보고로 메우는 한 가지 길입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절 BSR · SR · PHR</a>`]);

/* ---------------- 13.2 ---------------- */
o += h2('s13-2', '13.2', 'Open Loop과 Closed Loop — 약속할까, 재면서 따라갈까');
o += book(6, '슬라이드 6–8, 21', `<p><b>분류 (슬라이드 6).</b></p>
<table>
  <tr><th>종류</th><th>어떻게</th></tr>
  <tr><td><b>open loop</b></td><td>source가 바라는 flow rate를 <b>설명</b>합니다. network가 call을 <b>받아들입니다</b>. source는 그 rate로 보냅니다.</td></tr>
  <tr><td><b>closed loop</b></td><td>source가 쓸 수 있는 service rate를 <b>지켜봅니다</b>(explicit 또는 implicit). 그 rate로 보냅니다. 빛의 속도에 따른 delay 때문에 <b>error는 생기게 마련</b>입니다.</td></tr>
  <tr><td><b>hybrid</b></td><td>source가 어떤 최소 rate를 청합니다. 더 쓸 수 있으면 더 보낼 수 있습니다.</td></tr>
</table>
<p><b>Open loop flow control (슬라이드 7).</b> flow에 두 단계가 있습니다.</p>
<table>
  <tr><th>call setup</th><th>data transmission</th></tr>
  <tr><td>network가 parameter를 정해 놓음. user가 그 값을 고름. network가 call을 받아들이거나 거절함</td><td>user는 parameter의 범위 안에서 보냄. network는 user를 <b>police</b>함. scheduling policy가 user에게 QoS를 줌</td></tr>
</table>
<p><b>어려운 문제들 (슬라이드 8).</b> ① source에서 <b>descriptor</b>를 고르기 ② 가운데 network element에서 <b>scheduling discipline</b>을 고르기 ③ 성능 목표가 지켜지도록 call을 받아들이기(<b>call admission control</b>).</p>
<p><b>Open loop 대 closed loop (슬라이드 21).</b></p>
<table>
  <tr><th>open loop</th><th>closed loop</th></tr>
  <tr><td>traffic을 설명함. network가 받아들이고 자원을 reserve함. regulation과 policing</td><td>traffic을 설명할 수 없거나 network가 reservation을 지원하지 않을 때. 쓸 수 있는 bandwidth를 지켜보고(아마 GPS-emulation으로 나눠 준 것) 거기에 맞춤. 제대로 못 하면 loss가 너무 많거나 쓸데없는 delay가 생김</td></tr>
</table>`);
o += why({ t: '되먹임 없이 어떻게 맞추나', q: 'open loop는 보내는 동안 network를 전혀 살피지 않습니다. bottleneck의 사정이 시시각각 바뀐다면서, 살피지 않고 어떻게 넘치지 않게 할 수 있을까?',
 h: `<p>살필 일을 <b>앞으로 당겨서 한 번에</b> 하기 때문입니다. call setup 때 source가 "나는 이만큼 보내겠다"고 말하고, network는 길 위의 자원을 따져 받을지 정합니다. 받았다면 그만큼의 자리를 <b>떼어 놓았다</b>는 뜻입니다. 그 뒤로 bottleneck의 사정은 이 flow에 대해서는 바뀌지 않습니다. 다른 사람의 traffic이 몰려와도 떼어 놓은 자리는 남아 있으니까요(9장의 scheduling이 그것을 지켜 줍니다). 바뀌지 않는 것을 따라갈 필요는 없습니다.</p>
<p>값은 세 가지입니다. source가 자기 traffic을 <b>미리 말할 수 있어야</b> 하고, network는 약속을 지키는지 <b>감시해야</b> 하고, 떼어 놓은 자리는 source가 쉬는 동안 <b>놀 수 있습니다</b>. 미리 말하기 어려운 traffic(언제 무엇을 내려받을지 모르는 web)이나 reservation을 할 줄 모르는 network(그때의 Internet)에서는 쓸 수 없습니다. 그때 남는 길이 closed loop입니다. 약속 없이 보내면서 network의 반응을 보고 고칩니다. 슬라이드 6이 미리 일러 둡니다. 반응은 늦게 오므로 <b>error는 생기게 마련</b>입니다.</p>`,
 fig: fig(240, [T(20, 22, '약속은 한 번, 되먹임은 계속', { w: 1 }), T(20, 62, 'open loop', { s: 12, c: 'b', w: 1 }), B(140, 44, 130, 34, 'b', ['① 설명: "r, s"'], { s: 11.5 }), B(300, 44, 130, 34, 'o', ['② admission'], { s: 11.5 }), B(460, 44, 130, 34, 'g', ['③ 그 안에서 보냄'], { s: 11.5 }), A(270, 61, 298, 61, 'k'), A(430, 61, 458, 61, 'k'), T(604, 58, '되먹임 없음', { s: 11.5, c: 'k' }), T(604, 74, 'police가 감시', { s: 11.5, c: 'k' }), `<rect x="140" y="84" width="130" height="5" rx="2" fill="${C.b}">${an('x', '140;300;460;460', 8, '0;0.15;0.3;1')}</rect>`,
  T(20, 150, 'closed loop', { s: 12, c: 'r', w: 1 }), B(140, 132, 130, 34, 'b', ['보냄'], { s: 11.5 }), B(460, 132, 130, 34, 'k', ['network'], { s: 11.5 }), A(270, 142, 458, 142, 'b'), A(458, 158, 270, 158, 'o', 1), M(364, 136, 'data', { s: 11, c: 'b' }), M(364, 174, '쓸 수 있는 rate (늦게 도착)', { s: 11, c: 'o', w: 1 }), dot('o', '458;270;270', '158', 4, '0;0.6;1', 5), T(604, 146, '계속 고침', { s: 11.5, c: 'k' }), T(604, 162, 'error는 생김', { s: 11.5, c: 'r' }),
  M(380, 208, 'open loop: 바뀌지 않게 만들어 놓고 보냄. closed loop: 바뀌는 것을 따라감', { s: 12, c: 'n', w: 1 }), M(380, 228, '그림은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위는 세 단계가 한 번 지나가고, 아래는 주황 점(되먹임)이 계속 돌아옵니다.', true),
 think: ['슬라이드 8의 세 문제 가운데 ②와 ③은 9장에서 봤습니다. 9.3절과 9.9절은 무엇이라고 했나요? ①이 이 장의 13.3–13.5절입니다.', 'hybrid는 "두 쪽의 좋은 점"일까요? 슬라이드 57은 "두 쪽의 문제를 모두"라고 적습니다. 왜일까요?'],
 basis: `세 종류는 ${sd(6)}에, 두 단계는 ${sd(7)}에, 세 문제는 ${sd(8)}에, 둘의 대비는 ${sd(21)}에 있습니다. "살필 일을 앞으로 당긴다", "바뀌지 않게 만들어 놓는다"는 설명과 세 가지 값은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '쉬는 자리를 내주고 되먹임을 없앤다', lack: '<b>예측 가능성</b>. 되먹임은 늦게 오고 error를 낳습니다', spare: 'bandwidth(reserve해 둘 만큼), call setup에 쓸 시간', tech: 'traffic을 descriptor로 미리 설명하고, network가 admission control로 받은 뒤 자원을 reserve합니다. 보내는 동안에는 police만 합니다.', ne: 4, paid: 'source가 쉴 때 <b>놀게 되는 자리</b>(statistical multiplexing의 이득을 잃음), call setup의 지연, 거절당할 수 있음, 감시하는 장치',
 g: [['lack', '보내는 동안의 불확실함', 80, 12], ['spare', '남들과 나눠 쓰는 자리', 70, 25], ['paid', 'call setup과 감시', 8, 45]], note: 'closed loop → open loop. 길이는 예시입니다.',
 h: '6.4절의 statistical multiplexing을 거꾸로 돌린 맞바꿈입니다. 나눠 쓰면 싸지만 넘칠 수 있고, 떼어 놓으면 넘치지 않지만 비쌉니다. descriptor가 traffic을 얼마나 잘 나타내느냐가 "얼마나 비싼가"를 정합니다(다음 절).',
 basis: `reservation, regulation, policing은 ${sd(21)}에, admission과 QoS는 ${sd(7)}에 있습니다. statistical multiplexing과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('통행 예약과 눈치 운전', `<p>고속도로를 쓰는 두 방법입니다. 하나는 <b>예약</b>입니다. 화물 회사가 도로 공사에 미리 말합니다. "내일 9시부터 1분에 5대씩 보내겠습니다." 공사는 길 전체를 따져 보고 되면 받습니다. 받았으면 그 회사의 차는 막히지 않습니다. 대신 진입로의 직원이 정말 1분에 5대인지 셉니다. 다른 하나는 <b>눈치</b>입니다. 예약 없이 들어가서, 앞이 막히면 덜 보내고 뚫리면 더 보냅니다. 예약한 회사가 차를 안 보내는 시간에는 그 몫의 길이 빕니다. 눈치로 다니는 차는 막힌 것을 <b>이미 막힌 뒤에</b> 압니다.</p>
${fig(150, [B(40, 34, 300, 60, 'b', ['예약 (open loop)', '미리 말하고, 허락받고, 세어 봄'], { s: 12 }), B(420, 34, 300, 60, 'r', ['눈치 (closed loop)', '들어가서, 보고, 고침'], { s: 12 }), `<rect x="60" y="102" width="260" height="8" rx="4" fill="${C.b}" opacity="0.35"/>`, `<rect x="60" y="102" width="40" height="8" rx="4" fill="${C.b}">${an('x', '60;280', 4)}</rect>`, `<rect x="440" y="102" width="260" height="8" rx="4" fill="${C.r}" opacity="0.25"/>`, `<rect x="440" y="102" width="40" height="8" rx="4" fill="${C.r}">${an('width', '40;200;60;230;40', 6)}</rect>`, M(190, 130, '늘 같은 속도. 쉬면 길이 빔', { s: 11.5, c: 'k' }), M(570, 130, '늘었다 줄었다. 막힌 뒤에 앎', { s: 11.5, c: 'k' })], '왼쪽 막대는 일정하게 가고, 오른쪽 막대는 늘었다 줄었다 합니다.', true)}`);
o += video({ t: '예약이라는 길', k: [['1.3', 'The Network Core', ['f1nUcCdQJ8Y'], 'open loop의 뿌리인 <b>reservation</b>을 망의 수준에서 보입니다. circuit switching은 call마다 자원을 떼어 두어 나눠 쓰지 않고(성능 보장), 쓰지 않으면 그 조각이 놉니다. packet switching은 떼어 두지 않아 더 많은 사용자를 받지만 congestion이 생길 수 있습니다.']],
 m: [[...L13, '7.6.2절', 89, '약속하는 길이 왜 어려운지를 적습니다. 자원이 하나가 아니고, load를 줄일 수 있는 곳(control point)이 멀리 있고 <b>다른 관리 주체</b>에 속합니다. 그래서 "central planning"을 적용하기 어렵고 decentralized 방식이 더 유망해 보인다고 합니다.']],
 h: `<p><b>두 강의는 closed loop 쪽에 서 있습니다.</b> Kurose와 MIT 6.033은 Internet을 가르치므로 open loop flow control(descriptor, admission, policing)을 이 대목에서 따로 다루지 않습니다. 맞닿는 곳이 Kurose 1.3절의 circuit switching과 MIT 교재 7.6.2절의 "central planning"입니다. 둘 다 약속하는 길을 <b>택하지 않은 까닭</b>으로 꺼냅니다.</p>
<p>Keshav는 반대로 open loop에 슬라이드 15장(7–20)을 씁니다. 책이 나온 1997년은 ATM과 Internet의 integrated service가 "약속하는 망"을 만들려던 때였습니다. 다음 세 절(13.3–13.5)은 그 약속의 말, traffic descriptor입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3의 "Circuit switching", "Packet switching versus circuit switching"을, MIT는 교재 7.6.2절(${skp(89)}–91)을 읽고 적었습니다. "1997년의 사정"은 슬라이드에 없는 이 노트의 풀이입니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 bearer가 두 길을 다 씁니다. GBR bearer는 속도를 약속받고(받을 수 없으면 거절), Non-GBR bearer는 약속 없이 나눠 씁니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절</a>`, `약속을 지키려면 scheduling이 받쳐 줘야 합니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-3">🧭 9.3절 Performance Bound와 Admission Control</a> · <a class="xlink to-neteng" href="ch09-scheduling.html#s9-9">🧭 9.9절 WFQ의 보장</a>`, `나눠 쓰기의 이득과 위험. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절 Statistical Multiplexing</a>`]);

/* ---------------- 13.3 ---------------- */
o += h2('s13-3', '13.3', 'Traffic Descriptor — traffic을 숫자 몇 개로 말하기');
o += book(9, '슬라이드 9–12', `<p><b>Traffic descriptor (슬라이드 9).</b> 보통 <b>envelope</b>입니다. <b>worst case</b>의 행동을 묶습니다. 쓰임은 셋입니다.</p>
<ul>
  <li><b>traffic contract</b>의 바탕</li>
  <li><b>regulator</b>의 입력</li>
  <li><b>policer</b>의 입력</li>
</ul>
<p><b>Descriptor의 요건 (슬라이드 10).</b></p>
<table>
  <tr><th>요건</th><th>뜻</th></tr>
  <tr><td><b>representativity</b></td><td>flow를 알맞게 나타냄. network가 자원을 너무 적게도, 너무 많게도 reserve하지 않도록</td></tr>
  <tr><td><b>verifiability</b></td><td>descriptor가 지켜지는지 확인할 수 있음</td></tr>
  <tr><td><b>preservability</b></td><td>network 안에서 바뀌지 않음</td></tr>
  <tr><td><b>usability</b></td><td>설명하기 쉽고 admission control에 쓰기 쉬움</td></tr>
</table>
<p><b>예 (슬라이드 11).</b></p>
<table>
  <tr><th>descriptor</th><th>갖춘 것</th><th>못 갖춘 것</th></tr>
  <tr><td>interarrival time의 <b>time series</b></td><td>representative, verifiable</td><td>usable하지 않음</td></tr>
  <tr><td><b>peak rate</b></td><td>verifiable, preservable, usable</td><td>representative하지 않음</td></tr>
</table>
<p><b>흔한 descriptor (슬라이드 12).</b> peak rate, average rate, linear bounded arrival process.</p>`);
o += why({ t: '있는 그대로 말하면 안 되나', q: 'traffic을 가장 정확하게 나타내는 것은 "packet이 언제 언제 나간다"는 목록 그 자체입니다. 왜 그것을 쓰지 않고, 덜 정확한 숫자 몇 개로 줄일까?',
 h: `<p>descriptor는 <b>읽는 쪽이 계산에 쓸 수 있어야</b> 하기 때문입니다. network는 call이 올 때마다 "이 flow를 받아도 이미 받은 flow들의 약속이 지켜지는가"를 길 위의 switch마다 따져야 합니다(admission control). 입력이 packet 수백만 개의 시각 목록이라면 이 계산은 할 수 없습니다. 그리고 source 자신도 그 목록을 <b>미리</b> 알지 못합니다. 아직 하지 않은 통화의 packet 시각을 누가 알겠습니까.</p>
<p>그래서 "정확히 이렇다"가 아니라 <b>"이것을 넘지 않는다"</b>고 말합니다. 그것이 envelope입니다. 넘지 않는다는 약속은 미리 할 수 있고(넘으려 할 때 스스로 늦추면 됩니다. regulator), 남이 확인할 수 있고(넘는지만 보면 됩니다. policer), 숫자 몇 개면 계산에 넣을 수 있습니다. 치르는 값은 <b>헐거움</b>입니다. envelope이 실제 traffic보다 넉넉할수록 network는 쓰이지 않을 자리를 떼어 놓습니다. peak rate가 그 극단입니다. 숫자 하나라 쓰기는 가장 쉽지만, 가끔만 빨리 보내는 source에게도 늘 그 속도의 자리를 떼어 놓게 만듭니다. 네 요건은 이 두 끝 사이에서 자리를 잡으라는 말입니다.</p>`,
 fig: fig(250, [T(20, 22, '실제 traffic과 envelope', { w: 1 }), ln(70, 200, 720, 200, C.k, 1.5), ln(70, 200, 70, 44, C.k, 1.5), T(76, 52, '보낸 bit (누적)', { s: 11, c: 'k' }), T(690, 216, '시간', { s: 11, c: 'k' }),
  `<polyline points="70,200 130,200 150,170 230,168 250,140 300,138 380,136 400,118 480,116 560,114 580,92 720,90" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="900" stroke-dashoffset="900">${an('stroke-dashoffset', '900;0;0', 8, '0;0.7;1')}</polyline>`, T(610, 112, '실제 (계단)', { s: 11.5, c: 'b', w: 1 }),
  ln(70, 170, 720, 56, C.g, 2.5), T(470, 82, 'envelope: 숫자 두 개', { s: 11.5, c: 'g', w: 1 }), ln(70, 200, 330, 44, C.r, 2, ' stroke-dasharray="7 5"'), T(346, 50, 'peak rate만: 숫자 하나', { s: 11.5, c: 'r', w: 1 }),
  T(430, 180, '선 아래 = 약속을 지킴', { s: 11, c: 'k' }), M(380, 238, '헐거울수록(빨강) 쓰기 쉽고 낭비가 큽니다. 딱 붙을수록 복잡해집니다. 곡선은 이 노트의 예입니다', { s: 11, c: 'k' })], '파란 계단(실제 traffic)이 그려지는 동안 두 직선 아래에 머뭅니다.', true),
 think: ['preservability는 왜 필요할까요? 첫 switch를 지난 traffic의 모양이 바뀐다면(9.10절의 jitter), 둘째 switch는 무엇을 믿고 자리를 떼어 놓아야 할까요?', 'regulator와 policer는 같은 descriptor를 입력으로 받습니다. 둘은 누가 돌리고, 넘는 packet을 각각 어떻게 다룰까요?'],
 basis: `envelope과 세 쓰임은 ${sd(9)}에, 네 요건은 ${sd(10)}에, 두 예는 ${sd(11)}에, 세 descriptor는 ${sd(12)}에 있습니다. time series를 쓸 수 없는 까닭(미리 알 수 없음, 계산할 수 없음)과 "헐거움"으로 본 설명은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"1분에 몇 대 보낼 건가요"', `<p>예약을 받는 도로 공사가 화물 회사에 묻습니다. "차를 어떻게 보낼 건가요?" 회사가 <b>내일 보낼 차 3천 대의 출발 시각표</b>를 내밀면 공사는 쓸 수가 없습니다. 길 위의 모든 구간에서 다른 회사의 시각표와 맞춰 볼 수 없으니까요. "<b>아무리 몰려도 1분에 20대는 넘지 않습니다</b>"라면 쓸 수 있습니다. 진입로 직원이 셀 수 있고, 공사가 더해 볼 수 있습니다. 다만 그 회사가 평소에는 1분에 2대만 보낸다면, 공사는 18대 몫의 길을 헛되이 비워 두게 됩니다.</p>
${fig(150, [B(40, 36, 300, 60, 'r', ['출발 시각표 3천 줄', '정확하지만 쓸 수 없음'], { s: 12 }), B(420, 36, 300, 60, 'g', ['"1분에 20대를 넘지 않음"', '헐겁지만 셀 수 있음'], { s: 12 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${60 + i * 34}" y="104" width="26" height="6" rx="2" fill="${C.r}">${an('opacity', '0.2;1;0.2', 1 + i * 0.3)}</rect>`), `<rect x="440" y="102" width="260" height="10" rx="4" fill="${C.g}" opacity="0.3"/>`, `<rect x="440" y="102" width="30" height="10" rx="4" fill="${C.g}">${an('width', '30;60;26;40;30', 5)}</rect>`, M(380, 136, '오른쪽 옅은 막대 = 비워 둔 길, 진한 막대 = 실제로 쓰는 길', { s: 11.5, c: 'k' })], '오른쪽의 진한 막대는 옅은 막대(약속한 한도)를 넘지 않습니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> traffic descriptor와 그 네 요건은 이 노트가 읽은 Kurose 강의 슬라이드(1–6장)와 MIT 6.033 교재 7장에 나오지 않습니다. 앞 절에서 적은 대로 두 과목은 약속하는 길(open loop)을 따로 다루지 않습니다.</p><p>생각을 잇자면, 9.3절에서 본 Kurose 4.2절의 scheduling이 "class마다 최소 bandwidth를 보장한다"까지 가고, "그 class가 얼마를 보낼지 어떻게 말하고 확인하나"에서 멈춥니다. 이 절이 그 빈 곳입니다(이 문장은 이 노트의 풀이).</p>`);
o += lte([`LTE에서 bearer의 요구는 숫자 몇 개(QCI, GBR 따위)로 말합니다. 음성 bearer의 예가 여기에 있습니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-2-1">📡 무선 8.2.1절</a>`, `descriptor를 받아 보장을 계산하는 쪽. "leaky-bucket으로 규제된 connection"이라는 조건이 붙습니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-9">🧭 9.9절 Parekh-Gallager 정리</a>`]);

/* ---------------- 13.4 ---------------- */
o += h2('s13-4', '13.4', 'Peak Rate와 Average Rate');
o += book(13, '슬라이드 13–14', `<p><b>Peak rate (슬라이드 13).</b> source가 data를 보낼 수 있는 <b>가장 높은 "rate"</b>입니다. 계산하는 길이 둘입니다.</p>
<table>
  <tr><th>network</th><th>peak rate의 정의</th></tr>
  <tr><td>packet 크기가 고정</td><td>packet 사이의 <b>최소 간격</b></td></tr>
  <tr><td>packet 크기가 가변</td><td>정해진 길이의 <b>모든 구간</b>에서 가장 높은 rate</td></tr>
</table>
<p>고정 크기 packet의 <b>regulator</b>: packet을 보낼 때 timer를 겁니다. timer가 끝나면 (있다면) packet을 보냅니다. 문제는 <b>극단에 민감하다</b>는 것입니다.</p>
<p><b>Average rate (슬라이드 14).</b> 어떤 시간(window)에 걸친 rate입니다. outlier에 덜 휘둘립니다. parameter는 <b>t</b>와 <b>a</b>입니다. 두 종류가 있습니다.</p>
<table>
  <tr><th>종류</th><th>규칙</th><th>regulator</th></tr>
  <tr><td><b>jumping window</b></td><td><b>잇닿은</b> 길이 t의 구간마다 a bit만 보냄</td><td>구간마다 처음으로 되돌림</td></tr>
  <tr><td><b>moving window</b></td><td>길이 t의 <b>모든</b> 구간에서 a bit만 보냄</td><td>t초보다 전에 보낸 packet을 잊음</td></tr>
</table>`);
o += why({ t: 'window를 왜 굴리나', q: 'jumping window는 구현이 쉽습니다. counter 하나를 t초마다 0으로 돌리면 됩니다. 그런데 왜 packet마다 보낸 시각을 기억해야 하는 moving window가 따로 있을까?',
 h: `<p>jumping window는 <b>경계에서 두 배</b>를 허락하기 때문입니다. "1초마다 10개"라는 약속을 생각해 봅시다. source가 첫 구간의 <b>끝</b> 0.1초에 10개를 몰아 보내고, 둘째 구간의 <b>처음</b> 0.1초에 또 10개를 보냅니다. 구간마다 세면 둘 다 10개라 약속을 지켰습니다. 하지만 network가 본 것은 0.2초 사이의 20개입니다. 약속한 평균의 열 배 속도의 burst입니다. network는 "1초에 10개"를 믿고 자리를 떼어 놓았는데, 실제로 견뎌야 하는 것은 그 두 배입니다.</p>
<p>moving window는 <b>어느 1초를 잘라도</b> 10개를 넘지 않게 합니다. 경계가 없으니 틈도 없습니다. 값은 기억입니다. "t초 전에 보낸 것을 잊는다"를 하려면 지난 t초 동안 보낸 packet의 시각을 모두 들고 있어야 합니다. 두 방식의 차이는 descriptor의 네 요건으로 보면 representativity(약속이 worst case를 얼마나 잘 묶나)와 usability(만들고 확인하기 쉬운가)의 맞바꿈입니다. 다음 절의 LBAP는 이 둘을 <b>counter 하나로</b> 함께 얻으려는 것입니다.</p>`,
 fig: fig(250, [T(20, 22, '"1초에 10개"를 jumping window로 세면', { w: 1 }), ln(60, 110, 720, 110, C.k, 1.5), ...[0, 1, 2].map(i => ln(60 + i * 330, 60, 60 + i * 330, 118, C.k, 1.5, ' stroke-dasharray="4 4"')), M(225, 134, '구간 1 (10개)', { s: 11.5, c: 'k' }), M(555, 134, '구간 2 (10개)', { s: 11.5, c: 'k' }),
  ...Array.from({ length: 10 }, (_, i) => `<rect x="${290 + i * 10}" y="76" width="7" height="32" rx="2" fill="${C.b}"/>`), ...Array.from({ length: 10 }, (_, i) => `<rect x="${394 + i * 10}" y="76" width="7" height="32" rx="2" fill="${C.b}"/>`),
  `<rect x="60" y="66" width="330" height="46" rx="4" fill="none" stroke="${C.g}" stroke-width="2.5">${an('opacity', '1;1;0;0', 8, '0;0.4;0.45;1')}</rect>`, `<g>${an('opacity', '1;1;0;0', 8, '0;0.4;0.45;1')}${M(160, 56, 'jumping: 구간마다 10개 ✓', { s: 11.5, c: 'g', w: 1 })}</g>`,
  `<rect x="60" y="62" width="330" height="54" rx="4" fill="none" stroke="${C.r}" stroke-width="2.5">${an('x', '60;60;225;225', 8, '0;0.45;0.75;1')}${an('opacity', '0;0;1;1', 8, '0;0.4;0.45;1')}</rect>`, `<g>${an('opacity', '0;0;1;1', 8, '0;0.7;0.78;1')}${M(540, 56, 'moving: 이 1초 안에 20개 ✕', { s: 11.5, c: 'r', w: 1 })}</g>`,
  M(380, 176, '경계 양쪽에 몰아 보내면 0.2초 사이에 20개입니다', { s: 12, c: 'n', w: 1 }), M(380, 198, 'jumping window는 이것을 허락하고, moving window는 막습니다', { s: 11.5, c: 'k' }), M(380, 226, '숫자와 그림은 이 노트의 예입니다', { s: 11, c: 'k' })], '초록 틀(jumping)이 사라지고 빨간 틀(moving)이 미끄러져 경계에 걸칩니다.', true),
 think: ['peak rate가 "극단에 민감하다"는 것은 무슨 뜻일까요? packet 두 개가 딱 한 번 붙어 나갔다면 peak rate는 얼마가 됩니까?', 'jumping window에서 t를 아주 작게 잡으면 무엇에 가까워지고, 아주 크게 잡으면 무엇을 허락하게 될까요?'],
 basis: `peak rate의 두 정의, regulator, 약점은 ${sd(13)}에, average rate의 parameter와 두 window는 ${sd(14)}에 있습니다. 경계에서 두 배가 되는 예와 moving window의 기억 비용은 <b>이 노트의 풀이</b>입니다.` });
o += ana('진입로 직원이 차를 세는 법', `<p>"1분에 10대"를 약속한 회사를 진입로 직원이 감시합니다. 직원 가는 <b>정각마다</b> 계수기를 0으로 돌립니다. 회사가 9시 0분 55초에 10대, 9시 1분 5초에 10대를 보내도 두 번 다 "10대, 통과"입니다. 길에는 10초 사이에 20대가 몰렸습니다. 직원 나는 차가 지날 때마다 시각을 적고, <b>지난 60초</b>에 지나간 차를 셉니다. 20대째에서 막습니다. 직원 나는 속지 않지만 수첩이 필요합니다.</p>
${fig(150, [B(40, 36, 300, 60, 'o', ['직원 가: 정각마다 0으로', '계수기 하나. 경계에서 속음'], { s: 12 }), B(420, 36, 300, 60, 'g', ['직원 나: 지난 60초를 셈', '수첩이 필요. 속지 않음'], { s: 12 }), `<circle cx="190" cy="118" r="14" fill="none" stroke="${C.o}" stroke-width="3"/>`, `<line x1="190" y1="118" x2="190" y2="106" stroke="${C.o}" stroke-width="3">${`<animateTransform attributeName="transform" type="rotate" from="0 190 118" to="360 190 118" dur="4s" repeatCount="indefinite"/>`}</line>`, ...[0, 1, 2, 3, 4, 5].map(i => `<rect x="${500 + i * 24}" y="108" width="16" height="18" rx="2" fill="${C.g}">${an('opacity', '0.15;1;1;0.15', 6, `0;${0.05 + i * 0.12};${0.4 + i * 0.1};1`)}</rect>`), M(380, 146, '왼쪽은 한 바퀴마다 잊고, 오른쪽은 오래된 것부터 잊습니다', { s: 11.5, c: 'k' })], '왼쪽 바늘이 한 바퀴 돌 때마다 처음으로, 오른쪽은 칸이 차례로 켜졌다 꺼집니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> peak rate와 average rate를 descriptor로 정의하고 jumping window와 moving window를 견주는 내용은 이 노트가 읽은 Kurose 강의 슬라이드와 MIT 6.033 교재 7장에 없습니다.</p><p>가까운 것은 12.8절의 🎬에서 본 <b>이동 평균</b>입니다. Kurose 3.5절의 EstimatedRTT와 MIT 교재의 Sidebar 7.6(exponentially weighted moving average)은 "지난 값들을 기억하지 않고 평균을 굴리는" 방법입니다. moving window가 치르는 기억의 값을 피하는 한 가지 길로 읽을 수 있습니다(이 연결은 이 노트의 풀이).</p>`);
o += lte([`LTE의 uplink에서 단말이 logical channel마다 지키는 속도가 PBR(Prioritized Bit Rate)입니다. 매 subframe 지키지 않고 모아 두었다 쓰는 까닭이 무선 6.6절에 있습니다. 다음 절의 token bucket과 같은 생각입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`]);

/* ---------------- 13.5 ---------------- */
o += h2('s13-5', '13.5', 'LBAP와 Leaky Bucket');
o += book(15, '슬라이드 15–20', `<p><b>Linear Bounded Arrival Process (슬라이드 15).</b> source가 어떤 시간 구간에 보내는 bit 수를 <b>시간의 일차 함수</b>로 묶습니다. 길이 t의 어느 active interval에서든 보낸 bit 수는 <b>rt + s</b>보다 작습니다. <b>r</b>은 long term rate, <b>s</b>는 burst limit입니다. outlier에 휘둘리지 않습니다.</p>
<p><b>Leaky bucket (슬라이드 16).</b> LBAP의 <b>regulator</b>입니다. token bucket이 rate r로 찹니다. token의 최대 수는 s보다 작습니다.</p>
<p><b>변형 (슬라이드 17).</b> token bucket과 <b>data bucket</b>을 함께 둡니다. 중요한 것은 둘의 <b>합</b>입니다. 그리고 peak rate regulator.</p>
<p><b>LBAP parameter 고르기 (슬라이드 18–19).</b> r과 s 사이에 tradeoff가 있습니다. <b>minimal descriptor</b>는 r과 s가 동시에 더 작은 다른 descriptor가 없는 것입니다. 아마 값이 덜 들 것입니다. 어떻게 고를까요? 세 가지가 얽힙니다. <b>s(data bucket 크기)의 선택, loss rate, r의 선택</b>. loss rate를 같게 두면, s가 크면 r이 작아집니다(<b>smoothing</b>). r마다 가장 작은 s가 있습니다. <b>곡선의 knee</b>를 고릅니다.</p>
<p><b>LBAP 평가 (슬라이드 20).</b> 실무와 학계에서 인기가 있습니다. "어느 정도" representative하고, verifiable하고, 어느 정도 preservable하고, 어느 정도 usable합니다. <b>여러 time scale</b>을 가진 traffic에서는 문제가 있습니다. 큰 burst가 일을 그르칩니다.</p>
${note('슬라이드 16, 17, 19에는 그림(bucket, 곡선)이 있었던 것으로 보이지만 원본 그림 파일이 서버에 남아 있지 않아 보지 못했습니다. 글로 남은 것만 옮겼고, 아래 그림은 그 글을 이 노트가 그린 것입니다.')}`);
o += why({ t: 'token은 왜 모아 두게 하나', q: 'long term rate r만 지키게 하려면 "1/r초에 하나씩"만 내보내게 하면 됩니다. 왜 bucket을 두어 token을 s개까지 모았다가 한꺼번에 쓰게 허락할까?',
 h: `<p>실제 traffic은 <b>고르게 나오지 않기</b> 때문입니다. 영상의 한 frame, web page 하나, 말 한마디는 덩어리로 생깁니다. "1/r초에 하나씩"을 강제하면 그 덩어리는 source 안에서 줄을 서서 기다려야 하고, 그만큼 늦어집니다. 그동안 network는 한가했을 수도 있습니다. source가 한동안 쉬었다면 그동안 쓰지 않은 몫이 있습니다. bucket은 그 몫을 <b>s까지 적어 두었다가</b> 덩어리가 생겼을 때 한꺼번에 쓰게 합니다.</p>
<p>network 쪽에서 보면 약속은 여전히 뚜렷합니다. 어느 구간 t를 잡아도 rt + s를 넘지 않습니다. 평균은 r이고, 최악의 덩어리는 s입니다. switch는 flow마다 <b>s만큼의 buffer</b>와 r만큼의 link 몫을 떼어 두면 됩니다. 그리고 13.4절의 숙제가 풀립니다. moving window처럼 어느 구간에서도 묶이는데, 기억할 것은 <b>token의 수 하나</b>뿐입니다. r과 s를 어떻게 고를지는 맞바꿈입니다. s를 키우면(더 많이 고르게 펴면) r을 줄일 수 있고, r을 키우면 s가 작아도 됩니다. 슬라이드 19의 "knee"는 조금 더 늘려 봤자 다른 쪽이 거의 줄지 않기 시작하는 곳입니다.</p>`,
 fig: fig(280, [T(20, 22, 'token bucket: rate r로 차고, s에서 넘친다', { w: 1 }), `<path d="M 130 70 L 130 190 L 250 190 L 250 70" fill="none" stroke="${C.o}" stroke-width="3"/>`, `<rect x="133" y="110" width="114" height="78" fill="${C.o}" opacity="0.45">${an('y', '160;110;110;170;160', 10, '0;0.35;0.5;0.6;1')}${an('height', '28;78;78;18;28', 10, '0;0.35;0.5;0.6;1')}</rect>`, ln(118, 108, 262, 108, C.r, 1.5, ' stroke-dasharray="5 4"'), T(266, 112, '한도 s', { s: 11.5, c: 'r', w: 1 }),
  `<circle cx="190" cy="50" r="5" fill="${C.o}">${an('cy', '40;100', 1)}</circle>`, T(204, 52, 'token이 rate r로 떨어짐', { s: 11.5, c: 'o', w: 1 }), T(104, 206, 'token bucket', { s: 11.5, c: 'k' }),
  B(400, 150, 110, 40, 'b', ['data'], { s: 12 }), ...[0, 1, 2, 3].map(i => `<rect x="${520 + i * 0}" y="158" width="22" height="24" rx="3" fill="${C.b}" opacity="0">${an('x', `520;520;${600 + i * 30};${600 + i * 30}`, 10, '0;0.5;0.58;1')}${an('opacity', '0;0;1;1;0', 10, '0;0.5;0.52;0.9;1')}</rect>`), A(250, 170, 398, 170, 'o', 1), M(324, 162, 'token 하나에 1 bit', { s: 11, c: 'o' }), T(596, 148, 'burst: 모아 둔 만큼 한꺼번에', { s: 11.5, c: 'b', w: 1 }),
  M(520, 80, '어느 구간 t에서도', { s: 12, c: 'n', w: 1 }), M(520, 102, '보낸 bit &lt; r t + s', { s: 13, c: 'g', w: 1 }),
  M(380, 236, '쉬는 동안 token이 차고(한도 s), data가 오면 찬 만큼 한꺼번에 나갑니다', { s: 12, c: 'n', w: 1 }), M(380, 258, '식과 r, s는 슬라이드 15, 16의 것이고 그림은 이 노트가 그렸습니다', { s: 11, c: 'k' })], 'bucket이 한도까지 찼다가, data가 몰려 나가며 비워집니다.', true),
 think: ['슬라이드 17의 "data bucket"은 token이 없을 때 data를 기다리게 두는 buffer입니다. "중요한 것은 둘의 합"이라는 말은 무슨 뜻일까요? token bucket을 줄이고 data bucket을 늘리면 누가 무엇을 치릅니까?', '슬라이드 20의 "여러 time scale"은 예컨대 장면이 바뀔 때마다 큰 burst가 생기는 영상입니다. 그 burst에 맞춰 s를 잡으면, 맞추지 않으면, 각각 무슨 일이 생길까요?'],
 basis: `LBAP의 정의와 r, s는 ${sd(15)}에, leaky bucket은 ${sd(16)}에, 변형은 ${sd(17)}에, parameter의 tradeoff와 knee는 ${sd(18)}, ${sd(19)}에, 평가는 ${sd(20)}에 있습니다. 덩어리로 생기는 traffic, 쉰 몫을 적어 둔다는 설명, switch가 떼어 둘 것은 <b>이 노트의 풀이</b>입니다. 슬라이드는 r로 차는 token bucket을 "leaky bucket"이라는 이름 아래 적습니다.` });
o += trade({ t: 'delay와 buffer를 내주고 rate를 낮춘다', lack: '<b>약속하는 rate r</b>. r이 클수록 network가 떼어 놓는 link 몫이 커집니다(아마 값도)', spare: 'source의 buffer와 얼마간의 delay(견딜 수 있는 만큼)', tech: 'source가 data bucket에 burst를 담아 두고 고르게 펴서 내보냅니다(smoothing). s를 키우면 같은 loss rate에서 r을 줄일 수 있습니다.', ne: 2, paid: 'source에서의 <b>delay</b>와 <b>buffer</b>. 그리고 network가 받아 줘야 하는 burst(s)',
 g: [['lack', '약속하는 rate r', 85, 35], ['spare', 'source의 buffer', 15, 60], ['paid', 'source에서의 delay', 8, 50]], note: 'smoothing 없음 → 큰 data bucket. 길이는 예시입니다.',
 h: '6.2절의 말로 <b>공간과 시간</b>을 써서 <b>bandwidth</b>를 아꼈습니다. 실시간 음성처럼 delay를 못 견디는 traffic은 이 맞바꿈을 조금밖에 못 하고, file transfer는 얼마든지 할 수 있습니다. knee는 더 기다려 봤자 r이 거의 줄지 않는 곳입니다.',
 basis: `r과 s의 tradeoff, smoothing, knee는 ${sd(18)}, ${sd(19)}에 있습니다. delay와 buffer를 값으로 본 것과 traffic별 판단은 <b>이 노트의 풀이</b>입니다.` });
o += ana('진입로의 통행권 통', `<p>진입로에 <b>통행권 통</b>이 있습니다. 6초에 한 장씩 통행권이 떨어져 쌓이고, 통은 <b>20장</b>까지만 담습니다. 차는 통행권 한 장을 집어야 들어갑니다. 한동안 차를 안 보낸 회사는 통에 20장이 모여 있으니 <b>20대를 한꺼번에</b> 들여보낼 수 있습니다. 그 뒤로는 6초에 한 대입니다. 도로 공사가 아는 것은 둘뿐입니다. "길게 보면 1분에 10대, 몰려도 20대." 통이 넘치면 통행권은 버려집니다. 한 달을 쉬었다고 한 달 치를 몰아 보낼 수는 없습니다.</p>
${fig(150, [`<path d="M 110 40 L 110 110 L 190 110 L 190 40" fill="none" stroke="${C.o}" stroke-width="3"/>`, `<rect x="113" y="60" width="74" height="48" fill="${C.o}" opacity="0.45">${an('y', '100;60;60;100', 8, '0;0.4;0.55;1')}${an('height', '8;48;48;8', 8, '0;0.4;0.55;1')}</rect>`, M(150, 130, '통행권 통 (20장까지)', { s: 11.5, c: 'o', w: 1 }), ...[0, 1, 2, 3, 4, 5].map(i => `<rect x="300" y="${66 + (i % 2) * 22}" width="28" height="14" rx="3" fill="${C.b}" opacity="0">${an('x', `300;300;${420 + i * 46};${420 + i * 46}`, 8, '0;0.55;0.75;1')}${an('opacity', '0;0;1;1;0', 8, '0;0.55;0.58;0.92;1')}</rect>`), A(196, 80, 290, 80, 'o', 1), M(520, 50, '모인 만큼 한꺼번에 들어감', { s: 11.5, c: 'b', w: 1 }), M(520, 130, '그 뒤로는 6초에 한 대', { s: 11.5, c: 'k' })], '통이 찬 뒤 차 여러 대가 한꺼번에 들어갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> token bucket(leaky bucket)과 LBAP는 이 노트가 읽은 Kurose 강의 슬라이드 1–6장에 나오지 않습니다("token bucket", "leaky"로 찾아 0건). MIT 6.033 교재 7장에도 없습니다.</p><p>대신 이 노트 안에서 이어 볼 곳이 둘 있습니다. 9.9절의 Parekh-Gallager 정리는 "leaky-bucket으로 규제된 connection"을 전제로 delay bound를 줍니다. 이 절이 그 전제의 정의입니다. 그리고 아래 LTE 링크의 LCP는 token bucket을 <b>단말 안에서</b> 쓰는 실제 예입니다.</p>`);
o += lte([`LTE의 LCP가 token bucket입니다. logical channel마다 장부 Bj가 PBR만큼 차고, 한도는 PBR × bucketSizeDuration입니다. r이 PBR, s가 그 한도에 해당합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`, `leaky bucket으로 규제된 flow에 WFQ가 주는 delay bound. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-9">🧭 9.9절 Parekh-Gallager 정리</a>`, `burst를 펴서 내보내는 regulator를 switch 안에 두는 방식. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-10">🧭 9.10절 Rate-controlled Scheduling</a>`]);

/* ---------------- 13.6 ---------------- */
o += h2('s13-6', '13.6', 'Closed Loop의 갈래 — 세 가지 선택');
o += book(22, '슬라이드 22–26', `<p><b>Taxonomy (슬라이드 22).</b></p>
<table>
  <tr><th>세대</th><th>무엇을 하나</th></tr>
  <tr><td><b>first generation</b></td><td>network의 state를 무시합니다. <b>receiver에만</b> 맞춥니다.</td></tr>
  <tr><td><b>second generation</b></td><td>state에 반응합니다. 선택이 셋 있습니다. ① <b>state measurement</b>: explicit 또는 implicit ② <b>control</b>: flow control window 크기 또는 rate ③ <b>point of control</b>: endpoint 또는 network 안</td></tr>
</table>
<p><b>Explicit 대 implicit (슬라이드 23).</b></p>
<table>
  <tr><th>explicit</th><th>implicit</th></tr>
  <tr><td>network가 source에게 지금의 rate를 <b>알려 줌</b>. control이 더 좋음. overhead가 더 큼</td><td>endpoint가 network를 <b>보고</b> rate를 알아냄. overhead가 적음</td></tr>
</table>
<p>이상적으로는 implicit의 overhead로 explicit의 효과를 얻고 싶습니다.</p>
<p><b>Flow control window (슬라이드 24).</b> error control window를 떠올리세요. outstanding(보냈지만 ack받지 못한) packet의 최대 수입니다. endpoint가 window 안의 packet을 다 보냈으면 기다려야 하고, 그래서 rate가 <b>느려집니다</b>. 이렇게 window는 error control과 flow control을 <b>둘 다</b> 줍니다. 이것을 <b>transmission window</b>라고 부릅니다. 둘이 묶인 것(coupling)이 문제가 될 수 있습니다. receiver의 buffer가 적으면 rate가 느려집니다!</p>
<p><b>Window 대 rate (슬라이드 25).</b> adaptive rate에서는 rate를 직접 조절합니다. connection마다 <b>timer</b>가 필요합니다.</p>
<table>
  <tr><th>window의 좋은 점</th><th>rate의 좋은 점</th></tr>
  <tr><td>촘촘한 timer가 필요 없음. <b>self-limiting</b></td><td>control이 더 좋음(더 촘촘함). flow control과 error control이 묶이지 않음</td></tr>
</table>
<p>rate control은 overhead와 너무 많이 보내는 것을 조심해야 합니다.</p>
<p><b>Hop-by-hop 대 end-to-end (슬라이드 26).</b> hop-by-hop은 link마다 first generation flow control을 합니다(다음 server = sink). 구현하기 쉽습니다. end-to-end는 sender가 길 위의 모든 server에 맞춥니다.</p>
<table>
  <tr><th>hop-by-hop의 좋은 점</th><th>end-to-end의 좋은 점</th></tr>
  <tr><td>더 단순함. <b>overflow를 나눔</b>. control이 더 좋음</td><td>더 쌈</td></tr>
</table>`);
o += why({ t: 'window는 왜 스스로 멈추나', q: '슬라이드 25는 window의 좋은 점으로 "self-limiting"을 꼽습니다. rate로 조절하는 source와 견줘, window로 조절하는 source는 무엇이 다르기에 스스로 멈춘다고 할까?',
 h: `<p>window는 <b>ack가 돌아와야만</b> 다음 것을 보낼 수 있기 때문입니다. window가 10이면 망 안에 떠 있는 packet은 10개를 넘지 못합니다. 길이 막혀 ack가 늦게 오면 sender는 저절로 느려지고, ack가 아예 안 오면 저절로 <b>멈춥니다</b>. sender가 아무 판단을 하지 않아도 그렇습니다. ack가 시계 노릇을 합니다. 그래서 촘촘한 timer도 필요 없습니다.</p>
<p>rate로 조절하는 source는 "초당 100개"라는 숫자를 들고 <b>시계에 맞춰</b> 보냅니다. 길이 막혀도 그 숫자를 고치기 전까지는 초당 100개가 계속 들어갑니다. 고치라는 소식이 늦거나 사라지면 망 안의 packet은 끝없이 늘 수 있습니다. 슬라이드 56이 "rate 방식은 잘 설계하지 않으면 본디 불안정하다"고 적는 까닭입니다. 그럼에도 rate에 좋은 점이 있습니다. window는 ack가 한꺼번에 오면 packet도 한꺼번에 나가 <b>bursty</b>하고, error control과 묶여 있어 loss가 나면 flow까지 흔들립니다. rate는 둘을 떼어 놓고 고르게 보냅니다. 세 선택 어디에도 "이쪽이 늘 낫다"는 없습니다.</p>`,
 fig: fig(250, [T(20, 22, '길이 막혔을 때', { w: 1 }), T(20, 66, 'window = 4', { s: 12, c: 'g', w: 1 }), B(140, 46, 90, 34, 'g', ['sender'], { s: 12 }), ...[0, 1, 2, 3].map(i => `<rect x="${260 + i * 44}" y="52" width="34" height="22" rx="3" fill="${C.g}" opacity="0.85"/>`), `<rect x="446" y="40" width="10" height="46" rx="2" fill="${C.r}">${an('opacity', '0.3;1;0.3', 2)}</rect>`, T(470, 60, 'ack가 안 옴 → 다섯째는 못 나감', { s: 11.5, c: 'g', w: 1 }), T(470, 78, '망 안에는 늘 4개까지', { s: 11, c: 'k' }),
  T(20, 150, 'rate = 초당 N', { s: 12, c: 'r', w: 1 }), B(140, 130, 90, 34, 'r', ['sender'], { s: 12 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${260 + i * 23}" y="136" width="19" height="22" rx="3" fill="${C.r}" opacity="0">${an('opacity', '0;0;0.85;0.85', 8, `0;${0.05 + i * 0.1};${0.1 + i * 0.1};1`)}</rect>`), `<rect x="446" y="124" width="10" height="46" rx="2" fill="${C.r}">${an('opacity', '0.3;1;0.3', 2)}</rect>`, T(470, 144, '시계에 맞춰 계속 들어감', { s: 11.5, c: 'r', w: 1 }), T(470, 162, '숫자를 고칠 때까지 쌓임', { s: 11, c: 'k' }),
  M(380, 206, 'window는 ack가 시계입니다. ack가 멈추면 sender도 멈춥니다', { s: 12, c: 'n', w: 1 }), M(380, 228, '그림은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위는 네 개에서 멈춰 있고, 아래는 막힌 곳 앞에 계속 쌓입니다.', true),
 think: ['슬라이드 24의 "receiver의 buffer가 적으면 rate가 느려진다"는 왜 문제일까요? error control을 위한 window와 flow control을 위한 window가 같은 숫자여야 한다면 무엇을 잃습니까?', 'hop-by-hop이 "overflow를 나눈다"는 것은 무슨 뜻일까요? 8.11절의 backpressure와 견줘 보세요. end-to-end가 "더 싸다"는 것은 누구의 비용일까요?'],
 basis: `두 세대와 세 선택은 ${sd(22)}에, explicit과 implicit은 ${sd(23)}에, transmission window와 coupling은 ${sd(24)}에, window와 rate의 득실은 ${sd(25)}에, hop-by-hop과 end-to-end는 ${sd(26)}에 있습니다. ack가 시계 노릇을 한다는 설명과 bursty하다는 점은 <b>이 노트의 풀이</b>이고, 같은 성질을 Saltzer·Kaashoek 교재 7.5.6.3절(${skp(80)})이 "self-pacing"이라고 부릅니다.` });
o += trade({ t: 'overhead를 내주고 정확한 소식을 얻는다', lack: '<b>network의 state에 대한 정보</b>. source는 bottleneck을 보지 못합니다', spare: 'header의 bit, router의 계산, (explicit이라면) 따로 보내는 packet', tech: 'explicit: network가 source에게 rate나 congestion을 직접 알립니다. implicit: endpoint가 loss와 delay를 보고 짐작합니다.', ne: 2, paid: 'explicit은 <b>overhead</b>와 router의 일, 모든 router의 협조. implicit은 <b>부정확함</b>(loss가 congestion 때문인지 알 수 없음)',
 g: [['lack', 'source가 아는 것', 15, 75], ['spare', 'router가 하는 일', 10, 60], ['paid', 'header와 packet의 overhead', 5, 40]], note: 'implicit → explicit. 길이는 예시입니다.',
 h: '슬라이드의 바람은 "implicit의 overhead로 explicit의 효과"입니다. 13.8절의 DECbit은 bit 하나로, 13.11절의 EERC는 cell 하나로 알립니다. 13.9절의 TCP는 아무것도 받지 않고 짐작합니다.',
 basis: `explicit과 implicit의 득실, 바람은 ${sd(23)}에 있습니다. implicit의 부정확함과 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('전광판과 브레이크등', `<p>앞이 막혔는지 아는 방법이 둘입니다. <b>전광판</b>(explicit)은 도로 공사가 세운 것입니다. "5 km 앞 정체, 시속 40." 정확하지만 공사가 길을 재고 전광판을 세우고 고쳐 써야 합니다. <b>앞차의 브레이크등</b>(implicit)은 공짜입니다. 누가 알려 주지 않아도 보입니다. 하지만 앞차가 왜 밟았는지는 모릅니다. 정체일 수도, 고양이일 수도 있습니다. 그리고 조절하는 법도 둘입니다. <b>앞차와의 거리</b>를 지키는 운전자(window)는 앞차가 서면 저절로 섭니다. <b>속도계</b>만 보는 운전자(rate)는 스스로 밟기 전까지 그 속도로 갑니다.</p>
${fig(150, [B(40, 34, 200, 60, 'b', ['전광판', '정확함. 세우는 데 돈'], { s: 12 }), B(280, 34, 200, 60, 'o', ['앞차 브레이크등', '공짜. 까닭은 모름'], { s: 12 }), B(520, 34, 200, 60, 'g', ['앞차와의 거리', '앞이 서면 나도 섬'], { s: 12 }), `<rect x="100" y="104" width="80" height="12" rx="3" fill="${C.b}">${an('opacity', '1;0.3;1', 2)}</rect>`, `<circle cx="380" cy="110" r="7" fill="${C.r}">${an('opacity', '0.2;1;0.2', 1.5)}</circle>`, `<rect x="560" y="104" width="30" height="12" rx="3" fill="${C.g}"/>`, `<rect x="620" y="104" width="30" height="12" rx="3" fill="${C.g}">${an('x', '620;650;620', 3)}</rect>`, M(380, 140, '알아내는 법(왼쪽 둘)과 조절하는 법(오른쪽)은 따로 고릅니다', { s: 11.5, c: 'k' })], '전광판이 깜박이고, 브레이크등이 켜지고, 오른쪽 차 두 대의 거리가 변합니다.', true)}`);
o += video({ t: '누가 알려 주는가', k: [['3.6', 'Principles of Congestion Control', K36, '방식을 둘로 가릅니다. <b>end-end congestion control</b>은 network의 explicit feedback 없이, 관찰한 <b>loss와 delay로</b> congestion을 짐작합니다. TCP가 택한 길입니다. <b>network-assisted congestion control</b>은 router가 host에게 직접 feedback을 줍니다. congestion의 <b>수준</b>을 알리거나 <b>보낼 rate를 명시</b>할 수 있습니다. 예로 TCP ECN, ATM, DECbit을 듭니다.']],
 m: [[...L13, '7.6.3절', 91, 'feedback을 주는 세 방법을 차례로 따집니다. ① <b>source quench</b>(control message를 보냄): 가장 바쁠 때 forwarder를 더 바쁘게 하고, 붐빌수록 그 message가 잃기 쉽습니다. ② packet에 <b>flag</b>를 세움: 따로 packet이 들지 않지만 되먹임 길이 더 깁니다. ③ <b>그냥 버림</b>: 내용을 해석할 필요가 없고 어느 계층에서나 할 수 있습니다. Internet 설계자들은 셋째로 모였다고 적습니다. "만능은 아니지만 단순하고 믿을 만하다."']],
 h: `<p><b>같은 갈림, 다른 이름.</b> Keshav의 explicit과 implicit이 Kurose에서는 network-assisted와 end-end입니다. Kurose는 Keshav의 뒤쪽 절들에 나올 이름(DECbit, ATM)을 network-assisted의 예로 한 줄에 적습니다.</p>
<p>MIT 교재가 더하는 것은 <b>왜 Internet이 implicit으로 갔는가</b>입니다. Keshav는 explicit을 "control이 더 좋고 overhead가 더 크다"고만 적는데, MIT 교재는 그 overhead가 <b>가장 나쁜 때에</b> 든다는 점을 짚습니다. 붐빌 때 알리는 packet을 더 보내야 하고, 붐빌수록 그 packet이 사라집니다. 12.7절에서 nack에 대해 Keshav가 한 말과 같은 꼴입니다. 반대로 "버림"은 implicit의 약점도 그대로 가집니다. end-to-end 계층은 <b>모든 loss를 congestion 탓으로</b> 여겨야 합니다(13.9절의 무선 문제).</p>
<p>window와 rate, hop-by-hop과 end-to-end의 견줌은 두 강의 자료에 이 꼴로는 나오지 않습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.6의 "Approaches towards congestion control" 두 장을, MIT는 교재 7.6.3절(${skp(91)}–92)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 uplink는 explicit 쪽입니다. 단말이 buffer 양을 보고하고(BSR), eNB가 얼마를 보낼지 grant로 정해 줍니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절 BSR · SR · PHR</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 6.4절 스케줄링</a>`, `window가 error control과 flow control을 함께 맡는 예. RLC AM의 window입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-5">📡 무선 5.5절 Window Operation</a>`, `hop-by-hop으로 막힘을 앞으로 미는 방식. <a class="xlink to-neteng" href="ch08-switching.html#s8-11">🧭 8.11절 Buffering ②</a>`]);
export const PA = o;
