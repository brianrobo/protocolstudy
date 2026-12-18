import { C, T, M, B, A, an, dot, fig, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const rc = (x, y, w, h, col, op = 0.25, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C[col]}" fill-opacity="${op}" stroke="${C[col]}"${extra}/>`;
const K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];

/* ---------------- 4.1 ---------------- */
o += h2('s4-1', '4.1', '왜 ATM인가 — 두 network 사이의 빈자리');
o += book(2, '슬라이드 2–3', `<p><b>Why ATM networks? (슬라이드 2).</b> 정보의 종류가 다르면 network에 바라는 <b>quality of service</b>가 다릅니다(예: stock quote 대 USENET).</p>
<ul>
  <li><b>telephone network</b>는 quality of service를 <b>하나만</b> 줍니다. 게다가 비쌉니다.</li>
  <li><b>Internet</b>은 quality of service를 <b>주지 않습니다</b>. 그러나 flexible하고 쌉니다.</li>
  <li><b>ATM network</b>는 <b>여러 가지 service quality를 알맞은 값에</b> 주려는 것입니다. telephone network와 Internet을 둘 다 <b>subsume</b>(품어 대신)할 수도 있습니다.</li>
</ul>
<p><b>Design goals (슬라이드 3).</b> end-to-end quality of service를 줄 것, high bandwidth, scalability, manageability, cost-effective.</p>`);
o += why({ t: '둘을 이으면 되지 않나', q: '전화망은 약속을 지키고 Internet은 쌉니다. 전화는 전화망으로, data는 Internet으로 보내면 됩니다. 왜 셋째 network를 새로 만들려 했을까?',
 h: `<p><b>세상의 traffic이 둘로 갈리지 않기 때문입니다.</b> 슬라이드의 예가 그것입니다. stock quote는 몇 byte뿐이지만 늦으면 값이 없습니다. USENET의 글은 크지만 한 시간 늦어도 됩니다. 영상 회의는 크고 늦으면 안 됩니다. 2장의 전화망은 64 kbps의 고른 흐름 하나에 맞춰져 있어서 영상을 실으려면 circuit을 여러 개 묶어야 하고, 말이 없는 동안에도 값을 냅니다. 3장의 Internet은 무엇이든 실어 주지만 언제 닿을지 말하지 않습니다. 둘 사이에 "<b>바라는 만큼만 약속받고 그만큼만 값을 내는</b>" 자리가 비어 있었습니다.</p>
<p>network를 둘 두는 값도 있습니다. 선을 두 번 깔고, 장비를 두 벌 사고, 사람을 두 무리 둡니다. 하나로 모으면 1.2절에서 본 대로 무엇이든 bit로 담기니 같은 선에 함께 실을 수 있습니다. 4.9절의 integrated service입니다.</p>
<p>design goal 다섯은 서로 당깁니다. end-to-end QoS는 switch마다 무언가를 기억해야 얻어지고(4.5절), 그것은 scalability와 manageability를 누릅니다. high bandwidth는 switch가 단순해야 얻어지고(4.6절), cost-effective는 자원을 나눠 써야 얻어집니다(4.8절). 이 장의 다섯 개념은 이 당김을 푸는 다섯 가지 고름입니다(여기까지는 <b>이 노트의 풀이</b>입니다).</p>`,
 fig: fig(220, [T(20, 22, '약속과 값의 자리', { w: 1 }), B(40, 60, 190, 70, 'p', ['telephone network', 'QoS 하나 · 비쌈'], { s: 12 }), B(530, 60, 190, 70, 'b', ['Internet', 'QoS 없음 · 쌈'], { s: 12 }), `<g>${an('opacity', '0.25;1;1;0.25', 5, '0;0.3;0.8;1')}${B(285, 60, 190, 70, 'g', ['ATM', '여러 QoS · 알맞은 값'], { s: 12 })}</g>`, A(232, 95, 282, 95, 'k'), A(528, 95, 478, 95, 'k'), M(380, 160, '가운데의 빈자리를 채우고, 양쪽을 품으려 했습니다 (subsume)', { s: 12, c: 'n', w: 1 }), M(380, 204, '세 network의 평은 슬라이드 2의 것입니다', { s: 11, c: 'k' })], '가운데 상자가 켜졌다 꺼집니다.', true),
 think: ['"stock quote 대 USENET"에서 둘이 바라는 것을 delay, loss, bandwidth로 나눠 적어 보세요. 전화의 voice는 어디에 놓입니까?', 'design goal 다섯 가운데 둘을 골라, 하나를 올리면 다른 하나가 내려가는 까닭을 말해 보세요.'],
 basis: `세 network의 평은 ${sd(2)}에, design goal 다섯은 ${sd(3)}에 있습니다. 빈자리라는 읽기, 두 network를 두는 값, goal끼리의 당김은 <b>이 노트의 풀이</b>입니다.` });
o += ana('동네 의원과 응급실 사이, 종합병원', `<p>동네에 두 곳이 있습니다. <b>주치의 왕진</b>은 의사 한 명이 한 집을 맡아 언제든 옵니다. 좋지만 비쌉니다. <b>무료 진료소</b>는 누구나 가지만 줄이 얼마나 걸릴지 모릅니다. 감기 환자와 급한 환자가 같은 줄에 섭니다. 그래서 <b>종합병원</b>을 짓기로 합니다. 접수할 때 무엇이 필요한지 묻고, 그에 맞는 줄과 의사를 잡아 줍니다. 한 건물에서 급한 사람과 덜 급한 사람을 다르게 대합니다.</p>
${fig(120, [B(110, 30, 150, 44, 'p', ['왕진', '확실 · 비쌈'], { s: 11.5 }), B(500, 30, 150, 44, 'b', ['무료 진료소', '쌈 · 모름'], { s: 11.5 }), `<g>${an('opacity', '0.3;1;1;0.3', 5, '0;0.3;0.8;1')}${B(305, 30, 150, 44, 'g', ['종합병원', '필요에 맞게'], { s: 11.5 })}</g>`, M(380, 104, '접수에서 묻고 맞는 대우를 정합니다', { s: 12, c: 'n', w: 1 })], '가운데 병원이 켜집니다.', true)}`);
o += video({ t: '같은 표가 Kurose에도 있습니다', k: [[...K41, '"Network-layer service model"이라는 표에서 네 가지를 견줍니다. Internet의 <b>best effort</b>는 bandwidth, loss, order, timing 어느 것도 보장하지 않습니다. <b>ATM Constant Bit Rate</b>는 일정한 rate를 주고 넷을 모두 보장합니다. <b>ATM Available Bit Rate</b>는 최소 rate를 보장하고 순서를 지킵니다. 그 옆에 Internet의 Intserv와 Diffserv가 놓입니다. 다음 장의 제목은 "<b>Reflections on best-effort service</b>"입니다.'], [...K13, 'circuit switching과 packet switching을 견준 끝에 묻습니다. "packet switching이 slam dunk winner인가?" 그리고 "packet switching으로 circuit 같은 behavior를 주려면?"에 "<b>It\'s complicated</b>"라고 답합니다.']],
 h: `<p><b>Keshav의 슬라이드 2가 Kurose에서는 표 한 장입니다.</b> "전화망은 하나, Internet은 없음, ATM은 여럿"이라는 세 줄이 Kurose의 표에서는 열로 놓입니다. ATM이 한 network 안에 CBR과 ABR이라는 서로 다른 약속을 둔 것이 "range of service qualities"의 실제 꼴입니다.</p>
<p>다른 점은 <b>끝을 아는가</b>입니다. Keshav(1997)는 ATM이 둘을 품을 "수도 있다"고 적었습니다. Kurose(2020)는 표 바로 뒤에서 best-effort가 이긴 까닭을 적습니다. mechanism이 단순해서 널리 깔렸고, bandwidth를 넉넉히 깔면 실시간 application도 "대부분의 시간에 충분히 좋고", 사용자 가까이에 놓인 datacenter와 content distribution network가 돕고, elastic한 service의 congestion control이 돕습니다. 마지막 줄은 "best-effort service model의 성공에 반박하기 어렵다"입니다. Keshav의 빈자리는 새 network가 아니라 <b>넉넉한 bandwidth</b>로 메워진 셈입니다(이 한 줄은 이 노트의 풀이).</p>
<p>MIT 6.033 교재 7장은 ATM을 이름으로 다루지 않습니다. 같은 긴장은 7.1.1절의 isochronous와 asynchronous의 견줌으로 나옵니다(4.3절의 🎬).</p>`,
 basis: `Kurose 강의 슬라이드 4.1의 "Network-layer service model" 표와 "Reflections on best-effort service" 장, 1.3의 "Packet switching versus circuit switching" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`두 network를 따로 본 장. <a class="xlink to-neteng" href="ch02-telephone.html#s2-1">🧭 2.1절</a> · <a class="xlink to-neteng" href="ch03-internet.html#s3-8">🧭 3.8절 Endpoint control</a>`, `service를 guaranteed와 best effort로 나누는 것. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-5">🧭 14.5절 Traffic Class</a> · <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-6">🧭 14.6절 ATM Forum과 IETF의 나눔</a>`, `LTE도 한 망에서 traffic마다 다른 대우를 합니다. 그 얼개는 여기에서 봅니다(ATM과 견준 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5">📡 무선 1.5절 LTE 구조 개요</a>`]);

/* ---------------- 4.2 ---------------- */
o += h2('s4-2', '4.2', '다섯 개념, 그리고 어디까지 왔나');
o += book(4, '슬라이드 4–5', `<p><b>How far along are we? (슬라이드 4).</b></p>
<ul>
  <li>basic architecture는 정해졌습니다.</li>
  <li>그러나 늦어지는 바람에 <b>desktop을 IP에 내줬습니다</b>.</li>
  <li>traffic specification, multicast, fault tolerance에는 경험이 거의 없습니다.</li>
  <li><b>end-to-end ATM은 끝내 못 볼 수도 있습니다</b>. 그러나 그 생각은 next-generation Internet의 설계에 계속 큰 영향을 줍니다. <b>Internet technology + ATM philosophy</b>.</li>
  <li>표준 단체가 둘입니다. ATM Forum과 ITU-T(International Telecommunications Union-Telecommunications Standardization Sector).</li>
</ul>
<p><b>Concepts (슬라이드 5).</b> ① virtual circuits ② fixed-size packets (cells) ③ small packet size ④ statistical multiplexing ⑤ integrated services. <b>함께</b> 쓰면 여러 종류의 traffic을 end-to-end quality of service와 함께 나를 수 있습니다.</p>`);
o += why({ t: '못 볼지도 모르는 것을 왜 배우나', q: '슬라이드는 스스로 "end-to-end ATM은 끝내 못 볼 수도 있다"고 적습니다. 그런 기술에 왜 한 장을 썼을까?',
 h: `<p><b>기술과 생각을 갈라 보기 때문입니다.</b> 슬라이드의 한 줄 "Internet technology + ATM philosophy"가 답입니다. 53 byte의 cell이라는 <b>기술</b>은 사라질 수 있어도, 다섯 개념이라는 <b>생각</b>은 남습니다. 이 책의 뒤쪽이 그 증거입니다. VCI로 찾는 switch(8.5절), guaranteed service의 scheduling(9장), traffic descriptor와 admission control(13장, 14장)은 모두 "약속하는 packet network"라는 ATM의 물음에서 나온 것입니다(이 이음은 이 노트의 풀이).</p>
<p>다섯 개념은 따로 놀지 않습니다. 슬라이드는 "<b>together</b>"라고 적었습니다. 어느 하나를 빼면 무엇이 무너지는지 보면 까닭이 보입니다.</p>
<ul>
  <li>virtual circuit이 없으면 switch가 flow를 가려낼 수 없어 약속할 곳이 없습니다(3.9절에서 Internet이 겪은 것).</li>
  <li>fixed-size와 small이 없으면 큰 packet 하나가 voice의 작은 sample을 오래 막습니다.</li>
  <li>statistical multiplexing이 없으면 전화망처럼 비쌉니다.</li>
  <li>integrated service가 없으면 굳이 새 network를 만들 까닭이 없습니다.</li>
</ul>
<p>"desktop을 IP에 내줬다"는 줄은 6장의 교훈과 닿습니다. 더 좋은 설계가 늦으면, 덜 좋지만 먼저 깔린 것이 이깁니다. 깔린 것 위에 application이 쌓이고, 그러면 바꾸는 값이 커집니다(이 문단은 이 노트의 풀이).</p>`,
 fig: fig(230, [T(20, 22, '다섯이 함께여야 하는 까닭', { w: 1 }), ...[['① virtual circuit', 'b'], ['② fixed-size', 'g'], ['③ small', 'o'], ['④ stat. mux', 'p'], ['⑤ integrated', 'r']].map(([t, c], i) => `<g>${an('opacity', '0.25;0.25;1;1', 8, `0;${0.08 + i * 0.14};${0.14 + i * 0.14};1`)}${B(24 + i * 146, 50, 130, 40, c, [t], { s: 11.5 })}${ln(89 + i * 146, 90, 380, 138, C.k, 1.5)}</g>`), `<g>${an('opacity', '0.25;0.25;1;1', 8, '0;0.78;0.86;1')}${B(230, 140, 300, 40, 'n', ['여러 traffic + end-to-end QoS'], { s: 12.5 })}</g>`, M(380, 214, '다섯 개념과 "together"는 슬라이드 5의 것입니다', { s: 11, c: 'k' })], '다섯 상자가 차례로 켜진 뒤 아래 상자가 켜집니다.', true),
 think: ['다섯 가운데 Internet이 이미 가진 것은 무엇이고 전화망이 이미 가진 것은 무엇입니까?', '"늦어서 desktop을 내줬다"와 닮은 예를 다른 기술에서 하나 찾아보세요. 무엇이 먼저 깔렸습니까?'],
 basis: `진행 상황과 두 표준 단체는 ${sd(4)}에, 다섯 개념은 ${sd(5)}에 있습니다. 하나씩 빼 보는 풀이, 뒤쪽 장과의 이음, 먼저 깔린 것이 이긴다는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('설계도는 남는다', `<p>새 종합병원은 짓는 데 오래 걸렸습니다. 그 사이 동네 사람들은 무료 진료소에 익숙해졌고, 진료소는 점점 커졌습니다. 병원은 동네마다 들어서지 못했습니다. 그런데 진료소가 커지면서 병원의 방식을 하나씩 들여옵니다. <b>접수 번호표</b>, <b>급한 환자 먼저</b>, <b>예약</b>. 건물은 진료소인데 운영은 병원을 닮아 갑니다.</p>
${fig(110, [B(120, 26, 200, 44, 'g', ['종합병원의 방식', '번호표 · 예약 · 급한 순'], { s: 11.5 }), B(440, 26, 200, 44, 'b', ['커진 진료소'], { s: 12 }), `<g>${an('opacity', '0.2;1;0.2', 3, '0;0.5;1')}${A(324, 48, 436, 48, 'g')}</g>`, M(380, 96, '건물이 아니라 방식이 옮겨 갑니다', { s: 12, c: 'n', w: 1 })], '화살표가 깜박입니다.', true)}`);
o += novideo(`이 절의 내용(1997년의 ATM 진행 상황, 두 표준 단체)을 다루는 강의는 두 자료에서 찾지 못했습니다. Kurose 강의 슬라이드에서 ATM은 4.1의 service model 표(4.1절의 🎬)와 3.6의 한 줄에만 나옵니다. 3.6은 network-assisted congestion control의 예로 "TCP ECN, ATM, DECbit protocols"를 나란히 적습니다. router가 직접 알려 주는 방식의 조상으로 ATM을 든 것이고, "생각은 남았다"는 슬라이드 4의 말과 맞닿습니다(이 이음은 이 노트의 풀이). Kurose 6장의 차례에는 "link virtualization: MPLS"가 있지만 그 절의 슬라이드는 읽지 못했습니다. MIT 6.033 교재 7장에는 ATM network가 나오지 않습니다.`);
o += lte([`ATM의 생각이 쓰인 장들. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절 어디로 보낼지 찾기</a> · <a class="xlink to-neteng" href="ch13-flow-control.html#s13-11">🧭 13.11절 ATM Forum EERC</a> · <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-6">🧭 14.6절</a>`, `router가 직접 알리는 방식. <a class="xlink to-neteng" href="ch13-flow-control.html#s13-8">🧭 13.8절 DECbit</a>`]);

/* ---------------- 4.3 ---------------- */
o += h2('s4-3', '4.3', 'Virtual circuit ① — 주소 대신 번호 하나');
o += book(6, '슬라이드 6–7', `<p><b>배경: STM (슬라이드 6).</b> telephone network는 <b>synchronous transmission mode</b>로 움직입니다. sample의 destination은 <b>어디에서, 언제 왔는가</b>로 정해집니다(예: shared leased link). STM의 문제는 둘입니다.</p>
<ul>
  <li>idle user가 bandwidth를 잡고 있습니다.</li>
  <li>link를 정해진 cyclical schedule로 나누니 link capacity가 <b>quantize</b>됩니다. bandwidth를 "dial"할 수 없습니다.</li>
</ul>
<p><b>packet으로 넘기 (슬라이드 7).</b> STM은 쉽게 넘을 수 있습니다. <b>packet</b>을 쓰면 됩니다. metadata가 destination을 가리키니 schedule이 arbitrary해도 되고 bandwidth를 버리지 않습니다. packet을 쓰는 길은 둘입니다.</p>
<table>
  <tr><th>단위</th><th>앞에 붙는 것</th><th>슬라이드의 그림</th></tr>
  <tr><td>sample</td><td>없음</td><td>Data</td></tr>
  <tr><td><b>ATM cell</b></td><td><b>identifier</b>만 (VCI)</td><td>VCI + Data</td></tr>
  <tr><td>datagram</td><td>destination address 전체</td><td>Addr. + Data</td></tr>
</table>
${note('슬라이드 6에는 그림이 없고(그림 파일로 확인), "shared leased link"는 낱말로만 나옵니다. 슬라이드 7의 세 줄은 그림을 옮긴 것입니다.')}`);
o += why({ t: '"dial할 수 없다"', q: 'STM의 첫 문제(쉬는 사람이 자리를 잡고 있다)는 2장에서 봤습니다. 둘째 문제 "link capacity의 quantization"은 무슨 뜻일까? 그리고 packet으로 넘을 때 왜 주소 전체가 아니라 번호만 싣는 길을 골랐을까?',
 h: `<p><b>STM에서는 bandwidth가 정해진 크기의 칸으로만 팔립니다.</b> link가 125 µs마다 한 바퀴 도는 schedule이면 한 칸은 64 kbps입니다(2.5절). 10 kbps만 필요해도 한 칸을 다 사야 하고, 100 kbps가 필요하면 두 칸(128 kbps)을 사야 합니다. 그 사이의 값은 없습니다. 수도꼭지가 아니라 양동이로만 파는 것입니다. 영상처럼 순간마다 필요한 양이 바뀌는 traffic에는 맞는 칸이 없습니다(64 kbps의 셈은 2.5절의 것이고, 이 예는 이 노트의 풀이).</p>
<p>packet은 이 둘을 한 번에 풉니다. 갈 곳이 packet 안에 적혀 있으니 <b>자리가 뜻을 갖지 않습니다</b>. 보낼 것이 있을 때만 보내고(첫째 문제), 얼마를 보내든 그만큼만 link를 씁니다(둘째 문제). 3.4절에서 본 그대로입니다.</p>
<p>남은 물음은 "갈 곳을 어떻게 적나"입니다. datagram은 주소 전체를 적습니다. ATM은 작은 번호 하나(<b>VCI</b>)만 적습니다. 까닭은 뒤의 두 고름에 있습니다. cell은 작아야 하고(4.7절), 작은 cell에 긴 주소를 실으면 header가 payload를 먹습니다. 그리고 QoS를 약속하려면 switch가 "이 cell이 어느 연결의 것인가"를 알아야 하는데, 번호가 바로 그 연결의 이름입니다. 주소는 <b>어디로</b>를 말하고 VCI는 <b>어느 연결</b>을 말합니다(이 문단은 이 노트의 풀이).</p>`,
 fig: fig(250, [T(20, 22, '무엇이 갈 곳을 말하나', { w: 1 }), T(40, 72, 'sample', { s: 12, c: 'p', w: 1 }), rc(330, 54, 200, 28, 'k'), M(430, 73, 'Data', { s: 11.5 }), T(560, 72, '자리와 때가 말함', { s: 11.5, c: 'p', w: 1 }),
  T(40, 122, 'ATM cell', { s: 12, c: 'g', w: 1 }), `<g>${an('opacity', '0;0;1;1', 6, '0;0.2;0.3;1')}${rc(290, 104, 40, 28, 'g', 0.6)}${M(310, 123, 'VCI', { s: 10.5, w: 1 })}</g>`, rc(330, 104, 200, 28, 'k'), M(430, 123, 'Data', { s: 11.5 }), T(560, 122, '작은 번호가 말함', { s: 11.5, c: 'g', w: 1 }),
  T(40, 172, 'datagram', { s: 12, c: 'b', w: 1 }), `<g>${an('opacity', '0;0;1;1', 6, '0;0.45;0.55;1')}${rc(180, 154, 150, 28, 'b', 0.6)}${M(255, 173, 'Addr.', { s: 10.5, w: 1 })}</g>`, rc(330, 154, 200, 28, 'k'), M(430, 173, 'Data', { s: 11.5 }), T(560, 172, '주소 전체가 말함', { s: 11.5, c: 'b', w: 1 }),
  M(380, 232, '세 줄은 슬라이드 7의 그림을 옮긴 것이고, 칸의 너비는 예시입니다', { s: 11, c: 'k' })], 'VCI 칸과 주소 칸이 차례로 나타납니다. 주소 칸이 훨씬 깁니다.', true),
 think: ['T1 link(24칸)에서 500 kbps가 필요한 고객은 몇 칸을 사야 합니까? 버리는 것은 얼마입니까?', 'VCI가 "어느 연결"을 말한다면, 같은 두 host 사이에 연결이 둘 있을 때 datagram과 ATM은 각각 어떻게 가립니까?'],
 basis: `STM과 두 문제는 ${sd(6)}에, packet으로 넘는 것과 두 길, 세 줄의 그림은 ${sd(7)}에 있습니다. 양동이의 예, VCI를 고른 두 까닭, "어디로"와 "어느 연결"의 견줌은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'header의 자리를 아끼고 switch의 기억을 내준다', lack: '<b>header의 bit</b>. cell이 작아서 긴 주소를 실으면 실을 것이 줄어듭니다', spare: 'switch의 memory와 미리 일할 시간', tech: '주소 전체 대신 작은 identifier(VCI)만 싣고, 그 번호가 무엇을 뜻하는지는 switch의 표에 미리 적어 둡니다.', ne: 8, paid: '<b>미리 세워야 함(pre-establish)</b>. switch마다 연결의 state가 생기고, 첫 data 앞에 setup이 듭니다',
 g: [['lack', 'packet마다 싣는 주소', 80, 15], ['spare', 'switch가 기억하는 것', 5, 60], ['paid', '보내기 전의 준비', 5, 50]], note: 'datagram → virtual circuit. 길이는 예시입니다.',
 h: '6.8절의 indirection입니다. 이름(VCI)과 뜻(갈 곳) 사이에 표를 하나 끼웁니다. 전화망의 "자리"와 Internet의 "주소" 사이의 가운데 값이기도 합니다. 자리는 header가 0이고 state가 가장 많고, 주소는 header가 가장 크고 state가 없습니다.',
 basis: `Id가 header space를 아끼지만 pre-establish가 필요하다는 것은 ${sd(8)}에, switch가 per-VCI state를 둔다는 것은 ${sd(9)}에 있습니다. 가운데 값이라는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('이름 대신 번호표', `<p>진료소에서는 부를 때마다 "○○동 ○○아파트 ○동 ○호 김 아무개 님"이라고 다 부릅니다. 누가 와도 되지만 부르는 데 오래 걸립니다. 종합병원은 접수에서 <b>번호표</b>를 줍니다. 그 뒤로는 "37번"만 부릅니다. 짧습니다. 대신 37번이 누구이고 무엇 때문에 왔는지를 <b>창구가 적어 두고 있어야</b> 합니다.</p>
${fig(110, [B(110, 26, 240, 40, 'b', ['긴 이름과 주소를 매번'], { s: 11.5 }), B(480, 26, 90, 40, 'g', ['37번'], { s: 13 }), `<rect x="600" y="26" width="70" height="40" rx="4" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}">${an('fill-opacity', '0.1;0.6;0.1', 3, '0;0.5;1')}</rect>`, M(635, 50, '장부', { s: 11.5, w: 1 }), M(380, 96, '번호가 짧은 만큼 창구의 장부가 일합니다', { s: 12, c: 'n', w: 1 })], '장부가 깜박입니다.', true)}`);
o += video({ t: '자리에서 guidance information으로', m: [[...L9, '7.1.1절', 8, '전화의 <b>isochronous</b> multiplexing을 먼저 그립니다. 64 kbps의 통화들이 45 Mbps link를 정해진 frame으로 나눠 쓰고, frame은 125 µs마다 돌아옵니다. 그리고 computer의 bursty traffic이 여기에 맞지 않는 까닭을 적습니다. 보낼 것이 없을 때 그 연결의 frame은 <b>쓰이지 않고</b>, 보낼 것이 있을 때는 frame 하나보다 커서 <b>굳게 정해진 간격</b> 때문에 오래 걸리며, 남의 빈 frame은 쓸 수 없습니다. 그래서 <b>asynchronous</b> multiplexing으로 갑니다. frame은 아무 길이나 되고, receiver가 bit를 세어 갈 곳을 알 수 없으니 frame마다 <b>guidance information</b>을 붙입니다. 그 묶음이 packet입니다.']],
 k: [[...K13, 'circuit switching의 장에서 link마다 circuit이 넷 있는 그림을 보이고 "<b>circuit segment idle if not used by call (no sharing)</b>"이라고 적습니다. FDM은 주파수를, TDM은 시간을 나눕니다.']],
 h: `<p><b>슬라이드 6의 두 문제가 MIT 교재에 문장으로 풀려 있습니다.</b> "idle users consume bandwidth"는 교재의 "쓰이지 않는 frame"이고, "can't dial bandwidth"는 "굳게 정해진 간격 때문에 큰 message가 오래 걸린다"입니다. Keshav가 quantization이라는 한 낱말로 적은 것을 교재는 보내는 쪽의 눈으로 적었습니다. 필요할 때 더 쓸 수 없다는 것입니다.</p>
<p>교재는 guidance information이 "<b>여러 꼴</b>을 가질 수 있다"고 적고, 흔한 꼴로 destination address를 듭니다. 슬라이드 7의 두 길이 바로 그 "여러 꼴" 가운데 둘입니다. 주소가 한 꼴이고 VCI가 다른 꼴입니다(이 이음은 이 노트의 풀이). 교재는 같은 쪽의 각주에서, 연결의 state를 두지 않는 forwarder들을 지나는 데 필요한 것을 모두 실은 packet을 datagram이라 부른다고 적습니다.</p>
<p>Kurose는 STM이라는 말을 쓰지 않고 circuit switching의 TDM으로 같은 것을 그립니다. ATM cell은 두 자료 모두 그리지 않습니다.</p>`,
 basis: `MIT 교재 7.1.1절(${skp(6)}–${skp(8)})과 Kurose 강의 슬라이드 1.3의 circuit switching 두 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`자리가 주소인 세계와 packet. <a class="xlink to-neteng" href="ch02-telephone.html#s2-5">🧭 2.5절</a> · <a class="xlink to-neteng" href="ch03-internet.html#s3-4">🧭 3.4절 Packet</a> · <a class="xlink to-neteng" href="ch08-switching.html#s8-2">🧭 8.2절 Multiplexor</a>`, `이름과 뜻 사이에 표를 끼우기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절 Indirection</a>`, `LTE의 user data는 eNB 뒤에서 GTP-U 터널로 갑니다. packet마다 "어느 연결의 것인가"를 짧게 싣는다는 점에서 VCI와 닮았습니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

/* ---------------- 4.4 ---------------- */
o += h2('s4-4', '4.4', 'Virtual circuit ② — 번호를 갈아 끼우는 Translation table');
o += book(8, '슬라이드 8', `<p><b>Virtual circuits (contd.) (슬라이드 8).</b></p>
<ul>
  <li>Id는 header space를 아낍니다.</li>
  <li>그러나 <b>미리 세워져(pre-established)</b> 있어야 합니다.</li>
  <li>그리고 중간 지점에서 <b>Id를 바꿔야(switch)</b> 합니다 <b>(why?)</b>.</li>
  <li><b>translation table</b>과 <b>connection setup</b>이 필요합니다.</li>
</ul>
${note('슬라이드의 그림을 내려받아 봤습니다. host 셋(H1, H2, H3)과 switch 둘(S1, S2)이 이어져 있고, link마다 1, 2 같은 작은 번호가 붙어 있습니다. host 옆의 작은 글자(주소로 보임)는 읽지 못했습니다.')}`);
o += why({ t: '슬라이드의 "(why?)"', q: 'VCI를 처음 정한 그대로 끝까지 들고 가면 표가 단순해질 것 같습니다. 왜 switch마다 번호를 갈아 끼울까?',
 h: `<p><b>끝까지 같은 번호를 쓰려면 그 번호가 길 위의 모든 link에서 비어 있어야 하기 때문입니다.</b> H1이 37번을 고르면 S1, S2, 그 뒤의 모든 switch에서 37번이 다른 연결에 쓰이고 있지 않아야 합니다. 그것을 알려면 network 전체에 물어야 합니다. 연결이 많아질수록 겹치지 않는 번호를 찾기 어렵고, 번호의 칸도 network 전체의 연결 수만큼 커져야 합니다. header를 아끼려고 번호를 쓴 뜻이 사라집니다.</p>
<p><b>link마다 따로 붙이면 이 물음이 이웃 둘 사이의 일로 줄어듭니다.</b> "이 link에서 지금 안 쓰는 번호"만 고르면 됩니다. 번호의 칸은 link 하나를 지나는 연결 수만큼이면 됩니다. 대신 switch가 표를 하나 가집니다. "<b>어느 port로 몇 번이 들어오면 → 어느 port로 몇 번을 붙여 내보낸다</b>". translation table입니다. cell이 올 때마다 표의 한 줄을 보고 번호를 갈아 끼웁니다.</p>
<p>표의 줄은 누가 채울까요? data가 가기 전에 "이 연결을 세워 달라"는 말이 길을 따라 한 번 지나가야 합니다. connection setup입니다. 그 말에는 <b>주소 전체</b>가 실립니다. 주소로 길을 찾는 일은 연결마다 한 번만 하고, 그 뒤의 cell들은 번호로만 갑니다. 6.6절의 "common case를 빠르게"입니다(이 절의 답은 모두 <b>이 노트의 풀이</b>입니다. 슬라이드에는 물음만 있습니다).</p>`,
 fig: fig(280, [T(20, 22, 'link마다 다른 번호', { w: 1 }), B(40, 80, 70, 40, 'b', ['H1'], { s: 12 }), `<circle cx="280" cy="100" r="26" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="2"/>`, M(280, 105, 'S1', { s: 12, w: 1 }), `<circle cx="480" cy="100" r="26" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="2"/>`, M(480, 105, 'S2', { s: 12, w: 1 }), B(650, 80, 70, 40, 'b', ['H2'], { s: 12 }), ln(110, 100, 254, 100, C.k), ln(306, 100, 454, 100, C.k), ln(506, 100, 650, 100, C.k),
  M(182, 86, 'VCI 1', { s: 11.5, c: 'g', w: 1 }), M(380, 86, 'VCI 2', { s: 11.5, c: 'p', w: 1 }), M(578, 86, 'VCI 1', { s: 11.5, c: 'g', w: 1 }),
  `<circle r="7" cy="100" fill="${C.g}">${an('cx', '110;254;306;454;506;650;650', 8, '0;0.2;0.3;0.5;0.6;0.85;1')}${an('fill', `${C.g};${C.g};${C.p};${C.p};${C.g};${C.g};${C.g}`, 8, '0;0.2;0.3;0.5;0.6;0.85;1')}</circle>`,
  B(180, 160, 200, 60, 'o', ['S1의 translation table', '(port a, 1) → (port b, 2)'], { s: 11 }), B(400, 160, 200, 60, 'o', ['S2의 translation table', '(port a, 2) → (port c, 1)'], { s: 11 }), ln(280, 126, 280, 160, C.o, 1.5, ' stroke-dasharray="4 3"'), ln(480, 126, 500, 160, C.o, 1.5, ' stroke-dasharray="4 3"'),
  M(380, 262, 'host, switch, link의 번호는 슬라이드 8의 그림을 본뜬 것이고, 표의 줄과 port 이름은 이 노트의 예입니다', { s: 11, c: 'k' })], '점(cell)이 switch를 지날 때마다 색(번호)이 바뀝니다.', true),
 think: ['H1과 H3이 둘 다 S1로 가는 제 link에서 VCI 1을 골랐습니다. S1에서 둘이 섞이지 않는 까닭은 무엇입니까? 표의 왼쪽 칸에 무엇이 함께 적혀 있는지 보세요.', 'switch가 꺼졌다 켜져 표가 지워지면 이미 세워진 연결은 어떻게 됩니까? datagram network라면 어떻습니까?'],
 basis: `Id를 중간에서 바꿔야 한다는 것, translation table과 connection setup은 ${sd(8)}에 있습니다. "(why?)"의 답, 표의 꼴, setup에 주소가 실린다는 것은 <b>이 노트의 풀이</b>입니다. VCI가 link마다 따로 붙는다는 것은 8.5절과 8.12절에서도 썼습니다.` });
o += ana('과마다 새로 받는 번호', `<p>접수에서 37번을 받았습니다. 내과에 가니 창구가 "여기서는 5번입니다"라며 새 번호를 줍니다. 검사실에서는 12번입니다. 병원 전체에서 하나뿐인 번호를 쓰려면 번호가 길어지고, 접수가 모든 과의 대기표를 알아야 합니다. 과마다 제 번호를 쓰면 번호는 짧고, 창구는 제 줄만 알면 됩니다. 대신 창구마다 "<b>접수 37번 = 우리 과 5번 → 다음은 검사실</b>"이라는 줄을 장부에 적어 둡니다.</p>
${fig(120, [...[['접수', '37번', 'b'], ['내과', '5번', 'g'], ['검사실', '12번', 'p']].map(([a, n, c], i) => `${B(120 + i * 200, 24, 120, 50, c, [a, n], { s: 12 })}${i ? A(44 + i * 200, 49, 116 + i * 200, 49, 'k') : ''}`), `<circle r="6" cy="86" fill="${C.o}">${an('cx', '180;380;580;580', 6, '0;0.4;0.8;1')}</circle>`, M(380, 112, '같은 환자, 곳마다 다른 번호', { s: 12, c: 'n', w: 1 })], '환자(주황 점)가 과를 옮겨 갑니다.', true)}`);
o += novideo(`번호를 link마다 갈아 끼우는 것(label swapping)과 translation table을 다루는 강의는 읽은 자료에서 찾지 못했습니다. Kurose 6장의 차례에 "link virtualization: MPLS"가 있지만 그 절의 강의 슬라이드는 내려받지 못해 읽지 못했습니다. 가장 가까운 것은 Kurose 4.2절(What\'s Inside a Router?)의 <b>destination-based forwarding</b>입니다. 그곳의 router는 번호가 아니라 destination address의 앞부분으로 표를 찾고(longest prefix matching), 표는 연결마다가 아니라 <b>주소의 범위마다</b> 한 줄입니다. 이 절의 표와 정반대의 꼴이고, 3.7절의 🎬에서 다뤘습니다. MIT 6.033 교재 7장은 virtual circuit을 용어 풀이에서 "forwarding network를 지나 stream을 나르려는 connection, 어떤 면에서 전기 회로를 흉내 낸 것"이라고만 적고 번호를 바꾸는 장치는 다루지 않습니다.`);
o += lte([`VCI로 찾는 것이 왜 쉬운가. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절 어디로 보낼지 찾기</a> · multicast에서의 header translation. <a class="xlink to-neteng" href="ch08-switching.html#s8-12">🧭 8.12절</a>`, `주소로 찾는 표. <a class="xlink to-neteng" href="ch03-internet.html#s3-7">🧭 3.7절 Routing과 default route</a>`, `흔한 경우를 빠르게. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절</a>`]);

/* ---------------- 4.5 ---------------- */
o += h2('s4-5', '4.5', 'Virtual circuit ③ — 성질과 Setup을 줄이는 길');
o += book(9, '슬라이드 9–10', `<p><b>Features of virtual circuits (슬라이드 9).</b></p>
<ul>
  <li>모든 packet이 <b>같은 path</b>를 따라야 합니다 <b>(why?)</b>.</li>
  <li>switch가 <b>per-VCI state</b>를 둡니다. <b>QoS information</b>을 둘 수 있습니다.</li>
  <li>signaling ⇒ <b>data와 control의 분리</b>.</li>
  <li>virtual circuit이 저절로 reliability를 보장하지는 <b>않습니다</b>.</li>
  <li>작은 Id는 hardware에서 빨리 찾을 수 있습니다. IP address로는 더 어렵습니다.</li>
  <li>setup이 data transfer보다 <b>먼저</b>여야 합니다. 짧은 message를 늦춥니다.</li>
  <li>switched 대 permanent virtual circuit.</li>
</ul>
<p><b>More features (슬라이드 10).</b> setup latency를 줄이는 길입니다.</p>
<ul>
  <li>path를 따라 VCI의 범위를 미리 떼어 둔다. <b>Virtual Path</b>.</li>
  <li>setup packet과 함께 data cell을 보낸다.</li>
  <li>VCI 하나를 datagram을 나르는 데 바치고, hop마다 reassemble한다.</li>
</ul>`);
o += why({ t: '같은 길, 그리고 그 값', q: '슬라이드는 "모든 packet이 같은 path를 따라야 한다 (why?)"고 묻습니다. 그리고 그것이 왜 QoS와 이어질까?',
 h: `<p><b>번호의 뜻을 아는 switch가 그 길 위에만 있기 때문입니다.</b> 4.4절의 표는 setup이 지나간 switch에만 적혀 있습니다. cell이 다른 switch로 가면 그 switch는 그 번호를 모르거나, 더 나쁘게는 다른 연결의 번호로 압니다. 그래서 길이 하나로 묶입니다(이 답은 이 노트의 풀이).</p>
<p>이 묶임이 약속의 바탕입니다. 길이 정해져 있으니 "이 연결을 위해 무엇을 떼어 둘까"를 물을 곳이 정해집니다. switch는 표의 그 줄 옆에 <b>QoS information</b>을 함께 적습니다. 얼마의 bandwidth를, 어느 줄에 세울지. cell이 오면 번호로 그 줄을 찾고 그대로 대합니다. 3.9절에서 Internet이 "packet의 stream을 가려낼 간단한 길이 없다"고 한 것이 여기에서는 번호 하나로 풀립니다. 순서도 따라옵니다. 같은 길을 가니 앞지를 일이 없습니다.</p>
<p>값도 같은 곳에서 나옵니다.</p>
<ul>
  <li><b>고장에 약합니다.</b> 길 위의 switch 하나가 죽으면 그 연결은 끊어지고 다시 세워야 합니다. datagram은 다음 packet이 다른 길로 갑니다.</li>
  <li><b>setup이 먼저입니다.</b> 한 줄짜리 물음을 보내려 해도 연결부터 세워야 합니다. 슬라이드 10의 세 길이 이것을 줄입니다. Virtual Path는 자주 쓰는 길에 번호 묶음을 미리 깔아 두어 그 안의 연결은 양 끝에서만 세우게 합니다. 둘째는 setup과 data를 함께 보내고, 셋째는 아예 "datagram용 연결" 하나를 늘 열어 둡니다.</li>
  <li><b>reliability는 따로입니다.</b> 길이 있다는 것과 cell이 다 닿는다는 것은 다른 말입니다. buffer가 넘치면 cell은 여전히 버려집니다.</li>
</ul>
<p>setup이 따로 있다는 것은 일이 둘로 갈린다는 뜻입니다. 드물고 복잡한 일(길 찾기, 자원 떼기)은 signaling이 software로 하고, 잦고 단순한 일(번호 보고 넘기기)은 hardware가 합니다. 6.12절의 data와 control의 분리이고, 2.8절의 전화망이 하던 그대로입니다.</p>`,
 fig: fig(270, [T(20, 22, '먼저 control이 길을 내고, data가 그 길로만 간다', { w: 1 }), ...[0, 1, 2, 3].map(i => `<circle cx="${160 + i * 150}" cy="110" r="20" fill="${C.o}" fill-opacity="0.2" stroke="${C.o}" stroke-width="2"/>${i ? ln(180 + (i - 1) * 150, 110, 140 + i * 150, 110, C.k) : ''}<rect x="${138 + i * 150}" y="140" width="44" height="18" rx="3" fill="${C.p}" fill-opacity="0">${an('fill-opacity', '0;0;0.6;0.6', 10, `0;${0.05 + i * 0.09};${0.1 + i * 0.09};1`)}</rect>`),
  `<circle cx="310" cy="190" r="20" fill="${C.k}" fill-opacity="0.1" stroke="${C.k}" stroke-dasharray="5 4"/>`, ln(175, 122, 293, 180, C.k, 1.2, ' stroke-dasharray="5 4"'), ln(327, 180, 445, 122, C.k, 1.2, ' stroke-dasharray="5 4"'), M(310, 228, '다른 switch: 번호를 모름', { s: 11, c: 'k' }),
  dot('p', '160;310;460;610;610', '84;84;84;84;84', 10, '0;0.12;0.24;0.36;1', 6), dot('g', '160;160;310;460;610;610', '110;110;110;110;110;110', 10, '0;0.45;0.6;0.75;0.9;1', 7),
  T(40, 88, 'setup', { s: 11.5, c: 'p', w: 1 }), T(40, 114, 'data', { s: 11.5, c: 'g', w: 1 }), T(40, 154, 'state', { s: 11.5, c: 'p', w: 1 }),
  T(520, 190, 'switch마다 per-VCI state', { s: 11.5, c: 'p', w: 1 }), T(520, 208, '(QoS information도 여기에)', { s: 11, c: 'k' }),
  M(380, 256, 'per-VCI state와 같은 path는 슬라이드 9의 것이고, 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '보라 점(setup)이 지나가며 switch 밑에 state가 생기고, 그 뒤 초록 점(data)이 같은 길로 갑니다.', true),
 think: ['web page 하나를 받으려고 setup을 하면 setup에 드는 시간과 page를 받는 시간 가운데 어느 쪽이 클 수 있습니까? 영상 통화라면 어떻습니까?', 'permanent virtual circuit은 setup을 사람이 미리 해 둔 것입니다. 2장의 무엇과 닮았습니까?'],
 basis: `일곱 성질은 ${sd(9)}에, setup latency를 줄이는 세 길은 ${sd(10)}에 있습니다. "(why?)"의 답, 순서가 따라온다는 것, 고장에 약하다는 것, Virtual Path의 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '첫 packet의 빠름과 고장에 버티는 힘을 내주고 약속할 자리를 얻는다', lack: '<b>flow를 가려낼 길</b>. switch가 "이것이 어느 연결의 것인가"를 모르면 무엇도 약속할 수 없습니다', spare: 'setup에 쓰는 시간과 switch의 memory', tech: 'data 앞에 signaling으로 길을 세우고, switch마다 per-VCI state(QoS information 포함)를 둡니다. data와 control을 가릅니다.', ne: 12, paid: '<b>setup latency</b>와 <b>고장 때 끊어짐</b>. 짧은 message가 늦어지고, 길 위의 한 곳이 죽으면 다시 세워야 합니다',
 g: [['lack', 'switch가 flow를 모름', 85, 5], ['spare', 'switch의 state', 5, 65], ['paid', '첫 data까지의 시간', 5, 55]], note: 'datagram → virtual circuit. 길이는 예시입니다.',
 h: '6.12절의 data와 control의 분리이고, 6.10절의 state를 어디에 두느냐의 물음입니다. 3.8절의 endpoint control은 state를 끝에만 두어 고장에 버텼습니다. ATM은 가운데에 두어 약속을 얻습니다. 슬라이드 10의 세 길은 내준 것(setup latency)을 조금씩 되사는 길입니다.',
 basis: `per-VCI state, signaling과 분리, setup이 짧은 message를 늦춘다는 것은 ${sd(9)}에 있습니다. 고장 때 끊어진다는 것과 3.8절과의 견줌은 <b>이 노트의 풀이</b>입니다.` });
o += ana('예약 환자의 동선', `<p>접수가 끝나면 병원은 그 환자의 <b>동선</b>을 정합니다. 내과 → 검사실 → 수납. 각 창구의 장부에 그 번호가 적히고, 검사실은 그 시간에 기계를 비워 둡니다. 환자는 정해진 창구로만 가야 합니다. 다른 과에 가면 "그런 번호 없는데요"라는 말을 듣습니다. 급한 일로 한마디만 물으려 해도 <b>접수부터</b> 해야 하는 것이 값입니다. 그래서 병원은 자주 오는 환자에게 <b>진료 카드</b>(번호 묶음)를 미리 주고, 간단한 물음을 받는 <b>안내 창구</b> 하나를 늘 열어 둡니다.</p>
${fig(120, [...['접수', '내과', '검사실', '수납'].map((t, i) => `<g>${an('opacity', '0.3;0.3;1;1', 8, `0;${0.05 + i * 0.1};${0.1 + i * 0.1};1`)}${B(90 + i * 160, 26, 110, 40, i ? 'g' : 'p', [t], { s: 12 })}</g>${i ? A(204 + (i - 1) * 160, 46, 246 + (i - 1) * 160, 46, 'k') : ''}`), `<circle r="6" cy="80" fill="${C.o}">${an('cx', '145;145;305;465;625;625', 8, '0;0.5;0.62;0.74;0.86;1')}</circle>`, M(380, 110, '창구가 먼저 준비되고, 환자는 그 길로만 갑니다', { s: 12, c: 'n', w: 1 })], '창구가 차례로 켜진 뒤 환자가 지나갑니다.', true)}`);
o += video({ t: 'connection의 세 일, 그리고 없이 가는 길', m: [[...L9, '7.1.1절', 8, 'isochronous link 위의 <b>connection</b>을 세 일로 풉니다. 먼저 <b>setup</b>이 있어야 하고, 그 결과 switch들이 연결의 <b>state</b>를 가지며, 끝나면 <b>teardown</b>으로 풀어야 합니다. 이어서 asynchronous link에서는 packet이 제 guidance를 싣고 가므로 양 끝 사이에 미리 한 약속이 필요 없고, 그래서 switch가 특정한 통신의 state를 둘 필요가 없는 <b>connectionless</b> 전송이 가능하다고 적습니다.']],
 k: [[...K13, 'packet switching의 좋은 점으로 "<b>simpler, no call setup</b>"을 들고, 나쁜 점으로 congestion(buffer overflow로 인한 delay와 loss)을 듭니다.'], [...K41, 'network layer의 두 일을 가릅니다. <b>forwarding</b>은 router 안에서 packet을 input에서 output으로 옮기는 일(data plane)이고, <b>routing</b>은 source에서 destination까지의 길을 정하는 일(control plane)입니다.']],
 h: `<p><b>두 자료 모두 setup이 없는 쪽에서 봅니다.</b> MIT 교재는 connectionless가 "가능해진다"는 것을 asynchronous link의 선물로 적고, Kurose는 "no call setup"을 좋은 점의 줄에 놓습니다. Keshav의 슬라이드 9는 반대쪽에 서서, setup이 있어서 얻는 것(per-VCI state, QoS information)을 먼저 적고 값(짧은 message가 늦어짐)을 뒤에 적습니다. 같은 맞바꿈을 양쪽에서 본 것입니다.</p>
<p>virtual circuit은 교재의 두 칸 사이에 있습니다. link는 asynchronous인데(packet이 제 번호를 실음) connection의 세 일은 그대로 있습니다(setup, state, teardown). 교재가 "packet이면 state가 없어도 <b>된다</b>"고 한 것을 ATM은 "그래도 <b>두겠다</b>"고 고른 것입니다(이 문단은 이 노트의 풀이).</p>
<p>슬라이드 9의 "data와 control의 분리"는 Kurose의 data plane과 control plane에 닿습니다. 다만 가르는 것이 다릅니다. Kurose의 control plane은 <b>길의 표</b>를 만들고(연결과 무관하게 늘 있음), ATM의 signaling은 <b>연결 하나</b>를 세웁니다.</p>`,
 basis: `MIT 교재 7.1.1절(${skp(7)}, ${skp(8)}), Kurose 강의 슬라이드 1.3의 "Packet switching versus circuit switching"과 4.1의 forwarding과 routing 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`data와 control을 가르기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절</a> · 전화망의 signaling. <a class="xlink to-neteng" href="ch02-telephone.html#s2-8">🧭 2.8절</a>`, `state를 어디에 둘까. <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절 Soft State</a> · 끝에 두는 쪽. <a class="xlink to-neteng" href="ch03-internet.html#s3-8">🧭 3.8절</a>`, `setup으로 자원을 예약하는 것. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-9">🧭 14.9절 Signaling</a> · <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-11">🧭 14.11절 Admission Control</a> · Virtual Path를 더 자세히. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-10">🧭 15.10절 ATM과 Virtual Path</a>`, `LTE는 data를 보내기 전에 RRC connection을 세웁니다. 먼저 세우고 나서 보낸다는 점이 같습니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-4">📡 무선 3.4절</a>`]);

export const PA = o;
