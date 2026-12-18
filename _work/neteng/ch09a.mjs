import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const KV = ['NfHR94JAO-s', 'zfzzz9KQOog'];

/* ---------------- 9.1 ---------------- */
o += h2('s9-1', '9.1', 'Scheduling이란 — "다음은 누구?"');
o += book(3, '슬라이드 3–8', `<p><b>Scheduling (슬라이드 3).</b> 나눠 쓰면 언제나 다툼(contention)이 생깁니다. <b>scheduling discipline</b>은 그 다툼을 풉니다. 물음은 하나입니다. <b>다음은 누구?</b> 이것이 자원을 공평하게 나누고 성능을 보장하는 열쇠입니다.</p>
<p><b>하는 일 (슬라이드 4).</b> 둘입니다. <b>서비스 순서</b>를 정하고, 서비스 요청의 <b>queue를 관리</b>합니다. 예: web server를 기다리는 query들. discipline은 순서를 정하고, 어떤 query를 <b>무시할지</b>도 정합니다.</p>
<p><b>어디에서 (슬라이드 5).</b> 다툼이 생길 수 있는 <b>모든 곳</b>, protocol stack의 <b>모든 계층</b>입니다. 보통은 network 계층, switch의 <b>output queue</b>에서 공부합니다.</p>
<p><b>왜 필요한가 (슬라이드 7).</b> 앞으로의 응용이 필요로 하기 때문입니다. 두 종류를 내다봅니다.</p>
<table>
  <tr><th>종류</th><th>성질</th><th>예</th></tr>
  <tr><td><b>best-effort</b></td><td>adaptive, non-real time</td><td>email, 일부 file transfer</td></tr>
  <tr><td><b>guaranteed service</b></td><td>non-adaptive, real time</td><td>packet voice, interactive video, 주식 시세</td></tr>
</table>
<p><b>무엇을 할 수 있나 (슬라이드 8).</b> 사용자마다 <b>다른 quality of service</b>를 줄 수 있습니다. 슬라이드의 예는 비행기 탑승을 기다리는 승객입니다. 먼저 타는 사람은 덜 기다리고, 자리가 없어 밀려난 사람은 "loss"입니다. scheduling discipline은 <b>bandwidth, delay, loss</b>를 나눠 줄 수 있고, 망이 얼마나 <b>공평한지</b>도 정합니다.</p>`);
o += why({ t: '순서만 바꿨는데 왜 품질이 달라지나', q: 'link가 나르는 bit의 총량은 같은데, 내보내는 순서를 바꾸는 것만으로 어떻게 서비스의 품질을 나눠 줄 수 있을까?',
 h: `<p>link가 한가하면 순서는 아무 뜻이 없습니다. 오는 대로 나갑니다. 순서가 뜻을 갖는 것은 <b>queue가 생겼을 때</b>뿐입니다. 그때 줄에 선 packet들이 기다리는 시간의 <b>합</b>은 순서를 어떻게 하든 크게 달라지지 않습니다. 달라지는 것은 그 기다림을 <b>누가 지는가</b>입니다.</p>
<p>그래서 scheduling은 자원을 만들어 내지 않고 <b>기다림을 나눠 줍니다</b>. 음성 packet을 앞에 세우면 음성의 지연이 줄고 그만큼 file의 지연이 늡니다. 줄이 넘치면 누군가는 버려지는데, 누구를 버릴지도 같은 결정입니다. 슬라이드 4가 scheduling의 일을 "순서 정하기"와 "queue 관리(누구를 무시할까)" 둘로 적은 까닭입니다. bandwidth, delay, loss 세 가지가 모두 이 두 결정에서 나옵니다.</p>`,
 fig: fig(240, [T(20, 22, '같은 네 packet, 다른 순서', { w: 1 }), T(20, 56, '온 순서대로', { s: 12, c: 'k', w: 1 }), ...['f', 'f', 'v', 'f'].map((t, i) => cell(150 + i * 96, 44, 88, 24, t === 'v' ? 'r' : 'b', t === 'v' ? '음성' : 'file ' + (i > 2 ? i : i + 1))), M(640, 60, '음성: 셋째로 나감', { s: 11.5, c: 'r', w: 1 }),
  T(20, 120, '음성 먼저', { s: 12, c: 'k', w: 1 }), ...['v', 'f', 'f', 'f'].map((t, i) => cell(150 + i * 96, 108, 88, 24, t === 'v' ? 'r' : 'b', t === 'v' ? '음성' : 'file ' + i)), M(640, 124, '음성: 첫째로 나감', { s: 11.5, c: 'g', w: 1 }),
  ln(150, 160, 534, 160, C.k, 1.5), ...[0, 1, 2, 3, 4].map(i => ln(150 + i * 96, 156, 150 + i * 96, 164, C.k, 1.5) + M(150 + i * 96, 180, String(i), { s: 11, c: 'k' })), M(580, 180, '시간', { s: 11, c: 'k' }),
  `<line x1="150" y1="38" x2="150" y2="150" stroke="${C.n}" stroke-width="2">${an('x1', '150;534', 6)}${an('x2', '150;534', 6)}</line>`, M(380, 212, 'link가 나른 양은 같습니다. 음성이 덜 기다린 만큼 file 두 개가 한 칸씩 더 기다렸습니다', { s: 11.5, c: 'k' }), M(380, 230, 'packet의 수와 길이는 이 노트의 예입니다', { s: 11, c: 'k' })], '세로선이 시간입니다. 위와 아래에서 link는 똑같이 네 칸을 씁니다.', true),
 think: ['슬라이드 5는 다툼이 "모든 계층"에서 생긴다고 합니다. 여러분의 컴퓨터에서 scheduling이 일어나는 곳을 셋만 들어 보세요.', 'best-effort 응용은 "adaptive"라고 했습니다. 지연이 늘면 스스로 맞추는 응용만 있다면 scheduling은 FCFS로 충분할까요?'],
 basis: `"who's next?"와 두 가지 일(순서, queue 관리)은 ${sd(3)}, ${sd(4)}에, bandwidth, delay, loss를 나눠 준다는 것은 ${sd(8)}에 있습니다. "기다림을 나눠 준다"는 설명은 <b>이 노트의 풀이</b>이고, 같은 생각이 Saltzer·Kaashoek 교재 7.6.1절(${skp(88)})에 있습니다("the best a management scheme can do is redistribute the total amount of delay").` });
o += ana('은행 창구의 번호표', `<p>은행에 창구는 하나인데 손님이 여럿입니다. 은행이 정할 것은 둘입니다. <b>누구를 먼저</b> 부를까, 대기석이 꽉 차면 <b>누구를 돌려보낼까</b>. 번호표 순서대로만 부르면 단순합니다. 하지만 1분이면 끝나는 손님이 30분짜리 손님 뒤에서 기다립니다. 급한 손님 창구를 따로 두면 그 손님은 빨라지고 나머지는 느려집니다. 창구 직원의 손은 그대로입니다. 바뀌는 것은 <b>누가 기다리는가</b>뿐입니다.</p>
${fig(150, [B(40, 44, 110, 56, 'k', ['창구', '(link)'], {}), ...[0, 1, 2, 3, 4].map(i => `<circle cx="${210 + i * 60}" cy="72" r="18" fill="${i === 2 ? '#fde8e4' : '#eef4fb'}" stroke="${i === 2 ? C.r : C.b}" stroke-width="2"/>` + M(210 + i * 60, 77, String(i + 1), { c: i === 2 ? 'r' : 'b', w: 1 })), `<path d="M330 50 Q270 10 200 46" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="5 4">${an('opacity', '0;1;1;0', 5)}</path>`, M(330, 118, '3번이 급한 손님', { s: 11.5, c: 'r', w: 1 }), B(540, 44, 190, 56, 'o', ['대기석이 꽉 차면', '누구를 돌려보내나'], { s: 12 }), M(380, 142, '순서를 정하는 일과 줄을 관리하는 일, 둘 다 scheduling입니다', { s: 11.5, c: 'k' })], '빨간 점선은 3번 손님이 앞으로 오는 길입니다.', true)}`);
o += video({ t: 'output port에서 하는 두 결정', k: [['4.2', "What's Inside a Router?", KV, 'output port의 buffer 그림에서 scheduling을 엽니다. packet scheduling을 "link로 <b>다음에 보낼 packet</b>을 정하는 것"이라고 하고 네 가지(FCFS, priority, round robin, weighted fair queueing)를 차례로 봅니다. 그 옆에 buffer management(무엇을 버리고 무엇에 표시할까)를 따로 놓습니다.']],
 m: [[13, 'Congestion Control', 'HxOA8HrVzPg', '7.6.1절', 86, 'queue를 "짧은 과부하를 앞뒤의 한가한 때와 <b>시간으로 평균</b>하는 장치"로 봅니다. 그리고 자원 관리의 한계를 한 줄로 적습니다. 붐비면 지연은 피할 수 없고, 관리 방법이 할 수 있는 최선은 <b>지연의 총량을 기다리는 사람들 사이에 다시 나누는 것</b>입니다.']],
 h: `<p><b>목표가 다릅니다.</b> Keshav는 scheduling으로 <b>사용자마다 다른 품질</b>을 주려 합니다(fairness, 성능 보장). MIT 교재는 훨씬 조심스럽습니다. 자원 관리의 첫째 목표는 <b>congestion collapse를 피하는 것</b>이고, "누가 기다릴지에 대한 정책"은 정의하기도 이루기도 어렵다고 적습니다. 모두를 똑같이 실망시키는 것보다 몇 명을 잘 대접하고 나머지를 돌려보내는 편이 전체 만족이 높을 수 있다는 말도 덧붙입니다.</p>
<p>Kurose는 그 사이에 있습니다. 네 가지 discipline을 담담하게 소개하고, 끝에 <b>network neutrality</b>를 붙입니다. "누구를 먼저 보낼까"가 기술의 문제이면서 사회와 법의 문제라는 것입니다. Keshav 슬라이드 8의 "망이 얼마나 공평한지를 정한다"가 23년 뒤에 닿은 곳입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Output port queuing", "Packet Scheduling", "Sidebar: Network Neutrality" 장들을, MIT는 교재 7.6.1절(${skp(86)}–88)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE는 이 두 종류를 bearer로 나눕니다. 속도를 보장하는 <b>GBR</b> bearer와 그렇지 않은 non-GBR bearer가 있고, bearer마다 QCI가 붙습니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절 QoS 구조</a>`, `LTE에서 "다음은 누구?"를 정하는 곳은 eNB의 MAC scheduler입니다. 1 ms마다 어느 단말에게 자원을 줄지 정합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`, `scheduling이 일어나는 자리인 output queue는 8장에서 봤습니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-11">🧭 8.11절</a>`]);

/* ---------------- 9.2 ---------------- */
o += h2('s9-2', '9.2', '요구 조건 ① — 구현의 쉬움과 Fairness');
o += book(10, '슬라이드 10–13', `<p><b>이상적인 scheduling discipline (슬라이드 10).</b> 넷을 바랍니다. 구현하기 쉽고, 공평하고, <b>performance bound</b>를 주고, <b>admission control</b>(새 flow를 받아도 되는지의 결정)을 쉽게 해 줍니다.</p>
<p><b>1. 구현의 쉬움 (슬라이드 11).</b> discipline은 <b>몇 µs마다</b> 한 번씩 결정해야 합니다. 명령 몇 개나 하드웨어로 구현할 수 있어야 합니다. 하드웨어라면 결정적인 제약은 VLSI의 면적입니다. packet마다의 일은 활성 connection의 수에 대해 <b>선형보다 덜</b> 늘어야 합니다.</p>
<p><b>2. Fairness (슬라이드 12).</b> discipline은 자원을 나눠 줍니다. 나눔이 <b>max-min fairness</b>를 채우면 공평하다고 합니다. 직관은 이렇습니다.</p>
<ul>
  <li>connection마다 <b>원하는 것보다 많이 받지 않습니다</b>.</li>
  <li>남는 것이 있으면 <b>똑같이 나눕니다</b>.</li>
</ul>
<p>슬라이드의 그림: 자원을 A, B, C에게 똑같이 나눴더니 A는 다 쓰지 못합니다. A의 남는 몫을 반씩 B와 C에게 옮깁니다. B는 채워지고, C는 그래도 채워지지 않은 요구(unsatisfied demand)가 남습니다.</p>
${note('슬라이드의 글자는 "min-max fairness"이고, 뒤의 슬라이드 57은 "max-min fair"라고 씁니다. 같은 것을 가리킵니다. 가장 적게 받는 쪽의 몫(min)을 가장 크게(max) 하는 나눔이라는 뜻이어서 이 노트는 max-min으로 씁니다.')}
<p><b>Fairness가 주는 것 (슬라이드 13).</b> 직관적으로 좋은 생각일 뿐 아니라 <b>protection</b>을 줍니다. traffic을 독차지하려는 쪽이 남을 덮치지 못합니다. 많이 쓰는 사용자 둘레에 저절로 방화벽이 생깁니다. 하지만 fairness는 <b>전체의 목표</b>이고 scheduling은 <b>국지적</b>입니다. 끝점마다 자기 flow를 가장 작은 공평한 몫으로 묶어야 합니다. 변화와 지연 때문에 전체의 fairness는 끝내 이루지 못할 수도 있습니다.</p>`);
o += why({ t: '똑같이 나누면 공평한가', q: '10을 세 connection에게 3.33씩 나누면 가장 단순한데, 왜 그것을 "공평"이라고 하지 않고 max-min이라는 규칙을 따로 만들었을까?',
 h: `<p>원하는 양이 다르기 때문입니다. A가 2만 원한다면 3.33을 줘도 1.33은 <b>아무도 쓰지 않고 버려집니다</b>. 그동안 8을 원하는 C는 모자랍니다. 똑같이 나누는 것은 공평해 보이지만 자원을 낭비합니다.</p>
<p>반대로 "원하는 만큼 비례해서" 나누면, 많이 달라는 쪽이 많이 받습니다. 그러면 모두가 <b>실제보다 많이 달라고</b> 하게 됩니다. max-min은 둘 사이에 있습니다. 작은 요구부터 채워 주고, 남는 것을 아직 모자란 쪽들이 다시 똑같이 나눕니다. 결과에는 성질이 하나 있습니다. <b>내 몫을 늘리려면 나보다 적게 받는 누군가의 몫을 줄여야만 합니다.</b> 많이 달라고 외쳐도 얻는 것이 없습니다. 이것이 슬라이드 13의 protection입니다.</p>`,
 fig: fig(250, [T(20, 22, '용량 10, 요구는 A=2, B=4, C=8', { w: 1 }), ...['A', 'B', 'C'].flatMap((n, i) => { const x = 150 + i * 190, want = [2, 4, 8][i], h1 = 3.33 * 18, hf = [2, 4, 4][i] * 18; return [`<rect x="${x}" y="${210 - want * 18}" width="70" height="${want * 18}" rx="4" fill="none" stroke="${C.k}" stroke-width="1.5" stroke-dasharray="5 4"/>`, `<rect x="${x}" y="${210 - h1}" width="70" height="${h1}" rx="4" fill="${C['bog'[i]]}" opacity="0.8">${an('height', `${h1};${h1};${hf};${hf}`, 8, '0;0.35;0.6;1')}${an('y', `${210 - h1};${210 - h1};${210 - hf};${210 - hf}`, 8, '0;0.35;0.6;1')}</rect>`, M(x + 35, 230, n + ' (요구 ' + want + ')', { s: 12, c: 'n', w: 1 })]; }),
  ln(120, 210, 660, 210, C.k, 1.5), `<g>${an('opacity', '1;1;0;0', 8, '0;0.35;0.45;1')}${T(20, 60, '① 똑같이 3.33씩', { s: 12, c: 'k', w: 1 })}${T(20, 80, 'A는 1.33이 남음', { s: 11.5, c: 'r' })}</g>`, `<g>${an('opacity', '0;0;1;1', 8, '0;0.5;0.6;1')}${T(20, 60, '② 남는 1.33을', { s: 12, c: 'k', w: 1 })}${T(20, 80, 'B, C가 반씩', { s: 11.5, c: 'g' })}${T(20, 110, '결과: 2, 4, 4', { s: 12.5, c: 'n', w: 1 })}${T(20, 130, 'C는 4가 모자람', { s: 11.5, c: 'r' })}</g>`,
  T(630, 60, '점선 = 원하는 양', { s: 11, c: 'k' }), T(630, 78, '색 = 받는 양', { s: 11, c: 'k' })], '처음에는 셋이 같은 높이입니다. A의 남는 몫이 B와 C로 옮겨 갑니다. 숫자는 이 노트의 예입니다.', true),
 think: ['슬라이드 13은 "fairness는 전체의 목표인데 scheduling은 국지적"이라고 합니다. 길 위의 router 세 곳이 저마다 max-min으로 나누면 끝에서 끝까지도 max-min이 될까요?', '"connection마다 공평하게"라면, 한 사용자가 connection을 열 개 열면 어떻게 될까요? 공평의 단위를 무엇으로 해야 할까요?'],
 basis: `max-min의 두 직관과 그림(남는 몫의 반을 옮김, unsatisfied demand)은 ${sd(12)}에, protection은 ${sd(13)}에 있습니다. 숫자 예와 "많이 달라고 해도 얻는 것이 없다"는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += ana('피자 나누기', `<p>피자 열 조각을 셋이 나눕니다. 똑같이 나누면 세 조각 남짓입니다. 그런데 첫째는 <b>두 조각이면 배가 부릅니다</b>. 남긴 한 조각 남짓을 버릴 까닭이 없습니다. 둘째와 셋째가 반씩 가져갑니다. 둘째는 네 조각으로 배가 차고, 셋째는 네 조각을 받았지만 여덟 조각을 먹고 싶었습니다. 셋째가 "나는 스무 조각 먹을 수 있어!"라고 외쳐도 <b>더 받지 못합니다</b>. 더 주려면 둘째의 것을 빼앗아야 하기 때문입니다.</p>
${fig(150, [...[[2, 'b', '첫째: 2 (배부름)'], [4, 'o', '둘째: 4 (배부름)'], [4, 'g', '셋째: 4 (모자람)']].flatMap(([n, c, t], k) => [...Array.from({ length: n }, (_, i) => `<path d="M${90 + k * 230 + i * 34} 90 l14 -44 l14 44 z" fill="${C[c]}" opacity="0.85"/>`), M(150 + k * 230, 116, t, { s: 12, c: 'n', w: 1 })]), `<g>${an('opacity', '0.2;1;0.2', 3)}${[0, 1, 2, 3].map(i => `<path d="M${686 + (i % 2) * 30} ${50 + Math.floor(i / 2) * 30} l8 -24 l8 24 z" fill="none" stroke="${C.r}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join('')}</g>`, M(380, 142, '점선 조각은 셋째가 더 원했지만 받지 못한 몫입니다', { s: 11.5, c: 'k' })], '깜박이는 점선이 채워지지 않은 요구입니다.', true)}`);
o += video({ t: 'fairness를 다르게 보는 두 강의', k: [['4.2', "What's Inside a Router?", KV, 'fairness라는 낱말을 정의하지 않고 지나갑니다. 대신 scheduling을 설명한 바로 뒤에 <b>network neutrality</b>를 놓습니다. ISP가 자원을 어떻게 나눠야 하는가는 packet scheduling과 buffer management가 기술적인 수단이고, 그 위에 사회적, 경제적 원칙과 법이 있다는 것입니다.']],
 m: [[13, 'Congestion Control', 'HxOA8HrVzPg', '7.6.4절', 93, '공평함이 왜 저절로 이루어지지 않는지를 <b>공유지의 비극</b>(tragedy of the commons)으로 설명합니다. 끝점마다 가장 빠르게 보내는 것이 자기에게는 이득이지만, 모두가 그러면 모두가 손해를 봅니다.']],
 h: `<p><b>Keshav만 정의합니다.</b> max-min fairness의 정의와 그것이 protection을 준다는 설명은 세 자료 가운데 Keshav에만 있습니다. MIT 교재는 <b>왜 protection이 필요한가</b>를 줍니다. 끝점은 협력할 까닭이 없고, 혼자 빨리 보내면 붐비는 router를 더 많이 차지합니다. Keshav 슬라이드 13의 "많이 쓰는 사용자 둘레에 방화벽을 세운다"는 이 문제에 대한 router 쪽의 답입니다. 끝점이 협력하지 않아도 scheduler가 몫을 지켜 줍니다.</p>
<p>MIT 교재는 끝점 쪽의 답(스스로 속도를 줄이기)을 택하고, router 쪽의 fair scheduling은 다루지 않습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Sidebar: Network Neutrality" 세 장을, MIT는 교재 7.6.4절 첫머리와 Sidebar 7.8(${skp(93)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 eNB scheduler도 같은 물음 앞에 섭니다. 늘 "지금 채널이 가장 좋은 단말"에게만 주면 cell 가장자리의 단말은 어떻게 될까요? 무선 6.4절이 효율과 공평함 사이의 이 물음을 던집니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`, `단말 안에서도 같은 문제가 있습니다. 우선순위가 높은 channel이 grant를 다 가져가면 낮은 channel이 굶습니다. LTE는 channel마다 최소한의 몫(PBR)을 먼저 채워 주는 규칙을 두었습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`]);

/* ---------------- 9.3 ---------------- */
o += h2('s9-3', '9.3', '요구 조건 ② — Performance Bound와 Admission Control');
o += book(14, '슬라이드 14–17', `<p><b>3. Performance bound (슬라이드 14).</b> 원하는 수준의 서비스를 얻는 방법입니다. <b>deterministic</b>일 수도 <b>statistical</b>일 수도 있습니다. 흔한 parameter는 넷입니다. <b>bandwidth, delay, delay-jitter, loss.</b></p>
<p><b>Bandwidth (슬라이드 15).</b> 미리 정한 구간에서 잰 <b>최소 bandwidth</b>로 적습니다. 예: "1초가 넘는 구간에서 5 Mbps보다 큼". <b>구간이 없으면 뜻이 없습니다.</b> average(sustained) rate의 bound일 수도 peak rate의 bound일 수도 있습니다. peak는 "작은" 구간에서 재고, average는 구간을 끝없이 늘릴 때 닿는 값입니다.</p>
<p><b>Delay와 delay-jitter (슬라이드 16).</b> <b>지연 분포 곡선</b>의 어떤 parameter에 대한 bound입니다. 슬라이드의 그림은 지연의 분포를 그리고 거기에 propagation delay(가장 짧은 지연), average delay, worst-case delay를 표시합니다. 가장 짧은 지연과 worst-case 사이의 폭이 <b>delay jitter</b>입니다.</p>
<p><b>4. Admission control의 쉬움 (슬라이드 17).</b> QoS를 주려면 admission control이 필요합니다. 과부하가 걸린 자원은 성능을 보장할 수 없기 때문입니다. 어떤 scheduling discipline을 고르느냐가 admission control 알고리즘이 얼마나 쉬운지에 영향을 줍니다.</p>`);
o += why({ t: '구간 없는 bandwidth는 왜 뜻이 없나', q: '"5 Mbps를 보장한다"는 약속은 그 자체로 분명해 보이는데, 슬라이드는 왜 구간이 없으면 뜻이 없다고 느낌표까지 붙였을까?',
 h: `<p>packet은 <b>덩어리로</b> 나갑니다. 아주 짧게 보면 link는 packet 하나를 통째로 보내는 중이거나 아예 안 보내는 중입니다. 1 µs 구간에서 재면 어느 connection의 속도는 link 전체이거나 0입니다. "언제나 5 Mbps"는 어떤 scheduler도 지킬 수 없습니다.</p>
<p>거꾸로 구간을 아주 길게 잡으면 약속이 헐거워집니다. "한 시간 평균 5 Mbps"는 59분을 굶기고 마지막 1분에 몰아줘도 지켜집니다. 화상 통화에는 쓸모가 없습니다. 그러니 구간의 길이가 곧 <b>얼마나 고르게</b> 주는가의 약속입니다. 짧을수록 고르고, 지키기 어렵고, 비쌉니다. delay와 jitter의 bound도 같은 이야기입니다. 평균이 아니라 <b>분포의 어디</b>를 묶는가를 말해야 약속이 됩니다.</p>`,
 fig: fig(240, [T(20, 22, '같은 평균, 다른 고르기', { w: 1 }), T(20, 62, '고르게', { s: 12, c: 'g', w: 1 }), ...Array.from({ length: 12 }, (_, i) => cell(110 + i * 48, 48, 22, 22, 'g', '')), T(20, 122, '몰아서', { s: 12, c: 'r', w: 1 }), ...Array.from({ length: 12 }, (_, i) => cell(446 + i * 20, 108, 18, 22, 'r', '')), ln(110, 150, 690, 150, C.k, 1.5),
  `<rect x="110" y="40" width="96" height="100" rx="4" fill="none" stroke="${C.b}" stroke-width="2.5">${an('x', '110;590;110', 8)}</rect>`, M(400, 172, '긴 구간으로 재면 둘 다 12개. 약속을 지킨 것입니다', { s: 11.5, c: 'k' }), M(400, 196, '파란 창(짧은 구간)으로 재면 아래는 대부분 0개입니다', { s: 12, c: 'b', w: 1 }), M(400, 224, '구간이 짧을수록 약속이 엄합니다', { s: 11.5, c: 'k' })], '파란 창이 좌우로 움직입니다. 창 안에 든 packet의 수가 그 구간의 bandwidth입니다. 그림은 이 노트의 예입니다.', true),
 think: ['deterministic bound와 statistical bound 가운데 어느 쪽이 자원을 더 많이 잡아 두게 될까요? 왜일까요?', '슬라이드 17은 discipline의 선택이 admission control의 쉬움에 영향을 준다고 합니다. FCFS에서 "새 flow를 받아도 기존 flow의 지연 bound가 지켜지는가"를 판단하려면 무엇을 알아야 할까요?'],
 basis: `구간이 없으면 뜻이 없다는 것과 peak, average의 뜻은 ${sd(15)}에, 지연 분포와 jitter는 ${sd(16)}에 있습니다. 까닭의 설명은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"30분 안에 불러 드립니다"', `<p>은행이 "평균 대기 10분"이라고 써 붙이면, 어떤 손님은 1분, 어떤 손님은 한 시간을 기다려도 거짓이 아닙니다. 약속이 되려면 <b>"누구든 30분 안에"</b>(worst-case)나 <b>"100명 가운데 95명은 15분 안에"</b>(statistical)처럼 분포의 어디를 묶는지 말해야 합니다. 그리고 그 약속을 지키려면 은행은 문 앞에서 <b>"지금은 더 받을 수 없습니다"</b>라고 할 수 있어야 합니다(admission control). 손님을 끝없이 받으면서 대기 시간을 약속할 수는 없습니다.</p>
${fig(150, [B(40, 40, 200, 64, 'k', ['"평균 10분"', '약속이 아님'], { s: 12 }), B(280, 40, 200, 64, 'g', ['"누구든 30분 안에"', 'deterministic bound'], { s: 12 }), B(520, 40, 200, 64, 'b', ['"95%는 15분 안에"', 'statistical bound'], { s: 12 }), `<g>${an('opacity', '0.3;1;0.3', 4)}${B(280, 112, 440, 26, 'r', ['지키려면: 문 앞에서 그만 받기 (admission control)'], { s: 11.5 })}</g>`], '아래 빨간 띠가 두 약속의 조건입니다.', true)}`);
o += video({ t: '약속의 종류와 jitter', k: [['4.1', 'Network Layer Overview', ['olbr3WZwrdU'], '망이 줄 수 있는 서비스를 예로 늘어놓습니다. datagram 하나에 대해서는 "전달 보장", "40 ms 안에 전달 보장". flow에 대해서는 "순서대로 전달", "최소 bandwidth 보장", "packet 간격의 변화 제한". 그리고 표 하나로 Internet의 best effort가 <b>이 가운데 아무것도 보장하지 않는다</b>는 것을 ATM의 서비스와 나란히 보입니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.8절', 84, 'jitter를 다룹니다. 실시간 응용에게는 bit 하나 틀리지 않는 것보다 <b>제때 오는 것</b>이 중요합니다. 처방은 받는 쪽에서 합니다. 도착한 것을 모두 <b>허용된 가장 나쁜 지연을 겪은 것처럼</b> 늦춰서 내놓습니다.']],
 h: `<p><b>누가 약속을 지키나.</b> Keshav는 bound를 <b>망(scheduler)이</b> 지키는 것으로 봅니다. Kurose 강의는 Internet이 그런 약속을 하지 않는다는 데서 출발하고, best effort가 "대부분의 시간에 충분히 좋은" 까닭을 듭니다(단순함, 넉넉한 용량, 응용 쪽의 적응). MIT 교재는 jitter를 <b>끝점이</b> 없애는 방법을 설명합니다. Keshav 슬라이드 23이 "delay-jitter는 끝점에서 없앨 수도 있다"고 한 그 방법입니다(9.4절).</p>
<p>Kurose 4.1의 서비스 표에는 ATM의 Constant Bit Rate, Available Bit Rate가 Internet 옆에 나란히 있습니다. Keshav가 ATM을 늘 Internet과 함께 놓는 방식과 같습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.1의 "Network service model" 세 장과 "Reflections on best-effort service" 한 장을, MIT는 교재 7.5.8절(${skp(84)}–85)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE는 bearer마다 QCI로 이런 parameter의 묶음을 가리킵니다. 음성용 bearer(QCI 1)와 기본 bearer(QCI 9)는 지연과 loss의 목표가 다릅니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절</a>`, `VoLTE 음성을 나르는 bearer는 GBR이고 QCI는 1입니다. 왜 음성에 따로 길을 주는지는 무선 8장에 있습니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-2-1">📡 무선 8.2.1절 IMS Profile</a>`]);

/* ---------------- 9.4 ---------------- */
o += h2('s9-4', '9.4', '기본 선택 ① — Priority, 그리고 일부러 쉬는 Scheduler');
o += book(19, '슬라이드 19–23', `<p><b>네 가지 기본 선택 (슬라이드 19).</b> ① priority level의 수, ② work-conserving인가 아닌가, ③ aggregation의 정도, ④ level 안에서의 서비스 순서.</p>
<p><b>1. Priority (슬라이드 20).</b> 어떤 level의 packet은 <b>더 높은 level에 packet이 없을 때만</b> 서비스받습니다(multilevel priority with exhaustive service). 가장 높은 level이 가장 짧은 지연을 얻습니다. <b>starvation을 조심해야 합니다.</b> 보통 priority level을 delay class에 맞춥니다. 슬라이드의 그림은 위에서부터 "low bandwidth urgent messages", "realtime", "non-realtime" 세 층입니다.</p>
<p><b>2. Work-conserving 대 non-work-conserving (슬라이드 21).</b> work-conserving discipline은 서비스를 기다리는 packet이 있으면 <b>절대 쉬지 않습니다</b>. 그런데 왜 굳이 쉬는 discipline을 생각할까요?</p>
<p><b>Non-work-conserving (슬라이드 22).</b> 핵심 생각은 packet을 <b>eligible해질 때까지 늦추는 것</b>입니다. delay-jitter가 줄고, 그래서 망에 필요한 buffer가 줄어듭니다. eligibility time을 정하는 방법은 둘입니다.</p>
<table>
  <tr><th>regulator</th><th>하는 일</th></tr>
  <tr><td><b>rate-jitter regulator</b></td><td>나가는 <b>최대 rate</b>를 묶음</td></tr>
  <tr><td><b>delay-jitter regulator</b></td><td>앞 hop에서 겪은 <b>들쭉날쭉한 지연을 보상</b>함</td></tr>
</table>
<p><b>정말 필요한가 (슬라이드 23).</b></p>
<ul>
  <li>delay-jitter는 끝점에서 없앨 수도 있습니다. 하지만 non-work-conserving은 switch의 buffer도 줄여 줍니다.</li>
  <li>평균 지연이 늘어납니다. playback 응용에는 문제가 아닙니다.</li>
  <li>bandwidth를 낭비합니다. 그 틈에 best-effort packet을 보내면 됩니다.</li>
  <li>규칙을 어기는 source를 <b>언제나</b> 벌줍니다. 둘 다 가질 수는 없습니다.</li>
  <li>결론: 그렇게 나쁘지 않습니다. 가장 큰 문제는 구현 비용일 것입니다.</li>
</ul>`);
o += why({ t: '보낼 것이 있는데 왜 쉬나', q: 'packet이 기다리고 있고 link가 비어 있는데 일부러 보내지 않는 것은 낭비처럼 보입니다. 무엇을 얻으려고 그럴까?',
 h: `<p>scheduler는 packet의 <b>간격</b>을 바꿉니다. 고르게 들어온 흐름도 queue에서 다른 flow 뒤에 섰다가 풀려나면 <b>뭉쳐서</b> 나갑니다. 다음 switch는 그 덩어리를 받을 buffer가 있어야 합니다. hop을 지날수록 뭉침이 커질 수 있고, 뒤쪽 switch일수록 더 큰 buffer가 필요합니다.</p>
<p>non-work-conserving scheduler는 일찍 온 packet을 <b>제 시각이 될 때까지 붙잡아</b> 원래의 간격을 되살립니다. 다음 hop은 고른 흐름을 받으므로 buffer가 조금만 있어도 됩니다. 끝에서 끝까지의 jitter도 작아집니다. 값은 평균 지연이 늘어난다는 것입니다. 녹화된 영상처럼 "늦어도 고르게만 오면 되는" 응용에게는 좋은 거래입니다. work-conserving은 <b>이 hop의 평균 지연</b>을 줄이고, non-work-conserving은 <b>뒤 hop들의 buffer와 jitter</b>를 줄입니다.</p>`,
 fig: fig(250, [T(20, 22, '고르게 들어와서 어떻게 나가나', { w: 1 }), T(20, 62, '들어옴', { s: 12, c: 'k', w: 1 }), ...[0, 1, 2, 3].map(i => cell(140 + i * 130, 48, 30, 22, 'b', '')), T(20, 122, 'work-conserving', { s: 12, c: 'r', w: 1 }), ...[0, 1, 2, 3].map(i => cell(420 + i * 34, 108, 30, 22, 'r', '')), M(620, 124, '뭉쳐서 나감', { s: 11.5, c: 'r', w: 1 }), `<rect x="170" y="104" width="240" height="30" rx="4" fill="#f4f6f9" stroke="${C.k}" stroke-dasharray="4 3"/>`, M(290, 124, '다른 flow가 먼저 나가는 동안 기다림', { s: 11, c: 'k' }),
  T(20, 182, 'non-work-conserving', { s: 12, c: 'g', w: 1 }), ...[0, 1, 2, 3].map(i => cell(260 + i * 130, 168, 30, 22, 'g', '')), M(380, 214, '늦춰서 원래 간격을 되살림. 평균 지연은 늘고 다음 hop의 buffer는 줆', { s: 11.5, c: 'g', w: 1 }),
  `<line x1="140" y1="40" x2="140" y2="196" stroke="${C.n}" stroke-width="2">${an('x1', '140;700', 8)}${an('x2', '140;700', 8)}</line>`, M(380, 238, '간격과 packet의 수는 이 노트의 예입니다', { s: 11, c: 'k' })], '세로선이 시간입니다. 가운데 줄은 넷이 붙어 나가고, 아랫줄은 늦지만 간격이 고릅니다.', true),
 think: ['슬라이드 23은 "규칙을 어기는 source를 언제나 벌준다. 둘 다 가질 수는 없다"고 합니다. 망이 한가할 때 약속보다 많이 보낸 source를 봐주면 무엇이 깨질까요?', 'priority에서 starvation을 막으려면 높은 level의 traffic에 무엇을 해 두어야 할까요? (9.10절의 regulator와 이어집니다)'],
 basis: `priority와 starvation은 ${sd(20)}에, 두 regulator와 "delay-jitter가 줄어 buffer가 줄어든다"는 ${sd(22)}에, 다섯 가지 저울질은 ${sd(23)}에 있습니다. hop을 지나며 뭉친다는 설명은 ${sd(21)}의 그림(두 switch를 지나는 flow)에 기댄 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '평균 지연을 내주고 고른 간격을 산다', lack: '뒤 hop의 <b>buffer</b>와 끝에서 끝까지의 <b>jitter</b>. 뭉친 흐름은 큰 buffer를 요구합니다', spare: '평균 지연의 여유. playback 응용은 조금 늦어도 됩니다', tech: 'packet을 eligible해질 때까지 붙잡아 둡니다. link가 비어 있어도 보내지 않습니다.', ne: 2, paid: '<b>평균 지연</b>이 늘고, 쉬는 동안 <b>bandwidth</b>가 비고(best-effort로 채울 수 있음), regulator를 만드는 <b>구현 비용</b>이 듭니다',
 g: [['lack', '뒤 hop에 필요한 buffer', 80, 25], ['spare', '평균 지연', 20, 55], ['paid', 'regulator의 구현 비용', 5, 60]], note: 'work-conserving → non-work-conserving. 길이는 예시입니다.',
 h: '6장의 말로 하면 <b>시간</b>(지연)을 내주고 <b>공간</b>(buffer)을 아낀 것입니다. 슬라이드 23의 마지막 줄이 값을 정직하게 적습니다. "그렇게 나쁘지 않다. 가장 큰 문제는 구현 비용일 것이다."',
 basis: `얻는 것과 치르는 값은 ${sd(22)}, ${sd(23)}에 있습니다. 시간과 공간의 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('우선 창구와 예약 시간', `<p>은행에 <b>우선 창구</b>가 있습니다. 급한 손님이 있으면 언제나 그쪽이 먼저입니다. 급한 손님이 끊이지 않으면 일반 손님은 하염없이 기다립니다(starvation). 한편 <b>예약 손님</b>은 2시 예약인데 1시 40분에 왔습니다. 창구가 비어 있어도 은행은 2시까지 기다리게 합니다. 야박해 보이지만 까닭이 있습니다. 예약 손님을 온 대로 받으면, 그다음에 들를 <b>세무서</b>에 사람들이 한꺼번에 몰립니다. 제시간에 맞춰 보내면 세무서는 의자를 적게 놓아도 됩니다.</p>
${fig(150, [B(40, 40, 150, 60, 'r', ['우선 창구', '있으면 언제나 먼저'], { s: 12 }), B(220, 40, 150, 60, 'k', ['일반 창구', '굶을 수 있음'], { s: 12 }), B(430, 40, 130, 60, 'g', ['예약 손님', '2시까지 대기'], { s: 12 }), A(562, 70, 610, 70, 'g'), B(614, 40, 110, 60, 'b', ['세무서', '의자 조금'], { s: 12 }), `<circle cx="495" cy="118" r="6" fill="${C.g}">${an('cx', '495;495;670;670', 6, '0;0.5;0.8;1')}</circle>`, M(280, 136, '왼쪽: priority', { s: 11.5, c: 'k' }), M(580, 136, '오른쪽: 일부러 기다렸다가 제시간에', { s: 11.5, c: 'k' })], '초록 점이 한동안 머물렀다가 제시간에 넘어갑니다.', true)}`);
o += video({ t: 'priority는 있고, 쉬는 scheduler는 없습니다', k: [['4.2', "What's Inside a Router?", KV, '<b>priority scheduling</b>을 그림으로 따라갑니다. 도착한 traffic을 header의 아무 field로나 분류해 class별 queue에 넣고, packet이 있는 가장 높은 priority의 queue에서 보냅니다. 같은 class 안에서는 FCFS입니다. packet 다섯 개가 도착하고 나가는 순서를 시간 축에 그려 보입니다.']],
 m: [[12, 'End-to-end Layer', 'Z2ENBilJWN0', '7.5.8절', 84, 'jitter를 <b>받는 끝점</b>에서 없애는 방법입니다. 도착한 segment를 일부러 늦춰 고른 간격으로 내놓습니다. Keshav의 delay-jitter regulator가 switch마다 하는 일을 끝에서 한 번에 하는 것입니다.']],
 h: `<p><b>Keshav에만 있는 것.</b> non-work-conserving discipline은 Kurose와 MIT의 강의 자료에 없습니다. Kurose가 다루는 네 가지(FCFS, priority, round robin, WFQ)는 모두 work-conserving입니다. Internet의 router가 실제로 그렇기 때문입니다(뒤 문장은 이 노트의 풀이).</p>
<p>MIT 교재의 7.5.8절과 Keshav 슬라이드 23을 나란히 읽으면 선택지가 보입니다. jitter를 <b>끝에서</b> 없애면 망은 단순하지만 망 안의 buffer는 줄지 않습니다. <b>hop마다</b> 없애면 buffer까지 줄지만 switch가 복잡해집니다. 교재는 앞쪽을, Keshav는 뒤쪽을 설명합니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Scheduling policies: priority" 한 장을, MIT는 교재 7.5.8절(${skp(84)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE 단말의 uplink는 priority와 starvation 방지를 함께 씁니다. logical channel을 우선순위대로 채우되, 먼저 channel마다 정해진 몫(PBR)까지만 채우고 남는 자리를 다시 우선순위대로 나눕니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`, `"일부러 정해진 때에만 보낸다"는 LTE에서 음성용 SPS로 나타납니다. 주기적으로 정해진 자리에서만 보냅니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4-2">📡 무선 6.4.2절</a>`, `시간과 공간은 6장이 꼽은 자원들입니다. 하나를 내주고 다른 하나를 삽니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-2">🧭 6.2절 자원과 제약</a>`]);
export const PA = o;
