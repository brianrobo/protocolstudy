import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K21 = ['2.1', 'Principles of Network Applications', ['abeupgK5z48']], K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']], K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']];
const L13 = [13, 'Congestion Control', 'HxOA8HrVzPg'], L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];

/* ---------------- 14.6 ---------------- */
o += h2('s14-6', '14.6', 'Subclass — ATM Forum과 IETF의 나눔');
o += book(23, '슬라이드 23–28', `<p><b>Roadmap (슬라이드 23).</b> 두 단체가 GS와 BE를 다시 나눕니다. ATM Forum은 <b>bandwidth에 대한 민감함</b>을, IETF는 <b>delay에 대한 민감함</b>을 기준으로 삼습니다.</p>
<table>
  <tr><th></th><th>ATM Forum</th><th>IETF</th></tr>
  <tr><td>GS</td><td>CBR, VBR</td><td>intolerant, tolerant</td></tr>
  <tr><td>BE</td><td>ABR, UBR</td><td>interactive burst, interactive bulk, asynchronous bulk</td></tr>
</table>
<p><b>ATM Forum의 GS (슬라이드 24).</b></p>
<table>
  <tr><th>subclass</th><th>traffic</th><th>예</th></tr>
  <tr><td><b>Constant Bit Rate (CBR)</b></td><td>일정하고 cell 단위로 매끄러움. mean rate와 peak rate가 같음</td><td>고르게 sample하고 압축하지 않은 전화. <b>bandwidth가 일정, quality가 변함</b></td></tr>
  <tr><td><b>Variable Bit Rate (VBR)</b></td><td>long term average에 가끔 burst. delay를 가장 작게 하려 함. CBR보다 loss와 더 큰 delay를 견딤</td><td>압축한 video나 audio. <b>quality가 일정, bandwidth가 변함</b></td></tr>
</table>
<p><b>ATM Forum의 BE (슬라이드 25).</b></p>
<table>
  <tr><th>subclass</th><th>내용</th></tr>
  <tr><td><b>Available Bit Rate (ABR)</b></td><td>user는 남는 만큼을 얻습니다. network의 신호(RM cell)를 <b>따르면 loss가 0</b>입니다. delay와 bandwidth의 보장은 없습니다.</td></tr>
  <tr><td><b>Unspecified Bit Rate (UBR)</b></td><td>ABR 같지만 <b>feedback이 없습니다</b>. loss의 보장이 없습니다. 아마 더 쌉니다.</td></tr>
</table>
<p><b>IETF의 GS (슬라이드 26).</b></p>
<table>
  <tr><th>subclass</th><th>내용</th></tr>
  <tr><td><b>tolerant GS</b></td><td>nominal mean delay가 있지만 "가끔의" 변동을 견딥니다. 이것이 정확히 무슨 뜻인지는 <b>정해져 있지 않습니다</b>. controlled-load service를 씁니다(책은 옛 용어 predictive를 씀). "높은 load"에서도 admission control이 source에게 service가 "나빠지지 않는다"고 보장합니다. <b>정말 이만큼 흐릿합니다!</b></td></tr>
  <tr><td><b>intolerant GS</b></td><td><b>worst case delay bound</b>가 필요합니다. ATM Forum model의 CBR + VBR에 해당합니다.</td></tr>
</table>
<p><b>IETF의 BE (슬라이드 27).</b></p>
<table>
  <tr><th>subclass</th><th>내용</th><th>예</th></tr>
  <tr><td><b>interactive burst</b></td><td>묶인(bounded) asynchronous service. bound는 qualitative하지만 꽤 빡빡함</td><td>paging, messaging, email</td></tr>
  <tr><td><b>interactive bulk</b></td><td>bulk이지만 사람이 결과를 기다림</td><td>FTP</td></tr>
  <tr><td><b>asynchronous bulk</b></td><td>junk traffic</td><td>netnews</td></tr>
</table>
<p><b>생각해 볼 점 (슬라이드 28).</b> 지금 실제로 있는 것은 <b>CBR과 asynchronous bulk뿐</b>입니다! 이것들은 application의 요구입니다. 조직의 요구(link sharing)도 있습니다. user는 다른 것에도 QoS가 필요합니다. billing, privacy, reliability와 availability.</p>`);
o += why({ t: '등급을 몇 개로 나눠야 하나', q: 'utility function은 user마다 다릅니다. 가장 잘 맞추려면 user마다 등급을 하나씩 줘야 합니다. 그런데 두 단체는 왜 네다섯 개의 subclass로 묶었고, 그것마저 슬라이드 28은 "실제로 있는 것은 둘뿐"이라고 할까?',
 h: `<p>등급 하나하나가 <b>network가 지켜야 할 약속</b>이기 때문입니다. 등급이 하나 늘면 switch는 그 등급을 가려내고, 따로 줄 세우고, 따로 받을지 정하고, 따로 값을 매겨야 합니다. 길 위의 모든 switch와 모든 사업자가 그 뜻에 합의해야 합니다. user마다 다른 등급이라면 그것은 등급이 아니라 call마다의 협상이고, 13.3절에서 본 대로 network는 그런 것을 계산에 쓸 수 없습니다. 그래서 요구가 <b>비슷한 것끼리 묶습니다</b>. 묶음 안에서는 조금씩 안 맞지만, 약속의 가짓수가 줄어듭니다.</p>
<p>무엇을 기준으로 묶느냐에 두 단체의 뿌리가 보입니다. ATM Forum은 전화망에서 왔고 <b>bandwidth</b>를 봅니다(일정한가, 변하는가, 남는 것을 쓰는가). IETF는 data망에서 왔고 <b>delay</b>를 봅니다(bound가 꼭 필요한가, 가끔 어겨도 되는가, 사람이 기다리는가). 그리고 등급을 정하는 것과 그것이 <b>깔리는 것</b>은 다른 일입니다. 슬라이드 26의 "정말 이만큼 흐릿하다!"와 28의 "CBR과 asynchronous bulk뿐"은 같은 말을 합니다. 가운데 등급들은 뜻을 정하기도, 지키기도 어렵습니다. 양 끝(완전히 약속하거나, 아무것도 약속하지 않거나)이 가장 만들기 쉽습니다.</p>`,
 fig: fig(260, [T(20, 22, '두 단체의 subclass를 한 줄에 놓으면', { w: 1 }), ln(60, 130, 720, 130, C.k, 2), T(60, 150, '많이 약속함', { s: 11, c: 'k' }), T(660, 150, '약속 없음', { s: 11, c: 'k' }), T(20, 74, 'ATM Forum', { s: 12, c: 'b', w: 1 }), ...[['CBR', 110, 'b'], ['VBR', 250, 'b'], ['ABR', 470, 'b'], ['UBR', 630, 'b']].map(([t, x, c], i) => `<g>${an('opacity', '0.35;1;1;0.35', 8, `0;${0.05 + i * 0.2};${0.2 + i * 0.2};1`)}${B(x, 54, 90, 32, c, [t], { s: 12 })}</g>`),
  T(20, 198, 'IETF', { s: 12, c: 'o', w: 1 }), ...[['intolerant', 110, 150], ['tolerant', 290, 110], ['interactive burst', 430, 110], ['bulk 둘', 570, 110]].map(([t, x, w], i) => `<g>${an('opacity', '0.35;1;1;0.35', 8, `0;${0.05 + i * 0.2};${0.2 + i * 0.2};1`)}${B(x, 178, w, 32, 'o', [t], { s: 11.5 })}</g>`),
  ln(400, 44, 400, 220, C.r, 1.5, ' stroke-dasharray="5 4"'), M(250, 118, 'guaranteed service', { s: 11.5, c: 'r', w: 1 }), M(560, 118, 'best effort', { s: 11.5, c: 'g', w: 1 }), M(380, 244, '위아래 칸의 자리는 대략입니다. 슬라이드가 짝지은 것은 intolerant = CBR + VBR 하나뿐입니다', { s: 11, c: 'k' })], '왼쪽(많이 약속)에서 오른쪽(약속 없음)으로 차례로 밝아집니다.', true),
 think: ['CBR은 "bandwidth가 일정, quality가 변함", VBR은 "quality가 일정, bandwidth가 변함"입니다. 장면이 빠르게 바뀌는 영상을 CBR로 보내면 무엇이 변합니까?', 'ABR과 UBR의 차이는 feedback입니다. 13.11절의 RM cell을 떠올리면, ABR이 "신호를 따르면 loss가 0"이라고 약속할 수 있는 까닭은 무엇일까요?'],
 basis: `두 기준과 나눔은 ${sd(23)}에, CBR과 VBR은 ${sd(24)}에, ABR과 UBR은 ${sd(25)}에, tolerant와 intolerant는 ${sd(26)}에, IETF의 BE 셋은 ${sd(27)}에, "The only thing out there..."는 ${sd(28)}에 있습니다. 등급이 약속이라는 설명, 두 단체의 뿌리, 양 끝이 만들기 쉽다는 판단은 <b>이 노트의 풀이</b>입니다.` });
o += ana('좌석 등급표', `<p>항공사마다 등급표가 다릅니다. 어떤 항공사는 <b>자리의 넓이</b>로 나눕니다(일등석, 비즈니스, 이코노미). 다른 항공사는 <b>표의 조건</b>으로 나눕니다(날짜를 못 바꾸는 표, 바꿀 수 있는 표, 빈자리가 나면 타는 표). 손님 한 명 한 명에게 딱 맞는 표를 만들 수는 없습니다. 승무원도, 예약 시스템도, 제휴 항공사도 그것을 다룰 수 없으니까요. 그래서 몇 가지로 묶습니다. 그리고 등급표에 일곱 가지가 적혀 있어도, 실제로 손님이 많이 사는 것은 "가장 확실한 표"와 "가장 싼 표" 둘입니다.</p>
${fig(150, [...[['일등석', 'b', 40, 1], ['비즈니스', 'b', 220, 0.5], ['이코노미', 'b', 400, 0.5], ['대기표', 'b', 580, 1]].map(([t, c, x, op], i) => `<g opacity="${op}">${op === 1 ? an('opacity', '0.6;1;0.6', 2.5) : ''}${B(x, 44, 140, 50, i === 0 ? 'r' : i === 3 ? 'g' : 'k', [t], { s: 12.5 })}</g>`), M(380, 124, '등급표에는 여럿이 있어도 양 끝이 가장 많이 팔립니다', { s: 12, c: 'n', w: 1 }), M(380, 144, '(슬라이드 28: 실제로 있는 것은 CBR과 asynchronous bulk뿐)', { s: 11, c: 'k' })], '양 끝의 두 등급만 밝게 깜박입니다.', true)}`);
o += video({ t: '같은 등급, 20년 뒤의 표', k: [[...K41, 'network service model의 표에 Keshav의 등급 가운데 <b>둘</b>이 그대로 나옵니다. ATM <b>Constant Bit Rate</b>(bandwidth: constant rate, loss·order·timing 모두 보장)와 ATM <b>Available Bit Rate</b>(bandwidth: guaranteed min, loss 보장 없음, order 보장, timing 보장 없음). IETF 쪽은 이름이 바뀌어 <b>Intserv Guaranteed</b>(RFC 1633)와 <b>Diffserv</b>(RFC 2475)로 나옵니다.']],
 h: `<p><b>남은 것과 사라진 것.</b> Kurose의 표(2020년)에는 CBR과 ABR이 남아 있고 VBR과 UBR은 없습니다. IETF의 tolerant, intolerant, interactive burst 같은 이름도 없습니다. 대신 Intserv Guaranteed가 Keshav의 intolerant GS 자리에 있습니다(둘 다 bandwidth와 timing을 보장). Diffserv는 Keshav의 슬라이드(1997년)에 나오지 않는 이름입니다.</p>
<p>슬라이드 28의 "실제로 있는 것은 CBR과 asynchronous bulk뿐"이라는 관찰은 Kurose의 표에서 한 줄 더 줄어듭니다. 표의 맨 위, Internet의 <b>best effort</b>. Kurose는 그 줄을 붉게 강조하고 "아무것도 보장하지 않는다"를 풀어 적습니다. 등급을 촘촘히 나누려던 두 단체의 노력과, 맨 윗줄 하나로 버틴 Internet을 나란히 보는 것이 이 절의 🎬입니다.</p>
<p>ABR에 대해 Kurose의 표는 "guaranteed min"이라고 적고, Keshav의 슬라이드 25는 "bandwidth의 보장이 없다"고 적습니다. 최소 rate를 약속받을 수 있는 선택 사항을 어느 쪽으로 적었느냐의 차이로 보입니다(이 문장은 이 노트의 짐작입니다).</p>`,
 basis: `Kurose 강의 슬라이드 4.1의 "Network-layer service model" 두 장을 읽고 적었습니다. MIT 6.033 교재 7장에는 ATM Forum이나 IETF의 service class가 나오지 않습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE는 등급을 번호로 표준화했습니다(QCI). 제조사가 달라도 같은 QCI면 같은 대우를 받도록 하려는 것입니다. 등급마다 Type(GBR이냐 아니냐), priority, PDB, PELR이 정해져 있습니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절</a>`, `ABR의 feedback(RM cell). <a class="xlink to-neteng" href="ch13-flow-control.html#s13-11">🧭 13.11절 ATM Forum EERC</a>`, `"조직의 요구(link sharing)"를 위한 scheduling. <a class="xlink to-neteng" href="ch09-scheduling.html#s9-5">🧭 9.5절 Aggregation</a>`]);

/* ---------------- 14.7 ---------------- */
o += h2('s14-7', '14.7', 'Time Scale — 언제 하는 일인가');
o += book(30, '슬라이드 30–32', `<p><b>Time scale (슬라이드 30).</b> 어떤 일은 <b>call마다 한 번</b> 합니다. network에 traffic의 특성을 알리고 자원을 청하기, ATM network에서 source에서 destination까지의 길 찾기. 다른 일은 call 동안 <b>몇 round trip time마다</b> 합니다. feedback flow control. 또 다른 일은 data transfer 동안 <b>아주 빠르게</b> 합니다. scheduling, policing과 regulation. traffic management mechanism은 여러 traffic class를 여러 time scale에서 다뤄야 합니다.</p>
<p><b>Time scale별 mechanism (슬라이드 31–32).</b></p>
<table>
  <tr><th>time scale</th><th>mechanism</th></tr>
  <tr><td><b>한 round-trip-time보다 짧음</b> (cell-level)</td><td>scheduling과 buffer management, regulation과 policing, policy routing(datagram network)</td></tr>
  <tr><td><b>한 round-trip-time 또는 그 이상</b> (burst-level)</td><td>feedback flow control, retransmission, renegotiation</td></tr>
  <tr><td><b>session</b> (call-level)</td><td>signaling, admission control, service pricing, routing(connection-oriented network)</td></tr>
  <tr><td><b>day</b></td><td>peak load pricing</td></tr>
  <tr><td><b>weeks or months</b></td><td>capacity planning</td></tr>
</table>`);
o += why({ t: '왜 한 가지 장치로 안 되나', q: 'congestion을 다루는 장치가 다섯 time scale에 걸쳐 열 가지가 넘습니다. 가장 빠른 scheduling이 모든 것을 그때그때 풀면 될 텐데, 왜 느린 장치들이 따로 있어야 할까?',
 h: `<p>빠른 장치는 <b>가진 것을 나눌 뿐, 가진 것을 늘리지 못하기</b> 때문입니다. scheduler는 지금 queue에 있는 packet 가운데 무엇을 먼저 보낼지 정합니다. 보낼 수 있는 양은 link가 정해 놓았습니다. 들어오는 양이 그보다 많으면 scheduler가 아무리 잘해도 누군가는 기다리거나 버려집니다. 그것을 고치려면 <b>들어오는 양</b>을 줄여야 하고(flow control, RTT의 time scale), 그래도 안 되면 <b>받는 call의 수</b>를 줄여야 하고(admission control, session의 time scale), 그래도 안 되면 <b>사람들이 쓰는 시간대</b>를 옮겨야 하고(pricing, day), 그래도 안 되면 <b>link를 더 깔아야</b> 합니다(capacity planning, month).</p>
<p>거꾸로, 느린 장치는 빠른 변화를 보지 못합니다. capacity planning은 다음 1 ms에 packet 두 개가 겹치는 것을 막지 못합니다. 그래서 층이 생깁니다. 느린 층이 <b>평균</b>을 맞추고, 빠른 층이 그 평균 둘레의 <b>흔들림</b>을 받아 냅니다. 한 층이 일을 잘할수록 아래층의 일이 쉬워집니다. capacity가 넉넉하면 admission이 거절할 일이 없고, admission이 잘 걸러 주면 scheduler가 버릴 일이 없습니다. 14.3절의 big and dumb은 "맨 위층(capacity)을 넉넉히 해서 아래층들을 없애자"는 말이고, small and smart는 "아래층들이 잘해서 위층을 아끼자"는 말입니다.</p>`,
 fig: fig(280, [T(20, 22, '느린 층이 평균을, 빠른 층이 흔들림을', { w: 1 }), ...[['weeks – months', 'capacity planning', 'p', 44, 600, 14], ['day', 'peak load pricing', 'o', 88, 500, 9], ['session', 'signaling, admission, routing', 'b', 132, 400, 6], ['RTT', 'feedback flow control, renegotiation', 'g', 176, 300, 3.5], ['&lt; RTT', 'scheduling, policing', 'r', 220, 200, 1.5]].flatMap(([a, b2, c, y, w, d]) => [T(20, y + 20, a, { s: 12, c, w: 1 }), `<rect x="150" y="${y}" width="${w}" height="30" rx="5" fill="${C[c]}" opacity="0.22"/>`, `<rect x="150" y="${y}" width="24" height="30" rx="5" fill="${C[c]}">${an('x', `150;${126 + w};150`, d)}</rect>`, T(186, y + 20, b2, { s: 11.5, c: 'n' })]),
  M(380, 270, '위로 갈수록 느리게, 넓게 움직입니다. 아래로 갈수록 빠르게, 좁게 움직입니다. 속도는 이 노트의 예입니다', { s: 11, c: 'k' })], '다섯 층의 표시가 저마다 다른 빠르기로 오갑니다.', true),
 think: ['renegotiation은 왜 burst-level(RTT 이상)에 놓였을까요? session-level의 signaling과 무엇이 다릅니까? (다음 절)', 'routing이 표에 두 번 나옵니다. datagram network에서는 RTT보다 짧은 층에, connection-oriented network에서는 session 층에. 왜 층이 다를까요?'],
 basis: `세 가지 빠르기와 예는 ${sd(30)}에, 다섯 time scale과 mechanism은 ${sd(31)}, ${sd(32)}에 있습니다. "빠른 장치는 나눌 뿐 늘리지 못한다", 평균과 흔들림, 층 사이의 관계는 <b>이 노트의 풀이</b>입니다.` });
o += ana('탑승구에서 노선 계획까지', `<p>비행기가 꽉 차는 문제를 항공사는 여러 시계로 다룹니다. <b>탑승구</b>에서는 지금 줄 선 손님 가운데 누구를 먼저 태울지 정합니다(초). <b>출발 전</b>에는 자리가 모자라면 다음 편으로 옮길 사람을 찾습니다(분). <b>예약 때</b>는 표를 팔지 말지 정합니다(예약마다). <b>계절마다</b> 성수기 요금을 올려 손님을 비수기로 옮깁니다(달). <b>해마다</b> 노선에 더 큰 비행기를 넣을지 정합니다. 탑승구 직원이 아무리 일을 잘해도 300석 비행기에 400명을 태울 수는 없습니다. 그것은 다른 시계의 일입니다.</p>
${fig(150, [...[['탑승구', '초', 'r', 40], ['출발 전', '분', 'g', 184], ['예약', '예약마다', 'b', 328], ['요금', '계절', 'o', 472], ['노선', '해', 'p', 616]].map(([a, b2, c, x], i) => `<g>${an('opacity', '0.3;1;0.3', 1 + i * 1.5)}${B(x, 44, 104, 54, c, [a, b2], { s: 12 })}</g>`), M(380, 126, '빠른 시계는 줄을 세우고, 느린 시계는 자리를 늘립니다', { s: 12, c: 'n', w: 1 })], '왼쪽일수록 빠르게, 오른쪽일수록 느리게 깜박입니다.', true)}`);
o += video({ t: '값은 어느 시계로 움직이나', m: [[...L13, '7.6.5절', 97, 'time scale을 pricing에 대어 봅니다. network 자원도 상품이니 값으로 congestion을 다스릴 수 있을 것 같지만, congestion의 <b>짧은 time scale</b>에서 값이 움직이게 하기는 어렵고, 짧은 기간에는 비용을 예측할 수 있어야 한다는 요구와도 부딪힙니다. 그러나 <b>긴 기간의 전략</b>으로는 값이 수요와 공급을 맞추는 꽤 쓸 만한 장치라고 적습니다.']],
 h: `<p><b>이 표는 Keshav의 것입니다.</b> 다섯 time scale에 mechanism을 늘어놓은 표는 이 노트가 읽은 Kurose 강의 슬라이드와 MIT 교재 7장에 나오지 않습니다. 두 자료는 표의 아래 두 줄(RTT보다 짧은 층과 RTT 층)을 깊게 다루고 위쪽은 거의 다루지 않습니다.</p>
<p>MIT 교재의 pricing 문단이 표의 생각을 한 장치에 대어 보인 예입니다. 같은 장치(값)가 <b>빠른 층에서는 통하지 않고 느린 층에서는 통한다</b>는 것. Keshav가 pricing을 session 층("service pricing")과 day 층("peak load pricing")에만 두고 그 아래에는 두지 않은 것과 맞습니다.</p>
<p>표의 줄마다 이 책의 어디에 있는지 적어 둡니다. scheduling은 9장, regulation과 policing은 13.3–13.5절, feedback flow control은 13.6–13.11절, retransmission은 12장, routing은 11장이고, 나머지(renegotiation, signaling, admission control, pricing, capacity planning)가 이 장의 뒤쪽입니다.</p>`,
 basis: `MIT 교재 7.6.5절의 pricing 문단(${skp(97)}–98)을 읽고 적었습니다. Kurose 강의 슬라이드 1–6장에서는 time scale별 분류를 찾지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서도 층이 보입니다. 가장 빠른 층: eNB가 1 ms마다 누구에게 줄지 정합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-4">📡 무선 6.4절 스케줄링</a>`, `session 층: bearer를 만들 때 RRC 메시지로 설정을 내려 줍니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-6">📡 무선 3.6절 RRC Connection Reconfiguration</a>`, `망이 붐빌 때 접속 시도 자체를 줄이는 장치. <a class="xlink to-idle" href="../idle/u07-reservation-access.html#s5">🌙 Idle 7.5절 Access barring check</a>`]);

/* ---------------- 14.8 ---------------- */
o += h2('s14-8', '14.8', 'Renegotiation과 RCBR — 약속을 고쳐 가며 쓰기');
o += book(35, '슬라이드 35–37', `<p><b>Renegotiation (슬라이드 35).</b> guaranteed-service traffic을 위한 한 가지 길입니다. <b>static descriptor</b>는 실제 traffic source 여럿에 맞지 않습니다(interactive video). <b>multiple-time-scale traffic</b>: 크기 B의 burst가 시간 T 동안 이어집니다. loss가 0이려면 descriptor는 (P, 0)이거나 (A, B)입니다(P = peak rate, A = average). T가 크면 P보다 조금만 낮게 serve해도 <b>buffer가 아주 많이</b> 필요합니다. 한 번 정하고 마는(one-shot) descriptor로는 모자랍니다.</p>
<p><b>Renegotiation, 이어서 (슬라이드 36).</b> renegotiation은 <b>service rate를 traffic에 맞춥니다</b>. service rate를 <b>10초에 한 번쯤</b> renegotiate하면 bandwidth 요구를 거의 average rate까지 줄이는 데 충분합니다. optimal smoothing과 함께 쓰면 잘 통합니다. fast buffer reservation도 비슷합니다(data의 burst마다 앞에 reservation을 둠). renegotiation은 공짜가 아닙니다. signaling overhead. call admission은? 아마 measurement-based admission control.</p>
<p><b>RCBR (슬라이드 37).</b> 극단적인 관점입니다. <b>모든 traffic을 CBR로</b> 보냅니다. 필요하면 CBR rate를 renegotiate합니다. <b>복잡한 scheduling이 필요 없습니다!</b> buffer는 network의 가장자리에 둡니다(훨씬 쌉니다). 값을 매기기 쉽습니다. open question: 언제 renegotiate하나? 얼마를 청하나? admission control은? renegotiation이 실패하면 무엇을 하나?</p>`);
o += why({ t: 'descriptor 하나로는 왜 안 되나', q: '13.5절의 LBAP는 숫자 둘(r, s)로 traffic을 묶었습니다. 슬라이드 35는 그런 one-shot descriptor가 "모자라다"고 합니다. 어떤 traffic이 숫자 둘에 담기지 않을까?',
 h: `<p><b>오래 이어지는 burst</b>가 있는 traffic입니다. 영화 한 편을 생각해 봅시다. 조용한 대화 장면이 5분, 폭발 장면이 2분, 다시 조용한 장면. 폭발 장면 동안의 rate는 평균의 몇 배이고 그것이 <b>몇 분</b> 갑니다. 이 traffic을 (r, s)에 담는 길은 둘뿐입니다. r을 peak로 잡으면(P, 0) 조용한 5분 동안 그 자리가 놉니다. r을 평균으로 잡으면(A, B) burst B가 2분어치의 초과분이어야 하고, 그만큼의 buffer와 delay가 필요합니다. 13.5절의 knee가 없는 곡선입니다. 어느 쪽으로 가도 비쌉니다.</p>
<p>문제는 숫자가 모자라서가 아니라 <b>숫자가 고정이어서</b>입니다. 조용한 장면의 traffic과 폭발 장면의 traffic은 서로 다른 source나 마찬가지인데, 하나의 descriptor로 call 전체를 묶으려 했습니다. renegotiation은 약속을 고칩니다. 조용할 때는 낮은 rate를 약속받고, 장면이 바뀌면 "이제 더 주세요"라고 다시 청합니다. 슬라이드의 숫자로 10초에 한 번이면 거의 평균만큼만 reserve해도 됩니다. RCBR은 이것을 끝까지 밉니다. 어차피 rate를 고쳐 가며 쓸 것이라면 그 사이사이는 <b>일정한 rate</b>(CBR)로 보내면 되고, 일정한 rate끼리는 scheduling이 쉽습니다. 복잡함이 network 한가운데(scheduler)에서 가장자리(buffer)와 signaling으로 옮겨 갑니다.</p>`,
 fig: fig(260, [T(20, 22, '오래 가는 burst와 세 가지 약속', { w: 1 }), ln(70, 200, 720, 200, C.k, 1.5), ln(70, 200, 70, 46, C.k, 1.5), T(76, 54, 'rate', { s: 11, c: 'k' }), T(690, 216, '시간', { s: 11, c: 'k' }),
  `<polyline points="70,170 100,166 130,172 160,168 190,170 220,166 250,170 280,90 310,84 340,92 370,86 400,90 430,86 460,170 490,166 520,172 550,168 580,170 610,166 640,170 670,168 710,170" fill="none" stroke="${C.b}" stroke-width="2.5"/>`, T(290, 124, 'burst (크기 B, 시간 T)', { s: 11, c: 'b', w: 1 }),
  ln(70, 80, 720, 80, C.r, 2, ' stroke-dasharray="7 5"'), T(560, 72, 'peak P로 reserve: 놀림', { s: 11, c: 'r', w: 1 }), ln(70, 146, 720, 146, C.o, 2, ' stroke-dasharray="7 5"'), T(560, 140, '평균 A로: buffer B', { s: 11, c: 'o', w: 1 }),
  `<polyline points="70,160 265,160 265,78 445,78 445,160 720,160" fill="none" stroke="${C.g}" stroke-width="3.5" stroke-dasharray="1100" stroke-dashoffset="1100">${an('stroke-dashoffset', '1100;0;0', 8, '0;0.7;1')}</polyline>`, T(84, 120, 'renegotiation: 계단 (RCBR)', { s: 11.5, c: 'g', w: 1 }),
  M(395, 240, '고정된 선 하나로는 놀리거나 쌓입니다. 계단은 traffic을 따라갑니다. 곡선은 이 노트의 예입니다', { s: 11, c: 'k' })], '초록 계단이 파란 traffic을 따라 올라갔다 내려옵니다.', true),
 think: ['renegotiation이 실패하면(network가 "더 못 줍니다"라고 하면) source는 무엇을 할 수 있을까요? guaranteed service라는 약속은 그때 어떻게 됩니까?', 'RCBR이 "buffer를 가장자리에 두면 훨씬 싸다"고 하는 까닭은 무엇일까요? network 한가운데의 switch와 가장자리의 장비는 무엇이 다릅니까?'],
 basis: `static descriptor의 한계와 (P, 0), (A, B)는 ${sd(35)}에, 10초에 한 번과 overhead는 ${sd(36)}에, RCBR의 좋은 점과 open question은 ${sd(37)}에 있습니다. 영화의 예, "숫자가 고정이어서"라는 설명, 복잡함이 옮겨 간다는 판단은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'signaling을 내주고 놀리는 bandwidth를 줄인다', lack: '<b>bandwidth</b>. peak로 reserve하면 조용한 동안 놀고, 평균으로 reserve하면 큰 buffer가 듭니다', spare: 'signaling의 여유(10초에 한 번쯤은 견딜 만함)', tech: 'call 도중에 service rate를 다시 협상합니다. traffic이 바뀌면 약속도 바꿉니다.', ne: 5, paid: '<b>signaling overhead</b>, renegotiation마다 다시 하는 admission 판단, 실패할 수 있다는 불확실함',
 g: [['lack', 'reserve해 두고 놀리는 bandwidth', 80, 20], ['spare', '한 call에 쓰는 signaling', 8, 55], ['paid', '약속이 깨질 위험', 0, 25]], note: 'one-shot descriptor → renegotiation. 길이는 예시입니다.',
 h: '한 번에 크게 약속하던 것을 여러 번에 작게 나눴습니다. 나눌수록 딱 맞지만 협상하는 횟수가 늡니다. 6.5절이 다룬 "얼마나 묶어서 할 것인가"의 맞바꿈과 같은 꼴입니다.',
 basis: `10초에 한 번으로 거의 평균까지 줄어든다는 것과 signaling overhead는 ${sd(36)}에 있습니다. 6.5절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('전세기를 구간마다 다시 계약하기', `<p>회사가 직원 출장용으로 좌석을 <b>통째로 계약</b>합니다. 한 해 내내 "날마다 50석"으로 계약하면 박람회가 있는 주에는 모자라고 나머지 주에는 남습니다. "날마다 200석"으로 계약하면 박람회 주에는 맞지만 한 해의 대부분을 빈자리 값으로 냅니다. 그래서 <b>다달이 다시 계약</b>합니다. 보통 달에는 50석, 박람회 달에는 200석. 계약서를 다달이 쓰는 수고가 들고, 박람회 달에 항공사가 "200석은 안 됩니다"라고 할 수도 있습니다.</p>
${fig(150, [...Array.from({ length: 12 }, (_, i) => `<rect x="${70 + i * 52}" y="${[6, 7].includes(i) ? 40 : 84}" width="40" height="${[6, 7].includes(i) ? 66 : 22}" rx="3" fill="${[6, 7].includes(i) ? C.o : C.b}">${an('opacity', '0.2;0.2;1;1', 8, `0;${0.04 + i * 0.06};${0.08 + i * 0.06};1`)}</rect>`), ln(60, 108, 700, 108, C.k, 1.5), M(380, 128, '다달이 다시 계약: 필요한 달에만 크게', { s: 12, c: 'n', w: 1 }), M(380, 146, '계약서를 열두 번 씁니다', { s: 11.5, c: 'k' })], '열두 달의 막대가 차례로 서고, 두 달만 높습니다.', true)}`);
o += video({ t: 'network가 아니라 app이 rate를 고친다', k: [['2.6', 'Video Streaming and Content Distribution Networks', ['ak5bbb-xHLI'], 'renegotiation과 <b>방향이 반대인</b> 답이 나옵니다. DASH(Dynamic, Adaptive Streaming over HTTP). server는 video를 chunk로 나누고 chunk마다 <b>여러 rate로 encode</b>해 둡니다. client는 server에서 자기까지의 bandwidth를 주기적으로 어림하고, 지금의 bandwidth가 버틸 수 있는 <b>가장 높은 coding rate</b>의 chunk를 하나씩 청합니다. 슬라이드의 말로 "intelligence"가 client에 있습니다.']],
 h: `<p><b>두 자료가 같은 문제를 반대쪽에서 풉니다.</b> 문제는 같습니다. video의 rate는 장면마다 바뀌고 network가 줄 수 있는 rate도 바뀝니다. Keshav의 renegotiation은 traffic이 바뀌면 <b>network에게 약속을 고쳐 달라고</b> 합니다. Kurose의 DASH는 network에게 아무것도 청하지 않고 <b>app이 자기 rate를 고칩니다</b>. 14.3절의 두 진영으로 말하면 앞의 것이 small and smart, 뒤의 것이 big and dumb 쪽의 답입니다.</p>
<p>닮은 점도 있습니다. 둘 다 한 번에 길게 정하지 않고 <b>짧은 조각마다 다시 정합니다</b>(renegotiation은 10초쯤마다, DASH는 chunk마다). 그리고 RCBR의 "buffer를 network의 가장자리에 둔다"는 생각은 DASH의 client가 가진 playout buffer와 통합니다. 다른 점은 실패했을 때입니다. renegotiation이 거절되면 무엇을 할지가 open question이지만(슬라이드 37), DASH에는 거절이 없습니다. 화질이 내려갈 뿐입니다(이 문단의 견줌은 이 노트의 풀이입니다).</p>
<p>renegotiation과 RCBR 자체는 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다.</p>`,
 basis: `Kurose 강의 슬라이드 2.6의 "Streaming multimedia: DASH" 두 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서 약속을 고치는 길. 이미 있는 연결의 설정을 RRC 메시지 하나로 바꿉니다(bearer를 더하고, 고치고, 지움). <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-6">📡 무선 3.6절 RRC Connection Reconfiguration</a>`, `한 번 정하고 마는 descriptor(LBAP)와 그 한계("여러 time scale의 traffic"). <a class="xlink to-neteng" href="ch13-flow-control.html#s13-5">🧭 13.5절</a>`, `얼마나 묶어서 할 것인가. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절 Pipelining과 Batching</a>`]);

/* ---------------- 14.9 ---------------- */
o += h2('s14-9', '14.9', 'Signaling — network에게 바라는 것을 말하기');
o += book(40, '슬라이드 40–43, 50', `<p><b>Signaling (슬라이드 40).</b> source가 network에게 자기 <b>utility function을 알리는</b> 방법입니다. 두 부분이 있습니다. message를 어떻게 나르나(<b>transport</b>), 그것을 어떻게 풀이하나(<b>semantics</b>). 이 둘을 <b>떼어 놓는 것</b>이 쓸모 있습니다.</p>
<p><b>Signaling semantics (슬라이드 41).</b> 고전적인 방식은 <b>sender initiated</b>입니다. SETUP, SETUP_ACK, SETUP_RESPONSE. admission control. 자원을 <b>임시로 reserve</b>하고 <b>확정</b>하기. simplex setup과 duplex setup. multicast에는 통하지 않습니다.</p>
<p><b>Resource translation (슬라이드 42).</b> application은 <b>end-to-end</b> quality를 청합니다. 이것을 <b>hop마다의 요구</b>로 어떻게 옮길까요? 예: end-to-end delay bound가 100 ms라면 hop마다의 bound는 얼마여야 하나? <b>two-pass</b>: 가는 길(forward)에는 최대로 잡고(거절될 수 있음!), 오는 길(reverse)에 풉니다(relax). open problem입니다!</p>
<p><b>Signaling의 transport (슬라이드 43).</b></p>
<table>
  <tr><th>network</th><th>signaling</th></tr>
  <tr><td>telephone network</td><td><b>Signaling System 7 (SS7)</b>. Common Channel Interoffice Signaling (CCIS) network로 나릅니다. CCIS는 <b>datagram network</b>입니다. SS7 protocol stack은 ISO를 느슨하게 본떴습니다(그러나 ISO보다 먼저 나옴).</td></tr>
  <tr><td>ATM network</td><td><b>Q.2931</b> 표준. User Network Interface (UNI)의 일부. 복잡합니다. SSCOP(reliable transport protocol)와 AAL5 위에 얹힙니다.</td></tr>
</table>
<p><b>Signaling은 왜 어려운가 (슬라이드 50).</b> 복잡한 service. <b>feature interaction</b>(call screening + call forwarding). 성능과 reliability 사이의 tradeoff. extensibility와 maintainability.</p>`);
o += why({ t: '가는 길에 넉넉히 잡고 오는 길에 푸는 까닭', q: 'application은 "끝에서 끝까지 100 ms"를 바랍니다. hop이 다섯이면 20 ms씩 나누면 될 것 같습니다. 슬라이드 42는 왜 이것을 "open problem"이라 하고, two-pass라는 번거로운 방법을 적을까?',
 h: `<p>hop마다 <b>사정이 다른데, 그 사정을 미리 아는 곳이 없기</b> 때문입니다. 어떤 switch는 한가해서 5 ms도 약속할 수 있고, 어떤 switch는 붐벼서 40 ms가 한계입니다. 똑같이 20 ms씩 나누면 붐비는 switch가 "못 합니다"라고 거절합니다. 한가한 switch가 15 ms를 남겼는데도요. 전체로는 될 수 있었던 call이 나누는 법 때문에 거절됩니다. 알맞게 나누려면 모든 hop의 사정을 알아야 하는데, setup message는 hop을 <b>하나씩 차례로</b> 지나갑니다. 첫 hop을 지날 때는 다섯째 hop의 사정을 모릅니다.</p>
<p>two-pass는 이 순서의 문제를 두 번 지나가서 풉니다. 가는 길에는 hop마다 <b>줄 수 있는 가장 좋은 것</b>을 임시로 잡아 둡니다(슬라이드 41의 "tentative resource reservation"). 끝에 닿으면 전체가 얼마나 좋은지 압니다. 5 + 10 + 5 + 40 + 10 = 70 ms라면 100 ms까지 30 ms가 남습니다. 오는 길에 그 여유를 hop마다 <b>돌려줍니다</b>(relax). 꼭 필요한 만큼만 남기고 푸는 것입니다. 가는 길에 최대로 잡는 것이 슬라이드의 "(denial!)"을 낳습니다. 잠깐이지만 필요보다 많이 잡으니, 그 사이에 온 다른 call이 거절될 수 있습니다. 그리고 여유를 누구에게 얼마씩 돌려줄지에 정답이 없습니다. 그래서 open problem입니다.</p>`,
 fig: fig(260, [T(20, 22, 'two-pass: 가며 넉넉히 잡고, 오며 푼다 (목표 100 ms)', { w: 1 }), ...[['A', 5, 15], ['B', 10, 20], ['C', 5, 15], ['D', 40, 40], ['E', 10, 10]].flatMap(([n, f, r], i) => { const x = 80 + i * 130; return [B(x, 60, 90, 40, f === 40 ? 'r' : 'k', ['switch ' + n], { s: 11.5 }), `<g>${an('opacity', '0;0;1;1', 10, `0;${0.05 + i * 0.08};${0.1 + i * 0.08};1`)}${M(x + 45, 124, '가는 길: ' + f + ' ms', { s: 11.5, c: 'b', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1', 10, `0;${0.9 - i * 0.08};${0.95 - i * 0.08};1`)}${M(x + 45, 172, '오는 길: ' + r + ' ms', { s: 11.5, c: 'g', w: 1 })}</g>`, i < 4 ? A(x + 90, 80, x + 128, 80, 'k') : ''] }),
  T(20, 128, '①', { s: 13, c: 'b', w: 1 }), T(20, 176, '②', { s: 13, c: 'g', w: 1 }), `<g>${an('opacity', '0;0;1;1', 10, '0;0.48;0.52;1')}${M(380, 148, '끝에서 보니 합 70 ms. 30 ms가 남음', { s: 11.5, c: 'r', w: 1 })}</g>`,
  M(380, 208, '① hop마다 줄 수 있는 가장 좋은 값을 임시로 잡음  ② 남는 여유를 돌려줌 (합 100 ms)', { s: 12, c: 'n', w: 1 }), M(380, 232, 'two-pass와 forward, reverse는 슬라이드 42의 것이고 숫자와 나누는 법은 이 노트의 예입니다', { s: 11, c: 'k' })], '가는 길의 값이 왼쪽부터, 오는 길의 값이 오른쪽부터 켜집니다.', true),
 think: ['슬라이드 40은 transport와 semantics를 떼어 놓으라고 합니다. SS7이 voice와 다른 network(CCIS)로 다니는 것은 6.12절의 무엇에 해당할까요? signaling message를 잃으면 안 되는 까닭과 ATM이 SSCOP를 둔 까닭을 이어 보세요.', '"feature interaction"의 예(call screening + call forwarding): A가 B의 전화를 막아 두었는데, B가 C에게 건 전화가 A로 forward된다면 무슨 일이 생겨야 할까요?'],
 basis: `signaling의 두 부분은 ${sd(40)}에, sender initiated 방식은 ${sd(41)}에, resource translation과 two-pass는 ${sd(42)}에, SS7과 Q.2931은 ${sd(43)}에, 어려운 까닭 넷은 ${sd(50)}에 있습니다. hop마다 사정이 다르다는 설명과 숫자, "(denial!)"의 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += ana('환승 여정을 예약하기', `<p>서울에서 리마까지 "<b>30시간 안에</b>" 가고 싶습니다. 직항이 없어 네 구간을 갈아탑니다. 여행사는 구간마다 항공사에 차례로 묻습니다. 첫 구간 예약 직원은 넷째 구간에 자리가 있는지 모릅니다. 그래서 여행사는 이렇게 합니다. <b>가면서</b> 구간마다 가장 빠른 편을 임시로 잡아 둡니다. 넷째 구간까지 잡고 보니 합이 24시간입니다. 여섯 시간이 남습니다. <b>돌아오면서</b> 값이 비싼 빠른 편 몇 개를 조금 느리고 싼 편으로 바꿉니다. 임시로 잡아 둔 동안 그 자리는 다른 손님이 살 수 없었습니다.</p>
${fig(150, [...['서울', 'LA', '멕시코시티', '보고타', '리마'].map((t, i) => B(40 + i * 146, 50, 96, 38, i === 0 || i === 4 ? 'b' : 'k', [t], { s: 11.5 })), ...[0, 1, 2, 3].map(i => `<g>${A(138 + i * 146, 62, 184 + i * 146, 62, 'b')}<g>${an('opacity', '0;0;1;1', 8, `0;${0.5 + (3 - i) * 0.1};${0.55 + (3 - i) * 0.1};1`)}${A(184 + i * 146, 78, 138 + i * 146, 78, 'g', 1)}</g></g>`), M(380, 116, '가면서 임시로 잡고(파랑), 오면서 확정하며 푼다(초록)', { s: 12, c: 'n', w: 1 }), M(380, 138, '첫 구간 직원은 넷째 구간의 사정을 모릅니다', { s: 11.5, c: 'k' })], '초록 화살표가 오른쪽부터 차례로 켜집니다.', true)}`);
o += video({ t: 'call setup이라는 값', k: [[...K13, 'signaling을 <b>치러야 하는 값</b>으로만 적습니다. circuit switching은 call마다 end-end 자원을 떼어 두어 보장된 성능을 주고, packet switching은 "더 단순하고 <b>call setup이 없다</b>". 그리고 묻습니다. packet switching으로 circuit 같은 행동을 어떻게 줄까? 답은 "<b>복잡하다</b>". packet switching을 되도록 "circuit-like"하게 만들려는 여러 기법을 공부하게 될 것이라고.']],
 m: [[...L9, '7.1.1절', 5, 'telephone network의 setup을 예로 듭니다. Boston과 Los Angeles 사이의 multiplexed link는 용량이 정해져 있고, 지진이 나서 모두가 한꺼번에 전화를 걸면 어느 순간 다음 사람은 "<b>network is busy</b>"를 듣습니다(빠른 busy signal). setup 때 자리를 확인하고 없으면 거절하는 것입니다.']],
 h: `<p><b>두 강의는 signaling의 안쪽으로 들어가지 않습니다.</b> SETUP message의 순서, resource translation, SS7, Q.2931은 Kurose 강의 슬라이드 1–6장과 MIT 교재 7장에 없습니다. Internet을 가르치는 강의에서 signaling은 "packet switching에는 없는 것"으로 나옵니다.</p>
<p>Kurose의 "It\'s complicated"가 Keshav 슬라이드 50("signaling은 왜 어려운가")의 한 줄 요약입니다. MIT 교재의 busy signal은 signaling이 <b>무엇을 위해 있는지</b>를 보입니다. 보내기 전에 물어야 거절할 수 있습니다. 14.5절에서 본 대로 문턱이 있는 app에게는 "조금씩 나빠지는 것"보다 "처음에 거절당하는 것"이 낫고, 거절하려면 물을 길이 있어야 합니다.</p>`,
 basis: `Kurose는 강의 슬라이드 1.3의 "Circuit switching", "Packet switching versus circuit switching" 두 장을, MIT는 교재 7.1.1절(${skp(5)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서 bearer를 만드는 signaling. eNB는 core(MME)가 준 bearer 목록과 QoS를 보고 radio 쪽 설정을 정해 단말에 내려 줍니다. end-to-end의 요구를 한 구간(무선)의 설정으로 옮기는 일입니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-6">📡 무선 3.6절 RRC Connection Reconfiguration</a>`, `signaling을 나르는 길을 따로 두기. LTE의 SRB는 signaling 전용 bearer입니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-1">📡 무선 3.1절 RRC 기능과 SRB</a>`, `control의 길과 data의 길을 가르는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절</a>`, `hop마다의 delay bound를 직접 주는 scheduling(EDD). <a class="xlink to-neteng" href="ch09-scheduling.html#s9-10">🧭 9.10절</a>`]);

/* ---------------- 14.10 ---------------- */
o += h2('s14-10', '14.10', 'RSVP — 받는 쪽이 예약한다');
o += book(44, '슬라이드 44–49', `<p><b>Internet의 signaling transport: RSVP (슬라이드 44).</b> 주된 동기는 <b>multipoint multicast를 resource reservation과 함께</b> 효율적으로 지원하는 것입니다. 생각이 나아간 차례: unicast → naïve multicast → intelligent multicast → naïve multipoint multicast → RSVP.</p>
<p><b>Multicast reservation의 방식들 (슬라이드 45–46).</b></p>
<table>
  <tr><th>방식</th><th>어떻게</th><th>문제</th></tr>
  <tr><td><b>naïve multicast</b> (source initiated)</td><td>source가 receiver를 하나씩 차례로 접촉</td><td>signaling message를 낭비</td></tr>
  <tr><td><b>intelligent multicast</b> (답을 merge)</td><td>spanning tree의 link마다 message 둘</td><td>source가 모든 receiver와 그들이 받아들일 수 있는 rate를 알아야 함. <b>scale하지 않음</b></td></tr>
  <tr><td><b>naïve multipoint multicast</b></td><td>source마다, link마다 message 둘</td><td>multicast group 사이에 자원을 나눠 쓸 수 없음</td></tr>
</table>
<p><b>RSVP (슬라이드 47).</b></p>
<ul>
  <li><b>receiver initiated</b>입니다.</li>
  <li>reservation state를 connection마다가 아니라 <b>group마다</b> 둡니다.</li>
  <li><b>PATH</b>와 <b>RESV</b> message. PATH는 source(들) 쪽으로 가는 next hop을 세워 둡니다. RESV가 reservation을 합니다.</li>
  <li>RESV는 <b>필요한 만큼만</b> 거슬러 올라갑니다.</li>
  <li>receiver는 성공했는지를 어떻게 알까요?</li>
</ul>
<p><b>Filter (슬라이드 48).</b> receiver가 reservation을 가를 수 있게 합니다. <b>fixed filter</b>: 정확히 한 source에서 받음. <b>dynamic filter</b>: 어느 source가 reservation을 쓸지 그때그때 고름.</p>
<p><b>Soft state (슬라이드 49).</b> switch controller(router)의 state를 <b>주기적으로 refresh</b>합니다. link가 고장 나면 저절로 다른 route를 찾습니다. <b>일시적입니다!</b> 하지만 아마 ATM보다는 낫습니다.</p>
${note('슬라이드 45는 그림만 있고 원본 그림으로 봤습니다. 다섯 그림이 (a) Unicast (b) Naïve multicast (c) Intelligent multicast (d) Naïve multipoint multicast (e) Path와 Resv 화살표가 그려진 그림의 차례로 있고, 범례는 source, destination, source and destination, router입니다. 화살표의 수가 방식마다 늘어나는 것을 보이는 그림입니다.')}`);
o += why({ t: '왜 받는 쪽이 예약을 거나', q: '14.9절의 고전적인 signaling은 보내는 쪽이 setup을 겁니다. 자기가 얼마를 보낼지 가장 잘 아는 것이 source이니 자연스럽습니다. RSVP는 왜 거꾸로 receiver가 예약하게 했을까?',
 h: `<p>multicast에서는 <b>source가 receiver를 모르고, receiver마다 바라는 것이 다르기</b> 때문입니다. 강연을 천 명에게 중계한다고 합시다. source가 예약을 걸려면 천 명이 누구이고 각자의 link가 얼마를 받을 수 있는지 알아야 합니다(슬라이드 46의 "scale하지 않음"). 누가 들어오고 나갈 때마다 source가 다시 계산해야 합니다. 그런데 정작 source는 그것에 관심이 없습니다. 같은 것을 한 번 내보낼 뿐입니다.</p>
<p>receiver는 자기 사정을 압니다. 빠른 link에 있는 사람은 고화질을, 느린 link의 사람은 저화질을 바랍니다. 그래서 RSVP는 일을 뒤집습니다. source는 PATH message로 "<b>내 data는 이 길로 간다</b>"는 표지만 남깁니다. receiver는 그 표지를 거슬러 올라가며 RESV로 "나는 이만큼 필요하다"고 예약합니다. 그리고 올라가다가 <b>이미 누가 충분히 예약해 둔 곳</b>을 만나면 거기에서 멈춥니다(슬라이드 47의 "필요한 만큼만 거슬러 올라간다"). 같은 group의 다른 receiver가 깔아 둔 예약에 얹히는 것입니다. 천 명이 천 개의 예약을 source까지 끌고 가지 않습니다. tree의 가지에서 합쳐집니다. state가 "connection마다"가 아니라 "group마다"인 까닭입니다.</p>`,
 fig: fig(280, [T(20, 22, 'PATH는 내려가며 길을 표시하고, RESV는 올라가다 합쳐진다', { w: 1 }), B(330, 40, 100, 36, 'b', ['source'], { s: 12 }), B(330, 110, 100, 36, 'k', ['router 1'], { s: 11.5 }), B(170, 180, 100, 36, 'k', ['router 2'], { s: 11.5 }), B(490, 180, 100, 36, 'k', ['router 3'], { s: 11.5 }), B(80, 240, 90, 30, 'g', ['R1'], { s: 12 }), B(270, 240, 90, 30, 'g', ['R2'], { s: 12 }), B(540, 240, 90, 30, 'g', ['R3'], { s: 12 }),
  ln(380, 76, 380, 110, C.z), ln(360, 146, 240, 180, C.z), ln(400, 146, 520, 180, C.z), ln(200, 216, 130, 240, C.z), ln(240, 216, 310, 240, C.z), ln(540, 216, 580, 240, C.z),
  `<circle r="6" fill="${C.b}"><animateMotion dur="10s" repeatCount="indefinite" keyTimes="0;0.25;1" keyPoints="0;1;1" calcMode="linear" path="M 380 76 L 380 128 L 220 198 L 150 232"/></circle>`, `<circle r="6" fill="${C.b}"><animateMotion dur="10s" repeatCount="indefinite" keyTimes="0;0.25;1" keyPoints="0;1;1" calcMode="linear" path="M 380 76 L 380 128 L 540 198 L 570 232"/></circle>`,
  `<circle r="7" fill="${C.r}" opacity="0">${an('opacity', '0;0;1;1;0', 10, '0;0.3;0.32;0.6;0.62')}<animateMotion dur="10s" repeatCount="indefinite" keyTimes="0;0.3;0.6;1" keyPoints="0;0;1;1" calcMode="linear" path="M 150 232 L 220 198 L 380 128 L 380 76"/></circle>`, `<circle r="7" fill="${C.o}" opacity="0">${an('opacity', '0;0;1;1;0', 10, '0;0.65;0.67;0.8;0.82')}<animateMotion dur="10s" repeatCount="indefinite" keyTimes="0;0.65;0.8;1" keyPoints="0;0;1;1" calcMode="linear" path="M 300 234 L 240 216 L 220 198"/></circle>`,
  T(440, 60, '파랑: PATH (길 표시)', { s: 11.5, c: 'b', w: 1 }), T(20, 130, '빨강: R1의 RESV', { s: 11.5, c: 'r', w: 1 }), T(20, 148, 'source까지 올라감', { s: 11, c: 'k' }), T(300, 206, '주황: R2의 RESV', { s: 11.5, c: 'o', w: 1 }), T(300, 222, 'router 2에서 멈춤', { s: 11, c: 'k' }), T(600, 130, 'router 2 위쪽은 R1이', { s: 11, c: 'k' }), T(600, 146, '이미 예약해 둠', { s: 11, c: 'k' })], '파란 점(PATH)이 내려간 뒤, 빨간 점은 끝까지 올라가고 주황 점은 router 2에서 멈춥니다. 그림은 슬라이드 47의 글을 이 노트가 그린 것입니다.', true),
 think: ['슬라이드 47의 물음 "receiver는 성공했는지를 어떻게 알까?"를 생각해 보세요. sender initiated 방식에서는 SETUP_RESPONSE가 답이었습니다. RESV가 가다가 거절당하면 누가 누구에게 알려야 합니까?', 'soft state가 "일시적"이라는 것(슬라이드 49)은 무슨 뜻일까요? link가 고장 나서 길이 바뀐 직후, 새 길의 router에는 예약이 있습니까?'],
 basis: `동기와 차례는 ${sd(44)}에, 세 방식과 그 문제는 ${sd(46)}에, RSVP의 다섯 줄은 ${sd(47)}에, filter는 ${sd(48)}에, soft state는 ${sd(49)}에 있습니다. 강연 중계의 예, receiver마다 바라는 것이 다르다는 설명, 가지에서 합쳐진다는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'refresh를 내주고 고장에서 저절로 되살아난다', lack: '<b>state를 지우고 고치는 확실한 길</b>. 길이 바뀌거나 host가 말없이 사라지면 옛 reservation이 남습니다', spare: 'bandwidth와 router의 계산(주기적인 PATH, RESV message)', tech: 'router의 reservation state에 수명을 두고, 끝 host가 주기적으로 refresh합니다. refresh가 끊기면 state가 저절로 사라지고, 길이 바뀌면 다음 refresh가 새 길에 state를 만듭니다.', ne: 10, paid: '끊임없는 <b>refresh message</b>, 그리고 길이 바뀐 직후의 <b>빈틈</b>(새 길에 아직 예약이 없음)',
 g: [['lack', '고장 뒤에 남는 낡은 state', 70, 5], ['spare', 'control message에 쓰는 bandwidth', 5, 40], ['paid', '길이 바뀐 직후의 빈틈', 0, 25]], note: 'hard state(지울 때 명시적으로 지움) → soft state. 길이는 예시입니다.',
 h: '6.10절의 soft state 그대로입니다. 슬라이드 49의 "일시적입니다! 하지만 아마 ATM보다는 낫습니다"는 이 맞바꿈의 양쪽을 한 줄에 적은 것입니다. 보장은 잠깐 깨질 수 있지만, 고장 뒤에 사람이 손댈 일이 없습니다.',
 basis: `주기적인 refresh와 저절로 다른 route를 찾는다는 것, "Transient!"는 ${sd(49)}에 있습니다. hard state와의 견줌과 6.10절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('단체 관광의 좌석', `<p>가수의 해외 공연에 팬 3천 명이 갑니다. 기획사가 3천 명의 사는 곳을 알아내 한 명씩 표를 잡아 줄 수는 없습니다. 그래서 기획사는 <b>"공연은 이 도시, 이 날짜"</b>라는 안내만 냅니다. 팬들이 <b>각자 자기 동네에서</b> 예약을 겁니다. 부산 팬이 서울행 버스를 예약하려는데, 부산 팬클럽이 이미 <b>전세 버스</b>를 잡아 두었습니다. 그 버스에 타면 됩니다. 서울에서 공연지까지의 비행기도 누군가 이미 단체로 잡아 두었습니다. 예약은 각자의 집에서 시작해, 이미 잡힌 단체석을 만나는 곳까지만 올라갑니다. 그리고 단체석은 <b>매주 다시 확인</b>하지 않으면 풀립니다.</p>
${fig(160, [B(320, 12, 120, 32, 'b', ['공연지'], { s: 12 }), B(320, 58, 120, 30, 'o', ['단체 항공편'], { s: 11.5 }), B(200, 104, 120, 30, 'o', ['부산 전세 버스'], { s: 11.5 }), B(440, 104, 120, 30, 'k', ['대구 (아직 없음)'], { s: 11 }), ln(380, 44, 380, 58, C.z), ln(350, 88, 270, 104, C.z), ln(410, 88, 490, 104, C.z), `<circle r="6" fill="${C.g}"><animateMotion dur="5s" repeatCount="indefinite" path="M 150 142 L 196 124"/></circle>`, `<circle r="6" fill="${C.r}"><animateMotion dur="5s" repeatCount="indefinite" path="M 610 142 L 566 120 L 500 96 L 444 76"/></circle>`, T(20, 112, '부산 팬:', { s: 11, c: 'g', w: 1 }), T(20, 128, '버스에서 멈춤', { s: 11, c: 'g', w: 1 }), T(600, 112, '대구 팬:', { s: 11, c: 'r', w: 1 }), T(600, 128, '항공편까지 올라감', { s: 11, c: 'r', w: 1 })], '초록 점은 가까이에서 멈추고, 빨간 점은 더 위까지 올라갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> RSVP는 이 노트가 읽은 Kurose 강의 슬라이드 1–6장에 나오지 않습니다("RSVP", "soft state"로 찾아 0건). MIT 6.033 교재 7장에도 없습니다. Kurose 4.1절의 service model 표에 Intserv Guaranteed(RFC 1633)가 한 칸 있을 뿐, 그 예약을 어떻게 거는지는 다루지 않습니다.</p><p>이 노트 안에서 이어 볼 곳은 둘입니다. 11.11절의 multicast tree(receiver가 join을 위로 보내 tree에 붙는 방식)가 RESV가 "필요한 만큼만 올라가는" 것과 같은 꼴이고, 6.10절이 soft state의 원리입니다. 🎬 대신 그 두 절을 다시 읽는 것을 권합니다.</p>`);
o += lte([`soft state의 원리. 만드는 길은 많은데 지우는 길이 문제라는 데에서 출발합니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절 Soft State</a>`, `receiver가 위로 join을 보내 multicast tree에 붙는 방식. <a class="xlink to-neteng" href="ch11-routing.html#s11-11">🧭 11.11절 Multicast ②</a>`, `LTE의 bearer는 반대쪽(hard state)입니다. 망이 시작해서 만들고, 명시적인 메시지로 고치고 지웁니다. <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-6">📡 무선 3.6절 RRC Connection Reconfiguration</a>`]);
export const PB = o;
