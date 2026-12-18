import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K11 = ['1.1', 'What is the Internet?', ['74sEFYBBRAY']], K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']], K17 = ['1.7', 'History', ['l4q8iuqbuiQ']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];

/* ---------------- 1.1 ---------------- */
o += h2('s1-1', '1.1', 'Information Economy — Atom에서 Information으로');
o += book(2, '슬라이드 2', `<p><b>Introduction (슬라이드 2).</b></p>
<ul>
  <li>오늘의 경제는 <b>atom</b>을 만들고(manufacturing), 나르고(distributing), 파는(retailing) 일입니다.</li>
  <li>그러나 publishing, banking, film making 같은 것도 있습니다. 이들의 주된 "product"는 <b>information을 만들고 퍼뜨리는 것</b>입니다. "information economy"의 한 부분입니다.</li>
  <li>앞날의 경제는 information이 이끌 것 같습니다. 예: smart shoes, 식료품에 붙은 wireless tag.</li>
</ul>`);
o += why({ t: 'network 책이 왜 경제 이야기로 시작하나', q: 'network를 가르치는 책의 첫 슬라이드에 bit도 packet도 없습니다. 공장과 은행과 영화가 나옵니다. 왜 여기에서 시작할까?',
 h: `<p><b>network가 무엇을 위한 것인지</b>를 먼저 정해야 뒤의 모든 결정을 잴 수 있기 때문입니다. 이 책은 제목대로 engineering의 눈으로 network를 봅니다. engineering은 "무엇이 좋은 설계인가"를 물어야 하고, 그 물음은 쓰임새 없이는 답할 수 없습니다. 6장에서 본 대로 설계는 자원과 제약 사이의 맞바꿈인데, 무엇을 얻으려고 맞바꾸는지가 빠져 있으면 맞바꿈을 고를 수 없습니다.</p>
<p>슬라이드의 답은 이렇습니다. 은행과 출판사와 영화사가 파는 것은 종이나 필름이 아니라 그 위에 실린 <b>information</b>입니다. 그런 산업이 경제의 큰 몫이 되어 가고, information을 나르는 일이 물건을 나르는 일만큼 중요해집니다. network는 그 나르는 일을 하는 기계입니다. 그러니 좋은 network는 information을 <b>많이, 어디로나, 싸게</b> 나르는 network입니다(슬라이드 5가 이 말을 그대로 적습니다. 1.3절).</p>
<p>마지막 줄의 예(smart shoes, 식료품의 wireless tag)는 1997년의 내다봄입니다. 사람이 아니라 <b>물건이</b> information을 만들어 보내는 세상입니다. 이 한 줄이 뒤의 설계에 숙제를 냅니다. 이어지는 것의 수가 사람의 수를 넘어서면 주소가 모자라고(10장), 작고 드문 data를 보내는 것들이 한 매체를 나눠 써야 합니다(7장).</p>`,
 fig: fig(240, [T(20, 22, '파는 것이 무엇인가', { w: 1 }), B(40, 50, 200, 50, 'k', ['atom의 경제', '만들고 · 나르고 · 판다'], { s: 11.5 }), B(40, 130, 200, 50, 'b', ['information의 경제', '만들고 · 퍼뜨린다'], { s: 11.5 }), ...['자동차', '옷', '식료품'].map((t, i) => B(290 + i * 150, 56, 120, 36, 'k', [t], { s: 11.5 })), ...['publishing', 'banking', 'film making'].map((t, i) => `<g>${an('opacity', '0.35;1;0.35', 3, `0;${0.2 + i * 0.25};1`)}${B(290 + i * 150, 136, 120, 36, 'b', [t], { s: 11.5 })}</g>`), `<g>${an('opacity', '0.2;1;0.2', 3)}${A(140, 104, 140, 126, 'b')}</g>`, M(380, 212, '아래 줄의 "product"는 종이나 필름이 아니라 그 위의 information입니다 (슬라이드 2)', { s: 12, c: 'n', w: 1 })], 'information을 파는 세 산업이 차례로 밝아집니다.', true),
 think: ['은행이 파는 것이 information이라면 지폐는 무엇입니까? 계좌의 숫자와 지폐 가운데 어느 쪽이 "돈"에 더 가까운지 생각해 보세요.', 'smart shoes와 wireless tag는 사람이 쓰는 computer와 무엇이 다릅니까? 보내는 data의 양, 보내는 때, 전원, 수를 견줘 보세요.'],
 basis: `세 항목은 ${sd(2)}에 있습니다. engineering은 쓰임새를 먼저 정해야 한다는 설명, 마지막 줄을 주소와 multiple access의 숙제로 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('악보를 파는 가게, 음반을 파는 가게', `<p>동네에 가게가 둘 있습니다. 한 곳은 <b>악기</b>를 팝니다. 나무와 쇠로 된 물건이고, 하나를 팔면 하나가 줄어듭니다. 다른 곳은 <b>노래</b>를 팝니다. 겉으로는 음반이라는 물건을 건네지만 손님이 사 가는 것은 플라스틱이 아니라 그 안의 노래입니다. 노래는 팔아도 줄지 않습니다. 두 번째 가게가 늘어나는 것이 information economy입니다.</p>
${fig(130, [B(80, 36, 220, 50, 'k', ['악기 가게', '팔면 하나가 줄어든다'], { s: 12 }), B(460, 36, 220, 50, 'b', ['노래 가게', '팔아도 줄지 않는다'], { s: 12 }), ...[0, 1, 2].map(i => `<circle cx="${520 + i * 50}" cy="106" r="8" fill="${C.b}">${an('opacity', '0;1;1', 4, `0;${0.2 + i * 0.25};1`)}</circle>`), `<circle cx="190" cy="106" r="8" fill="${C.k}">${an('opacity', '1;0;0', 4, '0;0.5;1')}</circle>`], '왼쪽의 점은 사라지고 오른쪽의 점은 늘어납니다.', true)}`);
o += video({ t: '같은 곳을 다른 문으로 들어가기', k: [[...K11, 'Internet을 두 눈으로 봅니다. <b>"nuts and bolts" view</b>: 수십억의 host(end system), packet switch, communication link, 그리고 그것을 묶은 network들. <b>"services" view</b>: application에게 service를 주는 infrastructure. Web, streaming video, 화상 회의, email, game, e-commerce, social media, 이어진 가전.']],
 m: [[...L9, '7장 Overview', 2, 'network를 "여러 entity를 서로 잇는 communication system"이라고 느슨하게 정의하고, 기본 abstraction은 여전히 SEND(message)와 RECEIVE(message)라고 적습니다. 그리고 network를 그 자체로 깊이 파지 않고 <b>system의 부품</b>으로, 그리고 system 문제의 사례로 다루겠다고 밝힙니다.']],
 h: `<p><b>세 자료가 같은 과목을 서로 다른 문으로 엽니다.</b> Keshav는 <b>경제</b>에서 들어갑니다. 누가 왜 이것을 사는가. Kurose는 <b>눈앞의 물건</b>에서 들어갑니다. Internet은 무엇으로 되어 있고 무엇을 해 주는가. MIT는 <b>system</b>에서 들어갑니다. computer system의 한 부품으로서 network는 어떤 성질을 가졌는가.</p>
<p>Kurose의 "services view"가 Keshav의 슬라이드 2와 가장 가깝습니다. 둘 다 network를 쓰는 쪽에서 봅니다. 차이는 23년입니다. Keshav가 앞날의 예로 든 "wireless tag가 붙은 식료품"이 Kurose의 슬라이드에는 지금 있는 것으로 나옵니다. Internet에 이어진 냉장고, 토스터, 침대 매트리스, 심박 조율기가 한 장을 채웁니다.</p>
<p>문이 다르면 책의 순서가 달라집니다. Kurose는 눈앞의 것에서 시작하니 application부터 내려갑니다(top-down). MIT는 부품의 성질에서 시작하니 delay, loss, 중복 같은 성질을 먼저 늘어놓고 층을 나중에 세웁니다. Keshav는 쓰임새에서 시작하니 먼저 세 network를 통째로 보이고(2–4장) 그 뒤에 원리를 하나씩 뗍니다(6–14장).</p>`,
 basis: `Kurose 강의 슬라이드 1.1의 "nuts and bolts view", "services view", "Fun Internet-connected devices" 장과 MIT 교재 7장 Overview(${skp(2)})를 읽고 적었습니다. 세 자료의 순서를 견준 것은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`LTE가 무엇을 위해 만들어졌는지(요구사항)를 먼저 적고 구조로 가는 것도 같은 순서입니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-4">📡 무선 1.4절 LTE 요구사항</a> · <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-3">📡 무선 1.3절 시장 동향</a>`, `설계는 자원과 제약 사이의 맞바꿈이라는 것. <a class="xlink to-neteng" href="ch06-system-design.html#s6-2">🧭 6.2절</a>`, `물건이 많아질 때의 주소. <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-6">🧭 10.6절 DHCP, IPv6, ATM의 Address</a> · 한 매체를 나눠 쓰기. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-4">🧭 7.4절</a>`]);

/* ---------------- 1.2 ---------------- */
o += h2('s1-2', '1.2', 'Information — Atom으로 담기와 Bit로 담기');
o += book(3, '슬라이드 3–4', `<p><b>Information (슬라이드 3).</b></p>
<ul>
  <li>information은 <b>knowledge의 representation</b>입니다. 노래를 아는 것(knowledge)과 그 노래를 담은 것(representation)은 다릅니다.</li>
  <li>담는 방법은 둘입니다. <b>analog (atoms)</b>와 <b>digital (bits)</b>.</li>
  <li><b>digital이 낫습니다</b>. computer가 digital information을 다룹니다. <b>한없이 복제</b>할 수 있습니다. network가 bit를 효율적으로 나릅니다.</li>
</ul>
<p><b>Information as atoms (슬라이드 4).</b></p>
<ul>
  <li>atom으로 담긴 information은 흔합니다. books, bills, CDs.</li>
  <li>information을 bit로 담으면 더 잘할 수 있습니다. 이것이 <b>Digital Revolution</b>의 핵심입니다. atom으로 된 information을 bit로 된 information으로 바꾸고, atom 대신 bit를 network로 나릅니다. "<b>let bits be bits!</b>"</li>
  <li>(어느 산업이 영향을 받을까?)</li>
</ul>`);
o += why({ t: '왜 bit가 더 나은가', q: 'LP 음반도 노래를 담고, 종이책도 글을 담습니다. 잘 쓰여 왔습니다. 슬라이드는 "digital is better"라고 잘라 말하고 까닭 셋을 듭니다. 셋이 서로 다른 까닭일까, 한 까닭의 세 얼굴일까?',
 h: `<p>뿌리는 하나입니다. <b>bit는 담긴 물건에서 떨어져 나올 수 있습니다.</b> LP의 노래는 홈의 굴곡 그 자체입니다. 노래를 옮기려면 판을 옮겨야 하고, 베끼면 굴곡이 조금 뭉개집니다. 베낀 것을 다시 베끼면 더 뭉개집니다. 반면 bit는 0 아니면 1입니다. 받는 쪽은 "이것이 0에 가까운가 1에 가까운가"만 가리면 되고, 가린 뒤에는 깨끗한 0과 1을 <b>새로 만들어</b> 내보냅니다. 오는 길에 낀 잡음은 그 자리에서 버려집니다. 그래서 천 번을 베껴도 첫 것과 같습니다. 슬라이드의 "infinitely replicable"입니다.</p>
<p>나머지 둘이 여기에서 나옵니다. 깨끗하게 다시 만들 수 있으니 <b>멀리 보낼 수 있습니다</b>. 중간마다 다시 만들면 됩니다("networks can move bits efficiently"). 그리고 0과 1만 다루면 되니 <b>하나의 기계가 모든 종류를 다룹니다</b>. 노래이든 글이든 돈이든 bit가 되고 나면 같은 computer가 고치고 같은 network가 나릅니다("computers manipulate digital information"). analog에서는 노래를 나르는 기계와 그림을 나르는 기계가 달랐습니다.</p>
<p>"let bits be bits!"는 이 떨어짐을 끝까지 밀라는 말입니다. CD는 information을 bit로 담았지만 그 bit를 다시 플라스틱 원반에 찍어 트럭으로 날랐습니다. bit를 atom에 도로 묶은 것입니다. bit를 bit인 채로 network에 실으면 나르는 값이 거의 사라집니다. 슬라이드의 마지막 줄(어느 산업이 영향을 받을까)의 답은 "atom에 묶인 information을 팔던 모든 산업"입니다(이 답은 이 노트의 풀이).</p>`,
 fig: fig(260, [T(20, 22, '다섯 번을 거쳐 보낼 때', { w: 1 }), T(20, 62, 'analog', { s: 12, c: 'o', w: 1 }), ...[0, 1, 2, 3, 4].map(i => `<path d="M ${110 + i * 128} 70 q 12 ${-22 + i * 3} 24 0 t 24 0 t 24 0 t 24 0" fill="none" stroke="${C.o}" stroke-width="2"/>${i ? `<path d="M ${110 + i * 128} 70 ${Array.from({ length: 12 }, (_, k) => `l 8 ${((k * 7 + i * 3) % 5 - 2) * i * 1.6}`).join(' ')}" fill="none" stroke="${C.r}" stroke-width="1.2" opacity="0.8">${an('opacity', '0.2;0.9;0.2', 2 + i * 0.3)}</path>` : ''}`), T(110, 108, '잡음이 길마다 쌓입니다', { s: 11.5, c: 'r', w: 1 }),
  T(20, 162, 'digital', { s: 12, c: 'b', w: 1 }), ...[0, 1, 2, 3, 4].map(i => `<path d="M ${110 + i * 128} 170 h 16 v -24 h 16 v 24 h 16 v -24 h 32 v 24 h 16" fill="none" stroke="${C.b}" stroke-width="2"/>${i < 4 ? `<rect x="${212 + i * 128}" y="140" width="20" height="36" rx="3" fill="none" stroke="${C.g}" stroke-width="2">${an('stroke-opacity', '0.3;1;0.3', 2.5, undefined)}</rect>` : ''}`), T(110, 206, '초록 상자: 0인지 1인지 가린 뒤 새로 만들어 보냄. 잡음이 그 자리에서 버려집니다', { s: 11.5, c: 'g', w: 1 }),
  M(380, 244, '"infinitely replicable"은 슬라이드 3의 말이고, 그림과 까닭의 풀이는 이 노트의 것입니다', { s: 11, c: 'k' })], '위에서는 붉은 잡음이 갈수록 커지고, 아래에서는 초록 상자마다 깨끗한 모양이 다시 만들어집니다.', true),
 think: ['digital도 잡음이 아주 크면 0을 1로 잘못 가립니다. 그때는 어떻게 됩니까? 12장의 error detection이 왜 digital에서만 가능한지 생각해 보세요.', '노래를 bit로 바꿀 때 잃는 것은 없습니까? 얼마나 자주 재고(sampling) 몇 단계로 적느냐(quantization)에 따라 무엇이 달라집니까?'],
 basis: `knowledge와 representation, analog와 digital, digital이 나은 세 까닭은 ${sd(3)}에, Digital Revolution과 "let bits be bits"는 ${sd(4)}에 있습니다. 세 까닭의 뿌리가 하나라는 설명, 다시 만들기(regeneration)의 풀이, CD의 예는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '바꾸는 값을 내주고 나르고 베끼는 값을 없앤다', lack: '<b>information을 나르고 베끼는 값</b>. atom에 담긴 information은 atom을 옮겨야 하고, 베낄 때마다 상합니다', spare: '계산과 저장(information을 bit로 바꾸고 되돌리는 기계가 싸졌다는 사정)', tech: 'information을 bit로 담습니다. 한 번 bit가 되면 같은 computer와 같은 network가 모든 종류를 다룹니다.', ne: 2, paid: '<b>양쪽 끝의 변환</b>(analog를 재서 bit로, bit를 다시 소리와 빛으로), 그리고 재는 정밀도만큼의 손실',
 g: [['lack', '나르고 베끼는 값', 90, 10], ['spare', '싸진 계산과 저장', 70, 40], ['paid', '끝에서의 변환', 5, 35]], note: 'atom에 담기 → bit에 담기. 길이는 예시입니다.',
 h: '6.2절의 눈으로 보면 모자란 것(운반)을 넉넉해진 것(계산)으로 바꾼 것입니다. 계산이 비쌌던 때에는 맞지 않는 맞바꿈이었습니다. 전화망이 오래 analog였던 까닭이고, 2장에서 전화망이 digital로 바뀐 이야기가 이어집니다.',
 basis: `digital이 낫다는 것과 그 까닭은 ${sd(3)}에, atom 대신 bit를 나른다는 것은 ${sd(4)}에 있습니다. 변환의 값과 6.2절로 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('노래를 아는 것, 노래를 적은 것', `<p>슬라이드의 예 그대로입니다. 내가 어떤 노래를 <b>안다</b>는 것과 그 노래가 <b>어딘가에 적혀 있다</b>는 것은 다릅니다. 적는 방법이 둘 있습니다. 하나는 소리의 떨림을 판에 그대로 새기는 것(LP). 다른 하나는 <b>악보</b>로 적는 것입니다. 악보는 "도, 4분음표" 같은 정해진 기호의 줄입니다. 손으로 베껴도, 흐린 복사기로 베껴도 "도"는 "도"로 읽힙니다. 백 번을 베낀 악보로 연주해도 같은 노래가 나옵니다. bit는 기호가 둘뿐인 악보입니다.</p>
${fig(130, [B(60, 36, 190, 50, 'o', ['판에 새긴 떨림', '베낄수록 닳는다'], { s: 12 }), B(510, 36, 190, 50, 'b', ['악보 (기호의 줄)', '베껴도 같은 노래'], { s: 12 }), ...[0, 1, 2, 3].map(i => `<text x="${310 + i * 40}" y="70" font-size="22" fill="${C.b}">♪${an('opacity', '0.2;1;1', 4, `0;${0.2 + i * 0.2};1`)}</text>`), M(380, 112, '기호는 "어느 것인지"만 읽히면 됩니다', { s: 12, c: 'n', w: 1 })], '음표가 하나씩 또렷이 나타납니다.', true)}`);
o += video({ t: 'analog 세상에서 digital data를 보내기', m: [[...L9, '7.1절', 4, 'network 설계를 지배하는 물리의 성질 셋을 듭니다. 빛의 속도는 유한하다. <b>통신 환경은 험하다</b>(bit를 지우는 잡음의 burst에서 cable을 끊는 굴착기까지). 매체의 bandwidth는 한정되어 있다. 신호는 여러 level일 수 있지만 <b>잡음이 receiver가 한 level을 다른 level과 가리는 능력을 제한</b>하고, 그것이 link의 data rate를 정한다(Shannon).']],
 k: [[...K11, 'communication link를 fiber, copper, radio, satellite로 들고 그 성질을 <b>transmission rate: bandwidth</b> 한마디로 적습니다. bit가 어떻게 생겼는지는 다루지 않습니다.']],
 h: `<p><b>Keshav가 "digital이 낫다"고 한 자리에서 MIT 교재는 "그런데 세상은 analog이다"라고 덧붙입니다.</b> 교재 7.3.1절의 제목이 "analog 세상에서 digital data를 보내기"입니다. wire 위를 가는 것은 전압이고 전압은 analog입니다. bit는 그 위에 얹은 약속입니다. "이 범위의 전압은 0, 저 범위는 1."(이 두 문장은 이 노트의 풀이입니다.)</p>
<p>이 절의 🤔가 든 "0인지 1인지 가리기만 하면 된다"가 교재에서는 <b>한계</b>로 다시 나옵니다. 잡음 때문에 가릴 수 있는 level의 수에 끝이 있고, 그 끝이 link가 1초에 나를 수 있는 bit의 수를 정합니다. digital은 잡음을 없애 주는 것이 아니라 잡음을 <b>속도와 맞바꾸게</b> 해 줍니다. level의 사이를 넓게 잡으면 잘못 가릴 일이 줄고 대신 느려집니다.</p>
<p>Kurose는 이 층을 거의 건너뜁니다. link는 "bandwidth가 얼마인 관"으로만 나옵니다. top-down이라 맨 아래는 가장 나중이고 가장 짧습니다. Keshav의 슬라이드도 여기에서는 physical layer로 내려가지 않습니다. bit가 무엇인지는 주어진 것으로 두고 그 bit를 나르는 network로 갑니다.</p>`,
 basis: `MIT 교재 7.1절의 세 물리적 성질(${skp(4)})과 7.3.1절의 제목과 첫 문단(${skp(34)}), Kurose 강의 슬라이드 1.1의 "nuts and bolts view" 장을 읽고 적었습니다. "속도와 맞바꾼다"는 요약은 <b>이 노트의 풀이</b>입니다. 영상은 보지 못했습니다.` });
o += lte([`사람의 목소리를 bit로 바꿔 packet에 싣는 것이 VoLTE입니다. 전화까지 "bits be bits"가 된 것입니다. <a class="xlink to-radio" href="../radio/ch08-volte.html#s8-2">📡 무선 8.2절 IMS VoIP — 전화를 packet으로</a>`, `bit가 잘못 가려졌는지 알아내기. <a class="xlink to-neteng" href="ch12-error-control.html#s12-1">🧭 12.1절</a>`, `전화망이 여러 통화를 digital로 묶어 나르는 법. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-2">🧭 15.2절 Digital hierarchy</a>`]);

/* ---------------- 1.3 ---------------- */
o += h2('s1-3', '1.3', 'What Do We Need? — 두 가지 숙제');
o += book(5, '슬라이드 5', `<p><b>What do we need? (슬라이드 5).</b></p>
<ul>
  <li><b>모든 종류의 information을 bit로 담는</b> 방법.</li>
  <li><b>많은 bit를, 어디로나, 싸게, quality of service와 함께 나르는</b> 방법. 이 목표를 이루도록 computer network를 engineer해야 합니다.</li>
</ul>`);
o += why({ t: '네 낱말이 서로 싸운다', q: '둘째 줄에는 바라는 것이 넷 들어 있습니다. lots of bits, everywhere, cheaply, with quality of service. 하나씩은 쉬워 보입니다. 왜 "engineer해야 한다"고까지 말할까?',
 h: `<p><b>넷을 한꺼번에 이루기가 어렵기 때문입니다.</b> 둘씩 짝지으면 서로 당깁니다.</p>
<p><b>cheaply와 quality of service.</b> 싸게 하는 길은 함께 쓰는 것입니다. 사람마다 선을 따로 깔면 대부분의 시간에 선이 놉니다. 여럿이 한 선을 나눠 쓰면 값이 사람 수로 나뉩니다(6.4절 statistical multiplexing). 그런데 함께 쓰면 남이 쓸 때 내가 기다립니다. quality가 흔들립니다. quality를 지키려면 내 몫을 떼어 두어야 하고, 떼어 둔 몫은 내가 안 쓸 때 놉니다. 도로 비싸집니다. 9장(scheduling), 13장(flow control), 14장(traffic management)이 모두 이 줄다리기입니다.</p>
<p><b>everywhere와 cheaply.</b> 어디로나 가려면 모든 곳이 이어져야 합니다. 둘씩 다 이으면 선의 수가 사람 수의 제곱으로 늡니다. 그래서 가운데에 switch를 두고 선을 함께 씁니다(8장). 그러면 이름을 붙이고(10장) 길을 찾는 일(11장)이 생깁니다.</p>
<p><b>lots of bits와 나머지.</b> 많이 나르려면 빨라야 하고, 빨라지면 지금까지 보이지 않던 곳이 막힙니다(16.5절). 첫째 줄(모든 종류를 bit로)도 쉽지 않습니다. 목소리는 조금 잃어도 되지만 늦으면 안 되고, file은 늦어도 되지만 한 bit도 잃으면 안 됩니다. bit가 되고 나면 겉은 같아도 <b>바라는 것이 다릅니다</b>. "with quality of service"가 붙은 까닭입니다. 이 책의 나머지는 이 한 줄을 푸는 일입니다.</p>`,
 fig: fig(270, [T(20, 22, '네 가지 바람과 그 사이의 줄다리기', { w: 1 }), B(300, 40, 160, 40, 'b', ['lots of bits'], { s: 12 }), B(60, 120, 160, 40, 'g', ['everywhere'], { s: 12 }), B(540, 120, 160, 40, 'o', ['cheaply'], { s: 12 }), B(300, 200, 160, 40, 'p', ['quality of service'], { s: 12 }),
  ...[[222, 140, 538, 140, 0, '함께 쓰는 switch · 이름 · 길 찾기 (8, 10, 11장)', 380, 132], [600, 162, 462, 214, 1, '', 0, 0], [140, 118, 300, 66, 2, '', 0, 0]].map(([a, b, c, d, i, t, tx, ty]) => `<g>${an('opacity', '0.25;1;0.25', 6, `0;${0.15 + i * 0.3};1`)}${ln(a, b, c, d, C.r, 2, ' stroke-dasharray="6 4"')}${t ? M(tx, ty, t, { s: 10.5, c: 'r', w: 1 }) : ''}</g>`), T(548, 196, '나눠 쓰면 싸고,', { s: 10.5, c: 'r', w: 1 }), T(548, 210, '떼어 두면 지켜진다', { s: 10.5, c: 'r', w: 1 }), T(548, 224, '(9, 13, 14장)', { s: 10.5, c: 'r', w: 1 }), T(60, 84, '빨라지면 막히는 곳이', { s: 10.5, c: 'r', w: 1 }), T(60, 98, '옮겨 간다 (8, 16장)', { s: 10.5, c: 'r', w: 1 }),
  M(380, 258, '네 낱말은 슬라이드 5의 것이고, 줄다리기와 장의 짝은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '붉은 점선(서로 당기는 짝)이 차례로 밝아집니다.', true),
 think: ['전화망은 넷 가운데 무엇을 가장 먼저 지켰고, Internet은 무엇을 가장 먼저 지켰습니까? 2장과 3장을 읽기 전에 어림해 보세요.', '"모든 종류의 information을 bit로"에서 목소리, 영상, file, 센서의 값은 network에게 각각 무엇을 바랍니까? delay, loss, rate의 세 눈금으로 적어 보세요.'],
 basis: `두 숙제와 네 낱말은 ${sd(5)}에 있습니다. 네 낱말이 서로 당긴다는 풀이와 장마다의 짝은 <b>이 노트의 풀이</b>입니다(짝의 근거는 ${sd(7)}의 목차입니다).` });
o += trade({ t: '함께 쓰기로 싸게, 그 값으로 quality가 흔들린다', lack: '<b>돈</b>. 사람마다, 짝마다 선을 따로 깔 수 없습니다', spare: '쓰지 않는 시간(누구도 제 선을 늘 가득 쓰지 않는다는 사정)', tech: '선과 switch를 여럿이 함께 씁니다. 가운데를 함께 쓰는 network가 됩니다.', ne: 4, paid: '<b>quality of service</b>(남이 쓸 때의 기다림과 잃음), 그리고 그것을 다스리는 장치들(scheduling, flow control, traffic management)',
 g: [['lack', '깔아야 할 선의 값', 90, 20], ['spare', '놀고 있던 용량', 70, 15], ['paid', '기다림과 흔들림', 5, 50]], note: '따로 쓰기 → 함께 쓰기. 길이는 예시입니다.',
 h: '이 맞바꿈이 책 전체의 뼈대입니다. "cheaply"를 위해 함께 쓰고, 그 때문에 흔들린 "quality of service"를 되찾으려고 Part 2의 장치들이 나옵니다. 전화망은 떼어 두는 쪽에, Internet은 나눠 쓰는 쪽에 섰고, ATM은 가운데에 서려 했습니다(1.4절).',
 basis: `"cheaply, and with quality of service"는 ${sd(5)}에 있습니다. 함께 쓰기가 싸게 하는 길이라는 것은 6.4절에 기대고, 세 network를 그 눈금 위에 놓은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('모든 집에 공연장을 지을 수는 없다', `<p>노래를 <b>많이, 어디서나, 싸게, 좋은 소리로</b> 듣고 싶습니다. 집마다 공연장을 짓고 가수를 부르면 소리는 가장 좋지만 값을 댈 수 없습니다. 그래서 공연장 하나를 여럿이 함께 씁니다. 싸집니다. 대신 자리가 차면 못 들어가고, 뒷자리는 소리가 나쁩니다. 좋은 자리를 내 것으로 잡아 두면 내가 안 가는 날 그 자리가 빕니다. 네 가지를 다 가질 수는 없고, 어느 것을 얼마나 내줄지를 정해야 합니다.</p>
${fig(130, [B(60, 36, 190, 50, 'p', ['집마다 공연장', '좋은 소리 · 댈 수 없는 값'], { s: 11.5 }), B(510, 36, 190, 50, 'o', ['함께 쓰는 공연장', '싼 값 · 차면 기다림'], { s: 11.5 }), `<g>${an('opacity', '0.3;1;0.3', 2.5)}${A(252, 61, 508, 61, 'r')}${A(508, 61, 252, 61, 'r')}</g>`, M(380, 112, '둘 사이의 어디에 설 것인가', { s: 12, c: 'n', w: 1 })], '두 끝 사이의 화살표가 깜박입니다.', true)}`);
o += video({ t: 'MIT 교재의 세 가지 "지배하는 사정"', m: [[...L9, '7.1절', 5, 'network 설계를 지배하는 것 셋을 듭니다. ① 물리의 성질(유한한 빛의 속도, 험한 환경, 한정된 bandwidth). ② <b>sharing</b>. 까닭은 둘입니다. <b>any-to-any connection</b>(짝마다 길을 따로 두면 길의 수가 <b>제곱으로</b> 늘어 곧 감당하지 못함)과 <b>통신 값의 나눔</b>(길을 파서 선을 묻는 값은 chip처럼 싸지지 않음). ③ <b>parameter의 넓은 범위</b>. propagation time, data rate, 이어진 computer의 수, 한 computer가 내는 load가 저마다 일곱 자리 넘게 벌어짐.']],
 k: [[...K11, '"services view"에서 Internet이 application에게 <b>service의 선택지</b>를 준다고 적고 그것을 우편에 견줍니다(postal service와 비슷한 service options).']],
 h: `<p><b>슬라이드 5의 네 낱말이 MIT 교재에서는 까닭과 함께 나옵니다.</b> "everywhere"가 any-to-any connection이고 교재는 왜 함께 쓸 수밖에 없는지를 셈으로 보입니다(제곱). "cheaply"가 통신 값의 나눔입니다. 교재는 여기에 Keshav에 없는 관찰을 하나 더합니다. 통신의 값에는 silicon처럼 해마다 싸지는 부분과 <b>싸지지 않는 부분</b>(땅 파기, 위성 쏘기, 길을 쓸 권리와 규제)이 있고, 뒤의 것 때문에 함께 쓰기는 기술이 좋아져도 사라지지 않는다는 것입니다.</p>
<p>"lots of bits"는 교재에서 한 낱말이 아니라 <b>범위</b>입니다. 1초에 1 byte를 치는 사람과 1초에 30 megabyte를 보내는 file 전송이 같은 network를 씁니다. 이 절의 🤔가 "bit가 되고 나면 겉은 같아도 바라는 것이 다르다"고 한 것을 교재는 숫자의 자릿수로 말합니다.</p>
<p>"quality of service"가 Kurose의 "service options"와 닿습니다. 다만 Kurose가 든 우편의 선택지(빠른 것, 등기)는 비유이고, 지금의 Internet이 실제로 주는 것은 3장에서 볼 best-effort 하나에 TCP와 UDP의 두 얼굴입니다. Keshav의 "with quality of service"는 그보다 많이 바란 것이었습니다(14장).</p>`,
 basis: `MIT 교재 7.1절(${skp(5)})의 세 가지 dominating consideration과 Kurose 강의 슬라이드 1.1의 "services view" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE도 바라는 것을 먼저 숫자로 적었습니다. peak data rate, latency, capacity, coverage. 슬라이드의 lots of bits, quality, everywhere와 짝지어 읽을 수 있습니다(짝은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-4">📡 무선 1.4절 LTE 요구사항</a>`, `서로 다른 것을 바라는 traffic을 한 network에 싣는 LTE의 답이 bearer입니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절 QoS 구조 — Bearer</a>`, `함께 쓰기의 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a> · traffic마다 바라는 것. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-5">🧭 14.5절 Traffic Class</a>`]);

/* ---------------- 1.4 ---------------- */
o += h2('s1-4', '1.4', '세 Network와 이 책의 지도');
o += book(6, '슬라이드 6–8', `<p><b>Common network technologies (슬라이드 6).</b></p>
<ul>
  <li>성공한 computer network가 둘 있습니다. <b>telephone network</b>와 <b>Internet</b>.</li>
  <li>다음에 올 것은? <b>ATM network 같은 것</b>. 그 생각들이 "next-generation" Internet에 대한 생각에 영향을 주었습니다.</li>
  <li>세 기술을 모두 공부합니다.</li>
</ul>
<p><b>Concepts and techniques (슬라이드 7), Engineering computer networks (슬라이드 8).</b> 책의 목차입니다.</p>
<table>
  <tr><th>슬라이드의 항목</th><th>이 노트의 장</th></tr>
  <tr><td>(세 기술) telephone network, Internet, ATM network</td><td>2장, 3장, 4장 (예정)</td></tr>
  <tr><td>Protocols and protocol layering</td><td>5장 (예정)</td></tr>
  <tr><td>System design — rules of thumb</td><td><a href="ch06-system-design.html">6장</a></td></tr>
  <tr><td>Multiple access — how to share a wire</td><td><a href="ch07-multiple-access.html">7장</a></td></tr>
  <tr><td>Switching</td><td><a href="ch08-switching.html">8장</a></td></tr>
  <tr><td>Scheduling</td><td><a href="ch09-scheduling.html">9장</a></td></tr>
  <tr><td>Naming, addressing and routing</td><td><a href="ch10-naming-addressing.html">10장</a>, <a href="ch11-routing.html">11장</a></td></tr>
  <tr><td>Error control</td><td><a href="ch12-error-control.html">12장</a></td></tr>
  <tr><td>Flow control</td><td><a href="ch13-flow-control.html">13장</a></td></tr>
  <tr><td>Traffic management</td><td><a href="ch14-traffic-management.html">14장</a></td></tr>
  <tr><td>Common protocols</td><td><a href="ch15-common-protocols.html">15장</a></td></tr>
  <tr><td>Protocol implementation techniques</td><td><a href="ch16-protocol-implementation.html">16장</a></td></tr>
</table>`);
o += why({ t: '왜 셋을 나란히 보나, 그리고 오지 않은 "다음"', q: 'Internet을 배우려면 Internet만 보면 될 것 같습니다. 이 책은 전화망을 같은 무게로 다루고, 1997년에 "다음에 올 것"이라던 ATM까지 넣었습니다. ATM은 오지 않았습니다. 그런 책으로 공부해도 될까?',
 h: `<p><b>하나만 보면 그것이 선택이었다는 것이 보이지 않기 때문입니다.</b> Internet만 보면 "packet은 저마다 길을 찾아간다", "network는 아무것도 약속하지 않는다"가 당연한 것으로 보입니다. 전화망을 옆에 놓으면 그것이 여러 답 가운데 하나였음이 드러납니다. 전화망은 같은 물음에 반대로 답했습니다. 길을 먼저 정하고, 자리를 떼어 두고, 약속합니다. 두 답을 견줘야 "무엇을 얻으려고 무엇을 내줬나"를 물을 수 있습니다. 6장이 원리를 가르칠 때마다 전화망과 Internet에서 예를 하나씩 드는 까닭입니다.</p>
<p>ATM은 그 둘의 <b>가운데</b>에 서려던 설계입니다. 전화망처럼 길을 먼저 정하고 quality를 약속하되, Internet처럼 작은 단위로 잘라 나눠 씁니다. 1.3절의 줄다리기(cheaply 대 quality of service)에서 양쪽을 다 가지려 한 것입니다. 그래서 설계의 눈으로 보면 가장 배울 것이 많습니다. 두 끝 사이의 모든 맞바꿈을 하나하나 정해야 했으니까요.</p>
<p>ATM이 "다음"이 되지 못했다는 것은 이 슬라이드보다 뒤의 일입니다. 슬라이드도 조심스럽게 적었습니다. "ATM network"가 아니라 "ATM network <b>같은 것</b>"이고, 남은 것은 network가 아니라 <b>생각</b>이라고. 실제로 그 생각들은 다른 이름으로 남았습니다. 15.10절의 virtual path, 14장의 traffic class와 admission control이 그것이고, LTE의 bearer가 길을 먼저 정하고 QoS를 약속하는 방식입니다. 기술은 지고 원리는 남았습니다. 이 책이 원리를 가운데에 둔 까닭이고, 지금도 읽을 만한 까닭입니다.</p>`,
 fig: fig(260, [T(20, 22, '한 눈금 위의 세 network', { w: 1 }), ln(80, 120, 680, 120, C.z, 3), T(60, 150, '떼어 두고 약속한다', { s: 11.5, c: 'n', w: 1 }), T(560, 150, '나눠 쓰고 약속하지 않는다', { s: 11.5, c: 'n', w: 1 }), B(60, 56, 150, 44, 'p', ['telephone network'], { s: 11.5 }), B(550, 56, 150, 44, 'b', ['Internet'], { s: 11.5 }), `<g>${an('opacity', '0.3;1;0.3', 3)}${B(305, 56, 150, 44, 'o', ['ATM'], { s: 11.5 })}</g>`, `<circle cx="135" cy="120" r="7" fill="${C.p}"/><circle cx="625" cy="120" r="7" fill="${C.b}"/>`, dot('o', '135;625;135', '120;120;120', 8, '0;0.5;1', 7),
  B(180, 180, 400, 40, 'g', ['남은 것: virtual path · traffic class · admission control · bearer'], { s: 11.5 }), `<g>${an('opacity', '0.2;1;0.2', 3)}${A(380, 102, 380, 178, 'g')}</g>`, M(380, 246, '세 network의 이름은 슬라이드 6의 것이고, 눈금과 "남은 것"은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '주황 점(ATM)이 두 끝 사이를 오가고, 그 생각이 아래로 내려와 남습니다.', true),
 think: ['슬라이드 7의 목차에서 "naming, addressing and routing"은 한 줄인데 error control과 flow control은 따로입니다. 무엇이 무엇에 기대는지를 화살표로 그려 보세요.', '전화망을 "computer network"라고 부른 것이 어색하지 않습니까? 슬라이드 6은 그렇게 부릅니다. 전화 교환기가 무엇으로 되어 있는지 생각해 보세요.'],
 basis: `두 성공한 network, "something like an ATM network", 그 생각이 next-generation Internet에 영향을 주었다는 것은 ${sd(6)}에, 목차는 ${sd(7)}, ${sd(8)}에 있습니다. 세 network를 한 눈금에 놓은 것, ATM이 쓰이지 않게 되었다는 것, 남은 생각의 예는 <b>이 노트의 풀이와 덧붙임</b>입니다(슬라이드는 1997년의 것입니다).` });
o += ana('세 가지 악단', `<p>같은 노래를 연주하는 세 악단이 있습니다. <b>오케스트라</b>는 자리가 정해져 있고 악보대로 합니다. 소리가 고르지만 한 사람을 더 넣으려면 자리부터 만들어야 합니다(전화망). <b>길거리의 즉흥 연주</b>는 오는 사람이 끼어들어 함께 합니다. 누구나 들어올 수 있지만 사람이 몰리면 소리가 엉킵니다(Internet). 세 번째 악단은 둘의 좋은 점을 다 가지려고 규칙을 세밀하게 짰습니다. 규칙은 훌륭했지만 그 악단은 널리 퍼지지 못했고, <b>규칙의 몇 줄</b>이 다른 악단들에 남았습니다(ATM). 연주를 배우는 사람에게는 세 악단을 다 보는 것이 가장 좋은 공부입니다.</p>
${fig(130, [B(50, 40, 190, 46, 'p', ['오케스트라', '자리와 악보'], { s: 12 }), B(285, 40, 190, 46, 'o', ['규칙을 짠 악단', '둘 다 가지려 함'], { s: 12 }), B(520, 40, 190, 46, 'b', ['즉흥 연주', '누구나 끼어듦'], { s: 12 }), `<g>${an('opacity', '0.2;1;0.2', 3)}${A(283, 63, 242, 63, 'k')}${A(477, 63, 518, 63, 'k')}</g>`, M(380, 114, '가운데의 규칙이 양쪽으로 흘러들었습니다', { s: 12, c: 'n', w: 1 })], '가운데에서 양쪽으로 가는 화살표가 깜박입니다.', true)}`);
o += video({ t: '두 강의가 고른 것', k: [[...K13, 'network core를 두 방식으로 가릅니다. <b>packet switching</b>과 <b>circuit switching</b>. circuit switching은 전통적인 전화망에서 흔히 쓰이는 것이라고 적고, 둘을 사용자 수의 예로 견줍니다.'], [...K17, 'Internet의 역사를 다섯 시기로 훑습니다. 1961–1972 packet switching의 초기 원리, 1972–1980 internetworking(Cerf와 Kahn의 원칙: minimalism과 autonomy, <b>best-effort service model</b>, stateless routing, decentralized control), 1980–1990 새 protocol들, 1990–2000년대 상용화와 Web, 2005년부터 scale, SDN, mobility, cloud.']],
 m: [[...L9, '7.1.1절', 7, 'sharing의 두 방식을 전화망에서 시작해 풉니다. 전화망의 multiplexed link는 정해진 간격으로 자리가 돌아오는 <b>isochronous</b> multiplexing이고, 한계는 자리가 다 차면 다음 사람이 "network is busy"를 듣는 것. data에는 맞지 않아 <b>asynchronous</b> multiplexing(packet)으로 갑니다. 교재는 전화망을 "단순화했고 차츰 낡아 가는" 것이라고 부릅니다.']],
 h: `<p><b>두 강의 모두 전화망을 "견줄 것"으로만 씁니다.</b> Kurose는 circuit switching을 몇 장으로 지나가고, MIT 교재는 전화망을 packet으로 넘어가는 디딤돌로 씁니다. 둘 다 Internet이 이긴 뒤에 쓰인 자료입니다. Keshav의 슬라이드는 전화망을 "성공한 두 network 가운데 하나"로 같은 무게에 놓습니다. 이 책의 전화망 이야기(2장, 11장의 routing, 14장의 Erlang, 15장의 SDH와 SS7)는 두 강의에서 찾기 어렵고, 그 장들의 🎬 블록에 "맞는 강의가 없다"가 많았던 까닭입니다.</p>
<p><b>ATM은 두 강의에 없습니다.</b> Kurose 강의 슬라이드 1.7의 역사에도 ATM은 나오지 않습니다. 슬라이드 6이 "다음"으로 꼽은 것이 23년 뒤의 연표에서 한 줄도 얻지 못했습니다. 대신 연표의 맨 앞에 Cerf와 Kahn의 원칙이 있습니다. best-effort, stateless, decentralized. 1.3절의 눈금에서 "나눠 쓰고 약속하지 않는다"의 끝입니다. 이긴 쪽은 가운데가 아니라 한쪽 끝이었습니다.</p>
<p>그렇다고 가운데의 물음이 사라진 것은 아닙니다. Kurose 연표의 마지막 시기에 적힌 것들(content provider가 제 network를 깔아 사용자 가까이로 가는 것)은 약속하지 않는 network 위에서 quality를 얻으려는 다른 길입니다. 14.8절의 🎬에서 본 것과 같은 흐름입니다(이 문단은 <b>이 노트의 풀이</b>).</p>`,
 basis: `Kurose 강의 슬라이드 1.3의 packet switching과 circuit switching 장, 1.7의 "Internet history" 장들, MIT 교재 7.1.1절(${skp(7)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE는 "all-IP"라 Internet 쪽에 서 있지만, 길을 먼저 정하고 QoS를 약속하는 bearer는 전화망과 ATM 쪽의 생각입니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절</a> · <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-1">📡 무선 1.5.1절 Network 구조</a>`, `GSM에서 LTE까지, 전화 중심에서 packet 중심으로. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-2">📡 무선 1.2절 3GPP 시스템의 진화</a>`, `남은 생각들. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-10">🧭 15.10절 virtual path</a> · <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-5">🧭 14.5절 Traffic Class</a> · 세 network의 비교표. <a class="xlink to-neteng" href="ch15-common-protocols.html#map">🧭 15장 한눈에 비교</a>`]);
export const PA = o;
