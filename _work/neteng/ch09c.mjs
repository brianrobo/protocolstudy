import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const KV = ['NfHR94JAO-s', 'zfzzz9KQOog'];

/* ---------------- 9.9 ---------------- */
o += h2('s9-9', '9.9', 'Guaranteed ① — WFQ의 보장과 Parekh-Gallager 정리');
o += book(42, '슬라이드 42–46', `<p><b>Guaranteed-service connection의 scheduling (슬라이드 42).</b> best-effort에서는 목표가 fairness였습니다. guaranteed-service에서는 물음이 둘입니다. <b>어떤 성능 보장을 이룰 수 있나? admission control은 얼마나 쉬운가?</b></p>
<p><b>WFQ (슬라이드 43).</b> WFQ는 성능 보장도 줍니다.</p>
<ul>
  <li><b>bandwidth bound</b> = weight의 비 × link 용량. 예: weight가 1, 2, 7이고 link 용량이 10이면 connection들은 적어도 1, 2, 7씩 받습니다.</li>
  <li><b>end-to-end delay bound.</b> connection이 "너무 많이" 보내지 않는다고 가정합니다(아니면 packet이 queue에 갇힙니다). 정확히는 connection이 <b>leaky-bucket으로 규제</b>되어야 합니다. 구간 [t<sub>1</sub>, t<sub>2</sub>]에 보낸 bit 수 ≤ <b>ρ (t<sub>2</sub> − t<sub>1</sub>) + σ</b>.</li>
</ul>
<p><b>Parekh-Gallager 정리 (슬라이드 44).</b> connection이 지나는 길의 WFQ scheduler마다 weight를 받아서, 받는 bandwidth 가운데 <b>가장 작은 것이 g</b>라고 합시다. connection은 위의 leaky bucket (ρ, σ)으로 규제됩니다. scheduler K개를 지나고 k번째 scheduler의 속도는 r(k)입니다. 망에서 허용되는 가장 큰 packet은 P입니다. 그러면:</p>
<p style="text-align:center"><b>end-to-end delay ≤ σ / g + Σ<sub>k=1..K−1</sub> P / g + Σ<sub>k=1..K</sub> P / r(k)</b></p>
${note('PDF에서 글자를 뽑으면 ρ와 σ가 D와 F로 나옵니다(글꼴 문제). 슬라이드의 그림을 내려받아 ρ, σ임을 확인했습니다. 이 노트의 숫자 예: g = 1 Mbps, σ = 24,000 bit, P = 12,000 bit(1500 byte), K = 3, r(k) = 100 Mbps이면 24 ms + 2 × 12 ms + 3 × 0.12 ms = 48.36 ms입니다.')}
<p><b>뜻 (슬라이드 45).</b> WFQ가 end-to-end delay bound를 줄 수 있음을 보였습니다. 그러니 WFQ는 fairness와 성능 보장을 <b>둘 다</b> 줍니다. bound는 <b>cross traffic이 어떻게 굴든</b> 성립합니다. scheduler가 WFQ의 변형이고 link의 서비스 속도가 시간에 따라 바뀌는 망으로도 넓힐 수 있습니다.</p>
<p><b>문제 (슬라이드 46).</b></p>
<ul>
  <li>delay bound를 얻으려면 <b>g를 골라야</b> 합니다. delay bound가 낮을수록 g가 커야 합니다. g가 크면 link에서 더 많은 경쟁자를 내보내게 됩니다. g가 아주 커질 수 있고, 어떤 경우에는 <b>peak rate의 80배</b>입니다!</li>
  <li>source가 leaky-bucket으로 규제되어야 합니다. 그런데 leaky-bucket의 parameter를 고르는 것이 어렵습니다.</li>
  <li>WFQ는 <b>delay와 bandwidth의 할당을 한데 묶습니다</b>(coupling). 낮은 delay를 얻으려면 bandwidth를 더 할당해야 합니다. bandwidth는 조금 쓰지만 delay는 낮아야 하는 source에게는 낭비입니다.</li>
</ul>`);
o += why({ t: '지연을 줄이려면 왜 bandwidth를 더 받아야 하나', q: '음성은 64 kbps면 충분합니다. 그런데 WFQ에서 음성의 지연을 낮추려면 그보다 훨씬 큰 g를 예약해야 한다고 합니다. 왜 지연과 bandwidth가 묶여 있을까?',
 h: `<p>식을 보면 g가 <b>분모</b>에 두 번 나옵니다. σ / g와 (K − 1) P / g. WFQ에서 내 packet이 기다리는 시간은 "내 queue에 쌓인 것을 <b>내 몫의 속도 g로</b> 비우는 시간"이기 때문입니다. burst σ가 한꺼번에 들어오면 그것을 g로 빼내는 데 σ / g가 걸립니다. hop마다 packet 하나(P)만큼의 어긋남이 더해지고, 그것도 g로 나눈 만큼입니다.</p>
<p>WFQ에는 손잡이가 <b>weight 하나</b>뿐입니다. 그 하나가 "얼마나 많이"와 "얼마나 빨리"를 함께 정합니다. 그래서 지연을 절반으로 줄이고 싶으면 g를 두 배로 잡아야 하고, 쓰지도 않을 bandwidth가 묶입니다. 묶인 bandwidth는 admission control에서 다른 guaranteed connection을 거절하게 만듭니다(슬라이드 46의 "경쟁자를 내보낸다"). 다음 절의 discipline들은 손잡이를 <b>둘로 나눕니다</b>.</p>`,
 fig: fig(260, [T(20, 22, '지연 bound의 세 덩어리 (K = 3)', { w: 1 }), T(20, 62, 'g = 1 Mbps', { s: 12, c: 'k', w: 1 }), `<rect x="150" y="48" width="240" height="24" rx="3" fill="${C.r}" opacity="0.85">${an('width', '240;240;120;120;240', 8, '0;0.35;0.5;0.85;1')}</rect>`, `<rect x="392" y="48" width="240" height="24" rx="3" fill="${C.o}" opacity="0.85">${an('width', '240;240;120;120;240', 8, '0;0.35;0.5;0.85;1')}${an('x', '392;392;272;272;392', 8, '0;0.35;0.5;0.85;1')}</rect>`, `<rect x="634" y="48" width="6" height="24" rx="2" fill="${C.b}">${an('x', '634;634;394;394;634', 8, '0;0.35;0.5;0.85;1')}</rect>`,
  M(270, 92, 'σ / g', { s: 12, c: 'r', w: 1 }), M(270, 108, 'burst를 내 몫으로 빼내기', { s: 11, c: 'k' }), M(512, 92, '(K − 1) P / g', { s: 12, c: 'o', w: 1 }), M(512, 108, 'hop마다 packet 하나의 어긋남', { s: 11, c: 'k' }), M(680, 92, 'Σ P / r(k)', { s: 12, c: 'b', w: 1 }), M(680, 108, 'link에서 packet 하나', { s: 11, c: 'k' }),
  ln(150, 140, 640, 140, C.k, 1.5), M(150, 158, '0', { s: 11, c: 'k' }), M(390, 158, '24 ms', { s: 11, c: 'k' }), M(632, 158, '48 ms', { s: 11, c: 'k' }),
  `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.5;0.85;1')}${M(380, 190, 'g를 2 Mbps로 → bound가 절반(약 24 ms). 그 대신 쓰지 않을 1 Mbps가 묶입니다', { s: 12, c: 'g', w: 1 })}</g>`, M(380, 220, '앞의 두 덩어리는 g에 반비례합니다. 셋째는 link 속도에만 달려 있습니다', { s: 11.5, c: 'k' }), M(380, 242, '숫자는 이 노트의 예입니다(위 슬라이드 블록의 계산과 같습니다)', { s: 11, c: 'k' })], '막대가 줄어드는 때가 g를 두 배로 잡은 때입니다.', true),
 think: ['bound가 "cross traffic이 어떻게 굴든" 성립한다는 것(슬라이드 45)은 9.2절의 어떤 성질에서 나올까요?', '슬라이드 46은 leaky-bucket parameter를 고르기가 어렵다고 합니다. σ를 너무 작게 잡으면, 너무 크게 잡으면 각각 무슨 일이 생길까요?'],
 basis: `bandwidth bound와 leaky bucket 조건은 ${sd(43)}에, 정리는 ${sd(44)}에(식은 원본 그림으로 확인했습니다), 세 문제는 ${sd(46)}에 있습니다. 식의 세 항을 풀어 읽은 것과 숫자 예는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'bandwidth를 내주고 지연의 보장을 산다', lack: '<b>지연의 상한</b>. 음성과 화상은 늦으면 쓸모가 없습니다', spare: 'link의 bandwidth. 낮은 지연을 원하는 connection이 적다면 남는 몫을 묶어 둘 수 있습니다', tech: 'WFQ에서 weight를 크게 잡아 g를 올립니다. bound의 앞 두 항이 g에 반비례해 줄어듭니다.', ne: 2, paid: '쓰지 않는 <b>bandwidth의 예약</b>(어떤 경우 peak rate의 80배)과, 그 때문에 <b>거절되는 다른 connection</b>',
 g: [['lack', '지연의 상한', 80, 25], ['spare', '예약할 수 있는 bandwidth', 75, 20], ['paid', '거절되는 다른 connection', 5, 60]], note: 'g를 올릴 때. 길이는 예시입니다.',
 h: '예약한 몫을 그 connection이 쓰지 않는 동안에는 WFQ가 best-effort에게 돌려줍니다(work-conserving). 잃는 것은 link의 사용량이 아니라 <b>다른 guaranteed connection을 받을 자리</b>입니다.',
 basis: `g와 delay bound의 관계, 80배, coupling은 ${sd(46)}에 있습니다. 마지막 설명(잃는 것은 받을 자리)은 <b>이 노트의 풀이</b>입니다.` });
o += ana('전용 창구를 통째로 빌리기', `<p>"우리 회사 직원은 5분 안에 봐주세요"라고 은행에 요구합니다. 이 은행의 규칙은 하나뿐입니다. <b>낸 돈만큼 직원의 시간을 나눠 준다.</b> 5분을 보장받으려면, 직원 열 명이 한꺼번에 몰려와도 5분 안에 끝나도록 <b>직원 시간의 큰 몫</b>을 사야 합니다. 평소에 회사 직원은 하루에 몇 명 오지도 않습니다. 은행은 그 창구가 빌 때 다른 손님을 받지만, <b>다른 회사와 같은 계약을 더 맺을 수는 없습니다</b>. 빠른 응대와 많은 업무량이 한 가격표에 묶여 있어서 생기는 일입니다.</p>
${fig(150, [B(40, 36, 300, 64, 'r', ['예약한 몫 (g)', '5분 보장을 위해 크게 삼'], { s: 12 }), `<rect x="48" y="84" width="40" height="10" rx="3" fill="${C.n}">${an('opacity', '0.3;1;0.3', 3)}</rect>`, M(190, 122, '실제로 쓰는 것은 이만큼', { s: 11.5, c: 'n', w: 1 }), B(380, 36, 160, 64, 'k', ['남은 몫', '다른 계약용'], { s: 12 }), B(570, 36, 150, 64, 'o', ['"같은 계약', '더는 못 받음"'], { s: 12 }), M(550, 122, '지연과 양이 한 가격표에 묶여 있습니다', { s: 11.5, c: 'k' })], '깜박이는 작은 막대가 실제 사용량입니다.', true)}`);
o += video({ t: 'WFQ가 주는 보장을 한 줄로', k: [['4.2', "What's Inside a Router?", KV, 'WFQ 슬라이드에 한 줄이 있습니다. <b>"최소 bandwidth 보장(traffic class마다)"</b>. class i는 w<sub>i</sub> / Σw<sub>j</sub>의 몫을 받습니다. Keshav 슬라이드 43의 bandwidth bound("weight의 비 × link 용량")와 같은 말입니다.']],
 m: [[13, 'Congestion Control', 'HxOA8HrVzPg', '7.6.1절', 86, '이 정리는 없지만, 왜 이런 보장이 값비싼지의 배경이 있습니다. queue는 짧은 과부하를 시간으로 평균하는 장치이고, 지연을 없애지 못하고 <b>다시 나눌 뿐</b>입니다. 한 connection의 지연을 묶으면 그 지연은 다른 곳으로 갑니다.']],
 h: `<p><b>Keshav가 훨씬 깊이 들어갑니다.</b> Kurose 강의는 bandwidth 보장까지만 말하고, delay bound, leaky bucket, Parekh-Gallager 정리는 다루지 않습니다. MIT 6.033에도 없습니다. 두 과목 모두 Internet의 best effort를 중심에 두기 때문입니다(이 문장은 이 노트의 풀이).</p>
<p>Kurose 4.1의 서비스 표를 여기서 다시 보면 좋습니다. ATM의 Constant Bit Rate는 bandwidth, loss, 순서, timing을 모두 보장하고, Internet의 best effort는 아무것도 보장하지 않습니다. Keshav의 9.9–9.10절은 그 표의 "보장한다" 칸을 <b>어떻게 지키는가</b>입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Scheduling policies: weighted fair queueing" 한 장과 4.1의 "Network-layer service model" 표를, MIT는 교재 7.6.1절(${skp(86)}–88)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`leaky bucket의 두 parameter(속도와 burst 크기)는 LTE 단말의 LCP에 그대로 있습니다. channel마다 PBR(속도)과 bucket의 크기가 설정되고, 변수 Bj가 bucket에 든 양입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`, `LTE에서 "보장"은 GBR bearer입니다. bearer를 세울 때 보장할 bit rate를 정합니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절 QoS 구조</a>`]);

/* ---------------- 9.10 ---------------- */
o += h2('s9-10', '9.10', 'Guaranteed ② — Delay-EDD와 Rate-controlled Scheduling');
o += book(47, '슬라이드 47–53', `<p><b>Delay-Earliest Due Date (슬라이드 47).</b> earliest-due-date는 <b>deadline이 가장 이른 packet</b>을 고릅니다. Delay-EDD는 packet에 deadline을 <b>어떻게 붙일지</b>를 정합니다.</p>
<ul>
  <li>source는 자기 peak rate보다 느리게 보내야 합니다. scheduler의 bandwidth는 <b>peak rate로 예약</b>합니다.</li>
  <li><b>deadline = 예상 도착 시각 + delay bound.</b> source가 계약보다 빨리 보내면 delay bound는 적용되지 않습니다.</li>
  <li>packet마다 <b>hard delay bound</b>를 얻습니다.</li>
  <li>delay bound는 <b>bandwidth 요구와 독립</b>입니다. 다만 예약은 connection의 peak rate로 합니다.</li>
  <li>구현에는 connection마다의 state와 priority queue가 필요합니다.</li>
</ul>
<p><b>Rate-controlled scheduling (슬라이드 48).</b> discipline의 한 부류입니다. 부품이 둘입니다. <b>regulator</b>와 <b>scheduler</b>. 들어온 packet은 regulator에서 eligible해질 때까지 기다리고, 그다음 scheduler로 갑니다. <b>regulator는 traffic의 모양을 잡고, scheduler는 성능 보장을 줍니다.</b></p>
<p><b>예 (슬라이드 49).</b></p>
<table>
  <tr><th>regulator</th><th>scheduler</th><th>주는 것</th><th>이름</th></tr>
  <tr><td>rate-jitter</td><td>FIFO</td><td>Delay-EDD와 비슷함</td><td></td></tr>
  <tr><td>rate-jitter</td><td>multi-priority FIFO</td><td>bandwidth와 delay 보장</td><td><b>RCSP</b></td></tr>
  <tr><td>delay-jitter</td><td>EDD</td><td>bandwidth, delay, delay-jitter bound</td><td><b>Jitter-EDD</b></td></tr>
</table>
<p><b>분석 (슬라이드 50).</b> 길 위의 <b>첫 regulator</b>가 traffic을 감시하고 규제합니다. 여기서 bandwidth bound가 나옵니다. end-to-end delay bound는 regulator에 따라 다릅니다. delay-jitter regulator는 traffic을 <b>되살리므로</b> end-to-end delay가 고정됩니다(= hop마다의 worst-case delay). rate-jitter regulator는 <b>부분적으로</b> 되살리고, end-to-end delay bound가 (hop마다의 delay bound의 합 + 첫 hop의 delay)보다 작음을 보일 수 있습니다.</p>
<p><b>Decoupling (슬라이드 51).</b> bandwidth가 낮은 connection에게 overbooking 없이 낮은 delay를 줄 수 있습니다. 예: 64 kbps인 connection A가 rate-jitter regulation과 multipriority FCFS scheduling을 쓰는 router로 갑니다. 길이 l인 packet을 보낸 뒤 다음 packet은 (지금 + l / 64 kbps)에 eligible해집니다. 가장 높은 priority의 queue에 넣으면 A의 모든 packet이 낮은 delay를 얻습니다. WFQ와 달리 <b>delay bound와 bandwidth bound를 떼어 놓을 수 있습니다</b>.</p>
<p><b>평가 (슬라이드 52).</b></p>
<table>
  <tr><th>좋은 점</th><th>나쁜 점</th></tr>
  <tr><td>유연함: 다른 discipline을 흉내 낼 수 있음</td><td>output port마다 regulator가 더 필요</td></tr>
  <tr><td>bandwidth와 delay의 할당을 떼어 놓을 수 있음</td><td>delay-jitter bound는 평균 delay를 늘린 값으로 얻음</td></tr>
  <tr><td>end-to-end delay bound를 쉽게 계산</td><td>delay-jitter regulation은 비쌈(clock 동기, timestamp)</td></tr>
  <tr><td>protection을 보장하는 데 복잡한 scheduler가 필요 없음</td><td></td></tr>
  <tr><td>delay-jitter bound를 줄 수 있음</td><td></td></tr>
</table>
<p><b>요약 (슬라이드 53).</b> 응용은 두 종류입니다. best-effort connection은 공평한 서비스가 필요합니다. GPS가 주지만 구현할 수 없고, WFQ와 그 변형이 흉내 냅니다. guaranteed-service connection은 성능 보장이 필요합니다. WFQ가 주지만 <b>비쌉니다</b>. rate-controlled scheduler를 쓰는 편이 나을 수 있습니다.</p>`);
o += why({ t: '부품을 둘로 나누면 무엇이 풀리나', q: 'WFQ는 scheduler 하나로 protection과 보장을 다 했습니다. rate-controlled scheduling은 왜 굳이 regulator와 scheduler 두 부품으로 나눴을까?',
 h: `<p>WFQ가 복잡했던 까닭은 <b>한 부품이 두 일</b>을 했기 때문입니다. 누가 약속보다 많이 보내는지 가려서 막는 일(protection)과, 약속을 지킨 packet을 제때 내보내는 일(보장). 두 일을 finish number 하나로 하다 보니 손잡이가 weight 하나뿐이었고, 지연과 bandwidth가 묶였습니다.</p>
<p>둘로 나누면 일이 쉬워집니다. <b>regulator</b>는 connection마다 "다음 packet은 언제부터 나가도 되는가"만 봅니다. 여기를 지난 traffic은 <b>이미 약속대로의 모양</b>입니다. 그러니 뒤의 <b>scheduler</b>는 욕심쟁이를 걱정할 필요가 없고 단순해도 됩니다. priority queue 몇 개의 FCFS로 충분합니다. 손잡이도 둘이 됩니다. regulator의 속도가 <b>bandwidth</b>를, scheduler의 priority가 <b>delay</b>를 정합니다. 64 kbps 음성을 가장 높은 priority에 넣어도 64 kbps보다 많이는 못 들어오므로 다른 connection을 굶기지 않습니다. 9.4절에서 걱정한 priority의 starvation을 regulator가 막아 줍니다.</p>`,
 fig: fig(260, [T(20, 22, '손잡이 둘', { w: 1 }), B(30, 60, 130, 60, 'k', ['들어온 packet', '(들쭉날쭉)'], { s: 12 }), A(162, 90, 210, 90, 'k'), B(214, 50, 170, 80, 'o', ['regulator', '제 시각까지 붙잡음', '손잡이 ①: 속도'], { s: 12 }), A(386, 90, 434, 90, 'k'), B(438, 40, 180, 100, 'b', ['scheduler', '높은 priority', '────────', '낮은 priority', '손잡이 ②: priority'], { s: 11.5 }), A(620, 90, 668, 90, 'k'), B(672, 66, 70, 48, 'g', ['link'], {}),
  ...[0, 1, 2].map(i => `<circle r="6" fill="${C.r}"><animate attributeName="cx" values="60;300;300;520;700" keyTimes="0;${0.1 + i * 0.03};${0.3 + i * 0.2};${0.4 + i * 0.2};1" dur="8s" repeatCount="indefinite"/><animate attributeName="cy" values="${150 + i * 4};${150 + i * 4};${150 + i * 4};${150 + i * 4};${150 + i * 4}" dur="8s" repeatCount="indefinite"/></circle>`),
  M(300, 176, '뭉쳐 온 셋을', { s: 11.5, c: 'o', w: 1 }), M(300, 192, '하나씩 풀어 줌', { s: 11.5, c: 'o', w: 1 }), M(380, 222, '속도는 bandwidth를, priority는 delay를 정합니다. 둘을 따로 돌릴 수 있습니다', { s: 12, c: 'n', w: 1 }), M(380, 244, '그림은 슬라이드 48의 두 부품을 이 노트가 다시 그린 것입니다', { s: 11, c: 'k' })], '빨간 점 셋이 뭉쳐 들어와 regulator에서 간격을 두고 나갑니다.', true),
 think: ['슬라이드 49는 "rate-jitter regulator + FIFO는 Delay-EDD와 비슷하다. 차이는?"을 물음으로 남깁니다. 두 쪽의 packet이 link가 한가할 때 각각 어떻게 되는지 견줘 보세요.', 'Delay-EDD는 왜 peak rate로 예약해야 할까요? average rate로 예약하면 deadline을 어길 수 있는 경우를 그려 보세요.'],
 basis: `두 부품과 그 역할은 ${sd(48)}에, decoupling의 예(64 kbps)는 ${sd(51)}에, "복잡한 scheduler가 필요 없다"는 ${sd(52)}에 있습니다. WFQ와 견줘 "한 부품이 두 일을 했다"고 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'regulator를 더 놓고 손잡이 둘을 얻는다', lack: '<b>bandwidth</b>. WFQ에서는 낮은 지연을 위해 쓰지도 않을 몫을 예약해야 했습니다', spare: 'switch의 하드웨어와 평균 지연의 여유', tech: 'output port마다 regulator를 두어 traffic의 모양을 잡고, 뒤에는 단순한 priority scheduler를 둡니다.', ne: 2, paid: 'port마다의 <b>regulator</b>, 늘어난 <b>평균 delay</b>, delay-jitter regulation이라면 <b>clock 동기와 timestamp</b>',
 g: [['lack', '낮은 지연을 위해 묶이는 bandwidth', 80, 15], ['spare', 'switch의 하드웨어', 25, 70], ['paid', '평균 delay', 20, 50]], note: 'WFQ → rate-controlled. 길이는 예시입니다.',
 h: '한데 엉켜 있던 두 결정(얼마나 많이, 얼마나 빨리)을 떼어 놓으면 저마다 따로 정할 수 있습니다. 값은 부품이 하나 느는 것입니다.',
 basis: `좋은 점과 나쁜 점은 ${sd(52)}에 있습니다. 저울질로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('입구의 안내원과 창구의 줄', `<p>은행이 방식을 바꿉니다. <b>입구에 안내원</b>을 세웁니다. 안내원은 회사마다 "10분에 한 명씩만" 들여보냅니다. 열 명이 한꺼번에 와도 한 명씩 들어갑니다. 안에는 <b>우선 창구</b>가 있고 계약한 회사의 직원은 그리로 갑니다. 들어오는 수가 입구에서 이미 묶였으니, 우선 창구가 붐빌 일이 없습니다. 은행은 "10분에 한 명"(양)과 "우선 창구"(빠르기)를 <b>따로 팔 수 있습니다</b>. 값은 안내원의 월급이고, 한꺼번에 온 열 명이 입구에서 기다리는 시간입니다.</p>
${fig(150, [B(40, 40, 170, 60, 'o', ['입구 안내원', '"10분에 한 명"'], { s: 12 }), A(212, 70, 262, 70, 'k'), B(266, 30, 190, 36, 'r', ['우선 창구 (빠르기)'], { s: 12 }), B(266, 74, 190, 36, 'k', ['일반 창구'], { s: 12 }), `<circle cy="48" r="7" fill="${C.r}">${an('cx', '110;110;360;360', 5, '0;0.4;0.7;1')}</circle>`, B(500, 40, 220, 60, 'g', ['양과 빠르기를', '따로 팝니다'], { s: 12 }), M(380, 136, '입구에서 수를 묶었으니 우선 창구가 일반 손님을 굶기지 않습니다', { s: 11.5, c: 'k' })], '점이 입구에서 머물렀다가 우선 창구로 갑니다.', true)}`);
o += novideo(`<p><b>이 절에 맞는 강의는 찾지 못했습니다.</b> Delay-EDD, rate-controlled scheduling, RCSP, Jitter-EDD는 Kurose 강의 슬라이드와 MIT 6.033 교재 7장에 없습니다. 망이 connection마다 지연을 보장하는 구조는 두 과목의 중심인 Internet에서 널리 쓰이지 않기 때문입니다(이 문장은 이 노트의 풀이).</p><p>가까운 것은 둘입니다. MIT 교재 7.5.8절(${skp(84)}, <a href="https://www.youtube.com/watch?v=Z2ENBilJWN0" target="_blank" rel="noopener">12강</a>)은 delay-jitter regulator가 하는 일을 <b>받는 끝점</b>에서 하는 방법을 설명합니다(9.4절 🎬). 교재 7.1.1절(${skp(5)})의 isochronous 망은 "정해진 때에 정해진 양만"의 극단입니다(8장 🎬). 근거: Kurose 강의 슬라이드 4.1, 4.2와 MIT 교재 7장을 읽고 해당 내용이 없음을 확인했습니다. 영상은 보지 못했습니다.</p>`);
o += lte([`"정해진 간격으로만 보낸다"는 LTE에서 음성용 SPS가 하는 일과 닮았습니다. 주기적으로 정해 둔 자리에서 보냅니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4-2">📡 무선 6.4.2절 SPS</a>`, `단말의 LCP는 두 손잡이를 함께 씁니다. channel마다 priority(순서)와 PBR(양)을 따로 설정합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`]);

/* ---------------- 9.11 ---------------- */
o += h2('s9-11', '9.11', 'Packet Drop ① — 누구의 것을 버릴까');
o += book(55, '슬라이드 55–60', `<p><b>Packet dropping (슬라이드 55).</b> 바로 서비스할 수 없는 packet은 buffer에 둡니다. buffer가 차면 <b>packet drop 전략</b>이 필요합니다. packet loss는 거의 언제나 <b>best-effort connection</b>에서 일어납니다. 꼭 필요하지 않으면 버리면 안 됩니다. packet drop은 <b>자원을 낭비</b>합니다.</p>
${note('슬라이드는 두 곳에 "(why?)"를 남깁니다. 이 노트의 풀이: guaranteed connection은 admission control로 자리를 미리 잡아 두었으니 넘칠 일이 드뭅니다. 그리고 버려진 packet이 거기까지 오느라 앞의 link와 switch에서 쓴 자원은 모두 헛것이 됩니다.')}
<p><b>drop 전략의 분류 (슬라이드 56).</b> ① aggregation의 정도, ② drop priority, ③ early인가 late인가, ④ drop position.</p>
<p><b>1. Aggregation의 정도 (슬라이드 57).</b> 버릴 packet을 고를 때 <b>얼마나 가려서</b> 고르는가입니다. 맨 FIFO에서는 모든 packet이 한 class입니다. packet을 분류해서 <b>골라 버릴</b> 수도 있습니다. 분류가 잘수록 protection이 좋습니다. buffer를 class들에 <b>max-min fair</b>하게 나누려면 <b>queue가 가장 긴 class</b>에서 버립니다.</p>
<p><b>2. Drop priority (슬라이드 58).</b> priority가 낮은 packet을 먼저 버립니다. 누가 정할까요? 끝점이 표시하거나, regulator가 표시합니다. packet header의 <b>CLP</b>(cell loss priority) bit가 그것입니다.</p>
<table>
  <tr><th>CLP bit의 좋은 점 (슬라이드 59)</th><th>나쁜 점</th></tr>
  <tr><td>망에 여유가 있으면 <b>모든 traffic을 나름</b></td><td>한 connection 안에서 priority를 가르기가 어려움</td></tr>
  <tr><td>congestion 때는 부하가 <b>저절로 덜어짐</b></td><td>모든 packet을 높은 priority로 표시하는 것을 무엇이 막나?</td></tr>
</table>
<p><b>Drop priority, 이어서 (슬라이드 60).</b></p>
<ul>
  <li><b>AAL5의 특별한 경우.</b> cell 낱개가 아니라 <b>frame 전체</b>를 버리고 싶습니다. 고른 frame에 속한 cell을 먼저 버립니다.</li>
  <li><b>"가까운" host의 packet을 먼저 버리기.</b> 망의 자원을 가장 적게 썼기 때문입니다. Internet에서는 할 수 없습니다. hop count(TTL)가 <b>줄어드는</b> 값이기 때문입니다.</li>
</ul>
${note('슬라이드 58의 글자는 "congestion loss priority (CLP)"입니다. ATM cell header의 이 bit는 보통 cell loss priority라고 부릅니다. 슬라이드 60의 TTL: 줄어드는 값만 봐서는 처음 값을 모르므로 몇 hop을 왔는지 알 수 없다는 뜻으로 읽었습니다(이 노트의 풀이).')}`);
o += why({ t: '왜 가장 긴 queue에서 버리나', q: 'buffer가 꽉 찼을 때 packet이 도착했습니다. 방금 온 그 packet을 버리는 것이 가장 쉬운데, 슬라이드는 왜 "queue가 가장 긴 class에서 버리라"고 할까?',
 h: `<p>방금 온 packet을 버리면 벌을 받는 것은 <b>운이 나쁜 쪽</b>입니다. buffer를 채운 것은 마구 보낸 B인데, 그때 마침 도착한 것이 점잖은 A의 packet이면 A가 잃습니다. buffer도 link와 같은 <b>나눠 쓰는 자원</b>이고, 9.2절의 물음이 그대로 돌아옵니다. 누가 얼마를 써야 공평한가.</p>
<p>가장 긴 queue에서 버리면 buffer가 max-min으로 나뉩니다. 조금 쓰는 class는 원하는 만큼 다 쓰고, 많이 쓰는 class들이 남은 것을 똑같이 나눕니다. 넘칠 때 줄어드는 것은 언제나 <b>가장 많이 차지한 쪽</b>입니다. 9.8절에서 WFQ가 "finish number가 가장 큰 packet"을 버린 것도 같은 생각입니다. 값은 9.5절과 같습니다. class마다 queue 길이를 알아야 하고, 방금 온 것이 아니라 <b>queue 안의 것</b>을 꺼내 버려야 합니다.</p>`,
 fig: fig(250, [T(20, 22, 'buffer 12칸이 꽉 찼을 때 A의 packet이 도착', { w: 1 }), T(20, 70, 'A', { c: 'b', w: 1 }), ...[0, 1].map(i => cell(60 + i * 44, 54, 40, 24, 'b', '')), T(20, 110, 'B', { c: 'r', w: 1 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => cell(60 + i * 44, 94, 40, 24, 'r', '', i === 7 ? an('opacity', '0.85;0.85;0;0;0.85', 8, '0;0.55;0.65;0.95;1') : '')), T(20, 150, 'C', { c: 'g', w: 1 }), ...[0, 1].map(i => cell(60 + i * 44, 134, 40, 24, 'g', '')),
  `<rect x="500" y="54" width="40" height="24" rx="3" fill="${C.b}">${an('x', '700;500;500;148;148;700', 8, '0;0.15;0.6;0.75;0.95;1')}</rect>`, `<g>${an('opacity', '0;1;1;0;0', 8, '0;0.2;0.5;0.55;1')}${M(600, 110, 'tail drop이라면', { s: 12, c: 'r', w: 1 })}${M(600, 128, '도착한 A의 것이 버려짐', { s: 11.5, c: 'r' })}</g>`, `<g>${an('opacity', '0;0;1;1', 8, '0;0.6;0.7;1')}${M(600, 110, '가장 긴 queue에서', { s: 12, c: 'g', w: 1 })}${M(600, 128, 'B의 것 하나를 버리고 A를 받음', { s: 11.5, c: 'g' })}</g>`,
  M(380, 196, 'buffer를 채운 쪽이 값을 치릅니다', { s: 12, c: 'n', w: 1 }), M(380, 222, 'packet의 수는 이 노트의 예입니다', { s: 11, c: 'k' })], '처음에는 A의 packet이 밖에서 막힙니다. 뒤에는 B의 마지막 칸이 비고 A가 들어갑니다.', true),
 think: ['CLP bit에서 "모두가 높은 priority로 표시하는 것"을 막으려면 누가 표시해야 할까요? 슬라이드 58의 두 방법(끝점, regulator)을 견줘 보세요.', 'AAL5에서 frame의 cell 하나를 잃으면 나머지 cell은 어떻게 될까요? 그렇다면 cell을 낱개로 고르게 버리는 것과 한 frame을 통째로 버리는 것 가운데 어느 쪽이 쓸모 있는 처리량이 많을까요?'],
 basis: `"queue가 가장 긴 class에서 버린다"와 max-min은 ${sd(57)}에 있습니다(슬라이드는 까닭을 물음으로 남깁니다). 까닭의 설명과 그림은 <b>이 노트의 풀이</b>입니다.` });
o += ana('대기석이 꽉 찼을 때', `<p>대기석이 꽉 찼는데 손님이 또 옵니다. 가장 쉬운 것은 <b>방금 온 사람을 돌려보내는 것</b>입니다. 그런데 대기석 열두 자리 가운데 여덟을 한 회사의 직원들이 차지하고 있다면, 돌려보낼 사람은 그쪽에서 골라야 공평합니다. 또 다른 방법은 손님이 스스로 <b>"급하지 않음"</b> 딱지를 붙이게 하는 것입니다. 한가할 때는 모두 봐주고, 붐빌 때는 딱지 붙은 손님부터 돌려보냅니다. 문제는 아무도 그 딱지를 붙이려 하지 않는다는 것입니다.</p>
${fig(150, [...Array.from({ length: 12 }, (_, i) => `<circle cx="${80 + i * 38}" cy="60" r="13" fill="${i < 2 ? C.b : i < 10 ? C.r : C.g}" opacity="0.85">${i === 9 ? an('opacity', '0.85;0.1;0.85', 3) : ''}</circle>`), `<circle cx="600" cy="60" r="13" fill="${C.b}">${an('cx', '680;600;680', 3)}</circle>`, M(290, 100, '대기석 12자리. 빨강이 여덟', { s: 11.5, c: 'k' }), M(640, 100, '새 손님', { s: 11.5, c: 'b', w: 1 }), M(380, 134, '가장 많이 차지한 쪽에서 한 명이 자리를 내줍니다', { s: 12, c: 'n', w: 1 })], '깜박이는 빨간 원이 자리를 내주는 손님입니다.', true)}`);
o += video({ t: '버리기와 표시하기', k: [['4.2', "What's Inside a Router?", KV, '<b>buffer management</b>를 scheduling 옆에 따로 놓습니다. 둘로 나눕니다. <b>drop</b>: buffer가 찼을 때 무엇을 넣고 무엇을 버릴까. tail drop(도착한 packet을 버림)과 priority(priority에 따라 버리거나 꺼냄). <b>marking</b>: congestion을 알리려고 어느 packet에 표시할까(ECN, RED).']],
 m: [[13, 'Congestion Control', 'HxOA8HrVzPg', '7.6.2–7.6.3절', 89, '먼저 <b>buffer를 키워도 소용없음</b>을 보입니다. 그다음 forwarder가 끝점에 알리는 세 방법을 견줍니다. 제어 message(source quench), packet에 flag 세우기, 그냥 <b>버리기</b>. Internet은 셋째로 모였습니다. 그러고 나서 "어느 packet을 버릴까"로 갑니다.']],
 h: `<p><b>버리는 까닭이 다릅니다.</b> Keshav에게 drop은 <b>모자란 buffer를 나누는 일</b>입니다(누구의 것을 버려야 공평한가, class, priority). MIT 교재에게 drop은 <b>신호</b>입니다. 버려진 packet은 "너무 많이 보내고 있다"는 말을 끝점에 전하는 가장 단순하고 믿을 만한 길입니다. 교재는 누가 가장 많이 보냈는지 가려내면 좋겠지만 "붐비는 forwarder에게는 queue를 꼼꼼히 분석하는 것보다 급한 일이 있다"고 적습니다. Keshav 슬라이드 57의 "분류가 잘수록 protection이 좋다"와 정반대 쪽의 판단입니다.</p>
<p>Kurose 강의는 그 가운데입니다. drop과 marking을 나란히 놓아, 버리지 않고도 신호를 줄 수 있음을 보입니다. Keshav의 CLP bit와 닮았지만 방향이 다릅니다. CLP는 <b>끝점이 망에게</b> "이것은 버려도 된다"고 하고, ECN은 <b>망이 끝점에게</b> "붐빈다"고 합니다(이 견줌은 이 노트의 풀이).</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "Buffer Management" 한 장을, MIT는 교재 7.6.2절(${skp(89)}–91)과 7.6.3절(${skp(91)}–92)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 PDCP는 buffer에서 너무 오래 기다린 SDU를 timer(discardTimer)로 버립니다. 넘쳐서가 아니라 늦어서 버리는 것입니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-5">📡 무선 4.5절 SDU Discard</a>`, `RLC는 스스로 SDU를 버리지 않고, PDCP의 discard 지시가 있을 때만 버립니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-6">📡 무선 5.6절 SDU Discard</a>`, `buffer를 어디에 두느냐(input, output)는 8장에서 봤습니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-10">🧭 8.10절</a> · <a class="xlink to-neteng" href="ch08-switching.html#s8-11">🧭 8.11절</a>`]);

/* ---------------- 9.12 ---------------- */
o += h2('s9-12', '9.12', 'Packet Drop ② — 언제, 어디에서 버릴까');
o += book(61, '슬라이드 61–64', `<p><b>3. Early 대 late drop (슬라이드 61).</b> <b>early drop</b>은 자리가 있어도 버립니다. 끝점에게 속도를 줄이라는 <b>신호</b>입니다. 협력하는 source는 전체 delay가 낮아지고, 협력하지 않는 source는 심한 packet loss를 겪습니다.</p>
<p><b>early random drop.</b> queue 길이가 threshold를 넘으면 도착하는 packet을 <b>고정된 확률</b>로 버립니다. 직관은 이렇습니다. 규칙을 어기는 source일수록 packet을 많이 보내니 loss를 볼 가능성도 높습니다. <b>그런데 통하지 않습니다!</b></p>
<p><b>RED (슬라이드 62).</b> Random Early Detection은 세 가지를 고쳤습니다.</p>
<table>
  <tr><th>고친 것</th><th>얻는 것</th></tr>
  <tr><td>재는 값이 queue 길이의 <b>moving average</b></td><td>작은 burst는 다치지 않고 지나감. 이어지는 과부하에만 영향</td></tr>
  <tr><td>drop 확률이 <b>평균 queue 길이의 함수</b></td><td>가벼운 과부하에 심하게 반응하지 않음</td></tr>
  <tr><td>버리는 대신 <b>표시(mark)</b>할 수 있음</td><td>source가 loss 없이 망의 상태를 앎</td></tr>
</table>
<p>RED는 협력하는 TCP source들로 이루어진 망의 성능을 높입니다. bursty한 source에게 불리하지 않습니다. 끝점이 협력하든 말든 queue 길이를 다스립니다.</p>
<p><b>4. Drop position (슬라이드 63–64).</b> queue의 head, tail, 아무 자리에서나 버릴 수 있습니다.</p>
<table>
  <tr><th>자리</th><th>구현</th><th>성질</th></tr>
  <tr><td><b>tail</b></td><td>쉬움</td><td>기본 방식</td></tr>
  <tr><td><b>head</b></td><td>더 어려움</td><td>source가 loss를 <b>더 일찍</b> 알아챔</td></tr>
  <tr><td><b>random</b></td><td>가장 어려움</td><td>aggregation이 없다면 hog를 가장 아프게 함. 실제 router에 들어갈 것 같지 않음</td></tr>
  <tr><td><b>가장 긴 queue 전체</b>를 버림</td><td>쉬움</td><td>가장 긴 queue의 tail에서 버리는 것만큼 거의 효과적</td></tr>
</table>`);
o += why({ t: '자리가 남았는데 왜 버리나', q: 'buffer에 빈자리가 있는데 멀쩡한 packet을 버리는 것은 낭비입니다. 9.11절은 "꼭 필요하지 않으면 버리지 말라"고까지 했습니다. early drop은 무엇을 얻으려는 것일까?',
 h: `<p>buffer가 <b>꽉 찬 뒤에</b> 버리면 이미 늦습니다. 그때는 queue가 가장 길어서 모든 packet의 지연이 가장 클 때이고, 도착하는 packet이 <b>줄줄이</b> 버려집니다. 여러 source가 같은 순간에 loss를 보고 한꺼번에 속도를 줄였다가 한꺼번에 다시 올립니다. queue는 꽉 참과 텅 빔을 오갑니다.</p>
<p>early drop은 packet 몇 개를 <b>미리</b> 내주고 시간을 삽니다. queue가 차오르기 시작할 때 일부 source에게만 신호를 보내면, 그 source들이 먼저 줄여서 queue가 넘치기 전에 가라앉습니다. 무작위로 고르는 까닭은 누가 많이 보내는지 <b>세지 않아도</b> 많이 보내는 쪽이 저절로 더 자주 뽑히기 때문입니다. 고정 확률의 early random drop이 실패한 뒤 RED가 고친 것은 <b>무엇을 보고</b>(순간의 queue 길이가 아닌 평균), <b>얼마나 세게</b>(길이에 따라 차츰) 반응하느냐였습니다. 잠깐의 burst에 놀라지 않고, 오래가는 과부하에만 차츰 세게 반응합니다.</p>`,
 fig: fig(270, [T(20, 22, 'queue 길이와 drop 확률', { w: 1 }), ln(90, 210, 700, 210, C.k, 1.5), ln(90, 210, 90, 50, C.k, 1.5), M(400, 236, '시간', { s: 11, c: 'k' }), T(20, 60, 'queue', { s: 11, c: 'k' }), T(20, 74, '길이', { s: 11, c: 'k' }), ln(90, 70, 700, 70, C.r, 1.5, ' stroke-dasharray="6 4"'), T(606, 64, 'buffer 가득', { s: 11, c: 'r', w: 1 }), ln(90, 150, 700, 150, C.o, 1.5, ' stroke-dasharray="6 4"'), T(606, 144, 'threshold', { s: 11, c: 'o', w: 1 }),
  `<polyline points="90,200 130,190 150,110 170,185 220,180 270,160 320,140 370,125 420,118 470,122 520,130 570,128 590,126" fill="none" stroke="${C.b}" stroke-width="2" opacity="0.5"/>`, `<polyline points="90,200 150,180 220,172 270,162 320,148 370,136 420,128 470,126 520,128 590,128" fill="none" stroke="${C.g}" stroke-width="3" stroke-dasharray="560" stroke-dashoffset="560">${an('stroke-dashoffset', '560;0;0', 8, '0;0.75;1')}</polyline>`,
  T(172, 106, '짧은 burst', { s: 11, c: 'b', w: 1 }), T(172, 90, '평균은 안 움직임', { s: 11, c: 'g', w: 1 }), ...[340, 400, 470, 540].map((x, i) => `<g>${an('opacity', '0;0;1;1', 8, `0;${0.4 + i * 0.08};${0.45 + i * 0.08};1`)}<path d="M${x - 5} ${166} l10 10 m0 -10 l-10 10" stroke="${C.r}" stroke-width="2.5"/></g>`), M(440, 196, '평균이 threshold를 넘은 뒤 드문드문 버림 (×)', { s: 11.5, c: 'r', w: 1 }),
  M(400, 258, '옅은 파랑 = 순간의 queue 길이, 굵은 초록 = moving average. 곡선은 이 노트의 예입니다', { s: 11, c: 'k' })], '초록 선이 threshold를 넘은 뒤에만 × 표시가 나타납니다. 앞의 짧은 burst는 그냥 지나갑니다.', true),
 think: ['head에서 버리면 source가 loss를 더 일찍 알아챈다고 했습니다(슬라이드 63). tail에서 버린 packet의 loss를 받는 쪽이 알아채려면 그 앞에 쌓인 packet들이 어떻게 되어야 할까요?', 'RED는 "끝점이 협력하든 말든 queue 길이를 다스린다"고 합니다. 협력하지 않는 source가 있으면 queue 길이는 다스려져도 무엇이 깨질까요? (9.2절의 protection과 견줘 보세요)'],
 basis: `early drop의 두 효과와 early random drop의 실패는 ${sd(61)}에, RED의 세 가지는 ${sd(62)}에, drop position은 ${sd(63)}, ${sd(64)}에 있습니다. 꽉 찬 뒤에 버릴 때의 문제(여러 source가 한꺼번에 줄였다 올림)와 그림은 <b>이 노트의 풀이</b>이고, early drop을 "회복이 아닌 회피"로 본 것은 Saltzer·Kaashoek 교재 7.6.3절(${skp(92)})에 있습니다.` });
o += trade({ t: 'packet 몇 개를 미리 내주고 queue를 짧게 지킨다', lack: '<b>지연</b>과 buffer의 여유. 꽉 찬 queue는 모두를 늦추고 burst를 받을 자리가 없습니다', spare: '약간의 packet(다시 보내면 됨)과, 끝점이 loss에 반응한다는 사실', tech: '평균 queue 길이가 threshold를 넘으면 <b>무작위로</b> 몇 개를 버리거나 표시합니다. 누가 많이 보내는지 세지 않습니다.', ne: 9, paid: '자리가 있는데도 버리는 <b>packet</b>(과 그 재전송). 협력하지 않는 source는 <b>막지 못합니다</b>',
 g: [['lack', '평균 queue 길이(지연)', 85, 35], ['spare', '끝점의 협력', 70, 70], ['paid', '미리 버리는 packet', 0, 15]], note: 'tail drop → RED. 길이는 예시입니다.',
 h: '6장의 randomization입니다. connection마다 세는 state(9.11절의 "가장 긴 queue") 대신 <b>주사위</b>를 씁니다. 많이 보내는 쪽이 확률로 더 자주 걸립니다. 값은 정확함입니다. 운이 나쁜 점잖은 source도 가끔 걸립니다.',
 basis: `RED의 성질은 ${sd(62)}에 있습니다. state 대신 무작위를 쓴 것으로 읽은 것은 <b>이 노트의 풀이</b>이고, 같은 관찰이 Saltzer·Kaashoek 교재 7.6.3절(${skp(92)})의 random drop 설명에 있습니다.` });
o += ana('"지금 오시면 오래 기다리셔야 합니다"', `<p>대기석이 다 찬 다음에야 문을 닫으면, 안에 있는 손님은 이미 한 시간을 기다리는 중입니다. 눈치 빠른 은행은 <b>대기석이 반쯤 찼을 때부터</b> 들어오는 손님 몇에게 "지금은 붐비니 나중에 오세요"라고 합니다. 누구에게 말할지는 <b>제비</b>로 뽑습니다. 하루에 열 번 오는 회사는 제비에 걸릴 일도 열 배입니다. 그리고 잠깐 세 명이 몰려온 것만 보고 말하지 않습니다. <b>지난 한 시간의 평균</b>이 높을 때만 말합니다.</p>
${fig(150, [...Array.from({ length: 12 }, (_, i) => `<rect x="${60 + i * 36}" y="44" width="30" height="30" rx="5" fill="${i < 6 ? C.b : '#eef1f5'}" stroke="${C.k}" opacity="0.85"/>`), ln(276, 34, 276, 84, C.o, 2.5, ' stroke-dasharray="5 4"'), M(276, 104, '반쯤 찼을 때부터', { s: 11.5, c: 'o', w: 1 }), `<circle cy="59" r="11" fill="${C.r}">${an('cx', '700;560;700', 4)}</circle>`, M(630, 104, '"나중에 오세요"', { s: 11.5, c: 'r', w: 1 }), M(380, 136, '제비로 뽑습니다. 자주 오는 손님이 더 자주 걸립니다', { s: 11.5, c: 'k' })], '빨간 점이 문 앞에서 돌아갑니다. 대기석에는 아직 자리가 있습니다.', true)}`);
o += video({ t: 'drop 전략을 세 자료로', k: [['4.2', "What's Inside a Router?", KV, '두 가지가 Keshav에 없습니다. 첫째 <b>buffer를 얼마나 둘까</b>. 경험칙은 "전형적인 RTT(예: 250 ms) × link 용량 C"이고(10 Gbps면 2.5 Gbit), 더 새로운 권고는 flow가 N개일 때 RTT · C / √N입니다. 둘째 <b>buffer가 너무 크면 나쁘다</b>. 지연이 늘어 실시간 응용이 나빠지고 TCP의 반응이 굼떠집니다.']],
 m: [[13, 'Congestion Control', 'HxOA8HrVzPg', '7.6.3절', 91, '어느 packet을 버릴지를 차례로 짚습니다. <b>tail drop</b>(가장 단순), <b>random drop</b>(많이 보낸 쪽이 신호를 받을 가능성이 가장 높음), 맨 <b>앞</b>의 packet 버리기(망에 가장 오래 있었으니 timer가 이미 끝났을 가능성이 가장 높음), <b>early drop</b>(확인된 뒤의 회복이 아니라 낌새가 보일 때의 회피). random drop과 early drop을 합친 것이 <b>RED</b>입니다.']],
 h: `<p><b>같은 목록, 다른 이유.</b> Keshav 슬라이드 63–64와 MIT 교재 7.6.3절은 거의 같은 목록(tail, head, random, early, RED)을 훑습니다. 그런데 평가가 엇갈리는 곳이 있습니다. Keshav는 random drop을 "가장 어렵고 실제 router에 들어갈 것 같지 않다"고 하고, MIT 교재는 tail drop보다 "더 나은 기법일 수 있다"고 합니다. head drop의 이유도 조금 다릅니다. Keshav는 "source가 loss를 더 일찍 안다"이고, 교재는 "그 packet의 timer가 이미 끝났을 가능성이 높다"(어차피 다시 보내질 packet)입니다.</p>
<p>Kurose 강의가 보태는 것은 <b>buffer의 크기</b>입니다. Keshav는 buffer가 찼을 때의 일만 다루고 얼마나 커야 하는지는 묻지 않습니다. MIT 교재 7.6.2절(${skp(89)})은 같은 물음에 "키워도 풀리지 않는다"고 답합니다. buffer가 크면 queue에서 기다리는 동안 timer가 끝나 재전송이 늘 뿐이라는 것입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.2의 "How much buffering?"과 "Buffer Management" 두 장을, MIT는 교재 7.6.2절(${skp(89)}–91)과 7.6.3절(${skp(91)}–92)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`무작위로 부딪힘을 푸는 것은 7장에서도 봤습니다. 거기서는 누가 먼저 보낼지를 주사위로 정했습니다. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-13">🧭 7.13절 ALOHA</a> · 원리는 <a class="xlink to-neteng" href="ch06-system-design.html#s6-9">🧭 6.9절 Randomization</a>`, `LTE의 PDCP는 SDU마다 timer를 돌려 마감이 지난 것을 버립니다. 오래 기다린 것부터 버려지므로 queue의 앞쪽에서 버리는 쪽에 가깝습니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-5">📡 무선 4.5절 SDU Discard</a>`]);
export const PC = o;
