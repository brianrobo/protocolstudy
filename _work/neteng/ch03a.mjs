import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K11 = ['1.1', 'What is the Internet?', ['74sEFYBBRAY']], K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K14 = ['1.4', 'Performance', ['hm1y4LsphQQ']], K17 = ['1.7', 'History', ['l4q8iuqbuiQ']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];

/* ---------------- 3.1 ---------------- */
o += h2('s3-1', '3.1', 'Internet의 크기와 생김새 — 느슨한 Hierarchy');
o += book(2, '슬라이드 2–3', `<p><b>My how you've grown! (슬라이드 2).</b> Internet은 1969년부터 <b>해마다 크기가 두 배</b>가 됐습니다. 1996년에 computer 1천만 대가 들어왔고, 1997년 7월까지 1천만 대가 더 들어올 것입니다. 곧 전화가 있는 사람은 누구나 email 계정도 가질 것 같습니다.</p>
<p><b>What does it look like? (슬라이드 3).</b> <b>multilevel hierarchy로 짜인, network들의 loose collection</b>입니다.</p>
<table>
  <tr><th>층</th><th>슬라이드의 숫자</th></tr>
  <tr><td>hub나 router에 이어진 machine</td><td>10–100대 (service provider는 dialup이나 wireless link로도 이어 줍니다)</td></tr>
  <tr><td>department backbone 위의 router</td><td>수십</td></tr>
  <tr><td>campus backbone에 이어진 department backbone</td><td>수십</td></tr>
  <tr><td>regional service provider에 이어진 campus backbone</td><td>수십</td></tr>
  <tr><td>national backbone으로 이어진 regional service provider</td><td>수백</td></tr>
  <tr><td>international trunk로 이어진 national backbone</td><td>수십</td></tr>
</table>`);
o += why({ t: '"loose collection"이라는 말', q: '전화망도 hierarchy였습니다(전화기, central office, core). Internet도 hierarchy라고 합니다. 그런데 슬라이드는 앞에 "loose"를 붙였습니다. 무엇이 느슨하다는 것일까?',
 h: `<p><b>누가 짰느냐가 다릅니다.</b> 전화망의 hierarchy는 한 주인이 위에서 아래로 그린 것입니다. 번호를 나눠 주고, 교환기의 자리를 정하고, 가운데를 다 이었습니다. Internet의 hierarchy는 아무도 그리지 않았습니다. 학과가 제 network를 만들고, 그것들을 학교가 잇고, 학교들이 지역의 provider에 돈을 내고 이어 달라 하고, provider들이 서로 이었습니다. 아래에서 위로 자란 것입니다. 층의 수가 정해져 있지도 않고, 한 층을 건너뛰어 잇는 것도 막지 않습니다.</p>
<p>그래도 hierarchy의 꼴이 된 것은 셈이 같기 때문입니다. 2.2절에서 본 대로 모두를 서로 다 이을 수는 없으니 모아서 잇게 되고, 모으면 층이 생깁니다. 슬라이드의 숫자를 곱해 보면 층마다 수십에서 수백 배씩 모읍니다. 100 × 10 × 10 × 10 × 100 × 10쯤이면 십억에 닿습니다(이 노트의 어림). 여섯 층으로 세계를 덮습니다. 6.7절의 hierarchy가 scale을 주는 방식 그대로입니다.</p>
<p>"해마다 두 배"가 가능했던 까닭이 이 느슨함에 있습니다. 새 network가 들어올 때 가운데의 누구에게도 허락을 받지 않습니다. 가까운 곳 하나와 이으면 됩니다(3.3절). 전화망이라면 번호 계획과 교환기 증설이 따라야 했을 일입니다. 값도 이 느슨함에서 나옵니다. 가운데가 다 이어져 있다는 약속이 없으니 routing이 단순하지 않고(3.7절), 전체를 책임지는 이가 없습니다(3.9절).</p>`,
 fig: fig(260, [T(20, 22, '아래에서 위로 자란 hierarchy', { w: 1 }), ...[['machine 10–100', 'b'], ['department', 'g'], ['campus', 'o'], ['regional provider', 'p'], ['national backbone', 'r']].map(([t, c], i) => `<g>${an('opacity', '0.25;0.25;1;1', 10, `0;${0.08 + i * 0.15};${0.14 + i * 0.15};1`)}${B(60 + i * 20, 196 - i * 38, 300 - i * 40, 30, c, [t], { s: 11.5 })}${i ? A(210, 196 - (i - 1) * 38 - 2, 210, 196 - i * 38 + 32, 'k') : ''}</g>`), T(420, 70, '층마다 수십–수백을 모은다', { s: 12, c: 'n', w: 1 }), T(420, 96, '누가 그린 것이 아니라', { s: 12, c: 'n', w: 1 }), T(420, 116, '아래에서부터 이어 붙인 것', { s: 12, c: 'n', w: 1 }), T(420, 150, '새 network는 가까운 곳', { s: 12, c: 'g', w: 1 }), T(420, 170, '하나와 이으면 들어온다', { s: 12, c: 'g', w: 1 }), M(380, 246, '층의 이름과 숫자는 슬라이드 3의 것이고, "아래에서 위로"는 이 노트의 풀이입니다', { s: 11, c: 'k' })], '아래 층부터 차례로 켜지며 쌓입니다.', true),
 think: ['해마다 두 배이면 10년에 몇 배입니까? 1969년에 4대였다면 1997년에는 얼마가 됩니까? 슬라이드의 숫자(1996년 한 해에 1천만 대)와 맞는지 어림해 보세요.', '두 campus가 서로 자주 주고받는다면 regional provider를 거치지 않고 바로 이으려 할 것입니다. 그렇게 해도 됩니까? 그러면 hierarchy는 어떻게 됩니까?'],
 basis: `두 배씩 자란 것과 숫자는 ${sd(2)}에, loose collection과 여섯 층은 ${sd(3)}에 있습니다. 누가 짰느냐의 차이, 곱셈의 어림, 느슨함의 이득과 값은 <b>이 노트의 풀이</b>입니다.` });
o += ana('반마다 다른 규칙, 학교 전체로 도는 쪽지', `<p>학교에 <b>쪽지 돌리기</b>가 퍼집니다. 처음에는 한 분단 안에서만 돌았습니다. 그러다 분단끼리 잇고, 반끼리 잇고, 학년끼리 이었습니다. 교장 선생님이 계획한 것이 아닙니다. 옆 분단과 "우리 쪽지도 넘겨 줘"라고 약속한 것이 쌓였을 뿐입니다. 새 반이 끼고 싶으면 옆 반 하나와 약속하면 됩니다. 그래서 빨리 퍼졌고, 그래서 쪽지가 꼭 간다고 책임지는 사람이 없습니다.</p>
${fig(130, [...[0, 1, 2, 3].map(i => `<g>${an('opacity', '0.2;0.2;1;1', 6, `0;${0.1 + i * 0.2};${0.18 + i * 0.2};1`)}<circle cx="${160 + i * 150}" cy="60" r="34" fill="${C[['b', 'g', 'o', 'p'][i]]}" fill-opacity="0.2" stroke="${C[['b', 'g', 'o', 'p'][i]]}" stroke-width="2"/>${M(160 + i * 150, 64, ['분단', '반', '학년', '학교'][i], { s: 12, w: 1 })}${i ? ln(194 + (i - 1) * 150, 60, 126 + i * 150, 60, C.k, 2) : ''}</g>`), M(380, 120, '옆과 약속하는 것만으로 커집니다', { s: 12, c: 'n', w: 1 })], '작은 모임부터 차례로 이어집니다.', true)}`);
o += video({ t: '"network of networks"', k: [[...K13, 'Internet의 얼개를 물음으로 풉니다. 수백만의 access ISP를 어떻게 이을까? 서로 다 잇는 것은 scale하지 않는다. global transit ISP 하나에 다 잇는다면? 경쟁자가 생기고, 그들끼리 이어야 하고(peering link, <b>IXP</b>), regional network가 끼고, <b>content provider network</b>가 제 network를 깔아 사용자 가까이로 갑니다. 가운데에는 잘 이어진 큰 network 몇 개(<b>tier-1</b>)가 남습니다. 이 얼개가 "매우 복잡"하고 <b>경제와 나라의 정책</b>이 그 진화를 이끌었다고 적습니다.'], [...K11, '"nuts and bolts" view에서 Internet을 "network of networks: interconnected ISPs"라고 한 줄로 적습니다.']],
 h: `<p><b>슬라이드 3의 여섯 층이 Kurose에서는 "어떻게 이렇게 됐나"의 이야기입니다.</b> Keshav는 1997년의 생김새를 숫자로 적었고(학과, campus, regional, national), Kurose는 그 생김새가 나오는 까닭을 한 걸음씩 밟습니다. 다 이을 수 없다 → 하나로 모은다 → 경쟁자가 생긴다 → 그들끼리 잇는다. 이 절의 🤔가 "아래에서 위로 자랐다"고 한 것을 Kurose는 "경제가 이끌었다"고 말합니다.</p>
<p>23년 사이에 바뀐 것이 둘 보입니다. 첫째, 슬라이드의 층은 <b>대학</b>의 눈입니다(department, campus). Kurose의 층은 <b>사업자</b>의 눈입니다(access ISP, regional ISP, tier-1). 1997년의 Internet은 아직 학교의 것이었습니다. 둘째, Kurose의 그림에는 hierarchy를 <b>가로지르는</b> 선이 많습니다. IXP에서 옆과 바로 잇고, content provider가 층을 건너뜁니다. "loose"가 더 느슨해졌습니다.</p>
<p>MIT 6.033 교재 7장은 Internet의 생김새를 따로 다루지 않습니다. hierarchy는 주소와 routing의 장치로 나옵니다(7.4.3절, 3.6절과 3.7절의 🎬).</p>`,
 basis: `Kurose 강의 슬라이드 1.3의 "Internet structure: a network of networks" 장들과 1.1의 nuts and bolts view를 읽고 적었습니다. 대학의 눈과 사업자의 눈이라는 견줌은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`hierarchy가 scale을 주는 방식. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절</a> · 전화망의 얼개와 견주기. <a class="xlink to-neteng" href="ch02-telephone.html#s2-2">🧭 2.2절</a>`, `LTE의 UE에게 Internet은 P-GW 너머에 있습니다. LTE 망은 슬라이드 3의 맨 아래 층(machine을 잇는 access)의 한 가지입니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절 Network 구조</a>`]);

/* ---------------- 3.2 ---------------- */
o += h2('s3-2', '3.2', 'Traceroute로 본 길 — 15걸음의 숫자 읽기');
o += book(4, '슬라이드 4', `<p><b>Example of message routing (슬라이드 4).</b> Cornell에서 인도의 henna.iitd.ernet.in(202.141.64.30)까지 traceroute를 한 결과입니다. 30 hops max, 40 byte packet. 줄마다 router의 이름과 주소, 그리고 세 번 잰 시간이 있습니다.</p>
<table>
  <tr><th>hop</th><th>router (이름의 한 부분)</th><th>세 번 잰 시간</th></tr>
  <tr><td>1–4</td><td>…CIT.CORNELL.EDU</td><td>1–4 ms</td></tr>
  <tr><td>5–7</td><td>…nysernet.net (이름에 T3)</td><td>5 ms, 4 ms, 16–21 ms</td></tr>
  <tr><td>8</td><td>…sprintlink.net</td><td>16, 40, 36 ms</td></tr>
  <tr><td>9–11</td><td>…WestOrange.mci.net</td><td>20–34 ms</td></tr>
  <tr><td>12</td><td>vsnl-poone-<b>512k</b>.WestOrange.mci.net</td><td><b>623, 639, 621 ms</b></td></tr>
  <tr><td>13</td><td>202.54.13.170</td><td>628, 629, 628 ms</td></tr>
  <tr><td>14</td><td>144.16.60.2</td><td><b>1375, 1349, 1343 ms</b></td></tr>
  <tr><td>15</td><td>henna.iitd.ernet.in</td><td>1380, 1405, 1368 ms</td></tr>
</table>
${note('슬라이드에는 출력만 있고 풀이가 없습니다. 표는 출력의 15줄을 묶어 옮긴 것입니다.')}`);
o += why({ t: '숫자가 뛰는 두 곳', q: '11번째 걸음까지 21 ms였던 것이 12번째에서 623 ms가 됩니다. 그리고 14번째에서 다시 1375 ms로 뜁니다. 뉴욕 근처에서 인도까지 가는 길이니 먼 것은 당연합니다. 그런데 거리만으로 600 ms가 설명될까?',
 h: `<p><b>거리만으로는 안 됩니다.</b> 2.4절의 숫자로 어림합니다. 빛이 fiber로 가는 데 mile당 약 8 µs이니 지구 반 바퀴(약 12,000 mile)가 100 ms쯤입니다. 왕복이면 200 ms. 600 ms의 뜀은 그 세 배입니다. 나머지를 설명할 것이 필요합니다.</p>
<p>실마리가 router의 이름에 있습니다. 12번째의 이름에 <b>512k</b>가 들어 있습니다. 미국에서 인도로 건너가는 link가 512 Kbps라는 표시로 읽힙니다. 앞의 걸음들은 이름에 T3(2.5절의 DS3, 45 Mbps)가 보입니다. 백 배 가까이 가는 link입니다. 가는 link에는 packet이 밀립니다. 3.5절에서 볼 store and forward의 값입니다. packet은 link가 빌 때까지 buffer에서 기다리고, 그 기다림이 delay에 더해집니다. 위성을 거쳤다면 2.6절의 250 ms가 한 번에 더해집니다. 어느 쪽이 얼마인지는 이 출력만으로 가를 수 없습니다(여기까지의 읽기는 모두 <b>이 노트의 짐작</b>입니다).</p>
<p>14번째의 뜀(약 750 ms가 더해짐)은 인도 안에서 일어납니다. 거리로는 설명할 수 없는 크기이고, 또 하나의 가늘고 붐비는 link나 위성 구간으로 짐작됩니다.</p>
<p>이 한 장이 장 전체의 예고입니다. 길이 열다섯 걸음이고 그 걸음들이 서로 다른 주인의 것입니다(cornell.edu, nysernet.net, sprintlink.net, mci.net, 그리고 인도 쪽). 3.3절의 "coalition"입니다. 어느 주인도 끝에서 끝까지의 delay를 약속하지 않습니다. 가장 가는 한 곳이 전체를 정합니다(6.3절의 bottleneck). 전화망이라면 이 통화는 circuit을 잡았거나 처음부터 거절됐을 것입니다. Internet은 일단 보내고, 1.4초가 걸립니다.</p>`,
 fig: fig(260, [T(20, 22, 'hop마다의 시간 (세 번 가운데 첫 값)', { w: 1 }), ln(60, 200, 720, 200, C.z, 1.5), ...[1, 2, 2, 4, 5, 4, 21, 16, 20, 21, 21, 623, 628, 1375, 1380].map((v, i) => { const h = Math.max(2, v / 1400 * 150); const c = i < 4 ? 'b' : i < 7 ? 'g' : i < 11 ? 'o' : i < 13 ? 'r' : 'p'; return `<rect x="${72 + i * 43}" y="${200 - h}" width="30" height="${h}" fill="${C[c]}">${an('height', `0;${h};${h}`, 6, `0;${0.1 + i * 0.05};1`)}${an('y', `200;${200 - h};${200 - h}`, 6, `0;${0.1 + i * 0.05};1`)}</rect>${M(87 + i * 43, 216, String(i + 1), { s: 10.5, c: 'k' })}`; }), M(590, 110, '623 ms', { s: 11.5, c: 'r', w: 1 }), M(676, 40, '1375 ms', { s: 11.5, c: 'p', w: 1 }), T(72, 150, '1–11번째: 21 ms까지', { s: 11.5, c: 'n', w: 1 }), T(72, 168, '(막대가 거의 보이지 않음)', { s: 11, c: 'k' }), M(545, 150, '이름에 512k', { s: 11, c: 'r', w: 1 }),
  M(380, 246, '숫자는 슬라이드 4의 traceroute 출력이고, 색은 router 이름의 주인이 바뀌는 곳을 이 노트가 가른 것입니다', { s: 11, c: 'k' })], '막대가 hop 순서대로 자랍니다. 12번째와 14번째에서 크게 뜁니다.', true),
 think: ['8번째 걸음의 세 값은 16, 40, 36 ms로 서로 많이 다릅니다. 같은 router까지 세 번 잰 것인데 왜 다를까요? 5번째(5, 5, 4 ms)와 견줘 보세요.', '7번째가 21 ms인데 8번째의 첫 값이 16 ms입니다. 더 먼 곳이 더 빨리 답했습니다. 가능한 일입니까? 세 probe가 따로따로 가는 packet이라는 것을 떠올려 보세요.'],
 basis: `traceroute의 출력은 ${sd(4)}에 있습니다. 12,000 mile의 어림, 512k와 T3를 link의 속도로 읽은 것, queueing과 위성의 짐작, 주인이 다섯이라는 읽기는 모두 <b>이 노트의 계산과 짐작</b>입니다(슬라이드에는 풀이가 없습니다). traceroute가 어떻게 router의 이름을 알아내는지는 15.7절에서 봤습니다.` });
o += ana('쪽지에 찍힌 시각', `<p>쪽지를 건네는 아이마다 받은 <b>시각</b>을 귀퉁이에 적게 했습니다. 우리 반 안에서는 1초씩 걸렸습니다. 옆 반으로 넘어가는 데 5초. 그런데 별관으로 건너가는 한 걸음에 10분이 걸렸습니다. 별관으로 가는 길은 <b>심부름하는 아이 한 명</b>이 쉬는 시간에만 오가기 때문입니다. 쪽지가 그 아이의 주머니에서 기다린 것입니다. 열다섯 걸음 가운데 한 걸음이 전체 시간을 정했습니다.</p>
${fig(130, [...[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${110 + i * 60}" cy="56" r="12" fill="${C.b}" fill-opacity="0.4" stroke="${C.b}"/>`), `<rect x="460" y="42" width="90" height="28" rx="6" fill="${C.r}" fill-opacity="0.15" stroke="${C.r}" stroke-dasharray="6 4"/>`, M(505, 61, '심부름 한 명', { s: 11, c: 'r', w: 1 }), `<circle cx="640" cy="56" r="12" fill="${C.p}" fill-opacity="0.4" stroke="${C.p}"/>`, `<circle r="6" fill="${C.o}" cy="56">${an('cx', '110;410;470;540;640;640', 8, '0;0.2;0.25;0.85;0.92;1')}</circle>`, M(380, 110, '쪽지(주황 점)가 붉은 칸에서 오래 머뭅니다', { s: 12, c: 'n', w: 1 })], '쪽지가 빠르게 가다가 한 곳에서 오래 기다립니다.', true)}`);
o += video({ t: 'Kurose도 같은 실험을 보입니다', k: [[...K14, '"<b>Real Internet delays and routes</b>"라는 장에서 traceroute를 설명하고 실제 출력을 보입니다. 길 위의 router i마다 <b>packet 셋</b>을 보내고(time-to-live 값을 i로), router i가 돌려보내면 보낸 쪽이 시간을 잽니다. 예는 UMass에서 유럽 쪽으로 가는 길이고, 7번째까지 22 ms이던 것이 <b>8번째에서 104 ms</b>로 뜁니다. 슬라이드는 그 자리에 대서양을 건너는 link라고 표시합니다.']],
 h: `<p><b>같은 도구, 같은 꼴의 출력입니다.</b> 두 자료 모두 대학에서 바다 건너로 traceroute를 했고, 둘 다 한 곳에서 숫자가 뜁니다. Kurose의 뜀은 22 ms에서 104 ms이고 대서양 한 번으로 설명되는 크기입니다. Keshav의 뜀은 21 ms에서 623 ms입니다. Kurose의 것은 <b>거리</b>가 보이는 예이고 Keshav의 것은 <b>가는 link</b>가 보이는 예입니다(뒤의 것은 이 절의 🤔의 짐작).</p>
<p>이 차이가 그대로 Kurose 1.4절의 네 delay로 갈립니다. 대서양의 80 ms는 propagation delay(d/s)입니다. 512 Kbps link에서 기다린 시간은 queueing delay이고, Kurose는 그것이 traffic intensity(La/R)가 1에 가까워지면 급히 커진다고 그립니다. 1997년의 인도행 link는 그 곡선의 오른쪽 끝에 있었던 셈입니다.</p>
<p>세 번 잰 값이 서로 다른 것(8번째의 16, 40, 36 ms)도 queueing의 표시입니다. propagation delay는 잴 때마다 같고, 줄의 길이는 잴 때마다 다릅니다. MIT 6.033 교재 7장에는 traceroute의 출력 예가 없고, hop limit으로 길을 더듬는 원리만 7.4.4절에 나옵니다(15.7절의 🎬).</p>`,
 basis: `Kurose 강의 슬라이드 1.4의 "Real Internet delays and routes" 두 장과 queueing delay 장을 읽고 적었습니다. 두 예를 거리와 가는 link로 견준 것은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`traceroute의 원리(TTL과 ICMP). <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-7">🧭 15.7절 TTL, traceroute, ICMP</a>`, `가장 가는 곳이 전체를 정한다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck</a>`, `LTE가 delay를 요구사항에 숫자로 적은 것은, 무선 구간이 이런 "가는 한 걸음"이 되지 않게 하려는 것입니다(이 문장은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-4">📡 무선 1.4절 LTE 요구사항</a>`]);

/* ---------------- 3.3 ---------------- */
o += h2('s3-3', '3.3', '무엇이 Internet을 하나로 묶나 — 세 가지 약속');
o += book(5, '슬라이드 5–7', `<p><b>Intranet, Internet, Extranet (슬라이드 5).</b> intranet은 <b>single entity</b>가 관리합니다(예: Cornell campus network). Internet은 <b>coalition of entities</b>가 관리합니다(name service, backbone service, routing service 등). extranet은 marketing 용어이고, intranet의 service에 접근할 수 있는 바깥 고객을 가리킵니다.</p>
<p><b>What holds the Internet together? (슬라이드 6).</b></p>
<ul>
  <li><b>addressing</b>: Internet 위의 machine을 어떻게 가리키나.</li>
  <li><b>routing</b>: 거기까지 어떻게 가나.</li>
  <li><b>Internet Protocol (IP)</b>: 알아듣게 하려면 무엇으로 말하나.</li>
</ul>
<p><b>Example: joining the Internet (슬라이드 7).</b></p>
<ul>
  <li>남이 나에게 어떻게 말을 거나? administrator에게서 <b>IP address</b>를 받습니다.</li>
  <li>data를 어디로 보낼지 어떻게 아나? 바깥으로 가는 connection이 하나뿐이면 문제가 없습니다. 아니면 next hop을 정하려고 <b>routing protocol</b>을 말해야 합니다.</li>
  <li>data를 어떤 꼴로? 중간의 router가 destination address를 알아보도록 <b>IP format</b>을 씁니다.</li>
  <li>이 셋을 갖추면 <b>Internet 위에 있는 것</b>입니다.</li>
  <li><b>decentralized, distributed, chaotic</b>. 그런데 scale합니다(why?).</li>
</ul>`);
o += why({ t: '주인이 없는데 왜 굴러가나, 왜 scale하나', q: '슬라이드 7의 마지막 줄은 스스로 묻습니다. 흩어져 있고 어지러운데 scale한다. 왜? 보통은 반대입니다. 큰 것을 굴리려면 가운데에서 잡아 줘야 합니다.',
 h: `<p><b>들어오는 값이 전체의 크기와 무관하기 때문입니다.</b> 슬라이드 7의 세 줄을 다시 보면, 새로 들어오는 사람이 할 일은 모두 <b>제 가까이에서</b> 끝납니다. 주소는 바로 위의 administrator에게서 받습니다. 길은 바깥으로 가는 선이 하나이면 고민할 것이 없고("모르는 것은 다 저쪽으로"), 여럿이면 이웃과만 routing protocol로 이야기합니다. 꼴은 IP 하나만 지키면 됩니다. Internet이 천 대이든 십억 대이든 이 일의 양은 같습니다.</p>
<p>가운데에 물을 것이 없다는 것이 핵심입니다. 전화망에 전화기 하나를 더하는 것도 쉽지만, <b>network</b> 하나를 더하는 것은 번호 계획, 교환기, signaling의 연결이 따라야 했습니다. Internet에서는 network를 더하는 일이 host를 더하는 일과 같은 꼴입니다. 위의 누군가와 이으면 됩니다. 그래서 3.1절의 "해마다 두 배"가 30년 가까이 이어졌습니다.</p>
<p>세 약속이 <b>얼마나 적은지</b>도 눈여겨볼 만합니다. 주소의 꼴, 길을 알리는 말, packet의 꼴. link가 무엇이어야 한다는 약속이 없고(3.8절: 어떤 link 위에서나), 안에서 무엇을 쓰든 묻지 않습니다(intranet은 제 주인의 것). 속도도, delay도, 믿을 만한지도 약속하지 않습니다. 약속이 적으니 지키기 쉽고, 지키기 쉬우니 누구나 들어옵니다. 6.13절의 extensibility가 "덜 정하기"에서 나온다는 것과 같은 이야기입니다.</p>
<p>그리고 이 적음이 값입니다. 약속하지 않은 것은 아무도 책임지지 않습니다. 3.9절의 숙제가 모두 "decentralization" 아래에 적혀 있습니다.</p>`,
 fig: fig(250, [T(20, 22, '들어올 때 할 일은 제 가까이에서 끝난다', { w: 1 }), `<ellipse cx="560" cy="110" rx="150" ry="74" fill="${C.k}" fill-opacity="0.08" stroke="${C.k}" stroke-dasharray="6 5"/>`, M(560, 106, 'Internet', { s: 13, c: 'k', w: 1 }), M(560, 126, '(천 대이든 십억 대이든)', { s: 11, c: 'k' }), B(300, 90, 110, 40, 'o', ['위의 provider'], { s: 11.5 }), ln(410, 110, 420, 110, C.z, 2), B(60, 90, 130, 40, 'b', ['새 network'], { s: 11.5 }), ln(190, 110, 300, 110, C.z, 2),
  ...[['① IP address를 받는다', 0], ['② 모르는 것은 위로 (또는 이웃과 routing)', 1], ['③ IP format으로 말한다', 2]].map(([t, i]) => `<g>${an('opacity', '0.25;0.25;1;1', 7, `0;${0.1 + i * 0.25};${0.18 + i * 0.25};1`)}${T(60, 170 + i * 20, t, { s: 12, c: ['p', 'g', 'b'][i], w: 1 })}</g>`), `<g>${an('opacity', '0.2;1;0.2', 2.5)}${A(298, 100, 192, 100, 'p')}${A(192, 120, 298, 120, 'g')}</g>`,
  M(380, 240, '세 가지는 슬라이드 7의 것이고, "가까이에서 끝난다"는 이 노트의 풀이입니다', { s: 11, c: 'k' })], '세 가지 할 일이 차례로 켜집니다. 모두 바로 위의 provider와의 일입니다.', true),
 think: ['"바깥으로 가는 connection이 하나뿐이면 문제가 없다"는 무슨 뜻입니까? 그 network의 router는 routing table에 몇 줄을 가지면 됩니까? (3.7절의 default route)', '세 약속에 "믿을 수 있게 보낸다"가 없습니다. 그러면 file은 어떻게 한 bit도 틀리지 않고 갑니까? (3.8절)'],
 basis: `intranet과 Internet의 구별은 ${sd(5)}에, 세 가지는 ${sd(6)}에, 들어오는 예와 "decentralized, distributed, and chaotic, but it scales (why?)"는 ${sd(7)}에 있습니다. "(why?)"의 답, 약속이 적다는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '책임지는 가운데를 내주고 한없는 scale을 얻는다', lack: '<b>가운데의 일손</b>. 새 network가 들어올 때마다 가운데가 계획하고 허락해야 한다면 성장이 그 일손에 묶입니다', spare: '가장자리의 일손(들어오는 쪽이 제 주소를 받고 제 길을 정하고 제 장비를 삼)', tech: '약속을 셋으로 줄이고(addressing, routing, IP) 나머지를 저마다에게 맡깁니다. 관리는 coalition이 나눠 합니다.', ne: 7, paid: '<b>전체를 책임지는 이가 없음</b>. reliability, security, accounting, 가장 좋은 길을 아무도 보장하지 못합니다',
 g: [['lack', '가운데가 할 일', 85, 5], ['spare', '가장자리가 맡는 일', 30, 70], ['paid', '아무도 책임지지 않는 것', 5, 55]], note: 'single entity가 관리 → coalition이 관리. 길이는 예시입니다.',
 h: '6.7절의 hierarchy가 일을 아래로 내려 scale을 얻는 것과 같은 방향이고, 끝까지 간 꼴입니다. 3.9절의 숙제 가운데 여섯이 이 맞바꿈의 오른쪽 칸입니다.',
 basis: `coalition of entities는 ${sd(5)}에, decentralized이지만 scale한다는 것은 ${sd(7)}에, decentralization이 reliability를 거의 불가능하게 한다는 것은 ${sd(18)}에 있습니다. 가운데의 일손으로 푼 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('쪽지 돌리기의 세 규칙', `<p>학교 전체의 쪽지 돌리기에는 규칙이 셋뿐입니다. ① 쪽지 겉에 <b>받는 사람의 반과 번호</b>를 적는다. ② 내 것이 아니면 <b>그쪽에 더 가까운 사람</b>에게 넘긴다. ③ 겉면은 <b>정해진 자리에 정해진 꼴로</b> 쓴다. 종이가 무엇이든, 안에 무엇을 쓰든, 어느 손으로 건네든 묻지 않습니다. 전학생은 번호를 받고 이 셋을 배우면 그날부터 쪽지를 주고받습니다. 선생님에게 신청하지 않습니다.</p>
${fig(120, [B(70, 34, 180, 44, 'p', ['① 겉에 반과 번호'], { s: 12 }), B(290, 34, 180, 44, 'g', ['② 더 가까운 쪽으로'], { s: 12 }), B(510, 34, 180, 44, 'b', ['③ 겉면의 꼴'], { s: 12 }), ...[0, 1, 2].map(i => `<rect x="${70 + i * 220}" y="34" width="180" height="44" rx="6" fill="none" stroke="${C.r}" stroke-width="3">${an('stroke-opacity', '0;1;0;0', 4.5, `0;${0.15 + i * 0.3};${0.3 + i * 0.3};1`)}</rect>`), M(380, 104, '규칙이 셋뿐이라 누구나 낍니다', { s: 12, c: 'n', w: 1 })], '세 규칙에 차례로 테두리가 켜집니다.', true)}`);
o += video({ t: 'Cerf와 Kahn의 네 원칙', k: [[...K17, '1972–1980년을 "internetworking"의 시기로 적고, 1974년 Cerf와 Kahn의 "network들을 서로 잇는 architecture"의 원칙 넷을 듭니다. <b>minimalism, autonomy</b>(network를 잇는 데 안쪽을 바꿀 필요가 없다), <b>best-effort service model</b>, <b>stateless routing</b>, <b>decentralized control</b>. 이것이 "오늘의 Internet architecture를 정한다"고 적습니다.'], [...K11, 'protocol을 정의합니다. network entity 사이에 주고받는 message의 <b>format과 순서</b>, 그리고 message를 보내고 받을 때 하는 <b>action</b>을 정하는 것. Internet standard는 IETF의 RFC입니다.']],
 h: `<p><b>슬라이드 6–7이 Cerf와 Kahn의 원칙을 "들어오는 사람"의 눈으로 다시 적은 것입니다.</b> "autonomy: 안쪽을 바꿀 필요가 없다"가 슬라이드 5의 intranet(single entity가 제 방식대로)이고, "minimalism"이 세 가지뿐인 약속이고, "decentralized control"이 슬라이드 7의 마지막 줄입니다. Keshav가 "chaotic"이라고 부른 것을 원칙의 이름으로 부르면 autonomy입니다.</p>
<p>Kurose의 연표가 이 절의 🤔에 근거를 하나 보탭니다. 이 원칙이 1974년에 나왔고, 그때는 이어야 할 network들이 <b>이미 따로 있었습니다</b>(같은 장에 ALOHAnet, Ethernet, 그리고 회사들의 독자 architecture가 나옵니다). 처음부터 하나로 설계할 수 없었으니 "있는 것을 바꾸지 않고 잇는다"가 유일한 길이었습니다. decentralization은 고른 것이기 전에 주어진 사정이었습니다(이 문장은 <b>이 노트의 풀이</b>).</p>
<p>Kurose의 protocol 정의가 슬라이드 6의 셋째 줄("알아듣게 하려면 무엇으로 말하나")을 풀어 줍니다. format과 순서와 action. 5장이 이것을 다룹니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.7의 "1972-1980: Internetworking" 장과 1.1의 "What's a protocol?" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE 망은 슬라이드 5의 말로 intranet입니다. 한 사업자가 주소를 주고(UE의 IP address는 망이 줍니다), 길을 정하고, 책임집니다. 그리고 P-GW에서 coalition의 Internet과 만납니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절</a>`, `누가 주소를 주나. <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-6">🧭 10.6절 DHCP, IPv6, ATM의 Address</a>`, `덜 정해서 얻는 extensibility. <a class="xlink to-neteng" href="ch06-system-design.html#s6-13">🧭 6.13절</a> · IP의 네 성질. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-5">🧭 15.5절</a>`]);

/* ---------------- 3.4 ---------------- */
o += h2('s3-4', '3.4', 'Packet — 스스로를 설명하는 Data');
o += book(8, '슬라이드 8–9', `<p><b>What lies at the heart? (슬라이드 8).</b> 두 가지 핵심 기술 혁신. <b>packets</b>와 <b>store and forward</b>.</p>
<p><b>Packets (슬라이드 9).</b></p>
<ul>
  <li><b>self-descriptive data</b>. packet = data + <b>metadata (header)</b>.</li>
  <li><b>packet 대 sample</b>. sample은 self-descriptive하지 않습니다. sample을 forward하려면 그것이 <b>어디에서, 언제</b> 왔는지 알아야 합니다. <b>저장할 수 없습니다!</b> data의 burst를 다루기 어렵습니다.</li>
</ul>`);
o += why({ t: 'sample은 왜 저장할 수 없나', q: '2장의 전화망은 8 bit sample을 날랐습니다. header가 없어 낭비가 없었습니다. 슬라이드는 그것의 약점을 한 줄로 적습니다. "can\'t store it!" sample도 bit이고 bit는 memory에 넣을 수 있습니다. 왜 저장할 수 없다고 할까?',
 h: `<p><b>저장하는 순간 그것이 누구의 것인지를 잃기 때문입니다.</b> 2.5절에서 본 대로 sample에는 꼬리표가 없습니다. "이 byte는 3번 통화의 것"이라는 사실은 byte 안에 있지 않고 <b>그것이 도착한 자리</b>(어느 선의, frame의 몇 번째 자리)에 있습니다. 슬라이드의 "where it came from and when"입니다. byte를 buffer에 넣고 나중에 꺼내면 그 자리가 사라집니다. 꺼낸 byte는 그냥 8 bit이고 어디로 보내야 할지 알 길이 없습니다. 그래서 전화망의 switch는 받은 것을 정해진 때에 곧바로 정해진 자리로 내보내야 합니다. 2.7절의 schedule이 그 일이고 2.10절의 "TSI can't skip input"이 그 한계입니다.</p>
<p><b>packet은 제 갈 곳을 스스로 들고 다닙니다.</b> header에 destination address가 있으니, 언제 어느 선으로 도착했든 상관없이 header만 읽으면 어디로 보낼지 압니다. 그러면 <b>기다리게 할 수 있습니다</b>. link가 바쁘면 buffer에 넣어 두었다가 빌 때 보냅니다. 다른 길로 돌려도 됩니다. 순서를 바꿔 보내도 됩니다. 3.5절의 store and forward가 여기에서 나옵니다. 그리고 burst를 다룰 수 있게 됩니다. 한꺼번에 쏟아진 것을 buffer에 받아 두고 천천히 내보내면 됩니다. sample은 쏟아진 순간에 자리가 없으면 그대로 잃습니다.</p>
<p>값은 header입니다. 2.5절에서 sample에 주소를 붙이지 않은 까닭이 "8 bit에 주소를 붙이면 주소가 짐보다 크다"였습니다. packet은 짐을 크게 해서 이 셈을 뒤집습니다. 15.5절에서 본 IP header가 20 byte이고 짐이 수백에서 천몇백 byte이면 header의 몫은 몇 퍼센트입니다. 그러면 이번에는 큰 짐을 채우느라 기다리는 시간이 생깁니다. 목소리에는 이것이 아픕니다(4장에서 ATM이 cell을 작게 잡은 까닭).</p>`,
 fig: fig(260, [T(20, 22, 'buffer에 넣었다 꺼내면', { w: 1 }), T(20, 66, 'sample', { s: 12, c: 'r', w: 1 }), ...[0, 1, 2, 3].map(i => `<rect x="${110 + i * 34}" y="50" width="30" height="24" fill="${C[['b', 'o', 'g', 'p'][i]]}" fill-opacity="0.6"/>`), M(178, 94, '자리가 주인을 말해 줌', { s: 10.5, c: 'k' }), A(256, 62, 316, 62, 'k'), B(320, 44, 110, 38, 'k', ['buffer'], { s: 11.5 }), A(434, 62, 494, 62, 'k'), ...[0, 1, 2, 3].map(i => `<rect x="${500 + i * 34}" y="50" width="30" height="24" fill="${C.k}" fill-opacity="0.35">${an('fill-opacity', '0.1;0.5;0.1', 2.5)}</rect>${M(515 + i * 34, 67, '?', { s: 12, c: 'r', w: 1 })}`), T(650, 66, '누구 것?', { s: 11.5, c: 'r', w: 1 }),
  T(20, 156, 'packet', { s: 12, c: 'g', w: 1 }), ...[0, 1].map(i => `<rect x="${110 + i * 74}" y="140" width="18" height="24" fill="${C.r}"/><rect x="${128 + i * 74}" y="140" width="48" height="24" fill="${C[['b', 'g'][i]]}" fill-opacity="0.6"/>`), M(178, 184, '붉은 칸: header (갈 곳)', { s: 10.5, c: 'r' }), A(256, 152, 316, 152, 'k'), B(320, 134, 110, 38, 'k', ['buffer'], { s: 11.5 }), A(434, 152, 494, 152, 'k'), ...[0, 1].map(i => `<g>${an('opacity', '0;0;1;1', 5, `0;${0.3 + i * 0.3};${0.4 + i * 0.3};1`)}<rect x="${500 + i * 74}" y="140" width="18" height="24" fill="${C.r}"/><rect x="${518 + i * 74}" y="140" width="48" height="24" fill="${C[['g', 'b'][i]]}" fill-opacity="0.6"/></g>`), T(650, 150, '언제 꺼내도,', { s: 11.5, c: 'g', w: 1 }), T(650, 166, '순서가 바뀌어도', { s: 11.5, c: 'g', w: 1 }),
  M(380, 220, 'header만 읽으면 어디로 갈지 압니다', { s: 12, c: 'n', w: 1 }), M(380, 246, '"samples are not self descriptive … can\'t store it"은 슬라이드 9의 것이고 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '위: buffer에서 나온 sample은 주인을 잃습니다. 아래: packet은 나중에, 다른 순서로 나와도 됩니다.', true),
 think: ['header에 destination만 있으면 될까요? source address는 왜 넣습니까? 받은 쪽이 답하려면, 그리고 중간에서 문제가 생겼을 때 알리려면 무엇이 필요한지 생각해 보세요.', '"self-descriptive"의 반대편에 2.1절의 circuit이 있습니다. circuit에서는 갈 곳이 어디에 적혀 있습니까? 그것을 잃으면 어떻게 됩니까?'],
 basis: `두 혁신은 ${sd(8)}에, self-descriptive data와 packet 대 sample은 ${sd(9)}에 있습니다. 저장하면 자리를 잃는다는 풀이, header의 몫의 셈, 큰 짐의 기다림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'header의 bit를 내주고 "언제든"을 얻는다', lack: '<b>data를 다루는 자유</b>. 꼬리표 없는 sample은 정해진 때에 정해진 자리로만 갈 수 있어, 기다리게도 돌려 보내게도 못 합니다', spare: 'bit(짐을 크게 하면 header의 몫은 몇 퍼센트)', tech: 'data에 metadata(header)를 붙여 스스로를 설명하게 합니다. packet.', ne: 8, paid: '<b>header의 overhead</b>, packet마다 header를 읽는 처리, 그리고 큰 짐을 채우는 동안의 기다림',
 g: [['lack', '때와 자리에 묶임', 90, 5], ['spare', '실어 보낼 bit', 60, 50], ['paid', 'header와 그 처리', 2, 35]], note: 'sample → packet. 길이는 예시입니다.',
 h: '2.5절의 ⚖️를 거꾸로 돌린 것입니다. 거기에서는 빈 자리를 내주고 header를 없앴고, 여기에서는 header를 내주고 빈 자리를 없앱니다. 갈 곳을 "자리"에 두느냐 "data 안"에 두느냐의 선택이고, 6.8절의 binding을 언제 어디에 적어 두느냐의 문제입니다.',
 basis: `packet = data + metadata, sample은 저장할 수 없고 burst를 다루기 어렵다는 것은 ${sd(9)}에 있습니다. 2.5절과 맞세운 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('이름이 적힌 쪽지, 이름이 없는 쪽지', `<p>옆자리 짝에게만 건넬 때는 쪽지에 <b>이름을 쓰지 않습니다</b>. 건네는 손이 곧 주소입니다. 그런데 그런 쪽지는 필통에 넣어 두었다가 나중에 주려고 하면 누구 것이었는지 잊어버립니다. 여러 사람 것을 한 번에 모아 건넬 수도 없습니다. 겉에 <b>받는 사람의 이름을 적은</b> 쪽지는 다릅니다. 필통에 열 장을 모아 두었다가 쉬는 시간에 한꺼번에 돌려도 되고, 다른 아이에게 "가는 길에 전해 줘" 하고 맡겨도 됩니다.</p>
${fig(120, [B(80, 34, 160, 44, 'r', ['이름 없는 쪽지', '지금, 이 손으로만'], { s: 11.5 }), B(520, 34, 160, 44, 'g', ['이름 적힌 쪽지', '나중에, 누구 손으로든'], { s: 11.5 }), ...[0, 1, 2].map(i => `<rect x="${318 + i * 12}" y="${40 + i * 6}" width="100" height="26" rx="3" fill="${C.g}" fill-opacity="0.25" stroke="${C.g}">${an('opacity', '0;1;1', 4, `0;${0.2 + i * 0.2};1`)}</rect>`), M(380, 104, '이름이 있으면 쌓아 둘 수 있습니다', { s: 12, c: 'n', w: 1 })], '이름 적힌 쪽지가 한 장씩 쌓입니다.', true)}`);
o += video({ t: '"bit를 세어서는 알 수 없으니"', m: [[...L9, '7.1.1절', 8, 'asynchronous link에서는 frame이 아무 길이나 될 수 있고 link가 비어 있는 아무 때나 실릴 수 있다고 적은 뒤, 그 값을 말합니다. receiver가 이제는 <b>bit를 세는 것만으로는</b> frame 안의 message가 어디로 가는지 알 수 없으므로, frame마다 어디로 전할지에 대한 <b>guidance</b>를 주는 bit 몇 개를 더 넣어야 한다. 길이가 바뀌는 frame과 그 guidance information을 합친 것이 <b>packet</b>이다. isochronous 통신에서는 addressing과 framing이 둘 다 "시계를 보는 것으로" <b>암묵적으로</b> 된다. packet은 제 갈 곳을 들고 다니므로 양 끝 사이의 사전 약속이 필요 없고, 그래서 switch가 state를 갖지 않는 <b>connectionless</b> 전송이 가능해진다.']],
 k: [[...K13, 'packet switching을 이렇게 시작합니다. host가 application의 message를 <b>packet</b>으로 쪼개고, network가 packet을 router에서 router로 forward합니다. packet의 header 안의 destination address가 forwarding에 쓰입니다.']],
 h: `<p><b>MIT 교재의 문단이 슬라이드 9를 문장으로 푼 것입니다.</b> 낱말만 다릅니다. Keshav의 "metadata"가 교재의 "guidance information"이고, Keshav의 "어디에서 언제 왔는지 알아야 한다"가 교재의 "시계를 보는 것으로 암묵적으로"입니다. 슬라이드의 "self-descriptive"를 교재는 "제 갈 곳을 들고 다닌다"고 적습니다.</p>
<p>교재가 한 걸음 더 나간 곳은 <b>connectionless</b>입니다. packet이 스스로를 설명하면 switch는 "이 통화는 저 자리로"를 기억할 필요가 없습니다. 2.1절의 🎬에서 교재가 connection을 "기억해 둔 state"라고 했는데, packet은 그 state를 network에서 꺼내 data 안으로 옮긴 것입니다. state가 network에 없으니 switch가 죽었다 살아나도 잃을 것이 없습니다. 3.3절의 🎬에서 본 Cerf와 Kahn의 "stateless routing"이 이것입니다.</p>
<p>Keshav는 여기에서 "저장할 수 있다"를 끌어내고(다음 절의 store and forward), 교재는 "기억하지 않아도 된다"를 끌어냅니다. 같은 성질의 두 열매입니다.</p>`,
 basis: `MIT 교재 7.1.1절(${skp(8)})의 asynchronous link 문단과 Kurose 강의 슬라이드 1.3의 packet switching 첫 장들을 읽고 적었습니다. state를 data 안으로 옮겼다는 요약은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`자리로 가리기와 header로 가리기. <a class="xlink to-neteng" href="ch02-telephone.html#s2-5">🧭 2.5절</a> · <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절 Packet Switching의 첫 일</a>`, `IP header의 생김새. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-5">🧭 15.5절</a>`, `LTE의 무선 층도 PDU마다 header를 붙입니다. 목소리처럼 짐이 작으면 header의 몫이 커지고, 그것을 줄이려고 ROHC를 씁니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-2">📡 무선 4.2절 ROHC</a> · <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절 MAC PDU 형식</a>`]);

/* ---------------- 3.5 ---------------- */
o += h2('s3-5', '3.5', 'Store and Forward — 모아 두었다 보내기');
o += book(10, '슬라이드 10', `<p><b>Store and forward (슬라이드 10).</b></p>
<ul>
  <li>metadata 덕분에 packet을 <b>우리가 바랄 때</b> forward할 수 있습니다.</li>
  <li>예: 우체국에서 중앙 우체국으로 가는 편지들. 주소가 적혀 있어 <b>batch로</b> 보낼 수 있습니다.</li>
  <li><b>critical resource를 효율적으로</b> 씁니다.</li>
  <li><b>세 가지 문제</b>: ① network 안의 <b>delay를 다스리기 어렵다</b>. ② switch에 buffer를 위한 <b>memory</b>가 필요하다. ③ flow들이 <b>모이면 congestion</b>이 될 수 있다.</li>
</ul>`);
o += why({ t: '얻은 것 하나와 문제 셋', q: '슬라이드는 store and forward의 좋은 점을 한 줄("효율적")로 적고 문제를 셋이나 적습니다. 그런데도 Internet의 심장이라고 합니다. 한 줄이 세 줄을 이기는 까닭이 무엇일까?',
 h: `<p><b>그 한 줄이 값(돈)이기 때문입니다.</b> "critical resource"는 link입니다. 2.6절에서 본 대로 link를 놓는 일이 가장 비쌉니다. circuit은 link의 자리를 통화마다 떼어 두고, 말이 없는 동안 그 자리를 놀립니다. store and forward는 아무것도 떼어 두지 않습니다. packet이 오면 link가 비어 있을 때 보내고, 바쁘면 buffer에 세워 둡니다. link는 보낼 것이 하나라도 있으면 쉬지 않습니다. 비싼 것(link)을 쉬지 않게 하려고 싼 것(memory)을 씁니다. 6.4절의 statistical multiplexing이 실제로 돌아가는 모습입니다.</p>
<p>2.10절의 🎬에서 본 Kurose의 숫자가 이 이득의 크기입니다. 같은 link에 circuit이면 10명, packet이면 35명. 세 배 반입니다. 값이 세 배 반 싸다는 뜻이고, 3.1절의 "해마다 두 배"를 받친 것이 이 값입니다.</p>
<p><b>세 문제는 모두 "기다리게 할 수 있다"의 뒷면입니다.</b> 기다리게 하니 얼마나 기다릴지 모릅니다(①). 줄의 길이는 그 순간 남들이 얼마나 보내느냐에 달렸고 그것은 내가 알 수 없습니다. 3.2절의 traceroute에서 같은 곳까지의 시간이 16, 40, 36 ms로 흔들린 것이 이것입니다. 기다릴 곳이 있어야 합니다(②). 그리고 그곳이 넘칠 수 있습니다(③). 여러 길에서 온 packet이 한 link로 모이는데 들어오는 것이 나가는 것보다 오래 많으면 buffer가 차고, 찬 뒤에 온 packet은 버려집니다. 전화망에는 없던 종류의 실패입니다. 전화망은 걸 때 거절하고, Internet은 가는 길에 잃습니다.</p>
<p>이 책의 Part 2의 절반이 이 세 문제의 풀이입니다. ①은 9장(scheduling: 줄에서 누구를 먼저), ②는 8장(switch의 buffer를 어디에), ③은 13장(flow control)과 14장(traffic management)입니다. 그리고 버려진 packet을 되살리는 12장(error control)이 따라옵니다.</p>`,
 fig: fig(270, [T(20, 22, '세 길이 한 link로 모일 때', { w: 1 }), ...[0, 1, 2].map(i => `${B(40, 50 + i * 50, 70, 30, ['b', 'o', 'g'][i], ['flow ' + (i + 1)], { s: 11 })}${ln(110, 65 + i * 50, 300, 115, C.z, 1.5)}<circle r="5" fill="${C[['b', 'o', 'g'][i]]}"><animateMotion dur="${1.3 + i * 0.4}s" repeatCount="indefinite" path="M 110 ${65 + i * 50} L 300 115"/></circle>`), B(300, 84, 150, 62, 'k', [], {}), T(312, 80, 'switch', { s: 11, c: 'k', w: 1 }), ...[0, 1, 2, 3, 4].map(i => `<rect x="${420 - i * 22}" y="100" width="18" height="30" rx="2" fill="${C[['b', 'o', 'g', 'b', 'o'][i]]}" fill-opacity="0.7">${an('opacity', '0;1;1;1', 6, `0;${0.1 + i * 0.15};0.95;1`)}</rect>`), `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.8;0.85;0.96;1')}<rect x="302" y="150" width="18" height="24" rx="2" fill="${C.r}"/>${T(326, 168, '넘쳐서 버려짐', { s: 11, c: 'r', w: 1 })}</g>`, ln(450, 115, 640, 115, C.z, 3), `<circle r="5" fill="${C.k}"><animateMotion dur="2.4s" repeatCount="indefinite" path="M 450 115 L 640 115"/></circle>`, B(640, 100, 80, 30, 'k', ['다음 hop'], { s: 11 }),
  T(470, 60, '② buffer에 memory가 든다', { s: 11.5, c: 'n', w: 1 }), T(470, 150, '① 얼마나 기다릴지 모른다', { s: 11.5, c: 'n', w: 1 }), T(470, 170, '③ 모이면 congestion', { s: 11.5, c: 'r', w: 1 }), T(470, 196, '그러나 link는 쉬지 않는다', { s: 11.5, c: 'g', w: 1 }), M(380, 254, '세 문제는 슬라이드 10의 것이고 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '세 flow의 packet이 들어와 buffer에 쌓이고, 느린 link로 하나씩 나갑니다. 넘치면 버려집니다.', true),
 think: ['buffer를 아주 크게 하면 ③(버려짐)은 줄어듭니다. 그러면 ①은 어떻게 됩니까? 13장에서 본 대로 buffer가 큰 것이 늘 좋습니까?', '슬라이드의 우체국 예에서 "batch로 보낸다"는 6.5절의 batching입니다. 편지를 하루에 한 번 모아 보내면 무엇이 싸지고 무엇이 나빠집니까?'],
 basis: `metadata 덕분에 바랄 때 forward한다는 것, 우체국의 예, 효율, 세 문제는 ${sd(10)}에 있습니다. critical resource를 link로 읽은 것, 세 문제가 한 뿌리라는 풀이, Part 2의 장들과의 짝은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '고른 delay를 내주고 link를 쉬지 않게 한다', lack: '<b>link의 용량</b>. 가장 비싼 자원이고, circuit으로 떼어 두면 말이 없는 동안 놉니다', spare: 'memory(buffer), 그리고 기다릴 수 있는 시간(data는 목소리만큼 급하지 않음)', tech: 'store and forward. 아무것도 떼어 두지 않고, 온 packet을 buffer에 두었다가 link가 비는 대로 보냅니다.', ne: 4, paid: '<b>알 수 없는 delay</b>, buffer의 memory, 그리고 flow가 모일 때의 congestion과 loss',
 g: [['lack', '노는 link', 85, 10], ['spare', 'buffer와 기다림', 15, 60], ['paid', 'delay의 흔들림 · loss', 5, 55]], note: 'circuit → store and forward. 길이는 예시입니다.',
 h: '2.1절의 ⚖️와 정확히 반대입니다. 거기에서는 놀리는 자원을 내주고 약속을 얻었고, 여기에서는 약속을 내주고 놀던 자원을 얻습니다. 1.3절의 줄다리기에서 Internet이 선 자리입니다.',
 basis: `효율적인 자원 사용과 세 문제는 ${sd(10)}에 있습니다. 2.1절과 맞세운 것은 <b>이 노트의 풀이</b>이고 6.4절에 기댑니다.` });
o += ana('쪽지를 모아 두는 필통', `<p>옆 분단으로 건너가는 길목에 앉은 아이는 <b>필통</b>에 쪽지를 모읍니다. 선생님이 칠판을 볼 때마다 한 장씩 넘깁니다. 넘길 틈이 생기면 늘 넘길 것이 있으니 틈을 버리지 않습니다. 그런데 세 분단에서 한꺼번에 쪽지가 몰리면 필통이 찹니다. 더 받을 수 없으면 바닥에 떨어집니다. 그리고 쪽지를 보낸 아이는 제 쪽지가 필통에서 얼마나 기다릴지 알 수 없습니다.</p>
${fig(130, [B(310, 30, 140, 60, 'k', [], {}), M(380, 24, '길목의 필통', { s: 11, c: 'k', w: 1 }), ...[0, 1, 2, 3].map(i => `<rect x="${322 + i * 30}" y="44" width="24" height="32" rx="2" fill="${C.o}" fill-opacity="0.6">${an('opacity', '0;1;1', 5, `0;${0.15 + i * 0.2};1`)}</rect>`), ...[0, 1, 2].map(i => `${A(160, 36 + i * 24, 306, 54 + i * 6, 'k')}`), A(454, 60, 600, 60, 'g'), M(380, 116, '틈이 날 때마다 한 장. 몰리면 넘칩니다', { s: 12, c: 'n', w: 1 })], '필통에 쪽지가 차례로 쌓입니다.', true)}`);
o += video({ t: '줄, 그리고 넘칠 때의 세 가지 길', k: [[...K13, '두 장으로 보입니다. <b>store-and-forward</b>: packet 전체가 router에 도착해야 다음 link로 보낼 수 있다. <b>queueing</b>: 일이 처리되는 것보다 빨리 도착하면 줄이 생긴다. link로 들어오는 rate가 link의 transmission rate를 한동안 넘으면 packet이 줄을 서고, router의 memory(buffer)가 차면 <b>drop</b>(loss)될 수 있다. 그림은 100 Mb/s로 들어와 1.5 Mb/s로 나가는 router입니다.']],
 m: [[...L9, '7.1.2–7.1.3절', 14, 'queue가 buffer를 요구한다고 적고 buffer 크기를 정하는 세 길을 견줍니다. ① 최악에 맞춘다. ② 보통에 맞추고, 차면 <b>그만 보내라고 알린다</b>. ③ 보통에 맞추고, 넘치면 <b>가차 없이 버린다</b>. 이어서 버릴 수 있는 network를 <b>best-effort network</b>, 결코 버리지 않으려는 network를 guaranteed-delivery network라고 부르고, best-effort network의 switch가 "훨씬 단순할 수 있다"고 적습니다.']],
 h: `<p><b>Kurose의 두 장이 슬라이드 10의 ②와 ③입니다.</b> buffer(memory)가 있고, 그것이 차면 잃는다. 100 Mb/s가 1.5 Mb/s로 좁아지는 그림은 3.2절의 traceroute(T3에서 512k로)를 떠올리게 합니다. Kurose는 "store"라는 낱말에 값을 하나 더 봅니다. packet <b>전체</b>가 와야 보낼 수 있으니 걸음마다 L/R이 더해집니다. 16.5절에서 본 숫자입니다.</p>
<p><b>MIT 교재는 ③(넘칠 때)에서 설계의 갈림길을 봅니다.</b> 세 길 가운데 Internet은 셋째(버린다)를 골랐고, 그 고름에 이름이 붙습니다. best-effort. 교재가 든 까닭이 3.3절과 이어집니다. 버려도 되면 switch가 단순해집니다. 다시 보낼 준비도, 죽었다 살아날 때 packet을 보존할 장치도 필요 없습니다. 약속이 적으니 만들기 쉽습니다.</p>
<p>교재의 둘째 길("그만 보내라고 알린다")이 13장의 closed-loop flow control이고, 첫째 길("최악에 맞춘다")이 전화망과 2.6절의 overprovisioning입니다. 교재는 첫째 길이 큰 network에서는 "생각보다 훨씬 어렵다"고 적습니다. 최악이 무엇인지 알 만한 정보가 없기 때문입니다. 슬라이드 10의 ①(delay를 다스리기 어렵다)이 같은 사정입니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.3의 "Packet-switching: store-and-forward"와 "queueing" 장, MIT 교재 7.1.3절(${skp(12)}, ${skp(14)})을 읽고 적었습니다. 세 길을 13장과 2.6절에 짝지은 것은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`세 문제를 푸는 장들. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-1">🧭 9.1절 Scheduling이란</a> · <a class="xlink to-neteng" href="ch08-switching.html#s8-10">🧭 8.10절 Buffering</a> · <a class="xlink to-neteng" href="ch13-flow-control.html#s13-1">🧭 13.1절 Flow Control 문제</a>`, `LTE의 eNB도 store and forward를 합니다. 무선 자원이 날 때까지 bearer마다의 buffer에 세워 두고, UE는 제 buffer에 얼마나 쌓였는지를 BSR로 알립니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5">📡 무선 6.5절 BSR · SR · PHR</a>`, `너무 오래 기다린 것은 버립니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-5">📡 무선 4.5절 SDU Discard</a>`]);
export const PA = o;
