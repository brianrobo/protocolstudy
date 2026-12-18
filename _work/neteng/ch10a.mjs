import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const cell = (x, y, w, h, c, t, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="0.85">${extra}</rect>` + (t ? M(x + w / 2, y + h / 2 + 4.5, t, { s: 11.5, c: 'n', w: 1 }) : '');
const DNSV = ['6lRcMh5Yphg'], IPV = ['sdIpLuIR1ZY', 'H9DivCEFuUg'];

/* ---------------- 10.1 ---------------- */
o += h2('s10-1', '10.1', 'Name과 Address — 왜 둘 다 있을까');
o += book(3, '슬라이드 3–4', `<p><b>Name과 address (슬라이드 3).</b> 둘 다 host(또는 host의 interface)를 <b>유일하게</b> 가리킵니다. 슬라이드의 예는 nslookup입니다. underarm.com이라는 name을 물으니 206.128.187.146이라는 address가 나옵니다. name에서 address를 알아내는 과정을 <b>resolution</b>이라고 합니다.</p>
<p><b>왜 둘 다 필요한가 (슬라이드 4).</b></p>
<table>
  <tr><th></th><th>name</th><th>address</th></tr>
  <tr><td>모양</td><td>길고, <b>사람이</b> 이해함</td><td>짧고, <b>기계가</b> 이해함</td></tr>
  <tr><td>packet header에 싣기</td><td>자리를 낭비함. parse하기 어려움</td><td>크기가 고정이면 싣기 쉽고 parse하기 쉬움</td></tr>
</table>
<p>그리고 <b>indirection</b>입니다. 여러 name이 같은 address를 가리킬 수 있습니다. 기계를 옮겨도 <b>resolution table만 고치면</b> 됩니다.</p>`);
o += why({ t: '하나로 합치면 안 되나', q: '모든 packet에 name을 그대로 쓰거나, 사람이 address를 외우면 resolution이라는 단계가 통째로 사라집니다. 왜 굳이 둘로 나누고 그 사이를 표로 이었을까?',
 h: `<p>둘에게 바라는 것이 <b>반대</b>이기 때문입니다. name은 사람이 쓰므로 <b>뜻이 있고 변하지 않아야</b> 합니다. address는 router가 packet마다 읽으므로 <b>짧고 고정 길이</b>여야 하고, 뒤에서 보겠지만 <b>망의 어디에 붙어 있는지</b>를 담아야 합니다. 그러니 기계를 다른 망으로 옮기면 address는 바뀔 수밖에 없습니다. 하나로 합치면 한쪽의 요구를 버려야 합니다.</p>
<p>둘 사이의 표는 그저 번역기가 아니라 <b>손잡이</b>입니다. 표의 한 줄을 고치면 name은 그대로인 채 가리키는 기계가 바뀝니다. 서버를 옮길 때, 한 name 뒤에 기계를 여러 대 둘 때, 한 기계에 name을 여럿 줄 때 모두 표만 고칩니다. name을 쓰는 쪽은 아무것도 모릅니다. 값은 packet을 보내기 전에 <b>표를 한 번 찾아야</b> 한다는 것이고, 그 표를 누가 어떻게 지키느냐가 이 장의 뒤쪽(10.7절)입니다.</p>`,
 fig: fig(240, [T(20, 22, '기계를 옮겨도 name은 그대로', { w: 1 }), B(30, 60, 170, 56, 'b', ['www.example.com', '(name: 사람이 씀)'], { s: 12 }), A(202, 88, 262, 88, 'k'), B(266, 50, 220, 76, 'o', ['resolution table', '', ''], { s: 12 }), `<g>${an('opacity', '1;1;0;0;1', 8, '0;0.4;0.5;0.95;1')}${M(376, 104, 'name → 128.84.227.13', { s: 12, c: 'n', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.5;0.95;1')}${M(376, 104, 'name → 206.128.187.146', { s: 12, c: 'r', w: 1 })}</g>`,
  `<g>${an('opacity', '1;1;0.15;0.15;1', 8, '0;0.4;0.5;0.95;1')}${A(488, 78, 560, 62, 'k')}${B(564, 36, 170, 44, 'g', ['기계 (옛 자리)'], { s: 12 })}</g>`, `<g>${an('opacity', '0.15;0.15;1;1;0.15', 8, '0;0.4;0.5;0.95;1')}${A(488, 100, 560, 120, 'r')}${B(564, 100, 170, 44, 'r', ['기계 (새 자리)'], { s: 12 })}</g>`,
  M(380, 176, '바뀐 것은 표의 한 줄뿐입니다. name을 쓰는 쪽은 모릅니다', { s: 12, c: 'n', w: 1 }), M(380, 202, 'address는 망에서의 자리를 담으므로 옮기면 바뀝니다', { s: 11.5, c: 'k' }), M(380, 224, 'name과 address는 이 노트의 예입니다', { s: 11, c: 'k' })], '표의 줄이 바뀌면 화살표가 새 자리로 갑니다.', true),
 think: ['슬라이드는 "여러 name이 같은 address를 가리킬 수 있다"고 합니다. 거꾸로 한 name이 여러 address를 가리키게 하면 무엇에 쓸 수 있을까요?', 'address가 "크기가 고정이면 싣기 쉽고 parse하기 쉽다"고 했습니다. 8장의 router가 packet마다 하는 일을 떠올리고 까닭을 말해 보세요.'],
 basis: `name과 address의 대비와 indirection은 ${sd(4)}에 있습니다. "바라는 것이 반대"라는 정리와 그림은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '찾아보는 한 단계를 내주고 바꿀 자유를 산다', lack: '<b>유연함</b>. name이 곧 자리라면 기계를 옮길 때마다 모두에게 새 name을 알려야 합니다', spare: '통신을 시작하기 전의 약간의 시간과, 표를 둘 server', tech: 'name과 address 사이에 <b>resolution table</b>을 둡니다. 가리키는 곳을 바꾸려면 표만 고칩니다.', ne: 8, paid: '보내기 전의 <b>resolution 한 번</b>(지연), 표를 지키는 <b>name server</b>, 표가 틀리거나 닿지 않으면 name으로는 아무도 찾지 못한다는 약점',
 g: [['lack', '기계를 옮길 때 알려야 할 곳', 85, 10], ['spare', '시작 전의 시간', 15, 40], ['paid', '지켜야 할 표와 server', 5, 55]], note: 'name = 자리 → name과 address를 표로 이음. 길이는 예시입니다.',
 h: '6장의 indirection 그대로입니다. "한 단계를 더 거치게 하면 그 단계에서 무엇이든 바꿀 수 있다." 값은 그 한 단계의 시간과, 그 단계가 망가지면 전체가 멈춘다는 것입니다.',
 basis: `indirection의 두 쓰임은 ${sd(4)}에 있습니다. 치르는 값은 <b>이 노트의 풀이</b>입니다(표를 둘 server의 문제는 ${sd(18)}에 나옵니다).` });
o += ana('사람 이름과 집 주소', `<p>편지를 보낼 때 우리는 <b>이름</b>("김민수")으로 사람을 떠올리지만, 우체부는 <b>주소</b>("○○시 △△로 12")로 배달합니다. 이름은 사람이 기억하기 좋고 평생 바뀌지 않습니다. 주소는 우체부가 길을 찾기 좋고, 이사하면 바뀝니다. 둘을 잇는 것은 <b>주소록</b>입니다. 민수가 이사하면 주소록의 한 줄만 고칩니다. 봉투에 이름만 적어서는 배달되지 않고, 친구를 주소로 기억하는 사람도 없습니다.</p>
${fig(150, [B(40, 40, 150, 60, 'b', ['김민수', '(이름)'], { s: 12 }), A(192, 70, 250, 70, 'k'), B(254, 40, 200, 60, 'o', ['주소록', '이사하면 여기만 고침'], { s: 12 }), A(456, 70, 514, 70, 'k'), B(518, 40, 200, 60, 'g', ['○○시 △△로 12', '(주소: 우체부가 읽음)'], { s: 12 }), `<rect x="250" y="36" width="208" height="68" rx="8" fill="none" stroke="${C.r}" stroke-width="2.5">${an('opacity', '0;1;0', 3)}</rect>`, M(380, 134, '이름은 사람을 위한 것, 주소는 배달을 위한 것', { s: 11.5, c: 'k' })], '깜박이는 테두리가 고칠 곳입니다.', true)}`);
o += video({ t: '식별자가 여럿인 까닭', k: [['2.4', 'The Domain Name System: DNS', DNSV, '사람에게서 시작합니다. 사람에게도 식별자가 여럿 있습니다(주민 번호에 해당하는 SSN, 이름, 여권 번호). Internet의 host에게는 <b>IP address</b>(32 bit, datagram의 주소로 씀)와 <b>name</b>(사람이 씀)이 있습니다. 물음은 "둘 사이를 어떻게 잇나?"입니다.'], ['6.4', 'Switched Local Area Networks', [], 'MAC address를 설명하며 비유를 듭니다. <b>MAC address는 주민 번호 같고, IP address는 우편 주소 같다.</b> MAC address는 평평해서(flat) 어느 LAN으로 옮겨도 그대로이고, IP address는 붙어 있는 subnet에 달려 있어 옮기면 바뀝니다.']],
 h: `<p><b>Kurose는 식별자를 셋으로 봅니다.</b> name, IP address, MAC address. Keshav 슬라이드 4의 "name은 사람용, address는 기계용"에, Kurose 6.4절은 한 가지를 보탭니다. address에도 <b>자리를 담은 것</b>(IP)과 <b>담지 않은 것</b>(MAC)이 있다는 것입니다. 이 구분이 10.8절(ARP)에서 다시 필요해집니다.</p>
<p>indirection의 쓰임도 Kurose 2.4절이 더 구체적입니다. DNS가 하는 일로 name을 address로 바꾸기 말고도 <b>host aliasing</b>(별명과 진짜 이름), mail server aliasing, <b>load distribution</b>(한 name에 IP address 여럿)을 듭니다. Keshav의 "여러 name이 같은 address"가 앞의 것이고, 뒤의 것은 그 반대 방향입니다.</p>`,
 basis: `Kurose 강의 슬라이드 2.4의 "DNS: Domain Name System", "DNS: services, structure" 두 장과 6.4의 "MAC addresses" 세 장을 읽고 적었습니다. 6.4절은 영상이 없고 슬라이드만 있습니다. MIT 6.033에는 4강 Naming이 있지만 그 읽을거리(교재 Part I)를 구하지 못해 여기에 쓰지 않았습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 가입자에게도 변하지 않는 식별자(IMSI)와 망이 그때그때 주는 임시 식별자(GUTI)가 있습니다. 둘을 잇는 표는 MME가 가집니다. <a class="xlink to-security" href="../security/ch07-aka.html#s7-1">🔐 보안 7.1절</a>`, `indirection의 원리는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절 Binding, Indirection, Virtualization</a>`]);

/* ---------------- 10.2 ---------------- */
o += h2('s10-2', '10.2', 'Hierarchical Naming — 쪼개서 맡기기');
o += book(5, '슬라이드 5–6', `<p><b>Hierarchical naming (슬라이드 5).</b> 목표는 host마다 <b>온 세상에서 유일한 name</b>을 주는 것입니다. 순진한 방법은 name을 고르기 전에 다른 naming authority들에게 <b>물어보는 것</b>입니다. 이 방법은 scale하지 않고, 망이 갈라졌을 때(partition) 버티지 못합니다.</p>
<p>그 대신 <b>name space</b>(가능한 모든 name의 집합)를 서로 겹치지 않는 조각으로 <b>잘라 나눕니다</b>. 그러면 hierarchy가 됩니다. 슬라이드의 그림은 나무입니다. 맨 위에 higher authority가 있고, 그 아래에 a(나), b(내 친구), …, z가 있고, 저마다 자기 아래에 a.alpha, b.alpha, z.alpha를 둡니다.</p>
<p><b>Hierarchy (슬라이드 6).</b> 멋진 것입니다! <b>얼마든지 scale하고</b>, <b>유일함을 보장하고</b>, <b>이해하기 쉽습니다</b>. 예는 Internet의 name입니다.</p>
<ul>
  <li><b>Domain Name System (DNS)</b>를 씁니다.</li>
  <li>global authority(슬라이드는 Network Solutions Inc.라고 적습니다)가 top level domain을 naming authority들에게 줍니다(예: .edu, .net, .cz).</li>
  <li>naming authority는 자기 공간을 <b>더 잘게 자릅니다</b>.</li>
  <li>같은 domain의 모든 name은 <b>같은 suffix</b>를 갖습니다.</li>
</ul>
${note('슬라이드는 1997년 것입니다. 지금 누가 root와 top level domain을 맡는지는 아래 🎬 블록에 Kurose 강의 슬라이드를 근거로 적었습니다.')}`);
o += why({ t: '물어보고 정하면 왜 안 되나', q: '새 name을 지을 때 "이 name 쓰는 사람 있나요?" 하고 물어보면 겹칠 일이 없습니다. 슬라이드는 이것이 scale하지 않는다고만 하고 까닭은 묻습니다. 왜일까?',
 h: `<p>물어볼 상대가 <b>모두</b>이기 때문입니다. authority가 N곳이면 name 하나를 지을 때마다 N곳에 묻고 답을 기다려야 합니다. 두 곳이 <b>같은 순간에</b> 같은 name을 물으면 둘 다 "없다"는 답을 듣고 겹칩니다. 그리고 망이 둘로 갈라져 있으면 건너편에는 물을 수조차 없습니다. 물어보는 방식은 <b>모두가 늘 연결되어 있고 차례를 지킨다</b>는 것을 전제합니다.</p>
<p>hierarchy는 물을 필요를 <b>없앱니다</b>. 위에서 "a로 끝나는 name은 모두 네 것"이라고 한 번 잘라 주면, 그 아래에서는 누구에게도 묻지 않고 name을 지을 수 있습니다. 나와 친구가 똑같이 alpha라는 name을 골라도 a.alpha와 b.alpha는 다릅니다. 유일함은 <b>구조에서 저절로</b> 나옵니다. 지켜야 할 것은 한 가지뿐입니다. 한 부모 아래의 자식들끼리만 겹치지 않으면 됩니다.</p>`,
 fig: fig(250, [T(20, 22, 'name space를 잘라 맡기기', { w: 1 }), B(310, 36, 140, 34, 'k', ['higher authority'], { s: 12 }), ...[[120, 'b', 'a (나)'], [380, 'o', 'b (친구)'], [640, 'g', 'z']].flatMap(([x, c, t], i) => [ln(380, 70, x, 104, C.k, 1.5), B(x - 60, 104, 120, 32, c, [t], { s: 12 }), ln(x, 136, x, 166, C[c], 1.5), `<g>${an('opacity', '0.2;0.2;1;1', 6, `0;${0.15 + i * 0.2};${0.25 + i * 0.2};1`)}${B(x - 60, 166, 120, 32, c, ['alpha.' + 'abz'[i]], { s: 12 })}</g>`]), M(250, 124, '…', { c: 'k' }), M(510, 124, '…', { c: 'k' }),
  M(380, 220, '셋 다 alpha를 골랐지만 겹치지 않습니다. 서로 묻지도 않았습니다', { s: 12, c: 'n', w: 1 }), M(380, 242, '슬라이드 5의 그림을 다시 그렸습니다. 슬라이드는 a.alpha로 적고, 이 그림은 DNS처럼 suffix로 적었습니다', { s: 10.5, c: 'k' })], '아래 상자가 차례로 켜집니다. 저마다 혼자 정합니다.', true),
 think: ['hierarchy가 "유일함을 보장한다"고 할 때, 실제로 누가 무엇을 지켜야 그 보장이 성립할까요?', 'name의 hierarchy(.edu 아래 cornell 아래 cs)는 망의 생김새와 같을 필요가 있을까요? address의 hierarchy는 어떨까요? (10.3절에서 답이 나옵니다)'],
 basis: `순진한 방법의 두 약점과 "잘라 나눈다"는 ${sd(5)}에(그림은 원본을 보고 설명했습니다), hierarchy의 세 장점은 ${sd(6)}에 있습니다. scale하지 않는 까닭(슬라이드는 물음으로 남깁니다)과 같은 순간에 묻는 경우는 <b>이 노트의 풀이</b>입니다.` });
o += ana('성과 이름, 그리고 행정 구역', `<p>나라가 모든 사람에게 겹치지 않는 번호를 주려면 방법이 둘입니다. 하나는 번호를 지을 때마다 <b>온 나라의 동사무소에 전화</b>해서 "이 번호 쓴 적 있나요?" 하고 묻는 것입니다. 다른 하나는 <b>앞자리를 지역마다 나눠 주는</b> 것입니다. "서울은 01로 시작, 부산은 02로 시작." 그러면 동사무소는 자기 지역 안에서만 겹치지 않게 뒷자리를 붙이면 됩니다. 옆 동네가 같은 뒷자리를 써도 앞자리가 다르니 상관없습니다.</p>
${fig(150, [B(300, 20, 160, 32, 'k', ['나라'], { s: 12 }), ...[['서울: 01-…', 'b', 130], ['부산: 02-…', 'o', 380], ['제주: 09-…', 'g', 630]].flatMap(([t, c, x]) => [ln(380, 52, x, 76, C.k, 1.5), B(x - 80, 76, 160, 34, c, [t], { s: 12 })]), `<g>${an('opacity', '0.2;1;0.2', 3)}${M(130, 130, '01-0007', { s: 12, c: 'b', w: 1 })}${M(380, 130, '02-0007', { s: 12, c: 'o', w: 1 })}${M(630, 130, '09-0007', { s: 12, c: 'g', w: 1 })}</g>`, M(380, 146, '뒷자리가 같아도 겹치지 않습니다', { s: 11, c: 'k' })], '깜박이는 번호 셋은 뒷자리가 같습니다.', true)}`);
o += video({ t: '오늘의 DNS hierarchy', k: [['2.4', 'The Domain Name System: DNS', DNSV, 'DNS를 <b>hierarchy로 구현한 분산 database</b>라고 합니다. 세 층입니다. <b>root</b> server, <b>top-level domain</b>(TLD) server(.com, .org, .edu와 나라 domain), 그리고 조직이 스스로 두는 <b>authoritative</b> server. root는 ICANN이 맡고, .com과 .net의 registry는 Network Solutions, .edu는 Educause입니다.']],
 h: `<p><b>23년 사이에 달라진 것.</b> Keshav 슬라이드 6은 global authority를 Network Solutions Inc. 하나로 적습니다. Kurose 강의 슬라이드에서는 그 일이 나뉘어 있습니다. root는 ICANN이, .com과 .net은 Network Solutions가, .edu는 Educause가 맡습니다. hierarchy의 맨 위가 한 회사에서 <b>여러 기관으로 쪼개진</b> 것입니다. "잘라서 맡긴다"는 원리가 맨 위에도 적용된 셈입니다(이 문장은 이 노트의 풀이).</p>
<p>Kurose는 규모의 숫자도 줍니다. record가 10억 개쯤이고, 읽기가 쓰기보다 훨씬 많고, <b>서로 다른 조직 수백만 곳</b>이 저마다 자기 record를 책임집니다. Keshav의 "얼마든지 scale한다"가 실제로 어디까지 갔는지입니다.</p>`,
 basis: `Kurose 강의 슬라이드 2.4의 "Thinking about the DNS", "DNS: a distributed, hierarchical database", "DNS: root name servers", "Top-Level Domain, and authoritative servers" 장들을 읽고 적었습니다. MIT 6.033의 14강(Distributed naming)은 읽을거리(교재 Part I 4.4절)를 구하지 못해 쓰지 않았습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 GUTI도 hierarchy입니다. 어느 MME가 줬는지(GUMMEI)와 그 MME 안의 번호(M-TMSI)를 이어 붙입니다. MME는 다른 MME에게 묻지 않고 번호를 줄 수 있습니다. <a class="xlink to-security" href="../security/ch07-aka.html#s7-1">🔐 보안 7.1절</a>`, `PLMN identity는 MCC와 MNC로 이루어집니다. 나라 code를 먼저 나누고 그 안에서 사업자 code를 나눕니다. <a class="xlink to-idle" href="../idle/u03-plmn-selection.html#s1">📶 Idle 단원 3</a>`, `hierarchy의 원리는 6장에 있습니다. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절 Hierarchy</a>`]);

/* ---------------- 10.3 ---------------- */
o += h2('s10-3', '10.3', 'Addressing과 Aggregation — 전화번호의 경우');
o += book(7, '슬라이드 7–8', `<p><b>Addressing (슬라이드 7).</b> address도 온 세상에서 유일해야 하므로 <b>hierarchy</b>입니다. hierarchy를 쓰는 까닭이 하나 더 있습니다. <b>aggregation</b>입니다. routing table의 크기를 줄입니다. 그 값은 <b>더 긴 route</b>입니다.</p>
<p><b>Telephone network의 addressing (슬라이드 8).</b></p>
<ul>
  <li>telephone network에는 <b>address만 있고 name이 없습니다</b>.</li>
  <li><b>E.164</b> 규격을 따릅니다. ITU가 나라마다 유일한 <b>country code</b>를 줍니다. 나라 안의 naming authority가 유일한 area(또는 city) prefix를 고릅니다.</li>
  <li>전화번호는 <b>길이가 가변</b>입니다. call을 세울 때만 쓰이므로 괜찮습니다.</li>
  <li><b>dialing을 돕는 최적화.</b> 아래 level의 name space 일부를 <b>위 level을 가리키는 데</b> 떼어 둡니다. 예: 미국에서는 어떤 area code도 011로 시작하지 않습니다. 그래서 011은 국제 전화를 뜻하고, 나머지 모든 call은 <b>더 적은 자릿수</b>만 누르면 됩니다.</li>
</ul>
${note('슬라이드는 "왜 name이 없는가?"를 물음으로 남깁니다. 이 노트의 풀이: 전화기의 입력 장치는 숫자판이고 사람이 번호를 직접 누릅니다. name에서 번호를 찾는 resolution은 망 밖에서 사람이 합니다(전화번호부, 안내). 가변 길이가 괜찮은 까닭도 같습니다. 번호는 call을 세울 때 한 번 읽을 뿐이고, 통화 중의 sample에는 주소가 실리지 않습니다(8장).')}`);
o += why({ t: 'address의 hierarchy는 name과 무엇이 다른가', q: 'name도 address도 hierarchy입니다. 그런데 슬라이드는 address 쪽에만 "aggregation"과 "더 긴 route"라는 값을 적었습니다. 무엇이 다를까?',
 h: `<p>name의 hierarchy는 <b>누가 짓는가</b>(관리)를 따릅니다. cs.cornell.edu의 기계가 어느 대륙에 있든 상관없습니다. address의 hierarchy는 <b>어디에 붙어 있는가</b>(망의 생김새)를 따라야 합니다. router가 address의 앞부분만 보고 "저쪽"이라고 판단하려면, 앞부분이 같은 address들이 정말 <b>같은 쪽에 모여</b> 있어야 하기 때문입니다. 그래야 routing table에 "이 prefix는 모두 이 link로" 한 줄만 두면 됩니다. 이것이 aggregation입니다.</p>
<p>값은 둘입니다. 첫째, 묶음 안의 사정이 <b>보이지 않습니다</b>. 묶음으로 들어가는 문이 둘이고 목적지는 먼 쪽 문 바로 옆에 있어도, 밖의 router는 묶음까지만 가까운 길을 고릅니다. 그래서 route가 길어질 수 있습니다. 둘째, 기계를 <b>옮기면 address가 바뀝니다</b>. 앞부분이 자리를 뜻하기 때문입니다. 10.1절에서 name과 address를 나눠야 했던 까닭이 여기에서 나옵니다.</p>`,
 fig: fig(260, [T(20, 22, '묶으면 표는 줄고, 길은 길어질 수 있습니다', { w: 1 }), `<rect x="430" y="50" width="300" height="150" rx="14" fill="#f4f6f9" stroke="${C.k}" stroke-dasharray="6 4"/>`, M(580, 44, '묶음 "7.*"', { s: 12, c: 'k', w: 1 }), B(40, 104, 90, 40, 'b', ['보내는 쪽'], { s: 12 }), B(210, 104, 110, 40, 'k', ['router', '표: 7.* → 위'], { s: 11 }),
  B(450, 66, 90, 36, 'o', ['문 1'], { s: 12 }), B(450, 150, 90, 36, 'o', ['문 2'], { s: 12 }), B(620, 150, 90, 36, 'g', ['7.42'], { s: 12 }), ln(130, 124, 210, 124, C.z, 2), ln(320, 116, 450, 84, C.z, 2), ln(320, 132, 450, 168, C.z, 2), ln(495, 102, 495, 150, C.z, 2), ln(540, 168, 620, 168, C.z, 2),
  `<circle r="7" fill="${C.r}"><animate attributeName="cx" values="130;265;495;495;665" keyTimes="0;0.2;0.5;0.75;1" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="124;124;84;168;168" keyTimes="0;0.2;0.5;0.75;1" dur="6s" repeatCount="indefinite"/></circle>`,
  M(380, 228, 'router는 "7.*"까지 가까운 문 1로 보냅니다. 7.42는 문 2 옆에 있습니다', { s: 12, c: 'n', w: 1 }), M(380, 250, '표의 줄 수: 묶음 안의 주소 수만큼 → 한 줄. 그림은 이 노트의 예입니다', { s: 11, c: 'k' })], '빨간 점이 문 1로 들어가 묶음 안에서 돌아갑니다.', true),
 think: ['011의 요령을 뒤집어 보세요. 모든 call에 country code부터 누르게 하면 무엇이 단순해지고 무엇이 불편해질까요?', '휴대 전화 번호는 내가 다른 도시로 가도 그대로입니다. 그런데도 call이 나를 찾아옵니다. address가 자리를 뜻한다는 원칙이 어떻게 지켜지는 것일까요? (11.13절)'],
 basis: `aggregation과 그 값("at the expense of longer routes")은 ${sd(7)}에 있습니다. route가 왜 길어지는지와 address가 망의 생김새를 따라야 한다는 설명은 <b>이 노트의 풀이</b>이고, 같은 두 가지 값(옮기면 address가 바뀜, 가장 짧은 길이 아닐 수 있음)이 Saltzer·Kaashoek 교재 7.4.3절(${skp(57)}–58)에 있습니다.` });
o += trade({ t: '가장 짧은 길을 내주고 표를 줄인다', lack: 'router의 <b>routing table</b> 크기와 routing message의 양. 주소마다 한 줄씩이면 감당할 수 없습니다', spare: 'route의 길이. 조금 돌아가도 닿기만 하면 됩니다', tech: 'address를 자리에 따라 hierarchy로 주고, 앞부분(prefix)이 같은 address들을 표의 <b>한 줄</b>로 묶습니다.', ne: 7, paid: '<b>더 긴 route</b>, 그리고 옮기면 <b>address가 바뀐다</b>는 제약',
 g: [['lack', 'routing table의 줄 수', 90, 15], ['spare', 'route 길이의 여유', 60, 45], ['paid', '돌아가는 길', 5, 30]], note: '주소마다 한 줄 → prefix마다 한 줄. 길이는 예시입니다.',
 h: '11장의 hierarchical routing이 같은 맞바꿈을 routing protocol 쪽에서 봤습니다. 10장은 그것이 가능하도록 <b>주소를 어떻게 지어야 하는가</b>입니다.',
 basis: `${sd(7)}의 두 줄("reduces size of routing tables", "at the expense of longer routes")이 근거입니다. address가 바뀐다는 제약은 <b>이 노트의 풀이</b>입니다.` });
o += ana('우편번호', `<p>서울의 우체국 직원은 부산의 골목 이름을 모릅니다. 알 필요가 없습니다. 주소의 <b>앞부분</b>("부산")만 보고 부산행 차에 싣습니다. 직원이 외울 것은 전국의 골목이 아니라 <b>도시 몇십 개</b>입니다. 값도 있습니다. 편지는 부산의 <b>중앙 우체국</b>을 거쳐 가는데, 받는 집이 사실 서울에서 오는 길목에 있더라도 중앙까지 갔다가 되돌아옵니다. 그리고 부산 사람이 대구로 이사하면 주소가 바뀝니다.</p>
${fig(150, [B(40, 44, 130, 56, 'b', ['서울 우체국', '표: 도시 몇십 줄'], { s: 11.5 }), A(172, 72, 300, 72, 'k'), M(236, 62, '"부산"만 봄', { s: 11, c: 'k', w: 1 }), B(304, 44, 150, 56, 'o', ['부산 중앙 우체국', '표: 부산의 동'], { s: 11.5 }), A(456, 72, 560, 72, 'k'), B(564, 44, 160, 56, 'g', ['○○동 12번지'], { s: 12 }), `<circle cy="118" r="7" fill="${C.r}">${an('cx', '105;380;644', 5)}</circle>`, M(380, 142, '멀리서는 앞부분만, 가까이 가서 뒷부분을 봅니다', { s: 11.5, c: 'k' })], '점이 두 단계로 배달됩니다.', true)}`);
o += video({ t: '묶어서 알리기', k: [['4.3', 'The Internet Protocol', IPV, '<b>route aggregation</b>을 그림 한 장으로 보입니다. ISP가 자기 address block(200.23.16.0/20)을 여덟 조직에 나눠 주고, 바깥에는 한마디만 알립니다. <b>"200.23.16.0/20으로 시작하는 것은 모두 나에게 보내라."</b> 조직 여덟 곳이 표의 한 줄이 됩니다.']],
 m: [[11, 'Network Layer, Routing', 'kIErDkOepts', '7.4.3절', 56, '문제 둘에서 시작합니다. 주소가 수억 개이면 <b>유일하게 나눠 주기</b>가 어렵고, <b>path vector</b>가 주소 수만큼 커집니다. 주소를 "region, station" 두 부분으로 만들면 region 11의 router는 region 12에게 "region 11은 모두 내가 안다"는 한 줄만 알립니다. 값도 둘을 적습니다. 다른 region에 붙으면 <b>주소를 새로 받아야</b> 하고, 길이 <b>가장 짧지 않을 수</b> 있습니다.']],
 h: `<p><b>세 자료가 같은 것을 말합니다.</b> Keshav 슬라이드 7의 두 줄(표가 줄어든다, route가 길어진다)을 MIT 교재가 문단으로 풀고, Kurose가 숫자가 든 그림으로 보입니다. MIT 교재는 한 가지를 더 짚습니다. 주소를 나눠 주는 <b>관리의 경계</b>와 packet을 나르는 <b>router의 경계</b>가 맞아야 하는데, 관리는 꼭 지리대로 짜여 있지 않아서 둘 사이에 긴장이 있다는 것입니다.</p>
<p>Kurose는 그 긴장이 터지는 경우를 그립니다. 조직 하나가 ISP를 <b>옮기면서 address는 그대로</b> 가져갑니다. 새 ISP는 그 조직의 block만 따로 "더 구체적인 route"로 알려야 합니다. 묶음에 구멍이 하나 납니다. 어느 쪽으로 보낼지는 8장의 longest prefix match가 정합니다.</p>`,
 basis: `Kurose는 강의 슬라이드 4.3의 "Hierarchical addressing: route aggregation", "Hierarchical addressing: more specific routes" 세 장을, MIT는 교재 7.4.3절(${skp(56)}–58)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`IMSI의 앞부분(MCC, MNC)은 가입한 사업자를 가리킵니다. 단말은 이것으로 home PLMN을 가립니다. <a class="xlink to-radio" href="../radio/ch02-idle-mode.html#s2-4">📡 무선 2.4절</a>`, `묶어서 routing하는 쪽의 이야기는 11장에 있습니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-7">🧭 11.7절 Hierarchical Routing</a>`, `longest prefix match는 8장에서 봤습니다. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`]);

/* ---------------- 10.4 ---------------- */
o += h2('s10-4', '10.4', 'Internet의 Address — IPv4와 Class');
o += book(9, '슬라이드 9–11', `<p><b>Internet의 addressing (슬라이드 9).</b></p>
<ul>
  <li>host의 <b>interface마다</b> IP address가 있습니다. router는 interface가 여럿이고 저마다 IP address가 있습니다.</li>
  <li>지금의 IP는 version 4이고 address는 IPv4 address입니다.</li>
  <li><b>4 byte</b>이고 <b>두 부분의 hierarchy</b>입니다. <b>network number</b>와 <b>host number</b>. 경계는 <b>subnet mask</b>로 가립니다. subnet 안의 address들을 aggregate할 수 있습니다.</li>
</ul>
<p><b>Address class (슬라이드 10).</b> 첫 시도는 network와 host의 경계를 <b>고정</b>하고 network number에 8 bit를 주는 것이었습니다. <b>network가 너무 적습니다!</b> 그래서 일반화했습니다.</p>
<table>
  <tr><th>class</th><th>network number</th><th>앞 bit</th><th>첫 byte</th></tr>
  <tr><td><b>A</b></td><td>8 bit</td><td>0</td><td>128 미만</td></tr>
  <tr><td><b>B</b></td><td>16 bit</td><td>10</td><td>128–191</td></tr>
  <tr><td><b>C</b></td><td>24 bit</td><td>110</td><td>192–223</td></tr>
</table>
<p>class는 address의 <b>앞 bit</b>로 가립니다.</p>
<p><b>Address의 진화 (슬라이드 11).</b> 이 방식은 너무 <b>딱딱했습니다</b>. 세 가지 확장이 나왔습니다. <b>subnetting</b>, <b>CIDR</b>, <b>dynamic host configuration</b>.</p>`);
o += why({ t: '경계를 주소 안에 적어 넣은 까닭', q: 'network number가 8 bit일 수도 16 bit일 수도 24 bit일 수도 있다면, router는 address만 보고 어디까지가 network number인지 어떻게 알까? 왜 하필 앞 bit로 가리게 했을까?',
 h: `<p>router는 packet에서 <b>destination address 32 bit</b>만 받습니다. 경계가 어디인지 따로 알려 주는 field는 없습니다. 그래서 경계를 <b>address 자체에</b> 적었습니다. 맨 앞 bit가 0이면 "경계는 8 bit 뒤", 10이면 "16 bit 뒤", 110이면 "24 bit 뒤". router는 앞의 한두 bit만 보면 표에서 무엇을 찾을지 압니다. 표도 packet도 더 커지지 않습니다.</p>
<p>이렇게 하면 크기가 다른 망을 섞을 수 있습니다. 아주 큰 망 조금(A), 중간 망 꽤(B), 작은 망 아주 많이(C). 하지만 크기가 <b>세 가지뿐</b>입니다. host 300대인 조직은 C(256개)에 안 들어가서 B(6만여 개)를 받아야 합니다. 경계를 주소에 구워 넣은 단순함의 값이 이 딱딱함이고, 다음 절의 CIDR은 경계를 주소 밖(mask)으로 꺼내 그 값을 되돌립니다.</p>`,
 fig: fig(260, [T(20, 22, '32 bit를 나누는 세 가지', { w: 1 }), ...[['A', '0', 8, '망 128개 × host 약 1,678만'], ['B', '10', 16, '망 약 1.6만 × host 65,536'], ['C', '110', 24, '망 약 210만 × host 256']].flatMap(([c, pre, n, t], i) => { const y = 52 + i * 56, x0 = 90, w = 400, nw = w * n / 32; return [T(20, y + 20, 'class ' + c, { s: 12, c: 'n', w: 1 }), `<rect x="${x0}" y="${y}" width="${nw}" height="30" rx="3" fill="${C.b}" opacity="0.85"/>`, `<rect x="${x0 + nw}" y="${y}" width="${w - nw}" height="30" rx="3" fill="${C.g}" opacity="0.6"/>`, `<rect x="${x0}" y="${y}" width="${pre.length * 14 + 6}" height="30" rx="3" fill="${C.r}">${an('opacity', '0.4;1;0.4', 3)}</rect>`, M(x0 + (pre.length * 14 + 6) / 2, y + 20, pre, { s: 12, c: 'n', w: 1 }), M(x0 + nw + (w - nw) / 2, y + 20, 'host ' + (32 - n) + ' bit', { s: 11.5, c: 'n', w: 1 }), T(505, y + 20, t, { s: 11.5, c: 'k' })]; }),
  M(290, 232, '빨강 = class를 알리는 앞 bit, 파랑 = network number, 초록 = host number', { s: 11.5, c: 'k' }), M(380, 252, '오른쪽의 개수는 이 노트의 계산입니다(앞 bit를 뺀 network bit 수로 셈)', { s: 11, c: 'k' })], '깜박이는 빨간 칸만 보면 경계를 압니다.', true),
 think: ['"interface마다 IP address"라고 했습니다. interface가 셋인 router는 address가 셋입니다. host가 아니라 interface에 address를 주는 까닭은 무엇일까요? (address가 무엇을 뜻하는지 10.3절에서 떠올려 보세요)', '첫 byte가 224 이상인 address는 표에 없습니다. 11장에서 본 어떤 용도에 쓰일까요?'],
 basis: `두 부분의 hierarchy와 subnet mask는 ${sd(9)}에, 세 class와 앞 bit는 ${sd(10)}에, "too inflexible"은 ${sd(11)}에 있습니다. 경계를 주소에 적은 까닭과 개수의 계산, host 300대의 예는 <b>이 노트의 풀이</b>입니다.` });
o += ana('국번의 자릿수', `<p>전화번호가 여덟 자리로 고정되어 있다고 합시다. 앞의 몇 자리가 지역 번호인지는 <b>첫 숫자</b>가 알려 줍니다. 1로 시작하면 지역 번호가 두 자리(큰 도시: 번호 백만 개), 2로 시작하면 네 자리(중간 도시: 만 개), 3으로 시작하면 여섯 자리(마을: 백 개). 교환원은 첫 숫자만 보고 어디까지 읽을지 압니다. 문제는 주민이 300명인 마을입니다. 백 개짜리로는 모자라서 만 개짜리를 받아야 하고, 9,700개가 놀게 됩니다.</p>
${fig(150, [...[['1', 2, 'b', '큰 도시'], ['2', 4, 'o', '중간 도시'], ['3', 6, 'g', '마을']].flatMap(([d, n, c, t], i) => { const y = 24 + i * 38; return [...Array.from({ length: 8 }, (_, j) => `<rect x="${200 + j * 34}" y="${y}" width="30" height="28" rx="4" fill="${j < n ? C[c] : '#eef1f5'}" stroke="${C.k}" opacity="0.85"/>` + (j === 0 ? M(215, y + 19, d, { s: 12, c: 'n', w: 1 }) : '')), T(60, y + 19, t, { s: 12, c: 'n', w: 1 }), T(490, y + 19, '지역 번호 ' + n + '자리', { s: 11.5, c: 'k' })]; }), `<rect x="196" y="20" width="38" height="112" rx="6" fill="none" stroke="${C.r}" stroke-width="2.5">${an('opacity', '0.2;1;0.2', 3)}</rect>`, M(380, 146, '첫 숫자가 경계를 알려 줍니다. 크기는 세 가지뿐입니다', { s: 11.5, c: 'k' })], '깜박이는 테두리가 교환원이 먼저 보는 자리입니다.', true)}`);
o += video({ t: 'class 없이 가르치는 IP address', k: [['4.3', 'The Internet Protocol', IPV, 'IP address를 <b>interface</b>에 붙는 32 bit 식별자로 정의하고, 곧바로 <b>subnet</b>으로 갑니다. subnet은 "router를 거치지 않고 서로 물리적으로 닿을 수 있는 interface들"입니다. 찾는 요령도 줍니다. interface를 host와 router에서 떼어 내면 생기는 <b>섬</b> 하나하나가 subnet입니다.']],
 h: `<p><b>class가 없습니다.</b> Kurose 강의 슬라이드에는 class A, B, C가 나오지 않습니다. address는 처음부터 a.b.c.d/x 꼴이고, 경계는 /x로 적습니다. Keshav 슬라이드 11이 "너무 딱딱했다"고 한 방식이 20여 년 뒤의 강의에서는 사라진 것입니다. 그래서 이 절(class)은 Keshav로만 읽게 됩니다. class를 알아 두면 다음 절의 CIDR이 <b>무엇을 고친 것인지</b>가 보입니다.</p>
<p>두 자료가 겹치는 곳은 "interface마다 address"입니다. Kurose의 섬 요령은 그 까닭을 그림으로 줍니다. address의 앞부분은 host가 아니라 <b>interface가 붙은 subnet</b>을 가리키기 때문입니다.</p>`,
 basis: `Kurose 강의 슬라이드 4.3의 "IP addressing: introduction" 두 장과 "Subnets" 세 장을 읽고 적었습니다(class라는 낱말이 없음을 확인했습니다). MIT 교재 7장은 IPv4의 address 형식을 다루지 않습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 eNB는 cell 안에서만 통하는 짧은 식별자(C-RNTI)를 단말에게 줍니다. 범위마다 쓰임이 정해져 있습니다. 값의 범위가 뜻을 알려 주는 점이 class의 앞 bit와 닮았습니다(이 견줌은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-3">📡 무선 6.3절</a>`, `class A, B, C 다음의 Class D 주소는 multicast group의 주소입니다. <a class="xlink to-neteng" href="ch11-routing.html#s11-10">🧭 11.10절</a>`]);
export const PA = o;
