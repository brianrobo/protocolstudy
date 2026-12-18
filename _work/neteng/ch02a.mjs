import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K14 = ['1.4', 'Performance', ['hm1y4LsphQQ']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];

/* ---------------- 2.1 ---------------- */
o += h2('s2-1', '2.1', '전화망도 Computer Network인가 — Service 하나와 Circuit');
o += book(2, '슬라이드 2–3', `<p><b>Is it a computer network? (슬라이드 2).</b></p>
<ul>
  <li>voice를 나르도록 <b>specialized</b>되어 있습니다. telemetry, video, fax, modem call도 나릅니다.</li>
  <li>안에서는 <b>digital sample</b>을 씁니다. switch와 switch controller는 <b>special purpose computer</b>입니다.</li>
  <li>그 설계의 원리는 더 일반적인 computer network에도 적용됩니다.</li>
</ul>
<p><b>Concepts (슬라이드 3).</b></p>
<ul>
  <li><b>기본 service는 하나</b>입니다. two-way voice. end-to-end delay가 낮고, <b>받아들여진 call은 끝까지 간다</b>는 보장이 있습니다.</li>
  <li>endpoint들은 <b>circuit</b>으로 이어집니다. 전기 회로와 같습니다. 신호가 양쪽으로 흐릅니다(full duplex). <b>bandwidth와 buffer 자원</b>이 딸려 있습니다.</li>
</ul>`);
o += why({ t: 'service가 하나뿐이라는 것의 힘', q: 'Internet은 무엇이든 실어 나릅니다. 전화망은 "두 사람의 목소리"라는 한 가지만을 위해 만들어졌습니다. 좁아 보입니다. 그런데 슬라이드는 그것을 첫 번째 concept으로 적었습니다. 하나뿐이라는 것이 왜 중요할까?',
 h: `<p><b>무엇을 나를지 알면 network의 모든 것을 미리 정할 수 있기 때문입니다.</b> 전화 한 통이 바라는 것은 정해져 있습니다. 목소리 하나에 드는 bandwidth는 모두 같고(2.5절에서 64 Kbps), 늦으면 안 되고, 통화하는 동안 끊기면 안 됩니다. 손님이 모두 같은 것을 바라니 network는 그것 하나를 완벽하게 해 주도록 짤 수 있습니다.</p>
<p>그 답이 <b>circuit</b>입니다. 통화가 시작될 때 양 끝 사이의 길을 정하고, 길 위의 모든 link와 switch에서 한 통화 몫의 자원을 떼어 둡니다. 슬라이드의 "associated with bandwidth and buffer resources"입니다. 떼어 둔 뒤에는 남이 아무리 몰려도 내 몫은 그대로입니다. 그래서 두 가지를 약속할 수 있습니다. delay가 낮고 고릅니다(기다릴 줄이 없으니까). 그리고 "<b>받아들여진 call은 끝까지 간다</b>". 이 말의 뒷면은 "자원이 없으면 처음부터 받지 않는다"입니다. 전화망은 안 되는 것을 통화 중에 알리지 않고 걸 때 알립니다(통화 중 신호). 14.11절의 admission control입니다.</p>
<p>슬라이드 2의 물음(이것이 computer network인가)의 답은 "그렇다"입니다. 안에서는 목소리가 bit로 다니고, switch는 computer입니다. 다만 한 가지 일에 맞춰진 computer network입니다. 그리고 그 맞춤이 뒤에 짐이 됩니다(2.10절). 목소리가 아닌 것을 실으려 하면 미리 정해 둔 모든 것이 어긋납니다.</p>`,
 fig: fig(250, [T(20, 22, 'circuit: 길 위의 모든 곳에 한 통화 몫을 떼어 둔다', { w: 1 }), B(30, 90, 80, 40, 'b', ['전화 A'], { s: 11.5 }), B(650, 90, 80, 40, 'b', ['전화 B'], { s: 11.5 }), ...[0, 1, 2].map(i => B(190 + i * 150, 84, 80, 52, 'k', ['switch'], { s: 11.5 })), ...[0, 1, 2, 3].map(i => `${ln(i ? 270 + (i - 1) * 150 : 110, 110, i < 3 ? 190 + i * 150 : 650, 110, C.z, 8)}<line x1="${i ? 270 + (i - 1) * 150 : 110}" y1="110" x2="${i < 3 ? 190 + i * 150 : 650}" y2="110" stroke="${C.g}" stroke-width="3">${an('stroke-opacity', '0;0;1;1', 8, `0;${0.08 + i * 0.1};${0.14 + i * 0.1};1`)}</line>`), `<g>${an('opacity', '0;0;1;1;0;0', 8, '0;0.5;0.55;0.9;0.95;1')}${dot('b', '110;650', '110;110', 1.6, '0;1', 5)}${dot('b', '650;110', '110;110', 1.6, '0;1', 5)}</g>`,
  T(190, 166, '① 걸 때: 길을 정하고 link마다 한 몫을 잡는다 (초록)', { s: 11.5, c: 'g', w: 1 }), T(190, 186, '② 통화 중: 잡아 둔 몫으로 양쪽에 흐른다 (full duplex)', { s: 11.5, c: 'b', w: 1 }), T(190, 206, '몫이 없으면 ①에서 거절한다. ②에서는 끊기지 않는다', { s: 11.5, c: 'r', w: 1 }), M(380, 238, 'circuit과 자원, "accepted call will run to completion"은 슬라이드 3의 것이고 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '굵은 회색 link 안에 초록 몫이 차례로 잡히고, 그 뒤 양쪽으로 점이 오갑니다.', true),
 think: ['통화하는 두 사람이 둘 다 말없이 듣고 있을 때 circuit의 자원은 어떻게 됩니까? 그것이 낭비라면 왜 전화망은 그 낭비를 받아들였을까요?', 'fax와 modem call은 voice가 아닌데 전화망으로 갑니다. 어떻게 가능합니까? network는 그것이 목소리가 아님을 압니까?'],
 basis: `슬라이드 2와 3의 항목은 ${sd(2)}, ${sd(3)}에 있습니다. service가 하나이면 미리 정할 수 있다는 설명, "끝까지 간다"의 뒷면이 걸 때의 거절이라는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '놀리는 자원을 내주고 약속을 얻는다', lack: '<b>고른 delay와 끊기지 않음</b>. 목소리는 늦거나 끊기면 쓸 수 없습니다', spare: 'link의 용량(통화 하나의 몫이 작고 모두 같아서 셀 수 있음)', tech: '통화마다 길을 정하고 길 위의 모든 곳에 한 몫(bandwidth와 buffer)을 떼어 둡니다. circuit.', ne: 2, paid: '<b>말하지 않는 동안 노는 자원</b>, 그리고 몫이 다 찼을 때 거절당하는 call',
 g: [['lack', 'delay의 흔들림', 80, 5], ['spare', '남는 link 용량', 70, 30], ['paid', '노는 자원 · 거절', 5, 50]], note: '나눠 쓰기 → circuit으로 떼어 두기. 길이는 예시입니다.',
 h: '1.3절의 줄다리기(cheaply 대 quality of service)에서 전화망은 quality 쪽 끝에 섰습니다. 6.4절의 statistical multiplexing을 쓰지 않는 선택입니다. 3장의 Internet이 반대쪽 끝입니다.',
 basis: `circuit에 bandwidth와 buffer 자원이 딸려 있다는 것과 두 보장은 ${sd(3)}에 있습니다. 노는 자원이 값이라는 것은 <b>이 노트의 풀이</b>이고 6.4절에 기댑니다.` });
o += ana('예약한 방', `<p>호텔에 <b>예약</b>을 하면 방 하나가 내 이름으로 잡힙니다. 내가 밤늦게 도착하든 낮에 밖에 나가 있든 그 방은 비어서 나를 기다립니다. 호텔에 사람이 아무리 몰려도 내 방은 내 것입니다. 대신 방이 다 차면 호텔은 예약을 <b>받지 않습니다</b>. 받아 놓고 한밤중에 "방이 없다"고 하지 않습니다. 호텔이 이렇게 할 수 있는 것은 손님이 바라는 것이 모두 같기 때문입니다. 방 하나, 하룻밤.</p>
${fig(130, [...[0, 1, 2, 3, 4, 5].map(i => `<rect x="${130 + i * 86}" y="36" width="70" height="46" rx="5" fill="${i < 4 ? C.g : 'none'}" fill-opacity="${i < 4 ? 0.25 : 0}" stroke="${i < 4 ? C.g : C.k}" stroke-width="2"/>${M(165 + i * 86, 64, i < 4 ? '예약됨' : '빈 방', { s: 11, c: i < 4 ? 'g' : 'k' })}`), `<rect x="130" y="36" width="70" height="46" rx="5" fill="none" stroke="${C.b}" stroke-width="3">${an('stroke-opacity', '0.2;1;0.2', 2)}</rect>`, M(380, 112, '내 방(파란 테두리)은 내가 없어도 비어서 기다립니다', { s: 12, c: 'n', w: 1 })], '파란 테두리(내 방)가 깜박입니다.', true)}`);
o += video({ t: 'circuit switching을 packet의 "다른 길"로', k: [[...K13, 'packet switching을 먼저 가르친 뒤 circuit switching을 "<b>alternative</b>"로 소개합니다. source와 destination 사이의 "call"을 위해 end-end 자원을 할당하고 떼어 둔다. <b>dedicated resources: no sharing</b>. circuit 같은(guaranteed) 성능. call이 쓰지 않으면 그 circuit 조각은 <b>논다</b>. 전통적인 전화망에서 흔히 쓰인다.']],
 m: [[...L9, '7.1.1절', 7, 'isochronous communication의 전제를 적습니다. 보내는 switch와 받는 switch 사이에 <b>미리 맺은 약속</b>이 있어야 한다. 이 약속이 <b>connection</b>이고, 세 가지가 필요하다. 두 switch 사이의 사전 통신(set up), 양 끝에 <b>기억해 둔 state</b>를 둘 곳, 통화가 끝났을 때 그 state를 버리는(tear down) 방법.']],
 h: `<p><b>순서가 반대입니다.</b> Keshav는 circuit을 먼저 가르치고 packet을 그다음에(3장) 가르칩니다. 역사의 순서입니다. Kurose는 packet을 먼저 가르치고 circuit을 "다른 길"로 덧붙입니다. 지금의 눈입니다. 그래서 같은 사실이 다른 빛깔로 적힙니다. Keshav의 "bandwidth와 buffer 자원이 딸려 있다"가 Kurose에서는 "no sharing"이고 "쓰지 않으면 논다"입니다. 하나는 얻는 것을, 하나는 치르는 값을 앞에 세웠습니다.</p>
<p>MIT 교재는 circuit이라는 낱말 대신 <b>connection</b>을 쓰고 그것을 "기억해 둔 state"로 풉니다. 이 눈이 뒤에 쓸모가 있습니다. circuit을 자원의 떼어 둠으로 보면 값이 "노는 자원"이지만, state로 보면 값이 하나 더 보입니다. 길 위의 모든 switch가 이 통화를 <b>기억하고 있어야</b> 하고, switch 하나가 그 기억을 잃으면 통화가 끊깁니다. 3장의 Internet이 "network는 아무것도 기억하지 않는다"로 간 까닭이 여기에 있습니다.</p>`,
 basis: `Kurose 강의 슬라이드 1.3의 "Alternative to packet switching: circuit switching" 장과 MIT 교재 7.1.1절(${skp(7)})을 읽고 적었습니다. state를 잃으면 끊긴다는 것과 3장으로 이은 것은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 앞 세대는 통화를 circuit으로 날랐고(CS domain), LTE는 packet만 씁니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-2">📡 무선 1.2절 3GPP 시스템의 진화</a> · <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-1">📡 무선 8.1절 LTE에서 전화하는 방법</a>`, `자원이 없으면 걸 때 거절하기. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-11">🧭 14.11절 Admission Control</a>`, `떼어 두기와 나눠 쓰기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a>`]);

/* ---------------- 2.2 ---------------- */
o += h2('s2-2', '2.2', 'The Big Picture — Fully Connected Core와 네 조각');
o += book(4, '슬라이드 4–5', `<p><b>The big picture (슬라이드 4).</b> 그림: 양쪽 끝에 end system(전화기)들이 있고, 그것들이 <b>central office</b>에 이어지고, central office들이 가운데의 <b>long haul network</b>에 이어집니다. long haul network의 node들은 서로 선으로 다 이어져 있습니다.</p>
<ul>
  <li><b>fully connected core</b>. 그래서 <b>routing이 단순</b>합니다.</li>
  <li><b>telephone number는 call을 어떻게 route할지에 대한 hint</b>입니다. 800/888/700/900 번호는 그렇지 않습니다.</li>
  <li>telephone number space는 <b>hierarchically</b> 나눠 줍니다.</li>
</ul>
<p><b>The pieces (슬라이드 5).</b> 네 조각입니다. ① end systems ② transmission ③ switching ④ signaling. 이 장의 2.3–2.8절이 이 순서를 따릅니다.</p>
${note('슬라이드 4의 그림은 원본 그림으로 봤습니다. 그림 속의 작은 글자는 "end systems", "central office", "long haul network"로 읽었습니다.')}`);
o += why({ t: '가운데를 다 이으면 왜 쉬워지나', q: '전국의 모든 교환기를 서로 다 이으면 선이 엄청나게 듭니다. 1.3절에서 "둘씩 다 이을 수 없어 switch를 둔다"고 했는데, 전화망은 가운데에서 바로 그것을 했습니다. 왜 그랬을까?',
 h: `<p><b>가운데의 node가 몇 안 되기 때문이고, 그 값으로 routing이 거의 사라지기 때문입니다.</b> 다 잇기가 안 되는 것은 수가 많을 때입니다. 전화기는 억 단위라 다 이을 수 없지만, 그것들을 central office로 모으고 central office를 다시 가운데의 큰 교환기 몇십 개로 모으면 맨 위에는 다 이을 만한 수만 남습니다. 6.7절의 hierarchy가 수를 줄여 준 것입니다.</p>
<p>가운데가 다 이어져 있으면 길 찾기가 이렇게 됩니다. 내 central office에서 내 쪽의 core 교환기로 올라가고(한 걸음), 거기에서 상대 쪽의 core 교환기로 건너가고(한 걸음, 바로 이어져 있으니까), 상대의 central office로 내려갑니다. 지도를 돌리거나 거리를 계산할 일이 없습니다. 11.2절이 이것을 자세히 봅니다.</p>
<p>그런데 "상대 쪽의 core 교환기"가 어느 것인지는 어떻게 알까요. <b>번호가 알려 줍니다.</b> 번호의 앞자리가 지역을, 그다음이 central office를, 끝자리가 그 안의 선을 가리킵니다. 번호를 위에서부터 나눠 주었기 때문에(hierarchically allocated) 번호를 앞에서부터 읽으면 곧 길이 됩니다. 슬라이드의 "hint"가 이 뜻입니다. 10.3절에서 본 대로 주소가 있는 곳을 담고 있습니다.</p>
<p>800 번호가 예외인 까닭도 여기에서 나옵니다. 800은 지역이 아니라 "받는 쪽이 값을 낸다"는 service의 표시입니다. 번호를 읽어서는 어디로 갈지 알 수 없으니, 진짜 번호를 <b>찾아보는</b> 단계가 따로 필요합니다(2.8절의 directory lookup). 이름과 주소가 갈라진 것입니다.</p>`,
 fig: fig(270, [T(20, 22, '번호를 앞에서부터 읽으면 길이 된다', { w: 1 }), ...[[300, 70], [460, 70], [380, 150], [300, 150], [460, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="14" fill="${C.k}" fill-opacity="0.25" stroke="${C.k}" stroke-width="2"/>`), ...[[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]].map(([a, b]) => { const p = [[300, 70], [460, 70], [380, 150], [300, 150], [460, 150]]; return ln(p[a][0], p[a][1], p[b][0], p[b][1], C.z, 1.2); }), M(380, 196, 'long haul network (다 이어짐)', { s: 11, c: 'k', w: 1 }),
  B(120, 96, 100, 34, 'o', ['central office'], { s: 10.5 }), B(540, 96, 100, 34, 'o', ['central office'], { s: 10.5 }), B(20, 60, 60, 26, 'b', ['전화'], { s: 10.5 }), B(20, 140, 60, 26, 'b', ['전화'], { s: 10.5 }), B(680, 60, 60, 26, 'b', ['전화'], { s: 10.5 }), B(680, 140, 60, 26, 'b', ['전화'], { s: 10.5 }), ln(80, 73, 120, 106, C.z, 1.5), ln(80, 153, 120, 120, C.z, 1.5), ln(680, 73, 640, 106, C.z, 1.5), ln(680, 153, 640, 120, C.z, 1.5), ln(220, 113, 288, 76, C.z, 1.5), ln(540, 113, 472, 76, C.z, 1.5),
  `<circle r="7" fill="${C.r}"><animateMotion dur="6s" repeatCount="indefinite" path="M 50 73 L 170 113 L 300 70 L 460 70 L 590 113 L 710 153"/></circle>`, ...[['지역 번호', 300, 0.3], ['국 번호', 540, 0.6], ['가입자 번호', 650, 0.85]].map(([t, x, k]) => `<g>${an('opacity', '0.2;0.2;1;1;0.2', 6, `0;${k - 0.1};${k};${k + 0.12};${Math.min(1, k + 0.15)}`)}${M(x + (t === '지역 번호' ? 80 : 50), t === '가입자 번호' ? 196 : 50, t + '가 정함', { s: 11, c: 'r', w: 1 })}</g>`),
  M(380, 232, '올라가고, 한 번 건너고, 내려갑니다', { s: 12, c: 'n', w: 1 }), M(380, 256, 'fully connected core와 hint는 슬라이드 4의 것이고, 번호의 세 부분으로 푼 것은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '붉은 점(call)이 올라가고 건너고 내려가는 동안, 번호의 어느 부분이 그 걸음을 정했는지가 켜집니다.', true),
 think: ['가운데가 다 이어져 있는데 바로 가는 link가 꽉 차 있으면 어떻게 할까요? 다른 core 교환기를 한 번 거쳐 가는 길은 몇 개나 됩니까? (11.2절)', '번호가 hint라면, 이사하면서 번호를 그대로 가져가면(number portability) 무엇이 깨집니까? 800 번호와 같은 처지가 되지 않습니까?'],
 basis: `fully connected core, simple routing, 번호가 hint라는 것과 800 번호의 예외, hierarchical한 번호 공간은 ${sd(4)}에, 네 조각은 ${sd(5)}에 있습니다. 수를 줄여 다 잇는다는 설명, 번호의 세 부분, 800 번호를 이름과 주소의 갈라짐으로 본 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('방 번호가 길을 알려 준다', `<p>호텔의 방 번호 <b>1207</b>은 이름이 아니라 길입니다. 12층, 7번째 방. 번호를 앞에서부터 읽으면 엘리베이터에서 내릴 층과 복도에서 걸어갈 곳이 나옵니다. 지도가 필요 없습니다. 번호를 층마다 나눠 주었기 때문입니다. 반면 "스카이라운지"는 번호가 아니라 이름이라, 몇 층인지 안내 데스크에 물어봐야 합니다(800 번호).</p>
${fig(130, [B(90, 36, 120, 46, 'b', ['1207'], { s: 18 }), `<g>${an('opacity', '0.2;1;0.2;0.2', 4, '0;0.25;0.5;1')}${A(212, 50, 300, 50, 'r')}${T(310, 54, '12 → 12층에서 내린다', { s: 12, c: 'r', w: 1 })}</g>`, `<g>${an('opacity', '0.2;0.2;1;0.2', 4, '0;0.5;0.75;1')}${A(212, 70, 300, 70, 'g')}${T(310, 76, '07 → 일곱 번째 문', { s: 12, c: 'g', w: 1 })}</g>`, M(380, 114, '"스카이라운지"는 번호가 아니라서 데스크에 물어봐야 합니다', { s: 12, c: 'n', w: 1 })], '번호의 앞부분과 뒷부분이 차례로 길을 알려 줍니다.', true)}`);
o += video({ t: '교재의 첫 그림도 전화망입니다', m: [[...L9, '7.1절 · 7.1.1절', 5, 'sharing의 첫째 까닭으로 <b>any-to-any connection</b>을 듭니다. 짝마다 길을 따로 두면 길의 수가 entity 수의 <b>제곱으로</b> 늘어난다. 그리고 Figure 7.1 "A simple telephone network"를 그립니다. Boston의 전화기들이 Boston의 switch에, Los Angeles의 전화기들이 Los Angeles의 switch에 이어지고, 두 switch 사이에 <b>multiplexed link</b> 하나가 있습니다. 함께 쓰는 것이 셋(두 switch와 link 하나)이라고 짚습니다.']],
 h: `<p><b>MIT 교재의 그림은 슬라이드 4의 그림에서 가운데를 link 하나로 줄인 것입니다.</b> 전화기, switch, 함께 쓰는 link. 교재는 이 그림으로 "왜 함께 쓰나"를 묻고(제곱), Keshav의 슬라이드는 같은 그림으로 "함께 쓰는 것들을 어떻게 얽나"를 답합니다(가운데는 다 잇고 가장자리는 모은다).</p>
<p>두 자료를 겹치면 "제곱"이 두 번 쓰인 것이 보입니다. 가장자리에서는 제곱이 감당할 수 없어 switch로 모읍니다(교재). 가운데에서는 모은 뒤의 수가 작아 제곱을 감당하고 다 잇습니다(슬라이드). 같은 셈이 수에 따라 반대의 답을 냅니다.</p>
<p>Kurose 강의 슬라이드 1.3에도 닮은 생각이 Internet의 얼개로 나옵니다. access ISP를 서로 다 이을 수 없어 global ISP로 모으는 "network of networks"입니다. 다만 그 가운데는 다 이어져 있지 않고 routing이 단순하지 않습니다. 번호가 길을 알려 주는 일은 두 강의의 전화망 설명에 나오지 않습니다.</p>`,
 basis: `MIT 교재 7.1절의 any-to-any connection과 7.1.1절의 Figure 7.1(${skp(5)})을 읽고 적었습니다. Kurose 1.3의 "network of networks"는 강의 슬라이드의 Internet structure 장들입니다. 영상은 보지 못했습니다.` });
o += lte([`전화망의 routing을 자세히. <a class="xlink to-neteng" href="ch11-routing.html#s11-2">🧭 11.2절 Telephone Network의 Routing</a>`, `번호에 있는 곳을 담기. <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-3">🧭 10.3절 Addressing과 Aggregation — 전화번호의 경우</a> · hierarchy. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절</a>`, `LTE의 망도 가장자리(eNB)를 가운데(MME, S-GW)로 모으는 얼개입니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절 Network 구조</a>`]);

/* ---------------- 2.3 ---------------- */
o += h2('s2-3', '2.3', 'End System — Sidetone과 Echo');
o += book(6, '슬라이드 6–9', `<p><b>End-systems (슬라이드 6).</b> transducer(목소리를 wire로 나르는 열쇠), dialer, ringer, switchhook.</p>
<p><b>Sidetone (슬라이드 7).</b> transmission circuit에 wire가 둘, reception circuit에도 둘이 듭니다. 그러면 central office에서 집마다 <b>4 wire</b>입니다. 더 잘할 수 있을까? <b>같은 한 쌍</b>을 보내고 받는 데 함께 씁니다. 내가 말하는 것은 cancel합니다. ergonomics를 위해 조금은 남깁니다. 이것이 <b>sidetone</b>이고, 피할 수 없기도 합니다.</p>
<p><b>Echo (슬라이드 8).</b> wire를 함께 쓰면 받은 신호가 다시 보내지기도 하고, 완전히 cancel되지 않습니다. 이것이 <b>echo</b>가 됩니다. 짧은 거리의 통화에서는 괜찮습니다. 긴 거리의 통화에는 <b>echo canceller</b>를 넣어야 하고 비쌉니다. <b>교훈: end-to-end delay를 되도록 짧게 유지하라.</b></p>
<p><b>Dialing (슬라이드 9).</b> pulse 방식은 digit마다 pulse를 보내고 central office가 모읍니다. tone 방식은 key를 누르면 <b>tone 한 쌍</b>이 digit 하나를 나타냅니다. Dual Tone Multifrequency(DTMF).</p>`);
o += why({ t: 'echo는 왜 긴 거리에서만 문제인가', q: '슬라이드 8에는 "(why?)"가 둘 있습니다. 함께 쓰는 wire가 왜 echo를 만드는가. 그리고 왜 긴 거리의 통화에만 echo canceller가 필요한가. 짧은 거리에서도 신호는 똑같이 새는데.',
 h: `<p>먼저 <b>왜 새는가</b>. 집까지의 wire는 한 쌍이라 양쪽의 목소리가 한 wire에 섞여 있습니다. 전화기와 교환기는 "wire 위의 신호에서 내가 보낸 것을 빼면 상대가 보낸 것"이라는 셈으로 둘을 가릅니다. 이 뺄셈이 정확하지 않습니다. 덜 뺀 만큼, 상대에게서 온 목소리의 조금이 내가 보내는 쪽에 섞여 <b>상대에게 되돌아갑니다</b>. 상대는 자기 목소리를 다시 듣습니다.</p>
<p>이제 <b>왜 거리인가</b>. 되돌아온 내 목소리가 언제 들리느냐가 다릅니다. 거리가 짧으면 몇 ms 뒤에 돌아옵니다. 전화기는 본디 내 목소리를 조금 들려주고 있으니(sidetone) 그것과 겹쳐 구별되지 않습니다. 오히려 자연스럽습니다. 거리가 길면 수십에서 수백 ms 뒤에 돌아옵니다. 그때는 내 말의 다음 음절 위에 앞 음절이 겹쳐 들립니다. 말하기가 어려워집니다. 같은 새는 양인데 <b>delay가 그것을 해로운 것으로 바꿉니다</b>. 2.4절의 숫자로 NY에서 SF까지 가는 데만 20 ms이고, 위성을 타면 250 ms입니다(2.6절).</p>
<p>슬라이드의 교훈("end-to-end delay를 되도록 짧게")이 여기에서 나옵니다. 사람의 대화는 delay에 민감하고, delay가 길어지면 다른 장치(비싼 echo canceller)로 메워야 합니다. 이 교훈이 2.1절의 circuit, 2.5절의 작은 sample 단위와 한 줄로 이어집니다. 전화망의 설계 전체가 delay를 줄이는 쪽으로 기울어 있습니다. 그리고 4장에서 ATM이 cell을 작게 잡은 까닭이 됩니다.</p>
<p>sidetone 쪽의 이야기는 반대입니다. 내 목소리를 완전히 지우면 전화기가 죽은 것처럼 느껴져 사람이 더 크게 말합니다. 그래서 일부러 조금 남깁니다. 완벽하게 지울 수 없다는 약점을 쓸모로 돌린 것입니다.</p>`,
 fig: fig(250, [T(20, 22, '되돌아온 내 목소리가 언제 들리나', { w: 1 }), T(20, 66, '짧은 거리', { s: 12, w: 1 }), `<rect x="130" y="50" width="200" height="24" rx="4" fill="${C.b}" fill-opacity="0.5"/>`, `<rect x="136" y="56" width="200" height="24" rx="4" fill="${C.r}" fill-opacity="0.35">${an('opacity', '0.2;1;0.2', 3)}</rect>`, T(360, 70, '몇 ms 뒤: 내 목소리와 겹쳐 구별되지 않음', { s: 11.5, c: 'g', w: 1 }), T(20, 146, '긴 거리', { s: 12, w: 1 }), `<rect x="130" y="130" width="200" height="24" rx="4" fill="${C.b}" fill-opacity="0.5"/>`, `<rect x="130" y="136" width="200" height="24" rx="4" fill="${C.r}" fill-opacity="0.35"><animate attributeName="x" values="130;290;290;130" keyTimes="0;0.4;0.9;1" dur="5s" repeatCount="indefinite"/></rect>`, T(510, 150, '수십–수백 ms 뒤:', { s: 11.5, c: 'r', w: 1 }), T(510, 166, '다음 말 위에 겹침', { s: 11.5, c: 'r', w: 1 }),
  `<rect x="130" y="196" width="16" height="12" fill="${C.b}" fill-opacity="0.5"/>`, T(152, 207, '내가 한 말', { s: 11 }), `<rect x="250" y="196" width="16" height="12" fill="${C.r}" fill-opacity="0.35"/>`, T(272, 207, '되돌아온 것 (echo)', { s: 11 }), M(380, 236, '"짧은 거리는 괜찮고 긴 거리는 echo canceller"는 슬라이드 8의 것이고, 까닭의 풀이는 이 노트의 것입니다', { s: 11, c: 'k' })], '아래 줄의 붉은 막대(echo)가 뒤로 밀려나 다음 말과 겹칩니다.', true),
 think: ['echo canceller는 무엇을 알아야 echo를 지울 수 있을까요? 방금 보낸 목소리와, 그것이 돌아오는 데 걸리는 시간을 생각해 보세요. 왜 비쌉니까?', 'tone 방식의 dialing이 tone 하나가 아니라 한 쌍을 쓰는 까닭은 무엇일까요? 사람의 목소리가 우연히 그 tone과 같아지는 경우를 생각해 보세요.'],
 basis: `4 wire와 한 쌍, cancel, sidetone은 ${sd(7)}에, echo와 echo canceller, delay의 교훈은 ${sd(8)}에, dialing은 ${sd(9)}에 있습니다. 두 "(why?)"의 답, sidetone이 echo를 가려 준다는 설명, ATM의 cell 크기로 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'wire 한 쌍을 아끼고 echo를 얻었다', lack: '<b>집까지의 wire</b>. central office에서 모든 집으로 가는 선은 수가 가장 많고 까는 값이 가장 큽니다', spare: '전화기와 교환기의 회로(내 목소리를 빼는 셈)', tech: '보내는 것과 받는 것을 wire 한 쌍에 함께 싣고, 양 끝에서 제가 보낸 것을 빼서 가릅니다.', ne: 2, paid: '<b>echo</b>. 뺄셈이 완전하지 않아 목소리가 되돌아가고, 긴 거리에서는 비싼 echo canceller로 메워야 합니다',
 g: [['lack', '집까지의 wire', 90, 45], ['spare', '끝의 회로', 60, 35], ['paid', 'echo와 그 처리', 5, 45]], note: '4 wire → 2 wire. 길이는 예시입니다.',
 h: '6.2절의 눈으로 보면 가장 수가 많은 곳(가입자 선)에서 아끼고, 그 값을 수가 적은 곳(긴 거리의 trunk에 다는 echo canceller)에서 치릅니다. 수가 많은 쪽을 싸게 하는 것은 2.6절의 link 값 이야기에서 다시 나옵니다.',
 basis: `4 wire를 한 쌍으로 줄인 것은 ${sd(7)}에, echo canceller가 비싸다는 것은 ${sd(8)}에 있습니다. 수가 많은 곳에서 아낀다는 풀이는 <b>이 노트의 것</b>입니다.` });
o += ana('복도의 울림', `<p>호텔 방에서 문을 열고 복도 끝의 친구와 이야기합니다. 복도가 짧으면 내 목소리의 울림이 바로 돌아와 내 말과 한 덩어리로 들립니다. 거슬리지 않습니다. 복도가 아주 길면 울림이 <b>반 박자 늦게</b> 돌아옵니다. 내가 다음 말을 하는데 앞의 말이 겹쳐 들립니다. 말이 꼬입니다. 울림의 크기는 같습니다. 달라진 것은 돌아오는 데 걸린 시간뿐입니다.</p>
${fig(120, [B(60, 36, 90, 40, 'b', ['나'], { s: 12 }), B(610, 36, 90, 40, 'k', ['복도 끝'], { s: 12 }), ln(150, 56, 610, 56, C.z, 2), dot('b', '150;610;150', '48;48;64', 4, '0;0.5;1', 6), M(380, 104, '멀수록 늦게 돌아오고, 늦을수록 거슬립니다', { s: 12, c: 'n', w: 1 })], '목소리(파란 점)가 복도 끝까지 갔다가 돌아옵니다.', true)}`);
o += novideo(`이 절의 내용(전화기의 부품, sidetone, echo, dialing)에 맞는 강의는 두 자료에서 찾지 못했습니다. Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장은 전화기의 안쪽을 다루지 않습니다. 맞닿는 것은 delay뿐입니다. MIT 교재 7.1절(${skp(3)})은 geostationary 위성을 거치면 propagation delay가 244 ms가 되고 이는 "computer만이 아니라 <b>사람이 알아챌</b> 만큼 큰 latency"라고 적습니다. 슬라이드 8의 교훈이 겨냥한 것이 그 사람입니다. 이 숫자는 2.4절과 2.6절의 🎬에서 다시 봅니다.`);
o += lte([`목소리의 delay를 짧게 유지하는 것은 LTE에서도 숙제입니다. VoLTE는 작고 규칙적인 packet을 늦지 않게 보내려고 무선 쪽에 장치를 둡니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-6">📡 무선 8.6절 VoIP를 위한 무선 최적화</a>`, `요구사항에 delay를 따로 적은 까닭. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-4">📡 무선 1.4절 LTE 요구사항</a>`, `보내는 것과 받는 것을 가르는 다른 방법들. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-5">🧭 7.5절 FDD와 TDD</a>`]);

/* ---------------- 2.4 ---------------- */
o += h2('s2-4', '2.4', 'Transmission ① — Link의 세 가지 성질');
o += book(10, '슬라이드 10', `<p><b>Transmission: link characteristics (슬라이드 10).</b></p>
<table>
  <tr><th>성질</th><th>슬라이드의 설명</th></tr>
  <tr><td><b>information carrying capacity (bandwidth)</b></td><td>information은 <b>symbol</b>로 보냅니다. 1 symbol ≥ 1 bit.</td></tr>
  <tr><td><b>propagation delay</b></td><td>전자기 신호가 반대쪽 끝에 닿는 데 걸리는 시간. fiber 안에서 빛은 <b>0.7c</b>로 가고 약 <b>8 microseconds/mile</b>입니다. NY에서 SF까지 20 ms, NY에서 London까지 27 ms.</td></tr>
  <tr><td><b>attenuation</b></td><td>거리에 따라 신호의 quality가 떨어지는 것. 긴 선에는 <b>regenerator</b>가 필요합니다. optical amplifier가 나왔습니다.</td></tr>
</table>`);
o += why({ t: '세 성질은 무엇이 다른가', q: 'link를 고를 때 보는 것이 셋입니다. 얼마나 많이 나르나, 얼마나 늦나, 얼마나 멀리 가나. 돈을 더 들이면 셋 다 좋아질 것 같습니다. 정말 그럴까?',
 h: `<p><b>둘은 돈으로 고칠 수 있고 하나는 고칠 수 없습니다.</b></p>
<p><b>bandwidth</b>는 기술이 올려 줍니다. 슬라이드의 "1 symbol ≥ 1 bit"가 그 길의 하나입니다. wire 위에 보내는 신호의 모양 하나(symbol)가 두 가지 가운데 하나이면 1 bit를 나르고, 네 가지 가운데 하나이면 2 bit를 나릅니다. 같은 선에 symbol을 보내는 빠르기는 그대로 두고 symbol 하나에 더 많은 bit를 실을 수 있습니다. 끝은 잡음이 정합니다(1.2절의 🎬).</p>
<p><b>attenuation</b>도 장치로 메웁니다. 신호가 약해지기 전에 중간에서 다시 만들어 줍니다(regenerator). 1.2절에서 본 digital의 힘이 여기에서 쓰입니다. 0과 1을 가려 깨끗하게 새로 만들 수 있으니 몇 번을 거쳐도 잡음이 쌓이지 않습니다. 슬라이드의 마지막 줄(optical amplifier)은 빛을 전기로 바꾸지 않고 빛인 채로 키우는 장치가 나왔다는 1997년의 소식입니다.</p>
<p><b>propagation delay</b>는 다릅니다. 빛의 속도가 정합니다. fiber 안에서 0.7c이고, 더 좋은 장비를 사도 줄지 않습니다. 줄이는 길은 거리를 줄이는 것뿐입니다. 슬라이드의 숫자를 확인하면 8 µs/mile에 NY–SF의 약 2,500 mile을 곱해 20 ms입니다(이 노트의 계산). 2.3절의 교훈과 겹쳐 보면, 긴 거리 통화에서 delay의 바닥은 이미 정해져 있고 설계자가 다룰 수 있는 것은 그 위에 더해지는 delay뿐입니다. 그래서 전화망은 switch와 multiplexer에서 delay를 더하지 않으려 애씁니다(2.5절의 1 byte buffer).</p>`,
 fig: fig(250, [T(20, 22, '세 성질과 그것을 고치는 길', { w: 1 }), B(40, 46, 200, 44, 'b', ['bandwidth', 'symbol에 bit를 더 싣는다'], { s: 11 }), B(280, 46, 200, 44, 'g', ['attenuation', '중간에서 다시 만든다'], { s: 11 }), B(520, 46, 200, 44, 'r', ['propagation delay', '고칠 수 없다 (빛의 속도)'], { s: 11 }),
  B(40, 140, 60, 34, 'k', ['NY'], { s: 11.5 }), B(660, 140, 60, 34, 'k', ['SF'], { s: 11.5 }), ln(100, 157, 660, 157, C.z, 3), ...[0, 1, 2].map(i => `<rect x="${226 + i * 140}" y="145" width="28" height="24" rx="4" fill="none" stroke="${C.g}" stroke-width="2"/>`), M(380, 194, 'regenerator (초록)', { s: 11, c: 'g', w: 1 }), `<circle r="7" fill="${C.r}"><animateMotion dur="4s" repeatCount="indefinite" path="M 100 157 L 660 157"/></circle>`, M(380, 136, '20 ms', { s: 12, c: 'r', w: 1 }),
  M(380, 232, '0.7c, 8 µs/mile, 20 ms, regenerator는 슬라이드 10의 것이고, 고칠 수 있는지로 가른 것은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '붉은 점(신호)이 NY에서 SF까지 가는 동안 regenerator를 지납니다. 가는 시간은 줄일 수 없습니다.', true),
 think: ['1 symbol이 4 bit를 나르려면 symbol의 모양이 몇 가지여야 합니까? 모양이 많아질수록 무엇이 어려워집니까?', 'NY–London이 27 ms라면 왕복은 54 ms입니다. 2.3절의 echo가 거슬리기 시작하는 delay와 견줘 보세요.'],
 basis: `세 성질과 숫자는 ${sd(10)}에 있습니다. symbol과 bit의 풀이, regenerator를 1.2절과 이은 것, 2,500 mile의 계산, 고칠 수 있는지로 가른 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('긴 복도는 뛰어도 길다', `<p>호텔을 고칠 때 복도를 <b>넓히는</b> 것은 돈으로 됩니다(bandwidth). 긴 복도 중간에 <b>안내판</b>을 다시 세워 길을 잃지 않게 하는 것도 됩니다(regenerator). 그러나 복도의 <b>길이</b>는 건물이 정합니다. 끝 방까지 가는 시간은 아무리 좋은 양탄자를 깔아도 줄지 않습니다. 줄이려면 방을 가까이 옮겨야 합니다.</p>
${fig(120, [ln(80, 60, 680, 60, C.z, 10), ...[0, 1, 2].map(i => `<rect x="${220 + i * 150}" y="40" width="20" height="14" fill="${C.g}"/>`), `<circle r="7" fill="${C.r}"><animateMotion dur="5s" repeatCount="indefinite" path="M 80 60 L 680 60"/></circle>`, M(380, 100, '넓히고 안내판을 세울 수는 있어도, 길이는 그대로입니다', { s: 12, c: 'n', w: 1 })], '붉은 점이 복도 끝까지 가는 데 걸리는 시간은 같습니다.', true)}`);
o += video({ t: '같은 숫자, 20 ms', m: [[...L9, '7.1절', 4, '물리의 성질 셋을 듭니다. ① <b>빛의 속도는 유한하다</b>. Boston에서 Los Angeles까지 2,600 mile에 <b>약 20 ms</b>. 두 도시를 가까이 옮기지 않고는 피할 수 없다. 같은 방 안의 두 computer는 10 ns라, network는 일곱 자리에 걸친 delay를 받아들여야 한다. ② 환경이 험하다. ③ <b>bandwidth는 한정</b>되어 있다. 신호는 multilevel일 수 있어 data rate가 signaling rate보다 클 수 있지만 잡음이 level을 가리는 능력을 제한한다.']],
 k: [[...K14, 'delay의 넷째 원인으로 <b>propagation delay</b>를 식으로 적습니다. d<sub>prop</sub> = d/s. d는 link의 길이, s는 propagation speed(약 2×10<sup>8</sup> m/sec). transmission delay(L/R)와 "아주 다르다"고 짚습니다.']],
 h: `<p><b>슬라이드 10과 MIT 교재 7.1절이 거의 같은 표입니다.</b> 숫자까지 겹칩니다. Keshav의 NY–SF 20 ms와 교재의 Boston–LA 20 ms. 슬라이드의 "1 symbol ≥ 1 bit"가 교재의 "data rate가 signaling rate보다 클 수 있다"입니다. 차이는 셋째 칸입니다. 슬라이드는 <b>attenuation</b>을 들고 교재는 <b>험한 환경</b>(잡음의 burst, cable을 끊는 굴착기)을 듭니다. 전화망의 눈은 신호가 약해지는 것을 보고, computer network의 눈은 bit가 깨지고 link가 끊기는 것을 봅니다.</p>
<p>Kurose의 d/s에 숫자를 넣으면 슬라이드와 맞습니다. 2×10<sup>8</sup> m/s는 빛의 속도의 약 0.67배이고(슬라이드의 0.7c), 1 mile(약 1,609 m)에 약 8 µs입니다(이 노트의 계산).</p>
<p>교재가 덧붙인 "일곱 자리"가 이 절의 🤔에 한 줄을 보탭니다. propagation delay는 고칠 수 없을 뿐 아니라 <b>쓰는 곳마다 천만 배가 다릅니다</b>. 같은 protocol이 10 ns의 방 안에서도, 244 ms의 위성 link에서도 돌아야 합니다. 12.8절에서 timeout 값을 고정하지 못하고 재서 정한 까닭입니다.</p>`,
 basis: `MIT 교재 7.1절(${skp(4)})의 세 물리적 성질과 Kurose 강의 슬라이드 1.4의 propagation delay 장을 읽고 적었습니다. 0.67배와 8 µs의 셈은 <b>이 노트의 계산</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`무선에서도 propagation delay는 고칠 수 없어 그것에 맞춥니다. UE는 eNB까지의 거리만큼 미리 보내도록 timing advance를 받습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-10">📡 무선 6.10절 Time Alignment</a>`, `delay가 쓰는 곳마다 달라 timeout을 재서 정하기. <a class="xlink to-neteng" href="ch12-error-control.html#s12-8">🧭 12.8절</a>`]);

/* ---------------- 2.5 ---------------- */
o += h2('s2-5', '2.5', 'Transmission ② — Multiplexing과 64 Kbps');
o += book(11, '슬라이드 11–13', `<p><b>Multiplexing (슬라이드 11).</b> central office 사이의 <b>trunk</b>는 수백의 대화를 나릅니다. 굵은 다발을 깔 수는 없으니 같은 wire에 여러 call을 보냅니다.</p>
<ul>
  <li><b>analog multiplexing</b>: call을 3.4 KHz로 bandlimit하고 더 넓은 trunk 위로 frequency shift합니다. <b>obsolete</b>.</li>
  <li><b>digital multiplexing</b>: 먼저 voice를 sample로 바꿉니다. 1 sample = voice 8 bit. 8000 samples/sec이므로 <b>call = 64 Kbps</b>.</li>
</ul>
<p><b>Digital multiplexing (슬라이드 12).</b></p>
<ul>
  <li>sample을 어떻게 고르나? <b>256 quantization level</b>. <b>logarithmically spaced</b>(why?). sample의 값 = 가장 가까운 level의 크기. level을 고르는 방법은 둘(mu law와 A law).</li>
  <li><b>time division multiplexing</b>: trunk는 input보다 빠른 bit rate로 나릅니다. input stream이 n개이고 저마다 <b>1 byte buffer</b>가 있습니다. output은 sample을 번갈아 싣습니다(interleave). sample 하나가 도착하는 시간 안에 모든 input을 serve해야 하므로 <b>output은 input보다 n배 빠릅니다</b>. <b>overhead bit</b>가 frame의 끝을 표시합니다(why?).</li>
</ul>
<p><b>Multiplexing의 표준 (슬라이드 13).</b> 묶은 trunk를 다시 묶을 수 있습니다. 표준이 필요합니다(why?). 미국과 일본의 표준이 <b>Digital Signaling hierarchy (DS)</b>입니다.</p>
<table>
  <tr><th>Digital Signal</th><th>앞 level의 circuit 수</th><th>voice circuit 수</th><th>Bandwidth</th></tr>
  <tr><td>DS0</td><td></td><td>1</td><td>64 Kbps</td></tr>
  <tr><td>DS1</td><td>24</td><td>24</td><td>1.544 Mbps</td></tr>
  <tr><td>DS2</td><td>4</td><td>96</td><td>6.312 Mbps</td></tr>
  <tr><td>DS3</td><td>7</td><td>672</td><td>44.736 Mbps</td></tr>
</table>`);
o += why({ t: '자리가 곧 주소', q: 'trunk에 24통화의 sample이 섞여 흐릅니다. sample에는 "나는 몇 번 통화의 것"이라는 꼬리표가 없습니다. 8 bit가 모두 목소리입니다. 받는 쪽은 어느 byte가 누구의 것인지 어떻게 알까? 그리고 슬라이드의 "(why?)" 셋의 답은?',
 h: `<p><b>순서가 알려 줍니다.</b> multiplexer는 input을 늘 같은 순서로 돕니다. 1번, 2번, ..., 24번, 다시 1번. 그러니 받는 쪽은 "frame의 세 번째 byte는 3번 통화"라고 압니다. 주소를 적지 않고 <b>자리로</b> 가립니다. 8.2절에서 본 원리입니다. header가 한 bit도 들지 않습니다. 대신 3번 통화가 말이 없어도 세 번째 자리는 빈 채로 지나갑니다. 2.1절의 "노는 자원"이 눈에 보이는 꼴입니다.</p>
<p>이것으로 <b>overhead bit의 까닭</b>이 나옵니다. 자리로 가리려면 받는 쪽이 "어디가 첫 번째 자리인지"를 알아야 합니다. bit가 끊임없이 흘러오는데 한 bit만 밀려 세어도 모든 통화가 뒤섞입니다. 그래서 frame마다 표시 bit를 하나 넣어 경계를 알립니다. DS1의 숫자가 그것을 보여 줍니다. 24 × 8 = 192 bit에 표시 1 bit를 더해 193 bit, 1초에 8000 frame이면 1.544 Mbps(이 노트의 계산). 24 × 64 Kbps = 1.536 Mbps보다 8 Kbps가 많은데 그것이 표시 bit입니다.</p>
<p><b>왜 logarithmic인가.</b> 256 단계를 고르게 나누면 작은 소리와 큰 소리가 같은 크기의 오차를 얻습니다. 큰 소리에서는 티가 나지 않지만 작은 소리에서는 오차가 소리만큼 커집니다. 사람의 귀는 소리의 크기를 비율로 느낍니다. 그래서 작은 쪽은 촘촘히, 큰 쪽은 성기게 나눕니다. 같은 8 bit로 속삭임과 외침을 모두 담습니다. 6.6절의 "흔하고 중요한 곳에 자원을 몰기"입니다.</p>
<p><b>왜 표준인가.</b> 묶음을 다시 묶으려면 양쪽 장비가 "몇 개를, 어떤 순서로, 어떤 표시와 함께" 묶는지를 똑같이 알아야 합니다. 그리고 trunk는 회사와 나라를 건넙니다. 15.2절이 이 hierarchy의 뒷이야기(시계가 조금씩 달라 생기는 일)를 봅니다.</p>`,
 fig: fig(270, [T(20, 22, 'time division multiplexing: 자리가 곧 주소', { w: 1 }), ...[0, 1, 2, 3].map(i => `${T(30, 62 + i * 34, 'input ' + (i + 1), { s: 11, c: ['b', 'o', 'g', 'p'][i], w: 1 })}<rect x="100" y="${48 + i * 34}" width="28" height="20" rx="3" fill="${C[['b', 'o', 'g', 'p'][i]]}" fill-opacity="${i === 2 ? 0.1 : 0.6}" stroke="${C[['b', 'o', 'g', 'p'][i]]}"/>${ln(128, 58 + i * 34, 250, 110, C.z, 1.2)}`), T(100, 196, '1 byte buffer', { s: 10.5, c: 'k' }), T(190, 196, '(3번은 말이 없음)', { s: 10.5, c: 'g' }), B(250, 88, 70, 44, 'k', ['MUX'], { s: 11.5 }), ln(320, 110, 720, 110, C.z, 2),
  `<g><animateTransform attributeName="transform" type="translate" values="0 0;140 0" dur="4s" repeatCount="indefinite"/>${[0, 1, 2].map(f => `<rect x="${330 + f * 140}" y="98" width="8" height="24" fill="${C.r}"/>${[0, 1, 2, 3].map(i => `<rect x="${340 + f * 140 + i * 30}" y="98" width="28" height="24" fill="${C[['b', 'o', 'g', 'p'][i]]}" fill-opacity="${i === 2 ? 0.1 : 0.6}" stroke="${C[['b', 'o', 'g', 'p'][i]]}"/>`).join('')}`).join('')}</g>`,
  T(340, 152, '붉은 칸: overhead bit (frame의 경계)', { s: 11.5, c: 'r', w: 1 }), T(340, 172, '세 번째 자리는 3번의 것. 비어도 지나간다', { s: 11.5, c: 'g', w: 1 }), T(340, 192, 'output은 input보다 n배 빠르다', { s: 11.5, c: 'n', w: 1 }), M(380, 250, 'n개의 input, 1 byte buffer, interleave, overhead bit는 슬라이드 12의 것이고 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], 'frame이 오른쪽으로 흘러갑니다. 자리의 색이 늘 같은 순서입니다.', true),
 think: ['buffer가 왜 1 byte뿐입니까? 더 크게 하면 무엇이 좋아지고 무엇이 나빠집니까? 2.3절의 교훈을 떠올려 보세요.', 'DS2는 DS1 넷인데 4 × 1.544 = 6.176 Mbps가 아니라 6.312 Mbps입니다. 남는 136 Kbps는 무엇에 쓰일까요? (15.2절)'],
 basis: `multiplexing의 두 방식과 64 Kbps는 ${sd(11)}에, quantization과 TDM은 ${sd(12)}에, DS hierarchy의 표는 ${sd(13)}에 있습니다. 세 "(why?)"의 답, 193 bit의 계산, 자리가 주소라는 풀이는 <b>이 노트의 풀이와 계산</b>입니다.` });
o += trade({ t: '비어 가는 자리를 내주고 header와 delay를 없앤다', lack: '<b>delay와 header의 몫</b>. sample 하나는 8 bit뿐이라 주소를 붙이면 주소가 짐보다 커지고, 모아서 보내면 늦습니다', spare: 'trunk의 용량(통화가 모두 같은 rate라 자리를 미리 나눌 수 있음)', tech: 'time division multiplexing. input을 늘 같은 순서로 돌며 1 byte씩 싣습니다. 자리가 주소입니다.', ne: 2, paid: '<b>말이 없는 통화의 빈 자리</b>, 그리고 양 끝이 frame의 경계와 시계를 맞춰야 하는 일(overhead bit, 표준)',
 g: [['lack', 'sample마다의 header', 80, 2], ['spare', 'trunk의 용량', 70, 35], ['paid', '빈 자리 · 맞춤', 5, 45]], note: '주소를 붙여 보내기 → 자리로 가리기. 길이는 예시입니다.',
 h: '8.2절이 본 multiplexor의 원리입니다. 2.10절에서 이 선택의 값이 드러납니다. data는 고르게 오지 않는데 TSI는 input을 건너뛸 수 없습니다. 4장의 ATM은 header를 다시 붙이되 작게 하는 길을 갑니다.',
 basis: `1 byte buffer, interleave, n배 빠른 output, overhead bit는 ${sd(12)}에 있습니다. header가 없다는 것과 빈 자리가 값이라는 것은 <b>이 노트의 풀이</b>이고 8.2절에 기댑니다.` });
o += ana('회전문의 칸', `<p>호텔의 <b>회전문</b>에는 칸이 넷 있고 늘 같은 빠르기로 돕니다. 네 줄의 손님이 저마다 제 칸을 씁니다. 1번 줄은 늘 첫 칸. 문은 누가 어느 줄에서 왔는지 묻지 않습니다. 칸이 알려 주니까요. 3번 줄에 사람이 없으면 그 칸은 빈 채로 돕니다. 다른 줄에 사람이 밀려 있어도 그 칸에 태울 수 없습니다. 그리고 문에는 <b>표시</b>가 하나 있어야 합니다. 어느 칸이 첫 칸인지 밖에서 알 수 있게.</p>
${fig(140, [`<g><animateTransform attributeName="transform" type="rotate" from="0 380 66" to="360 380 66" dur="6s" repeatCount="indefinite"/><circle cx="380" cy="66" r="46" fill="none" stroke="${C.k}" stroke-width="2"/>${ln(334, 66, 426, 66, C.k, 2)}${ln(380, 20, 380, 112, C.k, 2)}<circle cx="400" cy="46" r="8" fill="${C.b}"/><circle cx="400" cy="86" r="8" fill="${C.o}"/><circle cx="360" cy="46" r="8" fill="${C.p}"/><rect x="376" y="16" width="8" height="8" fill="${C.r}"/></g>`, T(450, 60, '세 칸에는 손님, 한 칸은 빈 채로', { s: 12, c: 'n', w: 1 }), T(450, 80, '붉은 표시: 첫 칸', { s: 12, c: 'r', w: 1 })], '회전문이 같은 빠르기로 돕니다. 한 칸은 비어 있습니다.', true)}`);
o += video({ t: '703통화, 그리고 704번째', m: [[...L9, '7.1.1절', 6, '전화망의 multiplexing을 <b>isochronous</b>(같은 간격) 통신이라 부르고 숫자로 풉니다. 전화가 64 kbps이고 link가 45 Mbps이면, 한 통화의 <b>8 bit frame</b>이 5,624 bit time마다, 곧 <b>125 µs마다</b> 지나가 초당 8,000 frame이 됩니다. 그 사이에 다른 frame 702개의 자리가 있어 link는 <b>703통화</b>까지 나릅니다. 704번째는 "network busy"를 듣습니다. 이를 <b>hard-edged</b>라고 부릅니다. 703까지는 아무 저항이 없고 704번째는 딱 잘라 거절합니다.'], ],
 k: [[...K13, 'circuit switching의 두 방식을 그림으로 견줍니다. <b>FDM</b>: frequency를 좁은 band로 나눠 call마다 band 하나. <b>TDM</b>: 시간을 slot으로 나눠 call마다 주기적인 slot. 제 slot 동안에는 (넓은) band 전체의 rate로 보냅니다.']],
 h: `<p><b>MIT 교재의 숫자가 슬라이드의 표와 맞물립니다.</b> 교재의 45 Mbps link가 슬라이드의 DS3(44.736 Mbps)입니다. 다만 통화 수가 다릅니다. 교재는 703, 슬라이드는 672. 교재는 45 Mbps를 64 Kbps로 그냥 나눴고, 슬라이드의 DS3는 hierarchy를 거치며 level마다 overhead를 치렀습니다(24 × 4 × 7 = 672). 차이가 묶는 값입니다(이 견줌은 이 노트의 계산).</p>
<p>교재의 <b>hard-edged</b>라는 낱말이 2.1절의 "받아들여진 call은 끝까지 간다"의 다른 쪽을 보여 줍니다. 703번째까지는 서로를 전혀 느끼지 못합니다. 사람이 늘어도 느려지지 않습니다. 그러다 한 사람이 더 오면 그 사람만 완전히 막힙니다. packet network는 반대입니다. 거절은 없고 모두가 조금씩 느려집니다.</p>
<p>Kurose의 FDM과 TDM이 슬라이드 11의 analog multiplexing과 digital multiplexing입니다. 슬라이드는 앞의 것을 "obsolete"라고 한 줄로 끝냈는데, 그것은 trunk의 이야기입니다. frequency로 나누는 것 자체는 무선에서 그대로 살아 있습니다(7.4절).</p>`,
 basis: `MIT 교재 7.1.1절(${skp(6)})의 isochronous 문단과 Kurose 강의 슬라이드 1.3의 "Circuit switching: FDM and TDM" 장을 읽고 적었습니다. 703과 672의 견줌은 <b>이 노트의 계산</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`multiplexor의 원리(자리가 주소). <a class="xlink to-neteng" href="ch08-switching.html#s8-2">🧭 8.2절</a> · hierarchy의 뒷이야기. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-2">🧭 15.2절 Digital Hierarchy와 Plesiochrony</a>`, `무선에서 나누는 법. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-4">🧭 7.4절 FDMA, TDMA, CDMA</a>`, `LTE의 목소리는 64 Kbps의 sample이 아니라 codec으로 줄인 frame을 20 ms마다 packet으로 보냅니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-6">📡 무선 8.6절</a>`, `LTE의 MAC은 자리로 가리지 않고 subheader로 가립니다. 한 PDU에 누구의 것이 얼마나 들었는지를 적습니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-11">📡 무선 6.11절 MAC PDU 형식</a>`]);
export const PA = o;
