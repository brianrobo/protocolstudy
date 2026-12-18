import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const KV = ['NfHR94JAO-s', 'zfzzz9KQOog'];

/* ---------------- 9.5 ---------------- */
o += h2('s9-5', '9.5', '기본 선택 ② — Aggregation과 Level 안의 순서');
o += book(24, '슬라이드 24–25', `<p><b>3. Aggregation의 정도 (슬라이드 24).</b> 여러 connection을 얼마나 한데 묶어 다룰까입니다. 더 묶으면:</p>
<ul>
  <li><b>state가 줄어듭니다.</b></li>
  <li><b>쌉니다.</b> VLSI가 작아지고, 알려야 할(advertise) 것이 줄어듭니다.</li>
  <li><b>그러나</b> connection 하나하나에 맞춰 주기(individualization)가 어려워집니다.</li>
</ul>
<p>해법: <b>class</b>로 묶습니다. 한 class의 구성원은 성능 요구가 같습니다. 대신 <b>class 안에서는 protection이 없습니다.</b></p>
<p><b>4. Priority level 안에서의 서비스 (슬라이드 25).</b> 도착한 순서(<b>FCFS</b>)이거나 <b>service tag</b>의 순서입니다.</p>
<table>
  <tr><th></th><th>FCFS</th><th>service tag</th></tr>
  <tr><td>하는 일</td><td>온 순서대로</td><td>packet마다 붙인 tag의 순서대로. queue를 <b>마음대로 다시 줄 세울</b> 수 있음</td></tr>
  <tr><td>값</td><td>거의 없음</td><td>queue를 <b>정렬</b>해야 함. 비쌀 수 있음</td></tr>
  <tr><td>결과</td><td>bandwidth hog가 이김(protection 없음). delay 보장 없음</td><td>tag를 잘 고르면 <b>protection과 delay bound 둘 다</b> 가능</td></tr>
</table>`);
o += why({ t: 'FCFS에서는 왜 욕심쟁이가 이기나', q: 'FCFS는 "온 순서대로"이니 누구도 편들지 않는 가장 중립적인 규칙처럼 보입니다. 그런데 왜 슬라이드는 "bandwidth hog가 이긴다"고 할까?',
 h: `<p>FCFS에서 link를 차지하는 몫은 <b>queue에 넣은 packet의 몫</b>과 같습니다. 열 개 가운데 아홉 개를 넣은 쪽이 link의 90%를 씁니다. 그러니 몫을 늘리는 방법은 하나, <b>더 많이 보내는 것</b>입니다. 점잖게 속도를 줄인 쪽은 줄인 만큼 잃고, 그 자리는 줄이지 않은 쪽이 가져갑니다. FCFS는 packet을 공평하게 다루지만 <b>보낸 사람</b>을 공평하게 다루지는 않습니다.</p>
<p>service tag는 이 고리를 끊습니다. 순서를 도착 시각이 아니라 <b>계산한 값</b>으로 정하므로, 많이 보낸 쪽의 packet에 뒤쪽 tag를 붙일 수 있습니다. 값은 둘입니다. tag를 계산하려면 누가 얼마나 보냈는지 <b>connection마다 기억</b>해야 하고(state), tag 순서로 꺼내려면 <b>정렬된 queue</b>가 있어야 합니다. aggregation은 그 state를 줄이는 손잡이입니다. class로 묶으면 class 수만큼만 기억하면 되지만, class 안에서는 다시 FCFS의 세계입니다.</p>`,
 fig: fig(250, [T(20, 22, '점잖은 A(파랑)와 마구 보내는 B(빨강)', { w: 1 }), T(20, 62, 'FCFS', { s: 12, c: 'k', w: 1 }), ...['r', 'r', 'b', 'r', 'r', 'r', 'b', 'r', 'r', 'r'].map((c, i) => cell(130 + i * 46, 48, 40, 22, c, c === 'b' ? 'A' : 'B')), M(660, 64, 'B가 80%', { s: 12, c: 'r', w: 1 }),
  T(20, 132, 'tag 순서', { s: 12, c: 'k', w: 1 }), ...['b', 'r', 'b', 'r', 'r', 'r', 'r', 'r', 'r', 'r'].map((c, i) => cell(130 + i * 46, 118, 40, 22, c, c === 'b' ? 'A' : 'B')), M(660, 134, 'A는 기다리지 않음', { s: 12, c: 'g', w: 1 }),
  `<rect x="126" y="112" width="188" height="34" rx="5" fill="none" stroke="${C.g}" stroke-width="2.5">${an('opacity', '0.2;1;0.2', 3)}</rect>`, M(380, 180, 'tag를 쓰면 A의 packet 둘은 B와 번갈아 먼저 나갑니다. B의 나머지는 뒤에서 기다립니다', { s: 11.5, c: 'k' }), M(380, 204, '값: connection마다의 state + 정렬된 queue', { s: 12, c: 'o', w: 1 }), M(380, 232, 'packet의 수는 이 노트의 예입니다', { s: 11, c: 'k' })], '깜박이는 테두리가 tag로 보호받는 구간입니다.', true),
 think: ['class로 묶으면 class 안에는 protection이 없습니다. "음성 class"에 속한 한 사용자가 약속보다 많이 보내면 누가 피해를 볼까요? 망의 입구에서 무엇을 해 두어야 할까요?', 'aggregation을 하면 "알려야 할 것이 줄어든다"고 했습니다. 누구에게 무엇을 알리는 것일까요? (11장의 routing과 이어 생각해 보세요)'],
 basis: `aggregation의 득실과 class는 ${sd(24)}에, FCFS와 service tag의 대비는 ${sd(25)}에 있습니다. FCFS에서 몫이 보낸 양에 비례한다는 설명과 그림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '낱낱이 맞춰 주기를 내주고 state를 줄인다', lack: 'switch의 <b>state</b>와 VLSI 면적. connection이 수십만이면 하나하나 기억할 수 없습니다', spare: '요구의 비슷함. 음성 통화 천 개는 원하는 것이 거의 같습니다', tech: '요구가 같은 connection을 <b>class</b> 하나로 묶어 class 단위로 scheduling합니다.', ne: 7, paid: '<b>individualization</b>과 class 안의 <b>protection</b>을 잃습니다. 같은 class의 욕심쟁이를 막지 못합니다',
 g: [['lack', 'switch가 기억할 state', 85, 15], ['spare', '요구가 비슷한 connection', 70, 70], ['paid', 'class 안에서 못 지키는 몫', 5, 50]], note: 'connection마다 → class마다. 길이는 예시입니다.',
 h: '11장에서 주소를 묶어 routing table을 줄인 것과 같은 수입니다. 묶으면 표가 작아지고, 묶음 안의 차이는 보이지 않게 됩니다.',
 basis: `득실은 ${sd(24)}에 있습니다. 6장의 hierarchy와 11장의 주소 묶기에 견준 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('번호표를 손님마다 줄까, 업무마다 줄까', `<p>은행이 손님 한 사람 한 사람의 사정을 다 적어 두고 순서를 정하면 가장 공평하겠지만, 장부가 감당이 안 됩니다. 그래서 <b>업무별 창구</b>를 둡니다. 예금, 대출, 외환. 은행은 세 줄만 관리하면 됩니다. 대신 대출 줄 안에서는 온 순서대로입니다. 대출 줄에 서류 뭉치를 든 손님이 앞에 서면 뒤의 간단한 손님도 그대로 기다립니다.</p>
${fig(150, [...['예금', '대출', '외환'].map((t, i) => B(60 + i * 230, 30, 180, 36, 'kbo'[i], [t + ' 줄 (class)'], { s: 12 })), ...[0, 1, 2].flatMap(i => [0, 1, 2, 3].map(j => `<circle cx="${84 + i * 230 + j * 42}" cy="92" r="${i === 1 && j === 0 ? 16 : 9}" fill="${C['kbo'[i]]}" opacity="0.8">${i === 1 && j === 0 ? an('opacity', '0.4;1;0.4', 3) : ''}</circle>`)), M(380, 136, '줄은 셋만 관리합니다. 대출 줄 맨 앞의 큰 손님은 같은 줄 안에서 막을 수 없습니다', { s: 11.5, c: 'k' })], '깜박이는 큰 원이 class 안의 욕심쟁이입니다.', true)}`);
o += video({ t: '"class별 queue"로 시작하는 강의', k: [['4.2', "What's Inside a Router?", KV, 'priority, round robin, WFQ를 모두 같은 그림으로 엽니다. 도착한 traffic을 <b>분류(classify)</b>해서 <b>class별 queue</b>에 넣습니다. 분류에는 header의 어떤 field든 쓸 수 있습니다. connection마다의 queue는 나오지 않습니다.']],
 h: `<p><b>출발점이 다릅니다.</b> Keshav는 connection마다 다루는 것을 먼저 놓고 "묶으면 싸진다"로 갑니다(ATM의 VC가 배경에 있습니다). Kurose 강의는 처음부터 class입니다. 오늘의 router가 그렇기 때문입니다. Keshav 슬라이드 24의 "해법: class로 묶는다"가 Kurose에서는 전제가 되어 있습니다.</p>
<p>MIT 6.033에는 이 주제가 없습니다. 교재 7장의 packet forwarder는 queue 하나에 FCFS입니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.2의 "Scheduling policies" 세 장(priority, round robin, weighted fair queueing)의 그림과 글을 읽고 적었습니다. MIT 쪽은 교재 7장에서 class나 service tag에 해당하는 내용을 찾지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서 scheduling의 단위는 bearer이고, 같은 QCI의 packet은 같은 대접을 받습니다. bearer가 class입니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절 QoS 구조</a>`, `묶어서 state를 줄이는 것은 routing에서도 봤습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-7">🧭 11.7절 Hierarchical Routing</a> · 원리는 <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절 Hierarchy</a>`]);

/* ---------------- 9.6 ---------------- */
o += h2('s9-6', '9.6', 'Best-effort ① — GPS와 Weighted Round Robin');
o += book(27, '슬라이드 27–31', `<p><b>Best-effort connection의 scheduling (슬라이드 27).</b> 가장 큰 요구는 <b>fairness</b>입니다. <b>Generalized Processor Sharing (GPS)</b>로 이룰 수 있습니다. 비어 있지 않은 queue를 차례로 돌면서 <b>한없이 작은 양</b>(infinitesimal)씩 서비스합니다.</p>
<p><b>GPS는 구현할 수 없습니다 (슬라이드 28).</b> 한없이 작은 양을 보낼 수는 없고, packet만 보낼 수 있습니다. 어떤 packet discipline도 GPS만큼 공평할 수 없습니다. packet 하나를 보내는 동안 다른 connection에게는 불공평하기 때문입니다. 불공평의 정도는 묶을 수 있습니다. work(I, a, b)를 구간 [a, b]에서 connection I가 보낸 bit 수라고 하면:</p>
<table>
  <tr><th>bound</th><th>정의</th><th>뜻 (이 노트의 풀이)</th></tr>
  <tr><td><b>absolute fairness bound</b></td><td>max (work<sub>GPS</sub>(I, a, b) − work<sub>S</sub>(I, a, b))</td><td>GPS였다면 받았을 것보다 얼마나 덜 받을 수 있나</td></tr>
  <tr><td><b>relative fairness bound</b></td><td>max (work<sub>S</sub>(I, a, b) − work<sub>S</sub>(J, a, b))</td><td>두 connection이 받은 것이 얼마나 벌어질 수 있나</td></tr>
</table>
<p><b>다음은? (슬라이드 29)</b> GPS를 구현할 수 없으니 <b>흉내 내는</b> 방법을 찾습니다. 되도록 공평하면서 구현이 효율적이어야 합니다.</p>
<p><b>Weighted round robin (슬라이드 30).</b> 비어 있지 않은 queue에서 차례로 <b>packet 하나씩</b> 보냅니다. packet의 길이가 다르거나 weight가 다르면 불공평합니다.</p>
<ul>
  <li><b>weight가 다르고 packet 크기는 같을 때:</b> weight를 정수로 정규화한 뒤, 한 번 들를 때 여러 packet을 보냅니다.</li>
  <li><b>weight도 다르고 크기도 다를 때:</b> weight를 <b>평균 packet 크기</b>로 나눠 정규화합니다. 예: weight {0.5, 0.75, 1.0}, 평균 크기 {50, 500, 1500} → {0.5/50, 0.75/500, 1.0/1500} = {0.01, 0.0015, 0.000666} → 다시 정규화해 <b>{60, 9, 4}</b>.</li>
</ul>
<p><b>WRR의 문제 (슬라이드 31).</b> 크기가 다르고 weight가 다르면 평균 packet 크기를 <b>미리 알아야</b> 합니다. 그리고 <b>긴 시간 동안 불공평</b>할 수 있습니다. 예: T3 trunk에 connection 500개, 평균 packet 길이 500 byte, 250개는 weight 1, 250개는 weight 10. packet 하나에 500 × 8 / 45 Mbps = 88.8 µs. 한 바퀴는 2750 × 88.8 µs = <b>244.2 ms</b>입니다.</p>`);
o += why({ t: '구현할 수 없는 것을 왜 먼저 배우나', q: 'GPS는 만들 수 없다고 슬라이드가 느낌표를 붙여 말합니다. 그렇다면 왜 이 장의 한가운데에 GPS를 놓았을까?',
 h: `<p><b>자</b>가 필요해서입니다. "이 scheduler는 얼마나 공평한가"를 말하려면 완전히 공평한 것이 무엇인지 먼저 정해야 합니다. GPS는 그 기준입니다. bit보다도 잘게 쪼개 돌아가며 보내므로, 어느 구간을 잘라 봐도 활성 connection들이 weight대로 정확히 나눠 받습니다. 이것이 9.2절의 max-min fairness를 시간의 흐름 위에서 이룬 모습입니다.</p>
<p>실제 scheduler는 packet을 통째로 보내야 하므로 GPS에서 벗어납니다. 슬라이드 28의 두 bound는 <b>얼마나 벗어나는가</b>를 재는 눈금입니다. round robin은 packet 길이가 같으면 GPS에 가깝지만, 길이가 다르면 긴 packet을 보내는 쪽이 더 받습니다. weight를 평균 길이로 나눠 고쳐도, 한 바퀴가 길어지면 그 한 바퀴 안에서는 순서가 뒤인 쪽이 오래 굶습니다. 244.2 ms는 음성에게는 긴 시간입니다. 그래서 다음 절의 WFQ가 "GPS였다면 언제 끝났을까"를 직접 계산하러 갑니다.</p>`,
 fig: fig(260, [T(20, 22, '같은 두 connection, 세 가지 보내기', { w: 1 }), T(20, 62, 'GPS', { s: 12, c: 'g', w: 1 }), ...Array.from({ length: 40 }, (_, i) => `<rect x="${150 + i * 13}" y="48" width="12" height="22" fill="${i % 2 ? C.r : C.b}" opacity="0.85"/>`), M(710, 64, '이상', { s: 11.5, c: 'g', w: 1 }),
  T(20, 122, 'round robin', { s: 12, c: 'k', w: 1 }), ...[0, 1, 2, 3].flatMap(i => [cell(150 + i * 130, 108, 24, 22, 'b', ''), cell(176 + i * 130, 108, 102, 22, 'r', '')]), M(710, 124, 'B가 4배', { s: 11.5, c: 'r', w: 1 }),
  T(20, 182, 'weight 보정', { s: 12, c: 'k', w: 1 }), ...[0, 1, 2, 3].flatMap(i => [...[0, 1, 2, 3].map(j => cell(150 + i * 130 + j * 6.5, 168, 5.5, 22, 'b', '')), cell(176 + i * 130, 168, 102, 22, 'r', '')]), M(710, 184, '평균은 같음', { s: 11.5, c: 'k', w: 1 }),
  `<line x1="150" y1="40" x2="150" y2="196" stroke="${C.n}" stroke-width="2">${an('x1', '150;670', 8)}${an('x2', '150;670', 8)}</line>`, M(380, 222, '파랑(A)은 짧은 packet, 빨강(B)은 네 배 긴 packet. 가운데 줄은 한 개씩 번갈아 보내 B가 네 배를 씁니다', { s: 11, c: 'k' }), M(380, 244, '아랫줄은 A를 한 번에 넷씩 보내 평균을 맞춥니다. 그래도 한 바퀴 안에서는 덩어리로 기다립니다', { s: 11, c: 'k' })], '윗줄이 GPS입니다. 아래 두 줄이 그것에서 얼마나 벗어나는지 보세요. 길이는 이 노트의 예입니다.', true),
 think: ['슬라이드 27이 묻습니다. "왜 이것이 공평한가? weight는 어떻게 줄 수 있나?" 한 바퀴에 weight만큼씩 보낸다고 하고 답해 보세요.', '슬라이드 31의 예에서 한 바퀴의 packet 수가 왜 2750인지 계산해 보세요. weight 1인 connection은 한 번 서비스받은 뒤 얼마나 기다리나요?'],
 basis: `GPS와 두 fairness bound는 ${sd(27)}, ${sd(28)}에, WRR과 정규화의 예는 ${sd(30)}에, T3의 예는 ${sd(31)}에 있습니다. GPS를 "자"로 본 설명과 bound의 뜻풀이, 그림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '공평함의 정밀도를 내주고 단순함을 산다', lack: 'packet마다 쓸 수 있는 <b>시간</b>. 몇 µs 안에 다음 packet을 골라야 합니다(9.2절)', spare: '짧은 구간의 공평함. best-effort 응용은 수백 ms의 치우침을 견딥니다', tech: 'queue를 차례로 돌며 정해진 개수의 packet을 보냅니다. 정렬도 계산도 없습니다.', ne: 2, paid: '<b>한 바퀴 동안의 불공평</b>(예에서 244.2 ms)과, 평균 packet 크기를 <b>미리 알아야</b> 한다는 조건',
 g: [['lack', 'packet마다의 계산', 70, 10], ['spare', '짧은 구간의 공평함', 85, 30], ['paid', '한 바퀴 동안의 치우침', 5, 60]], note: 'GPS → weighted round robin. 길이는 예시입니다.',
 h: 'WRR은 "길게 보면 공평"을 아주 싸게 줍니다. 짧게 봐도 공평해야 한다면 값을 더 내야 합니다. 그것이 WFQ입니다.',
 basis: `WRR의 두 문제는 ${sd(31)}에 있습니다. 저울질로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('창구 직원이 줄마다 한 명씩', `<p>줄이 셋이고 직원이 하나입니다. 직원이 줄을 돌며 <b>한 명씩</b> 봐줍니다. 공평해 보입니다. 그런데 대출 줄의 손님은 한 명에 30분, 예금 줄의 손님은 3분입니다. 직원의 시간은 대출 줄이 열 배를 가져갑니다. 그래서 "예금 줄은 한 번 들를 때 <b>열 명</b>" 하고 고칩니다. 하루로 보면 맞습니다. 하지만 대출 줄 차례가 돌아오는 동안 예금 줄 손님은 30분을 꼼짝없이 기다립니다. 가장 공평한 것은 직원이 <b>세 손님의 일을 1초씩 번갈아</b> 하는 것이지만(GPS), 사람의 일은 그렇게 쪼갤 수 없습니다.</p>
${fig(150, [B(40, 50, 110, 50, 'k', ['직원', '(link)'], {}), ...['예금 3분', '대출 30분', '외환 10분'].map((t, i) => B(220 + i * 180, 30, 150, 34, 'bro'[i], [t], { s: 12 })), `<circle cx="295" cy="88" r="8" fill="${C.n}">${an('cx', '295;475;655;295', 6, '0;0.1;0.75;1')}</circle>`, M(475, 118, '검은 점(직원)이 대출 줄에서 가장 오래 머뭅니다', { s: 11.5, c: 'k' }), M(380, 140, '한 명씩 번갈아 = 시간을 똑같이 나눈 것이 아닙니다', { s: 11.5, c: 'r', w: 1 })], '점이 줄마다 머무는 시간이 다릅니다.', true)}`);
o += video({ t: 'round robin에서 WFQ로', k: [['4.2', "What's Inside a Router?", KV, '<b>round robin</b>: server가 class queue들을 돌고 또 돌면서, 있으면 class마다 <b>packet 하나를 통째로</b> 보냅니다. 이어서 <b>WFQ</b>를 "일반화한 round robin"이라고 소개합니다. class i에 weight w<sub>i</sub>가 있고 한 cycle에서 w<sub>i</sub> / Σw<sub>j</sub>만큼의 서비스를 받습니다.']],
 h: `<p><b>GPS가 없습니다.</b> Kurose 강의는 round robin에서 곧바로 WFQ로 갑니다. GPS라는 이상형, 구현할 수 없다는 사실, fairness bound는 나오지 않습니다. packet 길이가 다르면 round robin이 불공평해진다는 문제도 꺼내지 않습니다. 강의에서 WFQ는 "weight가 있는 round robin"이고, Keshav의 말로는 이것이 weighted round robin에 가깝습니다.</p>
<p>그러니 Kurose로 <b>그림</b>(class별 queue, 돌아가며 서비스)을 잡고, Keshav로 <b>왜 그것만으로는 모자란지</b>(길이가 다른 packet, 긴 한 바퀴)를 읽으면 됩니다. MIT 6.033에는 이 주제가 없습니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.2의 "Scheduling policies: round robin", "Scheduling policies: weighted fair queueing" 두 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`차례로 돌아가며 묻는 방식은 7장의 polling에서도 봤습니다. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-6">🧭 7.6절 Centralized 방식</a>`, `LTE spec은 eNB scheduler의 알고리즘을 정하지 않습니다. round robin, proportional fair 같은 실제 구현은 제조사의 몫입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`, `LTE 단말은 uplink grant를 logical channel들에 나눌 때 channel마다 정해진 속도(PBR)만큼을 먼저 채웁니다. weight를 주는 한 가지 방법입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`]);

/* ---------------- 9.7 ---------------- */
o += h2('s9-7', '9.7', 'Best-effort ② — WFQ와 Finish Number');
o += book(32, '슬라이드 32–35', `<p><b>Weighted Fair Queueing (슬라이드 32).</b> 크기가 다른 packet과 weight를 더 잘 다룹니다. 생각은 이렇습니다. GPS가 가장 공평합니다. 그러니 <b>GPS를 했다면 이 packet이 언제 끝났을지</b>(finish time)를 구하고, <b>그 순서대로</b> packet을 보냅니다.</p>
<p><b>첫 시도 (슬라이드 33).</b> server가 한 round에 활성 connection마다 <b>1 bit씩</b> 서비스한다고 합시다. <b>round number</b>는 지금까지 끝낸 round의 수입니다(소수일 수 있습니다).</p>
<ul>
  <li>길이 p인 packet이 <b>빈 queue</b>에 도착했고 그때 round number가 R이면, 이 packet은 round number가 R + p일 때 끝납니다. <b>finish number = R + p</b>. 다른 connection이 몇 개인지와 <b>상관이 없습니다</b>.</li>
  <li><b>비어 있지 않은 queue</b>에 도착했고 앞 packet의 finish number가 f이면, <b>finish number = f + p</b>.</li>
  <li>finish number의 순서대로 서비스합니다.</li>
</ul>
<p><b>함정 (슬라이드 34).</b> packet이 하나도 없는 queue를 "비어 있지 않다"고 봐야 할 때가 있습니다. 예: 속도 1 bit/s인 link에 A와 B가 길이 1인 packet을 하나씩 보냅니다. 시각 1에 A의 packet이 서비스를 마쳤고 round number는 0.5입니다. A의 queue에는 packet이 없지만 비어 있지 않다고 봐야 합니다. 시각 1에 A에 도착하는 packet의 finish number는 1 + p여야 하기 때문입니다. 그래서 정의를 바꿉니다. connection은 마지막으로 서비스했거나 queue에 있는 packet의 <b>finish number가 지금의 round number보다 크면 active</b>입니다.</p>
<p><b>정리 (슬라이드 35).</b> 지금의 round number R을 안다고 하면, 길이 p인 packet의 finish number는:</p>
<table>
  <tr><th>도착한 connection</th><th>finish number</th></tr>
  <tr><td>active</td><td>앞 packet의 finish number + p</td></tr>
  <tr><td>inactive</td><td>R + p</td></tr>
</table>
<p>구현하려면 둘을 알아야 합니다. connection이 active인가, 아니라면 지금의 round number는 얼마인가. 두 물음의 답은 모두 <b>지금의 round number를 계산하는 것</b>에 달려 있습니다.</p>
${note('슬라이드 35는 "weight는 어떻게 다룰까?"를 물음으로 남깁니다. 답은 슬라이드에 없습니다. 이 노트의 풀이: weight가 w인 connection은 한 round에 w bit를 받는다고 보면, 길이 p인 packet은 p / w round 만에 끝납니다. finish number에 p 대신 p / w를 더하면 됩니다.')}`);
o += why({ t: '시각 대신 round number를 쓰는 까닭', q: '"GPS에서 끝나는 시각"을 구하고 싶다면 그냥 시각을 계산하면 될 텐데, 왜 round number라는 낯선 눈금을 들였을까?',
 h: `<p>진짜 시각으로 재면, 이미 계산해 둔 값이 <b>나중 일 때문에 바뀝니다</b>. 지금 connection이 둘이라 내 packet이 10초 뒤에 끝날 예정이었는데, 3초 뒤에 셋째 connection이 들어오면 내 몫이 줄어 끝나는 시각이 늦어집니다. 새 connection이 올 때마다 queue의 모든 packet을 다시 계산해야 합니다.</p>
<p>round number는 이 문제를 없앱니다. "한 round에 connection마다 1 bit"이므로, 길이 p인 packet은 다른 connection이 몇이든 <b>p round 만에</b> 끝납니다. connection이 늘면 한 round가 <b>시간으로는</b> 길어지지만, 끝나는 round의 <b>번호</b>는 그대로입니다. 그래서 finish number는 도착할 때 <b>한 번만</b> 계산하면 되고 다시는 바뀌지 않습니다. 변하는 것을 모두 "round number가 얼마나 빨리 가는가" 한 곳에 몰아넣은 것입니다. 슬라이드 33이 "다른 connection의 수와 상관없다!"에 느낌표를 붙인 까닭입니다.</p>`,
 fig: fig(270, [T(20, 22, 'finish number 붙이기', { w: 1 }), T(20, 44, '세 connection이 R = 0에 도착', { s: 11.5, c: 'k' }), T(20, 82, 'A', { c: 'b', w: 1 }), cell(60, 66, 160, 24, 'b', '길이 4 → F = 4'), T(20, 122, 'B', { c: 'r', w: 1 }), cell(60, 106, 80, 24, 'r', '2 → F = 2'), cell(144, 106, 80, 24, 'r', '2 → F = 4'), T(20, 162, 'C', { c: 'g', w: 1 }), cell(60, 146, 60, 24, 'g', '1 → F = 1'),
  T(420, 44, '보내는 순서 (finish number가 작은 것부터)', { s: 11.5, c: 'k', w: 1 }), ...[['g', 'C (F=1)', 40], ['r', 'B (F=2)', 70], ['b', 'A (F=4)', 100], ['r', 'B (F=4)', 70]].reduce((a, [c, t, w], i) => { a.o.push(`<g>${an('opacity', `0;0;1;1`, 8, `0;${0.1 + i * 0.18};${0.16 + i * 0.18};1`)}${cell(a.x, 66, w, 24, c, '')}${M(a.x + w / 2, 108 + (i % 2) * 16, t, { s: 11, c: 'n', w: 1 })}</g>`); a.x += w + 4; return a; }, { x: 420, o: [] }).o,
  A(240, 118, 400, 82, 'k', 1), M(380, 190, 'B의 둘째 packet: 앞 packet의 F(2) + 길이(2) = 4', { s: 11.5, c: 'r', w: 1 }), M(380, 214, '한 번 붙인 finish number는 뒤에 누가 오든 바뀌지 않습니다', { s: 12, c: 'n', w: 1 }), M(380, 240, 'F가 같은 둘(A와 B의 둘째)은 어느 쪽이 먼저여도 됩니다. 길이와 순서는 이 노트의 예입니다', { s: 11, c: 'k' })], '오른쪽에 packet이 finish number 순서로 하나씩 나타납니다. weight는 모두 같다고 했습니다.', true),
 think: ['슬라이드 34의 예를 따라가 보세요. 시각 1에 round number가 왜 1이 아니라 0.5일까요?', 'A가 한동안 쉬었다가 다시 보내기 시작하면 finish number는 "R + p"에서 다시 시작합니다. 쉬는 동안 쓰지 않은 몫을 나중에 몰아 쓸 수 있을까요? 그렇게 설계한 까닭은 무엇일까요?'],
 basis: `finish number의 규칙은 ${sd(33)}과 ${sd(35)}에, active의 정의는 ${sd(34)}에 있습니다. 시각으로 재면 다시 계산해야 한다는 설명과 그림의 예는 <b>이 노트의 풀이</b>입니다.` });
o += ana('"혼자였다면 몇 번째 바퀴에 끝났을까"', `<p>직원이 손님들의 일을 <b>한 장씩 번갈아</b> 처리한다고 <b>상상</b>합니다. 서류가 네 장인 손님은 직원이 네 바퀴를 돌면 끝납니다. 옆에 손님이 둘이든 스물이든 <b>네 바퀴</b>입니다(바퀴 하나가 길어질 뿐입니다). 은행은 손님이 올 때 번호표에 "<b>지금 바퀴 + 서류 장수</b>"를 적어 줍니다. 그리고 실제로는 일을 쪼개지 않고, <b>번호가 작은 손님부터</b> 통째로 처리합니다. 서류가 한 장인 손님은 늘 작은 번호를 받아 먼저 끝납니다. 서류를 잔뜩 든 손님은 자기 번호만 커질 뿐 남의 번호에 영향을 주지 못합니다.</p>
${fig(150, [...[['서류 1장', 'g', '바퀴 0 + 1 = 1'], ['서류 2장', 'r', '0 + 2 = 2'], ['서류 4장', 'b', '0 + 4 = 4']].map(([t, c, f], i) => B(50 + i * 235, 30, 200, 56, c, [t, '번호표: ' + f], { s: 12 })), `<rect x="46" y="26" width="208" height="64" rx="8" fill="none" stroke="${C.n}" stroke-width="2.5">${an('x', '46;46;281;281;516;516', 6, '0;0.2;0.25;0.5;0.55;1')}</rect>`, M(380, 122, '번호가 작은 손님부터 통째로 처리합니다', { s: 12, c: 'n', w: 1 }), M(380, 142, '번호는 올 때 한 번 적으면 끝입니다', { s: 11.5, c: 'k' })], '테두리가 처리 순서대로 옮겨 갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> Kurose 강의 4.2절(<a href="https://www.youtube.com/watch?v=NfHR94JAO-s" target="_blank" rel="noopener">영상</a>)의 슬라이드에는 WFQ가 한 장 있지만, 내용은 "class마다 weight가 있고 한 cycle에 weight만큼 서비스받는다"와 "class별 최소 bandwidth 보장"까지입니다. finish number, round number, active connection의 정의는 나오지 않습니다. MIT 6.033의 교재 7장에도 없습니다.</p><p>WFQ가 <b>무엇을 주는지</b>(weight대로의 몫, 최소 bandwidth)는 Kurose 4.2로, <b>어떻게 계산하는지</b>는 Keshav 슬라이드 32–38로 읽으세요. 근거: Kurose 강의 슬라이드 4.2의 "Scheduling policies: weighted fair queueing" 한 장을 읽었고, MIT 교재 7장에서 해당 내용을 찾지 못했습니다. 영상은 보지 못했습니다.</p>`);
o += lte([`"보낸 만큼 뒤로 밀린다"는 생각은 LTE 단말의 LCP에도 있습니다. channel마다 bucket(Bj)이 있어서 보낸 만큼 줄어들고, 시간이 가면 PBR만큼 다시 찹니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-6">📡 무선 6.6절 LCP</a>`, `packet을 분류해 맞는 queue를 찾는 일(header로 표 찾기)은 8장의 lookup과 같은 일입니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`]);

/* ---------------- 9.8 ---------------- */
o += h2('s9-8', '9.8', 'Best-effort ③ — Round Number 계산, 구현, 평가');
o += book(36, '슬라이드 36–40', `<p><b>Round number 계산 (슬라이드 36).</b> 순진하게는 "지금까지 끝낸 round의 수"입니다. 그런데 server가 한 round에 모든 connection을 서비스하지 못했다면? 새 connection이 round 한가운데에 끼어들면? 그래서 다시 정의합니다. round number는 <b>실수 값의 변수</b>이고, <b>지금 active한 connection의 수에 반비례하는 속도</b>로 늘어납니다. 이렇게 바꾸면 WFQ는 bit-by-bit round robin이 아니라 <b>GPS를 흉내 냅니다</b>.</p>
<p><b>문제: iterated deletion (슬라이드 37).</b> server는 packet이 도착할 때마다 round number를 다시 계산합니다. 두 계산 사이에 connection의 수는 많아야 <b>하나 늘지만</b>, <b>0까지 줄 수</b> 있습니다. 그래서 round number를 실제보다 잘못 어림하게 됩니다. 슬라이드의 그림은 round number의 축과 active connection 수를 나란히 놓고, connection이 하나 빠질 때마다 기울기가 바뀌는 모습입니다. 요령:</p>
<ol>
  <li>앞의 수(count)로 round number를 계산합니다.</li>
  <li>그 결과 어떤 connection이 inactive가 되면 다시 계산합니다.</li>
  <li>inactive가 되는 connection이 더 없을 때까지 되풀이합니다.</li>
</ol>
<p><b>구현 (슬라이드 38).</b></p>
<table>
  <tr><th>때</th><th>하는 일</th></tr>
  <tr><td>packet 도착</td><td>① source + destination 주소(또는 VCI)로 <b>분류</b>하고, 그 connection의 마지막 finish number를 찾음 ② round number를 다시 계산 ③ finish number를 계산 ④ finish number로 정렬된 <b>priority queue</b>에 넣음 ⑤ 자리가 없으면 <b>finish number가 가장 큰 packet</b>을 버림</td></tr>
  <tr><td>서비스 끝</td><td>finish number가 가장 작은 packet을 고름</td></tr>
</table>
<p><b>분석 (슬라이드 39).</b> weight가 없는 경우, GPS가 시각 t까지 connection A에서 x bit를 서비스했다면 WFQ는 적어도 <b>x − P</b> bit를 서비스했습니다(P는 망에서 가장 큰 packet). 그런데 WFQ는 GPS보다 <b>더 많이</b> 보낼 수도 있어서 absolute fairness bound는 P보다 큽니다. bound를 줄이려면, 대응하는 GPS에서 <b>이미 서비스가 시작됐을</b> packet 가운데서만 가장 작은 finish number를 고릅니다(<b>WF<sup>2</sup>Q</b>). eligible한 packet을 가리는 regulator가 필요합니다.</p>
<p><b>평가 (슬라이드 40).</b></p>
<table>
  <tr><th>좋은 점</th><th>나쁜 점</th></tr>
  <tr><td>GPS처럼 <b>protection</b>을 줌</td><td><b>connection마다의 state</b>가 필요</td></tr>
  <tr><td>worst-case <b>end-to-end delay bound</b>를 얻을 수 있음</td><td>iterated deletion이 복잡함</td></tr>
  <tr><td>사용자가 똑똑한 flow control을 쓰게 만드는 <b>유인</b>을 줌(rate 정보도 암묵적으로 줌)</td><td><b>priority queue</b>가 필요</td></tr>
</table>`);
o += why({ t: 'round number는 왜 한꺼번에 계산할 수 없나', q: '"active connection 수에 반비례하는 속도로 늘린다"면 지난 시간에 속도를 곱하면 될 것 같은데, 왜 되풀이해서 다시 계산해야 할까?',
 h: `<p>속도가 <b>그 사이에 바뀌기</b> 때문이고, 그 바뀜이 <b>계산하려는 값 자체에 달려 있기</b> 때문입니다. connection은 round number가 자기 finish number를 넘어서는 순간 inactive가 됩니다. 그러면 active한 수가 줄어 round number가 더 빨리 갑니다. 더 빨리 가면 다음 connection의 finish number를 더 일찍 넘어서고, 또 하나가 빠집니다.</p>
<p>그래서 "지난 시간 × 지금의 속도"로 한 번에 건너뛰면 틀립니다. 건너뛴 구간 안에서 누군가 빠졌는지 보고, 빠졌다면 <b>그 시점까지만</b> 옛 속도로 가고 거기서부터 새 속도로 다시 갑니다. 빠지는 connection이 없을 때까지 되풀이합니다. 이것이 iterated deletion입니다. packet 하나가 도착했을 때 connection 여럿이 줄줄이 빠질 수 있으니 일의 양이 그때그때 다릅니다. 슬라이드 40이 "복잡하다"를 약점으로 꼽은 까닭이고, 9.2절의 "packet마다의 일은 connection 수에 대해 선형보다 덜 늘어야 한다"와 부딪치는 곳입니다.</p>`,
 fig: fig(270, [T(20, 22, 'round number가 늘어나는 속도', { w: 1 }), ln(90, 220, 700, 220, C.k, 1.5), ln(90, 220, 90, 50, C.k, 1.5), M(400, 246, '시간 (link 1 bit/s)', { s: 11, c: 'k' }), T(20, 60, 'round', { s: 11, c: 'k' }), T(20, 74, 'number', { s: 11, c: 'k' }),
  `<polyline points="90,220 330,180 490,140 570,100" fill="none" stroke="${C.g}" stroke-width="3" stroke-dasharray="560" stroke-dashoffset="560">${an('stroke-dashoffset', '560;0;0', 8, '0;0.7;1')}</polyline>`, `<line x1="90" y1="220" x2="570" y2="140" stroke="${C.r}" stroke-width="2" stroke-dasharray="6 5"/>`,
  ...[[330, 180, 'F=2인 C가 빠짐'], [490, 140, 'F=4인 B가 빠짐']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.o}"/>` + ln(x, y, x, 220, C.o, 1, ' stroke-dasharray="3 3"')), M(330, 172, 'F = 2인 C가 빠짐', { s: 11, c: 'o', w: 1, a: 'end' }), M(480, 132, 'F = 4인 B가 빠짐', { s: 11, c: 'o', w: 1, a: 'end' }),
  M(200, 186, '셋: 1/3씩', { s: 11, c: 'g', w: 1 }), M(440, 198, '둘: 1/2씩', { s: 11, c: 'g', w: 1 }), M(560, 130, '하나: 1씩', { s: 11, c: 'g', w: 1, a: 'start' }), T(590, 150, '한 번에 건너뛰면', { s: 11, c: 'r', w: 1 }), T(590, 166, '(빨간 점선) 틀림', { s: 11, c: 'r', w: 1 }),
  ...[0, 2, 4, 6].map((v, i) => M(80, 224 - i * 40, String(v), { s: 10.5, c: 'k', a: 'end' })), ...[0, 6, 10, 12].map((v, i) => M([90, 330, 490, 570][i], 234, String(v), { s: 10.5, c: 'k' }))], '초록 선이 꺾이는 곳마다 connection이 하나씩 빠집니다. 빠질 때마다 속도가 달라지므로 구간을 나눠 계산해야 합니다. 숫자는 이 노트의 예입니다.', true),
 think: ['슬라이드 38은 buffer가 차면 "finish number가 가장 큰 packet"을 버립니다. 그 packet은 어떤 connection의 것일 가능성이 높을까요? 방금 도착한 packet을 버리는 것(tail drop)과 무엇이 다를까요?', '슬라이드 40의 "똑똑한 flow control을 쓰게 만드는 유인"은 무슨 뜻일까요? FCFS에서는 왜 그런 유인이 없었는지 9.5절과 견줘 보세요.'],
 basis: `round number의 새 정의는 ${sd(36)}에, iterated deletion의 요령은 ${sd(37)}에(그림은 원본을 보고 설명했습니다), 구현은 ${sd(38)}에, 평가는 ${sd(40)}에 있습니다. 왜 한 번에 계산할 수 없는지의 설명과 그림의 숫자는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'state와 계산을 내주고 protection을 산다', lack: '<b>protection</b>과 짧은 구간의 fairness. FCFS와 round robin으로는 얻지 못합니다', spare: 'switch의 memory와 계산 능력. 해마다 싸집니다', tech: 'connection마다 finish number를 기억하고, round number를 계산하고, 정렬된 queue에서 가장 작은 것을 꺼냅니다.', ne: 2, paid: '<b>connection마다의 state</b>, <b>priority queue</b>(넣을 때마다 정렬), <b>iterated deletion</b>의 복잡함',
 g: [['lack', '욕심쟁이에게 빼앗기는 몫', 75, 5], ['spare', 'switch의 state와 계산', 20, 80], ['paid', '구현의 복잡함', 10, 70]], note: 'FCFS → WFQ. 길이는 예시입니다.',
 h: '9.2절의 네 요구 가운데 첫째(구현의 쉬움)를 내주고 둘째(fairness)와 셋째(performance bound)를 산 것입니다. 넷을 한꺼번에 채우는 discipline은 이 장에 없습니다.',
 basis: `좋은 점과 나쁜 점은 ${sd(40)}에 있습니다. 네 요구와 견준 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"지금 몇 바퀴째?"를 아는 일', `<p>번호표에 "지금 바퀴 + 서류 장수"를 적으려면 <b>지금이 몇 바퀴째인지</b> 알아야 합니다. 그런데 바퀴는 상상 속의 것입니다. 상상 속 직원은 손님이 셋이면 한 바퀴에 3분, 둘이면 2분이 걸립니다. 손님이 올 때마다 은행은 장부를 폅니다. "지난번에 적은 뒤로 10분이 지났다. 그동안 셋이었으니 세 바퀴 남짓… 잠깐, 그 사이에 한 명의 일이 끝났겠구나. 거기서부터는 둘이니 더 빨리 돌았겠다. 그러면 또 한 명이 끝났겠네." 끝난 사람이 더 없을 때까지 장부를 고칩니다.</p>
${fig(150, [B(40, 36, 160, 60, 'k', ['장부', '지난 기록 뒤 10분'], { s: 12 }), ...['셋일 때: 느리게', '하나 끝남 → 둘: 빠르게', '또 끝남 → 하나: 더 빠르게'].map((t, i) => `<g>${an('opacity', '0.15;0.15;1;1', 6, `0;${0.1 + i * 0.25};${0.2 + i * 0.25};1`)}${B(230 + i * 172, 36, 164, 60, 'gob'[i], [t], { s: 11 })}</g>`), M(380, 126, '끝난 사람이 생길 때마다 거기서부터 다시 셉니다 (iterated deletion)', { s: 11.5, c: 'k' })], '상자가 차례로 켜집니다. 한 번에 끝나는 계산이 아닙니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> round number의 계산, iterated deletion, WF<sup>2</sup>Q는 Kurose 강의 슬라이드와 MIT 6.033 교재 7장에 없습니다. 두 과목 모두 WFQ의 안쪽 계산까지는 들어가지 않습니다.</p><p>다만 슬라이드 38의 마지막 줄(자리가 없으면 finish number가 가장 큰 packet을 버림)은 9.11절의 drop 전략과 이어지고, 그쪽은 두 강의에 모두 자료가 있습니다. 근거: Kurose 강의 슬라이드 4.2와 MIT 교재 7.6절을 읽고 해당 내용이 없음을 확인했습니다. 영상은 보지 못했습니다.</p>`);
o += lte([`정렬된 구조에서 가장 작은 것을 빠르게 꺼내는 일은 8장의 lookup(trie)과 같은 종류의 하드웨어 문제입니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`, `"packet마다 몇 µs"라는 제약은 6장의 bottleneck 찾기에서 출발합니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절</a>`]);
export const PB = o;
