import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K15 = ['1.5', 'Protocol layers and Their Service Models', ['IZ_PnVXtMeY']], K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K45 = ['4.5', 'Middleboxes and Summary', ['kKZlPeyef0k']], K43 = ['4.3', 'The Internet Protocol', ['sdIpLuIR1ZY', 'H9DivCEFuUg']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'], L10 = [10, 'Layering and Link Layer', 'r0o9DJmvYNg'];

/* ---------------- 15.1 ---------------- */
o += h2('s15-1', '15.1', 'Grand Finale — 세 network의 Protocol Stack');
o += book(2, '슬라이드 2, 3, 15, 25', `<p><b>The grand finale (슬라이드 2).</b> 앞의 장들은 <b>원리</b>를 내놓았고 protocol의 세부는 다루지 않았습니다. 세부는 시간이 지나면 바뀝니다. 그리고 실제 protocol은 여러 가지를 한데 끌어모읍니다. 이 장은 실제 protocol을 훑어봅니다. 마지막으로 기댈 곳은 표준 문서입니다. 세 묶음을 봅니다. <b>telephone, Internet, ATM</b>.</p>
<p><b>세 stack (슬라이드 3, 15, 25).</b> 세 슬라이드는 같은 꼴의 표입니다. 세로는 OSI의 layer, 가로는 <b>data plane</b>과 <b>control plane</b>입니다. 셋을 한 표로 모았습니다.</p>
<table>
  <tr><th rowspan="2">layer</th><th colspan="2">telephone (슬라이드 3)</th><th colspan="2">Internet (슬라이드 15)</th><th colspan="2">ATM (슬라이드 25)</th></tr>
  <tr><th>data</th><th>control (SS7)</th><th>data</th><th>control</th><th>data</th><th>control</th></tr>
  <tr><td>application</td><td>Voice/Fax</td><td>ASE/ISDN-UP, TCAP</td><td>HTTP</td><td>RSVP/OSPF</td><td></td><td>UNI/PNNI, Q.2931</td></tr>
  <tr><td>session</td><td></td><td></td><td>Sockets/Streams</td><td></td><td></td><td></td></tr>
  <tr><td>transport</td><td></td><td></td><td>TCP/UDP</td><td></td><td></td><td>SSCOP</td></tr>
  <tr><td>network</td><td></td><td>SCCP/MTP-3</td><td>IP</td><td>IP/ICMP</td><td>AAL1-5</td><td>S-AAL (AAL5)</td></tr>
  <tr><td>datalink</td><td>Sonet/PDH</td><td>MTP-2</td><td>Many</td><td>Many</td><td>ATM</td><td>ATM</td></tr>
  <tr><td>physical</td><td>Many</td><td>MTP-1</td><td>Many</td><td>Many</td><td>Many</td><td>Many</td></tr>
</table>
${note('세 슬라이드의 표는 원본 그림으로 봤습니다. PDF의 글자만으로는 칸이 밀려 읽히지 않습니다. 슬라이드 25의 표에는 맨 위 줄 이름이 "Application"으로 두 번 적혀 있고(UNI/PNNI 줄과 Q.2931 줄) 이 노트는 둘을 한 칸에 모았습니다. 빈칸은 슬라이드에서도 빈칸입니다.')}`);
o += why({ t: '왜 표가 두 칸인가', q: '세 network의 stack을 그리는데, 슬라이드는 셋 다 표를 data plane과 control plane 두 칸으로 나눴습니다. protocol stack은 하나의 탑으로 그리는 것이 보통인데, 왜 두 개의 탑일까?',
 h: `<p>network가 하는 일이 <b>두 가지이고, 둘의 성격이 정반대</b>이기 때문입니다. 한 가지는 user의 data를 나르는 일입니다(voice, web page, cell). 양이 엄청나고, 하나하나는 단순하고, 빨라야 합니다. 다른 한 가지는 그 나르는 일을 <b>준비하고 고치는</b> 일입니다(call을 세우기, route를 계산하기, 자원을 잡기). 양은 적고, 하나하나가 복잡하고, 틀리면 안 됩니다. 6.12절이 말한 대로 둘을 한 길에 섞으면 복잡한 쪽이 빠른 쪽의 발목을 잡습니다. 그래서 셋 다 탑을 둘로 세웁니다.</p>
<p>표를 가로로 읽으면 세 network의 성격이 보입니다. <b>telephone</b>의 data plane은 거의 비어 있습니다. voice가 곧바로 datalink(Sonet/PDH) 위에 앉습니다. 대신 control plane(SS7)이 일곱 층을 다 채웁니다. 똑똑함이 control에 있습니다. <b>Internet</b>은 거꾸로입니다. data plane에 층이 꽉 차 있고(끝 host가 TCP와 HTTP로 일을 다 함) control plane은 얇습니다. <b>ATM</b>은 둘 다 가지려 했습니다. data plane은 telephone처럼 얇게(ATM 위에 AAL만), control plane은 telephone처럼 두껍게(Q.2931, SSCOP). 그리고 control plane의 맨 아래를 보면, SS7은 <b>따로 깐 network</b>(MTP-1)로 다니고 Internet과 ATM의 control은 <b>data와 같은 network</b>(IP, ATM)로 다닙니다.</p>`,
 fig: fig(270, [T(20, 22, '세 network에서 똑똑함이 놓인 자리', { w: 1 }), ...[['telephone', 40, [0, 0, 0, 0, 1, 1], [1, 0, 0, 1, 1, 1]], ['Internet', 285, [1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 1, 1]], ['ATM', 530, [0, 0, 0, 1, 1, 1], [1, 0, 1, 1, 1, 1]]].flatMap(([name, x, d, c], k) => [M(x + 95, 50, name, { s: 13, c: 'n', w: 1 }), T(x + 14, 68, 'data', { s: 11, c: 'b', w: 1 }), T(x + 108, 68, 'control', { s: 11, c: 'o', w: 1 }), ...d.map((v, i) => `<rect x="${x}" y="${76 + i * 26}" width="84" height="22" rx="4" fill="${v ? C.b : 'none'}" stroke="${C.b}" stroke-width="1.2" opacity="${v ? 1 : 0.35}">${v ? an('opacity', '0.45;1;0.45', 3 + k) : ''}</rect>`), ...c.map((v, i) => `<rect x="${x + 96}" y="${76 + i * 26}" width="84" height="22" rx="4" fill="${v ? C.o : 'none'}" stroke="${C.o}" stroke-width="1.2" opacity="${v ? 1 : 0.35}"/>`)]),
  T(20, 248, '위에서부터 application, session, transport, network, datalink, physical. 채운 칸은 슬라이드의 표에 protocol이 적힌 칸입니다', { s: 11, c: 'k' })], '파란 data plane의 채워진 칸이 깜박입니다. telephone은 아래 둘뿐이고 Internet은 여섯이 다 찼습니다.', true),
 think: ['슬라이드 2는 protocol의 세부가 "시간이 지나면 바뀐다"고 합니다. 이 장의 protocol 가운데 지금도 그대로 쓰이는 것과 사라진 것을 나눠 보세요. 무엇이 둘을 갈랐을까요?', 'Internet의 표에서 IP는 data plane과 control plane 양쪽에 다 나옵니다. OSPF의 message가 IP packet에 실려 간다는 것은 어떤 위험을 뜻합니까? (routing이 고장 나면 routing을 고칠 message는 어떻게 갑니까?)'],
 basis: `장의 취지는 ${sd(2)}에, 세 표는 ${sd(3)}, ${sd(15)}, ${sd(25)}에 있습니다. 두 일의 성격이 정반대라는 설명, 표를 가로로 읽은 것(똑똑함의 자리), control이 다니는 network에 대한 관찰은 <b>이 노트의 풀이</b>입니다.` });
o += ana('열차와 관제', `<p>철도에는 두 가지 통신이 있습니다. 하나는 <b>열차</b>입니다. 손님과 짐을 실어 나릅니다. 수가 많고, 정해진 선로를 정해진 대로 달립니다. 다른 하나는 <b>관제</b>입니다. 어느 열차를 어느 선로로 보낼지, 신호를 언제 바꿀지를 정합니다. 관제의 말은 열차에 실려 가지 않습니다. 선로 옆에 따로 깐 전선으로 갑니다. 열차가 멈춰 서도 관제는 통해야 하기 때문입니다.</p>
${fig(150, [ln(40, 60, 720, 60, C.b, 6), `<rect x="40" y="44" width="70" height="14" rx="4" fill="${C.b}">${an('x', '40;650', 6)}</rect>`, T(40, 32, '선로: 열차가 다니는 길 (data plane)', { s: 12, c: 'b', w: 1 }), ln(40, 110, 720, 110, C.o, 2, ' stroke-dasharray="6 5"'), dot('o', '40;720;40', '110', 3), T(40, 96, '전선: 관제의 말이 다니는 길 (control plane)', { s: 12, c: 'o', w: 1 }), M(380, 138, '둘은 나란히 가지만 서로 다른 길입니다', { s: 12, c: 'n', w: 1 })], '파란 열차는 천천히, 주황 신호는 빠르게 오갑니다.', true)}`);
o += video({ t: 'layer는 세로, plane은 가로', k: [[...K15, 'layer를 <b>항공 여행</b>으로 풉니다. 표 사기, 짐 부치기, 탑승구, 활주로, 항로. 떠나는 쪽과 닿는 쪽에 같은 층이 짝으로 있고, 층마다 아래층의 service에 기대어 제 일을 합니다. 왜 layer인가에 대한 답은 둘. 복잡한 system의 조각과 관계가 드러나고, 한 층의 구현을 바꿔도 나머지에 보이지 않습니다(탑승구의 절차를 바꿔도 나머지는 그대로). Internet stack은 <b>다섯 층</b>으로 그립니다. application, transport, network, link, physical.']],
 m: [[...L10, '7.2.5절', 30, 'OSI의 일곱 층과 견줍니다. 교재는 <b>세 층</b>(link, network, end-to-end)이면 충분하다고 하고, OSI가 위쪽을 넷(application, presentation, session, transport)으로 가른 것을 받아들이지 않습니다. application마다 바라는 transport, session, presentation이 너무 달라 한 가지 순서로 쌓을 수 없다는 것. 위쪽은 application이 골라 쓰는 <b>service module의 library</b>로 봅니다. 이것이 end-to-end argument입니다. "application이 가장 잘 안다."']],
 h: `<p><b>세 자료의 층 수가 다 다릅니다.</b> Keshav의 표는 OSI를 따라 여섯 줄(presentation을 뺀 일곱 층)이고, Kurose는 다섯, MIT 교재는 셋입니다. 그런데 Keshav의 표를 다시 보면 MIT 교재의 말이 맞아 보입니다. session 줄에 무엇이 적힌 network는 Internet 하나뿐이고(Sockets/Streams) 나머지는 빈칸입니다. 실제 protocol을 OSI의 틀에 넣으니 <b>빈칸이 많이 남는다</b>는 것 자체가 이 표가 보여 주는 것입니다.</p>
<p>두 강의에 없는 것은 표의 <b>가로</b>입니다. Kurose 1.5절과 MIT 7.2절은 stack을 하나의 탑으로 그립니다. data plane과 control plane을 나누는 말은 Kurose에서는 4.1절(network layer)에 가서야 나오고, 거기에서도 network layer 하나를 둘로 나누는 데에 씁니다. stack 전체를 두 탑으로 세우는 것은 전화망과 ATM을 함께 다루는 Keshav의 눈입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.5의 "Example: organization of air travel", "Why layering?", "Layered Internet protocol stack" 장을, MIT는 교재 7.2.5절(${skp(30)}–31)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE도 stack을 두 탑으로 그립니다. user plane(PDCP/RLC/MAC/PHY)과 control plane(그 위에 RRC와 NAS). 아래 네 층은 두 탑이 함께 씁니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`, `data와 control을 가르는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절</a>`, `전화망과 ATM의 signaling이 다니는 길. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-9">🧭 14.9절 Signaling</a>`]);

/* ---------------- 15.2 ---------------- */
o += h2('s15-2', '15.2', 'Digital Hierarchy와 Plesiochrony — 거의 맞는 시계들');
o += book(4, '슬라이드 4–7', `<p><b>Traditional digital transmission (슬라이드 4).</b> 장거리 trunk는 multiplex된 call을 나릅니다. 표준 multiplexing level이 있습니다. digital transmission hierarchy입니다.</p>
<table>
  <tr><th>multiplexing level</th><th>이름 (US and Japan)</th><th># calls</th><th>rate (Mbps)</th></tr>
  <tr><td>1</td><td>DS1</td><td>24</td><td>1.544</td></tr>
  <tr><td>2</td><td>DS2</td><td>96</td><td>6.312</td></tr>
  <tr><td>3</td><td>DS3</td><td>672</td><td>44.736</td></tr>
  <tr><td>4</td><td>DS4</td><td>4032</td><td>274.176</td></tr>
</table>
<p><b>Plesiochronous hierarchy (슬라이드 5).</b> plesiochronous = <b>거의 synchronous</b>. synchrony에서 벗어나는 정도를 빡빡하게 다스립니다. stream이 조금 빠르거나 느리게 돌면? <b>justification</b>이 필요합니다.</p>
<p><b>Justification (슬라이드 6).</b> output은 <b>늘 조금 더 빠르게</b> 돕니다. overhead가 어느 stream의 bit인지를 가려 줍니다. 어떤 stream이 빠르게 돌면 overhead를 써서 그것을 알립니다. overhead는 첫 level(DS1)을 빼고 어디에나 씁니다.</p>
<p><b>Plesiochrony의 문제 (슬라이드 7).</b> 세계 곳곳의 hierarchy가 서로 맞지 않습니다. data가 흩어져 있습니다! call 하나를 꺼내기 어렵습니다. call의 묶음을 switch할 수 없습니다.</p>
${note('슬라이드 4의 표는 원본 그림으로 읽었습니다(PDF의 글자는 줄이 밀려 있습니다). 슬라이드 5의 그림은 "A\'S DATA"와 "B\'S DATA"가 2:1 MUX로 들어가 A B O A B C처럼 나오고 O 자리에 "OVERHEAD"라고 적힌 그림입니다. 슬라이드 6의 그림(frame 안의 justification bit를 보이는 표)은 글자가 작아 다 읽지 못했습니다.')}
<p><b>표의 숫자를 셈해 보기.</b> 이 문단은 슬라이드에 없는 <b>이 노트의 계산</b>입니다. call 하나를 64 kbps로 보면 24 call은 1.536 Mbps이고, DS1의 1.544와의 차이는 0.008 Mbps입니다. 그 위 level들은 아래 level을 묶은 것보다 <b>조금씩 더 빠릅니다</b>.</p>
<table>
  <tr><th>level</th><th>아래 level 몇 개</th><th>단순히 곱하면</th><th>실제 rate</th><th>남는 것</th></tr>
  <tr><td>DS2</td><td>DS1 × 4 (96 ÷ 24)</td><td>6.176</td><td>6.312</td><td>0.136</td></tr>
  <tr><td>DS3</td><td>DS2 × 7 (672 ÷ 96)</td><td>44.184</td><td>44.736</td><td>0.552</td></tr>
  <tr><td>DS4</td><td>DS3 × 6 (4032 ÷ 672)</td><td>268.416</td><td>274.176</td><td>5.760</td></tr>
</table>
<p>"남는 것"이 슬라이드 6의 "output은 늘 조금 더 빠르게 돈다"와 "overhead"가 숫자로 드러난 자리입니다.</p>`);
o += why({ t: '왜 output을 일부러 빠르게 돌리나', q: 'DS1 넷을 묶으면 4 × 1.544 = 6.176 Mbps입니다. DS2는 6.312 Mbps로 그보다 빠릅니다. 꼭 맞게 6.176으로 돌리면 낭비가 없을 텐데, 왜 늘 조금 더 빠르게 돌릴까?',
 h: `<p>네 DS1의 <b>시계가 서로 조금씩 다르기</b> 때문입니다. 네 stream은 서로 다른 곳에서, 서로 다른 발진기로 만들어졌습니다. 이름은 다 1.544 Mbps이지만 어떤 것은 아주 조금 빠르고 어떤 것은 아주 조금 느립니다("거의" synchronous). multiplexor가 꼭 6.176으로 돈다면, 조금 빠른 stream의 bit는 내보낼 자리보다 많이 들어옵니다. buffer에 쌓이다가 언젠가 넘칩니다. 조금 느린 stream은 자리가 왔는데 내보낼 bit가 없습니다. 어느 쪽도 고칠 길이 없습니다.</p>
<p>그래서 output을 <b>가장 빠른 input보다도 빠르게</b> 돌립니다. 그러면 넘칠 일은 없고, 문제는 "자리가 남는다" 하나로 줄어듭니다. 남는 자리에는 아무 뜻 없는 bit를 채웁니다(stuffing). 그리고 받는 쪽이 진짜 bit와 채운 bit를 가릴 수 있게 <b>overhead</b>로 "이번 자리는 채운 것"이라고 알립니다. 이것이 justification입니다. 두 방향의 문제(빠름, 느림)를 한 방향(느림)으로 몰고 그 하나만 푸는 것입니다. 값은 슬라이드 7에 있습니다. 채운 bit가 level마다 끼어드니 call의 bit가 frame 안의 <b>정해진 자리에 있지 않습니다</b>. DS3에서 call 하나를 꺼내려면 DS3를 DS2로, DS2를 DS1으로 다 풀어야 합니다.</p>`,
 fig: fig(250, [T(20, 22, '빠른 stream과 느린 stream을 한 줄에 싣기', { w: 1 }), B(30, 50, 150, 34, 'b', ['A: 조금 빠름'], { s: 11.5 }), B(30, 110, 150, 34, 'g', ['B: 조금 느림'], { s: 11.5 }), `<path d="M 230 46 L 300 84 L 230 122 Z" fill="none" stroke="${C.k}" stroke-width="2"/>`, M(254, 88, 'MUX', { s: 11, c: 'k', w: 1 }), A(182, 67, 228, 74, 'b'), A(182, 127, 228, 100, 'g'), A(302, 84, 338, 84, 'k'),
  ...['A', 'B', 'A', 'B', 'A', '·', 'A', 'B'].map((t, i) => `<g>${t === '·' ? an('opacity', '0.3;1;0.3', 1.6) : ''}<rect x="${342 + i * 48}" y="66" width="42" height="36" rx="4" fill="${t === 'A' ? C.b : t === 'B' ? C.g : C.o}" opacity="${t === '·' ? 1 : 0.85}"/>${M(363 + i * 48, 89, t === '·' ? '채움' : t, { s: 11.5, c: 'n', w: 1 })}</g>`),
  T(342, 126, 'output은 둘의 합보다 조금 빠르다', { s: 11.5, c: 'n', w: 1 }), T(342, 146, 'B가 내놓을 bit가 없는 자리에는 뜻 없는 bit를 채우고', { s: 11.5, c: 'o', w: 1 }), T(342, 164, 'overhead로 "이 자리는 채운 것"이라고 알린다', { s: 11.5, c: 'o', w: 1 }),
  M(380, 206, '넘침은 고칠 수 없지만 남음은 채우면 됩니다. 그래서 늘 남게 만듭니다', { s: 12, c: 'n', w: 1 }), M(380, 228, 'MUX와 overhead는 슬라이드 5–6의 것이고, 채움의 자리는 이 노트의 예입니다', { s: 11, c: 'k' })], '주황 칸(채운 자리)이 깜박입니다.', true),
 think: ['overhead가 "첫 level(DS1)을 빼고" 쓰인다고 합니다(슬라이드 6). DS1에는 왜 justification이 필요 없을까요? DS1에 실리는 24개의 call은 어디에서 sample됩니까?', '"call의 묶음을 switch할 수 없다"(슬라이드 7)는 8.3절의 time division switching과 어떻게 부딪힙니까? TSI는 무엇이 정해진 자리에 있다고 가정했습니까?'],
 basis: `hierarchy의 표는 ${sd(4)}에, plesiochronous의 뜻은 ${sd(5)}에, justification의 네 줄은 ${sd(6)}에, 세 문제는 ${sd(7)}에 있습니다. 시계가 다르다는 설명, 두 방향의 문제를 한 방향으로 모은다는 풀이, 곱셈의 표는 <b>이 노트의 풀이와 계산</b>입니다.` });
o += trade({ t: 'bandwidth를 조금 내주고 시계를 맞추지 않아도 되게 한다', lack: '<b>정확히 같은 시계</b>. 멀리 떨어진 장비들의 발진기를 완전히 맞출 수 없습니다', spare: 'trunk의 bandwidth(조금 더 빠르게 돌릴 여유)', tech: 'output을 input들의 합보다 조금 빠르게 돌리고, 남는 자리는 채우고, overhead로 채운 자리를 알립니다(justification).', ne: 2, paid: '<b>overhead bit</b>, 그리고 call의 bit가 정해진 자리에 있지 않게 되는 것(call 하나를 꺼내려면 다 풀어야 함)',
 g: [['lack', '시계를 맞추는 수고', 85, 15], ['spare', 'overhead에 쓰는 bandwidth', 5, 25], ['paid', 'call 하나를 꺼내는 수고', 10, 80]], note: '완전한 동기를 요구하는 방식 → plesiochronous. 길이는 예시입니다.',
 h: '6.2절의 눈으로 보면 모자란 것은 bandwidth가 아니라 "같은 시각"이라는 자원입니다. 그것을 얻기 어려우니 흔한 것(bandwidth)을 조금 써서 피해 갑니다. 그리고 그 값(꺼내기 어려움)이 다음 절 SDH의 출발점입니다.',
 basis: `output이 늘 빠르다는 것과 overhead는 ${sd(6)}에, 꺼내기 어렵다는 것은 ${sd(7)}에 있습니다. 6.2절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('화물 열차를 이어 붙이기', `<p>네 도시에서 온 화물 열차를 한 편성으로 이어 붙여 큰 선로로 보냅니다. 네 열차는 "한 시간에 한 대"라는 같은 시간표로 오지만, 실제로는 몇 분씩 이르거나 늦습니다. 큰 열차를 꼭 맞는 시간표로 돌리면 이르게 온 화물이 역에 쌓입니다. 그래서 큰 열차는 <b>조금 더 자주</b> 떠납니다. 어떤 때는 실을 화물이 아직 안 와서 <b>빈 화차</b>를 달고 떠납니다. 화차마다 "이 칸은 비었음"이라는 딱지를 붙입니다. 받는 역은 딱지를 보고 빈 칸을 걸러 냅니다. 문제는 그다음입니다. 빈 화차가 끼어들어 있으니 "부산에서 온 셋째 상자"가 몇째 칸에 있는지 미리 알 수 없습니다.</p>
${fig(140, [...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${60 + i * 64}" y="50" width="56" height="34" rx="4" fill="${[3, 8].includes(i) ? 'none' : C.b}" stroke="${[3, 8].includes(i) ? C.o : C.b}" stroke-width="2" ${[3, 8].includes(i) ? 'stroke-dasharray="5 4"' : ''}>${[3, 8].includes(i) ? an('opacity', '0.4;1;0.4', 2) : ''}</rect>`), M(280, 72, '빈 칸', { s: 11, c: 'o', w: 1 }), M(600, 72, '빈 칸', { s: 11, c: 'o', w: 1 }), ln(40, 90, 720, 90, C.k, 2), M(380, 118, '빈 화차가 끼어들어 상자의 자리가 정해져 있지 않습니다', { s: 12, c: 'n', w: 1 })], '점선의 빈 화차 둘이 깜박입니다.', true)}`);
o += video({ t: '자리를 맞춰 싣는 link', k: [[...K13, 'TDM을 한 장으로 그립니다. 시간을 slot으로 나누고, call마다 <b>주기적으로 돌아오는 slot</b>을 받아 그 좁은 몫의 최대 rate로 보냅니다. 그림은 user 넷이 차례로 돌아가는 색띠입니다.']],
 m: [[...L9, '7.1.1절', 6, '전화망의 link가 <b>isochronous</b>(그리스 말로 "같은 시간 간격")하게 multiplex된다고 풉니다. 64 kbps의 전화와 45 Mbps의 link를 예로, 한 통화의 8-bit 묶음(frame)이 <b>정확히 같은 간격으로</b> link 위에 나타난다고 그립니다. 그 값도 적습니다. 두 switch 사이에 미리 약속(connection)이 있어야 하고, bursty한 data에는 맞지 않는다.']],
 h: `<p><b>두 강의는 시계가 맞는다고 놓고 시작합니다.</b> Kurose의 TDM 그림도, MIT 교재의 isochronous frame도 slot이 꼭 맞는 간격으로 돌아옵니다. 그것이 어떻게 가능한지(서로 다른 장비의 시계를 어떻게 맞추는지), 여러 level로 묶을 때 무슨 일이 생기는지는 다루지 않습니다. plesiochronous, justification, DS1–DS4의 hierarchy는 두 자료에 나오지 않습니다.</p>
<p>MIT 교재의 숫자가 Keshav의 표와 이어집니다. 교재가 예로 든 "45 megabits per second"의 link는 표의 DS3(44.736 Mbps)에 해당하는 크기이고(이 짝지음은 이 노트의 풀이입니다), 거기에 64 kbps의 통화가 672개 실립니다. 강의가 한 줄로 지나간 "정확히 같은 간격"을 실제로 만들어 내는 데 든 수고가 이 절과 다음 절입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3의 "Circuit switching: FDM and TDM" 장을, MIT는 교재 7.1.1절(${skp(6)}–7)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`multiplexor와 "자리가 주소가 되는" 원리. <a class="xlink to-neteng" href="ch08-switching.html#s8-2">🧭 8.2절 Multiplexor</a> · <a class="xlink to-neteng" href="ch08-switching.html#s8-3">🧭 8.3절 Time Division Switching</a>`, `LTE의 무선 구간에서 단말이 기지국의 시각에 맞추는 일. 단말마다 거리가 달라 보내는 때를 앞당겨야 합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-10">📡 무선 6.10절 Time Alignment</a>`, `TDMA라는 base technology. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-4">🧭 7.4절</a>`]);

/* ---------------- 15.3 ---------------- */
o += h2('s15-3', '15.3', 'SDH와 SONET — Pointer로 자리를 가리키기');
o += book(8, '슬라이드 8–11', `<p><b>Synchronous Digital Hierarchy (슬라이드 8).</b> 모든 level이 synchronous입니다. justification은 <b>pointer</b>를 씁니다.</p>
<table>
  <tr><th>data rate (Mbps)</th><td>51.84</td><td>155.52</td><td>466.56</td><td>622.08</td><td>933.12</td><td>1244.16</td><td>1866.24</td><td>2488.32</td><td>9953.28</td></tr>
  <tr><th>US name</th><td>OC-1</td><td>OC-3</td><td>OC-9</td><td>OC-12</td><td>OC-18</td><td>OC-24</td><td>OC-36</td><td>OC-48</td><td>OC-192</td></tr>
</table>
<p><b>SDH (슬라이드 10).</b></p>
<ul>
  <li><b>9 rows, 90 columns</b>.</li>
  <li>payload container(SPE)마다 <b>125 microsecond</b>에 실어 보냅니다.</li>
  <li>one byte = 1 call.</li>
  <li>overhead는 <b>모두 header에</b> 있습니다.</li>
  <li>justification을 위한 pointer: 너무 빠르게 보내면 overhead 안의 byte 하나를 써서 보내는 rate를 올립니다. 너무 느리게 보내면 byte 하나를 건너뛰고 pointer를 옮깁니다.</li>
  <li>payload envelope을, 그래서 그 안의 call을 <b>언제나 찾을 수 있습니다</b> ⇒ 더 싼 add drop mux.</li>
</ul>
${note('슬라이드 8의 표는 원본 그림으로 읽었습니다. 표의 왼쪽에 1, 2, 3, 4, 5, 6, 8, 9라는 번호가 붙어 있는데 무엇의 번호인지 슬라이드에 적혀 있지 않아 옮기지 않았습니다. 슬라이드 9(SDH (SONET) frame)는 그림만 있습니다. 왼쪽에 OVERHEAD(framing, parity, O&amp;M, POINTERS 등의 칸), 오른쪽에 "SYNCHRONOUS PAYLOAD ENVELOPE", 그 사이에 payload container header가 그려져 있고 POINTERS 칸에서 payload 쪽으로 화살표가 나갑니다. 아래에 3 bytes, 87, 125 µsec라는 치수가 보입니다. 슬라이드 11(SDH justification)도 그림만 있고, OVERHEAD와 PAYLOAD AREA 위에 PAYLOAD1, PAYLOAD2가 frame의 경계에 걸쳐 놓여 있으며 "EXTRA BYTE IN OVERHEAD"라는 표시가 있습니다.')}
<p><b>숫자를 셈해 보기.</b> 이 문단은 <b>이 노트의 계산</b>입니다. 9 × 90 = 810 byte를 125 µs마다(1초에 8000번) 보내면 810 × 8 × 8000 = <b>51.84 Mbps</b>로 표의 OC-1과 꼭 맞습니다. 그리고 OC-3은 51.84 × 3 = 155.52로 <b>정확히 세 배</b>입니다. 15.2절의 DS2가 DS1의 네 배보다 조금 컸던 것과 다릅니다. 묶을 때마다 얹던 것이 없어졌습니다.</p>`);
o += why({ t: '채우지 않고 가리킨다', q: 'SDH도 시계가 완전히 같을 수는 없습니다. 그런데 채우는 bit를 level마다 끼워 넣지 않고도 어긋남을 받아 냅니다. pointer는 무엇을 바꾼 것일까?',
 h: `<p>어긋남을 <b>data의 흐름 속에 섞지 않고, 따로 적어 두는</b> 것으로 바꿨습니다. plesiochronous 방식에서는 어긋남이 생기면 data 사이에 채운 bit를 끼웠습니다. 그래서 data의 자리가 밀렸습니다. SDH에서는 payload가 frame 안의 <b>아무 데서나 시작해도</b> 됩니다. 대신 frame의 정해진 자리(overhead)에 "payload는 여기에서 시작한다"는 <b>pointer</b>를 적습니다. payload가 조금 느리게 오면 시작점이 조금 뒤로 밀리고 pointer의 값이 하나 늘어납니다. 조금 빠르게 오면 overhead 안의 남는 byte 하나를 빌려 쓰고 pointer가 하나 줍니다.</p>
<p>달라진 것은 <b>찾는 방법</b>입니다. overhead는 늘 frame의 같은 자리에 있습니다(슬라이드 10의 "overhead는 모두 header에"). 그 자리의 pointer를 읽으면 payload의 시작을 알고, payload 안에서는 byte의 자리가 고정이니 call 하나의 byte를 바로 집어낼 수 있습니다. 묶음을 다 풀지 않아도 됩니다. 달리는 큰 stream에서 call 몇 개만 내리고 싣는 장비(add drop mux)가 싸지는 까닭입니다. 6.8절의 indirection입니다. 값을 직접 정해진 자리에 두지 않고, 정해진 자리에는 "어디에 있는지"를 둡니다.</p>`,
 fig: fig(260, [T(20, 22, 'pointer가 payload의 시작을 가리킨다', { w: 1 }), ...[0, 1, 2].flatMap(k => { const x = 40 + k * 235; return [`<rect x="${x}" y="60" width="56" height="110" rx="3" fill="${C.o}" opacity="0.3"/>`, `<rect x="${x + 56}" y="60" width="164" height="110" rx="3" fill="none" stroke="${C.k}" stroke-width="1.5"/>`, `<rect x="${x}" y="60" width="220" height="110" rx="3" fill="none" stroke="${C.k}" stroke-width="1.5"/>`, M(x + 28, 78, 'overhead', { s: 10, c: 'o', w: 1 }), `<rect x="${x + 8}" y="96" width="40" height="20" rx="3" fill="${C.r}"/>`, M(x + 28, 110, 'ptr', { s: 10.5, c: 'n', w: 1 }), M(x + 110, 190, 'frame ' + (k + 1) + ' (125 µs)', { s: 11, c: 'k' })] }),
  `<g>${an('transform', 'translate(0,0);translate(0,0);translate(22,0);translate(22,0);translate(0,0)', 9, '0;0.3;0.5;0.9;1')}<rect x="150" y="84" width="88" height="60" rx="4" fill="${C.b}" opacity="0.8"/><text x="194" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">payload</text><rect x="335" y="84" width="88" height="60" rx="4" fill="${C.b}" opacity="0.8"/><text x="379" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">(이어짐)</text><path d="M 88 106 Q 120 60 150 84" fill="none" stroke="${C.r}" stroke-width="2"/><circle cx="150" cy="84" r="4" fill="${C.r}"/></g>`,
  M(380, 218, 'payload는 frame의 가운데에서 시작해 다음 frame으로 이어져도 됩니다. 시작점이 밀리면 pointer가 따라갑니다', { s: 12, c: 'n', w: 1 }), M(380, 240, 'overhead, pointer, 125 µs는 슬라이드 9–11의 것이고 모양은 이 노트가 단순하게 그린 것입니다', { s: 11, c: 'k' })], '파란 payload가 조금 밀리고 빨간 pointer의 끝이 따라갑니다.', true),
 think: ['SDH의 frame이 125 µs인 까닭은 무엇일까요? 전화의 voice를 1초에 몇 번 sample하는지와 "one byte = 1 call"을 이어 보세요.', 'pointer 방식도 공짜는 아닙니다. pointer의 값이 전송 중에 bit error로 틀리면 무슨 일이 생깁니까? data 한 byte의 error와 견줘 보세요.'],
 basis: `synchronous와 pointer, rate의 표는 ${sd(8)}에, 9 rows 90 columns와 125 µs, pointer의 두 경우, add drop mux는 ${sd(10)}에 있습니다. "섞지 않고 따로 적는다"는 설명, 찾는 방법이 달라졌다는 풀이, 51.84의 계산은 <b>이 노트의 풀이와 계산</b>입니다.` });
o += trade({ t: 'pointer 하나를 두고 call을 바로 꺼낸다', lack: '<b>묶음 안에서 call의 자리를 아는 것</b>. 채운 bit 때문에 자리가 밀려 다 풀어야 했습니다', spare: 'frame마다 정해진 자리의 overhead 몇 byte, pointer를 읽고 따라가는 계산', tech: 'payload가 frame 안에서 떠다니게 두고, 정해진 자리의 pointer로 그 시작을 가리킵니다.', ne: 8, paid: '<b>overhead byte</b>, 모든 장비가 따라야 하는 하나의 synchronous한 틀, pointer가 틀렸을 때의 큰 피해',
 g: [['lack', 'call 하나를 꺼내는 수고', 80, 10], ['spare', 'frame마다의 overhead', 10, 30], ['paid', 'pointer를 다루는 복잡함', 0, 30]], note: 'plesiochronous hierarchy → SDH. 길이는 예시입니다.',
 h: '6.8절의 indirection입니다. "이름(정해진 자리)"과 "실제 있는 곳"을 떼어 놓고 그 사이를 pointer로 잇습니다. 있는 곳이 바뀌어도 찾는 쪽은 늘 같은 자리를 봅니다.',
 basis: `pointer로 payload와 call을 언제나 찾을 수 있고 add drop mux가 싸진다는 것은 ${sd(10)}에 있습니다. 6.8절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('컨테이너와 화물 목록', `<p>새 철도는 화차를 통일했습니다. 모든 열차가 같은 길이이고, 맨 앞 칸은 늘 <b>화물 목록</b>이 든 칸입니다. 목록에는 "부산발 컨테이너는 12번째 칸에서 시작"이라고 적혀 있습니다. 컨테이너가 조금 늦게 실려 13번째 칸에서 시작하게 되면 목록의 숫자만 13으로 고칩니다. 중간 역에서는 목록을 읽고 그 컨테이너만 크레인으로 들어냅니다. 열차를 다 풀어 헤칠 일이 없습니다.</p>
${fig(140, [`<rect x="50" y="46" width="60" height="38" rx="4" fill="${C.o}"/>`, M(80, 70, '목록', { s: 11.5, c: 'n', w: 1 }), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${50 + i * 66}" y="46" width="60" height="38" rx="4" fill="${[4, 5, 6].includes(i) ? C.b : 'none'}" stroke="${C.k}" stroke-width="1.5"/>`), `<path d="M 80 46 Q 200 6 330 44" fill="none" stroke="${C.r}" stroke-width="2.5" stroke-dasharray="300" stroke-dashoffset="300">${an('stroke-dashoffset', '300;0;0', 4, '0;0.6;1')}</path>`, ln(40, 90, 720, 90, C.k, 2), M(380, 118, '목록(pointer)을 읽으면 컨테이너가 어디에서 시작하는지 압니다', { s: 12, c: 'n', w: 1 })], '빨간 화살표가 목록에서 컨테이너의 첫 칸으로 그려집니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> SDH, SONET, pointer를 쓰는 justification은 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다. 두 과목은 link를 "bit를 나르는 것"으로 놓고 그 위에서 시작합니다.</p><p>생각을 이어 볼 곳은 이 책 안에 있습니다. 6.8절이 indirection의 원리이고, 8.2–8.3절이 "자리가 곧 주소"인 multiplexing과 time division switching입니다. SDH는 그 둘을 합친 것으로 읽을 수 있습니다. payload 안에서는 자리가 주소이고, payload 자체의 자리는 pointer가 알려 줍니다.</p>`);
o += lte([`indirection의 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절 Binding, Indirection, Virtualization</a>`, `LTE의 MAC PDU도 같은 꼴을 씁니다. 앞쪽의 subheader들이 뒤에 놓인 조각마다의 종류와 길이를 알려 주어, 받는 쪽이 필요한 조각을 바로 찾습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절 MAC PDU 형식</a>`, `RLC가 SDU의 경계를 header의 길이 표시로 알리는 방식. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a>`]);

/* ---------------- 15.4 ---------------- */
o += h2('s15-4', '15.4', 'SS7 — 전화망의 Control Plane');
o += book(12, '슬라이드 12–14', `<p><b>Signaling System 7 (슬라이드 12).</b> 슬라이드는 SS7의 층을 OSI와 Internet에 나란히 놓은 표입니다.</p>
<table>
  <tr><th>OSI layer</th><th>SS7 layer</th><th>하는 일</th><th>Internet의 예</th></tr>
  <tr><td rowspan="2">application</td><td>Application Service Element (ASE)</td><td>application</td><td>FTP</td></tr>
  <tr><td>Transaction Capabilities Application Part (TCAP)</td><td>RPC</td><td>RPC</td></tr>
  <tr><td>transport</td><td>Signaling Connection Control Part (SCCP)</td><td>connection, sequence number, segmentation과 reassembly, flow control</td><td>TCP</td></tr>
  <tr><td>network</td><td>Message Transfer Part 3 (MTP-3)</td><td>routing</td><td>IP</td></tr>
  <tr><td>datalink</td><td>MTP-2</td><td>framing, link-level error detection과 retransmission</td><td>Ethernet</td></tr>
  <tr><td>physical</td><td>MTP-1</td><td>physical bit transfer</td><td>Ethernet</td></tr>
</table>
<p><b>SS7의 예: call forwarding (슬라이드 13).</b></p>
<ul>
  <li><b>등록할 때</b>: 특별한 번호로 겁니다. ASE에 이어집니다. user를 authenticate하고 forwarding number를 database에 넣습니다.</li>
  <li><b>call이 올 때</b>: call setup protocol이 database에서 forwarding number를 찾습니다. 번호가 있으면 call을 reroute합니다.</li>
  <li>SS7은 registry ASE, database, call setup entity 사이의 communication과 coordination에 필요한 모든 service를 줍니다.</li>
</ul>
${note('슬라이드 12의 표는 원본 그림으로 읽었습니다. 슬라이드 14(MTP Header)는 그림만 있습니다. 16 bit 너비의 header에 flag, backward indicator bit와 forward indicator bit, DPC와 OPC로 보이는 칸, data, 그리고 trailer의 checksum과 flag가 그려져 있는데, 글자가 작아 칸의 이름을 다 읽지는 못했습니다.')}`);
o += why({ t: '전화망에 왜 computer network가 하나 더 있나', q: '전화망은 circuit으로 voice를 나릅니다. 그런데 SS7의 표를 보면 routing, retransmission, flow control, RPC까지 있는 완전한 packet network입니다. voice를 나르는 network 안에 왜 data network가 따로 들어 있을까?',
 h: `<p>전화망이 <b>전화를 잇는 일 말고도 묻고 답할 것</b>이 많아졌기 때문입니다. 옛 전화망은 signaling을 voice와 같은 circuit으로 보냈습니다(번호를 누르는 소리가 그 선으로 갔습니다). 그 방식에서는 signaling이 "이 call을 이어라" 한 가지뿐이고, call이 이어지는 길을 따라서만 갈 수 있습니다. 그런데 슬라이드 13의 call forwarding을 보십시오. call이 오면 switch는 <b>call의 길 위에 있지 않은 database</b>에 "이 번호는 다른 데로 돌리게 돼 있나?"를 물어야 합니다. 800번(수신자 부담), 번호 이동, 선불 카드가 다 같은 꼴입니다. switch가 database에 묻고 답을 받는 것은 voice circuit으로 할 일이 아닙니다. 짧은 message를 아무 데로나 보내고 받는 일, 곧 packet network의 일입니다.</p>
<p>그래서 표의 맨 위가 <b>RPC</b>(TCAP)입니다. 그 아래로 RPC를 믿을 수 있게 나르는 데 필요한 것들이 차례로 놓였습니다. 전화망은 voice에는 circuit을, 자기 자신을 다스리는 데에는 packet을 씁니다. 그리고 이 packet network를 voice와 <b>다른 link로</b> 깔았습니다(14.9절의 common channel). 덕분에 voice의 길이 막혀도 signaling은 통하고, signaling을 고쳐 새 service(call forwarding)를 넣을 때 voice 쪽 장비는 그대로 둡니다.</p>`,
 fig: seq('call forwarding: switch가 database에 묻는다', [['거는 사람', 'b'], ['switch', 'k'], ['database', 'o'], ['돌린 번호', 'g']], [[0, 1, 'call 요청 (B에게)', 'b'], [1, 2, 'B의 forwarding number? (SS7)', 'o', 1], [2, 1, 'C로 돌리게 돼 있음 (SS7)', 'o', 1], [1, 3, 'call을 C로 reroute', 'g'], [0, 3, 'voice circuit', 'b']], 'call이 오면 switch가 database에 묻고(점선, SS7) 답에 따라 다른 곳으로 잇습니다. 순서는 슬라이드 13의 글을 이 노트가 그린 것입니다.', { dur: 9 }),
 think: ['표의 TCAP 옆에 "RPC"라고 적혀 있습니다. switch가 database에 묻는 일이 왜 connection을 맺는 일보다 RPC에 가까울까요? 물음과 답은 몇 개의 message입니까?', 'SS7 network 자체가 고장 나면 전화망은 어떻게 됩니까? voice의 circuit이 멀쩡해도 새 call을 걸 수 있습니까? control을 한 곳에 모은 값은 무엇입니까?'],
 basis: `층의 표는 ${sd(12)}에, call forwarding의 순서는 ${sd(13)}에 있습니다. 옛 방식과의 견줌, call의 길 위에 있지 않은 database라는 설명, 800번 같은 예, voice와 signaling이 따로 바뀔 수 있다는 판단은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'network를 하나 더 깔아 control을 자유롭게 한다', lack: '<b>signaling이 할 수 있는 일의 가짓수</b>. voice의 circuit에 실으면 call의 길을 따라 "이어라"만 전할 수 있습니다', spare: '돈과 link(signaling만을 위한 packet network를 따로 깔 여유)', tech: 'signaling을 voice와 다른 link, 다른 protocol stack(SS7)으로 나릅니다. switch가 어느 database에든 묻고 답을 받습니다.', ne: 12, paid: '<b>두 번째 network</b>를 깔고 돌리는 값, 그리고 그 network가 멈추면 모든 call setup이 멈춘다는 것',
 g: [['lack', '새 service를 넣기 어려움', 85, 15], ['spare', 'signaling에 쓰는 장비', 10, 60], ['paid', 'control network 고장의 피해', 15, 70]], note: 'voice의 circuit에 실은 signaling → common channel signaling. 길이는 예시입니다.',
 h: '6.12절의 data와 control의 분리를 가장 멀리 밀고 간 예입니다. 원리로만 가르지 않고 link까지 갈랐습니다. 15.1절의 표에서 telephone의 control plane만 physical 층에 제 이름(MTP-1)을 가진 까닭입니다.',
 basis: `SS7의 층과 control plane의 MTP-1은 ${sd(3)}, ${sd(12)}에, SS7이 database와 call setup entity 사이를 잇는다는 것은 ${sd(13)}에 있습니다. 6.12절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('관제실의 전화', `<p>역무원이 열차를 다른 선로로 돌리려면 그 선로가 비었는지 알아야 합니다. 옛날에는 열차 편에 쪽지를 실어 보냈습니다. 쪽지는 열차가 가는 곳으로만 갑니다. 지금은 역마다 <b>관제 전화</b>가 있습니다. 역무원은 열차가 가지 않는 곳, 예컨대 본사의 <b>운행 기록실</b>에도 전화를 걸어 "이 화물은 다른 역으로 돌리라는 지시가 있었나?"를 묻습니다. 관제 전화는 선로와 따로 깔려 있어, 선로가 막힌 날에도 통합니다.</p>
${fig(140, [B(60, 40, 130, 44, 'k', ['역'], { s: 12 }), B(570, 40, 130, 44, 'k', ['다음 역'], { s: 12 }), B(315, 86, 130, 40, 'o', ['운행 기록실'], { s: 12 }), ln(190, 52, 570, 52, C.b, 5), T(330, 44, '선로', { s: 11, c: 'b', w: 1 }), `<path d="M 125 84 Q 200 116 315 106" fill="none" stroke="${C.o}" stroke-width="2" stroke-dasharray="6 4"/>`, dot('o', '125;315;125', '84;106;84', 3), T(470, 112, '관제 전화: 선로가 닿지 않는 곳에도 묻는다', { s: 11.5, c: 'o', w: 1 })], '주황 점이 역과 기록실 사이를 오갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> SS7, MTP, SCCP, TCAP은 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다. Kurose 1.3절이 circuit switching의 call setup을 한 줄로 적을 뿐입니다(14.9절의 🎬).</p><p>가까운 생각은 Kurose 4.1절과 5.1절에 있습니다. network layer를 data plane(forwarding)과 control plane(routing)으로 나누고, control plane을 router마다 두는 방식과 <b>멀리 있는 controller 하나</b>에 두는 방식(SDN)을 견줍니다. router가 controller에게 묻고 controller가 표를 내려 주는 뒤쪽의 그림은, switch가 database에 묻는 SS7의 그림과 닮았습니다. 전화망이 먼저 간 길을 Internet이 뒤에 다시 간 셈입니다(이 견줌은 <b>이 노트의 풀이</b>이고, 두 절의 슬라이드에 SS7이라는 말은 없습니다).</p>`);
o += lte([`LTE에서 단말과 core가 주고받는 signaling(NAS)은 RRC에 실려 전용 bearer(SRB)로 갑니다. user data의 bearer와 길이 다릅니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-1">📡 무선 3.1절 RRC 기능과 SRB</a>`, `LTE core의 node 사이 interface와 protocol(S1AP, GTP, Diameter). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절 Network 구조</a>`, `SS7이 CCIS라는 datagram network로 다닌다는 것. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-9">🧭 14.9절 Signaling</a>`, `전화망의 routing. <a class="xlink to-neteng" href="ch11-routing.html#s11-2">🧭 11.2절</a>`]);

/* ---------------- 15.5 ---------------- */
o += h2('s15-5', '15.5', 'IP — 아무것도 약속하지 않아 어디에나 놓인다');
o += book(15, '슬라이드 15–17', `<p><b>Internet stack (슬라이드 15).</b> 15.1절의 표에 있습니다. data plane은 HTTP / Sockets·Streams / TCP·UDP / IP / Many / Many이고, control plane은 RSVP·OSPF와 IP·ICMP입니다.</p>
<p><b>IP (슬라이드 16).</b></p>
<ul>
  <li><b>unreliable</b></li>
  <li><b>best effort</b></li>
  <li><b>end-to-end</b></li>
  <li><b>IP on everything</b>: 세계를 서로 잇기(interconnect the world)</li>
</ul>
<p><b>IP header (슬라이드 17, 그림).</b> 32 bit 너비로 그려진 header입니다.</p>
<table>
  <tr><th>줄</th><th>field</th></tr>
  <tr><td>1</td><td>4-bit version · 4-bit header length · 8-bit type of service (TOS) · 16-bit total length (bytes)</td></tr>
  <tr><td>2</td><td>16-bit identification · 3-bit flags · 13-bit fragment offset</td></tr>
  <tr><td>3</td><td>8-bit time to live (TTL) · 8-bit protocol · 16-bit header checksum</td></tr>
  <tr><td>4</td><td>32-bit source IP address</td></tr>
  <tr><td>5</td><td>32-bit destination IP address</td></tr>
  <tr><td></td><td>options (if any) · data</td></tr>
</table>
<p>앞의 다섯 줄이 <b>20 bytes</b>입니다.</p>
${note('슬라이드 17은 그림만 있고 원본 그림으로 읽었습니다. 표는 그 그림의 칸을 옮긴 것입니다.')}`);
o += why({ t: '왜 "믿을 수 없음"이 자랑인가', q: '슬라이드 16은 IP의 성질을 넷으로 적는데 앞의 둘이 unreliable과 best effort입니다. 못 하는 것을 맨 앞에 적었습니다. 그리고 넷째 줄은 "세계를 서로 잇기"입니다. 앞의 둘과 넷째는 어떤 사이일까?',
 h: `<p><b>앞의 둘이 넷째를 가능하게 한</b> 사이입니다. IP가 아래 network에게 바라는 것은 "packet을 다음 hop까지 날라 보라. 잃어도 되고, 늦어도 되고, 순서가 바뀌어도 된다"뿐입니다. 이만큼만 바라면 <b>어떤 link든</b> 그 일을 할 수 있습니다. 전화선, Ethernet, 위성, 무선, 그리고 뒤에 볼 ATM까지. IP가 "순서대로, 잃지 않고"를 바랐다면 그것을 못 하는 link는 IP 아래에 놓일 수 없었을 것이고, 할 수 있는 link들도 저마다 다른 방식으로 해서 이어 붙이기 어려웠을 것입니다. 바라는 것이 적을수록 놓일 수 있는 자리가 많습니다. 15.1절의 표에서 Internet의 datalink와 physical 칸에 protocol의 이름이 없고 "<b>Many</b>"라고만 적힌 것이 그 결과입니다.</p>
<p>모자란 것은 누가 채울까요? 셋째 줄 <b>end-to-end</b>가 답입니다. reliability가 필요하면 양 끝의 host가 TCP로 합니다. 가운데의 router는 packet마다 header를 보고 다음 hop으로 넘길 뿐, connection을 모릅니다. 그래서 header에는 connection의 번호가 없고 <b>destination의 주소 전체</b>가 packet마다 들어 있습니다(20 byte 가운데 8 byte가 두 주소). ATM의 cell이 짧은 VCI 하나만 들고 다니는 것과 견줘집니다(8장). IP는 packet마다 header를 더 크게 치르고, 그 값으로 router가 아무것도 기억하지 않아도 되게 했습니다.</p>`,
 fig: fig(260, [T(20, 22, '가운데가 가늘어서 위아래가 넓다', { w: 1 }), ...['HTTP', 'FTP', 'RPC', 'RSVP', 'OSPF'].map((t, i) => B(110 + i * 112, 44, 96, 30, 'b', [t], { s: 11.5 })), ...['TCP', 'UDP'].map((t, i) => B(250 + i * 150, 92, 110, 30, 'g', [t], { s: 11.5 })), `<g>${an('opacity', '0.6;1;0.6', 2.5)}${B(320, 138, 120, 34, 'r', ['IP'], { s: 14 })}</g>`, ...['전화선', 'Ethernet', '무선', '위성', 'ATM'].map((t, i) => B(110 + i * 112, 190, 96, 30, 'o', [t], { s: 11.5 })),
  ...[0, 1, 2, 3, 4].map(i => ln(158 + i * 112, 74, i < 3 ? 305 : 455, 92, C.z, 1)), ln(305, 122, 370, 138, C.z, 1), ln(455, 122, 390, 138, C.z, 1), ...[0, 1, 2, 3, 4].map(i => ln(380, 172, 158 + i * 112, 190, C.z, 1)),
  M(380, 240, '위의 protocol도 아래의 link도 여럿이지만 가운데는 IP 하나입니다. 위아래의 이름은 이 장의 슬라이드에 나오는 것들입니다', { s: 11, c: 'k' })], '가운데의 IP가 깜박입니다.', true),
 think: ['header의 8-bit protocol field는 무엇을 위한 것일까요? IP 위에 TCP, UDP, ICMP가 다 실린다면 받는 쪽은 payload를 누구에게 넘겨야 할지 어떻게 압니까?', 'header checksum은 header만 덮습니다. data의 error는 누가 찾습니까? 그리고 router가 TTL을 줄일 때마다 checksum은 어떻게 돼야 합니까?'],
 basis: `IP의 네 성질은 ${sd(16)}에, header의 field와 20 bytes는 ${sd(17)}의 그림에, "Many"는 ${sd(15)}에 있습니다. 바라는 것이 적어 어디에나 놓인다는 설명, end-to-end가 모자란 것을 채운다는 풀이, VCI와의 견줌은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '약속을 내주고 어디에나 놓인다', lack: '<b>세계의 link가 한 가지가 아니라는 것</b>. 서로 다른 link 위에서 똑같이 지킬 수 있는 약속이 거의 없습니다', spare: '끝 host의 계산과 memory(reliability, 순서, flow control을 host가 맡을 여유)', tech: 'network layer는 아무것도 약속하지 않습니다(unreliable, best effort). 필요한 것은 end-to-end로 host가 채웁니다.', ne: 8, paid: '<b>network의 보장</b>(delay, loss, 순서), packet마다 드는 큰 header(주소 전체), 그리고 끝 host의 복잡함',
 g: [['lack', '새 link를 받아들이는 수고', 85, 10], ['spare', '끝 host가 하는 일', 15, 80], ['paid', 'network가 주는 보장', 60, 5]], note: 'link마다 맞춘 network → IP on everything. 길이는 예시입니다.',
 h: '6.8절의 virtualization으로 읽을 수 있습니다. 위쪽에게 IP는 "주소만 알면 packet이 가는 하나의 network"로 보이고, 그 아래의 실제 link가 무엇인지는 가려집니다. 가리는 층이 얇을수록(약속이 적을수록) 아래에 놓일 수 있는 것이 많아집니다.',
 basis: `unreliable, best effort, end-to-end, IP on everything은 ${sd(16)}에 있습니다. 6.8절과 이은 것과 맞바꿈의 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += ana('궤간이 다른 철도를 잇는 컨테이너', `<p>나라마다 선로의 너비가 다르고, 신호가 다르고, 어떤 구간은 배로 건넙니다. 이것을 하나의 철도로 통일하려면 온 세계가 선로를 다시 깔아야 합니다. 그 대신 <b>컨테이너</b>를 정했습니다. 크기와 주소 딱지의 형식만 같으면 됩니다. 컨테이너는 "언제 닿는다"도 "잃지 않는다"도 약속하지 않습니다. 구간마다 그 나라의 열차나 배가 제 방식으로 다음 환적역까지 옮길 뿐입니다. 약속이 없으니 어느 나라의 어떤 탈것이든 실을 수 있습니다. 물건이 다 왔는지는 보낸 사람과 받는 사람이 서로 확인합니다.</p>
${fig(140, [...[['넓은 선로', 'b', 40], ['배', 'g', 280], ['좁은 선로', 'o', 520]].map(([t, c, x]) => B(x, 76, 200, 34, c, [t], { s: 12 })), `<rect x="60" y="40" width="64" height="30" rx="4" fill="${C.r}">${an('x', '60;300;540;636', 7, '0;0.4;0.8;1')}</rect>`, M(380, 132, '같은 컨테이너가 서로 다른 탈것으로 옮겨 갑니다', { s: 12, c: 'n', w: 1 })], '빨간 컨테이너가 세 구간을 차례로 지나갑니다.', true)}`);
o += video({ t: 'hourglass의 가는 허리', k: [[...K45, '<b>IP hourglass</b>를 그립니다. 위에는 HTTP, SMTP, QUIC, DASH, RTP와 TCP, UDP. 아래에는 Ethernet, WiFi, Bluetooth, PPP, <b>PDCP</b>와 구리선, 전파, 광섬유. 가운데는 IP 하나. Internet의 "thin waist"이고, 수십억의 장치가 모두 구현해야 하는 단 하나의 network layer protocol이라고 적습니다. 다음 장은 "중년의 hourglass"입니다. 허리에 군살(NAT, firewall, caching 같은 middlebox)이 붙었다는 것. 그리고 RFC 1958의 말을 옮깁니다. 목표는 connectivity, 도구는 Internet Protocol, intelligence는 network 안에 숨기지 않고 end to end에.'], [...K43, 'datagram format을 그리고 overhead를 셉니다. TCP 20 byte + IP 20 byte = 40 byte에 application의 overhead가 더해진다고.']],
 m: [[...L9, '7.1.7절', 20, 'IP라는 이름 대신 <b>best-effort contract</b>로 같은 것을 적습니다. network가 segment를 받으면 보통은 destination에 나르리라는 기대를 주지만 성공을 보장하지 않고, network를 쓰는 쪽이 잃음, 겹침, 들쭉날쭉한 delay, 순서 바뀜을 예사로 받아넘길 만큼 똑똑해야 한다는 것.']],
 h: `<p><b>Kurose의 hourglass가 슬라이드 15의 "Many"를 그림으로 만든 것입니다.</b> Keshav의 표에서 Internet의 아래 두 칸은 이름이 없고 Many이고, Kurose는 그 Many를 하나하나 적었습니다. 거기에 <b>PDCP</b>가 있습니다. LTE의 무선 구간도 IP 아래에 놓이는 link 가운데 하나라는 뜻입니다(📚 블록).</p>
<p>세 자료가 같은 성질을 다른 이름으로 부릅니다. Keshav는 "unreliable, best effort, end-to-end", Kurose는 "thin waist"와 RFC 1958의 세 믿음, MIT 교재는 "best-effort contract". MIT 교재의 말이 맞바꿈의 한쪽을 가장 또렷하게 적습니다. network가 약속하지 않는 만큼 <b>쓰는 쪽이 똑똑해야 한다</b>는 것.</p>
<p>Kurose의 "군살"은 Keshav의 슬라이드(1997년)에 없는 뒤의 이야기입니다. 가운데를 가늘게 두자는 원칙이 20년 뒤에 어떻게 됐는지를 보입니다. router가 아무것도 기억하지 않는다는 이 절의 🤔는 NAT 앞에서 더는 온전히 맞지 않습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.5의 "The IP hourglass", "The IP hourglass, at middle age", "Architectural Principles of the Internet" 장과 4.3의 "IP Datagram format" 장을, MIT는 교재 7.1.7절(${skp(20)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 무선 구간은 IP 아래에 놓인 link입니다. PDCP가 IP packet을 받아 무선으로 넘깁니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-1">📡 무선 4.1절 PDCP 기능과 구조</a>`, `IP와 TCP의 header 40 byte는 느린 무선 link에서 큰 짐입니다. PDCP가 header를 줄여 보냅니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-2">📡 무선 4.2절 Header Compression — ROHC</a>`, `IP address의 구조. <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-4">🧭 10.4절</a>`, `datagram의 forwarding과 VCI. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`]);
export const PA = o;
