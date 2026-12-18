import { C, T, M, B, A, an, dot, fig, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const rc = (x, y, w, h, col, op = 0.25, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[col]}" fill-opacity="${op}" stroke="${C[col]}"${extra}/>`;
const K15 = ['1.5', 'Protocol layers and Their Service Models', ['IZ_PnVXtMeY']], K31 = ['3.1', 'Introduction and Transport-layer Services', ['lAvhH0XJLNE']], K32 = ['3.2', 'Multiplexing and Demultiplexing', ['CekW6ipRrGA']], K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']], K45 = ['4.5', 'Middleboxes and Summary', ['kKZlPeyef0k']], K61 = ['6.1', 'Introduction to the Link Layer', ['lMGWJZLTulY']];
const L10 = [10, 'Layering and Link Layer', 'r0o9DJmvYNg'];
const L7 = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Datalink', 'Physical'];
const LC = ['b', 'b', 'b', 'g', 'o', 'p', 'p'];

/* ---------------- 5.7 ---------------- */
o += h2('s5-7', '5.7', 'ISO OSI reference model — 일곱 층의 틀');
o += book(13, '슬라이드 13–15', `<p><b>ISO OSI reference model (슬라이드 13).</b> protocol의 모음이 <b>open</b>하다는 것은 protocol의 세부가 공개되어 있고, 변경을 관리하는 조직의 membership과 transaction이 공중에게 열려 있다는 것입니다. open protocol을 구현한 system이 <b>open system</b>입니다. International Organization for Standards(ISO)가 open system을 잇는 표준을 정합니다. <b>open system interconnect (OSI)</b>. protocol stack에 대한 생각에 큰 영향을 주었습니다.</p>
<p><b>ISO OSI (슬라이드 14).</b></p>
<table>
  <tr><th>세 가지</th><th>슬라이드의 뜻</th></tr>
  <tr><td><b>reference model</b></td><td>layer, service 같은 말이 무엇을 뜻하는지를 formal하게 정의합니다</td></tr>
  <tr><td><b>service architecture</b></td><td>각 layer가 주는 service와 service access point를 적습니다</td></tr>
  <tr><td><b>protocol architecture</b></td><td>service architecture를 구현하는 protocol의 모음입니다. <b>compliant한 service architecture가 non-compliant한 protocol architecture를 쓸 수도 있습니다</b></td></tr>
</table>
<p><b>The seven layers (슬라이드 15).</b> 위에서부터 Application, Presentation, Session, Transport, Network, Datalink, Physical.</p>
${note('슬라이드 15의 그림을 내려받아 봤습니다. 양쪽의 End system에는 일곱 층이 모두 있고, 가운데의 Intermediate system에는 Network, Datalink, Physical의 세 층만 있습니다. 같은 층끼리 점선으로 이어져 있고 맨 아래에 "Physical medium for interconnection"이 있습니다.')}`);
o += why({ t: '세 겹으로 나눈 까닭', q: 'OSI는 "일곱 층"으로만 기억됩니다. 그런데 슬라이드 14는 OSI가 셋(reference model, service architecture, protocol architecture)이라고 합니다. 왜 세 겹으로 갈랐을까? 그리고 그림에서 가운데 system은 왜 세 층뿐일까?',
 h: `<p><b>바뀌는 빠르기가 다른 것을 갈라 둔 것입니다.</b> 맨 위의 reference model은 낱말입니다. layer가 무엇이고 service가 무엇인가. 거의 바뀌지 않습니다. 가운데의 service architecture는 "몇째 층은 무엇을 준다"입니다. 가끔 바뀝니다. 맨 아래의 protocol architecture는 실제의 bit입니다. 기술이 바뀌면 바뀝니다. 5.5절의 "specification과 implementation의 분리"를 표준 자체에 한 번 더 쓴 것입니다.</p>
<p>슬라이드의 마지막 줄이 그 결과입니다. service architecture는 OSI를 따르면서 protocol은 OSI의 것이 아닐 수 있습니다. 실제로 그렇게 됐습니다. 세상은 OSI가 정한 <b>protocol</b>은 거의 쓰지 않지만 OSI의 <b>낱말과 층의 이름</b>은 누구나 씁니다. "layer 2 switch", "layer 3"라는 말이 그것입니다. 슬라이드 13이 "생각에 큰 영향을 주었다"고 적은 것이 이 뜻입니다(이 문단은 이 노트의 풀이).</p>
<p><b>가운데가 세 층뿐인 까닭</b>은 5.1절의 peer로 풀립니다. 그림의 점선을 보면 아래 세 층은 <b>바로 옆 system</b>과 이어져 있고, 위 네 층은 가운데를 건너뛰어 <b>끝과 끝</b>이 이어져 있습니다. 아래 셋의 peer는 이웃이고 위 넷의 peer는 맨 끝입니다. router는 packet을 다음으로 넘기는 데 필요한 것만 합니다. 그 위의 일(다시 보내기, 뜻을 풀기)은 끝의 것입니다. 3.8절의 endpoint control이 그림 한 장에 들어 있습니다. hop-by-hop과 end-to-end의 경계가 Network와 Transport 사이입니다(5.12절).</p>
<p>"open"의 뜻도 눈여겨볼 만합니다. 공개만으로는 모자라고 <b>바꾸는 절차가 열려 있어야</b> 합니다. 한 회사가 공개는 하되 혼자 바꾸는 것은 open이 아닙니다.</p>`,
 fig: fig(310, [T(20, 22, '끝에는 일곱, 가운데에는 셋', { w: 1 }), M(130, 44, 'End system', { s: 11, c: 'k' }), M(380, 144, 'Intermediate system', { s: 11, c: 'k' }), M(630, 44, 'End system', { s: 11, c: 'k' }),
  ...L7.map((t, i) => `${B(60, 52 + i * 30, 140, 26, LC[i], [t], { s: 11 })}${B(560, 52 + i * 30, 140, 26, LC[i], [t], { s: 11 })}`), ...[4, 5, 6].map(i => B(310, 52 + i * 30, 140, 26, LC[i], [L7[i]], { s: 11 })),
  ...[0, 1, 2, 3].map(i => `<g>${an('opacity', '0.15;1;1;0.15;0.15', 8, '0;0.1;0.45;0.55;1')}${ln(204, 65 + i * 30, 556, 65 + i * 30, C[LC[i]], 1.5, ' stroke-dasharray="5 4"')}</g>`), ...[4, 5, 6].map(i => `<g>${an('opacity', '0.15;0.15;1;1;0.15', 8, '0;0.5;0.6;0.95;1')}${ln(204, 65 + i * 30, 306, 65 + i * 30, C[LC[i]], 1.5, ' stroke-dasharray="5 4"')}${ln(454, 65 + i * 30, 556, 65 + i * 30, C[LC[i]], 1.5, ' stroke-dasharray="5 4"')}</g>`),
  M(380, 84, '위 넷: 끝과 끝이 peer', { s: 11.5, c: 'b', w: 1 }), M(380, 274, 'Physical medium for interconnection', { s: 11, c: 'k' }), ln(60, 264, 700, 264, C.k, 2),
  M(380, 298, '슬라이드 15의 그림을 본뜬 것입니다. "끝과 끝이 peer"는 이 노트의 풀이입니다', { s: 11, c: 'k' })], '위 네 층의 점선(끝에서 끝)과 아래 세 층의 점선(이웃끼리)이 번갈아 켜집니다.', true),
 think: ['가운데 system이 둘이면 그림은 어떻게 됩니까? Transport의 점선은 몇 개이고 Datalink의 점선은 몇 개입니까?', '한 회사가 만든 protocol의 규격이 모두 공개되어 있지만 그 회사만 고칠 수 있습니다. 슬라이드 13의 뜻으로 open입니까?'],
 basis: `open의 뜻과 OSI는 ${sd(13)}에, 세 가지(reference model, service architecture, protocol architecture)는 ${sd(14)}에, 일곱 층과 그림은 ${sd(15)}에 있습니다. 바뀌는 빠르기로 가른 풀이, 낱말만 남았다는 읽기, peer로 본 세 층의 까닭은 <b>이 노트의 풀이</b>입니다.` });
o += ana('배달 업계의 표준 용어집', `<p>배달 업계가 모여 <b>용어집</b>을 만듭니다. "접수", "집하", "간선", "배송"이 무엇을 뜻하는지 정하고(낱말), 단계마다 무엇을 해 줘야 하는지 정하고(해 줄 일), 마지막으로 실제 송장의 양식을 정했습니다(양식). 세월이 지나 회사마다 제 양식을 씁니다. 그런데 "간선에서 지연됐다"는 말은 어느 회사 사람이든 알아듣습니다. 양식은 흩어졌고 낱말은 남았습니다. 그리고 중간 물류 창고는 상자를 <b>열지 않습니다</b>. 열어 보는 것은 보낸 사람과 받는 사람뿐입니다.</p>
${fig(120, [...[['낱말', 'b', 1], ['해 줄 일', 'g', 0.7], ['양식', 'o', 0.25]].map(([t, c, op], i) => `<g>${an('opacity', `1;1;${op};${op};1`, 8, '0;0.3;0.5;0.9;1')}${B(150 + i * 160, 24, 140, 40, c, [t], { s: 12 })}</g>`), M(380, 88, '오래 남는 것부터 왼쪽에', { s: 12, c: 'n', w: 1 }), M(380, 110, '(오른쪽으로 갈수록 흐려지는 것은 "덜 남았다"는 뜻입니다)', { s: 11, c: 'k' })], '양식 상자가 가장 많이 흐려집니다.', true)}`);
o += video({ t: '일곱, 다섯, 셋', m: [[...L10, '7.2.5절', 30, '교재는 <b>세 층</b>(link, network, end-to-end)의 reference model을 쓰고, 여기에서 OSI와 견줍니다. OSI는 셋이 아니라 일곱입니다. 사소한 차이로 OSI는 link layer를 "data link layer"와 physical layer로 나눕니다. 여러 가지 physical link를 적은 수의 관리 strategy로 다룰 수 있다는 것을 알아본 나눔입니다. <b>훨씬 큰 차이는 위쪽</b>입니다. OSI는 교재의 end-to-end layer를 <b>넷</b>(application, presentation, session, transport)으로 체계적으로 나눕니다.']],
 k: [[...K15, '"<b>Layered Internet protocol stack</b>"을 <b>다섯 층</b>으로 그립니다. application(HTTP, IMAP, SMTP, DNS), transport(TCP, UDP), network(IP, routing protocol), link(Ethernet, 802.11, PPP), physical(bits "on the wire").']],
 h: `<p><b>세 자료가 층의 수를 서로 다르게 셉니다.</b> Keshav 일곱, Kurose 다섯, MIT 교재 셋. 아래쪽은 셋이 거의 같습니다. Kurose는 link와 physical을 가르고, 교재는 둘을 link 하나로 묶으며 그 차이를 "사소하다"고 적습니다. 갈리는 곳은 위쪽입니다. OSI의 위 네 층이 Kurose에서는 둘(application, transport)이고 교재에서는 하나(end-to-end)입니다.</p>
<p>그래서 슬라이드 15의 그림과 교재의 나눔이 같은 금을 긋습니다. 그림에서 가운데 system에 <b>있는</b> 세 층(Network, Datalink, Physical)이 교재의 network와 link이고, 가운데에 <b>없는</b> 네 층이 교재의 end-to-end입니다. 교재는 그 금을 층의 이름으로 삼았습니다.</p>
<p>교재는 network와 link layer는 data communication network에서 "거의 universal"이지만 end-to-end layer는 기능이 뒤섞여 있어 어떤 한 가지 layering으로도 쓸모 있게 그리기 어렵다고 적습니다(${skp(25)}). Keshav의 슬라이드는 마지막 장(5.12절)에서 같은 곳에 닿습니다. 슬라이드 14의 세 겹(reference model, service architecture, protocol architecture)을 가르는 대목은 읽은 강의 자료에서 찾지 못했습니다.</p>`,
 basis: `MIT 교재 7.2.1절(${skp(25)})과 7.2.5절(${skp(30)}), Kurose 강의 슬라이드 1.5의 "Layered Internet protocol stack" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`세 network의 stack을 나란히. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-1">🧭 15.1절 세 network의 Protocol Stack</a> · 끝에서 하는 일. <a class="xlink to-neteng" href="ch03-internet.html#s3-8">🧭 3.8절 Endpoint control</a>`, `LTE의 그림에서도 같은 꼴을 봅니다. 무선 구간의 층(PDCP, RLC, MAC, PHY)은 UE와 eNB 사이에서 끝나고, 그 위의 IP는 더 멀리까지 갑니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

/* ---------------- 5.8 ---------------- */
o += h2('s5-8', '5.8', 'Physical layer와 Datalink layer — Bit를 옮기고 Frame으로 묶기');
o += book(16, '슬라이드 16–18', `<p><b>Physical layer (슬라이드 16).</b> 물리적으로 이어진 end-system 사이에 <b>bit를 옮깁니다</b>. 표준이 정하는 것: bit를 나타내는 coding scheme, connector의 모양과 크기, bit-level synchronization. postal network에서는 편지를 한 곳에서 다른 곳으로 옮기는 기술(기차, 비행기, 밴, 자전거, 배…)이고, Internet에서는 wire, wireless link, satellite channel 등에서 bit를 옮기는 기술입니다.</p>
<p><b>Datalink layer (슬라이드 17).</b></p>
<ul>
  <li><b>frame</b>이라는 생각을 들여옵니다. 함께 속하는 bit의 묶음입니다. idle marker는 link가 frame을 나르고 있지 않음을 알리고, begin과 end marker가 frame의 경계를 긋습니다.</li>
  <li>broadcast link(예: Ethernet)에서는 end-system이 제게 온 bit만 받아야 하므로 <b>datalink-layer address</b>가 필요하고, 누가 다음에 말할지도 정해야 합니다. 이 기능을 <b>Medium Access sublayer (MAC)</b>가 줍니다.</li>
  <li>어떤 data link는 corrupt된 packet을 다시 보내고, frame을 link에 올리는 rate를 고릅니다. <b>logical link control sublayer</b>의 일이고 MAC sublayer 위에 layer됩니다.</li>
</ul>
<p><b>Datalink layer (contd.) (슬라이드 18).</b> datalink layer protocol은 <b>software의 첫 층</b>입니다. 밑의 physical link의 성질에 <b>크게 의존</b>합니다. 보통 physical과 datalink를 host adaptor card에 함께 묶습니다(예: Ethernet). postal service에서는 mail bag이 편지를 "frame"합니다. Internet에는 여러 datalink layer protocol이 있고 가장 흔한 것이 Ethernet이며 그 밖에 FDDI, SONET, HDLC가 있습니다.</p>`);
o += why({ t: '왜 둘로 나누고, 왜 한 card에 묶나', q: 'physical은 bit를 옮기고 datalink는 그것을 frame으로 묶습니다. 둘을 따로 층으로 세웠는데, 슬라이드 18은 "보통 둘을 한 card에 묶는다"고 합니다. 나눈 것과 묶은 것은 어떻게 함께 참일까?',
 h: `<p><b>나눈 것은 생각이고 묶은 것은 물건입니다.</b> 5.7절에서 본 대로 층은 specification의 단위이지 꼭 부품의 단위가 아닙니다. 두 층은 서로 다른 물음에 답합니다.</p>
<ul>
  <li><b>physical</b>: "1을 무엇으로 나타내나?" 전압인가, 빛인가, 전파의 꼴인가. 받는 쪽이 bit의 경계를 어떻게 맞추나(bit-level synchronization). 여기까지는 <b>뜻 없는 bit의 줄</b>입니다. 어디에서 시작하고 끝나는지, 누구에게 가는지가 없습니다.</li>
  <li><b>datalink</b>: 그 줄에 <b>마디</b>를 넣습니다. begin과 end marker로 "여기부터 여기까지가 한 덩이"를 정합니다. 마디가 있어야 그 위의 모든 것(주소, checksum, 다시 보내기)이 "이 덩이"에 대해 말할 수 있습니다. frame은 network가 처음으로 갖는 <b>단위</b>입니다.</li>
</ul>
<p>그런데 슬라이드의 줄 "physical link의 성질에 크게 의존한다"가 묶는 까닭입니다. 선 하나를 둘이 쓰는 link라면 누가 말할지 정할 일이 없습니다. 여럿이 함께 쓰는 broadcast link라면 MAC이 필요하고, 그 방법은 매체에 따라 달라집니다(7장). 잡음이 많은 link라면 다시 보내는 일을 여기에 두고, 깨끗한 link라면 두지 않습니다. datalink는 5.6절의 벽을 가장 얇게 세운 곳입니다. 아래를 잘 알아야만 잘 짤 수 있으니 한 회사가 한 card에 함께 만듭니다. 그래도 위로는 "frame을 이웃에게 나른다"는 같은 service를 내놓습니다. 벽을 세울 곳은 그 위입니다.</p>
<p>datalink 안의 두 sublayer도 같은 생각입니다. <b>MAC</b>은 매체를 얻는 일(누가 말하나, 누구 것인가), <b>logical link control</b>은 얻은 뒤의 일(다시 보내기, 속도 고르기)입니다. LLC가 MAC 위에 놓이니 매체가 바뀌어도 LLC는 그대로 쓸 수 있습니다. "software의 첫 층"이라는 말은 그 아래(physical)는 회로의 일이라는 뜻입니다(이 절의 풀이는 이 노트의 것입니다).</p>`,
 fig: fig(280, [T(20, 22, 'bit의 줄에 마디를 넣기', { w: 1 }), T(40, 70, 'physical이 보는 것', { s: 11.5, c: 'p', w: 1 }), ...[...Array(34).keys()].map(i => `<rect x="${200 + i * 15}" y="${(i * 7 + 3) % 5 < 2 ? 56 : 66}" width="15" height="${(i * 7 + 3) % 5 < 2 ? 20 : 10}" fill="${C.p}" fill-opacity="0.5"/>`), T(40, 96, '끝없는 bit의 줄', { s: 11, c: 'k' }),
  T(40, 150, 'datalink가 보는 것', { s: 11.5, c: 'o', w: 1 }), ...[[200, 40, 'k', 'idle'], [240, 16, 'r', ''], [256, 190, 'o', 'frame'], [446, 16, 'r', ''], [462, 50, 'k', 'idle'], [512, 16, 'r', ''], [528, 150, 'o', 'frame'], [678, 16, 'r', '']].map(([x, w, c, t], i) => `<g>${an('opacity', '0;0;1;1', 8, `0;${0.1 + i * 0.08};${0.16 + i * 0.08};1`)}${rc(x, 132, w, 28, c, c === 'r' ? 0.8 : 0.35)}${t ? M(x + w / 2, 151, t, { s: 11, w: 1 }) : ''}</g>`), T(40, 176, '붉은 칸: begin, end marker', { s: 11, c: 'r', w: 1 }),
  B(200, 200, 200, 30, 'g', ['logical link control: 다시 보내기, rate'], { s: 10.5 }), B(420, 200, 200, 30, 'b', ['MAC: 주소, 누가 다음에 말하나'], { s: 10.5 }), T(40, 220, '두 sublayer', { s: 11.5, c: 'n', w: 1 }),
  M(380, 262, 'frame, marker, 두 sublayer는 슬라이드 17의 것이고 그림은 이 노트의 것입니다', { s: 11, c: 'k' })], '아래 줄에 idle, marker, frame이 차례로 나타납니다.', true),
 think: ['data 안에 우연히 end marker와 같은 bit의 꼴이 들어 있으면 어떻게 됩니까? 막을 방법을 하나 생각해 보세요.', '두 computer를 선 하나로 바로 이은 link에서는 MAC이 하는 두 가지 일(주소, 차례) 가운데 무엇이 필요 없습니까?'],
 basis: `physical layer는 ${sd(16)}에, frame, marker, MAC과 logical link control은 ${sd(17)}에, software의 첫 층, physical link에 대한 의존, host adaptor card, Ethernet 등의 예는 ${sd(18)}에 있습니다. 나눔과 묶음의 풀이, 벽이 얇다는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('오토바이와 보냉 가방', `<p><b>오토바이</b>는 물건을 한 곳에서 다른 곳으로 옮길 뿐입니다. 무엇을 싣든 모릅니다. <b>보냉 가방</b>이 "여기부터 여기까지가 한 건"이라는 마디를 만듭니다. 가방이 없으면 짐칸에 도시락이 뒤섞여 어디까지가 한 주문인지 알 수 없습니다. 한 엘리베이터를 여러 기사가 함께 쓰는 건물에서는 <b>차례</b>를 정해야 하고, 가방에 층수를 적어야 합니다. 가방은 오토바이의 짐칸 크기에 맞춰 만들어지니, 보통 오토바이와 가방을 한 곳에서 맞춥니다.</p>
${fig(120, [B(110, 28, 160, 40, 'p', ['오토바이: 옮기기만'], { s: 11.5 }), ...[0, 1, 2].map(i => `<g>${an('opacity', '0;0;1;1', 6, `0;${0.15 + i * 0.2};${0.25 + i * 0.2};1`)}<rect x="${360 + i * 100}" y="26" width="84" height="44" rx="6" fill="none" stroke="${C.o}" stroke-width="2"/>${rc(370 + i * 100, 36, 28, 24, 'g', 0.5)}${rc(404 + i * 100, 36, 28, 24, 'g', 0.5)}</g>`), M(500, 90, '가방 하나 = 한 건', { s: 11.5, c: 'o', w: 1 }), M(380, 114, '마디가 있어야 "이 건"이라고 말할 수 있습니다', { s: 12, c: 'n', w: 1 })], '가방이 하나씩 나타납니다.', true)}`);
o += video({ t: 'link layer가 하는 일과 사는 곳', k: [[...K61, 'layer-2의 packet을 <b>frame</b>이라 부르고 frame이 datagram을 encapsulate한다고 적습니다. service를 늘어놓습니다. <b>framing</b>(header와 trailer를 붙임), <b>link access</b>(shared medium이면 channel access), frame header의 <b>"MAC" address</b>(IP address와 다름!), 이웃 사이의 reliable delivery, flow control, error detection과 correction. 그리고 "<b>Host link-layer implementation</b>"에서 link layer가 host마다 chip이나 <b>network interface card (NIC)</b>에 구현되고, 그것이 <b>link와 physical layer를 함께</b> 구현하며, hardware, software, firmware의 조합이라고 적습니다.']],
 m: [[...L10, '7.2.2절', 26, 'link layer의 목표를 한 줄로 적습니다. packet의 bit를 link 하나 너머로 옮기되, 그에 얽힌 data transmission의 <b>특정한 mechanics를 감춘다</b>. link마다 다른 protocol을 쓸 수 있지만 위 층에는 보통 <b>같은 interface</b>(LINK_SEND)를 내놓습니다. 그리고 physical channel의 특별한 성질을 link layer가 떠맡는다고 적습니다. 잡음에 덜 약하게 encode하고, 더 짧은 frame이 필요하면 나누고, 건너편이 받았다고 할 때까지 되풀이해 보낼 수 있습니다.']],
 h: `<p><b>슬라이드 18의 "host adaptor card"가 Kurose의 NIC입니다.</b> 둘 다 physical과 link를 한 곳에 묶는다고 적습니다. Kurose는 "hardware, software, firmware의 조합"이라고 한 걸음 더 풉니다. Keshav의 "software의 첫 층"과 맞닿는 말입니다.</p>
<p>Kurose의 service 목록이 슬라이드 17의 두 sublayer와 겹칩니다. link access와 MAC address가 Keshav의 MAC sublayer이고, reliable delivery와 flow control이 logical link control입니다. Kurose는 sublayer라는 낱말로 가르지 않고 한 줄로 늘어놓습니다. "(IP address와 다름!)"이라는 느낌표가 5.7절의 그림과 닿습니다. datalink의 주소는 이웃 사이의 것이고 network의 주소는 끝과 끝의 것입니다.</p>
<p>MIT 교재의 "mechanics를 감춘다"와 "같은 interface"는 이 절의 🤔가 말한 것, 곧 아래에는 깊이 의존하면서 위로는 고른 service를 내놓는다는 것을 교재의 말로 적은 것입니다. 교재는 physical을 따로 층으로 세우지 않습니다(5.7절의 🎬). Keshav가 physical의 일로 적은 coding과 synchronization을 교재는 link layer의 장 안에서 다룹니다(7.3절).</p>`,
 basis: `Kurose 강의 슬라이드 6.1의 "Link layer: introduction", "Link layer: services", "Host link-layer implementation" 장과 MIT 교재 7.2.2절(${skp(25)}–${skp(26)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`누가 다음에 말할지를 정하는 방법들. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-1">🧭 7.1절 Multiple Access 문제</a> · <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-10">🧭 7.10절 Ethernet</a>`, `frame의 오류를 찾기. <a class="xlink to-neteng" href="ch12-error-control.html#s12-1">🧭 12.1절 CRC와 Checksum</a>`, `LTE의 MAC도 같은 이름의 층입니다. 무선 자원을 누가 언제 쓸지를 정합니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-1">📡 무선 6.1–6.2절 MAC 기능과 구조</a> · 다시 보내는 일은 그 위의 RLC가 맡습니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-1">📡 무선 5.1절 RLC 기능과 구조</a>`]);

/* ---------------- 5.9 ---------------- */
o += h2('s5-9', '5.9', 'Network layer — Link를 이어 붙여 끝에서 끝으로');
o += book(19, '슬라이드 19–22', `<p><b>Network layer (슬라이드 19).</b></p>
<ul>
  <li>link들을 <b>logically concatenate</b>하여 <b>end-to-end link</b>라는 abstraction을 만듭니다.</li>
  <li>둘 사이의 <b>route를 계산</b>하여 end-system이 다른 어느 end-system과도 통신하게 합니다.</li>
  <li>datalink layer의 <b>idiosyncrasy</b>(저마다의 별난 점)를 감춥니다.</li>
  <li>network 전체에서 unique한 <b>address</b>를 줍니다.</li>
  <li><b>end-system과 intermediate system 양쪽에</b> 있습니다. end-system에서는 주로 datalink layer의 세부를 감춥니다(segmentation과 reassembly, error detection).</li>
</ul>
<p><b>intermediate system에서 (슬라이드 20).</b> routing protocol에 참여해 routing table을 만들고, packet을 forward하고, packet의 전송 순서를 schedule하고, 어느 packet을 drop할지 고릅니다.</p>
<p><b>Two types of network layers (슬라이드 21).</b></p>
<table>
  <tr><th>network</th><th>network layer가 하는 일</th></tr>
  <tr><td>datagram network</td><td>routing과 data forwarding을 둘 다 줍니다</td></tr>
  <tr><td>connection-oriented network</td><td><b>data plane</b>과 <b>control plane</b>을 가릅니다. data plane은 data를 forward하고 schedule할 뿐입니다(<b>모든 byte를 만집니다</b>). control plane은 routing, call-establishment, call-teardown을 맡습니다(<b>data byte를 만지지 않습니다</b>)</td></tr>
</table>
<p><b>예 (슬라이드 22).</b> postal network: 안에 routing table을 세우고, 편지를 source에서 destination으로 forward합니다. static routing이고 quality of service가 여럿입니다. Internet: network layer는 <b>Internet Protocol</b>이 줍니다. 모든 end-system과 intermediate system에 있고, end-to-end link의 abstraction을 주며, segmentation과 reassembly, packet-forwarding, routing, scheduling, unique한 IP address를 줍니다. <b>무엇 위에나 layer될 수 있지만 best-effort service뿐</b>입니다.</p>`);
o += why({ t: '"모든 byte를 만진다"와 "만지지 않는다"', q: '슬라이드 21은 connection-oriented network에서만 data plane과 control plane을 가른다고 합니다. 가르는 잣대가 "data byte를 만지는가"입니다. 왜 그것이 잣대일까?',
 h: `<p><b>얼마나 자주, 얼마나 빨리 해야 하는 일인가를 가르기 때문입니다.</b> data byte를 만지는 일은 packet마다 일어납니다. 초당 수백만 번. 틈이 없으니 단순해야 하고 hardware로 합니다. data byte를 만지지 않는 일(길을 정하고, call을 세우고 푸는 일)은 call마다 한 번, 또는 topology가 바뀔 때 한 번 일어납니다. 드물고, 복잡해도 되고, software로 합니다. 빠르기가 천 배, 만 배 다른 두 일을 한 덩어리로 두면 느린 쪽이 빠른 쪽의 발목을 잡습니다. 6.12절의 data와 control의 분리입니다.</p>
<p>connection-oriented network에서 이 금이 또렷한 까닭은 4.5절에 있습니다. call-establishment가 길을 <b>미리</b> 정해 switch에 적어 둡니다. 그 뒤의 data는 적힌 대로 넘기기만 하면 됩니다. 생각하는 일과 나르는 일이 <b>시간으로</b> 갈려 있습니다. 2.8절의 전화망이 그랬고 4장의 ATM이 그랬습니다.</p>
<p>datagram network에서는 슬라이드가 "둘 다 준다"고만 적습니다. packet마다 주소를 보고 갈 곳을 정하니 forwarding 안에 "어디로"라는 판단이 들어 있습니다. 미리 세우는 단계가 없습니다. 그래도 routing table을 만드는 일(슬라이드 20의 첫 줄)과 그 표를 보고 넘기는 일(둘째 줄)은 빠르기가 다릅니다. 슬라이드 20의 네 줄을 "자주 하는 일"과 "가끔 하는 일"로 다시 갈라 보면 forward, schedule, drop이 앞쪽이고 routing protocol이 뒤쪽입니다(이 문단은 이 노트의 풀이이고, 🎬의 Kurose가 datagram network에도 같은 금을 긋습니다).</p>
<p>network layer의 첫 줄 "end-to-end link라는 abstraction"도 짚어 둡니다. datalink는 이웃까지만 갑니다. network layer는 그 한 칸짜리 link들을 이어 붙여, 위 층에게 "저 멀리의 상대와 바로 이어진 것 같은" 긴 link 하나를 내놓습니다. 그 사이의 Ethernet, 위성, 전화선의 별난 점은 보이지 않습니다. 그래서 슬라이드 22의 마지막 줄이 나옵니다. IP는 무엇 위에나 얹힙니다. 아래의 무엇에도 기대지 않으려면 아래에 아무것도 바랄 수 없고, 그래서 best-effort뿐입니다(3.8절).</p>`,
 fig: fig(290, [T(20, 22, '한 switch 안의 두 plane', { w: 1 }), `<rect x="150" y="44" width="460" height="196" rx="10" fill="none" stroke="${C.k}" stroke-width="1.5"/>`, M(380, 62, 'intermediate system', { s: 11, c: 'k' }),
  B(180, 76, 400, 52, 'p', ['control plane: routing, call-establishment, call-teardown', 'data byte를 만지지 않음 · 가끔'], { s: 11.5 }), B(180, 172, 400, 52, 'g', ['data plane: forward, schedule', '모든 byte를 만짐 · packet마다'], { s: 11.5 }),
  `<g>${an('opacity', '0.15;1;1;0.15;0.15', 8, '0;0.05;0.2;0.3;1')}${A(380, 130, 380, 170, 'p')}${T(392, 154, '표를 적어 줌 (한 번)', { s: 11, c: 'p', w: 1 })}</g>`,
  ln(40, 198, 148, 198, C.g, 2), ln(612, 198, 720, 198, C.g, 2), ...[0, 1, 2, 3, 4].map(i => dot('g', '40;40;150;610;720;720', '198;198;198;198;198;198', 8, `0;${(0.3 + i * 0.1).toFixed(2)};${(0.36 + i * 0.1).toFixed(2)};${(0.42 + i * 0.1).toFixed(2)};${(0.48 + i * 0.1).toFixed(2)};1`, 5)),
  M(380, 272, '두 plane과 "touches every byte", "doesn\'t touch data bytes"는 슬라이드 21의 것입니다', { s: 11, c: 'k' })], '위에서 표를 한 번 적어 주고, 그 뒤 아래로 packet이 잇달아 지나갑니다.', true),
 think: ['슬라이드 20의 네 가지 일(routing table 만들기, forward, schedule, drop) 가운데 packet마다 하는 것과 가끔 하는 것을 가르세요. 이 책의 8장, 9장, 11장은 각각 어느 것을 다룹니까?', 'end-system의 network layer가 "datalink의 세부를 감춘다"는 예로 슬라이드는 segmentation과 reassembly를 듭니다. 위 층이 큰 packet을 내려 주고 link가 작은 frame만 받는다면 무엇이 일어나야 합니까?'],
 basis: `network layer의 일은 ${sd(19)}와 ${sd(20)}에, 두 종류와 data plane, control plane은 ${sd(21)}에, 우편과 Internet의 예는 ${sd(22)}에 있습니다. 빠르기로 가른 풀이, 시간으로 갈린다는 것, datagram network에서의 읽기, best-effort의 까닭은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '한 덩어리의 단순함을 내주고 빠른 길의 속도를 얻는다', lack: '<b>packet마다 쓸 수 있는 시간</b>. 모든 byte를 만지는 길에 복잡한 판단이 끼면 switch가 느려집니다', spare: '미리 일할 시간과 switch의 memory(표)', tech: '일을 data plane(나르기)과 control plane(정하기)으로 가릅니다. 정하는 일은 미리, 드물게 하고 그 결과를 표로 적어 둡니다.', ne: 12, paid: '<b>두 plane을 맞추는 일</b>. 표가 낡거나 control이 끊기면 data plane은 틀린 대로 계속 나릅니다. signaling이라는 protocol이 따로 듭니다',
 g: [['lack', 'packet마다 하는 판단', 80, 10], ['spare', '미리 적어 둔 표', 10, 65], ['paid', '두 plane을 맞추는 일', 5, 45]], note: '한 덩어리 → data plane과 control plane. 길이는 예시입니다.',
 h: '6.12절의 data와 control의 분리이고, 6.6절의 "흔한 경우를 빠르게"입니다. 흔한 일(넘기기)을 단순하게 만들려고 드문 일(정하기)을 떼어 냅니다. 2.8절, 4.5절에서 같은 맞바꿈을 봤습니다.',
 basis: `두 plane과 그 일은 ${sd(21)}에 있습니다. 치른 값으로 든 것(맞추는 일, 낡은 표)은 <b>이 노트의 풀이</b>입니다.` });
o += ana('배차 담당과 기사', `<p>배달 회사에는 <b>기사</b>와 <b>배차 담당</b>이 있습니다. 기사는 모든 봉투를 손으로 만집니다. 생각할 틈이 없으니 "이 동네 표가 붙은 것은 저 선반으로"만 압니다. 배차 담당은 봉투를 만지지 않습니다. 어느 동네를 어느 기사가 맡을지를 가끔 다시 짜서 표로 붙여 둡니다. 큰 단체 주문이 들어오면 배차 담당이 미리 차와 길을 잡아 두고, 그 뒤 기사는 정해진 대로 나르기만 합니다. 기사 한 명과 다음 기사가 봉투를 주고받아 멀리까지 이어 가니, 가게에게는 "집 앞까지 한 번에 가는 배달" 하나로 보입니다.</p>
${fig(120, [B(110, 14, 200, 36, 'p', ['배차 담당: 표를 짬 (가끔)'], { s: 11.5 }), `<g>${an('opacity', '0.2;1;0.2;0.2', 6, '0;0.1;0.25;1')}${A(210, 52, 210, 74, 'p')}</g>`, B(110, 76, 200, 30, 'g', ['기사: 표대로 나름'], { s: 11.5 }), ...[0, 1, 2, 3].map(i => dot('o', '340;340;680;680', '91;91;91;91', 6, `0;${(0.3 + i * 0.15).toFixed(2)};${(0.45 + i * 0.15).toFixed(2)};1`, 6)), ln(330, 91, 690, 91, C.k, 1.5), M(520, 60, '봉투는 기사의 손만 지나갑니다', { s: 11.5, c: 'n', w: 1 })], '표가 한 번 내려오고 봉투가 잇달아 지나갑니다.', true)}`);
o += video({ t: 'forwarding과 routing, 그리고 세 번째 층의 일', k: [[...K41, '"<b>Two key network-layer functions</b>"를 여행에 빗댑니다. <b>forwarding</b>은 packet을 router의 input link에서 맞는 output link로 옮기는 일이고 갈림목 하나를 지나는 것과 같습니다. <b>routing</b>은 source에서 destination까지의 길을 정하는 일이고 여행 전체를 짜는 것과 같습니다. 이어서 <b>data plane</b>(router마다의 local한 일)과 <b>control plane</b>(network 전체의 logic)을 가릅니다.']],
 m: [[...L10, '7.2.3절', 27, 'network layer의 일을 넷으로 적습니다. network attachment point에 <b>체계적인 이름</b>을 주고, 어느 link들을 지날지 <b>정하고</b>, segment를 담은 <b>packet을 만들고</b>, 그 길로 <b>forward</b>합니다. header의 핵심은 destination의 address입니다. packet switch마다 network layer가 제 표를 보고 나갈 link를 골라 link layer를 부르고, 닿은 쪽의 link layer는 제 header와 trailer를 떼고 <b>upcall</b>로 network layer에 올립니다. 끝에 닿으면 segment를 꺼내 end-to-end layer로 올립니다.']],
 h: `<p><b>Kurose는 슬라이드 21의 금을 datagram network에도 긋습니다.</b> Keshav(1997)는 data plane과 control plane을 connection-oriented network의 말로 적고 datagram network는 "둘 다 준다"고 했습니다. Kurose(2020)는 Internet의 router를 처음부터 두 plane으로 가릅니다. 4장의 제목이 data plane이고 5장의 제목이 control plane입니다. 잣대도 조금 다릅니다. Keshav는 "byte를 만지는가"로, Kurose는 "<b>router 하나의 일인가, network 전체의 일인가</b>"로 가릅니다.</p>
<p>control plane에 넣는 것도 다릅니다. Keshav는 routing과 함께 call-establishment와 call-teardown을 넣습니다. 연결을 세우고 푸는 일입니다. Kurose의 control plane에는 그것이 없습니다. Internet의 network layer에는 call이 없기 때문입니다(4.5절의 🎬).</p>
<p>MIT 교재의 네 가지 일은 슬라이드 19와 거의 겹칩니다(주소, route, forward). 교재에 있고 슬라이드에 없는 것은 <b>층이 실제로 맞물리는 모습</b>입니다. 내려갈 때는 부르고(LINK_SEND) 올라올 때는 upcall로 올린다는 것. 16.4절에서 본 그 upcall입니다. 슬라이드 20의 scheduling과 drop은 교재의 이 대목에 없습니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.1의 "Two key network-layer functions"와 data plane, control plane 장, MIT 교재 7.2.3절(${skp(27)}–${skp(28)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`network layer의 일을 하나씩 다룬 장. <a class="xlink to-neteng" href="ch08-switching.html#s8-1">🧭 8.1절 Switching</a> · <a class="xlink to-neteng" href="ch09-scheduling.html#s9-1">🧭 9.1절 Scheduling</a> · <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-1">🧭 10.1절</a> · <a class="xlink to-neteng" href="ch11-routing.html#s11-1">🧭 11.1절</a>`, `data와 control을 가르기. <a class="xlink to-neteng" href="ch06-system-design.html#s6-12">🧭 6.12절</a> · <a class="xlink to-neteng" href="ch02-telephone.html#s2-8">🧭 2.8절 Signaling</a> · <a class="xlink to-neteng" href="ch04-atm.html#s4-5">🧭 4.5절</a> · 올려 보내는 방법. <a class="xlink to-neteng" href="ch16-protocol-implementation.html#s16-4">🧭 16.4절 Upcalls</a>`, `LTE도 Control Plane과 User Plane을 가르고 protocol stack을 따로 그립니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

/* ---------------- 5.10 ---------------- */
o += h2('s5-10', '5.10', 'Transport layer — 거친 길 위에 쓸 만한 Link 만들기');
o += book(23, '슬라이드 23–25', `<p><b>Transport layer (슬라이드 23).</b> network는 <b>"raw"한 end-to-end service</b>를 줍니다. transport layer는 그 위에 <b>error-controlled, flow-controlled, multiplexed</b>된 end-to-end link라는 abstraction을 만듭니다.</p>
<table>
  <tr><th>일</th><th>슬라이드의 풀이</th></tr>
  <tr><td><b>error control</b></td><td>packet의 loss, corruption, duplication에도 message가 destination에 닿습니다. 잃은 packet을 다시 보내고, corrupt된 packet을 찾아 버리고 다시 보내며, duplicate를 찾아 버립니다</td></tr>
  <tr><td><b>flow control</b></td><td>전송 rate를 destination까지의 path가, 그리고 destination 스스로가 지금 견딜 수 있는 rate에 맞춥니다</td></tr>
  <tr><td><b>multiplexing</b> (슬라이드 24)</td><td>여러 application을 같은 end-to-end connection에 싣습니다. application마다의 identifier(<b>port number</b>)를 붙여, 받는 end-system이 들어온 packet을 맞는 application에 건네게 합니다</td></tr>
</table>
<p>어떤 transport layer는 더 적은 service를 줍니다. 예: 단순한 error detection만 하고 flow control도 retransmission도 없는 <b>lightweight transport layer</b>.</p>
<p><b>예 (슬라이드 25).</b> postal system에는 transport layer가 <b>없습니다</b>. 한다면 customer가 합니다. 잃은 편지를 알아채고<b>(how?)</b> 다시 보냅니다. Internet의 두 흔한 protocol은 TCP와 UDP입니다. <b>TCP</b>는 error control, flow control, multiplexing을 주고 <b>UDP</b>는 multiplexing만 줍니다.</p>`);
o += why({ t: '"우편에는 transport layer가 없다"', q: '슬라이드 25는 postal system에 transport layer가 없다고 하고, 있다면 customer가 한다고 합니다. 우체국이 등기처럼 확인해 주면 될 텐데, 왜 이 일이 "끝의 것"일까? 그리고 "잃은 편지를 어떻게 알아채나?"의 답은?',
 h: `<p><b>끝만이 "다 왔는가"를 알기 때문입니다.</b> 우체국이 구간마다 아무리 꼼꼼히 확인해도, 받는 사람의 책상에서 편지가 사라지면 우체국은 모릅니다. 편지가 닿았다는 것을 끝까지 확인할 수 있는 것은 받는 사람뿐이고, 그 답을 듣고 다시 보낼 수 있는 것은 보낸 사람뿐입니다. 5.7절의 그림에서 Transport부터 위가 가운데 system에 없는 것이 이 까닭입니다. 5.2절의 🎬에서 MIT 교재가 한 말과 같습니다. 아래 층의 확인은 다시 보내는 양을 줄여 줄 뿐, 끝의 확인을 없애지 못합니다.</p>
<p><b>"(how?)"의 답</b>: 편지에 <b>번호</b>를 매깁니다. 3번 다음에 5번이 오면 받는 사람이 4번이 빠진 것을 압니다. 또는 받는 사람이 "받았다"는 <b>답장</b>을 쓰고, 보낸 사람이 얼마 동안 답장이 없으면 잃었다고 봅니다. 12.3절의 sequence number와 12.7절의 timeout입니다(슬라이드에는 물음만 있고 이 답은 <b>이 노트의 풀이</b>입니다).</p>
<p>슬라이드 23의 낱말 "<b>raw</b>"가 이 층의 자리를 말해 줍니다. network layer는 끝에서 끝까지 닿는 길을 주지만 그 길은 거칩니다. 잃고, 깨뜨리고, 두 번 주고, 속도를 알려 주지 않고, 그 computer의 <b>어느 program</b>에게 온 것인지도 모릅니다. transport는 그 거친 길을 application이 쓸 만한 것으로 다듬습니다. 세 가지 일이 세 가지 거침에 맞습니다.</p>
<p>그런데 다듬는 데는 값이 듭니다. 다시 보내면 늦어지고, 순서를 맞추려면 기다립니다. 모든 application이 그 값을 치르고 싶지는 않습니다. 목소리는 늦은 것보다 빠진 것이 낫습니다. 그래서 <b>lightweight transport</b>가 있습니다. UDP는 셋 가운데 꼭 있어야 하는 하나, multiplexing만 줍니다. "어느 program에게"는 누구에게나 필요하고, 나머지는 application이 고릅니다. 5.12절의 물음(기능을 어느 층에 둘까)의 한 가지 답입니다.</p>`,
 fig: fig(290, [T(20, 22, '거친 길 세 가지와 다듬는 일 세 가지', { w: 1 }), B(60, 44, 300, 30, 'r', ['network가 주는 "raw"한 길'], { s: 12 }), B(400, 44, 300, 30, 'g', ['transport가 다듬은 것'], { s: 12 }),
  ...[['잃고, 깨뜨리고, 두 번 줌', 'error control'], ['얼마나 빨리 보내도 되는지 모름', 'flow control'], ['어느 application의 것인지 모름', 'multiplexing (port number)']].map(([a, b], i) => `<g>${an('opacity', '0.25;0.25;1;1', 8, `0;${0.1 + i * 0.22};${0.2 + i * 0.22};1`)}${B(60, 88 + i * 42, 300, 32, 'r', [a], { s: 11.5 })}${A(362, 104 + i * 42, 398, 104 + i * 42, 'k')}${B(400, 88 + i * 42, 300, 32, 'g', [b], { s: 11.5 })}</g>`),
  `<rect x="392" y="166" width="316" height="44" rx="6" fill="none" stroke="${C.o}" stroke-width="2" stroke-dasharray="6 4">${an('opacity', '0;0;1;1', 8, '0;0.8;0.9;1')}</rect>`, T(400, 232, 'UDP는 이 하나만, TCP는 셋 다', { s: 11.5, c: 'o', w: 1 }),
  M(380, 270, '세 가지 일과 TCP, UDP는 슬라이드 23–25의 것이고, 왼쪽 칸의 짝은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '세 줄이 차례로 켜지고 마지막에 맨 아래 줄에 테두리가 생깁니다.', true),
 think: ['우체국이 구간마다 수령 확인을 받는데도 받는 사람이 편지를 못 받는 경우를 둘 들어 보세요.', 'flow control은 "path가 견딜 수 있는 rate"와 "destination이 견딜 수 있는 rate" 둘에 맞춘다고 했습니다. 둘은 어떻게 다릅니까? 13장에서 각각을 찾아보세요.'],
 basis: `transport layer의 세 일은 ${sd(23)}와 ${sd(24)}에, lightweight transport는 ${sd(24)}에, 우편과 TCP, UDP는 ${sd(25)}에 있습니다. 끝만이 안다는 풀이, "(how?)"의 답, 세 거침과의 짝, UDP가 하나만 남긴 까닭은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '가운데의 확인을 덜고 끝에 일을 준다', lack: '<b>가운데 system의 일손</b>, 그리고 "정말 다 왔는가"를 가운데에서는 끝내 알 수 없다는 한계', spare: '끝의 computer의 CPU와 memory', tech: 'error control과 flow control을 끝의 transport layer에 둡니다. 가운데는 raw한 service만 줍니다.', ne: 3, paid: '<b>늦게 알아챔</b>. 가운데의 한 link에서 잃은 것을 끝에 닿을 때까지 모르고, 다시 보낼 때는 길 전체를 다시 지납니다',
 g: [['lack', '가운데가 하는 확인', 75, 10], ['spare', '끝이 하는 일', 15, 70], ['paid', 'loss를 알아채기까지의 시간', 10, 50]], note: 'hop마다 확인 → 끝에서 확인. 길이는 예시입니다.',
 h: '6.3절의 물음입니다. 무엇이 system 전체를 묶는가를 보고 일을 옮깁니다. 가운데(많은 flow가 지나가는 곳)의 일을 끝(제 flow만 보는 곳)으로 옮기면 가운데가 가벼워집니다. 3.8절의 endpoint control이고, 5.6절에서 본 대로 무선처럼 한 link가 유난히 나쁠 때는 그 link에서 먼저 메워 값을 줄입니다.',
 basis: `network가 raw한 service를 주고 transport가 그 위에 error control과 flow control을 만든다는 것은 ${sd(23)}에 있습니다. 치른 값(늦게 알아챔)은 <b>이 노트의 풀이</b>입니다.` });
o += ana('받는 집의 문 앞에서', `<p>배달은 <b>건물 현관</b>까지입니다. 그 건물의 <b>몇 호</b>에 줄지는 봉투에 적힌 호수를 보고 경비실이 가릅니다. 배달 회사는 "가끔 못 갈 수도 있다"고만 약속합니다. 중요한 주문이면 가게가 손님에게 <b>문자로 확인</b>하고, 답이 없으면 다시 보냅니다. 떡볶이 한 그릇이면 확인하지 않습니다. 다시 보내 봐야 불어 있기 때문입니다. 호수는 누구에게나 필요하고, 확인은 필요한 가게만 합니다.</p>
${fig(120, [B(90, 30, 150, 40, 'o', ['배달: 현관까지'], { s: 11.5 }), A(244, 50, 316, 50, 'k'), B(320, 30, 120, 40, 'g', ['경비실', '호수를 봄'], { s: 11 }), ...[0, 1, 2].map(i => `${B(540, 10 + i * 34, 100, 26, 'b', [`${i + 1}01호`], { s: 11 })}<g>${an('opacity', '0.15;0.15;1;1;0.15;0.15', 6, `0;${0.1 + i * 0.25};${0.15 + i * 0.25};${0.3 + i * 0.25};${0.35 + i * 0.25};1`)}${A(444, 50, 536, 23 + i * 34, 'g')}</g>`), M(300, 104, '호수(port number)가 있어야 맞는 집에 갑니다', { s: 12, c: 'n', w: 1 })], '경비실에서 세 집으로 화살표가 번갈아 켜집니다.', true)}`);
o += video({ t: '집과 아이들, 그리고 끝의 층', k: [[...K31, '"<b>Transport vs. network layer</b>"를 집에 빗댑니다. Ann의 집 아이 12명이 Bill의 집 아이 12명에게 편지를 보냅니다. host가 집, process가 아이, application message가 봉투 속의 편지, transport protocol이 집 안에서 형제들에게 편지를 나눠 주는 <b>Ann과 Bill</b>, network-layer protocol이 <b>postal service</b>입니다. network layer는 <b>host 사이</b>의, transport layer는 <b>process 사이</b>의 logical communication이라고 적습니다.'], [...K32, 'demultiplexing이 어떻게 되는지를 적습니다. segment마다 source와 destination의 <b>port number</b>가 있고, host는 IP address와 port number로 segment를 맞는 socket에 건넵니다.']],
 m: [[...L10, '7.2.4절', 29, 'network와 link layer가 함께 <b>best-effort network</b>를 주고 그것은 application에게 곤란한 성질들을 갖는다고 적습니다. end-to-end layer의 구실은 application에게 <b>덜 "interesting"하고 쓰기 쉬운</b> interface를 만드는 것입니다. 그 service를 셋으로 듭니다. presentation service, <b>transport service</b>(stream과 message를 segment로 나누고, 잃거나 겹치거나 순서가 바뀐 segment를 다룸), session service. application에 따라 end-to-end layer의 구현은 이 가운데 <b>전부, 일부, 또는 아무것도</b> 주지 않을 수 있다고 적습니다.']],
 h: `<p><b>Kurose의 비유가 Keshav의 우편 예와 같은 그림입니다.</b> 둘 다 우체국을 network layer에 놓습니다. Keshav는 "우편에는 transport layer가 없고 customer가 한다"고 했고, Kurose는 그 customer에게 이름을 줍니다. 집 안에서 편지를 나누는 Ann과 Bill이 transport입니다. Kurose의 비유가 짚는 것은 세 일 가운데 <b>multiplexing</b>입니다. 집(host)까지는 우체국이, 아이(process)까지는 Ann이. port number가 아이의 이름입니다.</p>
<p>MIT 교재의 "덜 interesting한"은 슬라이드 23의 "raw"를 뒤집은 말입니다. network가 주는 것은 재미있는(곤란한) 성질이 가득하고, 끝의 층이 그것을 심심하게(쓰기 쉽게) 만듭니다. 그리고 교재의 "전부, 일부, 또는 아무것도"가 Keshav의 lightweight transport입니다. Keshav는 그것을 TCP와 UDP라는 두 protocol로, 교재는 application이 골라 쓰는 여러 service로 적습니다.</p>
<p>교재의 transport service에는 flow control이 이 대목에 따로 나오지 않고, Keshav가 셋째로 든 multiplexing도 여기가 아니라 뒤의 7.5.1절에서 다룹니다. 세 일을 한 줄에 세운 것은 Keshav의 정리입니다.</p>`,
 basis: `Kurose 강의 슬라이드 3.1의 "Transport vs. network layer services and protocols" 장과 3.2의 "How demultiplexing works" 장, MIT 교재 7.2.4절(${skp(28)}–${skp(29)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`transport layer의 두 일을 다룬 장. <a class="xlink to-neteng" href="ch12-error-control.html#s12-3">🧭 12.3절 Sequence Number</a> · <a class="xlink to-neteng" href="ch12-error-control.html#s12-7">🧭 12.7절 NACK과 Timeout</a> · <a class="xlink to-neteng" href="ch13-flow-control.html#s13-1">🧭 13.1절 Flow Control 문제</a> · TCP의 header. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-8">🧭 15.8절 TCP</a>`, `무엇이 전체를 묶는가. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절 Bottleneck</a>`, `LTE의 RLC도 mode에 따라 다시 보내기를 하거나 하지 않습니다. 필요한 만큼만 다듬는다는 같은 생각입니다(TCP, UDP와 견준 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-1">📡 무선 5.1절 RLC 기능과 구조 — 세 가지 모드</a>`]);

/* ---------------- 5.11 ---------------- */
o += h2('s5-11', '5.11', 'Session, Presentation, Application — 위쪽의 세 층');
o += book(26, '슬라이드 26–29', `<p><b>Session layer (슬라이드 26).</b> <b>흔하지 않습니다</b>. full-duplex service, expedited data delivery, session synchronization을 줍니다.</p>
<ul>
  <li><b>duplex</b>: transport layer가 simplex이면 transport endpoint 둘을 이어 붙입니다.</li>
  <li><b>expedited data delivery</b>: 따로 둔 low-delay transport endpoint를 써서 어떤 message가 end-system의 queue에서 앞질러 가게 합니다.</li>
  <li><b>synchronization</b>: user가 data stream에 mark를 두고, 미리 정한 mark로 roll back하게 합니다.</li>
</ul>
<p><b>예 (슬라이드 27).</b> postal network: 회사에 shipping clerk과 receiving clerk이 따로 있다면 <b>chief clerk</b>이 둘을 관리해 duplex service의 abstraction을 줍니다. 어떤 message는 courier로 보내고(expedited), message 한 묶음을 모두 한꺼번에 배달하거나 아예 안 하게 주선할 수 있습니다. Internet에는 <b>표준 session layer가 없습니다</b>.</p>
<p><b>Presentation layer (슬라이드 28).</b> header를 다루는 다른 layer와 달리 <b>application data를 만집니다</b>. application 사이의 data representation의 차이(예: endian-ness)를 감춥니다. data를 encrypt할 수도 있습니다. 보통 ad hoc입니다. postal network에서는 translator가 내용을 번역해 chief clerk에게 줍니다. Internet에는 표준 presentation layer가 없고, 2 byte와 4 byte 정수의 <b>network byte order</b>만 정합니다.</p>
<p><b>Application layer (슬라이드 29).</b> network를 쓰는 application들의 모음입니다. <b>다른 어느 layer에도 service를 주지 않습니다</b>. 우편의 예로 전체를 다시 봅니다.</p>
<table>
  <tr><th>층</th><th>우편의 예 (슬라이드 29)</th></tr>
  <tr><td>application</td><td>우편을 쓰는 사람. manager가 recall letter 한 묶음을 보내려 합니다</td></tr>
  <tr><td>presentation</td><td>translator가 외국으로 가는 편지를 번역합니다</td></tr>
  <tr><td>session</td><td>chief clerk이 일부는 priority mail로, 일부는 regular mail로 보냅니다</td></tr>
  <tr><td>transport</td><td>mail clerk이 message를 보내고, ack가 없으면 다시 보냅니다</td></tr>
  <tr><td>network</td><td>postal system이 route를 계산하고 편지를 forward합니다</td></tr>
  <tr><td>datalink</td><td>편지가 비행기, 기차, 자동차로 실려 갑니다</td></tr>
  <tr><td>physical</td><td>편지 그 자체</td></tr>
</table>`);
o += why({ t: '"흔하지 않다", "ad hoc", "표준이 없다"', q: '아래 네 층에는 Ethernet, IP, TCP처럼 누구나 아는 이름이 있습니다. 위의 두 층(session, presentation)에 대해 슬라이드는 "not common", "usually ad hoc", "Internet에는 표준이 없다"고 적습니다. 왜 위쪽에서는 층이 굳지 않았을까?',
 h: `<p><b>application마다 바라는 것이 달라서 한 가지로 묶이지 않기 때문입니다.</b> 아래쪽 층의 일은 누구에게나 같습니다. bit를 옮기고, 이웃에게 frame을 주고, 끝까지 packet을 나르는 것. web이든 전화든 다르지 않습니다. 그래서 한 번 잘 만들어 모두가 씁니다(5.5절의 reuse).</p>
<p>위로 갈수록 일이 application의 뜻과 엮입니다. 슬라이드의 세 가지 session service를 봅니다. roll back할 mark를 어디에 둘지는 data의 <b>뜻</b>을 알아야 정합니다. 어떤 message가 급한지도 application만 압니다. presentation도 같습니다. 정수의 byte 순서는 기계적으로 바꿀 수 있지만, "이 4 byte가 정수인지 글자 넷인지"는 application이 알려 줘야 합니다. 슬라이드 28의 한 줄이 그것을 말합니다. 이 층은 header가 아니라 <b>application data를 만집니다</b>. 5.6절에서 본 벽(아래는 payload를 들여다보지 않는다)을 넘어야만 할 수 있는 일입니다.</p>
<p>그래서 실제로는 application이 이 일들을 <b>제 안에서</b> 합니다. 필요한 것만, 제게 맞는 순서로. 슬라이드의 "ad hoc"이 그 뜻입니다. Internet이 정한 것은 network byte order 하나뿐입니다. 누구나 header를 읽어야 하니 header 안의 정수만은 순서를 맞춰야 했습니다(이 문단은 이 노트의 풀이).</p>
<p>슬라이드 29의 표는 이 장의 우편 예를 한 번에 꿰어 줍니다. 한 가지 눈에 띄는 줄이 있습니다. physical이 "편지 그 자체"이고 datalink가 "비행기, 기차"입니다. 슬라이드 16에서는 기차와 비행기가 physical의 예였습니다. 비유가 층마다 딱 맞게 떨어지지는 않습니다. 층의 금을 어디에 긋느냐가 보는 이에 따라 조금씩 움직인다는 것의 작은 증거이고, 5.12절의 마지막 줄("기능을 다른 layer에 둘 수 있다")과 통합니다(이 문단은 이 노트의 읽기).</p>`,
 fig: fig(300, [T(20, 22, '아래는 누구에게나 같고, 위는 저마다 다르다', { w: 1 }), ...L7.map((t, i) => { const w = [150, 190, 230, 300, 380, 380, 380][i]; return `<g>${an('opacity', '0.25;0.25;1;1', 9, `0;${0.08 + (6 - i) * 0.11};${0.14 + (6 - i) * 0.11};1`)}<rect x="${250 - w / 2}" y="${46 + i * 30}" width="${w}" height="24" rx="4" fill="${C[LC[i]]}" fill-opacity="${i < 3 ? 0.12 : 0.3}" stroke="${C[LC[i]]}" ${i < 3 ? 'stroke-dasharray="5 4"' : ''}/>${M(250, 63 + i * 30, t, { s: 11.5, w: 1 })}</g>`; }),
  T(470, 62, 'application이 스스로', { s: 11.5, c: 'b', w: 1 }), T(470, 92, '보통 ad hoc', { s: 11.5, c: 'b', w: 1 }), T(470, 122, '흔하지 않음', { s: 11.5, c: 'b', w: 1 }), T(470, 152, 'TCP, UDP', { s: 11.5, c: 'g', w: 1 }), T(470, 182, 'IP', { s: 11.5, c: 'o', w: 1 }), T(470, 212, 'Ethernet 등', { s: 11.5, c: 'p', w: 1 }), T(470, 242, 'wire, wireless, satellite', { s: 11.5, c: 'p', w: 1 }),
  M(380, 284, '오른쪽의 말은 슬라이드 16–28의 것이고, 점선과 폭(얼마나 굳었나)은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '아래 층부터 차례로 켜집니다. 위의 세 층은 점선입니다.', true),
 think: ['file을 받다가 끊겼을 때 처음부터가 아니라 끊긴 곳부터 이어 받는 기능은 슬라이드 26의 세 service 가운데 무엇입니까? 그것을 transport layer에 둘 수 없는 까닭은 무엇입니까?', '암호화를 presentation layer에서 하면 그 아래 층들은 무엇을 볼 수 있고 무엇을 볼 수 없습니까? network layer에서 하면 어떻게 달라집니까?'],
 basis: `session layer는 ${sd(26)}와 ${sd(27)}에, presentation layer는 ${sd(28)}에, application layer와 우편의 일곱 줄은 ${sd(29)}에 있습니다. 위쪽이 굳지 않은 까닭, network byte order의 풀이, 비유가 어긋나는 곳의 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += ana('가게마다 다른 포장', `<p>배달 대행은 어느 가게의 것이든 똑같이 나릅니다. 그런데 <b>포장</b>은 가게마다 다릅니다. 국물이 있으면 랩을 씌우고, 케이크는 세워서 고정하고, 약은 봉인합니다. 무엇이 들었는지 아는 사람만 포장을 정할 수 있습니다. "모든 가게를 위한 표준 포장 부서"를 만들어 봐야 가게마다 "우리 것은 그렇게 싸면 안 된다"고 할 것입니다. 그래서 포장은 가게가 스스로 합니다.</p>
${fig(120, [...[['국물: 랩', 'b'], ['케이크: 세워서', 'g'], ['약: 봉인', 'p']].map(([t, c], i) => `<g>${an('opacity', '0.3;0.3;1;1;0.3;0.3', 6, `0;${(0.02 + i * 0.3).toFixed(2)};${(0.1 + i * 0.3).toFixed(2)};${(0.25 + i * 0.3).toFixed(2)};${(0.33 + i * 0.3).toFixed(2)};1`)}${B(150 + i * 160, 14, 140, 32, c, [t], { s: 11.5 })}</g>`), B(150, 62, 460, 28, 'o', ['배달 대행: 어느 것이든 똑같이'], { s: 11.5 }), M(380, 112, '위는 저마다, 아래는 한 가지', { s: 12, c: 'n', w: 1 })], '세 가게의 포장이 번갈아 켜집니다.', true)}`);
o += video({ t: '한 줄로 세울 수 없는 것들', m: [[...L10, '7.2.5절', 30, 'OSI가 end-to-end layer를 넷으로 나눈 것을 따르지 않는 까닭을 적습니다. application마다 transport, session, presentation service에 대한 요구가 <b>근본적으로 다르고</b>, 그것들을 적용해야 할 <b>순서조차 다를 수 있습니다</b>. layering은 ordering을 뜻하므로 한 가지 layering을 내놓기 어렵습니다. 예를 듭니다. printer로 보내는 file은 빠짐도 겹침도 없이 순서대로 가야 하고, file transfer는 block의 순서는 상관없이 결국 다 닿으면 되고, digital telephone은 순서는 맞아야 하지만 sample 몇 개가 빠져도 됩니다. 그래서 교재의 end-to-end layer는 application의 programmer가 골라 짜 맞추는 <b>service module의 unstructured library</b>입니다.']],
 k: [[...K15, 'Internet protocol stack을 다섯 층으로 그립니다. application 바로 밑이 transport이고, 그 사이에 session과 presentation은 없습니다.']],
 h: `<p><b>MIT 교재가 슬라이드의 "not common"과 "ad hoc"에 까닭을 줍니다.</b> Keshav는 위의 두 층이 흔하지 않다고만 적었습니다. 교재의 한 문장이 그 까닭입니다. "layering은 ordering을 뜻한다". 층으로 쌓는다는 것은 늘 같은 차례로 한다는 뜻인데, 위쪽의 일들은 application에 따라 차례가 달라집니다. 암호화를 먼저 하고 누를 것인가, 누르고 나서 암호화할 것인가. 한 줄로 세울 수 없으니 층이 되지 못하고 library가 됩니다.</p>
<p>교재의 세 예(printer, file transfer, telephone)는 5.10절의 lightweight transport와도 닿습니다. 세 application이 순서, 빠짐, 겹침에 대해 바라는 것이 다 다릅니다. 아래 층이 미리 한 가지로 정해 버리면 누군가에게는 맞지 않습니다.</p>
<p>교재는 presentation의 예로 RPC의 stub을 듭니다(${skp(23)}). stub이 data format과 semantics를 그 computer가 좋아하는 꼴로 옮깁니다. Keshav의 translator와 같은 구실입니다. 교재의 session service는 Keshav의 것과 내용이 다릅니다. 교재는 service를 찾고 handshake하고 binding하는 일을 들고(${skp(29)}), Keshav는 duplex, expedited delivery, synchronization을 듭니다. 같은 이름의 층에 무엇을 넣는지조차 책마다 다르다는 것이 "ad hoc"의 한 가지 증거입니다(마지막 문장은 이 노트의 풀이).</p>`,
 basis: `MIT 교재 7.2.1절(${skp(23)}), 7.2.4절(${skp(29)}), 7.2.5절(${skp(30)})과 Kurose 강의 슬라이드 1.5의 "Layered Internet protocol stack" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`application layer의 protocol 하나. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-9">🧭 15.9절 HTTP</a>`, `LTE는 암호화를 PDCP에 둡니다. 슬라이드 28이 presentation의 일로 든 것을 무선 구간의 한 층이 맡은 것이고, 기능을 다른 층에 둘 수 있다는 예입니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-3">📡 무선 4.3절 Security와 COUNT</a>`, `LTE의 보안 전체. <a class="xlink to-security" href="../security/index.html">🔐 LTE Security 트랙</a>`]);

/* ---------------- 5.12 ---------------- */
o += h2('s5-12', '5.12', '왜 일곱 층인가 — 층의 수를 세어 보기');
o += book(30, '슬라이드 30–31', `<p><b>Layering (슬라이드 30).</b> 복잡한 문제를 더 작고 단순한 조각으로 나눴습니다. application에게 sophisticated한 service를 줍니다. 각 layer가 위 layer에게 clean한 abstraction을 줍니다.</p>
<p><b>Why seven layers? (슬라이드 31).</b></p>
<ul>
  <li>top과 bottom이 필요합니다. <b>2</b>.</li>
  <li>physical link를 감춰야 하니 datalink가 필요합니다. <b>3</b>.</li>
  <li>end-to-end의 action과 hop-by-hop의 action이 둘 다 필요하니 적어도 network와 transport layer가 필요합니다. <b>5</b>.</li>
  <li>session과 presentation layer는 그리 중요하지 않고 자주 무시됩니다.</li>
  <li>그래서 <b>적어도 5</b>가 필요하고, <b>7은 지나쳐 보입니다</b>.</li>
  <li>기능을 <b>다른 layer에 둘 수 있다</b>는 점에 주의합니다.</li>
</ul>`);
o += why({ t: '2, 3, 5, 그리고 7', q: '슬라이드 31은 층을 하나씩 더해 가며 셉니다. 2, 3, 5. 층을 하나 더할 때마다 대는 까닭이 다릅니다. 층은 무엇이 있을 때 생겨야 할까?',
 h: `<p><b>감춰야 할 서로 다른 것이 있을 때입니다.</b> 슬라이드의 셈을 따라갑니다.</p>
<ul>
  <li><b>2</b>: 쓰는 사람(application)과 bit를 옮기는 것(physical). 맨 위와 맨 아래는 없을 수 없습니다.</li>
  <li><b>3</b>: physical link는 종류가 많고 별납니다. 그것을 "이웃에게 frame을 준다"는 한 가지 꼴로 감추는 datalink가 듭니다. <b>link의 다름</b>을 감춥니다.</li>
  <li><b>5</b>: 여기에서 둘이 한꺼번에 늡니다. 까닭이 "hop-by-hop과 end-to-end가 둘 다 필요해서"입니다. network layer는 hop마다 일하며 <b>길의 다름</b>(몇 hop인지, 어느 link들인지)을 감춥니다. transport layer는 끝에서만 일하며 <b>길의 거침</b>(loss, 순서)을 감춥니다. 5.7절의 그림에서 가운데 system에 있고 없고가 갈리는 금이 이 둘 사이입니다. 일하는 <b>자리</b>가 다르니 한 층일 수 없습니다.</li>
</ul>
<p>session과 presentation에는 이런 까닭이 약합니다. 5.11절에서 본 대로 그것들이 감추는 것은 application마다 다르고, application이 스스로 하는 편이 낫습니다. 그래서 "적어도 5, 7은 지나치다"입니다.</p>
<p>마지막 줄이 이 장의 맺음입니다. <b>기능과 층은 한 몸이 아닙니다.</b> error를 고치는 일은 datalink에 둘 수도 있고(5.8절의 logical link control) transport에 둘 수도 있고(5.10절) 둘 다에 둘 수도 있습니다. 암호화는 presentation에도, network에도, datalink에도 둘 수 있습니다. 층의 그림은 "어디에 둘 <b>수 있는가</b>"를 보여 주는 지도이고, "어디에 둘 <b>것인가</b>"는 설계자가 그때의 모자람을 보고 정합니다. 5.6절의 tension과 6장의 맞바꿈이 그 판단의 도구입니다.</p>
<p>슬라이드 30의 세 줄이 이 장 전체의 요약입니다. 나눴고, 쌓아서 좋은 service를 만들었고, 층마다 깔끔한 abstraction을 줍니다. 그리고 슬라이드 11–12가 그 값을 적었습니다(이 절의 풀이는 이 노트의 것입니다).</p>`,
 fig: fig(290, [T(20, 22, '층을 하나씩 더해 가는 셈', { w: 1 }), ...[['Application', 'b', 0, '2: top'], ['Transport', 'g', 2, '5: end-to-end의 일'], ['Network', 'o', 2, '5: hop-by-hop의 일'], ['Datalink', 'p', 1, '3: physical link를 감춤'], ['Physical', 'p', 0, '2: bottom']].map(([t, c, step, why], i) => `<g>${an('opacity', '0.12;0.12;1;1', 9, `0;${0.08 + step * 0.22};${0.16 + step * 0.22};1`)}${B(120, 46 + i * 36, 220, 28, c, [t], { s: 12 })}${T(360, 65 + i * 36, why, { s: 11.5, c: 'n', w: 1 })}</g>`),
  `<g>${an('opacity', '0;0;0.8;0.8', 9, '0;0.72;0.82;1')}<rect x="560" y="46" width="160" height="60" rx="6" fill="none" stroke="${C.k}" stroke-dasharray="5 4"/>${M(640, 70, 'Session', { s: 11.5, c: 'k' })}${M(640, 92, 'Presentation', { s: 11.5, c: 'k' })}${M(640, 126, '자주 무시됨', { s: 11, c: 'k' })}</g>`,
  M(380, 244, '적어도 5, 7은 지나쳐 보인다', { s: 12.5, c: 'n', w: 1 }), M(380, 272, '2, 3, 5의 셈과 그 까닭은 슬라이드 31의 것입니다', { s: 11, c: 'k' })], '맨 위와 맨 아래(2), datalink(3), network와 transport(5)가 차례로 켜지고, 마지막에 점선의 두 층이 나타납니다.', true),
 think: ['4.5절의 ATM switch는 연결마다 state를 두고 QoS를 다룹니다. 그것은 이 셈에서 hop-by-hop의 일입니까, end-to-end의 일입니까? ATM의 층은 Internet의 다섯 층에 어떻게 맞춰집니까(15.1절)?', '"기능을 다른 layer에 둘 수 있다"의 예를 이 장에서 셋 찾아보세요. 각각 아래에 두면 무엇이 좋고 위에 두면 무엇이 좋습니까?'],
 basis: `맺음의 세 줄은 ${sd(30)}에, 2, 3, 5의 셈과 "7 seems to be excessive", 기능을 다른 layer에 둘 수 있다는 것은 ${sd(31)}에 있습니다. 감춰야 할 것으로 푼 것, 일하는 자리가 다르다는 것, 기능과 층이 한 몸이 아니라는 읽기는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '층을 더할 때마다 얻는 것과 치르는 것', lack: '<b>감추지 못한 다름</b>. 층이 적으면 한 층이 여러 가지 다름(link의 종류, 길, 거침)을 한꺼번에 떠안아 복잡해집니다', spare: 'header의 bit와 층을 넘기는 처리', tech: '감출 것이 뚜렷이 다르고 일하는 자리가 다를 때에만 층을 세웁니다. 5층이 그 금이고, 그 위는 application에 맡깁니다.', ne: 7, paid: '<b>층마다의 값</b>. header가 하나 더 붙고, 넘기는 일이 한 번 더 들고, 숨겨지는 정보가 한 겹 더 생깁니다. 쓰이지 않는 층은 값만 치릅니다',
 g: [['lack', '한 층이 떠안는 다름', 85, 20], ['spare', 'packet마다의 header', 5, 35], ['paid', '층을 넘기는 횟수', 10, 50]], note: '층 2개 → 5개. 길이는 예시입니다.',
 h: '6.7절의 hierarchy가 층의 수를 고를 때 하는 저울질과 같습니다. 층이 많을수록 한 층이 단순해지고 넘는 값이 늘어납니다. 7이 지나쳐 보인다는 것은 여섯째와 일곱째 층이 값만큼 감춰 주지 못한다는 뜻입니다.',
 basis: `5가 필요하고 7이 지나쳐 보인다는 것은 ${sd(31)}에 있습니다. 층마다의 값으로 푼 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('몇 단계를 거칠 것인가', `<p>가게에서 손님까지 몇 손을 거칠지 정합니다. 주방과 손님은 꼭 있어야 합니다(둘). 길이 저마다 다르니 그것을 아는 <b>기사</b>가 듭니다(셋). 먼 곳은 기사 한 명으로 안 되니 <b>구간을 잇는 배차</b>와, 끝에서 "잘 받았는지" <b>확인하는 일</b>이 듭니다(다섯). 여기에 "포장 검수 담당"과 "주문 묶음 담당"을 층으로 더 세울 수도 있지만, 가게마다 하는 방식이 달라 대부분 가게 안에서 알아서 합니다. 손이 하나 늘 때마다 넘겨주는 시간과 장부가 하나씩 늡니다.</p>
${fig(120, [...[['주방', 'b'], ['확인', 'g'], ['배차', 'o'], ['기사', 'p'], ['길', 'p']].map(([t, c], i) => `<g>${an('opacity', '0.2;0.2;1;1', 8, `0;${0.05 + [0, 2, 2, 1, 0][i] * 0.25};${0.12 + [0, 2, 2, 1, 0][i] * 0.25};1`)}${B(110 + i * 112, 30, 96, 36, c, [t], { s: 12 })}</g>`), M(380, 96, '꼭 있어야 하는 것부터 놓으면 다섯에서 멈춥니다', { s: 12, c: 'n', w: 1 })], '양 끝, 기사, 가운데 둘의 순서로 켜집니다.', true)}`);
o += video({ t: '"application이 가장 잘 안다"', m: [[...L10, '7.2.5절', 31, '층을 더 세우지 않는 까닭을 design principle로 적습니다. <b>The end-to-end argument: the application knows best.</b> application이 제게 정말 필요한 통신이 무엇인지 가장 잘 알고, 아래의 network layer가 data를 나르는 것 말고 다른 기능을 구현하려 들면 application이 바란 것과 꼭 맞지 않을 위험이 있으며, 맞지 않으면 application이 <b>어차피 다시 구현</b>해야 합니다. 예는 file transfer입니다. 끝에서 checksum을 확인하는 일은 link layer에 checksum이 있어도 없앨 수 없습니다. 그렇다고 link의 checksum이 쓸모없는 것은 아니고, 그것은 correctness가 아니라 <b>performance enhancement</b>입니다. 이 argument는 절대적인 결정 기법이 아니라 다른 argument와 견줘 볼 것이라고 맺습니다.']],
 k: [[...K45, '"<b>The IP hourglass</b>"를 그립니다. 위에는 HTTP, SMTP, QUIC, DASH, RTP와 TCP, UDP가, 아래에는 Ethernet, WiFi, Bluetooth, PPP, PDCP와 copper, radio, fiber가 있고, 가운데의 좁은 허리에 <b>IP 하나</b>가 있습니다. Internet의 "thin waist"입니다. network layer protocol은 하나이고 수십억 대의 장치가 모두 구현해야 하며, physical, link, transport, application layer에는 protocol이 많습니다.']],
 h: `<p><b>슬라이드 31의 "적어도 5"와 "기능을 다른 layer에 둘 수 있다"에 MIT 교재가 원칙의 이름을 붙입니다.</b> Keshav는 session과 presentation이 "그리 중요하지 않다"고만 했습니다. 교재는 왜 그런지를 한 줄로 말합니다. application이 가장 잘 안다. 그리고 "둘 수 있다"에 판단의 잣대를 줍니다. 아래에 두는 것은 correctness를 위해서가 아니라 performance를 위해서이고, 그 이득이 값보다 클 때만 둡니다. 5.6절과 5.10절의 맞바꿈을 한 원칙으로 묶은 것입니다.</p>
<p>교재의 file transfer 예는 5.2절의 Keshav의 예와 같은 application입니다. Keshav는 그것으로 "protocol이 무엇인가"를 보였고, 교재는 "어느 층에 둘 것인가"를 보입니다. 한 예를 장의 처음과 끝에서 다시 만난 셈입니다.</p>
<p>Kurose의 hourglass는 슬라이드 31의 셈을 다른 쪽에서 봅니다. Keshav는 층이 <b>몇 개</b>여야 하는지를 세고, Kurose는 층마다 protocol이 <b>몇 가지</b>인지를 셉니다. 위와 아래는 많고 가운데(network)만 하나입니다. 5.5절의 decouple이 가장 잘 드러나는 그림입니다. 허리가 하나이니 그 위와 아래가 서로를 모르고 따로 자랍니다. Kurose는 다음 장에서 그 허리에 middlebox가 붙어 굵어지고 있다고 덧붙입니다. 3.8절의 🎬에서 본 것입니다. 아래쪽 목록에 LTE의 PDCP가 link의 하나로 들어 있다는 것도 눈에 띕니다.</p>`,
 basis: `MIT 교재 7.2.5절(${skp(30)}–${skp(31)})과 Kurose 강의 슬라이드 4.5의 "The IP hourglass" 두 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`층의 수를 고르는 저울. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절 Hierarchy</a> · 끝에 맡기는 철학. <a class="xlink to-neteng" href="ch03-internet.html#s3-8">🧭 3.8절 Endpoint control</a>`, `세 network의 층을 나란히 놓고 보기. <a class="xlink to-neteng" href="ch15-common-protocols.html#s15-1">🧭 15.1절 세 network의 Protocol Stack</a>`, `LTE는 datalink에 해당하는 자리를 PDCP, RLC, MAC의 셋으로 더 나눴습니다. 무선 link가 유난히 별나서 감출 것이 많기 때문으로 읽을 수 있습니다(이 문장은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-3">📡 무선 1.5.3절 무선 프로토콜 구조</a>`]);

export const PB = o;
