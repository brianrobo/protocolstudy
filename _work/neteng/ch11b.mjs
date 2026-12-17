import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, skp, h2 } from './nlib.mjs';
let o = '';
/* ---------------- 11.6 ---------------- */
o += h2('s11-6', '11.6', 'Link Cost 고르기 — 막히는 길을 피하다가 생기는 흔들림');
o += book(37, '슬라이드 37–41', `<p>최단 경로는 <b>link cost</b>로 정해집니다. cost는 고정(static)일 수도, 변할(dynamic) 수도 있습니다. 어느 쪽이든 <b>cost가 그 link의 traffic 양을 정합니다</b>. cost가 낮을수록 traffic이 몰립니다. 그래서 cost가 부하에 따라 변하면 <b>oscillation</b>이 생길 수 있습니다.</p>
<p><b>Static metric (슬라이드 38).</b> 가장 단순한 것은 모든 link를 1로 두는 것, 곧 <b>min hop routing</b>입니다. 하지만 28.8 kbps modem link와 T3는 같지 않습니다. 그래서 용량에 비례한 가중치를 줍니다.</p>
<p><b>Dynamic metric의 첫 시도 (슬라이드 39).</b> 초기 ARPAnet은 cost를 <b>router queue의 길이</b>에 비례하게 했습니다. link 용량과는 무관했습니다. 망이 붐비자 문제가 쏟아졌습니다.</p>
<table>
  <tr><th>첫 시도의 문제 (슬라이드 39)</th><th>고친 것 (슬라이드 40)</th></tr>
  <tr><td>queue 길이를 <b>짧은 시간</b>으로 평균 → 잠깐의 spike가 큰 경로 변경을 부름</td><td>더 <b>긴 시간</b>으로 평균</td></tr>
  <tr><td>값의 범위가 넓음 → cost가 높은 길은 아예 무시됨</td><td>범위를 <b>좁힘</b></td></tr>
  <tr><td>queue 길이가 앞날의 부하를 알려 준다고 가정 → 실제는 <b>반대</b></td><td>cost가 link의 <b>본래 용량</b>에도 달리게 함</td></tr>
  <tr><td>잇달아 알리는 cost에 제한이 없음 → oscillation</td><td>한 번에 바뀌는 폭을 <b>제한</b></td></tr>
  <tr><td>모든 table을 <b>동시에</b> 계산 → 싼 link로 한꺼번에 몰림</td><td>계산 시각을 <b>엇갈리게</b> 하려고 함</td></tr>
</table>
<p>슬라이드 41은 이것을 그래프로 보입니다. 알린 cost와 그 결과로 생긴 부하의 관계에서 값이 안으로 감겨 들면 안정, 밖으로 돌면 흔들림입니다.</p>`);
o += why({ t: '"지금 한가한 길"이 곧 가장 막히는 길이 되는 이유', q: '막히는 길의 cost를 올려서 피하게 하는 것은 상식적인데, 왜 queue 길이는 앞날의 부하와 "반대"가 될까?',
 h: `<p>cost는 <b>측정값이면서 동시에 명령</b>이기 때문입니다. "저 link가 한가하다"고 알리는 순간 모두가 그리로 갑니다. 그러면 그 link는 한가하지 않게 됩니다. 원래 길은 비어서 다음번에는 그쪽이 "한가하다"고 알려집니다. 모두가 다시 돌아옵니다.</p>
<p>이 흔들림을 키우는 조건이 슬라이드의 다섯 줄입니다. 빠르게 반응하고(짧은 평균), 크게 반응하고(넓은 범위), <b>모두가 같은 순간에</b> 반응하면 진폭이 커집니다. 고친 방법은 모두 반응을 <b>둔하게, 작게, 엇갈리게</b> 하는 것입니다.</p>`,
 fig: fig(240, [T(20, 22, '두 길 사이를 오가는 traffic', { w: 1 }), B(40, 96, 70, 40, 'b', '출발'), B(650, 96, 70, 40, 'b', '도착'), `<path d="M110 106 Q380 20 650 106" fill="none" stroke="${C.z}" stroke-width="3"/>`, `<path d="M110 126 Q380 212 650 126" fill="none" stroke="${C.z}" stroke-width="3"/>`,
  `<path d="M110 106 Q380 20 650 106" fill="none" stroke="${C.r}" stroke-width="14" opacity="0.75">${an('stroke-width', '14;14;2;2;14', 8, '0;0.4;0.5;0.9;1')}</path>`, `<path d="M110 126 Q380 212 650 126" fill="none" stroke="${C.r}" stroke-width="2" opacity="0.75">${an('stroke-width', '2;2;14;14;2', 8, '0;0.4;0.5;0.9;1')}</path>`,
  `<g>${an('opacity', '1;1;0;0;1', 8, '0;0.4;0.5;0.9;1')}${M(380, 52, '윗길: 꽉 참 → cost 높음', { s: 12, c: 'r', w: 1 })}${M(380, 190, '아랫길: 비어 있음 → cost 낮음 → "모두 이리로"', { s: 12, c: 'g', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.5;0.9;1')}${M(380, 52, '윗길: 비어 있음 → cost 낮음 → "모두 이리로"', { s: 12, c: 'g', w: 1 })}${M(380, 190, '아랫길: 꽉 참 → cost 높음', { s: 12, c: 'r', w: 1 })}</g>`, M(380, 226, '모두가 같은 정보를 보고 같은 순간에 같은 결정을 내립니다', { s: 11.5, c: 'k' })], '빨간 띠의 굵기가 traffic입니다. 통째로 위아래를 오갑니다.', true),
 think: ['내비게이션 앱이 모든 운전자에게 같은 "빠른 길"을 알려 주면 어떻게 될까요? 앱은 이 문제를 어떻게 피할 수 있을까요?', '반응을 둔하게 하면 흔들림은 줄지만 진짜 고장에 늦게 반응합니다. 둘을 어떻게 가를 수 있을까요?'],
 basis: `cost가 traffic을 정한다는 것과 다섯 문제, 고친 방법은 ${sd(37)}, ${sd(39)}, ${sd(40)}에 있습니다. "측정값이면서 명령"이라는 설명은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '빠른 반응을 내주고 안정을 산다', lack: '<b>안정성</b>. 붐빌 때 경로가 통째로 흔들립니다', spare: '반응 속도. 몇 초 늦게 따라가도 됩니다', tech: '측정값을 오래 평균하고, 바뀌는 폭을 묶고, 계산 시각을 엇갈리게 해서 한꺼번에 뒤집히지 않게 합니다.', ne: 11, paid: '부하에 <b>덜 맞춰진</b> 길을 씁니다. 진짜 혼잡을 늦게 피하고, 싼 link가 조금 덜 쓰입니다',
 g: [['lack', '경로가 뒤집히는 횟수', 85, 15], ['spare', '부하 변화에 따라가는 속도', 90, 40], ['paid', '덜 맞춰진 길로 가는 traffic', 10, 40]], note: '초기 ARPAnet metric → 고친 metric. 길이는 예시입니다.',
 h: '6장의 <b>hysteresis</b>와 <b>randomization</b>이 그대로 쓰였습니다. 바뀌는 폭을 묶는 것은 hysteresis, 계산 시각을 엇갈리게 하는 것은 동시에 움직이는 것을 흩는 일입니다.',
 basis: `고친 다섯 가지는 ${sd(40)}에 있습니다. hysteresis와 흩기는 <a class="xlink to-neteng" href="ch06-system-design.html#s6-11">🧭 6.11절</a>, <a class="xlink to-neteng" href="ch06-system-design.html#s6-9">🧭 6.9절</a>에서 다뤘습니다. 이 둘과 잇는 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"지금 한가한 도로" 전광판', `<p>도시 입구에 <b>전광판</b>이 있습니다. "강변도로 한가함." 이것을 본 차가 모두 강변도로로 갑니다. 5분 뒤 전광판이 바뀝니다. "강변도로 정체, 시내도로 한가함." 이번에는 모두 시내로 갑니다. 전광판은 정확했지만 <b>모두가 같은 것을 보고 같은 순간에 움직였기</b> 때문에 정체가 자리를 옮겨 다닐 뿐입니다. 전광판을 10분 평균으로 느리게 바꾸고, "한가함" 대신 "조금 나음" 정도로만 적으면 차가 나뉘어 갑니다.</p>
${fig(160, [B(40, 40, 200, 50, 'k', ['전광판', '강변도로 한가함'], {}), ...[0, 1, 2, 3, 4].map(i => `<rect x="${300 + i * 44}" y="${52}" width="30" height="18" rx="4" fill="${C.b}">${an('y', '52;52;112;112;52', 8, `0;${(.1 + i * .03).toFixed(2)};${(.2 + i * .03).toFixed(2)};${(.6 + i * .03).toFixed(2)};${(.7 + i * .03).toFixed(2)}`)}</rect>`), `<line x1="290" y1="80" x2="720" y2="80" stroke="${C.z}" stroke-dasharray="4 4"/>`, T(560, 66, '시내도로', { s: 12, c: 'k' }), T(560, 126, '강변도로', { s: 12, c: 'k' }), M(380, 152, '차 다섯 대가 함께 내려갔다가 함께 올라옵니다', { s: 11.5, c: 'k' })], '파란 차들이 전광판을 보고 한꺼번에 길을 바꿉니다.', true)}`);
o += video({ t: '부하에 따른 cost와 oscillation', k: [['5.2', 'Routing Algorithms (link state 부분의 끝)', ['bdh2kfgxVuw'], 'cost가 traffic 양에 달릴 때 생기는 <b>route oscillation</b>을 노드 4개의 고리로 보여 줍니다. 계산할 때마다 traffic이 시계 방향과 반시계 방향을 오갑니다.']],
 m: [[11, 'Network Layer, Routing', 'kIErDkOepts', '7.4.2절', 53, '"더 좋은 길"의 기준으로 hop 수, link의 data rate, 그리고 queue 길이를 재서 알리는 방법을 차례로 듭니다.']],
 h: `<p><b>Keshav가 더 깊습니다.</b> Kurose는 흔들림이 <b>있다</b>는 것을 한 장으로 보이고, MIT 교재는 metric의 종류를 한 문단으로 듭니다. ARPAnet이 실제로 겪은 다섯 문제와 고친 방법을 표로 맞대어 놓은 것은 Keshav 슬라이드뿐입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 5.2의 "oscillations possible" 한 장을, MIT는 교재 7.4.2절(${skp(53)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 cell 재선택도 같은 문제를 가집니다. 두 cell의 세기가 비슷하면 왔다 갔다 합니다. 그래서 순위에 <b>hysteresis</b>를 얹고 일정 시간 계속될 때만 옮깁니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-7">📡 무선 2.7절</a>`, `연결 중의 측정 보고도 offset, hysteresis, time-to-trigger로 "잠깐 좋아진 것"을 걸러 냅니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-9">📡 무선 3.9절</a>`]);

/* ---------------- 11.7 ---------------- */
o += h2('s11-7', '11.7', 'Hierarchical Routing — 모르는 것이 힘');
o += book(43, '슬라이드 43–50', `<p><b>왜 필요한가.</b> 망이 크면 routing table도 큽니다. 최단 경로 계산이 오래 걸리고, DV와 LSP를 주고받는 데 대역이 낭비됩니다. 해법은 <b>hierarchical routing</b>입니다.</p>
<ul>
  <li>망을 <b>domain</b>들로 나눕니다.</li>
  <li><b>gateway</b>가 domain을 잇습니다.</li>
  <li>domain 안의 컴퓨터는 <b>바깥 컴퓨터를 모릅니다</b>.</li>
  <li>gateway는 <b>다른 gateway만</b> 압니다.</li>
</ul>
<p><b>예의 특징 (슬라이드 44).</b> 단계마다 router가 몇 개뿐입니다. 하지만 엄격한 계층은 아닙니다. gateway는 여러 routing protocol에 참여합니다. 그리고 <b>묶이지 않는(non-aggregable) 주소</b>가 core의 table을 키웁니다.</p>
<p><b>Internet의 계층 (슬라이드 45).</b> 주소가 세 단계입니다. network number, subnet number, host number. core는 <b>network까지만</b> 광고하고 subnet은 광고하지 않습니다(예: 135.104.*, 192.20.225.*). 그래도 1996년 core router에는 network가 약 <b>8만 개</b> 있었습니다.</p>
<p><b>External record와 summary record (슬라이드 46).</b> domain에 gateway가 여럿이면 어느 gateway로 나갈지 알아야 합니다.</p>
<table>
  <tr><th>record</th><th>누구에게</th><th>무엇을</th></tr>
  <tr><td><b>external</b></td><td>domain <b>안</b>의 노드에게</td><td>바깥 목적지로 가려면 어느 gateway가 가까운지</td></tr>
  <tr><td><b>summary</b></td><td><b>backbone</b>에게</td><td>안쪽 노드로 가려면 어느 gateway로 들어와야 하는지</td></tr>
</table>
<p>두 record에는 gateway에서 그 노드까지의 <b>거리</b>가 들어 있습니다. 슬라이드는 이것이 "distance vector와 link state를 하나로 묶는다"고 적습니다.</p>
<p><b>Interior와 exterior (슬라이드 47–50).</b> Internet의 routing은 세 단계입니다. 맨 위는 <b>autonomous system(AS)</b>을 잇는 backbone, 그다음은 AS 안, 맨 아래는 LAN 안입니다.</p>
<ul>
  <li><b>Exterior gateway protocol</b>: AS의 gateway 사이. <b>서로 믿지 않는</b> router끼리입니다. 누구를 믿고 어떤 길을 허락할지 알려 줘야 합니다. 뒷문(backdoor)으로 남의 traffic이 지나가는 것이 문제입니다.</li>
  <li><b>Interior gateway protocol</b>: AS 안. 훨씬 쉽습니다. 보통 AS를 <b>area</b>로 나누고 area 사이에 external, summary record를 씁니다.</li>
  <li><b>이을 때의 문제</b>: 방식(DV와 LS)과 cost metric이 서로 다를 수 있습니다. 바꿔 주고, cost는 공통분모로 맞추고, 필요하면 사람이 손봅니다.</li>
</ul>`);
o += why({ t: '덜 알려 주는데 왜 더 잘 될까', q: '바깥 정보를 감추면 최단 경로를 못 찾을 수도 있는데, 왜 일부러 "모르게" 만들까?',
 h: `<p>알아야 할 것의 수가 <b>곱</b>에서 <b>합</b>으로 줄기 때문입니다. domain이 100개이고 저마다 router가 100개라고 합시다. 계층이 없으면 router 하나가 목적지 <b>10,000개</b>를 알아야 합니다. 계층이 있으면 자기 domain의 100개와 다른 domain 99개, 합쳐 <b>199개</b>만 압니다. link 하나가 끊겨도 그 소식은 domain 안에서 멈춥니다.</p>
<p>값은 <b>길이 조금 길어질 수 있다</b>는 것입니다. 바깥 domain은 한 점으로만 보이므로, 그 안의 어느 구석이 가까운지는 모릅니다. external record와 summary record는 이 손실을 줄이려고 gateway까지의 <b>거리만</b> 살짝 내보이는 장치입니다.</p>`,
 fig: fig(250, [T(20, 22, 'router 하나가 알아야 하는 목적지', { w: 1 }), T(20, 52, '계층 없음', { s: 12, c: 'r', w: 1 }), T(400, 52, '계층 있음', { s: 12, c: 'g', w: 1 }), ...Array.from({ length: 60 }, (_, i) => `<circle cx="${34 + (i % 15) * 22}" cy="${76 + Math.floor(i / 15) * 22}" r="6" fill="${C.r}" opacity="0.7"/>`), M(190, 176, '모든 점을 하나씩: 100 × 100 = 10,000줄', { s: 12, c: 'r', w: 1 }),
  `<rect x="404" y="64" width="150" height="90" rx="10" fill="#edf7f1" stroke="${C.g}"/>`, ...Array.from({ length: 12 }, (_, i) => `<circle cx="${424 + (i % 6) * 22}" cy="${86 + Math.floor(i / 6) * 22}" r="6" fill="${C.g}"/>`), M(479, 144, '내 domain: 100줄', { s: 11.5, c: 'g', w: 1 }), ...[0, 1, 2].map(i => `<rect x="${580 + i * 54}" y="${80}" width="44" height="44" rx="8" fill="#f4f6f9" stroke="${C.k}"/>` + M(602 + i * 54, 107, '?', { c: 'k', w: 1 })), M(660, 144, '남의 domain: 99줄', { s: 11.5, c: 'k', w: 1 }), M(570, 176, '100 + 99 = 199줄', { s: 12, c: 'g', w: 1 }),
  `<circle cx="424" cy="86" r="7" fill="${C.b}">${an('cx', '424;534;602;602', 6, '0;0.4;0.8;1')}${an('cy', '86;108;102;102', 6, '0;0.4;0.8;1')}</circle>`, M(380, 216, '바깥 domain은 상자 하나로만 보입니다. 안에서 어디로 갈지는 그쪽 gateway의 일입니다', { s: 11.5, c: 'k' }), M(380, 236, '숫자는 예시입니다', { s: 11, c: 'k' })], '파란 점이 packet입니다. 자기 domain 안에서는 자세히, 바깥은 상자 단위로 갑니다.', true),
 think: ['회사 하나가 통신사 두 곳에 함께 이어져 있으면(multi-homing) 그 주소는 어느 묶음에 넣어야 할까요? (슬라이드 44의 non-aggregable)', '계층 주소를 쓰면 노트북을 다른 도시로 들고 갔을 때 예전 주소를 그대로 쓸 수 없습니다. 왜일까요? (11.13절로 이어집니다)'],
 basis: `domain과 gateway, "unaware of outside"는 ${sd(43)}에, non-aggregable은 ${sd(44)}에, 8만 개는 ${sd(45)}에 있습니다. 100 × 100의 셈은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '최단 경로를 조금 내주고 표를 줄인다', lack: 'router의 <b>table 크기</b>와 routing 메시지가 쓰는 <b>대역</b>', spare: '경로의 품질. 조금 돌아가도 닿기만 하면 됩니다', tech: '주소를 계층으로 나누고 domain 밖에는 묶음 하나만 광고합니다. 자세한 것은 그 domain의 gateway에게 맡깁니다.', ne: 7, paid: '<b>최단이 아닌 길</b>을 쓸 수 있습니다. 주소가 위치에 묶여, 자리를 옮긴 호스트는 주소를 바꿔야 합니다',
 g: [['lack', 'core router의 table 크기', 95, 20], ['spare', '경로가 최단에 가까운 정도', 100, 80], ['paid', '주소가 위치에 묶이는 정도', 5, 80]], note: '평평한 주소 → 계층 주소. 길이는 예시입니다.',
 h: 'MIT 교재는 이 값을 두 가지로 적습니다. 하나는 길이 최단이 아닐 수 있다는 것, 다른 하나는 <b>들고 다니는 컴퓨터가 옛 주소를 쓸 수 없다</b>는 것입니다. 뒤의 문제가 11.13절의 mobile routing입니다.',
 basis: `두 가지 값은 Saltzer·Kaashoek 교재 7.4.3절(${skp(57)}–58)에 있습니다. table 크기와 대역이 모자란다는 것은 ${sd(43)}에 있습니다. 맞바꿈으로 묶은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('"경상도 방면"이라는 표지', `<p>서울의 이정표에는 <b>"부산 해운대구 우동"</b>이 없습니다. <b>"부산 방면"</b>만 있습니다. 부산에 들어가면 "해운대", 해운대에 들어가면 "우동"이 나옵니다. 서울의 관리인은 부산 골목이 공사 중인지 몰라도 됩니다. 다만 부산으로 들어가는 나들목이 둘이면 어느 쪽이 우동에 가까운지는 서울에서 알 수 없습니다. 그래서 나들목이 <b>"나는 우동까지 12 km"</b>라고만 살짝 알려 줍니다(summary record).</p>
${fig(160, [B(40, 50, 140, 54, 'b', ['서울의 이정표', '부산 방면 →'], { s: 12 }), A(184, 77, 256, 77, 'k'), B(260, 50, 150, 54, 'o', ['부산의 이정표', '해운대 →'], { s: 12 }), A(414, 77, 486, 77, 'k'), B(490, 50, 150, 54, 'g', ['해운대의 이정표', '우동 →'], { s: 12 }), dot('r', '110;335;565;700', '124;124;124;124', 7, '0;0.33;0.66;1', 7), M(380, 150, '가까이 갈수록 표지가 자세해집니다', { s: 11.5, c: 'k' })], '빨간 차가 세 단계의 이정표를 차례로 지납니다.', true)}`);
o += video({ t: '규모와 자치, 두 가지 이유', k: [['5.3', 'Intra-AS Routing in the Internet: OSPF', ['iUQmn3nNjaI'], '앞 절까지의 가정("모든 router가 같고 망이 평평하다")이 실제와 다르다며 시작합니다. 이유를 둘로 듭니다. <b>규모</b>(목적지가 수십억)와 <b>관리의 자치</b>(망마다 자기 routing을 정하고 싶다). AS, gateway router, intra-AS와 inter-AS를 정의합니다.']],
 m: [[11, 'Network Layer, Routing', 'kIErDkOepts', '7.4.3절', 56, '주소를 "region, station" 두 부분으로 나누는 예로 설명합니다. region 11의 router는 region 12에게 <b>경로 하나</b>만 광고합니다. forwarding table도 두 부분으로 나뉩니다.']],
 h: `<p><b>세 설명이 강조하는 곳.</b> Keshav는 gateway가 여럿일 때의 <b>external, summary record</b>를 설명합니다. 다른 두 자료에 없는 부분입니다. Kurose는 계층이 필요한 이유에 <b>"자치"</b>를 넣습니다. 기술이 아니라 조직의 이유입니다. MIT 교재는 계층 주소가 <b>주소 나눠 주기</b>도 쉽게 한다는 점(region 번호는 중앙에서, station 번호는 지역에서)과 그 부작용 두 가지를 함께 적습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 5.3의 앞부분을, MIT는 교재 7.4.3절(${skp(56)}–58)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE도 위치를 계층으로 봅니다. 망은 idle 단말이 <b>어느 cell</b>에 있는지 모르고 <b>어느 Tracking Area 목록</b> 안인지만 압니다. 자세한 것은 paging으로 그때 찾습니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-5">📡 무선 2.5절</a>`, `계층을 쌓아 위쪽이 아는 것을 줄이는 기법 자체는 6장에서 다뤘습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절 Hierarchy</a>`]);

/* ---------------- 11.8 ---------------- */
o += h2('s11-8', '11.8', 'Internet의 Routing Protocol — RIP, OSPF, EGP, BGP, PNNI');
o += book(52, '슬라이드 52–57', `<table>
  <tr><th>protocol</th><th>자리</th><th>방식</th><th>슬라이드가 적은 특징</th></tr>
  <tr><td><b>RIP</b></td><td>interior</td><td>distance vector</td><td>cost는 <b>hop 수</b>. 무한대 = <b>16</b>. distance vector를 <b>30초</b>마다 교환. split horizon. 작은 subnet에 쓸 만하고 설치가 쉬움</td></tr>
  <tr><td><b>OSPF</b></td><td>interior</td><td>link state</td><td><b>area</b>로 AS 안을 계층화. 복잡함(LSP database를 지켜야 함). <b>designated router</b>로 상대할 끝점의 수를 줄임</td></tr>
  <tr><td><b>EGP</b></td><td>exterior</td><td>distance vector</td><td>원조 exterior protocol. cost가 128(닿음) 아니면 255(안 닿음)뿐인 <b>reachability protocol</b>. 그래서 backbone에 loop가 없어야 함. 관리자가 peer를 고를 수 있고, cost를 128보다 작게 해 backdoor를 허용</td></tr>
  <tr><td><b>BGP</b></td><td>exterior</td><td><b>path vector</b></td><td>distance vector에 <b>길 전체</b>와 <b>policy attribute</b>를 붙임. loop가 없음이 보장됨. tree가 아닌 backbone도 됨. <b>TCP</b>로 전달(믿을 만하지만 TCP의 flow control을 받음). policy 설정이 복잡함</td></tr>
  <tr><td><b>PNNI</b></td><td>ATM</td><td>link state</td><td>계층이 <b>여러 단계</b>. 각 단계의 switch controller가 <b>peer group</b>을 이루고 <b>group leader</b>를 둠. leader는 윗단계 group의 구성원. leader가 group을 <b>요약</b>해 위에 알림. LSP에 link별 <b>QoS metric</b>을 붙일 수 있고, 이것으로 call setup packet의 <b>source route</b>를 계산</td></tr>
</table>`);
o += why({ t: 'BGP가 숫자 대신 길을 통째로 싣는 이유', q: 'AS 사이에서는 거리 하나만 알리면 훨씬 가벼울 텐데, BGP는 왜 지나온 AS의 목록 전체를 실을까?',
 h: `<p>AS 사이에는 <b>공통의 cost가 없습니다</b>. 한 회사는 hop 수로, 다른 회사는 요금으로, 또 다른 회사는 계약으로 길을 고릅니다. 숫자를 더해 봐야 뜻이 없습니다. 그러면 distance vector의 "더 작은 숫자를 고른다"는 규칙이 loop를 막아 주지 못합니다.</p>
<p>길 전체를 실으면 두 가지가 풀립니다. 받은 길에 <b>내 번호가 있으면 버린다</b>는 규칙 하나로 loop가 사라집니다. 숫자가 뜻하는 바를 맞출 필요가 없습니다. 그리고 "<b>저 회사를 지나는 길은 쓰지 않겠다</b>" 같은 policy를 길을 보고 정할 수 있습니다. EGP가 "닿는다, 안 닿는다"만 알려서 backbone이 tree 모양이어야 했던 제약도 사라집니다.</p>`,
 fig: fig(252, [T(20, 22, '길에 내 이름이 있으면 버린다', { w: 1 }), ...[['AS1', 110, 110], ['AS2', 300, 60], ['AS3', 300, 160], ['AS4', 500, 110]].map(([n, x, y]) => `<ellipse cx="${x}" cy="${y}" rx="46" ry="24" fill="#eef4fb" stroke="${C.b}" stroke-width="2"/>` + M(x, y + 5, n, { w: 1, c: 'b' })), ...[[152, 98, 256, 68], [152, 122, 256, 152], [344, 68, 456, 100], [344, 152, 456, 120], [300, 84, 300, 136]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${C.z}" stroke-width="2"/>`), `<rect x="566" y="96" width="60" height="28" rx="6" fill="#edf7f1" stroke="${C.g}"/>`, M(596, 115, 'X', { c: 'g', w: 1 }), `<line x1="546" y1="110" x2="566" y2="110" stroke="${C.z}" stroke-width="2"/>`,
  dot('g', '500;300;110;110', '110;60;110;110', 8, '0;0.4;0.8;1', 6), `<g>${an('opacity', '0;1;1;0;0', 8, '0;0.05;0.38;0.42;1')}${M(410, 60, '"AS4, X"', { s: 12, c: 'g', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.42;0.46;0.95;1')}${M(196, 62, '"AS2, AS4, X"', { s: 12, c: 'g', w: 1 })}</g>`,
  `<g>${an('opacity', '0;0;1;1', 8, '0;0.82;0.86;1')}${B(40, 196, 330, 44, 'r', ['AS1이 AS3에게서 "AS3, AS2, AS1, …"을 받으면', '내 이름이 있음 → 버림'], { s: 11.5 })}</g>`, T(410, 222, '숫자를 비교할 필요가 없습니다', { s: 12, c: 'k' })], '초록 점이 광고입니다. AS를 하나 지날 때마다 그 AS의 이름이 앞에 붙습니다.', true),
 think: ['BGP가 TCP 위에서 돈다는 것은 routing 정보가 "지금 routing이 되고 있는 길"로 전달된다는 뜻입니다. 길이 끊기면 그 소식은 어떻게 전해질까요?', 'policy를 사람이 손으로 적습니다. 한 회사가 실수로 "나는 모든 곳에 닿는다"고 광고하면 무슨 일이 생길까요?'],
 basis: `BGP의 특징(path vector, policy attribute, loop-free, TCP)과 EGP의 한계는 ${sd(55)}, ${sd(56)}에 있습니다. 공통 cost가 없어서라는 설명은 <b>이 노트의 풀이</b>입니다. 받은 길에 자기 이름이 있으면 버린다는 규칙은 Saltzer·Kaashoek 교재 7.4.2절(${skp(53)})에 있습니다.` });
o += ana('회사마다 다른 배달 규칙', `<p>택배 회사가 여럿입니다. 회사 <b>안</b>에서는 가장 빠른 길로 보냅니다(RIP, OSPF). 회사 <b>사이</b>에서는 다릅니다. "우리 화물은 A사 창고를 거치지 않는다"는 계약이 있습니다. 그래서 물건을 넘길 때 <b>"이 길은 B사, D사를 거쳐 부산에 갑니다"</b>라는 경유 목록을 함께 줍니다(BGP). 목록에 자기 회사 이름이 보이면 받지 않습니다. 돌고 있다는 뜻이기 때문입니다.</p>
${fig(156, [B(30, 44, 150, 60, 'b', ['회사 안', '가장 빠른 길'], {}), B(230, 44, 150, 60, 'o', ['회사 사이', '계약에 맞는 길'], {}), B(450, 44, 280, 60, 'k', ['넘길 때 붙이는 쪽지', '"B사 → D사 → 부산"'], {}), A(184, 74, 226, 74, 'k'), A(384, 74, 446, 74, 'k'), dot('r', '105;305;590;590', '122;122;122;122', 6, '0;0.4;0.8;1', 6), M(380, 146, '안에서는 속도, 사이에서는 약속이 먼저입니다', { s: 11.5, c: 'k' })], '빨간 점이 회사 안, 회사 사이, 쪽지 순서로 넘어갑니다.', true)}`);
o += video({ t: 'OSPF와 BGP를 지금의 눈으로', k: [['5.3', 'Intra-AS Routing in the Internet: OSPF', ['iUQmn3nNjaI'], 'RIP는 "이제 널리 쓰이지 않는다"고 하고, OSPF와 거의 같은 IS-IS, Cisco의 EIGRP를 함께 듭니다. OSPF의 <b>두 단계 계층</b>(area와 backbone), area border router의 요약을 그림으로 봅니다.'], ['5.4', 'Routing Among the ISPs: BGP', ['2rV4tJkP-CQ'], '<b>eBGP와 iBGP</b>, 메시지 네 가지(OPEN, UPDATE, KEEPALIVE, NOTIFICATION), 속성 AS-PATH와 NEXT-HOP, 고객과 제공자 관계로 정하는 policy, 그리고 <b>hot potato routing</b>을 다룹니다.']],
 m: [[11, 'Network Layer, Routing', 'kIErDkOepts', '7.4.2절', 54, '교재가 가르친 path vector 알고리즘이 바로 BGP의 방식이라고 한 줄로 잇습니다.']],
 h: `<p><b>27년의 차이.</b> Keshav 슬라이드(1997)는 EGP와 ATM의 PNNI를 BGP와 나란히 놓습니다. Kurose 강의(2020)에는 EGP와 PNNI가 없고, 대신 BGP가 한 절을 통째로 차지합니다. Keshav가 한 줄로 적은 "policy가 복잡하다"가 Kurose에서는 <b>누구에게 무엇을 광고하지 않을 것인가</b>라는 구체적인 예가 됩니다. 한편 PNNI의 "leader가 group을 요약해 위로 올린다"는 구조는 Kurose에 없으므로 Keshav에서 봐야 합니다.</p>
<p><b>hot potato routing</b>은 Keshav에 없는 개념입니다. AS 안의 router가 바깥 목적지로 가는 출구를 고를 때, 바깥에서 얼마나 먼지는 보지 않고 <b>자기 AS 안에서 가장 가까운 gateway</b>로 내보내는 것입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 5.3, 5.4를, MIT는 교재 7.4.2절(${skp(54)})의 한 문장("The Border Gateway Protocol, which uses a path vector algorithm similar to the one described above")을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`routing 정보를 TCP에 실으면 TCP의 성질을 함께 받습니다. LTE는 제어 신호(S1-MME)에 TCP가 아니라 <b>SCTP</b>를 골랐습니다. 왜 그랬는지를 생각해 보는 물음이 1장에 있습니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5">📡 무선 1.5절</a>`, `"서로 믿지 않는 사이"의 약속은 LTE에서 통신사 사이의 <b>로밍</b>으로 나타납니다. 어느 망을 쓸지는 단말이 아니라 가입 계약이 정합니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-4">📡 무선 2.4절</a>`]);

/* ---------------- 11.9 ---------------- */
o += h2('s11-9', '11.9', 'Broadcast LAN 안에서의 Routing — 끝 단말이 푸는 문제');
o += book(59, '슬라이드 59–61', `<p>지금까지는 router의 이야기였습니다. <b>끝 단말(endpoint)</b>에서는 무슨 일이 생길까요? point-to-point link라면 문제가 없습니다. 보낼 곳이 하나뿐입니다. <b>broadcast LAN</b>에서는 네 가지를 알아야 합니다.</p>
<ol>
  <li>이 packet의 목적지가 <b>같은 LAN 안</b>인가?</li>
  <li>그렇다면 그 목적지의 <b>datalink 주소</b>는?</li>
  <li>아니라면 LAN의 <b>어느 router</b>에게 줄까?</li>
  <li>그 router의 datalink 주소는?</li>
</ol>
<p><b>Internet의 답 (슬라이드 60).</b></p>
<ul>
  <li>같은 LAN의 host는 <b>subnet 주소가 같습니다</b>. 그래서 1번은 주소만 보면 압니다.</li>
  <li>datalink 주소는 <b>ARP</b>로 찾습니다. 요청을 <b>broadcast</b>하면 그 IP 주소의 주인이 답합니다.</li>
  <li>router는 주기적으로 <b>router advertisement</b>를 보냅니다. 선호도(preference level)와 유효 시간(time to live)이 붙어 있습니다. host는 가장 선호되는 router를 고르고, 시간이 지난 기록은 지웁니다. <b>solicitation</b>을 보내 router가 바로 답하게 할 수도 있습니다.</li>
</ul>
<p><b>Redirection (슬라이드 61).</b> 가장 좋은 router는 어떻게 고르나? 일단 <b>아무 router</b>에게 보냅니다. 그 router의 next hop이 같은 LAN의 다른 router이면 host에게 <b>redirect</b> 메시지를 줍니다. host는 다음부터 그것을 씁니다.</p>`);
o += why({ t: '단말이 routing protocol을 돌리지 않는 이유', q: 'host도 routing protocol에 참여하면 처음부터 가장 좋은 router를 알 텐데, 왜 "아무에게나 보내고 고쳐 받는" 방식을 썼을까?',
 h: `<p>host는 수가 많고, 자주 켜지고 꺼지고, 성능이 제각각입니다. 이들이 모두 distance vector를 주고받으면 LAN은 routing 메시지로 찹니다. 게다가 host에게 필요한 것은 <b>전체 지도가 아니라 첫 한 걸음</b>뿐입니다.</p>
<p>그래서 일을 나눴습니다. router는 이미 답을 알고 있으니, host가 <b>틀렸을 때만</b> 한마디 해 줍니다. 처음 한 번은 packet이 한 hop 돌아가지만, 그 뒤로는 바른 길입니다. 자주 일어나는 경우(이미 맞는 router를 쓰는 경우)에는 아무 비용이 없습니다.</p>`,
 fig: seq('틀리면 그때 고쳐 준다', [['host', 'b'], ['router R1', 'o'], ['router R2', 'g'], ['바깥', 'k']], [[0, 1, '① 일단 R1에게', 'b'], [1, 2, '② R1의 next hop은 R2', 'o'], [2, 3, '③ 전달', 'g'], [1, 0, '④ redirect: "다음부터 R2로"', 'r'], [0, 2, '⑤ 바로 R2에게', 'g'], [2, 3, '⑥ 전달', 'g']], '첫 packet만 R1을 거칩니다. redirect를 받은 뒤로는 R2로 바로 갑니다.', { w: 96, dy: 34 }),
 think: ['나쁜 뜻을 가진 기기가 거짓 redirect를 보내면 host의 packet은 어디로 갈까요?', 'ARP 요청은 LAN의 모든 기기가 받습니다. LAN이 아주 커지면 무엇이 문제일까요?'],
 basis: `네 가지 물음과 답, redirect는 ${sd(59)}–${sd(61)}에 있습니다. host가 routing protocol에 참여하지 않는 까닭은 <b>이 노트의 풀이</b>입니다.` });
o += ana('아파트 단지의 경비실', `<p>같은 동에 사는 이웃에게는 직접 갑니다. 호수만 알면 됩니다. 몇 호인지 모르면 복도에서 <b>"김철수 씨 댁이 어디예요?"</b>라고 외칩니다(ARP). 본인이 "저요, 703호요" 하고 답합니다. 단지 밖으로 보낼 것은 <b>경비실</b>(router)에 맡깁니다. 정문 경비실에 맡겼더니 "그쪽은 후문이 가까워요. 다음부터는 후문 경비실로 가세요"라고 알려 줍니다(redirect).</p>
${fig(160, [B(40, 50, 120, 54, 'b', ['나', '몇 호지?'], {}), `<g>${an('opacity', '0;1;1;0;0', 8, '0;0.05;0.35;0.4;1')}${M(300, 40, '"김철수 씨 댁이 어디예요?" (모두에게)', { s: 12, c: 'o', w: 1 })}${A(164, 64, 440, 64, 'o', 1)}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.45;0.9;1')}${M(300, 112, '"저요, 703호요" (나에게만)', { s: 12, c: 'g', w: 1 })}${A(440, 92, 164, 92, 'g')}</g>`, ...[0, 1, 2].map(i => B(450 + i * 96, 50, 84, 54, i === 1 ? 'g' : 'k', [(701 + i * 2) + '호', i === 1 ? '김철수' : ''], { s: 12 })), M(380, 148, '묻는 것은 모두에게, 답은 한 사람만 합니다', { s: 11.5, c: 'k' })], '주황 화살표는 복도에 외치는 물음, 초록 화살표는 주인의 답입니다.', true)}`);
o += video({ t: '강의 영상은 없고, 읽을거리는 있습니다', k: [['6.1', 'Introduction to the Link Layer', ['lMGWJZLTulY'], 'link layer가 하는 일의 전체 그림입니다. ARP를 다루는 6.4절(Switched Local Area Networks)은 <b>영상이 없고</b> 슬라이드와 문제만 있습니다.'], ['5.6', 'ICMP', ['EHV0Q0R--Ns'], 'ICMP 메시지의 종류를 표로 보입니다. 그 표에 <b>route advertisement</b>(type 9)와 <b>router discovery</b>(type 10)가 있습니다. 슬라이드 60의 router advertisement, solicitation이 실제로는 ICMP 메시지라는 뜻입니다. redirect는 그 표에 없습니다.']],
 m: [[10, 'Layering and Link Layer', 'r0o9DJmvYNg', '7.8절', 100, '교재의 사례 연구 "Mapping the Internet to the Ethernet"에 7.8.4절 The Address Resolution Protocol이 있습니다.']],
 h: `<p>이 절은 강의 영상으로 바로 이어지는 곳이 없습니다. ARP를 더 보려면 Kurose의 6.4절 슬라이드나 MIT 교재 7.8절을 읽는 편이 낫습니다.</p>`,
 basis: 'Kurose의 6장 강의 목록에서 6.4절에 영상 링크가 없음을 확인했습니다. 5.6절은 강의 슬라이드의 ICMP 메시지 표를 읽고 적었습니다. MIT 교재는 차례에서 7.8.4절의 제목만 확인했고 본문은 읽지 않았습니다. 6.033 수업 일정에는 9번 recitation의 주제가 Ethernet이라고 적혀 있습니다.' });
o += lte([`"모두에게 묻고 본인만 답한다"는 LTE의 <b>paging</b>과 닮았습니다. 망이 여러 cell에 단말의 ID를 방송하면, 자기 ID를 본 단말만 연결을 시작합니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-3">📡 무선 3.3절</a>`, `유효 시간이 붙은 광고를 받아 두었다가 시간이 지나면 지우는 것은 <b>soft state</b>입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절</a>`]);
export const PB = o;
