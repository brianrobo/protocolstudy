import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const DNSV = ['6lRcMh5Yphg'], IPV = ['sdIpLuIR1ZY', 'H9DivCEFuUg'];

/* ---------------- 10.5 ---------------- */
o += h2('s10-5', '10.5', 'Subnetting과 CIDR — 경계를 움직이기');
o += book(12, '슬라이드 12–14', `<p><b>Subnetting (슬라이드 12).</b> 관리자가 자기 network <b>안에서</b> IP address를 무리 지을 수 있게 합니다. 슬라이드의 그림은 address 하나와 mask를 위아래로 놓습니다. mask의 1이 이어진 부분이 network number, 0인 부분이 host입니다. 그 아래에 같은 subnet에 속한 address 세 개가 예로 나옵니다(앞의 세 byte가 같고 마지막 byte만 다릅니다).</p>
<p><b>CIDR (슬라이드 13).</b> class 방식에서는 중간 크기의 망이 <b>class B를 골라야</b> 했고, 공간이 낭비됐습니다. address space가 <b>바닥나 갔습니다</b>. 해법:</p>
<ul>
  <li>class C address 여러 개를 <b>block 하나로</b> 나타낼 방법을 줍니다. 그러면 class C 공간을 쓸 수 있습니다.</li>
  <li><b>CIDR mask</b>를 씁니다.</li>
  <li>생각은 subnet mask와 아주 비슷합니다. 다른 점은 <b>모든 router가 그것을 쓰기로 합의해야</b> 한다는 것입니다. subnet mask는 network 밖에서는 보이지 않습니다.</li>
</ul>
<p><b>CIDR, 이어서 (슬라이드 14).</b> 그림 한 장입니다. 32 bit address 둘(block의 처음과 끝)을 위아래로 놓고 앞의 <b>21 bit</b>가 같음을 보입니다. 그 block은 <b>class C network 여덟 개</b>이고, class C network 하나는 address 256개입니다.</p>
${note('두 그림은 해상도가 낮아 숫자를 다 읽지는 못했습니다. 슬라이드 12의 address는 135.104.5.x로, 슬라이드 14의 block은 /21과 "eight class C networks", "256 addresses = 1 class C network"로 읽었습니다. 이 노트의 계산: 32 − 21 = 11 bit가 host 쪽이므로 2<sup>11</sup> = 2,048개이고, 256 × 8과 같습니다. 예로는 200.10.0.0/21(200.10.0.0부터 200.10.7.255까지)을 씁니다.')}`);
o += why({ t: 'subnet mask와 CIDR mask는 무엇이 다른가', q: '둘 다 "여기까지가 network 쪽"이라고 알려 주는 mask입니다. 그런데 슬라이드는 CIDR만 "모든 router가 합의해야 한다"고 하고, subnet mask는 "밖에서 보이지 않는다"고 합니다. 왜 한쪽은 조용히 되고 한쪽은 온 Internet의 합의가 필요했을까?',
 h: `<p>경계를 움직이는 <b>방향</b>이 다릅니다. subnetting은 경계를 <b>오른쪽으로</b>(host 쪽으로) 옮깁니다. class B 망 하나를 받은 조직이 host 16 bit 가운데 8 bit를 subnet 번호로 씁니다. 바깥의 router에게 이 조직은 여전히 class B 망 하나입니다. packet을 조직의 문 앞까지만 가져다주면 되고, 안에서 어느 subnet으로 갈지는 <b>안쪽 router만</b> 알면 됩니다. 그래서 아무에게도 알릴 필요가 없습니다.</p>
<p>CIDR은 경계를 <b>왼쪽으로</b>(network 쪽으로) 옮깁니다. class C 여덟 개를 묶어 21 bit짜리 망 하나로 봅니다. 이번에는 <b>바깥의 router</b>가 달라져야 합니다. 앞 bit가 110이니 "24 bit가 network number"라고 읽던 router가 "아니, 이 block은 21 bit"라고 읽어야 합니다. 경계를 address의 앞 bit에서 읽지 않고 <b>routing 정보에 딸려 온 mask</b>에서 읽어야 하므로, routing protocol과 표의 모양이 바뀝니다. 한 곳이라도 옛 방식이면 길이 어긋납니다. 얻은 것은 둘입니다. 망의 크기를 2의 거듭제곱 어디로든 맞출 수 있고, 이어진 block을 표의 한 줄로 묶을 수 있습니다.</p>`,
 fig: fig(270, [T(20, 22, '경계를 어느 쪽으로 옮기나', { w: 1 }), T(20, 70, 'class B', { s: 12, c: 'k', w: 1 }), `<rect x="150" y="52" width="270" height="28" rx="3" fill="${C.b}" opacity="0.85"/>`, `<rect x="420" y="52" width="270" height="28" rx="3" fill="${C.g}" opacity="0.6"/>`, M(285, 71, 'network 16 bit', { s: 11.5, c: 'n', w: 1 }), M(555, 71, 'host 16 bit', { s: 11.5, c: 'n', w: 1 }),
  T(20, 126, 'subnetting', { s: 12, c: 'o', w: 1 }), `<rect x="150" y="108" width="270" height="28" rx="3" fill="${C.b}" opacity="0.85"/>`, `<rect x="420" y="108" width="135" height="28" rx="3" fill="${C.o}" opacity="0.85">${an('width', '0;135;135', 6, '0;0.4;1')}</rect>`, `<rect x="555" y="108" width="135" height="28" rx="3" fill="${C.g}" opacity="0.6"/>`, M(487, 127, 'subnet', { s: 11.5, c: 'n', w: 1 }), M(622, 127, 'host', { s: 11.5, c: 'n', w: 1 }), T(700, 127, '→', { c: 'o', w: 1 }),
  T(20, 182, 'class C', { s: 12, c: 'k', w: 1 }), `<rect x="150" y="164" width="405" height="28" rx="3" fill="${C.b}" opacity="0.85"/>`, `<rect x="555" y="164" width="135" height="28" rx="3" fill="${C.g}" opacity="0.6"/>`, M(350, 183, 'network 24 bit', { s: 11.5, c: 'n', w: 1 }), `<rect x="504" y="164" width="51" height="28" rx="3" fill="${C.r}" opacity="0.9">${an('opacity', '0;0;0.9;0.9', 6, '0;0.5;0.7;1')}</rect>`, M(622, 183, 'host', { s: 11.5, c: 'n', w: 1 }), T(700, 183, '←', { c: 'r', w: 1 }),
  M(380, 220, '주황: 안쪽에서만 아는 경계(밖은 모름). 빨강: CIDR이 host 쪽으로 돌린 3 bit(/21)', { s: 11.5, c: 'k' }), M(380, 244, '빨간 3 bit만큼 class C 여덟 개가 한 block이 됩니다. 바깥 router가 모두 알아야 합니다', { s: 12, c: 'n', w: 1 })], '주황 칸이 오른쪽으로 자라고, 빨간 칸이 왼쪽에서 켜집니다.', true),
 think: ['host가 2,000대인 조직에 class B를 주면 address 몇 개가 놉니다. /21 block을 주면 몇 개가 놉니까?', '200.10.0.0/21을 받은 ISP가 그 가운데 200.10.4.0/24를 떼어 다른 길로 알리면, 그 address로 가는 packet은 어느 줄을 따를까요? (8.5절의 longest prefix match)'],
 basis: `subnetting은 ${sd(12)}에, CIDR의 까닭과 "모든 router가 합의해야 한다", "subnet mask는 밖에서 보이지 않는다"는 ${sd(13)}에(슬라이드는 까닭을 물음으로 남깁니다), /21의 그림은 ${sd(14)}에 있습니다. 경계를 옮기는 방향으로 둘을 가른 설명과 그림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '단순한 router를 내주고 address를 아낀다', lack: '<b>address space</b>와 routing table의 자리. 중간 크기의 망마다 class B를 주면 금세 바닥납니다', spare: 'router의 계산 능력과, routing protocol을 고칠 수 있는 여지', tech: '경계를 address의 앞 bit에서 읽지 않고 <b>mask</b>로 따로 알립니다. 망의 크기를 필요에 맞추고, 이어진 block을 한 줄로 묶습니다.', ne: 2, paid: '<b>모든 router의 합의</b>(routing protocol이 mask를 날라야 함)와, 길이가 제각각인 prefix 가운데 가장 긴 것을 찾는 <b>더 어려운 lookup</b>',
 g: [['lack', '놀고 있는 address', 85, 15], ['spare', 'router의 계산 능력', 30, 70], ['paid', 'lookup의 어려움', 15, 60]], note: 'class → CIDR. 길이는 예시입니다.',
 h: '8.5절에서 router가 trie로 longest prefix match를 해야 했던 까닭이 여기에 있습니다. address를 아낀 값을 router의 lookup이 치르고 있습니다.',
 basis: `낭비와 exhaustion, 합의의 필요는 ${sd(13)}에 있습니다. lookup이 어려워진다는 것은 8장 슬라이드 26(longest prefix match)에 기댄 <b>이 노트의 풀이</b>입니다.` });
o += ana('아파트 단지와 동', `<p>우체국에게 "행복 아파트"는 주소 하나입니다. 단지 안에 101동, 102동이 있다는 것은 <b>관리 사무소만</b> 알면 됩니다. 우체부는 단지 입구까지만 가져다 놓습니다. 단지가 동을 새로 나눠도 우체국에 알릴 필요가 없습니다(subnetting). 거꾸로, 작은 빌라 여덟 채가 나란히 있다면 우체국은 "○○로 10번지부터 17번지까지는 한 묶음"으로 다루고 싶습니다. 이것은 <b>우체국의 분류표</b>를 고쳐야 하는 일이고, 전국의 우체국이 같은 표기법을 써야 합니다(CIDR).</p>
${fig(150, [B(40, 30, 300, 90, 'o', ['', '', ''], {}), M(190, 50, '행복 아파트 (밖에서는 주소 하나)', { s: 12, c: 'o', w: 1 }), ...[0, 1, 2].map(i => B(60 + i * 92, 66, 80, 40, 'k', [(101 + i) + '동'], { s: 12 })), ...Array.from({ length: 8 }, (_, i) => `<rect x="${420 + i * 38}" y="66" width="32" height="40" rx="4" fill="${C.b}" opacity="0.8"/>`), `<rect x="414" y="58" width="310" height="56" rx="8" fill="none" stroke="${C.r}" stroke-width="2.5" stroke-dasharray="6 4">${an('opacity', '0.2;1;0.2', 3)}</rect>`, M(570, 50, '빌라 여덟 채를 한 묶음으로', { s: 12, c: 'r', w: 1 }), M(380, 142, '왼쪽은 단지 안의 일, 오른쪽은 우체국 모두가 알아야 하는 일', { s: 11.5, c: 'k' })], '깜박이는 점선이 새로 생긴 묶음입니다.', true)}`);
o += video({ t: '/x로 적는 address', k: [['4.3', 'The Internet Protocol', IPV, '<b>CIDR</b>을 한 장으로 정의합니다. address의 subnet 부분은 <b>길이가 아무렇게나</b> 될 수 있고, a.b.c.d/x로 적으며 x가 subnet 부분의 bit 수입니다. 예는 200.23.16.0/23입니다. 이어서 ISP가 자기 block 200.23.16.0/20을 <b>/23 block 여덟 개</b>로 잘라 조직들에게 나눠 주는 표를 보입니다.']],
 h: `<p><b>같은 산수, 반대 방향.</b> Keshav 슬라이드 14는 class C 여덟 개를 <b>묶어</b> /21 하나로 만듭니다. Kurose는 /20 하나를 <b>잘라</b> /23 여덟 개로 만듭니다. 둘 다 3 bit를 옮기는 같은 산수입니다. 묶기는 router의 표를 줄이는 쪽에서, 자르기는 ISP가 address를 나눠 주는 쪽에서 본 것입니다.</p>
<p>Kurose 강의에서는 subnet mask와 CIDR mask의 구분이 흐려져 있습니다. /24를 "subnet mask"라고 부르고 같은 표기를 ISP의 block에도 씁니다. class가 사라진 뒤에는 둘이 <b>같은 것</b>이 되었기 때문입니다(이 문장은 이 노트의 풀이). Keshav의 "모든 router가 합의해야 한다"는 그 합의가 아직 진행 중이던 때의 말입니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.3의 "Subnets"(subnet mask: /24), "IP addressing: CIDR", "IP addresses: how to get one?"(ISP block 표) 장들을 읽고 적었습니다. MIT 교재 7장에는 mask나 CIDR이 없습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 위치 등록에도 "묶음의 크기를 필요에 맞춘다"는 생각이 있습니다. 망은 단말에게 TA 여러 개의 목록(TAI list)을 주어, 등록 구역의 크기를 단말마다 다르게 잡습니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-5">📡 무선 2.5절</a>`, `길이가 다른 prefix 가운데 가장 긴 것을 찾는 방법은 8장에 있습니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`]);

/* ---------------- 10.6 ---------------- */
o += h2('s10-6', '10.6', 'DHCP, IPv6, ATM의 Address');
o += book(15, '슬라이드 15–17', `<p><b>Dynamic host configuration (슬라이드 15).</b> host 여럿이 IP address의 <b>pool</b>을 나눠 쓰게 합니다. <b>Dynamic Host Configuration Protocol (DHCP)</b>입니다.</p>
<ol>
  <li>새로 켜진 컴퓨터가 subnet에 <b>discover</b>를 broadcast합니다.</li>
  <li>DHCP server들이 IP address를 <b>offer</b>합니다.</li>
  <li>host가 하나를 골라, 그 server를 가리키는 <b>request</b>를 broadcast합니다.</li>
  <li>다른 server들은 offer를 거두고, 고른 server가 <b>ack</b>를 보냅니다.</li>
  <li>다 쓰면 host가 <b>release</b>를 보냅니다.</li>
</ol>
<p>IP address에는 <b>lease</b>가 있어서 유효한 시간이 제한됩니다. lease가 끝나면 server가 그 address를 다시 씁니다. Point-to-Point Protocol (PPP)도 비슷한 기법을 씁니다.</p>
<p><b>IPv6 (슬라이드 16).</b> 32 bit address space는 언젠가 바닥날 것입니다. IPv6는 <b>128 bit</b>로 늘립니다. 주요 특징:</p>
<ul>
  <li><b>classless</b> address</li>
  <li>여러 level의 aggregation: registry, provider, subscriber, subnet</li>
  <li>여러 종류의 multicast, 그리고 <b>anycast</b></li>
  <li>IPv4와의 interoperability</li>
</ul>
<p><b>ATM network의 addressing (슬라이드 17).</b> <b>Network Service Access Point (NSAP)</b> address를 씁니다. 길이가 가변입니다(7–20 byte). hierarchy가 여러 level입니다. 국가 또는 국제 naming authority, addressing domain, subnet.</p>`);
o += why({ t: 'address에 왜 유효 기간을 두나', q: 'host가 다 쓰면 release를 보낸다고 했습니다. 그렇다면 release를 받을 때 address를 되찾으면 될 텐데, 왜 lease라는 시간 제한을 따로 두었을까?',
 h: `<p>release가 <b>오지 않을 수 있기</b> 때문입니다. 노트북은 덮개를 닫고 나가 버리고, 전원이 뽑히고, 망에서 벗어납니다. 이런 host는 release를 보내지 못합니다. server가 release만 믿으면 그런 address는 영영 "쓰는 중"으로 남고, pool이 조금씩 새어 나가 바닥납니다.</p>
<p>lease는 약속을 뒤집습니다. "돌려준다고 할 때까지 네 것"이 아니라 <b>"계속 쓰겠다고 하지 않으면 내 것"</b>입니다. host는 살아 있는 동안 lease를 갱신하고, 사라진 host의 address는 가만히 있어도 server에게 돌아옵니다. server는 host가 왜 사라졌는지 알 필요도, 확인하러 다닐 필요도 없습니다. 6장의 <b>soft state</b>입니다. 값은 갱신 message와, lease가 끝날 때까지 놀리는 address입니다. lease를 길게 잡으면 message가 줄고 놀리는 시간이 늘고, 짧게 잡으면 그 반대입니다.</p>`,
 fig: fig(250, [T(20, 22, 'address pool과 lease', { w: 1 }), B(40, 50, 150, 130, 'k', ['', '', '', ''], {}), M(115, 68, 'DHCP server의 pool', { s: 11.5, c: 'k', w: 1 }), M(115, 196, '옅음 = 빌려준 것', { s: 11, c: 'k' }), ...[0, 1, 2].map(i => `<rect x="60" y="${82 + i * 30}" width="110" height="24" rx="4" fill="${C.b}" opacity="${i === 2 ? 0.85 : 0.2}">${i === 1 ? an('opacity', '0.2;0.2;0.85;0.85', 8, '0;0.7;0.8;1') : ''}</rect>` + M(115, 99 + i * 30, '.' + (11 + i), { s: 11.5, c: 'n', w: 1 })),
  B(320, 50, 170, 50, 'g', ['host A', '갱신하며 계속 씀'], { s: 12 }), B(320, 130, 170, 50, 'r', ['host B', '말없이 사라짐'], { s: 12 }), `<g>${an('opacity', '1;1;0.15;0.15;1', 8, '0;0.3;0.4;0.95;1')}<rect x="324" y="134" width="162" height="42" rx="6" fill="none" stroke="${C.r}" stroke-width="2"/></g>`,
  T(530, 70, 'A의 lease', { s: 11.5, c: 'g', w: 1 }), `<rect x="530" y="78" width="180" height="12" rx="4" fill="${C.g}">${an('width', '180;60;180;60;180', 8)}</rect>`, T(530, 150, 'B의 lease', { s: 11.5, c: 'r', w: 1 }), `<rect x="530" y="158" width="180" height="12" rx="4" fill="${C.r}">${an('width', '180;0;0;180', 8, '0;0.7;0.99;1')}</rect>`,
  M(430, 212, 'B의 막대가 0이 되면 address .12가 pool로 돌아옵니다. release는 없었습니다', { s: 12, c: 'n', w: 1 }), M(380, 236, 'address와 host는 이 노트의 예입니다', { s: 11, c: 'k' })], 'A의 막대는 줄다가 다시 찹니다(갱신). B의 막대는 끝까지 줄고 address가 돌아옵니다.', true),
 think: ['discover와 request를 왜 broadcast로 보낼까요? 새로 켜진 컴퓨터가 아직 모르는 것을 꼽아 보세요.', 'host 100대가 address 60개의 pool을 나눠 쓸 수 있으려면 어떤 가정이 필요할까요? 6장의 어느 기법과 같은가요?'],
 basis: `DHCP의 다섯 단계와 lease는 ${sd(15)}에 있습니다. release가 오지 않는 경우와 soft state로 읽은 것, 그림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '갱신 message를 내주고 address를 돌려받는다', lack: '<b>IP address</b>. host마다 하나씩 영구히 주면 모자랍니다', spare: 'host가 늘 켜져 있지는 않다는 사실, 그리고 약간의 message', tech: 'address를 pool에 두고 <b>lease</b>로 빌려줍니다. 갱신하지 않으면 저절로 돌아옵니다.', ne: 10, paid: '켤 때마다의 <b>discover–offer–request–ack</b>, 주기적인 <b>갱신</b>, 그리고 address가 host에게 <b>고정되지 않는다</b>는 것(그 address로 host를 찾기가 어려워짐)',
 g: [['lack', '필요한 address 수', 85, 40], ['spare', '꺼져 있는 host', 55, 55], ['paid', 'DHCP message', 0, 30]], note: '고정 배정 → pool과 lease. 길이는 예시입니다.',
 h: '두 기법이 겹쳐 있습니다. 모두가 한꺼번에 켜지지는 않는다는 데 기댄 <b>statistical multiplexing</b>(pool)과, 돌려받기를 timer에 맡긴 <b>soft state</b>(lease)입니다.',
 basis: `pool, lease, 재사용은 ${sd(15)}에 있습니다. 두 기법으로 읽은 것과 "host를 찾기 어려워진다"는 <b>이 노트의 풀이</b>입니다.` });
o += ana('도서관의 사물함', `<p>도서관에 사물함이 60개 있고 이용자는 100명입니다. 한 사람에게 하나씩 <b>영구히</b> 주면 40명은 못 씁니다. 그래서 입구에서 <b>그날 쓸 사물함</b>을 빌려줍니다. 나갈 때 열쇠를 반납하면 좋지만 깜박하고 가는 사람이 있습니다. 그래서 규칙을 둡니다. <b>"네 시간마다 연장하지 않으면 자동 반납."</b> 사서는 누가 집에 갔는지 일일이 확인할 필요가 없습니다. 시간이 지나면 사물함은 저절로 돌아옵니다.</p>
${fig(150, [...Array.from({ length: 10 }, (_, i) => `<rect x="${60 + i * 44}" y="36" width="36" height="46" rx="4" fill="${[1, 4, 6].includes(i) ? C.b : '#eef1f5'}" stroke="${C.k}" opacity="0.85">${i === 4 ? an('fill', `${C.b};${C.b};#eef1f5;#eef1f5`, 6, '0;0.55;0.65;1') : ''}</rect>`), B(540, 34, 180, 50, 'o', ['"네 시간마다 연장,', '아니면 자동 반납"'], { s: 11.5 }), `<rect x="236" y="92" width="36" height="8" rx="3" fill="${C.r}">${an('width', '36;0;0', 6, '0;0.6;1')}</rect>`, M(254, 120, '연장 안 함', { s: 11, c: 'r', w: 1 }), M(380, 142, '막대가 다 줄면 사물함이 비워집니다. 반납하러 오지 않아도 됩니다', { s: 11.5, c: 'k' })], '다섯째 사물함의 막대가 줄고, 사물함이 빕니다.', true)}`);
o += video({ t: 'DHCP와 IPv6, 그 뒤의 이야기', k: [['4.3', 'The Internet Protocol', IPV, '<b>DHCP</b>: 목표는 host가 망에 "들어올 때" server에게서 address를 동적으로 받는 것입니다. 쓰는 address의 lease를 갱신할 수 있고, address를 재사용하게 합니다. message 넷(discover, offer, request, ack) 가운데 <b>앞의 둘은 optional</b>이라고 표시합니다. DHCP는 address만 주지 않습니다. <b>첫 hop router의 주소, DNS server의 name과 주소, network mask</b>도 줍니다.<br><b>IPv6</b>: 동기는 32 bit address의 소진이고, 덧붙여 <b>40 byte 고정 길이 header</b>로 처리를 빠르게 하는 것입니다. checksum, fragmentation, option을 header에서 뺐습니다. 옮겨 가는 방법은 <b>tunneling</b>입니다.']],
 m: [[10, 'Layering and Link Layer', 'r0o9DJmvYNg', '7.8.4절', 105, 'DHCP는 없습니다. 다만 ARP를 설명한 끝에, station이 "내 위 계층 주소를 아는 사람?" 하고 묻거나 <b>주소를 하나 배정해 달라고</b> 요청하는 reverse 방식이 있다고 한 줄로 적습니다.']],
 h: `<p><b>Kurose가 뒷이야기를 줍니다.</b> Keshav 슬라이드 16은 "32 bit는 언젠가 바닥날 것"이라고 내다봅니다. Kurose 강의 슬라이드는 그 뒤를 적습니다. ICANN이 마지막 IPv4 block을 지역 registry에 나눠 준 것이 <b>2011년</b>입니다. 그런데도 IPv6로의 이동은 "25년째 진행 중"이고, Google에 IPv6로 오는 client가 30%쯤입니다. 그 사이를 메운 것은 Keshav 슬라이드에 없는 <b>NAT</b>입니다.</p>
<p>Keshav 슬라이드 16의 "IPv4와의 interoperability"는 Kurose에서 tunneling 그림 넉 장이 됩니다. IPv6 datagram을 IPv4 datagram의 <b>payload로 실어</b> IPv4 router들을 건넙니다. 11.11절에서 multicast가 쓴 것과 같은 수입니다. ATM의 NSAP address(슬라이드 17)는 두 강의에 없습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.3의 "DHCP" 여섯 장, "IP addressing: last words", "IPv6: motivation", "IPv6 datagram format", "Transition from IPv4 to IPv6", "IPv6: adoption" 장들을, MIT는 교재 7.8.4절의 마지막 문단(${skp(106)})을 읽고 적었습니다. 7.8절은 사례 연구 절이라 10강에서 실제로 다루는지는 확인하지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 random access에서 eNB는 응답(RAR)에 임시 식별자(Temporary C-RNTI)를 실어 줍니다. 아직 아무 식별자도 없는 단말이 망에 들어오며 하나를 받는다는 점이 DHCP와 닮았습니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-9">📡 무선 6.9절 Random Access</a>`, `soft state의 원리는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절</a> · pool을 나눠 쓰는 원리는 <a class="xlink to-neteng" href="ch06-system-design.html#s6-4">🧭 6.4절</a>`, `packet을 다른 packet에 실어 건네는 tunneling은 11장의 multicast에서도 봤습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-11">🧭 11.11절</a>`]);

/* ---------------- 10.7 ---------------- */
o += h2('s10-7', '10.7', 'Name Resolution과 DNS');
o += book(18, '슬라이드 18–19', `<p><b>Name resolution (슬라이드 18).</b> <b>name server</b>가 합니다. 본질은 name을 찾아 address를 돌려주는 것입니다. 한곳에 모으는(centralized) 설계는:</p>
<table>
  <tr><th>좋은 점</th><th>나쁜 점</th></tr>
  <tr><td><b>consistent</b>(어디서 물어도 답이 같음)</td><td><b>single point of failure</b></td></tr>
  <tr><td></td><td>load가 한곳에 몰림</td></tr>
</table>
<p><b>DNS (슬라이드 19).</b> <b>분산된</b> name server입니다.</p>
<ul>
  <li>name server 하나는 domain 몇 개를 <b>책임집니다</b>(authoritative server).</li>
  <li>domain의 일부에 대한 책임을 <b>child에게 delegate</b>할 수 있습니다.</li>
  <li><b>root server</b>는 여러 벌로 복제(replicate)되어 있습니다.</li>
  <li>local server가 query에 답하지 못하면 <b>root에게 묻고</b>, root는 답을 delegate합니다.</li>
  <li>답은 <b>cache에 두고 time out</b>시킵니다.</li>
</ul>`);
o += why({ t: 'cache한 답에 왜 유효 기간을 두나', q: '한 번 알아낸 address를 cache에 두면 다음부터는 root까지 갈 필요가 없습니다. 그런데 슬라이드는 "cache하고 time out시킨다"고 합니다. 오래 둘수록 이득일 텐데 왜 일부러 버릴까?',
 h: `<p>10.1절에서 name과 address를 나눈 까닭이 <b>"표만 고치면 옮길 수 있다"</b>였습니다. cache는 그 표의 <b>사본</b>입니다. 원본을 고쳐도 세상에 흩어진 사본은 그대로입니다. 사본에 유효 기간이 없으면 옮긴 기계는 옛 address로 영영 불리고, indirection으로 산 자유가 사라집니다.</p>
<p>그렇다고 사본을 두지 않으면 query마다 root부터 내려와야 합니다. root는 온 세상의 query를 받게 되어, 분산한 보람이 없습니다. time out은 그 사이의 타협입니다. 사본은 <b>잠깐 틀릴 수 있지만 언젠가는 반드시 고쳐집니다</b>. 원본의 주인이 사본을 일일이 찾아다니며 지울 필요도 없습니다(누가 사본을 가졌는지도 모릅니다). 이것도 soft state입니다. centralized 설계가 가진 단 하나의 장점인 <b>consistency</b>를 조금 내주고, 그 값으로 load와 failure의 문제를 푼 것입니다.</p>`,
 fig: fig(270, [T(20, 22, '첫 query와 둘째 query', { w: 1 }), B(30, 110, 100, 44, 'b', ['host'], { s: 12 }), B(200, 100, 150, 64, 'o', ['local server', 'cache'], { s: 12 }), B(450, 40, 130, 40, 'k', ['root'], { s: 12 }), B(450, 112, 130, 40, 'k', ['.edu'], { s: 12 }), B(450, 184, 130, 40, 'g', ['cornell.edu'], { s: 12 }), ln(130, 132, 200, 132, C.z, 2), ...[60, 132, 204].map(y => ln(350, 132, 450, y, C.z, 1.5)),
  `<circle r="6" fill="${C.r}"><animate attributeName="cx" values="130;200;450;350;450;350;450;350;130;130" keyTimes="0;0.06;0.14;0.2;0.28;0.34;0.42;0.48;0.56;1" dur="10s" repeatCount="indefinite"/><animate attributeName="cy" values="132;132;60;132;132;132;204;132;132;132" keyTimes="0;0.06;0.14;0.2;0.28;0.34;0.42;0.48;0.56;1" dur="10s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.56;0.58;1" dur="10s" repeatCount="indefinite"/></circle>`,
  `<circle r="6" fill="${C.g}"><animate attributeName="cx" values="130;130;200;130;130" keyTimes="0;0.65;0.72;0.8;1" dur="10s" repeatCount="indefinite"/><animate attributeName="cy" values="140;140;140;140;140" dur="10s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.63;0.65;0.8;0.82;1" dur="10s" repeatCount="indefinite"/></circle>`,
  T(610, 64, '"그건 .edu에게"', { s: 11, c: 'k' }), T(610, 136, '"그건 cornell.edu에게"', { s: 11, c: 'k' }), T(610, 208, '"address는 이것"', { s: 11, c: 'g', w: 1 }), `<rect x="210" y="170" width="130" height="10" rx="4" fill="${C.o}">${an('width', '0;0;130;40;40', 10, '0;0.48;0.5;0.95;1')}</rect>`, M(275, 196, 'cache의 남은 시간', { s: 11, c: 'o', w: 1 }),
  M(300, 250, '빨강: 첫 query는 위에서부터 내려갑니다. 초록: 둘째는 cache에서 바로 답합니다. 막대가 다 줄면 다시 묻습니다', { s: 11, c: 'k' })], '슬라이드 19의 다섯 줄을 이 노트가 그림으로 옮긴 것입니다. domain은 예입니다.', true),
 think: ['root server가 "복제되어 있다"는 것은 centralized 설계의 두 약점 가운데 무엇을 풀어 줄까요? 복제본끼리 내용이 달라질 걱정은 왜 크지 않을까요?', 'time out을 아주 길게(한 달) 잡은 name과 아주 짧게(10초) 잡은 name은 각각 어떤 서비스에 어울릴까요?'],
 basis: `centralized 설계의 득실은 ${sd(18)}에, delegation, 복제, cache와 time out은 ${sd(19)}에 있습니다. cache를 "표의 사본"으로 보고 time out의 까닭을 푼 것, 그림은 <b>이 노트의 풀이</b>입니다. 같은 관찰(cache가 낡을 수 있어 "best-effort" 변환이다)이 Kurose 강의 슬라이드 2.4의 "Caching DNS Information"에 있습니다.` });
o += trade({ t: '늘 맞는 답을 내주고 빠르고 튼튼한 답을 산다', lack: 'name server의 <b>처리 능력</b>과 <b>availability</b>. 한곳에서 모두 답하면 몰리고, 그곳이 서면 모두 섭니다', spare: 'name과 address의 짝이 <b>드물게</b> 바뀐다는 사실', tech: '책임을 hierarchy대로 나눠 맡기고(delegation), root는 복제하고, 답은 <b>cache</b>해 두었다가 time out시킵니다.', ne: 6, paid: '<b>consistency</b>. 원본이 바뀐 뒤에도 time out까지는 옛 답이 돌아다닙니다. 첫 query는 여러 server를 거치느라 느립니다',
 g: [['lack', 'root가 받는 query', 90, 15], ['spare', '바뀌지 않는 짝', 80, 80], ['paid', '낡은 답이 돌아다니는 시간', 0, 30]], note: 'centralized → 분산과 cache. 길이는 예시입니다.',
 h: '6장의 common case 최적화입니다. 흔한 경우(같은 name을 또 묻고, 답은 그대로)를 빠르게 하고, 드문 경우(답이 바뀜)는 조금 틀려도 되게 했습니다.',
 basis: `consistent, single point of failure, load는 ${sd(18)}에, cache와 time out은 ${sd(19)}에 있습니다. 저울질로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('114 안내와 동네 수첩', `<p>전국의 전화번호를 <b>안내소 한 곳</b>이 모두 가지고 있으면 답은 늘 같지만, 전화가 몰리고 그곳이 쉬는 날에는 아무도 번호를 못 찾습니다. 그래서 나눕니다. 중앙 안내소는 "부산 번호는 <b>부산 안내소</b>에 물으세요"까지만 답하고, 부산 안내소가 자기 지역을 책임집니다. 그리고 한 번 알아낸 번호는 <b>내 수첩</b>에 적어 둡니다. 다음에는 안내소에 걸 필요가 없습니다. 다만 수첩의 번호는 상대가 번호를 바꾸면 틀리게 됩니다. 그래서 적은 날짜를 함께 적고, 오래된 것은 다시 확인합니다.</p>
${fig(150, [B(40, 40, 140, 56, 'b', ['나', '수첩(cache)'], { s: 12 }), A(182, 68, 240, 68, 'k'), B(244, 40, 160, 56, 'k', ['중앙 안내소', '"부산에 물으세요"'], { s: 11.5 }), A(406, 68, 464, 68, 'k'), B(468, 40, 160, 56, 'g', ['부산 안내소', '번호를 답함'], { s: 11.5 }), `<rect x="36" y="36" width="148" height="64" rx="8" fill="none" stroke="${C.o}" stroke-width="2.5">${an('opacity', '0;0;1;1', 5, '0;0.5;0.6;1')}</rect>`, `<circle cy="118" r="7" fill="${C.r}">${an('cx', '110;324;548;110;110', 5, '0;0.2;0.4;0.55;1')}</circle>`, T(650, 62, '다음부터는', { s: 11.5, c: 'o', w: 1 }), T(650, 80, '수첩에서', { s: 11.5, c: 'o', w: 1 }), M(380, 142, '수첩에는 적은 날짜를 함께 적습니다', { s: 11.5, c: 'k' })], '점이 한 바퀴 돌고 나면 수첩에 테두리가 켜집니다.', true)}`);
o += video({ t: 'DNS를 처음부터 끝까지', k: [['2.4', 'The Domain Name System: DNS', DNSV, '"왜 DNS를 한곳에 모으지 않나?"를 묻고 넷을 답합니다. single point of failure, traffic의 양, 먼 database, 유지 관리. 한마디로 <b>scale하지 않는다</b>. 그다음 query 하나를 따라갑니다. <b>iterated query</b>는 물어본 server가 "나는 모르지만 저 server에게 물어라"고 답하는 방식이고, <b>recursive query</b>는 물어본 server가 대신 알아 오는 방식입니다(위쪽 server의 짐이 무거워집니다). cache는 TTL이 지나면 사라지고, 그래서 DNS는 <b>"best-effort" 변환</b>입니다.']],
 h: `<p><b>Keshav의 다섯 줄이 Kurose에서는 열여덟 장입니다.</b> Keshav 슬라이드 19의 "root에게 묻고, root는 답을 delegate한다"는 Kurose의 iterated query 그림에서 여덟 걸음이 됩니다. host → local server → root → TLD → authoritative, 그리고 되돌아옵니다. Kurose가 보태는 것 가운데 셋이 눈에 띕니다.</p>
<ul>
  <li><b>local DNS server는 hierarchy에 속하지 않습니다.</b> host의 query를 받아 대신 hierarchy를 돌아다니는 대리인입니다. Keshav 슬라이드의 "local server"가 이것입니다.</li>
  <li><b>record의 종류.</b> A(name → address)만 있는 것이 아니라 NS(domain → 그 domain의 name server), CNAME(별명 → 진짜 name), MX(mail server)가 있습니다. delegation은 NS record로 이루어집니다.</li>
  <li><b>보안.</b> root에 대한 DDoS, 가짜 답을 끼워 넣는 spoofing과 cache poisoning. Keshav 슬라이드에는 보안 이야기가 없습니다.</li>
</ul>`,
 basis: `Kurose 강의 슬라이드 2.4(18장)의 "DNS: services, structure", "Local DNS name servers", "DNS name resolution: iterated query / recursive query", "Caching DNS Information", "DNS records", "DNS security" 장들을 읽고 적었습니다. MIT 6.033의 14강(Distributed naming)은 읽을거리(교재 Part I 4.4절, DNS 사례 연구)를 구하지 못해 쓰지 않았습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE에서도 name이 쓰이는 곳이 있습니다. HeNB는 접속할 때 쓴 security gateway(SeGW)의 이름을 SeGW 인증서의 이름과 대조합니다. DNS가 없으면 그 이름은 SeGW의 IP 주소입니다. <a class="xlink to-security" href="../security/ch13-henb.html#s13-4-1">🔐 보안 13.4.1절</a>`, `cache와 time out은 6장의 두 기법이 만난 것입니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절 Common Case</a> · <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절 Soft State</a>`]);

/* ---------------- 10.8 ---------------- */
o += h2('s10-8', '10.8', 'Datalink Address 찾기 — ARP');
o += book(20, '슬라이드 20–21', `<p><b>Datalink layer address 찾기 (슬라이드 20).</b> datalink layer address의 가장 흔한 형식은 <b>IEEE 802</b>입니다. 슬라이드의 그림은 address를 둘로 나눕니다. 앞쪽은 <b>vendor code</b>, 뒤쪽은 그 vendor가 붙이는 <b>interface 번호</b>입니다. 맨 앞의 두 bit는 global/local과 group/individual을 가립니다.</p>
<p>datalink layer address는 보통 <b>마지막 hop</b>에서 알아야 합니다. 그림: source에서 network를 건너는 동안 packet은 [IP | DATA]이고, 마지막 Ethernet에서 [ETH | IP | DATA]가 됩니다. destination에는 IP address와 802 address가 둘 다 적혀 있습니다.</p>
<p><b>ARP (슬라이드 21).</b> local subnet에 있는 기계의 datalink layer address를 얻습니다.</p>
<ul>
  <li>IP address를 담은 query를 local LAN에 <b>broadcast</b>합니다.</li>
  <li>그 address의 <b>주인</b>(또는 proxy)이 자기 address로 답합니다.</li>
  <li><b>모든 host</b>는 ARP request를 듣고 답해야 합니다. laser printer도!</li>
  <li>답은 <b>ARP cache</b>에 두고 time out시킵니다.</li>
  <li>point-to-point LAN에서는 <b>ARP server</b>가 필요합니다. 번역을 server에 등록해 두고, broadcast하는 대신 ARP server에게 묻습니다.</li>
</ul>`);
o += why({ t: '여기에는 왜 server가 없나', q: 'name → IP address는 name server의 hierarchy를 세워서 풀었습니다. IP address → datalink address는 왜 server도 표도 없이 "그냥 모두에게 외치기"로 풀까?',
 h: `<p>물어볼 범위가 다르기 때문입니다. name은 <b>온 세상</b>에서 찾아야 합니다. 모두에게 외칠 수 없으니 hierarchy를 따라 내려갑니다. datalink address는 <b>같은 LAN 안</b>에서만 뜻이 있습니다. IP address의 network 부분을 보고 packet이 이미 맞는 subnet에 도착했으니, 찾는 상대는 <b>이 줄에 붙어 있는 몇십 대 가운데 하나</b>입니다. 그리고 LAN은 본디 broadcast가 공짜인 곳입니다(7장). 외치면 모두 듣습니다.</p>
<p>외치기에는 server가 못 주는 장점이 있습니다. <b>미리 해 둘 일이 없습니다.</b> 기계를 꽂기만 하면 됩니다. 등록도, 관리자도, server의 주소를 알아내는 일도 없습니다. interface card를 갈아 끼워 datalink address가 바뀌어도 cache가 time out되면 저절로 고쳐집니다. 값은 모든 기계가 남의 query까지 <b>다 들어야</b> 한다는 것과, LAN이 커지면 외침이 넘친다는 것입니다. broadcast가 안 되는 망(point-to-point)에서는 이 수를 쓸 수 없어 ARP server를 둡니다. DNS 쪽의 해법으로 돌아가는 셈입니다.</p>`,
 fig: fig(260, [T(20, 22, '외치고, 한 대만 답합니다', { w: 1 }), ln(80, 130, 700, 130, C.k, 3), ...[['A', 'b', 130, '묻는 쪽'], ['B', 'k', 290, ''], ['C', 'g', 450, '주인'], ['D', 'k', 610, '']].flatMap(([n, c, x, t]) => [ln(x, 96, x, 130, C.k, 2), B(x - 50, 56, 100, 40, c, [n + (t ? ' (' + t + ')' : '')], { s: 12 })]),
  ...[290, 450, 610].map(x => `<circle r="6" fill="${C.r}"><animate attributeName="cx" values="130;${x};${x}" keyTimes="0;0.35;1" dur="7s" repeatCount="indefinite"/><animate attributeName="cy" values="130;130;130" dur="7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.35;0.4;1" dur="7s" repeatCount="indefinite"/></circle>`),
  `<circle r="6" fill="${C.g}"><animate attributeName="cx" values="450;450;130;130" keyTimes="0;0.5;0.85;1" dur="7s" repeatCount="indefinite"/><animate attributeName="cy" values="130;130;130;130" dur="7s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.48;0.5;0.9;1" dur="7s" repeatCount="indefinite"/></circle>`,
  M(380, 162, '빨강: "이 IP address의 주인은 누구?" (broadcast, 모두 들음)', { s: 11.5, c: 'r', w: 1 }), M(380, 184, '초록: "나다. 내 datalink address는 이것" (C만 답함)', { s: 11.5, c: 'g', w: 1 }), `<g>${an('opacity', '0;0;1;1', 7, '0;0.85;0.9;1')}${B(60, 200, 190, 30, 'o', ['A의 ARP cache에 적음'], { s: 11.5 })}</g>`, M(480, 222, 'B와 D는 듣고 버립니다. 그래도 들어야 합니다', { s: 11.5, c: 'k' }), M(380, 248, '슬라이드 21의 순서를 이 노트가 그림으로 옮겼습니다', { s: 11, c: 'k' })], '빨간 점 셋이 퍼지고, 초록 점 하나가 돌아옵니다.', true),
 think: ['destination이 같은 LAN에 없으면(다른 subnet) ARP로 누구의 address를 물어야 할까요? 슬라이드의 "주인 또는 proxy"와 이어 생각해 보세요.', 'IEEE 802 address는 vendor code + 번호여서 온 세상에서 유일합니다. 그런데 왜 이것을 그대로 routing에 쓰지 않고 IP address를 따로 둘까요? (10.3절의 aggregation)'],
 basis: `802 address의 구조와 "마지막 hop"은 ${sd(20)}에(그림은 원본을 보고 설명했습니다), ARP의 다섯 줄은 ${sd(21)}에 있습니다. server가 없는 까닭과 그 값은 <b>이 노트의 풀이</b>이고, "broadcast 기능을 이용해 표를 필요할 때 채운다"는 설명이 Saltzer·Kaashoek 교재 7.8.4절(${skp(105)})에 있습니다.` });
o += ana('복도에서 이름 부르기', `<p>택배 기사가 "행복 아파트 101동"까지는 주소로 찾아왔습니다. 그런데 상자에는 <b>"김민수"</b>라고만 적혀 있고 몇 호인지 모릅니다. 기사는 복도에서 외칩니다. <b>"김민수 씨 계세요?"</b> 모든 집이 듣지만 한 집만 문을 엽니다. "저예요, 304호요." 기사는 수첩에 적어 둡니다. 다음에는 외치지 않고 304호로 갑니다. 민수가 이사 가면 수첩의 줄은 얼마 뒤 지워지고, 기사는 다시 외칩니다. 이 방법은 복도 하나에서는 잘 통하지만, 온 도시에 대고 외칠 수는 없습니다.</p>
${fig(150, [B(40, 50, 130, 50, 'b', ['택배 기사', '"김민수 씨?"'], { s: 11.5 }), ...[301, 302, 303, 304, 305].map((n, i) => `<rect x="${230 + i * 96}" y="40" width="80" height="70" rx="6" fill="${n === 304 ? '#eaf6ee' : '#f4f6f9'}" stroke="${n === 304 ? C.g : C.k}" stroke-width="${n === 304 ? 2.5 : 1.5}">${n === 304 ? an('stroke-width', '1.5;4;1.5', 3) : ''}</rect>` + M(270 + i * 96, 80, n + '호', { s: 12, c: n === 304 ? 'g' : 'k', w: 1 })), M(380, 136, '모두 듣고, 한 집만 답합니다', { s: 11.5, c: 'k' })], '304호의 테두리가 깜박입니다.', true)}`);
o += video({ t: 'ARP를 한 걸음씩', k: [['6.4', 'Switched Local Area Networks', [], '<b>ARP table</b>에서 시작합니다. LAN의 IP node마다 표가 있고 한 줄은 (IP address, MAC address, <b>TTL</b>)입니다. 그다음 세 걸음을 그림으로 따라갑니다. ① A가 B의 IP address를 담은 query를 destination MAC address FF-FF-FF-FF-FF-FF로 broadcast ② B가 자기 MAC address를 담아 A에게 답 ③ A가 표에 적음. 이어서 <b>다른 subnet으로 보낼 때</b>를 router R을 거쳐 한 장씩 보입니다. frame의 MAC address는 hop마다 바뀌고 IP address는 그대로입니다.']],
 m: [[10, 'Layering and Link Layer', 'r0o9DJmvYNg', '7.8.4절', 105, '표를 손으로 채우는 데서 시작합니다. station을 하나 붙일 때마다 관리자가 모든 station을 돌며 한 줄씩 적어야 합니다. "그 매력은 망이 커지면 금세 바랜다." 그래서 Ethernet의 <b>broadcast를 이용해 필요할 때 표를 채웁니다</b>. 상대가 Ethernet 밖에 있으면 <b>router가 대신 답합니다</b>.']],
 h: `<p><b>세 자료가 같은 protocol을 다른 깊이로.</b> Keshav 슬라이드 21은 다섯 줄, Kurose는 그림 일곱 장, MIT 교재는 두 쪽입니다. Keshav의 "주인 <b>또는 proxy</b>가 답한다"가 무슨 뜻인지는 MIT 교재가 풉니다. 찾는 상대가 다른 망에 있으면 그 상대는 broadcast를 듣지 못하지만 router는 듣고, router가 자기 station 번호로 답합니다. Kurose는 같은 상황을 다르게 그립니다. A가 다른 subnet의 B에게 보낼 때, datagram의 IP destination은 B이지만 그것을 담은 frame의 destination MAC address는 <b>router R의 것</b>입니다. A가 첫 hop router의 MAC address를 알고 그리로 보냅니다.</p>
<p>MIT 교재는 현장의 다듬음도 적습니다. 표는 <b>cache</b>로 관리해 time out시키고, 남이 주고받은 ARP 응답을 <b>엿듣고</b> 적어 두기도 하고, 새로 붙은 station이 묻지도 않았는데 자기를 <b>알리기도</b> 합니다. Keshav 슬라이드 21의 "cache에 두고 time out"이 그 첫째입니다. Kurose 6.4절에는 영상이 없고 슬라이드만 있습니다.</p>`,
 basis: `Kurose는 강의 슬라이드 6.4의 "ARP: address resolution protocol", "ARP protocol in action" 세 장, "Routing to another subnet: addressing" 여섯 장을, MIT는 교재 7.8.4절(${skp(105)}–106)을 읽고 적었습니다. 7.8절은 사례 연구 절이라 10강에서 실제로 다루는지는 확인하지 못했습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 paging도 "모두에게 외치고 주인만 답한다"입니다. 망은 단말이 있을 법한 TA들의 cell에 단말의 식별자(S-TMSI 또는 IMSI)를 실어 paging을 보내고, 그 단말만 응답합니다(ARP에 견준 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-9">📡 무선 2.9절</a>`, `LAN 안에서의 routing과 ARP는 11장에서도 봤습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-9">🧭 11.9절</a>`, `broadcast가 되는 link의 성질은 7장에 있습니다. <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-10">🧭 7.10절 Ethernet</a>`]);
export const PB = o;
