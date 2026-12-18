import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const KV = ['NfHR94JAO-s', 'zfzzz9KQOog'];

/* ---------------- 8.9 ---------------- */
o += h2('s8-9', '8.9', 'Switch Fabric ② — 부딪히지 않게 줄 세우기');
o += book(45, '슬라이드 45–50', `<p><b>Banyan의 blocking을 피하는 방법 (슬라이드 45).</b></p>
<table>
  <tr><th>방법</th><th>내용</th><th>슬라이드가 적은 값</th></tr>
  <tr><td><b>buffered banyan</b></td><td>부품마다 buffer</td><td>너무 비쌈. buffer가 있어도 loss를 0으로 만들기 어려움</td></tr>
  <tr><td><b>보내기 전에 길 확인</b></td><td>세 단계: 요청을 보냄 → 이긴 쪽에 알림 → packet을 보냄</td><td></td></tr>
  <tr><td><b>banyan 여러 벌</b></td><td>부딪힌 둘 가운데 하나를 <b>일부러 틀린 길로</b> 보내고 tag를 붙임. tag 붙은 packet을 둘째 banyan으로 돌림. k단까지</td><td>비쌈. <b>packet 순서가 바뀔 수 있음</b>. output buffer가 input보다 k배 빨라야 함</td></tr>
</table>
<p><b>Sorting (슬라이드 46).</b> input port에 packet이 나타나는 <b>순서를 골라서</b> blocking을 피할 수 있습니다. 다음을 할 수 있다면 internal blocking이 없습니다.</p>
<ol>
  <li>packet을 output 순서로 <b>정렬</b>해 input에 놓는다</li>
  <li><b>중복</b>(같은 output을 향한 것)을 뺀다</li>
  <li><b>빈틈</b>을 없앤다</li>
  <li>banyan 앞에 <b>perfect shuffle</b> 단을 둔다</li>
</ol>
<p>슬라이드의 예: [X, 010, 010, X, 011, X, X, X] → (sort) → [010, 011, 011, X, X, X, X, X] → (remove dups) → [010, 011, X, X, X, X, X, X] → (shuffle) → [010, X, 011, X, X, X, X, X]. 그래서 sort, shuffle, trap network가 필요합니다.</p>
${note('슬라이드의 예는 처음에 010이 둘, 011이 하나인데 정렬한 뒤에는 010이 하나, 011이 둘로 적혀 있습니다. 오기로 보입니다. 흐름(정렬 → 중복 빼기 → 섞기)은 그대로 읽으면 됩니다.')}
<p><b>Sorter 만들기 (슬라이드 47–48).</b> sorter는 <b>merge network</b>로 만듭니다. 정렬된 두 목록을 합칠 수 있다고 하면, 둘씩 정렬하고, 합치고, 되풀이합니다.</p>
<p><b>Batcher-Banyan (슬라이드 49).</b> 넷을 이어 붙입니다. <b>Batcher sort network → trap network → shuffle exchange network → banyan network</b>. trap에 걸린 중복은 처음으로 되돌려 보내거나(recirculate), trap의 출력을 banyan 여러 벌로 보냅니다(dilation).</p>
<p><b>Packet 크기가 fabric에 미치는 영향 (슬라이드 50).</b> ATM이 작고 고정된 packet을 고른 큰 까닭 하나가 <b>큰 병렬 fabric을 만들기 쉽다</b>는 것입니다. 일반적으로 크기가 작으면 packet마다의 overhead가 늘지만 초당 preemption point가 많아집니다. 빠른 속도에서는 overhead가 이깁니다. 고정 크기는 동기식 switch를 만들기 좋습니다. 하지만 <b>들어올 때 쪼개고 나갈 때 다시 합칠</b> 수도 있고, 비동기 fabric을 만들 수도 있습니다. 그러니 크기가 제각각인 것이 그렇게 큰 흠은 아닙니다. 슬라이드는 "Internet router도 ATM switch만큼 비용 효율적일 수 있을지 모른다"고 맺습니다.</p>`);
o += why({ t: '정렬하면 왜 부딪히지 않나', q: 'banyan은 길이 하나뿐이라 부딪힌다고 했는데, 들어가는 순서만 바꾼다고 왜 부딪힘이 사라질까?',
 h: `<p>banyan에서 두 packet이 부딪히는 것은 가는 길이 <b>어느 부품에서 겹칠 때</b>입니다. 목적지가 서로 달라도 겹칠 수 있습니다. 이것이 internal blocking입니다. 그런데 packet들이 목적지 <b>순서대로, 빈틈 없이</b> 들어오면 길들이 서로 건너지 않고 나란히 갑니다. 위에 있던 것은 끝까지 위에, 아래에 있던 것은 끝까지 아래에 있습니다.</p>
<p>남는 문제는 <b>같은 목적지</b>를 향한 packet입니다. 이것은 정렬해도 부딪힙니다(output blocking). 그래서 trap이 중복을 미리 걸러 냅니다. 세 가지 조건(정렬, 중복 없음, 빈틈 없음)은 "길이 겹칠 수 있는 모든 경우"를 하나씩 막은 것입니다. 값은 banyan 앞에 <b>banyan보다 큰 sorter</b>를 달아야 한다는 것입니다. 막힘을 하드웨어로 샀습니다.</p>`,
 fig: fig(250, [T(20, 22, '네 단을 지나는 packet들 (슬라이드 46의 흐름)', { w: 1 }), ...['① sort', '② trap', '③ shuffle', '④ banyan'].map((t, i) => B(150 + i * 150, 44, 110, 150, i === 3 ? 'g' : 'k', [], {}) + M(205 + i * 150, 212, t, { s: 12, c: i === 3 ? 'g' : 'n', w: 1 })),
  ...[['X', '010', '010', 'X', '011', 'X'], ['010', '010', '011', 'X', 'X', 'X'], ['010', '011', 'X', 'X', 'X', 'X'], ['010', 'X', '011', 'X', 'X', 'X']].flatMap((col, k) => col.map((v, i) => `<g>${k ? an('opacity', '0;0;1;1', 8, `0;${(k * .22 - .02).toFixed(2)};${(k * .22 + .03).toFixed(2)};1`) : ''}${cell(k === 0 ? 50 : 162 + (k - 1) * 150, 54 + i * 22, k === 0 ? 70 : 86, 18, v === 'X' ? 'z' : v === '010' ? 'b' : 'o', v)}</g>`)),
  M(85, 212, '들어온 순서', { s: 11.5, c: 'k' }), M(660, 120, '길이', { s: 12, c: 'g', w: 1 }), M(660, 138, '서로 건너지', { s: 12, c: 'g', w: 1 }), M(660, 156, '않음', { s: 12, c: 'g', w: 1 }), M(380, 238, '① 목적지 순서로 모으고 ② 같은 목적지는 하나만 남기고 ③ 벌려 놓습니다', { s: 11.5, c: 'k' })], '왼쪽부터 차례로 채워집니다. 정렬하면 010 둘이 붙고, trap이 하나를 빼고, shuffle이 벌려 놓습니다. 줄 수는 여섯으로 줄여 그렸고, 정렬 결과는 슬라이드의 오기를 바로잡아 그렸습니다.', true),
 think: ['trap에 걸린 packet을 "처음으로 되돌려 보내면" 그 packet의 순서는 같은 flow의 다른 packet과 견주어 어떻게 될까요? (8.1절의 요구 조건)', '슬라이드 45의 "세 단계 방식"(요청 → 이긴 쪽에 알림 → 전송)은 8.10절의 어떤 방법과 닮았나요?'],
 basis: `네 조건과 예는 ${sd(46)}에, 네 network를 잇는 순서와 trap에 걸린 중복의 처리는 ${sd(49)}에 있습니다. 정렬하면 길이 건너지 않는다는 설명은 <b>이 노트의 풀이</b>입니다(슬라이드는 "then no internal blocking"이라고만 적습니다).` });
o += trade({ t: 'link의 용량을 내주고 만들기 쉬운 fabric을 산다', lack: '<b>큰 병렬 fabric을 만드는 어려움</b>. 길이가 제각각이면 부품들의 박자를 맞추기 어렵습니다', spare: 'link의 용량. header가 차지하는 몫을 조금 더 내줄 수 있습니다', tech: 'packet을 작고 길이가 같은 cell로 만듭니다. 모든 부품이 같은 박자로 움직이는 동기식 fabric이 됩니다.', ne: 5, paid: 'cell마다 header가 붙어 <b>overhead</b>가 늡니다. 슬라이드는 "빠른 속도에서는 overhead가 이긴다"고 적습니다',
 g: [['lack', 'fabric의 박자 맞추기 어려움', 80, 20], ['spare', 'data가 차지하는 link의 몫', 95, 80], ['paid', 'packet마다의 overhead', 15, 60]], note: '길이가 제각각인 packet → 작은 고정 cell. 길이는 예시입니다.',
 h: '6장의 batching을 <b>거꾸로</b> 돌린 것입니다. batching은 크게 묶어 묶음마다의 비용을 줄이고 반응을 늦춥니다. cell은 잘게 쪼개 반응(preemption)을 빠르게 하고 묶음마다의 비용을 더 냅니다. 슬라이드의 결론은 뜻밖에 중립적입니다. 들어올 때 쪼개고 나갈 때 합치면 <b>안에서만</b> cell을 쓸 수 있으므로, 밖의 packet 크기가 제각각이어도 크게 해롭지 않다는 것입니다.',
 basis: `작은 고정 크기의 동기와 맞바꿈, "쪼개고 다시 합치면 된다"는 ${sd(50)}에 있습니다. batching과 견준 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('컨베이어에 올리기 전에 줄 세우기', `<p>분류기 안에서 상자끼리 부딪히는 것을 막으려고, 올리기 <b>전에</b> 세 가지를 합니다. 상자를 <b>상차장 번호 순서</b>로 세우고, 같은 상차장으로 가는 상자가 둘이면 <b>하나는 다음 차례로</b> 돌리고, 사이의 빈자리를 없앱니다. 이렇게 올리면 상자들의 길이 서로 건너지 않습니다. 줄 세우는 기계가 분류기보다 크다는 것이 흠입니다.</p>
${fig(150, [...['3', '1', '3', '2'].map((v, i) => cell(40 + i * 44, 50, 38, 28, ['o', 'b', 'o', 'g'][i], v + '번')), A(222, 64, 268, 64, 'k'), ...['1', '2', '3', '3'].map((v, i) => cell(274 + i * 44, 50, 38, 28, ['b', 'g', 'o', 'o'][i], v + '번')), A(456, 64, 502, 64, 'k'), ...['1', '2', '3'].map((v, i) => cell(508 + i * 44, 50, 38, 28, ['b', 'g', 'o'][i], v + '번')), `<g>${an('opacity', '0.3;1;0.3', 3)}${cell(660, 50, 60, 28, 'o', '3번 ↩')}</g>`, M(128, 100, '들어온 순서', { s: 11.5, c: 'k' }), M(362, 100, '번호순으로', { s: 11.5, c: 'k' }), M(574, 100, '중복은 하나만', { s: 11.5, c: 'k' }), M(690, 100, '다음 차례로', { s: 11.5, c: 'r', w: 1 }), M(380, 136, '줄을 세운 뒤에 분류기에 올립니다', { s: 11.5, c: 'k' })], '깜박이는 상자는 다음 차례로 돌려진 중복입니다.', true)}`);
o += video({ t: '쪼개서 넣고 나갈 때 합친다', k: [['4.2', "What's Inside a Router?", KV, 'interconnection network의 병렬성을 살리는 방법을 한 줄로 적습니다. datagram을 <b>들어올 때 길이가 같은 cell로 쪼개고</b>, cell을 fabric으로 옮긴 뒤, <b>나갈 때 다시 datagram으로 합칩니다</b>.']],
 h: `<p><b>물음표가 마침표가 됐습니다.</b> Keshav 슬라이드 50(1997)은 "쪼개고 다시 합칠 <b>수도 있다</b>", "Internet router도 ATM switch만큼 비용 효율적일 <b>수 있을지 모른다</b>"고 적습니다. Kurose 강의(2020)는 같은 방법을 router가 병렬 fabric을 쓰는 <b>보통의 방식</b>으로 적습니다. ATM의 cell은 망에서는 사라졌지만 router의 안쪽에 남은 셈입니다(이 대비는 이 노트의 풀이).</p>
<p>Batcher-Banyan(정렬 network)은 Kurose와 MIT의 강의 자료에 나오지 않습니다. Keshav 슬라이드에서 봐야 합니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 4.2의 "Switching via interconnection network" 한 장("fragment datagram into fixed length cells on entry … reassemble datagram at exit")을 읽고 적었습니다. 영상은 보지 못했습니다.' });
o += lte([`LTE의 RLC가 같은 일을 무선 구간에서 합니다. 위에서 온 packet을 그때그때 주어진 크기에 맞춰 <b>나누거나 이어 붙이고</b>, 받는 쪽에서 다시 맞춥니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a>`, `여러 길로 나눠 보내면 순서가 뒤바뀐다는 것(슬라이드 45)은 LTE에서도 같습니다. HARQ 프로세스 여럿이 나란히 돌아 PDU의 순서가 섞이므로 RLC가 다시 맞춥니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-3">📡 무선 5.3절 Reordering</a>`, `크게 묶을지 잘게 쪼갤지의 맞바꿈은 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절 Pipelining과 Batching</a>`]);

/* ---------------- 8.10 ---------------- */
o += h2('s8-10', '8.10', 'Buffering ① — Input Queueing과 Head-of-Line Blocking');
o += book(52, '슬라이드 52–54', `<p><b>Buffering (슬라이드 52).</b> 모든 packet switch는 들어오는 속도와 처리하는 속도를 맞추려고 buffer가 필요합니다. 없으면 packet을 많이 잃습니다. 어디에 둘까요? <b>input, fabric 안, output, 공유(shared)</b>의 넷입니다.</p>
<p><b>Input queueing (슬라이드 53).</b> buffer를 input에 둡니다.</p>
<ul>
  <li>buffer나 trunk가 <b>빨라질 필요가 없습니다</b>(output queued switch와 다른 점).</li>
  <li><b>arbiter</b>가 필요합니다.</li>
  <li>문제는 <b>head of line(HOL) blocking</b>입니다. packet이 무작위로 흩어져 있을 때 utilization이 많아야 <b>58.6%</b>입니다. hot spot이 있으면 더 나쁩니다.</li>
</ul>
<p><b>HOL blocking을 다루는 방법 (슬라이드 54).</b> input마다 <b>output별 queue</b>를 둡니다. 이제 arbiter가 output port마다 input port 하나를 골라야 합니다. 어떻게 고를까요? <b>Parallel Iterated Matching</b>입니다.</p>
<ol>
  <li>input들이 arbiter에게 관심 있는 output을 알립니다.</li>
  <li>output이 input 하나를 고릅니다(grant).</li>
  <li>어떤 input은 grant를 여럿 받고, 어떤 input은 하나도 못 받습니다.</li>
  <li>grant가 둘 이상이면 input이 <b>무작위로</b> 하나를 골라 output에 알립니다.</li>
  <li>진 input과 output은 다시 시도합니다.</li>
</ol>
<p>DEC Autonet 2 switch가 이 방법을 썼습니다.</p>`);
o += why({ t: '앞사람 때문에 갈 수 있는 사람도 못 간다', q: 'output 2는 비어 있는데, 왜 output 2로 가려는 packet이 나가지 못할까?',
 h: `<p>input queue는 <b>한 줄</b>입니다(FIFO). 맨 앞 packet이 output 1을 원하는데 output 1을 이번에는 다른 input이 차지했다고 합시다. 맨 앞 packet은 기다립니다. 그 뒤에 있는 packet은 output 2로 가려 하고 output 2는 <b>놀고 있습니다</b>. 하지만 앞 packet을 넘어갈 수 없습니다. 막힌 것은 맨 앞 하나인데 줄 전체가 섭니다.</p>
<p>고치는 방법은 줄을 <b>output마다 따로</b> 세우는 것입니다. 그러면 output 1로 가는 줄이 막혀도 output 2로 가는 줄의 맨 앞은 나갈 수 있습니다. 그 대신 문제가 바뀝니다. 한 input이 여러 output에 낼 packet을 함께 들고 있으므로, "이번 차례에 <b>어느 input이 어느 output에</b> 보낼까"를 한꺼번에 짝지어야 합니다. 이것이 arbiter의 일이고, Parallel Iterated Matching은 그 짝짓기를 "요청, 허락, 수락"으로 여러 번 되풀이해 푸는 방법입니다.</p>`,
 fig: fig(250, [T(20, 22, '줄 하나일 때와 output마다 줄을 세울 때', { w: 1 }), T(20, 50, '한 줄 (FIFO)', { s: 12, c: 'r', w: 1 }), ...[0, 1].map(r => ln(40, 78 + r * 44, 230, 78 + r * 44, C.z, 2)), cell(184, 66, 40, 24, 'o', '→1'), cell(184, 110, 40, 24, 'o', '→1'), cell(138, 110, 40, 24, 'g', '→2'), B(244, 56, 70, 90, 'k', ['fabric'], { s: 11.5 }), A(316, 78, 372, 78, 'o'), T(330, 70, 'out 1', { s: 10.5, c: 'k' }), ln(316, 122, 372, 122, C.z, 2, ' stroke-dasharray="4 4"'), T(330, 140, 'out 2 (놀고 있음)', { s: 10.5, c: 'r', w: 1 }),
  `<rect x="180" y="106" width="48" height="32" rx="5" fill="none" stroke="${C.r}" stroke-width="2.5">${an('opacity', '1;0.2;1', 2)}</rect>`, M(180, 166, '아랫줄 맨 앞(→1)이 졌습니다. 그 뒤의 →2도 함께 섭니다', { s: 11.5, c: 'r', w: 1 }),
  T(430, 50, 'output마다 따로', { s: 12, c: 'g', w: 1 }), ...[0, 1].flatMap(r => [ln(440, 72 + r * 50, 560, 72 + r * 50, C.z, 1.5), ln(440, 92 + r * 50, 560, 92 + r * 50, C.z, 1.5)]), cell(516, 62, 40, 20, 'o', '→1'), cell(516, 112, 40, 20, 'o', '→1'), B(574, 56, 60, 100, 'k', ['fabric'], { s: 11.5 }), A(636, 78, 700, 78, 'o'), A(636, 132, 700, 132, 'g'),
  `<rect x="516" y="132" width="40" height="20" rx="3" fill="${C.g}" opacity="0.85">${an('x', '516;516;700;700', 6, '0;0.3;0.7;1')}</rect>`, M(580, 182, '→2는 제 줄의 맨 앞이라 바로 나갑니다', { s: 11.5, c: 'g', w: 1 }), M(380, 226, '한 줄일 때 utilization은 많아야 58.6% (슬라이드 53)', { s: 12, c: 'n', w: 1 })], '왼쪽의 깜박이는 테가 막힌 맨 앞입니다. 오른쪽에서는 초록 packet이 제 줄에서 바로 나갑니다.', true),
 think: ['output별 queue를 두면 input마다 queue가 N개, 모두 N²개가 됩니다. 8.4절의 crossbar가 N² crosspoint 때문에 비판받은 것과 무엇이 다를까요?', 'Parallel Iterated Matching에서 input이 grant 여럿 가운데 하나를 "무작위로" 고르는 까닭은 무엇일까요? 늘 번호가 작은 쪽을 고르면 어떻게 될까요?'],
 basis: `HOL blocking과 58.6%는 ${sd(53)}에, output별 queue와 Parallel Iterated Matching의 순서는 ${sd(54)}에 있습니다. 예로 든 packet의 배치와 "문제가 짝짓기로 바뀐다"는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'utilization을 내주고 빠른 buffer를 피한다', lack: '<b>buffer와 trunk의 속도</b>. output에 buffer를 두면 trunk보다 훨씬 빨리 돌아야 합니다(8.11절)', spare: 'fabric의 여유와 arbiter를 돌릴 계산 능력', tech: 'buffer를 input에 둡니다. input 하나에는 한 번에 packet 하나만 들어오므로 buffer가 line 속도면 됩니다.', ne: 3, paid: '<b>HOL blocking</b>으로 utilization이 많아야 58.6%입니다. 이것을 고치면 output별 queue와 짝짓기 계산이 새 값이 됩니다',
 g: [['lack', 'buffer에 필요한 속도', 90, 20], ['spare', 'arbiter의 계산', 5, 55], ['paid', '놀고 있는 output', 5, 40]], note: 'output queueing → input queueing. 길이는 예시입니다.',
 h: 'buffer를 어디에 두느냐는 "어느 부품이 빨라야 하는가"를 고르는 일입니다. input에 두면 memory는 느려도 되지만 fabric이 논다. output에 두면 fabric은 꽉 차게 일하지만 memory가 빨라야 한다. bottleneck을 없애는 것이 아니라 <b>견딜 만한 곳으로 옮기는</b> 선택입니다.',
 basis: `input queueing에 speedup이 필요 없다는 것과 HOL blocking은 ${sd(53)}에, output buffer가 trunk보다 훨씬 빨라야 한다는 것은 ${sd(55)}에 있습니다. 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('한 줄 서기와 창구별 줄 서기', `<p>하역장에 상자가 <b>한 줄</b>로 서 있습니다. 맨 앞 상자는 부산행인데 부산 상차장이 지금 바쁩니다. 그 뒤의 상자는 광주행이고 광주 상차장은 <b>텅 비었습니다</b>. 하지만 줄이 하나라 앞 상자를 넘어갈 수 없습니다. 그래서 하역장마다 <b>행선지별 줄</b>을 따로 세웁니다. 이제는 조정하는 사람이 필요합니다. "이번에는 1번 하역장이 광주로, 2번 하역장이 부산으로"처럼 짝을 정해 줘야 합니다.</p>
${fig(150, [B(40, 40, 300, 70, 'r', [], {}), M(190, 58, '한 줄', { s: 12, c: 'r', w: 1 }), cell(260, 70, 60, 26, 'o', '부산'), cell(194, 70, 60, 26, 'g', '광주'), cell(128, 70, 60, 26, 'o', '부산'), M(290, 126, '막힘', { s: 11.5, c: 'r', w: 1 }), B(420, 40, 300, 70, 'g', [], {}), M(570, 56, '행선지별 줄', { s: 12, c: 'g', w: 1 }), cell(560, 62, 60, 20, 'o', '부산'), cell(494, 62, 60, 20, 'o', '부산'), `<rect x="560" y="86" width="60" height="20" rx="3" fill="${C.g}" opacity="0.85">${an('x', '560;560;720;720', 5, '0;0.3;0.8;1')}${an('opacity', '0.85;0.85;0;0', 5, '0;0.7;0.8;1')}</rect>`, M(570, 126, '광주 줄은 바로 나감', { s: 11.5, c: 'g', w: 1 })], '오른쪽에서 초록 상자가 제 줄에서 바로 나갑니다.', true)}`);
o += video({ t: 'HOL blocking을 그림 두 장으로', k: [['4.2', "What's Inside a Router?", KV, 'fabric이 input port들을 합친 것보다 느리면 input에 queue가 생긴다고 시작합니다. 그림 둘을 나란히 놓습니다. 첫 그림에서 빨간 datagram 둘이 같은 output을 원해 하나만 건너갑니다. <b>packet 하나의 시간 뒤</b>, 막힌 빨간 것 뒤에 있던 초록 datagram이 HOL blocking을 겪습니다.']],
 h: `<p><b>Kurose는 현상을, Keshav는 처방을.</b> Kurose 강의는 HOL blocking이 <b>무엇인지</b>를 색깔 있는 그림으로 또렷하게 보이고 거기서 멈춥니다. Keshav 슬라이드는 그림 대신 숫자(58.6%)를 주고, 처방(output별 queue, Parallel Iterated Matching)까지 갑니다. 개념을 처음 잡을 때는 Kurose의 그림이, 어떻게 고치는지는 Keshav가 낫습니다.</p>
<p>MIT 6.033은 switch 안쪽의 buffer 배치를 다루지 않습니다.</p>`,
 basis: 'Kurose는 강의 슬라이드 4.2의 "Input port queuing" 한 장을 읽고 적었습니다. 영상은 보지 못했습니다.' });
o += lte([`"보낼 것이 있다고 알리고, 허락을 받고, 보낸다"는 LTE uplink의 기본 흐름이기도 합니다. 단말이 SR과 BSR로 알리면 기지국의 scheduler가 grant를 줍니다. arbiter가 기지국 안에 있는 셈입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`, `같은 "요청하고 허락받기"가 여럿이 매체를 나눠 쓰는 문제로 나온 것이 7장의 reservation입니다. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-7">🧭 7.7절</a>`, `무작위로 골라 짝짓기의 쏠림을 푸는 것은 6장의 randomization입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-9">🧭 6.9절</a>`]);

/* ---------------- 8.11 ---------------- */
o += h2('s8-11', '8.11', 'Buffering ② — Output, Shared Memory, 그리고 Fabric 안');
o += book(55, '슬라이드 55–59', `<table>
  <tr><th>buffer의 자리</th><th>좋은 점</th><th>값</th></tr>
  <tr><td><b>output queueing</b> (55)</td><td>HOL blocking이 없음</td><td>output buffer가 <b>trunk 속도보다 훨씬 빨리</b> 돌아야 함</td></tr>
  <tr><td><b>shared memory</b> (56)</td><td>packet은 memory에 두고 <b>header만</b> output port로 보냄</td><td>multiported memory를 읽고 쓰는 시간이 bottleneck. 큰 switch로는 안 커짐. multistage switch의 부품으로는 쓸 수 있음</td></tr>
  <tr><td><b>buffered fabric</b> (58)</td><td>switch element마다 buffer. speedup이 <b>fan-in만큼만</b> 필요. 하드웨어 backpressure로 buffer가 덜 듦</td><td>비쌈(단일 chip switch가 아니면). scheduling이 어려움</td></tr>
  <tr><td><b>hybrid</b> (59)</td><td>buffer를 여러 곳에 둠</td><td>분석하고 관리하기 어려움. 하지만 <b>실제로는 흔함</b></td></tr>
</table>
<p><b>Knockout principle (슬라이드 55).</b> output queueing의 값을 줄이는 방법입니다. input N개가 <b>모두</b> 같은 output으로 가는 packet을 가질 일은 거의 없습니다. 그러니 넘치는 packet은 버리되, loss가 input들 사이에 <b>고르게</b> 나뉘게 합니다.</p>
<p><b>Datapath (슬라이드 57).</b> shared memory를 영리하게 설계한 예입니다. 읽기와 쓰기를 <b>넓게</b>(여러 bit를 한꺼번에) 해서 비용을 줄였습니다. 슬라이드는 부품 값 50달러로 1.2 Gbps switch를 만들었다고 적습니다.</p>`);
o += why({ t: 'output buffer는 왜 trunk보다 빨라야 하나', q: 'output trunk는 한 번에 packet 하나만 내보내는데, 그 앞의 buffer는 왜 그보다 훨씬 빨라야 할까?',
 h: `<p>output에만 buffer가 있다는 것은 input에서 기다릴 곳이 없다는 뜻입니다. 들어온 packet은 <b>바로</b> fabric을 건너 output buffer에 닿아야 합니다. 최악의 순간에는 input N개가 <b>모두 같은 output</b>을 향한 packet을 들고 옵니다. packet 하나의 시간 안에 그 output buffer는 <b>N개를 받아 적어야</b> 합니다. trunk로 내보내는 것은 그사이 하나뿐입니다.</p>
<p>그래서 output buffer(와 fabric)는 line 속도의 N배로 돌아야 합니다. N이 커지면 8.3절의 TSI와 같은 벽에 닿습니다. knockout은 여기서 내기를 겁니다. N개가 한꺼번에 몰리는 일은 거의 없으니, 한 번에 <b>몇 개만</b> 받을 수 있게 만들고 그보다 많이 오면 버립니다. 최악에 맞춰 만들지 않고 <b>흔한 경우에 맞춰</b> 만든 것입니다.</p>`,
 fig: fig(250, [T(20, 22, '한순간에 넷이 한 출구로', { w: 1 }), ...[0, 1, 2, 3].map(i => ln(40, 66 + i * 34, 250, 66 + i * 34, C.z, 2) + T(40, 58 + i * 34, 'in ' + (i + 1), { s: 10.5, c: 'k' })), B(260, 50, 90, 136, 'k', ['fabric'], {}), B(470, 86, 150, 64, 'o', [], {}), M(545, 104, 'output buffer', { s: 11.5, c: 'o', w: 1 }), A(352, 118, 466, 118, 'k'), A(622, 118, 724, 118, 'g'), M(673, 108, 'trunk', { s: 10.5, c: 'k' }),
  ...[0, 1, 2, 3].map(i => `<rect x="60" y="${56 + i * 34}" width="36" height="20" rx="3" fill="${C.o}">${an('x', `60;210;${480 + i * 34};${480 + i * 34}`, 8, '0;0.25;0.45;1')}${an('y', `${56 + i * 34};${56 + i * 34};120;120`, 8, '0;0.25;0.45;1')}</rect>`),
  `<rect x="480" y="120" width="36" height="20" rx="3" fill="${C.g}" opacity="0">${an('x', '480;480;700', 8, '0;0.5;0.9')}${an('opacity', '0;0;1;1;0', 8, '0;0.48;0.5;0.88;0.9')}</rect>`,
  M(440, 174, '이 순간에 4개가 들어옴', { s: 11.5, c: 'r', w: 1 }), M(673, 174, '나가는 것은 1개', { s: 11.5, c: 'g', w: 1 }), M(380, 212, 'buffer는 packet 하나의 시간 안에 N번 써야 합니다. N배 빨라야 합니다', { s: 12, c: 'n', w: 1 }), M(380, 234, 'knockout: N개가 한꺼번에 오는 일은 드무니 몇 개만 받고 나머지는 버립니다', { s: 11.5, c: 'k' })], '주황 packet 넷이 한꺼번에 output buffer에 닿고, 초록 하나만 trunk로 나갑니다.', true),
 think: ['shared memory는 "header만 output port로 보낸다"고 했습니다. packet 본문을 옮기지 않으면 무엇이 절약될까요? 8.7절의 1세대 계산을 떠올려 보세요.', 'knockout에서 loss를 input들 사이에 "고르게" 나누는 까닭은 무엇일까요? 늘 같은 input의 packet이 버려지면 어떤 일이 생길까요?'],
 basis: `output buffer가 trunk보다 훨씬 빨라야 한다는 것은 ${sd(55)}에 "(why?)"와 함께 있습니다. N개가 한꺼번에 온다는 답은 <b>이 노트의 풀이</b>이고, knockout의 "모두가 같은 output을 향할 일은 드물다"는 ${sd(55)}에 있습니다.` });
o += trade({ t: '드문 loss를 내주고 빠른 buffer를 덜 쓴다', lack: '<b>output buffer의 속도</b>. 최악에 맞추면 line 속도의 N배가 필요합니다', spare: '아주 드문 loss를 견딜 여유. 위 계층이 다시 보낼 수 있습니다', tech: '한 번에 받을 수 있는 수를 N보다 작게 만들고, 넘치면 버리되 input들 사이에 고르게 나눕니다.', ne: 4, paid: '몰리는 순간에 <b>packet을 버립니다</b>. traffic이 한 output에 쏠리는 hot spot에서는 내기에서 집니다',
 g: [['lack', 'buffer에 필요한 속도', 95, 35], ['spare', '버려지는 packet', 0, 12], ['paid', 'hot spot에서의 loss', 0, 45]], note: '최악에 맞춘 output queueing → knockout. 길이는 예시입니다.',
 h: '"모두가 동시에 같은 것을 원하지는 않는다"에 기댄다는 점에서 8.4절의 multistage crossbar와 같은 내기이고, 6장의 statistical multiplexing입니다. 내기에 졌을 때 circuit switch는 call을 거절하고 packet switch는 packet을 버립니다.',
 basis: `knockout principle은 ${sd(55)}에 있습니다. statistical multiplexing과 잇고 multistage crossbar와 견준 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('상차장 앞 적재 공간', `<p>상자를 하역장에서 기다리게 하지 않고 곧바로 <b>상차장 앞</b>에 쌓기로 했습니다. 평소에는 잘 돌아갑니다. 그런데 모든 하역장에 <b>부산행 상자가 동시에</b> 들어오면, 부산 상차장 앞에서는 한순간에 상자 여러 개를 받아 쌓아야 합니다. 받는 직원이 여러 명분의 속도로 움직여야 합니다. 센터는 계산합니다. "모든 하역장이 동시에 부산행인 날은 거의 없다. 한 번에 넷까지만 받게 하자." 다섯째 상자는 돌려보냅니다.</p>
${fig(150, [...[0, 1, 2, 3, 4].map(i => cell(40 + i * 50, 30 + (i % 2) * 8, 42, 24, 'o', '부산')), A(300, 50, 396, 68, 'k'), B(400, 36, 170, 70, 'g', ['상차장 앞', '한 번에 넷까지'], { s: 12 }), A(572, 70, 660, 70, 'g'), M(690, 74, '트럭', { s: 11.5, c: 'k' }), `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.4;0.5;0.9;1')}${cell(310, 100, 60, 24, 'r', '다섯째')}${M(340, 140, '돌려보냄', { s: 11.5, c: 'r', w: 1 })}</g>`, M(540, 136, '드문 일에 맞춰 크게 짓지 않습니다', { s: 11.5, c: 'k' })], '다섯째 상자만 빨갛게 나타났다 사라집니다.', true)}`);
o += video({ t: 'buffer는 클수록 좋은가', k: [['4.2', "What's Inside a Router?", KV, 'output port queueing을 "정말 중요한 슬라이드"라고 적습니다. fabric에서 오는 속도가 link 속도를 넘으면 buffer가 필요하고, 그러면 두 결정이 따라옵니다. buffer가 찼을 때 무엇을 버릴까(<b>drop policy</b>), 쌓인 것 가운데 무엇을 먼저 보낼까(<b>scheduling</b>). 그리고 buffer 크기의 어림셈을 줍니다. 예전 규칙은 RTT × link 용량, 더 새로운 권고는 flow가 N개일 때 RTT × C / √N.']],
 m: [[9, 'Introduction to Networks', 'uKYAcK2JXo0', '7.1.3절', 12, 'buffer를 최악에 맞추면 왜 안 되는지를 설명합니다. 최악의 경우는 평균보다 몇 자릿수나 크고, 그만큼 buffer를 두어도 queue가 너무 길어져 기다리던 쪽이 포기한다는 것입니다.']],
 h: `<p><b>질문이 달라졌습니다.</b> Keshav 슬라이드는 buffer를 <b>어디에</b> 둘지를 묻고 속도(speedup)를 따집니다. Kurose 강의는 output에 둔다고 보고 <b>얼마나 크게</b> 둘지를 묻습니다. 그리고 너무 큰 buffer의 해를 적습니다. 지연이 늘고, 실시간 응용이 나빠지고, TCP의 반응이 둔해집니다. 집에서 쓰는 router에서 특히 그렇다고 합니다.</p>
<p>MIT 교재의 "최악에 맞추지 말라"는 Keshav의 knockout principle과 같은 판단입니다. 교재는 buffer의 <b>크기</b>에 대해, Keshav는 buffer의 <b>속도</b>에 대해 같은 말을 합니다.</p>
<p>Kurose가 이 자리에서 여는 scheduling(FCFS, priority, round robin, WFQ)은 Keshav에서는 9장입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Output port queuing", "How much buffering?", "Buffer Management" 네 장을, MIT는 교재 7.1.3절(${skp(12)}–13)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`output buffer에 쌓인 것 가운데 무엇을 먼저 내보낼지는 LTE 단말에서도 정해야 합니다. grant를 받으면 logical channel들의 queue를 우선순위와 보장 속도에 따라 채웁니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`, `buffer에 너무 오래 머문 packet을 버리는 것도 LTE에 있습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-6">📡 무선 5.6절 SDU Discard</a>`, `"최악이 아니라 흔한 경우에 맞춘다"는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절 Statistical Multiplexing</a>`]);

/* ---------------- 8.12 ---------------- */
o += h2('s8-12', '8.12', 'Multicast Switch — 하나를 받아 여럿으로');
o += book(61, '슬라이드 61–63', `<p><b>Multicasting (슬라이드 61).</b> 이것을 하드웨어로 하면 쓸모가 있습니다. port mapper가 output의 <b>목록</b>을 안다고 합시다. 들어온 packet을 그 output port들에 복사해야 합니다. 문제는 둘로 나뉩니다. <b>복사본을 만들어 나눠 주기</b>와 <b>복사본의 VCI 바꾸기</b>입니다.</p>
<p><b>복사본 만들기 (슬라이드 62).</b></p>
<table>
  <tr><th>방식</th><th>방법</th><th>맞는 fabric</th></tr>
  <tr><td><b>implicit</b></td><td>packet을 공유 bus에 올린 뒤 <b>output 여럿을 함께 켬</b></td><td>bus, ring, crossbar, broadcast 기반. Paris, Datapath switch</td></tr>
  <tr><td><b>explicit</b></td><td>switch element에서 packet을 복사. <b>copy network</b>를 씀. tag에 복사본의 수를 적고, element가 두 output 모두로 복사하면서 한쪽의 수를 줄임. output에서 복사본을 모음</td><td>부품으로 엮은 fabric</td></tr>
</table>
<p>두 방식 모두 <b>blocking 확률을 높입니다</b>.</p>
<p><b>Header translation (슬라이드 63).</b> 보통은 들어온 VCI를 나가는 VCI로 바꾸는 일을 input에서 해도 되고 output에서 해도 됩니다. multicast에서는 <b>output port에서</b> 하는 편이 쉽습니다. port mapping 표와 translation 표를 따로 둡니다. input은 VCI를 <b>output port의 집합</b>으로 바꾸고, output port가 VCI를 바꿔 끼웁니다. 그래서 packet마다 lookup을 <b>두 번</b> 합니다.</p>`);
o += why({ t: '번호 바꾸기를 output에서 하는 이유', q: '슬라이드는 multicast에서 translation이 output port에서 더 쉽다고 하고 "(why?)"라고 묻습니다. 왜일까?',
 h: `<p>VCI는 <b>link마다 따로</b> 붙는 번호입니다(8.5절). 같은 연결이라도 A로 나가는 link에서는 17번, B로 나가는 link에서는 42번일 수 있습니다. unicast에서는 나가는 link가 하나이므로 input에서 미리 바꿔 놓아도 됩니다.</p>
<p>multicast에서는 packet 하나가 output 셋으로 나가고, 셋의 VCI가 <b>모두 다릅니다</b>. input에서 바꾸려면 packet 하나에 번호 셋을 적어 보내거나, 복사본 셋을 input에서 미리 만들어 저마다 다른 번호를 붙여야 합니다. 그러면 fabric이 같은 packet을 세 번 날라야 합니다. output에서 바꾸면 fabric 안에서는 <b>같은 packet 하나</b>(또는 똑같은 복사본)가 다니고, 저마다의 번호는 <b>그 번호를 아는 곳</b>에서 마지막에 붙습니다. 정보가 있는 곳에서 결정하는 것입니다.</p>`,
 fig: fig(240, [T(20, 22, '하나가 들어와 셋으로, 번호는 나갈 때', { w: 1 }), cell(40, 104, 80, 26, 'b', 'VCI 9'), A(124, 117, 196, 117, 'k'), B(200, 80, 130, 74, 'k', ['input', '9 → {1, 3, 4}'], { s: 11.5 }), B(380, 60, 110, 114, 'o', ['fabric', '(복사)'], { s: 11.5 }), A(332, 117, 378, 117, 'k'),
  ...[[1, 17], [3, 42], [4, 8]].map(([p, v], i) => A(492, 80 + i * 37, 546, 66 + i * 50, 'k') + B(550, 48 + i * 50, 100, 36, 'g', ['output ' + p, '9 → ' + v], { s: 11 }) + `<g>${an('opacity', '0;0;1;1', 8, '0;0.6;0.7;1')}${cell(662, 54 + i * 50, 70, 24, 'g', 'VCI ' + v)}</g>`),
  ...[0, 1, 2].map(i => `<circle cx="80" cy="140" r="5" fill="${C.r}">${an('cx', '80;265;435;600;600', 8, '0;0.2;0.4;0.6;1')}${an('cy', `140;140;${96 + i * 20};${66 + i * 50};${66 + i * 50}`, 8, '0;0.2;0.4;0.6;1')}</circle>`),
  M(265, 176, '① 목록을 찾음', { s: 11.5, c: 'n', w: 1 }), M(600, 206, '② 저마다 번호를 바꿈', { s: 11.5, c: 'g', w: 1 }), M(380, 228, 'lookup이 두 번입니다 (슬라이드 63). 번호는 이 노트의 예입니다', { s: 11.5, c: 'k' })], '빨간 점 하나가 fabric에서 셋으로 갈라지고, output마다 다른 VCI가 붙습니다.', true),
 think: ['multicast가 "blocking 확률을 높인다"는 까닭을 8.8절의 Banyan으로 설명해 보세요. 복사본 하나하나가 길을 하나씩 차지합니다.', 'explicit 방식에서 tag의 "복사본 수"를 element가 한쪽만 줄이는 까닭은 무엇일까요? 양쪽 모두 줄이면 어떻게 될까요?'],
 basis: `두 방식과 "두 방식 모두 blocking을 높인다"는 ${sd(62)}에, output에서 바꾸는 편이 쉽다는 것과 lookup 두 번은 ${sd(63)}에 있습니다. 까닭의 설명은 <b>이 노트의 풀이</b>입니다. VCI가 link마다 붙는 번호라는 것은 ${sd(63)}의 "in-VCI to out-VCI translation"에 기댄 것입니다.` });
o += ana('같은 전단지를 여러 트럭에', `<p>본사가 보낸 <b>전단지 상자 하나</b>를 부산행, 광주행, 대전행 트럭 모두에 실어야 합니다. 센터는 상자를 복사해 세 상차장으로 보냅니다. 그런데 트럭마다 쓰는 <b>화물 번호</b>가 다릅니다. 부산 트럭에서는 17번, 광주 트럭에서는 42번입니다. 하역장 직원은 트럭들의 번호 체계를 다 알지 못합니다. 그래서 하역장에서는 "이 상자는 1, 3, 4번 상차장으로"만 정하고, 번호표는 <b>상차장 직원</b>이 붙입니다.</p>
${fig(150, [cell(40, 56, 90, 30, 'b', '전단지'), A(134, 71, 206, 71, 'k'), B(210, 46, 140, 50, 'k', ['하역장', '"1, 3, 4번으로"'], { s: 11.5 }), ...[['부산', 17], ['광주', 42], ['대전', 8]].map(([t, v], i) => A(352, 71, 446, 36 + i * 36, 'k') + B(450, 22 + i * 36, 130, 28, 'g', [t + ' 상차장'], { s: 11.5 }) + cell(600, 24 + i * 36, 100, 24, 'o', '번호표 ' + v)), dot('r', '85;280;515;650;650', '100;110;130;130;130', 7, '0;0.25;0.55;0.8;1', 5), M(250, 138, '번호표는 그 번호를 아는 사람이 붙입니다', { s: 11.5, c: 'k' })], '상자가 하역장에서 상차장으로 가고, 번호표는 상차장에서 붙습니다.', true)}`);
o += novideo(`이 절에 맞는 강의 영상은 <b>없습니다</b>. Kurose의 강의 목록과 MIT 교재 7장에 multicast를 switch 안에서 처리하는 내용은 없습니다. 망 수준의 multicast routing은 이 노트의 <a class="xlink to-neteng" href="ch11-routing.html#s11-10">🧭 11.10절</a>, <a class="xlink to-neteng" href="ch11-routing.html#s11-11">🧭 11.11절</a>에 있습니다.<br><span class="basis"><b>근거</b>: Kurose 강의 슬라이드 4.2 전체와 MIT 교재 7장의 차례를 확인했습니다.</span>`);
o += lte([`LTE의 방송 서비스(MBMS)는 한 번 보낸 것을 여럿이 받게 한다는 같은 목표를 무선 구간에서 풉니다. <a class="xlink to-radio" href="../radio/ch07-overview.html#s7-4">📡 무선 7.4절</a>`, `"link마다 따로 붙는 짧은 번호"는 LTE에도 있습니다. MAC의 LCID는 그 단말과 기지국 사이에서만 뜻이 있습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절</a>`]);
export const PC = o;
