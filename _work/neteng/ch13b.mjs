import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K36 = ['Fm92xvIp6JY'], K37 = ['cIHiSR4j3g4'], TCPV = ['UYJP-6mhF6E', 'E4I6t0mI_is'], RDT = ['nyUHUtmxWg0', 'vxgH6r-II2Q'];
const L13 = [13, 'Congestion Control', 'HxOA8HrVzPg'], L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];

/* ---------------- 13.7 ---------------- */
o += h2('s13-7', '13.7', 'First Generation — On-off, Stop-and-wait, Static Window');
o += book(27, '슬라이드 27–31', `<p><b>On-off (슬라이드 27).</b> receiver가 <b>ON</b>과 <b>OFF</b> signal을 줍니다. ON이면 최고 속도로 보내고, OFF면 멈춥니다. RTT가 작을 때 괜찮습니다. OFF를 잃으면 어떻게 될까요? bursty합니다. serial line이나 LAN에서 씁니다.</p>
<p><b>Stop and wait (슬라이드 28).</b> packet 하나를 보냅니다. 다음 packet을 보내기 전에 ack를 기다립니다.</p>
<p><b>Static window (슬라이드 29).</b> stop and wait는 RTT마다 packet을 <b>많아야 하나</b> 보낼 수 있습니다. 여기서는 RTT마다 여러 packet을 허락합니다(= transmission window).</p>
<p><b>Window 크기는 얼마여야 하나 (슬라이드 30).</b></p>
<table>
  <tr><th>기호</th><th>뜻</th></tr>
  <tr><td>b</td><td>길 위의 bottleneck service rate (packet/초)</td></tr>
  <tr><td>R</td><td>round trip time (초)</td></tr>
  <tr><td>w</td><td>flow control window (packet)</td></tr>
</table>
<p>보내는 rate는 R초에 w개, 곧 <b>w/R</b>입니다. bottleneck을 다 쓰려면 w/R &gt; b, 곧 <b>w &gt; bR</b>이어야 합니다. 이것이 <b>bandwidth delay product</b>, 또는 <b>optimal window size</b>입니다.</p>
<p><b>Static window의 한계 (슬라이드 31).</b> b와 R이 고정이면 잘 통합니다. 하지만 bottleneck rate는 <b>시간에 따라 바뀝니다!</b> w를 고정해 두면 문제가 생깁니다. 너무 작거나, 너무 큽니다. 그러니 window를 <b>adapt</b>해야 합니다. 늘 그때의 optimal 값에 닿으려 해야 합니다.</p>`);
o += why({ t: '왜 하필 b × R인가', q: 'window가 클수록 한꺼번에 많이 보낼 수 있으니 더 빠를 것 같습니다. 그런데 슬라이드는 bR이 "optimal"이라고 합니다. 그보다 크면 무엇이 나빠지고, 작으면 무엇을 잃을까?',
 h: `<p>window는 <b>망 안에 떠 있을 수 있는 packet의 수</b>입니다. 길을 관(pipe)으로 생각하면, packet 하나가 들어가서 그 ack가 돌아오기까지 R초가 걸리고, bottleneck은 그동안 bR개를 처리합니다. 그러니 관에는 <b>bR개가 딱 들어갑니다</b>. window가 그보다 작으면 관에 빈 곳이 생깁니다. bottleneck이 처리할 수 있는데 올 packet이 없는 순간이 생기고, 그만큼 throughput을 잃습니다. stop-and-wait는 w = 1인 극단입니다. bR이 1,000인 길에서는 관의 1,000분의 1만 씁니다.</p>
<p>window가 bR보다 크면 throughput은 <b>더 늘지 않습니다</b>. bottleneck은 어차피 초당 b개만 내보내니까요. 넘는 packet은 갈 곳이 없어 bottleneck 앞의 queue에 서 있습니다. queue가 길어지면 delay가 늘고, buffer를 넘으면 loss가 납니다. 그래서 bR이 "가장 큰 것이 좋다"가 아니라 <b>"딱 맞는 것"</b>입니다. 문제는 b가 내 것이 아니라는 데 있습니다. 같은 bottleneck을 쓰는 사람이 둘이 되면 내 b는 절반이 되고, 어제 맞던 window가 오늘은 두 배로 큽니다. 슬라이드 31의 "adapt해야 한다"가 여기에서 나오고, 이 장의 나머지 절이 모두 그 방법입니다.</p>`,
 fig: fig(270, [T(20, 22, '관에는 b × R개가 들어간다 (예: bR = 8)', { w: 1 }), ...[['w = 2 : 관이 빔', 'o', 2, 60], ['w = 8 : 딱 참', 'g', 8, 120], ['w = 12 : 4개가 넘침', 'r', 12, 180]].flatMap(([t, c, w, y]) => [T(20, y + 20, t, { s: 12, c, w: 1 }), `<rect x="250" y="${y}" width="330" height="32" rx="16" fill="none" stroke="${C.k}" stroke-width="2"/>`, ...Array.from({ length: Math.min(w, 8) }, (_, i) => `<rect x="${262 + i * 39 + (w === 2 ? i * 120 : 0)}" y="${y + 7}" width="30" height="18" rx="3" fill="${C[c === 'r' ? 'g' : c]}">${w === 2 ? an('x', `${262 + i * 150};${412 + i * 150 > 540 ? 540 : 412 + i * 150};${262 + i * 150}`, 5) : an('opacity', '0.6;1;0.6', 2 + i * 0.1)}</rect>`), ...(w > 8 ? Array.from({ length: w - 8 }, (_, i) => `<rect x="${224 - i * 22}" y="${y + 5}" width="18" height="22" rx="3" fill="${C.r}">${an('opacity', '0.4;1;0.4', 1.6)}</rect>`) : []), B(596, y - 2, 110, 36, 'k', [w < 8 ? 'throughput 2/8' : 'throughput 8/8'], { s: 11.5 })]),
  T(150, 232, 'queue (delay, loss)', { s: 11, c: 'r', w: 1 }), M(410, 250, '관 = sender에서 bottleneck을 지나 ack가 돌아오기까지. 숫자와 그림은 이 노트의 예입니다', { s: 11, c: 'k' })], '위는 관이 비어 있고, 가운데는 꽉 차고, 아래는 넘친 것이 관 앞에 줄을 섭니다.', true),
 think: ['b = 초당 1,000 packet, R = 0.1초인 길의 optimal window는 얼마입니까? R이 0.6초인 위성 길이라면요? stop-and-wait는 각각 관의 몇 분의 일을 씁니까?', 'on-off에서 OFF signal을 잃으면 무슨 일이 생길까요? RTT가 클 때 on-off가 나쁜 까닭과 이어 보세요.'],
 basis: `on-off는 ${sd(27)}에, stop and wait는 ${sd(28)}에, static window는 ${sd(29)}에, w &gt; bR과 두 이름은 ${sd(30)}에, 한계와 adapt는 ${sd(31)}에 있습니다. 관의 비유, window가 bR보다 클 때 queue에 선다는 설명, 숫자는 <b>이 노트의 풀이</b>입니다. 같은 논증이 Saltzer·Kaashoek 교재 7.5.6.3절(${skp(79)}–80)에 있습니다.` });
o += trade({ t: 'window를 키워 놀던 관을 채운다', lack: '<b>throughput</b>. stop-and-wait는 RTT마다 하나뿐이라 길고 빠른 길에서 관이 거의 빕니다', spare: 'sender와 receiver의 buffer(window만큼), 망 안에 띄워 둘 여유', tech: 'ack를 기다리지 않고 window만큼 겹쳐 보냅니다. window를 bR에 맞춥니다.', ne: 5, paid: 'window만큼의 <b>buffer</b>, 잃었을 때 복잡해지는 복구(12.9–12.10절), 그리고 bR을 <b>알아내야 하는</b> 숙제. 틀리면 queue와 loss',
 g: [['lack', '놀고 있는 관', 85, 8], ['spare', '양 끝의 buffer', 10, 60], ['paid', 'window가 틀렸을 때의 queue', 5, 40]], note: 'stop-and-wait → window = bR. 길이는 예시입니다.',
 h: '6.5절의 pipelining입니다. 앞의 것이 끝나기를 기다리지 않고 다음 것을 띄웁니다. 얼마나 띄울지가 b와 R에 달려 있고, 그 둘이 바뀐다는 것이 이 장의 나머지를 만듭니다.',
 basis: `stop and wait의 한계와 window는 ${sd(29)}에, optimal window는 ${sd(30)}에 있습니다. 6.5절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('안전거리와 길 위의 차 수', `<p>진입로에서 줄어드는 곳을 지나 "잘 도착했다"는 연락이 돌아오기까지 10분이 걸리고, 줄어드는 곳이 1분에 30대를 통과시킨다면, 이 길 위에는 내 차가 <b>300대</b>까지 달리고 있을 수 있습니다. 한 대 보내고 연락을 기다렸다가 다음 차를 보내면(stop-and-wait) 300대가 달릴 길에 한 대만 있습니다. 300대를 띄우면 길이 꽉 찹니다. 400대를 띄우면? 줄어드는 곳은 여전히 1분에 30대만 통과시킵니다. 남는 100대는 그 앞에 <b>서 있습니다</b>. 더 빨리 가는 차는 한 대도 없고, 모두가 더 오래 걸립니다.</p>
${fig(150, [`<rect x="60" y="52" width="520" height="30" rx="15" fill="none" stroke="${C.k}" stroke-width="2"/>`, ...Array.from({ length: 12 }, (_, i) => `<rect x="${76 + i * 42}" y="60" width="28" height="14" rx="3" fill="${C.g}">${an('x', `${76 + i * 42};${118 + i * 42}`, 2)}</rect>`), B(600, 46, 120, 42, 'g', ['길 위 300대', '꽉 참'], { s: 11.5 }), M(320, 40, '줄어드는 곳이 1분에 30대 × 왕복 10분', { s: 11.5, c: 'k' }), M(380, 112, '한 대씩 보내면 길이 비고, 400대를 띄우면 100대가 서 있습니다', { s: 12, c: 'n', w: 1 }), M(380, 134, '숫자는 이 노트의 예입니다', { s: 11, c: 'k' })], '차들이 관을 꽉 채운 채 흘러갑니다.', true)}`);
o += video({ t: 'receiver에 맞추기, 그리고 window의 크기', k: [['3.5', 'Connection-oriented Transport: TCP', TCPV, '<b>first generation</b>(receiver에만 맞춤)의 TCP판입니다. 물음: network 계층이 넘겨주는 속도가 application이 socket buffer에서 꺼내 가는 속도보다 빠르면? 답: receiver가 남은 buffer 자리를 TCP header의 <b>rwnd</b>에 실어 "광고"하고, sender는 ack받지 못한 data를 rwnd 안으로 묶습니다. receive buffer는 넘치지 않습니다.'], ['3.4', 'Principles of Reliable Data Transfer', RDT, 'stop-and-wait의 값을 숫자로 냅니다. 1 Gbps link, 전파 지연 15 ms, 8000 bit packet이면 sender가 쓰는 비율이 <b>0.00027</b>입니다. 그래서 pipelining입니다(12.9절의 🎬에서도 봤습니다).']],
 m: [[...L12, '7.5.6.2–7.5.6.3절', 77, 'Keshav 슬라이드 30과 <b>같은 식</b>에 닿습니다. "window size ≥ round-trip time × bottleneck data rate". 그리고 예를 듭니다. Boston과 San Francisco 사이(RTT 약 70 ms), 받는 쪽이 초당 500 kilobyte라면 최소 window는 <b>35 kilobyte</b>입니다. 같은 건물 안(RTT 1 ms)이라면 500 byte이고, 그 거리에서는 lock-step protocol도 똑같이 잘 통합니다. window가 이보다 커도 이득은 없고, 관을 비워야 할 때 더 오래 걸리고 congestion을 보탭니다.']],
 h: `<p><b>세 자료가 한 식으로 모입니다.</b> 그런데 MIT 교재가 한 걸음 더 갑니다. window가 식을 만족하면 sender는 bottleneck의 rate를 <b>모르는데도 정확히 그 rate로</b> 보내게 됩니다. window가 차면 가장 오래된 것의 ack가 돌아와야 다음 것을 보낼 수 있고, ack는 network가 나르는 것보다 빨리 올 수 없기 때문입니다. 교재는 이것을 <b>self-pacing</b>이라고 부릅니다(13.6절의 self-limiting과 같은 성질).</p>
<p>그리고 함정 하나를 적습니다. window를 정하려면 결국 RTT를 어림해야 하는데, timer를 위한 어림은 <b>크게</b> 틀리는 쪽이 낫고(헛된 재전송을 피하려고), window를 위한 어림은 <b>작게</b> 틀리는 쪽이 낫습니다. 크게 어림하면 window가 커지고, queue가 길어져 RTT가 늘고, 그래서 window를 더 키우는 positive feedback에 빠집니다. 12.8절의 timer와 이 절의 window가 같은 RTT를 쓰되 <b>반대 방향으로 조심해야</b> 한다는 말입니다.</p>
<p>Kurose의 rwnd는 Keshav가 13.6절에서 "묶임(coupling)"이라고 부른 것의 실물입니다. receiver의 buffer가 작으면, network가 한가해도 sender는 느려집니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.5의 "TCP flow control" 다섯 장과 3.4의 "Performance of rdt3.0"을, MIT는 교재 7.5.6.2–7.5.6.3절(${skp(77)}–81)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 HARQ는 process 하나하나가 stop-and-wait입니다. 한 process가 답을 기다리는 동안 다른 process들이 보내서 관을 채웁니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a>`, `RLC AM의 window는 크기가 고정된 static window입니다(SN space의 절반). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-5">📡 무선 5.5절 Window Operation</a>`, `겹쳐 띄우기의 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절 Pipelining</a>`]);

/* ---------------- 13.8 ---------------- */
o += h2('s13-8', '13.8', 'DECbit — bit 하나로 알리기');
o += book(32, '슬라이드 32–38', `<p><b>DECbit flow control (슬라이드 32).</b> 직관은 이렇습니다.</p>
<ul>
  <li>packet마다 header에 <b>bit 하나</b>가 있습니다.</li>
  <li>가운데 router는 <b>queue가 쌓였으면</b> 그 bit를 세웁니다. source의 window가 너무 크다는 뜻입니다.</li>
  <li>sink는 그 bit를 <b>ack에 베껴</b> 줍니다.</li>
  <li>bit가 세워져 있으면 source는 window 크기를 줄입니다.</li>
  <li>steady state에서는 optimal 크기 둘레에서 <b>oscillate</b>합니다.</li>
</ul>
<p><b>두 물음 (슬라이드 33).</b> bit는 언제 세워지나? source는 그것을 어떻게 풀이하나?</p>
<p><b>Router가 하는 일 (슬라이드 34–35).</b> source마다 <b>demand</b>와 <b>mean queue length</b>를 잽니다. <b>queue regeneration cycle</b>에 걸쳐 계산합니다. sensitivity와 stability 사이의 균형입니다.</p>
<table>
  <tr><th>mean queue length</th><th>router의 행동</th></tr>
  <tr><td>1.0보다 큼</td><td>demand가 <b>fair share를 넘는</b> source에게 bit를 세움</td></tr>
  <tr><td>2.0을 넘음</td><td><b>모두에게</b> bit를 세움. panic!</td></tr>
</table>
<p><b>Source가 하는 일 (슬라이드 36).</b> bit를 세어 둡니다. control을 너무 빨리 해서는 안 됩니다! 지난 변경이 <b>효과를 낼 때까지 기다립니다</b>. 지난 window와 지금 window 크기에 걸쳐 bit를 잽니다. <b>50%가 넘게</b> 세워져 있으면 window를 줄이고, 아니면 늘립니다. <b>additive increase, multiplicative decrease</b>입니다.</p>
<p><b>평가 (슬라이드 37).</b> FIFO와 함께 통합니다. 하지만 connection마다의 state(demand)가 필요합니다. software로 됩니다. 그러나 <b>협조를 가정합니다!</b> window를 늘리는 policy가 보수적입니다.</p>
${note('슬라이드 38은 제목 "Sample trace"만 있고 그림은 받은 PDF의 글자에도, 원본 서버에도 남아 있지 않아 보지 못했습니다.')}`);
o += why({ t: '늘릴 때는 더하고 줄일 때는 곱하는 까닭', q: 'window를 고치는 가장 자연스러운 방법은 "늘릴 때 1 더하고 줄일 때 1 빼기"입니다. DECbit은 왜 늘릴 때는 조금씩 <b>더하고</b>, 줄일 때는 일정 비율로 <b>곱해서</b> 깎을까?',
 h: `<p>두 방향의 <b>잘못된 값이 다르기</b> 때문입니다. window가 너무 작으면 잃는 것은 throughput 조금입니다. 너무 크면 queue가 쌓이고, 넘치고, 재전송이 load를 더합니다(13.1절). 그러니 올라갈 때는 넘지 않도록 조심스럽게, 내려갈 때는 빨리 빠져나오도록 크게 움직입니다. 그리고 "곱해서 줄이기"는 <b>많이 쓰던 쪽이 더 많이</b> 내놓게 합니다. window가 40인 source와 10인 source가 둘 다 절반으로 줄이면 20과 5가 됩니다. 차이가 30에서 15로 줄었습니다. 그 뒤로 둘 다 1씩 더합니다. 차이는 그대로입니다. 줄일 때마다 차이가 반씩 좁혀지니, 되풀이하면 둘은 같은 몫으로 다가갑니다. 더하고 빼기만 하면 차이는 영영 그대로입니다.</p>
<p>슬라이드 36의 "너무 빨리 해서는 안 된다"도 같은 무게의 말입니다. window를 고쳐도 그 효과가 router의 queue에 나타나고, bit에 실려 돌아오기까지 한 RTT가 넘게 걸립니다. 그 전에 또 고치면, 아직 옛 window 때의 bit를 보고 움직이는 것입니다. 줄였는데 또 줄이고, 늘렸는데 또 늘립니다. 그래서 지난 window와 지금 window에 걸쳐 재고, 그 뒤에 한 번 움직입니다. 값은 <b>느린 반응</b>입니다.</p>`,
 fig: fig(280, [T(20, 22, 'bit 하나가 도는 길', { w: 1 }), B(30, 60, 110, 46, 'b', ['source', 'window w'], { s: 11.5 }), B(310, 60, 140, 46, 'o', ['router', 'mean queue &gt; 1'], { s: 11.5 }), B(620, 60, 110, 46, 'g', ['sink'], { s: 12 }), A(140, 74, 308, 74, 'b'), A(450, 74, 618, 74, 'b'), ln(675, 106, 675, 126, C.g, 2), ln(675, 126, 85, 126, C.g, 2, ' stroke-dasharray="6 5"'), A(85, 126, 85, 108, 'g'),
  `<rect x="150" y="36" width="26" height="14" rx="3" fill="${C.b}">${an('x', '150;300;460;600;600', 8, '0;0.2;0.3;0.5;1')}${an('fill', `${C.b};${C.b};${C.r};${C.r};${C.r}`, 8, '0;0.24;0.26;0.5;1')}${an('opacity', '1;1;1;1;0;0', 8, '0;0.2;0.3;0.5;0.52;1')}</rect>`, `<rect x="640" y="120" width="26" height="12" rx="3" fill="${C.r}" opacity="0">${an('x', '640;640;100;100', 8, '0;0.55;0.9;1')}${an('opacity', '0;0;1;1;0', 8, '0;0.53;0.55;0.9;1')}</rect>`,
  M(224, 66, 'bit = 0', { s: 11, c: 'b' }), M(534, 66, 'bit = 1', { s: 11, c: 'r', w: 1 }), M(380, 144, 'ack에 베낌', { s: 11, c: 'g', w: 1 }),
  T(30, 170, 'source: 지난 window + 지금 window에 걸쳐 센다', { s: 12, c: 'n', w: 1 }), ...Array.from({ length: 14 }, (_, i) => `<rect x="${30 + i * 26}" y="180" width="20" height="20" rx="3" fill="${[1, 2, 4, 5, 7, 8, 10, 11, 12].includes(i) ? C.r : C.z}"/>`), T(410, 190, '14개 가운데 9개 = 64% &gt; 50%', { s: 12, c: 'r', w: 1 }), T(410, 210, '→ window × 0.875', { s: 12, c: 'r', w: 1 }), T(30, 222, '50% 이하이면 window + 1', { s: 12, c: 'g', w: 1 }),
  M(380, 250, '50%라는 문턱과 AIMD는 슬라이드 36의 것입니다. 0.875와 + 1, 칸의 수는 이 노트의 예입니다', { s: 11, c: 'k' })], 'packet이 router를 지나며 빨갛게 바뀌고, 그 bit가 ack에 실려 돌아옵니다.', true),
 think: ['router는 왜 "지금 이 순간의 queue 길이"가 아니라 mean queue length를 볼까요? 슬라이드 34의 "sensitivity와 stability 사이의 균형"과 이어 보세요.', '"협조를 가정한다"(슬라이드 37)는 무슨 뜻일까요? bit를 무시하는 source가 하나 있으면 router가 FIFO일 때 누가 손해를 봅니까? 9.6절의 round robin이라면요?'],
 basis: `직관의 다섯 줄은 ${sd(32)}에, router의 측정은 ${sd(34)}에, 두 문턱(1.0, 2.0)은 ${sd(35)}에, source의 규칙과 AIMD는 ${sd(36)}에, 평가는 ${sd(37)}에 있습니다. AIMD가 차이를 좁힌다는 설명(40과 10의 예)과 "느린 반응"은 <b>이 노트의 풀이</b>이고, AIMD가 같은 몫으로 모인다는 그림은 Kurose 강의 슬라이드 3.7의 "Is TCP fair?"에 있습니다.` });
o += ana('"정체" 딱지', `<p>차마다 앞 유리에 <b>빈 딱지 칸</b>이 하나 있습니다. 줄어드는 곳의 직원은 줄이 길어지면 지나가는 차에 <b>"정체"</b> 도장을 찍습니다. 도착지의 직원은 도장이 찍혔는지를 "잘 도착" 연락에 적어 돌려보냅니다. 화물 회사는 연락을 모아 봅니다. <b>절반 넘게</b> 도장이 찍혀 있으면 보내는 차를 줄이고, 아니면 한 대 더 보냅니다. 줄일 때는 크게, 늘릴 때는 한 대씩. 직원은 전화를 걸지도, 차를 세우지도 않습니다. 지나가는 차에 도장 하나만 찍습니다.</p>
${fig(150, [B(40, 40, 120, 50, 'b', ['화물 회사'], { s: 12 }), B(320, 40, 120, 50, 'o', ['줄어드는 곳', '도장 직원'], { s: 11.5 }), B(600, 40, 120, 50, 'g', ['도착지'], { s: 12 }), `<rect x="170" y="56" width="30" height="16" rx="3" fill="${C.b}">${an('x', '170;290;460;570', 4)}${an('fill', `${C.b};${C.b};${C.r};${C.r}`, 4)}</rect>`, A(600, 100, 162, 100, 'g', 1), M(380, 118, '"도장 찍힌 차가 절반 넘음"', { s: 11.5, c: 'g', w: 1 }), M(380, 140, '직원은 지나가는 차에 도장만 찍습니다. 따로 연락하지 않습니다', { s: 11.5, c: 'k' })], '차가 줄어드는 곳을 지나며 빨갛게 바뀝니다.', true)}`);
o += video({ t: 'DECbit의 후손, ECN', k: [['3.7', 'TCP Congestion Control', K37, '<b>Explicit congestion notification (ECN)</b>을 한 장에 그립니다. IP header의 <b>bit 둘</b>(ToS field)을 router가 congestion을 알리려고 표시합니다. 표시하는 policy는 network operator가 정합니다. 표시는 destination까지 실려 가고, destination이 <b>ACK segment의 ECE bit</b>를 세워 sender에게 알립니다. IP와 TCP 둘 다가 끼는 일입니다.'], ['3.6', 'Principles of Congestion Control', K36, 'network-assisted congestion control의 예로 "TCP ECN, ATM, DECbit protocols"를 나란히 적습니다.']],
 m: [[...L13, '7.6.3절', 91, '둘째 feedback 방법이 이것입니다. congestion을 겪는 forwarder가 지나가는 packet에 <b>flag</b>를 세우고, destination의 transport protocol이 그것을 보고 되돌아가는 packet에 "slow down!"을 싣습니다. 좋은 점: 따로 packet이 들지 않고 어차피 보낼 packet에 얹습니다. 나쁜 점: 되먹임 길이 source quench보다도 <b>위태롭습니다</b>. 먼저 destination까지 가야 하고, 되돌아갈 packet이 곧바로 나가지 않을 수도 있습니다.']],
 h: `<p><b>같은 고리, 세 번.</b> router가 표시 → 받는 쪽이 ack에 베낌 → 보내는 쪽이 줄임. Keshav의 DECbit(슬라이드 32), Kurose의 ECN, MIT 교재의 "flag"가 같은 길을 그립니다. Keshav의 슬라이드(1997년)에는 ECN이 없고, Kurose의 강의(2020년)는 DECbit을 이름만 적고 ECN을 그립니다. 생각은 살아남고 이름이 바뀌었습니다.</p>
<p>Keshav에만 있는 것은 <b>안쪽 규칙</b>입니다. mean queue length 1.0과 2.0, fair share를 넘는 source만 고르기, 50% 문턱, 지난 window까지 기다리기. Kurose는 "표시하는 policy는 operator가 정한다"고만 합니다. MIT 교재는 이 방법의 <b>약점</b>을 Keshav보다 세게 적습니다. Keshav의 "control을 너무 빨리 하지 말라"가 그 약점(긴 되먹임 길)에 대한 DECbit 쪽의 답입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.7의 "Explicit congestion notification (ECN)"과 3.6의 "Approaches towards congestion control"을, MIT는 교재 7.6.3절(${skp(92)})을 읽고 적었습니다. "생각은 살아남고 이름이 바뀌었다"는 이 노트의 풀이입니다. 영상은 보지 못했습니다.` });
o += lte([`queue가 꽉 차기 전에 미리 신호를 주는 생각은 9장의 early drop과 같습니다. DECbit은 버리는 대신 표시합니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-12">🧭 9.12절 Packet Drop ②</a>`, `fair share를 넘는 source를 고른다는 것의 바탕. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-2">🧭 9.2절 Fairness</a>`, `LTE의 scheduler도 되먹임에 기댑니다. eNB가 단말의 최신 사정을 알아야 알맞게 나눠 줄 수 있습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`]);

/* ---------------- 13.9 ---------------- */
o += h2('s13-9', '13.9', 'TCP — 아무도 알려 주지 않을 때');
o += book(39, '슬라이드 39–44', `<p><b>TCP flow control (슬라이드 39).</b> <b>implicit</b>, <b>dynamic window</b>, <b>end-to-end</b>입니다. DECbit과 아주 비슷하지만 다릅니다.</p>
<ul>
  <li>router의 <b>도움이 없습니다</b>.</li>
  <li><b>loss가 없으면</b> 늘립니다(loss는 보통 timeout으로 알아챔).</li>
  <li>timeout이 나면 window를 줄입니다.</li>
  <li>additive increase, multiplicative decrease.</li>
</ul>
<p><b>TCP의 세부 (슬라이드 40).</b> window는 <b>1에서 시작</b>합니다. 한동안 exponential하게, 그다음에는 linear하게 늘어납니다.</p>
<table>
  <tr><th>단계</th><th>이름</th><th>RTT마다</th><th>ack마다</th></tr>
  <tr><td>exponential</td><td><b>slow start</b></td><td>두 배</td><td>ack 하나에 window + 1</td></tr>
  <tr><td>linear</td><td><b>congestion avoidance</b></td><td>1 늘어남</td><td>ack 수 = window 크기일 때 window + 1</td></tr>
</table>
<p><b>더 세부 (슬라이드 41).</b> loss가 나면 그때의 window 크기를 <b>slow start threshold (ssthresh)</b>라는 변수에 넣어 둡니다. window가 threshold에 닿으면 exponential에서 linear로 바꿉니다. loss는 timeout이나 fast retransmit(되풀이된 cumulative ack)으로 알아챕니다. TCP에 두 판이 있습니다.</p>
<table>
  <tr><th>판</th><th>timeout</th><th>fast retransmit</th></tr>
  <tr><td><b>Tahoe</b></td><td>window를 1로</td><td>window를 1로</td></tr>
  <tr><td><b>Reno</b></td><td>window를 1로</td><td>window를 <b>앞 크기의 절반</b>으로(그리고 뒤따르는 ack마다 window를 늘림)</td></tr>
</table>
<p><b>TCP 대 DECbit (슬라이드 42).</b> 둘 다 dynamic window와 AIMD를 씁니다. TCP는 congestion을 <b>implicit</b>하게 잽니다. <b>black box를 찔러 봅니다</b>. <b>cliff에서</b> 움직입니다. source가 정보를 걸러 내지 않습니다.</p>
<p><b>평가 (슬라이드 43).</b> 넓은 범위의 bandwidth에서 잘 통합니다. 운영 경험이 많습니다. 약점:</p>
<ul>
  <li>loss ⇒ overload? (<b>무선</b>)</li>
  <li>overload ⇒ <b>self-blame</b>. FCFS에서 문제</li>
  <li>overload를 <b>loss가 나야만</b> 알아챔. steady state에서 source가 loss를 일으킴</li>
  <li>connection마다 적어도 <b>bR/3</b>의 buffer가 필요</li>
</ul>
${note('슬라이드 44는 제목 "Sample trace"만 있고 그림은 보지 못했습니다(원본 서버에 없음). 슬라이드 41은 "loss가 났을 때의 window 크기를 ssthresh에 넣는다"고 적습니다. 아래 🎬에서 보듯 Kurose 강의 슬라이드와 MIT 교재는 그 <b>절반</b>이라고 적습니다. 이 노트는 슬라이드의 글을 그대로 옮기고 차이를 표시해 둡니다.')}`);
o += why({ t: '일부러 넘칠 때까지 올리는 까닭', q: 'TCP는 loss가 날 때까지 window를 계속 늘립니다. 그러면 steady state에서 스스로 loss를 일으키게 됩니다(슬라이드 43). 왜 이런 방식을 택했을까?',
 h: `<p>network가 <b>아무것도 말해 주지 않을 때</b> 쓸 수 있는 신호가 그것뿐이기 때문입니다. router는 packet을 나를 뿐 bit를 세워 주지 않습니다(그때의 Internet). source가 바깥에서 볼 수 있는 것은 "보낸 것이 닿았나"뿐입니다. 닿았다면 아직 자리가 있다는 뜻이고, 닿지 않았다면 어딘가가 넘쳤다는 뜻으로 읽습니다. bottleneck의 용량이 얼마인지 알려면 <b>넘는 곳까지 가 보는</b> 수밖에 없습니다. 슬라이드 42의 "black box를 찔러 본다", "cliff에서 움직인다"가 이것입니다. 절벽이 어디인지 모르니 떨어질 때까지 걷고, 떨어지면 물러났다가 다시 걷습니다.</p>
<p>이렇게 얻은 것은 <b>배치의 쉬움</b>입니다. router를 하나도 고치지 않고 양 끝의 software만으로 됩니다. 치른 값이 슬라이드 43의 네 줄입니다. 첫째가 가장 아픕니다. loss를 congestion의 신호로 읽기로 했으니, <b>다른 까닭의 loss</b>도 congestion으로 읽습니다. 무선 link에서 전파가 나빠 잃은 packet을 보고도 TCP는 window를 줄입니다. 망은 한가한데 스스로 느려집니다. slow start가 "slow"인 것은 이름뿐입니다. RTT마다 두 배이니 빠릅니다. 처음부터 큰 window로 쏟아 넣던 것에 견줘 느리다는 뜻입니다. 용량을 전혀 모르는 처음에는 빨리 찾고(exponential), 한 번 넘쳐 본 뒤에는 그 근처를 조심스럽게 더듬습니다(linear).</p>`,
 fig: fig(290, [T(20, 22, 'window의 톱니 (Reno)', { w: 1 }), ln(70, 230, 730, 230, C.k, 1.5), ln(70, 230, 70, 40, C.k, 1.5), T(78, 48, 'window', { s: 11, c: 'k' }), T(700, 246, '시간', { s: 11, c: 'k' }), ln(70, 80, 730, 80, C.r, 1.5, ' stroke-dasharray="6 5"'), T(600, 72, '넘치는 곳 (cliff)', { s: 11.5, c: 'r', w: 1 }),
  `<polyline points="70,226 90,222 110,214 130,198 150,166 165,134 165,134 180,128 215,116 250,104 285,92 320,80 320,155 360,140 400,125 440,110 480,95 520,80 520,226 540,222 560,214 580,198 600,166 608,155 640,143 680,128 720,113" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="1400" stroke-dashoffset="1400">${an('stroke-dashoffset', '1400;0;0', 10, '0;0.85;1')}</polyline>`,
  T(176, 200, 'slow start', { s: 11.5, c: 'g', w: 1 }), T(176, 216, '(RTT마다 두 배)', { s: 10.5, c: 'k' }), T(200, 160, 'congestion avoidance', { s: 11.5, c: 'b', w: 1 }), T(200, 176, '(RTT마다 + 1)', { s: 10.5, c: 'k' }),
  `<circle cx="320" cy="80" r="6" fill="${C.r}"/>`, T(330, 100, 'fast retransmit', { s: 11, c: 'r', w: 1 }), T(330, 116, '→ 절반', { s: 11, c: 'r', w: 1 }), `<circle cx="520" cy="80" r="6" fill="${C.r}"/>`, T(530, 110, 'timeout → 1', { s: 11, c: 'r', w: 1 }), T(530, 126, '다시 slow start', { s: 11, c: 'k' }), ln(540, 155, 660, 155, C.o, 1.5, ' stroke-dasharray="4 4"'), T(664, 172, 'threshold', { s: 11, c: 'o', w: 1 }),
  M(400, 268, '넘는 곳까지 올라가 봐야 그곳이 어디인지 압니다. 모양은 이 노트가 슬라이드 40, 41의 규칙으로 그린 예입니다', { s: 11, c: 'k' })], '파란 선이 올라갔다가 꺾이기를 되풀이합니다. 빨간 점이 loss입니다.', true),
 think: ['"overload ⇒ self-blame"은 무슨 뜻일까요? router가 FCFS이고 내 옆의 source가 욕심껏 보내서 내 packet이 버려졌다면, 줄이는 것은 누구입니까? 9.2절의 "protection"과 이어 보세요.', 'Tahoe는 fast retransmit에서도 window를 1로 떨어뜨리고 Reno는 절반으로만 줄입니다. duplicate ack가 오고 있다는 사실은 길의 상태에 대해 무엇을 말해 줍니까? (12.10절)'],
 basis: `DECbit과의 차이는 ${sd(39)}에, 두 단계와 그 이름은 ${sd(40)}에, ssthresh와 Tahoe, Reno는 ${sd(41)}에, "probe a black box", "operates at the cliff"는 ${sd(42)}에, 네 약점은 ${sd(43)}에 있습니다. 배치의 쉬움, 무선에서의 풀이, slow start라는 이름의 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'loss를 내주고 router의 도움 없이 간다', lack: '<b>network의 협조</b>. router는 state를 알려 주지 않고, 고칠 수도 없습니다', spare: '양 끝 host의 계산, 그리고 가끔 잃어도 되는 packet(다시 보내면 됨)', tech: 'loss를 congestion의 신호로 읽습니다. loss가 날 때까지 window를 늘리고(slow start, congestion avoidance), 나면 줄입니다.', ne: 13, paid: 'steady state에서 <b>스스로 일으키는 loss</b>, congestion이 아닌 loss(무선)에도 줄어드는 window, connection마다 bR/3의 buffer, FCFS에서의 self-blame',
 g: [['lack', 'router가 해야 하는 일', 60, 0], ['spare', '양 끝의 software', 25, 70], ['paid', '일부러 일으키는 loss', 0, 35]], note: 'DECbit(router가 bit를 세움) → TCP(router는 그대로). 길이는 예시입니다.',
 h: '<b>이미 깔린 망을 바꾸지 않고</b> 얹을 수 있다는 것이 가장 큰 이득입니다. 옛 것과 새 것이 함께 통하게 한다는 점에서 6.13절의 extensibility와 맞닿습니다. DECbit은 모든 router가 bit를 세울 줄 알아야 하고, TCP는 양 끝만 바꾸면 됩니다. 값은 정보의 질입니다.',
 basis: `router의 도움이 없다는 점은 ${sd(39)}에, 네 가지 값은 ${sd(43)}에 있습니다. 배치의 쉬움을 이득으로 읽은 것과 6.13절과 이은 것은 <b>이 노트의 풀이</b>이고, "data format을 바꾸지 않고 구현만 바꿨다"는 서술은 Saltzer·Kaashoek 교재 Sidebar 7.9(${skp(95)})에 있습니다.` });
o += ana('막힐 때까지 한 대씩 더', `<p>전광판도 도장 직원도 없는 길입니다. 화물 회사가 알 수 있는 것은 "보낸 차가 도착했나"뿐입니다. 그래서 이렇게 합니다. 처음에는 1대, 다 도착하면 2대, 4대, 8대. 어느 순간 차 한 대가 <b>도착하지 못합니다</b>(줄어드는 곳에서 밀려났습니다). "여기쯤이 한계구나." 절반으로 줄이고, 이번에는 <b>한 대씩만</b> 늘립니다. 또 한 대가 도착하지 못하면 다시 절반. 이 회사는 길의 한계를 정확히 모른 채 그 둘레를 오르내립니다. 그리고 한계를 확인할 때마다 차 한 대를 잃습니다. 어느 날 차가 도착하지 못한 까닭이 <b>타이어 펑크</b>였어도, 회사는 길이 막혔다고 여기고 절반으로 줄입니다.</p>
${fig(150, [ln(60, 120, 700, 120, C.k, 1.5), `<polyline points="60,116 100,108 140,90 180,56 180,88 260,72 340,56 340,88 420,72 500,56 500,88 580,72 660,56" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="900" stroke-dashoffset="900">${an('stroke-dashoffset', '900;0;0', 8, '0;0.85;1')}</polyline>`, ln(60, 56, 700, 56, C.r, 1.5, ' stroke-dasharray="6 5"'), T(610, 46, '길의 한계', { s: 11.5, c: 'r', w: 1 }), ...[180, 340, 500].map(x => `<circle cx="${x}" cy="56" r="5" fill="${C.r}"/>`), M(380, 142, '빨간 점마다 차 한 대를 잃습니다. 그것이 한계를 아는 값입니다', { s: 11.5, c: 'k' })], '선이 한계까지 올라갔다 절반으로 떨어지기를 되풀이합니다.', true)}`);
o += video({ t: 'AIMD, slow start, 그리고 왜 TCP가 바뀌었나', k: [['3.7', 'TCP Congestion Control', K37, '같은 규칙을 <b>AIMD의 톱니</b>로 그립니다. loss가 날 때까지 RTT마다 1 MSS씩 올리고(additive increase), loss마다 절반으로 깎습니다(multiplicative decrease). triple duplicate ACK이면 절반(Reno), timeout이면 1 MSS(Tahoe). slow start는 cwnd = 1 MSS에서 시작해 RTT마다 두 배. 언제 linear로 바꾸나? "cwnd가 timeout 직전 값의 <b>1/2</b>에 닿을 때", 변수 ssthresh. "왜 AIMD인가"에도 답합니다. 분산된 비동기 알고리즘인데 망 전체의 flow rate를 최적화하고 안정적임이 밝혀졌다고. 그리고 <b>fairness</b>: 두 connection이 AIMD를 하면 같은 몫으로 모입니다(같은 RTT 따위의 이상적인 가정 아래).']],
 m: [[...L13, 'Sidebar 7.9', 95, '"<b>Retrofitting TCP</b>". TCP는 1974년에 설계되었고 congestion collapse를 피하는 것은 요구 사항에 없었습니다. 처음의 TCP는 timer가 끝나면 window 가득 다시 보내는 꼴이어서, forwarder가 packet 몇 개를 버리면 "재전송의 눈보라"가 일어 곧바로 collapse를 부를 수 있었습니다. 이미 널리 깔린 뒤라 <b>data format을 바꾸지 않고 구현만</b> 고쳤습니다. ① slow start ② duplicate acknowledgment ③ equilibrium(additive increase, multiplicative decrease) ④ timer가 끝나면 잠깐 기다렸다 slow start로 돌아감.']],
 h: `<p><b>세 자료가 같은 알고리즘을 다른 물음으로 엽니다.</b> Keshav는 "DECbit과 무엇이 다른가"(router의 도움이 없다), Kurose는 "쓸 수 있는 bandwidth를 어떻게 더듬나"(probing), MIT 교재는 "<b>왜 고쳐야 했나</b>"(collapse)입니다. MIT 교재의 답이 Keshav의 "implicit"에 까닭을 붙여 줍니다. router에게 도움을 청하지 않은 것은 좋아서가 아니라, 이미 깔린 것을 바꿀 수 없어서였습니다.</p>
<p><b>ssthresh의 값이 다릅니다.</b> Keshav 슬라이드 41은 loss가 났을 때의 window 크기를 ssthresh에 넣는다고 적습니다. Kurose는 "loss 직전 cwnd의 <b>1/2</b>", MIT 교재도 "혼잡을 만나기 전 window의 <b>절반</b>"에서 additive increase로 바꾼다고 적습니다. 뒤의 둘이 서로 맞고, Keshav의 슬라이드는 한 줄로 줄이며 "절반"이 빠진 것으로 보입니다(이 판단은 이 노트의 것이고, Keshav 책의 본문은 확인하지 못했습니다).</p>
<p>Keshav에만 있는 것은 <b>약점의 목록</b>입니다. 특히 "loss ⇒ overload? (무선)"과 "bR/3의 buffer". Kurose에만 있는 것은 그 뒤의 이야기입니다. CUBIC(절반으로 깎은 뒤 지난 한계 근처까지는 빨리, 가까워지면 천천히)과, loss를 일으키지 않는 delay 기반 방식(다음 절).</p>`,
 basis: `Kurose는 강의 슬라이드 3.7의 "TCP congestion control: AIMD", "TCP AIMD: more", "TCP slow start", "TCP: from slow start to congestion avoidance", "TCP CUBIC", "Is TCP fair?"를, MIT는 교재 Sidebar 7.9(${skp(95)}–96)를 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`"loss ⇒ overload?"가 무선에서 문제인 까닭. LTE는 무선 구간의 loss를 아래에서 메웁니다. HARQ가 먼저 다시 보내고, 남은 것을 RLC AM이 다시 보냅니다. TCP가 무선의 loss를 congestion으로 잘못 읽을 일을 줄이는 구실로 읽을 수 있습니다(이 풀이는 이 노트의 것). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-3">📡 5.4.3절 Retransmission</a>`, `timeout과 fast retransmit으로 loss를 알아채는 법. <a class="xlink to-neteng" href="ch12-error-control.html#s12-8">🧭 12.8절</a> · <a class="xlink to-neteng" href="ch12-error-control.html#s12-10">🧭 12.10절</a>`, `self-blame과 protection. FCFS는 남의 욕심에서 나를 지켜 주지 않습니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-2">🧭 9.2절 Fairness</a>`, `옛 것과 새 것이 함께 통하게 하기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-13">🧭 6.13절 Extensibility</a>`]);

/* ---------------- 13.10 ---------------- */
o += h2('s13-10', '13.10', 'Loss 없이 알아내기 — Vegas, NETBLT, Packet Pair');
o += book(45, '슬라이드 45–51', `<p><b>TCP Vegas (슬라이드 45).</b></p>
<ul>
  <li><b>expected throughput</b> = transmission window 크기 / propagation delay. 분자는 압니다. 분모는 <b>가장 작은 RTT</b>를 재서 얻습니다.</li>
  <li><b>actual throughput</b>도 압니다.</li>
  <li>둘의 <b>차이</b>가 rate를 얼마나 줄이거나 늘릴지를 말해 줍니다.</li>
</ul>
<p>알고리즘: 특별한 packet을 보냅니다. ack가 오면 expected와 actual throughput을 계산합니다. <b>(expected − actual) × RTT</b>가 bottleneck buffer에 있는 packet의 수입니다. 이것이 너무 크면 보내는 rate를 고칩니다. TCP Reno보다 잘 통합니다.</p>
<p><b>NETBLT (슬라이드 46).</b> <b>첫 rate-based</b> flow control 방식입니다. error control(window)과 flow control을 <b>떼어 놓습니다</b>(coupling 없음). 그래서 loss와 retransmission이 flow rate에 영향을 주지 않습니다. application data를 buffer의 연속으로 보내고, buffer마다 정해진 rate로 보냅니다. rate는 burst size와 burst rate로 나타내므로 조절의 단위는 <b>burst</b>입니다. 처음에는 rate를 고치지 않았습니다. 나중에는, 받은 rate가 보낸 rate보다 작으면 rate를 <b>multiplicative하게 줄였습니다</b>. rate를 buffer마다 한 번만 바꾸므로 <b>느립니다</b>.</p>
<p><b>Packet pair (슬라이드 47, 49–50).</b> NETBLT의 생각을 다듬습니다. bottleneck을 더 잘 재고, <b>예측</b>에 바탕을 두고 조절하고, 조절이 더 촘촘합니다.</p>
<ul>
  <li>모든 bottleneck이 packet을 <b>round robin</b> 순서로 service한다고 가정합니다.</li>
  <li>그러면 receiver에서의 packet 사이 간격(= ack 간격) = <b>1 / (가장 느린 server의 rate)</b>입니다.</li>
  <li>모든 data를 <b>쌍으로</b> 보내면 data와 probe를 가를 필요가 없습니다.</li>
  <li>ack는 지난 service rate의 time series를 줍니다. 이것으로 <b>다음 rate를 예측</b>합니다(exponential averager. averaging factor는 fuzzy rule로 바꿈).</li>
</ul>
<p>예측한 rate를 flow control 식에 넣습니다. X = bottleneck buffer의 packet 수, S = outstanding packet 수, R = RTT, b = bottleneck rate라 하면 <b>X = S − Rb</b>(loss가 없다고 가정)입니다. source rate를 l이라 하면</p>
<p style="text-align:center"><b>l(k+1) = b(k+1) + (setpoint − X) / R</b></p>
${note('슬라이드 48(Packet pair의 그림)은 보지 못했습니다(원본 서버에 없음). 슬라이드 51의 "Sample trace"는 원본 그림으로 봤습니다. 가로축이 Time(0–120), 세로축이 Packets(0–2500)이고, Seq #1–#4로 적힌 네 선이 거의 한 직선으로 겹쳐 시간 100쯤에 2,500에 닿습니다. 무엇을 잰 실험인지는 그림에 적혀 있지 않습니다. 슬라이드 46의 rate 표기는 "Rate = (burst size + burst rate)"로 적혀 있고, 이 노트는 "둘로 나타낸다"로 옮겼습니다.')}`);
o += why({ t: '두 개를 붙여 보내면 무엇이 보이나', q: 'packet pair는 packet을 둘씩 <b>바짝 붙여</b> 보냅니다. 받는 쪽에서 둘 사이의 간격을 재면 bottleneck의 rate를 알 수 있다고 합니다. 붙여 보냈는데 왜 간격이 생기고, 그 간격이 왜 rate를 말해 줄까?',
 h: `<p>bottleneck이 둘을 <b>동시에 내보낼 수 없기</b> 때문입니다. 두 packet이 거의 같은 순간에 bottleneck에 닿습니다. bottleneck은 첫째를 내보내고, 그다음에 둘째를 내보냅니다. 내 flow가 초당 b개를 service받는다면 둘 사이에는 1/b초가 벌어집니다. 그 뒤의 server들은 더 빠르므로 벌어진 간격을 좁히지 않습니다. 그래서 받는 쪽에 닿았을 때의 간격이 <b>가장 느린 곳이 남긴 자국</b>입니다. 간격의 역수가 b입니다. loss도, router가 세운 bit도 없이 알아냈습니다.</p>
<p>round robin 가정이 여기에 필요합니다. bottleneck이 round robin이면 내 첫째와 둘째 사이에 다른 flow들의 packet이 하나씩 끼어들고, 그 간격은 "<b>내 몫</b>의 rate"를 말합니다. 남이 얼마를 보내든 내 몫은 지켜집니다. FCFS라면 간격은 그 순간 누가 끼어들었는지에 달려 있어 몫을 말해 주지 않습니다. 슬라이드 56이 "round robin scheduling이면 flow control이 쉬워진다"고 적는 까닭입니다. Vegas도 같은 쪽으로 갑니다. loss를 기다리지 않고, RTT가 늘어난 만큼을 <b>bottleneck 앞에 선 내 packet의 수</b>로 읽습니다. TCP Reno가 절벽에서 떨어져야 아는 것을, 절벽 앞의 오르막(queue가 쌓여 느려지는 것)에서 압니다.</p>`,
 fig: fig(270, [T(20, 22, '붙여 보낸 두 packet이 벌어진다', { w: 1 }), B(30, 70, 90, 46, 'b', ['source'], { s: 12 }), B(220, 70, 100, 46, 'k', ['빠른 server'], { s: 11.5 }), B(400, 70, 110, 46, 'r', ['bottleneck', 'rate b'], { s: 11.5 }), B(640, 70, 90, 46, 'g', ['sink'], { s: 12 }), ln(120, 93, 220, 93), ln(320, 93, 400, 93), ln(510, 93, 640, 93),
  `<rect x="130" y="124" width="20" height="18" rx="3" fill="${C.b}">${an('x', '154;370;370;610;610', 8, '0;0.35;0.4;0.75;1')}</rect>`, `<rect x="154" y="124" width="20" height="18" rx="3" fill="${C.o}">${an('x', '130;346;346;346;540;540', 8, '0;0.35;0.4;0.55;0.9;1')}</rect>`,
  `<g>${an('opacity', '0;0;1;1', 8, '0;0.7;0.78;1')}${ln(550, 152, 620, 152, C.r, 2)}${ln(550, 146, 550, 158, C.r, 2)}${ln(620, 146, 620, 158, C.r, 2)}${M(585, 174, '간격 = 1 / b', { s: 12, c: 'r', w: 1 })}</g>`, M(152, 160, '바짝 붙여', { s: 11, c: 'k' }), M(455, 60, '한 번에 하나씩', { s: 11, c: 'r', w: 1 }),
  T(30, 204, 'Vegas: expected = window / 가장 작은 RTT,  actual = 지금 재어 본 것', { s: 12, c: 'n', w: 1 }), T(30, 226, '(expected − actual) × RTT = bottleneck buffer에 선 내 packet의 수', { s: 12, c: 'g', w: 1 }),
  M(380, 256, '두 방식 모두 loss를 기다리지 않고 시간을 잽니다. 식은 슬라이드 45, 47의 것이고 그림은 이 노트가 그렸습니다', { s: 11, c: 'k' })], '두 packet이 붙어 가다가 bottleneck을 지나며 벌어집니다.', true),
 think: ['Vegas의 "가장 작은 RTT"는 왜 propagation delay의 어림이 됩니까? 길이 한 번도 비어 본 적이 없다면 이 어림은 어느 쪽으로 틀릴까요?', 'packet pair의 식에서 X가 setpoint보다 크면 l(k+1)은 b(k+1)보다 커집니까, 작아집니까? setpoint를 0이 아닌 값으로 두는 까닭은 무엇일까요?'],
 basis: `Vegas는 ${sd(45)}에, NETBLT는 ${sd(46)}에, packet pair의 가정과 간격은 ${sd(47)}에, 예측은 ${sd(49)}에, 두 식은 ${sd(50)}에 있습니다. 간격이 생기는 까닭, round robin이 필요한 까닭, "절벽 앞의 오르막"은 <b>이 노트의 풀이</b>입니다.` });
o += ana('두 대를 붙여 보내 보기', `<p>화물 회사가 차 <b>두 대를 꼬리를 물게</b> 들여보냅니다. 넓은 길에서는 둘이 붙어 달립니다. 차로가 줄어드는 곳에서는 한 대씩만 지나갑니다. 다른 회사 차들과 <b>번갈아</b> 지나가는 규칙이라면, 내 첫 차와 둘째 차 사이에 다른 회사 차가 한 대씩 끼어듭니다. 도착지에서 두 차의 도착 시각을 재 보니 <b>20초</b> 차이입니다. "아, 저 길에서 우리 몫은 20초에 한 대구나." 차를 잃지도 않았고, 누가 알려 주지도 않았습니다. 다만 줄어드는 곳이 "먼저 온 차 먼저"라면 이 20초는 그때그때 운일 뿐입니다.</p>
${fig(150, [`<rect x="40" y="56" width="280" height="36" rx="4" fill="${C.z}" opacity="0.3"/>`, `<polygon points="320,56 400,66 400,82 320,92" fill="${C.r}" opacity="0.3"/>`, `<rect x="400" y="66" width="320" height="16" rx="3" fill="${C.z}" opacity="0.3"/>`, `<rect x="60" y="67" width="26" height="14" rx="3" fill="${C.b}">${an('x', '60;290;290;690', 6, '0;0.35;0.4;1')}</rect>`, `<rect x="30" y="67" width="26" height="14" rx="3" fill="${C.o}">${an('x', '30;260;260;560', 6, '0;0.35;0.55;1')}</rect>`, M(180, 44, '붙어서 달림', { s: 11.5, c: 'k' }), M(560, 54, '벌어짐 = 우리 몫의 속도', { s: 11.5, c: 'r', w: 1 }), M(380, 124, '도착 시각의 차이가 줄어드는 곳의 자국입니다', { s: 12, c: 'n', w: 1 })], '두 차가 붙어 가다가 줄어드는 곳을 지난 뒤 벌어집니다.', true)}`);
o += video({ t: 'delay로 읽는 congestion', k: [['3.7', 'TCP Congestion Control', K37, '<b>delay-based TCP congestion control</b>. 먼저 bottleneck link를 봅니다. TCP가 rate를 올려도 붐비는 bottleneck에서는 end-end throughput이 늘지 않고 <b>잰 RTT만 늘어납니다</b>. 목표: "관을 딱 채우되, 더는 채우지 않는다". 방법: RTTmin(가장 작게 관찰한 RTT, 붐비지 않는 길)을 두고, 붐비지 않을 때의 throughput을 cwnd/RTTmin으로 봅니다. 잰 throughput이 그에 아주 가까우면 cwnd를 linear하게 늘리고, 한참 못 미치면 linear하게 줄입니다. loss를 일으키지 않는 congestion control입니다. 여러 TCP가 이 방식이고 BBR이 Google의 backbone에 깔렸다고 적습니다.']],
 h: `<p><b>Keshav의 Vegas가 Kurose의 delay-based TCP입니다.</b> 식이 같습니다. Keshav의 expected throughput(window / 가장 작은 RTT)이 Kurose의 "uncongested throughput"(cwnd/RTTmin)이고, actual이 "measured throughput"입니다. Kurose 강의 슬라이드는 Vegas라는 이름을 쓰지 않고 방식의 이름으로 부릅니다. Keshav가 한 줄 더 가는 곳은 차이의 <b>뜻</b>입니다. (expected − actual) × RTT가 bottleneck buffer에 선 packet의 수라는 것.</p>
<p>Keshav의 13.9절 약점 "steady state에서 source가 loss를 일으킨다"에 대한 답이 Kurose의 한 줄 "congestion control <b>without inducing/forcing loss</b>"입니다. 1997년 슬라이드에서 "Reno보다 잘 통한다"던 생각이 2020년 강의에서는 실제로 깔린 것(BBR)으로 나옵니다.</p>
<p>NETBLT와 packet pair는 Kurose 강의 슬라이드와 MIT 6.033 교재 7장에 나오지 않습니다. packet pair는 Keshav 자신의 연구이기도 합니다(슬라이드에는 그렇게 적혀 있지 않고, 이 문장은 널리 알려진 사실을 덧붙인 이 노트의 말입니다).</p>`,
 basis: `Kurose 강의 슬라이드 3.7의 "TCP and the congested bottleneck link" 두 장과 "Delay-based TCP congestion control" 두 장을 읽고 적었습니다. MIT 교재 7장에서는 delay로 congestion을 재는 방식을 찾지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`packet pair가 기대는 가정. round robin이면 남이 얼마를 보내든 내 몫이 지켜집니다. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-6">🧭 9.6절 GPS와 Weighted Round Robin</a>`, `RTT를 재고 이동 평균으로 다음을 어림하는 법. <a class="xlink to-neteng" href="ch12-error-control.html#s12-8">🧭 12.8절 Timeout 값 고르기</a>`, `error control과 flow control을 떼어 놓는다는 것. LTE에서는 얼마를 보낼지(grant)를 MAC이, 무엇을 다시 보낼지를 RLC가 따로 맡습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-3">📡 5.4.3절 Retransmission</a>`]);

/* ---------------- 13.11 ---------------- */
o += h2('s13-11', '13.11', 'ATM Forum EERC, 비교, 그리고 Hybrid');
o += book(52, '슬라이드 52–57', `<p><b>ATM Forum EERC (슬라이드 52).</b> DECbit과 비슷하지만, bit 하나 대신 <b>cell 하나 분량의 정보</b>를 보냅니다. source는 주기적으로 rate request를 담은 <b>Resource Management (RM) cell</b>을 보냅니다(보통 32 cell마다 한 번). 길 위의 server는 저마다, 자기가 줄 수 있는 몫이 <b>더 작으면</b> RM cell에 그 값을 채워 넣습니다. source는 그 rate로 보냅니다.</p>
<p><b>세부 (슬라이드 53).</b></p>
<ul>
  <li>source는 RM cell에 <b>Explicit Rate (ER)</b>를 실어 보냅니다.</li>
  <li>switch는 source의 몫을 계산합니다. 방법은 <b>정해 두지 않았습니다</b>(경쟁을 허락).</li>
  <li>지금의 rate = allowed cell rate = <b>ACR</b>.</li>
  <li>ER &gt; ACR이면 ACR = ACR + RIF × PCR, 아니면 ACR = ER.</li>
  <li>switch가 ER을 바꾸지 않으면 DECbit의 생각을 씁니다. <b>CI bit</b>가 세워져 있으면 ACR = ACR (1 − RDF).</li>
  <li>일종의 interoperability를 허락합니다.</li>
  <li>500 ms 동안 쉬면 rate를 Initial cell rate로 되돌립니다.</li>
  <li>한동안 RM cell이 돌아오지 않으면 ACR ×= (1 − RDF).</li>
</ul>
<p><b>DECbit과 견줘 (슬라이드 54).</b> source가 <b>정확한 rate</b>를 압니다. Initial cell rate가 0이 아니므로 보수적인 증가를 피할 수 있습니다. ER switch와 CI switch가 함께 움직일 수 있습니다.</p>
<p><b>문제 (슬라이드 55).</b> data path에 RM cell이 섞이는 것이 골칫거리입니다. RM cell을 보고 보내는 rate를 고치는 것이 어려울 수 있습니다. interoperability의 값은 낮아진 efficiency입니다(DECbit만큼 나쁨). ER을 계산하기 어렵습니다.</p>
<p><b>Closed loop 방식의 비교 (슬라이드 56).</b> on-off, stop-and-wait, static window, DECbit, TCP, NETBLT, packet-pair, ATM Forum EERC. 어느 것이 가장 좋을까요? <b>간단한 답은 없습니다.</b> 몇 가지 rule of thumb:</p>
<ul>
  <li><b>RR scheduling</b>이면 flow control이 쉽습니다. 아니면 협조를 가정하거나 rate를 police해야 합니다.</li>
  <li><b>explicit</b> 방식이 더 robust합니다.</li>
  <li><b>hop-by-hop</b> 방식이 더 responsive하지만 더 복잡합니다.</li>
  <li>error control과 flow control을 <b>떼어 놓으려</b> 하세요.</li>
  <li><b>rate based</b> 방식은 잘 설계하지 않으면 본디 불안정합니다.</li>
</ul>
<p><b>Hybrid flow control (슬라이드 57).</b> source가 최소 rate를 받되 더 쓸 수 있습니다. open loop과 closed loop의 <b>모든 문제</b>를 가집니다. 그리고 resource partitioning 문제: 얼마를 reserve할 수 있나? 어떻게?</p>
${note('슬라이드 53에는 "If ER &lt; AR, AR = ER"이라는 줄이 하나 더 있습니다. AR이 무엇의 줄임인지 슬라이드에 적혀 있지 않아 위 목록에는 넣지 않았습니다. RIF, PCR, RDF도 슬라이드는 풀어 쓰지 않습니다.')}`);
o += why({ t: 'rate를 통째로 알려 주면 무엇이 달라지나', q: 'DECbit은 bit 하나("너무 많다")만 알려 줍니다. EERC는 "초당 몇 cell"이라는 숫자를 알려 줍니다. 숫자를 받으면 source는 무엇을 하지 않아도 되고, 대신 누가 무엇을 떠맡을까?',
 h: `<p>source는 <b>더듬기</b>를 하지 않아도 됩니다. bit 하나는 방향만 말합니다. "줄여라". 얼마나 줄일지는 말하지 않으니 source는 조금 줄여 보고, 또 bit가 오면 또 줄입니다. 알맞은 값에 닿기까지 여러 RTT가 걸리고, 닿은 뒤에도 그 둘레를 오르내립니다. 숫자를 받으면 <b>한 번에</b> 그 값으로 갑니다. 처음 시작할 때도 window 1에서 기어오를 필요가 없습니다(슬라이드 54의 "보수적인 증가를 피한다"). RM cell은 길을 따라가며 switch마다 "내가 줄 수 있는 몫이 더 작으면 그 값으로" 고쳐 쓰므로, 돌아온 숫자는 길 위에서 <b>가장 작은 몫</b>, 곧 bottleneck의 몫입니다.</p>
<p>떠맡는 쪽은 switch입니다. "이 source의 몫이 얼마인가"를 계산하려면 switch는 지금 지나가는 connection이 몇 개이고 각자 얼마를 바라는지 알아야 합니다. connection마다의 state와 계산이 듭니다. 슬라이드 55가 "ER을 계산하기 어렵다"고 적고, 53이 그 방법을 "정해 두지 않았다"고 적는 대목입니다. 정보를 많이 줄수록 source는 쉬워지고 network는 어려워집니다. 13.9절의 TCP가 한쪽 끝(network는 아무것도 안 함), EERC가 다른 쪽 끝입니다. 슬라이드 56의 "간단한 답은 없다"는 이 두 끝 사이에서 무엇이 귀한가에 따라 답이 달라진다는 뜻입니다.</p>`,
 fig: fig(270, [T(20, 22, 'RM cell이 길을 돌며 가장 작은 몫을 담아 온다', { w: 1 }), B(30, 70, 100, 46, 'b', ['source', '바람: 100'], { s: 11.5 }), B(210, 70, 110, 46, 'k', ['switch A', '몫 80'], { s: 11.5 }), B(400, 70, 110, 46, 'r', ['switch B', '몫 30'], { s: 11.5 }), B(590, 70, 110, 46, 'k', ['switch C', '몫 60'], { s: 11.5 }), A(130, 93, 208, 93, 'b'), A(320, 93, 398, 93, 'b'), A(510, 93, 588, 93, 'b'), `<path d="M 645 118 Q 380 200 82 118" fill="none" stroke="${C.g}" stroke-width="2" stroke-dasharray="6 5"/>`,
  ...[['ER = 100', 170, 'b', 0, 0.18], ['ER = 80', 360, 'o', 0.2, 0.38], ['ER = 30', 550, 'r', 0.4, 0.58]].map(([t, x, c, a, b2]) => `<g>${an('opacity', '0;0;1;1;0;0', 10, `0;${a};${a + 0.03};${b2};${b2 + 0.03};1`)}${B(x - 36, 36, 72, 24, c, [t], { s: 11.5 })}</g>`), `<g>${an('opacity', '0;0;1;1', 10, '0;0.62;0.68;1')}${B(330, 150, 100, 26, 'r', ['ER = 30'], { s: 12 })}</g>`, `<g>${an('opacity', '0;0;1;1', 10, '0;0.85;0.9;1')}${T(30, 150, '→ 30으로 보냄', { s: 12, c: 'g', w: 1 })}</g>`,
  T(486, 192, 'C의 몫 60은 30보다 큼 → 그대로', { s: 11, c: 'k' }), M(380, 216, 'switch는 자기 몫이 더 작을 때만 고쳐 씁니다. 돌아온 값이 bottleneck의 몫입니다', { s: 12, c: 'n', w: 1 }), M(380, 240, '규칙은 슬라이드 52의 것이고 숫자는 이 노트의 예입니다', { s: 11, c: 'k' })], 'ER 값이 100, 80, 30으로 바뀌며 길을 지나고, 30이 source로 돌아옵니다.', true),
 think: ['슬라이드 53의 "한동안 RM cell이 돌아오지 않으면 ACR을 줄인다"와 "500 ms 쉬면 Initial cell rate로 되돌린다"는 각각 어떤 사고를 막으려는 것일까요? 13.6절의 "rate 방식은 스스로 멈추지 않는다"와 이어 보세요.', '슬라이드 56의 다섯 rule of thumb마다 이 장의 어느 방식이 그것을 따르고 어느 방식이 어기는지 짝지어 보세요.'],
 basis: `RM cell과 "더 작으면 채워 넣는다"는 ${sd(52)}에, ACR의 규칙들은 ${sd(53)}에, DECbit과의 견줌은 ${sd(54)}에, 네 문제는 ${sd(55)}에, 다섯 rule of thumb은 ${sd(56)}에, hybrid는 ${sd(57)}에 있습니다. "더듬기를 하지 않아도 된다", switch가 떠맡는 것, 두 끝으로 본 설명은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'switch의 일을 내주고 source의 더듬기를 없앤다', lack: '<b>알맞은 rate에 닿는 시간</b>. bit 하나로는 여러 RTT를 더듬어야 하고 그 둘레를 오르내립니다', spare: 'switch의 계산과 state, cell 하나 분량의 bandwidth(32 cell마다)', tech: 'source가 RM cell에 바라는 rate를 실어 보내고, 길 위의 switch가 줄 수 있는 몫으로 고쳐 씁니다. source는 돌아온 값으로 보냅니다.', ne: 12, paid: 'switch마다 <b>몫을 계산하는 일</b>(어렵고 정해진 방법이 없음), data path에 섞이는 <b>RM cell</b>, CI switch와 섞이면 낮아지는 efficiency',
 g: [['lack', '알맞은 rate에 닿는 시간', 80, 15], ['spare', 'switch의 계산', 10, 75], ['paid', 'control에 쓰는 cell', 3, 20]], note: 'DECbit(bit 하나) → EERC(cell 하나). 길이는 예시입니다.',
 h: '13.6절의 맞바꿈(overhead ↔ 정보)을 끝까지 민 것입니다. 6.12절은 control의 길과 data의 길을 가르라고 했는데, RM cell은 control 정보가 data path에 섞여 다니는 꼴이라 "골칫거리"가 되었습니다.',
 basis: `bit 하나와 cell 하나의 대비는 ${sd(52)}에, 좋은 점은 ${sd(54)}에, 값은 ${sd(55)}에 있습니다. 6.12절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"지금 1분에 30대 보내세요"', `<p>이번에는 화물 회사가 차들 사이에 <b>질문지를 실은 차</b>를 끼워 보냅니다. 질문지에는 "1분에 100대 보내고 싶습니다"라고 적혀 있습니다. 구간마다 직원이 질문지를 봅니다. 첫 구간 직원: "우리는 80대까지" → 80으로 고쳐 씁니다. 줄어드는 곳의 직원: "30대" → 30으로 고쳐 씁니다. 그다음 구간은 60대까지 되지만 30이 더 작으니 그대로 둡니다. 질문지가 돌아오면 회사는 <b>바로 1분에 30대</b>로 맞춥니다. 더듬을 필요가 없습니다. 대신 구간마다 직원이 "이 회사 몫이 얼마인가"를 계산하고 있어야 하고, 질문지를 실은 차가 길의 한 자리를 차지합니다.</p>
${fig(150, [...[['100', 'b', 70], ['80', 'o', 250], ['30', 'r', 430], ['30', 'r', 610]].map(([t, c, x], i) => `<g>${an('opacity', '0.15;0.15;1;1', 8, `0;${0.05 + i * 0.2};${0.12 + i * 0.2};1`)}${B(x, 44, 90, 44, c, ['질문지', t + '대'], { s: 12 })}</g>`), ...[0, 1, 2].map(i => A(164 + i * 180, 66, 246 + i * 180, 66, 'k')), M(205, 106, '첫 구간', { s: 11, c: 'k' }), M(385, 106, '줄어드는 곳', { s: 11, c: 'r', w: 1 }), M(565, 106, '다음 구간(60대 가능)', { s: 11, c: 'k' }), M(380, 136, '더 작은 값만 덮어씁니다. 돌아온 숫자대로 보냅니다', { s: 12, c: 'n', w: 1 })], '질문지의 숫자가 100, 80, 30으로 줄어듭니다.', true)}`);
o += video({ t: 'rate를 명시해 주는 길, 그리고 다른 길들', k: [['3.6', 'Principles of Congestion Control', K36, 'network-assisted congestion control을 한 문장으로 적습니다. router가 "congestion의 수준을 알리거나, <b>보낼 rate를 명시적으로 정해 줄 수 있다</b>". 예로 ATM을 TCP ECN, DECbit과 나란히 듭니다. RM cell이나 ER 같은 ATM의 세부는 이 강의 슬라이드에 나오지 않습니다.']],
 m: [[...L13, '7.6.4–7.6.5절', 93, '"간단한 답은 없다"의 다른 쪽을 봅니다. 협조에 기대는 방식의 뿌리 문제(<b>tragedy of the commons</b>: 저마다 최대로 보내는 것이 이득이면 모두가 망함)를 적고, 7.6.5절에서 congestion을 다루는 <b>다른 길</b>을 듭니다. 첫째가 overprovisioning입니다. 가장 바쁜 때의 load보다 125%쯤(또는 150%, 200%) 용량을 둡니다. backbone에서 쓰지만, 한 link를 넉넉히 하면 congestion이 다른 link로 옮겨 갈 뿐이고 망의 가장자리에서는 통하지 않는다고 적습니다.']],
 h: `<p><b>Keshav의 비교표가 이 장에서 가장 Keshav다운 곳입니다.</b> 여덟 방식을 늘어놓고 "간단한 답은 없다"고 한 뒤 rule of thumb 다섯을 줍니다. Kurose는 그 가운데 end-end와 network-assisted의 갈림까지를 다루고, TCP 하나를 깊게 팝니다. MIT 교재는 방식들을 견주기보다 <b>왜 이 문제가 본디 어려운가</b>(control point가 멀고, 협조할 까닭이 없음)를 팝니다.</p>
<p>Keshav의 첫 rule("RR scheduling이면 쉽다. 아니면 협조를 가정하거나 police해야 한다")이 MIT 교재의 tragedy of the commons와 같은 곳을 가리킵니다. FCFS에서는 욕심껏 보내는 쪽이 이깁니다. Kurose도 3.7절 끝에서 같은 것을 건드립니다. UDP로 일정한 rate로 보내는 app, 병렬 TCP connection을 여럿 여는 app. "congestion control의 사용을 단속하는 Internet 경찰은 없다."</p>
<p>hybrid flow control(슬라이드 57)은 세 자료 가운데 Keshav에만 있습니다. 14장 Traffic Management가 그 뒤를 잇습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.6의 "Approaches towards congestion control"과 3.7의 "Fairness: must all network apps be fair?"를, MIT는 교재 7.6.4절(${skp(93)}–94), Sidebar 7.8, 7.6.5절(${skp(94)}, 97)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 uplink가 "rate를 통째로 알려 주는" 쪽입니다. 단말이 보고하고(BSR), eNB가 이번에 얼마를 보낼지 grant로 정해 줍니다. 단말은 더듬지 않습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절 BSR · SR · PHR</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 6.4절 스케줄링</a>`, `"몫"을 정하는 기준. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-2">🧭 9.2절 Fairness</a>`, `hybrid에 가까운 꼴. 약속받은 bearer(GBR)와 나눠 쓰는 bearer(Non-GBR)가 한 단말에 함께 있습니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절</a>`, `control path와 data path를 가르기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절</a>`]);
export const PB = o;
