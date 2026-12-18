import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K43 = ['4.3', 'The Internet Protocol', ['sdIpLuIR1ZY', 'H9DivCEFuUg']], K56 = ['5.6', 'ICMP: The Internet Control Message Protocol', ['EHV0Q0R--Ns']], K14 = ['1.4', 'Performance', ['hm1y4LsphQQ']], K35 = ['3.5', 'Connection-oriented Transport: TCP', ['UYJP-6mhF6E', 'E4I6t0mI_is']], K22 = ['2.2', 'The Web and HTTP', ['S9GEPaQ1lFs', '4M39gEPWPYs']], K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']];
const L10 = [10, 'Layering and Link Layer', 'r0o9DJmvYNg'], L11 = [11, 'Network Layer, Routing', 'kIErDkOepts'], L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];

/* ---------------- 15.6 ---------------- */
o += h2('s15-6', '15.6', 'Fragmentation — 큰 packet을 작은 link에 싣기');
o += book(18, '슬라이드 18', `<p><b>Fragmentation (슬라이드 18).</b></p>
<ul>
  <li>IP는 packet을 <b>fragment</b>할 수 있고, <b>receiver에서 reassemble</b>합니다.</li>
  <li><b>fragment offset</b> field.</li>
  <li><b>More fragments</b> flag와 <b>Don't fragment</b> flag.</li>
  <li><b>reassembly lockup</b>: timer를 줄여 가다 0이 되면 버립니다.</li>
  <li><b>fragmentation은 해롭습니다</b>(harmful): 일이 늘어남, lockup, <b>error multiplication</b>.</li>
  <li><b>path MTU discovery</b>: Don't fragment를 세운 큰 packet을 보냅니다. error가 오면 더 작은 것으로 해 봅니다.</li>
</ul>
<p>15.5절의 header에서 둘째 줄(16-bit identification, 3-bit flags, 13-bit fragment offset)이 이 일을 위한 field입니다.</p>`);
o += why({ t: '왜 "해롭다"고까지 하나', q: 'link마다 보낼 수 있는 가장 큰 크기(MTU)가 다르니, 큰 packet이 작은 link를 만나면 쪼개는 수밖에 없어 보입니다. IP는 그 기능을 갖췄습니다. 그런데 슬라이드는 같은 장에서 그것이 "해롭다"고 적고, 쪼개지 않는 방법(path MTU discovery)을 내놓습니다. 무엇이 그렇게 나쁠까?',
 h: `<p>쪼갠 조각은 <b>하나라도 잃으면 전체를 잃기</b> 때문입니다. packet을 넷으로 쪼갰다고 합시다. receiver는 넷이 다 와야 원래의 packet을 만들 수 있습니다. 하나가 빠지면 나머지 셋은 쓸모가 없습니다. 그런데 IP에는 "셋째 조각만 다시 보내 달라"는 길이 없습니다(unreliable). 다시 보내는 것은 위의 TCP이고, TCP는 조각을 모릅니다. 원래의 큰 packet을 통째로 다시 보내고, 그것은 다시 넷으로 쪼개집니다. link 하나의 loss 확률이 p이면 넷으로 쪼갠 packet이 살아남을 확률은 (1 − p)⁴로 떨어집니다. 이것이 슬라이드의 <b>error multiplication</b>입니다.</p>
<p>둘째로, receiver는 조각을 <b>기다려야</b> 합니다. 셋이 왔는데 넷째가 영영 안 오면 그 셋이 buffer를 차지한 채 남습니다. 이런 미완성이 buffer를 다 채우면 새 조각을 받을 자리가 없어 아무것도 완성하지 못합니다(<b>reassembly lockup</b>). 그래서 timer를 두고 때가 되면 버립니다. 셋째로, 쪼개는 router는 forwarding이라는 빠른 길에서 벗어나 header를 새로 만드는 느린 일을 해야 합니다. 세 가지가 다 "가운데에서 쪼갠다"에서 나옵니다. 그래서 답은 <b>sender가 처음부터 맞는 크기로 보내는 것</b>입니다. path MTU discovery는 Don't fragment flag를 세워 "쪼개야 하면 쪼개지 말고 알려 달라"고 하고, 돌아오는 error로 길 위의 가장 작은 MTU를 찾습니다.</p>`,
 fig: fig(270, [T(20, 22, '조각 하나를 잃으면 전체를 잃는다', { w: 1 }), B(30, 50, 180, 40, 'b', ['큰 packet (4000 byte)'], { s: 11.5 }), B(280, 50, 110, 40, 'k', ['router'], { s: 11.5 }), T(280, 108, '다음 link의', { s: 11, c: 'k' }), T(280, 124, 'MTU는 1500', { s: 11, c: 'k' }), A(212, 70, 278, 70, 'b'),
  ...[0, 1, 2].map(i => `<g>${i === 1 ? an('opacity', '1;1;0.12;0.12;1', 8, '0;0.4;0.5;0.95;1') : ''}<rect x="${440 + i * 100}" y="52" width="88" height="36" rx="4" fill="${i === 1 ? C.r : C.b}"/>${M(484 + i * 100, 75, 'offset ' + [0, 1480, 2960][i], { s: 10.5, c: 'n', w: 1 })}</g>`), A(392, 70, 436, 70, 'k'),
  B(440, 140, 290, 44, 'g', ['receiver: 셋이 다 올 때까지 기다림'], { s: 11.5 }), ln(484, 90, 484, 138, C.z, 1.5), ln(684, 90, 684, 138, C.z, 1.5), `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.5;0.6;0.95;1')}${T(440, 208, '가운데 조각이 없다 → timer가 끝나면 나머지 둘도 버림', { s: 12, c: 'r', w: 1 })}${T(30, 150, 'TCP가 4000 byte를', { s: 11.5, c: 'r', w: 1 })}${T(30, 168, '통째로 다시 보냄', { s: 11.5, c: 'r', w: 1 })}</g>`,
  M(380, 250, '숫자는 이 노트의 예입니다. offset은 byte로 적었고, 실제 field는 8 byte를 한 단위로 셉니다(이 노트의 덧붙임)', { s: 11, c: 'k' })], '가운데의 빨간 조각이 사라지고, 통째로 다시 보낸다는 글이 켜집니다.', true),
 think: ['fragment는 왜 다음 router가 아니라 맨 끝의 receiver에서 reassemble할까요? 조각들이 서로 다른 길로 갈 수 있다는 것과 router가 state를 갖지 않는다는 것(15.5절)을 이어 보세요.', 'path MTU discovery가 찾은 값은 얼마나 오래 맞습니까? route가 바뀌면(11장) 어떻게 됩니까? 그리고 error를 알리는 ICMP message가 중간에서 걸러지면 sender에게는 무엇이 보입니까?'],
 basis: `여섯 줄이 모두 ${sd(18)}에 있습니다. 한 줄씩의 풀이(조각 하나의 loss가 전체의 loss가 되는 까닭, (1 − p)⁴, lockup의 그림, 빠른 길에서 벗어난다는 것)는 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: 'probe 몇 번을 내주고 쪼개는 일을 없앤다', lack: '<b>길 위의 모든 link에 맞는 packet 크기를 미리 아는 것</b>. sender는 첫 link의 MTU만 압니다', spare: '연결의 첫머리에 쓰는 시간(큰 packet 몇 개가 거절당하고 돌아오는 것을 기다릴 여유)', tech: "Don't fragment를 세워 큰 packet을 보내고, error가 오면 줄여 다시 보내 길 위의 가장 작은 MTU를 찾습니다(path MTU discovery).", ne: 2, paid: '<b>처음의 probe와 지연</b>, route가 바뀌면 다시 찾아야 하는 것, error message가 꼭 돌아온다는 데에 기대는 것',
 g: [['lack', '가운데에서 쪼개는 일', 80, 5], ['spare', '연결 첫머리의 probe', 0, 30], ['paid', 'error message에 기댐', 0, 35]], note: 'router의 fragmentation → path MTU discovery. 길이는 예시입니다.',
 h: '일을 가운데(router)에서 끝(sender)으로 옮겼습니다. 15.5절의 end-to-end와 같은 방향입니다. router가 덜 할수록 끝이 더 알아야 합니다.',
 basis: `path MTU discovery의 두 줄과 fragmentation의 해로움은 ${sd(18)}에 있습니다. 맞바꿈으로 읽은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('터널보다 높은 화물', `<p>높이 4 m의 기계를 화차에 실어 보냅니다. 길 가운데에 높이 3 m의 옛 터널이 있습니다. 터널 앞 역에서 기계를 <b>셋으로 분해</b>해 화차 셋에 나눠 싣습니다. 조립은 맨 끝의 받는 공장에서 합니다. 가운데 화차 하나가 사고로 사라지면 나머지 두 화차의 부품은 고철입니다. 보낸 공장은 기계 한 대를 통째로 다시 만들어 보내야 합니다. 그래서 요즘 화주는 보내기 전에 <b>"분해 금지"</b> 딱지를 붙인 시험 화물을 먼저 보냅니다. 터널 앞 역이 "3 m를 넘어 못 지나갑니다"라고 알려 주면, 처음부터 3 m에 맞춰 포장합니다.</p>
${fig(140, [`<path d="M 320 100 L 320 46 Q 380 16 440 46 L 440 100" fill="none" stroke="${C.k}" stroke-width="3"/>`, M(380, 66, '터널 3 m', { s: 11.5, c: 'k', w: 1 }), ln(40, 100, 720, 100, C.k, 2), `<g>${an('transform', 'translate(0,0);translate(170,0);translate(170,0);translate(0,0)', 6, '0;0.4;0.9;1')}<rect x="60" y="30" width="70" height="68" rx="4" fill="${C.b}"/><text x="95" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">4 m</text></g>`, `<g>${an('opacity', '0;0;1;1;0', 6, '0;0.4;0.5;0.9;1')}${T(470, 60, '"못 지나갑니다"', { s: 12, c: 'r', w: 1 })}${T(470, 80, '→ 3 m에 맞춰 다시 포장', { s: 11.5, c: 'n' })}</g>`, M(380, 126, '분해 금지 딱지를 붙여 보내면 터널 앞에서 알려 줍니다', { s: 12, c: 'n', w: 1 })], '파란 화물이 터널 앞에서 멈추고 안내가 켜집니다.', true)}`);
o += video({ t: 'MTU는 왜 있고, 누가 맞추나', m: [[...L10, '7.3절', 45, 'link layer가 frame의 크기를 묶는 까닭(MTU)을 넷으로 적습니다. link를 한 번에 붙잡는 시간의 한도. frame이 길수록 error로 통째로 잃을 확률과 그 값이 커짐. congestion으로 버려졌을 때 다시 보낼 양의 한도. 그리고 hardware나 software의 물리적 한계. 이어서 message가 MTU보다 크면 나누고 합치는 것은 <b>end-to-end protocol의 일</b>이라고 적습니다.'], [...L11, '7.4.4절', 61, '<b>MTU discovery</b>를 error reporting의 쓰임새로 풉니다. application이 생각하는 가장 큰 packet을 먼저 보내고, "MTU exceeded" error가 오면 <b>절반으로 줄여</b> 다시 보냅니다. binary search로 길 위의 가장 작은 MTU를 빠르게 찾습니다.']],
 k: [[...K43, 'IPv4 datagram의 그림에 16-bit identifier, flags, fragment offset을 묶어 "fragmentation/reassembly"라고만 적습니다. 그리고 <b>IPv6</b>의 장에서 IPv4와 견줘 "빠진 것" 셋을 적습니다. checksum이 없다(router의 처리를 빠르게). <b>fragmentation/reassembly가 없다</b>. options가 없다.']],
 h: `<p><b>MIT 교재는 router의 fragmentation을 아예 다루지 않습니다.</b> 교재의 그림에서 나누고 합치는 일은 처음부터 end-to-end layer의 것이고(7.5.4절, ${skp(73)}: "message 914, segment 3 of 7" 같은 표시를 붙여 나누고, 받는 쪽이 buffer와 checklist로 합침), network layer가 하는 일은 "MTU를 넘었다"는 error를 돌려주는 것뿐입니다. Keshav의 슬라이드가 "해롭다"고 한 것을 교재는 처음부터 넣지 않았습니다.</p>
<p>Kurose의 IPv6 장이 이 절의 결말입니다. Keshav의 슬라이드(1997년)가 해롭다고 적은 기능을, 다음 판의 IP가 header에서 빼 버렸습니다. 15.5절의 header 둘째 줄 32 bit가 통째로 사라진 것입니다.</p>
<p>MTU가 왜 있는지에 대한 교재의 넷 가운데 둘째(긴 frame은 error에 약하다)는 fragmentation이 해로운 까닭(조각이 많을수록 잃을 확률이 커진다)과 같은 산수를 반대쪽에서 한 것입니다. 작게 나누면 link에서는 이롭고, 나눈 것을 하나로 봐야 하는 위층에서는 해롭습니다.</p>`,
 basis: `MIT는 교재 7.3절의 MTU 문단(${skp(45)}), 7.4.4절(${skp(61)}), 7.5.4절(${skp(73)})을, Kurose는 강의 슬라이드 4.3의 "IP Datagram format", "IPv6 datagram format" 장을 읽고 적었습니다. reassembly lockup과 error multiplication이라는 말은 두 자료에 나오지 않습니다. 영상은 보지 못했습니다.` });
o += lte([`LTE의 RLC도 packet을 나눕니다. 다만 사정이 다릅니다. 나누는 곳과 합치는 곳이 한 hop의 양 끝이고, 잃은 조각만 다시 보낼 수 있습니다(AM). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a>`, `다시 보낼 때 무선 사정이 나빠졌으면 조각을 더 잘게 나눕니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-4">📡 무선 5.4.4절 Re-segmentation</a>`, `packet error와 bit error의 차이. <a class="xlink to-neteng" href="ch12-error-control.html#s12-2">🧭 12.2절</a>`]);

/* ---------------- 15.7 ---------------- */
o += h2('s15-7', '15.7', 'TTL, Traceroute, ICMP — network가 끝에게 하는 말');
o += book(19, '슬라이드 19–20', `<p><b>IP fields (슬라이드 19).</b></p>
<ul>
  <li><b>TTL</b>: hop마다 줄입니다. endpoint에서는 500 ms마다 줄입니다. <b>routing loop을 끝냅니다</b>.</li>
  <li><b>traceroute</b>: router가 TTL을 0으로 줄이면 ICMP error packet을 보냅니다. source는 TTL을 늘려 가며 packet을 보내고 error를 기다립니다.</li>
  <li><b>options</b>: record route, timestamp, loose source routing.</li>
</ul>
<p><b>ICMP (슬라이드 20).</b> message의 종류입니다.</p>
<ul>
  <li>destination unreachable</li>
  <li>source quench</li>
  <li>redirect</li>
  <li>router advertisement</li>
  <li>time exceeded (TTL)</li>
  <li>fragmentation needed, but Don't frag flag set</li>
</ul>`);
o += why({ t: '고장을 막는 장치가 지도를 그리는 도구가 된 까닭', q: 'TTL은 routing loop에 빠진 packet을 죽이려고 넣은 숫자입니다. 그런데 같은 슬라이드에 traceroute가 적혀 있습니다. 길 위의 router를 차례로 알아내는 도구입니다. 죽이는 장치로 어떻게 길을 알아낼까?',
 h: `<p>router가 packet을 죽일 때 <b>"내가 죽였다"고 알려 주기</b> 때문입니다. 먼저 TTL이 왜 있는지. 11장에서 본 대로 routing table이 잠깐 어긋나면 packet이 A → B → A → B로 돕니다. datagram network에는 이것을 알아챌 state가 없습니다. 도는 packet은 link를 차지한 채 영원히 남습니다. 그래서 packet에 <b>수명</b>을 적어 보내고 hop마다 하나씩 줄입니다. 0이 되면 버립니다. loop을 고치지는 못하지만 loop의 피해에 끝을 둡니다.</p>
<p>버릴 때 router는 source에게 ICMP "time exceeded"를 보냅니다. 그 message의 보낸 이 주소가 <b>그 router의 주소</b>입니다. 여기에서 꾀가 나옵니다. 일부러 TTL = 1인 packet을 보내면 첫 router가 죽이고 자기 주소를 알려 옵니다. TTL = 2로 보내면 둘째 router가 알려 옵니다. 이렇게 하나씩 늘리면 길 위의 router가 차례로 드러납니다. network는 "길을 알려 주는" 기능을 만든 적이 없습니다. 고장을 알리는 말을 끝 host가 다른 물음의 답으로 읽은 것입니다. 15.6절의 path MTU discovery도 같은 꾀입니다("fragmentation needed" error를 일부러 끌어내 MTU를 읽음). IP가 약속하는 것이 거의 없으니, 끝 host는 network가 흘리는 <b>error message</b>에서 network의 속사정을 읽어 냅니다.</p>`,
 fig: seq('traceroute: TTL을 하나씩 늘려 보낸다', [['source', 'b'], ['router 1', 'k'], ['router 2', 'k'], ['destination', 'g']], [[0, 1, 'TTL = 1', 'b'], [1, 0, 'ICMP time exceeded (router 1의 주소)', 'r', 1], [0, 2, 'TTL = 2', 'b'], [2, 0, 'ICMP time exceeded (router 2의 주소)', 'r', 1], [0, 3, 'TTL = 3', 'b'], [3, 0, '닿았다는 답', 'g', 1]], 'TTL이 0이 된 곳의 router가 error로 자기 주소를 알려 옵니다. 순서는 슬라이드 19의 두 줄을 이 노트가 그린 것입니다.', { dur: 10 }),
 think: ['슬라이드는 TTL을 "endpoint에서는 500 ms마다 줄인다"고 적습니다. hop의 수가 아니라 시간으로도 줄이는 까닭은 무엇일까요? 15.6절의 reassembly timer, 12.4절의 MPL(maximum packet lifetime)과 이어 보세요.', 'source quench는 router가 "너무 빨리 보낸다"고 source에게 알리는 message입니다. 13장의 어느 방식과 닮았습니까? congestion이 한창일 때 router가 message를 더 만들어 보내는 것은 왜 위험할까요?'],
 basis: `TTL의 세 줄, traceroute의 두 줄, options는 ${sd(19)}에, ICMP의 여섯 종류는 ${sd(20)}에 있습니다. loop이 왜 생기고 왜 알아챌 수 없는지, error message를 다른 물음의 답으로 읽는다는 풀이는 <b>이 노트의 풀이</b>입니다.` });
o += ana('환승 횟수가 적힌 표', `<p>화물마다 <b>"환적 5회까지"</b>라는 딱지가 붙어 있습니다. 환적역을 지날 때마다 역무원이 숫자를 하나 지웁니다. 0이 되면 그 역에서 화물을 내리고, 보낸 사람에게 <b>엽서</b>를 보냅니다. "○○역에서 폐기했습니다." 원래는 잘못된 분류표 때문에 두 역 사이를 끝없이 오가는 화물을 없애려는 규칙입니다. 그런데 어느 화주가 꾀를 냅니다. 일부러 "1회까지"로 보내 첫 환적역의 이름을 엽서로 받고, "2회까지"로 보내 둘째 역의 이름을 받습니다. 엽서를 모으면 화물이 지나가는 길의 지도가 됩니다.</p>
${fig(140, [...['보낸 곳', '역 1', '역 2', '역 3', '받는 곳'].map((t, i) => B(40 + i * 146, 40, 96, 34, i === 0 ? 'b' : i === 4 ? 'g' : 'k', [t], { s: 11.5 })), ...[0, 1, 2, 3].map(i => A(138 + i * 146, 57, 184 + i * 146, 57, 'k')), ...[1, 2, 3].map(i => `<g>${an('opacity', '0;0;1;1;0', 9, `0;${i * 0.22};${i * 0.22 + 0.06};${i * 0.22 + 0.24};${Math.min(1, i * 0.22 + 0.3)}`)}<path d="M ${88 + i * 146} 76 Q ${88 + i * 73} ${104 + i * 4} 88 76" fill="none" stroke="${C.r}" stroke-width="2" stroke-dasharray="5 4"/>${M(88 + i * 146, 94, '엽서', { s: 10.5, c: 'r', w: 1 })}</g>`), M(380, 128, '"1회까지", "2회까지", "3회까지"로 보내면 역마다 엽서가 옵니다', { s: 12, c: 'n', w: 1 })], '역 1, 역 2, 역 3에서 차례로 엽서가 돌아옵니다.', true)}`);
o += video({ t: '같은 꾀를 세 자료가 그린다', k: [[...K56, 'ICMP를 "host와 router가 network-level의 정보를 주고받는 데 쓴다"고 적고 type과 code의 표를 보입니다. echo reply와 echo request(ping), destination unreachable의 여러 code, route advertisement, TTL expired. 표의 <b>source quench</b> 줄에는 "congestion control – <b>not used</b>"라고 적혀 있습니다. traceroute는 이렇게 그립니다. source가 UDP segment를 세 개씩 묶어 보냄. 첫 묶음은 TTL = 1, 둘째는 TTL = 2. n째 router가 버리고 ICMP(type 11, code 0)를 보냄. 끝내는 조건은 destination이 보내는 "port unreachable"(type 3, code 3).'], [...K14, 'traceroute의 <b>실제 출력</b>을 보입니다. hop마다 router의 이름과 세 번 잰 delay가 한 줄씩. 바다를 건너는 link에서 delay가 뛰는 것을 짚습니다.']],
 m: [[...L11, '7.4.4절', 60, 'error reporting을 network layer의 일로 놓고 두 가지를 강조합니다. error message는 <b>best effort</b>로 보낸다(믿을 수 있게 보내려면 network layer에 없는 장치가 필요하고, 어차피 hint일 뿐). 그리고 버린 packet마다 다 알리지 않는다(congestion이 심할 때 알림을 쏟아 내면 불에 기름). 이어서 ICMP의 echo(ping)와, hop limit을 1, 2, 3으로 늘리는 probe로 <b>길을 따라가는</b> 방법을 적습니다.']],
 h: `<p><b>세 자료가 같은 꾀를 같은 순서로 그립니다.</b> TTL(MIT 교재의 말로는 hop limit)을 1부터 늘리고 돌아오는 error에서 router의 주소를 읽는다. Kurose가 더하는 것은 세부입니다. probe는 UDP segment이고, 세 개씩 보내며, 맨 끝에서는 TTL이 아니라 "port unreachable"로 끝을 안다는 것. Keshav의 슬라이드에는 "error를 기다린다"까지만 있습니다.</p>
<p>슬라이드 20의 목록과 Kurose의 표를 견주면 20여 년의 차이가 한 줄에 보입니다. Keshav의 목록 둘째 줄 <b>source quench</b>에 Kurose는 "not used"를 달았습니다. MIT 교재가 그 까닭을 적은 셈입니다. congestion이 심할 때 알림 message를 더 보내는 것은 바로 그때 해서는 안 되는 일입니다(13장에서 TCP가 loss 자체를 신호로 쓰게 된 것과 이어집니다).</p>
<p>MIT 교재의 "error message는 hint"라는 말이 이 절의 🤔를 받칩니다. hint이니 잃어도 되고, 잃어도 되니 network layer가 가벼운 채로 남습니다. 그리고 끝 host는 그 hint를 모아 길도 재고 MTU도 잽니다.</p>`,
 basis: `Kurose는 강의 슬라이드 5.6의 "ICMP: internet control message protocol", "Traceroute and ICMP" 장과 1.4의 "Real Internet delays and routes" 두 장을, MIT는 교재 7.4.4절(${skp(59)}–60)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`routing loop이 생기는 까닭(count to infinity). <a class="xlink to-neteng" href="ch11-routing.html#s11-3">🧭 11.3절 Distance Vector</a>`, `packet의 수명을 묶어야 하는 다른 까닭(sequence number의 재사용). <a class="xlink to-neteng" href="ch12-error-control.html#s12-4">🧭 12.4절 Sequence Number의 크기와 MPL</a>`, `LTE의 PDCP도 packet에 수명을 둡니다. timer가 끝난 SDU는 보내지 않고 버립니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-5">📡 무선 4.5절 SDU Discard</a>`]);

/* ---------------- 15.8 ---------------- */
o += h2('s15-8', '15.8', 'TCP — Header에 담긴 12장과 13장');
o += book(21, '슬라이드 21–23', `<p><b>TCP (슬라이드 21).</b> multiplexed, duplex, connection-oriented, reliable, flow-controlled, byte-stream.</p>
<p><b>TCP header (슬라이드 22, 그림).</b> 32 bit 너비입니다.</p>
<table>
  <tr><th>줄</th><th>field</th></tr>
  <tr><td>1</td><td>16-bit source port number · 16-bit destination port number</td></tr>
  <tr><td>2</td><td>32-bit sequence number</td></tr>
  <tr><td>3</td><td>32-bit acknowledgment number</td></tr>
  <tr><td>4</td><td>4-bit header length · reserved (6 bits) · URG, ACK, PSH, RST, SYN, FIN · 16-bit window size</td></tr>
  <tr><td>5</td><td>16-bit TCP checksum · 16-bit urgent pointer</td></tr>
  <tr><td></td><td>options (if any) · data (if any)</td></tr>
</table>
<p>앞의 다섯 줄이 <b>20 bytes</b>입니다.</p>
<p><b>Fields (슬라이드 23).</b></p>
<ul>
  <li>port numbers</li>
  <li>sequence number와 ack number</li>
  <li>header length</li>
  <li><b>window size</b>: 16 bit ⇒ 64 Kbytes(scaling을 쓰면 더). receiver가 window size를 다스립니다. 0이면 <b>sender persistence</b>가 필요합니다. <b>silly window syndrome</b>.</li>
  <li>checksum</li>
  <li>urgent pointer</li>
  <li>options: max segment size</li>
</ul>
${note('슬라이드 22는 그림만 있고 원본 그림으로 읽었습니다.')}`);
o += why({ t: 'window가 0일 때 왜 sender가 끈질겨야 하나', q: 'receiver의 buffer가 꽉 차면 window size를 0으로 알립니다. sender는 멈춥니다. receiver의 buffer가 비면 새 window를 알리고 sender가 다시 보냅니다. 슬라이드는 여기에 "sender persistence가 필요하다"는 한 줄을 붙였습니다. 무엇이 잘못될 수 있을까?',
 h: `<p>"window가 다시 열렸다"는 알림이 <b>ack에 실려 가고, ack은 다시 보내지 않기</b> 때문입니다. 12장에서 본 대로 TCP가 잃었을 때 다시 보내는 것은 data입니다. data가 없는 ack은 잃어도 그만입니다(다음 ack이 더 큰 번호를 실어 오니까요). 그런데 window가 0이면 sender는 data를 보내지 않고, data가 오지 않으니 receiver는 새 ack을 보낼 일이 없습니다. 이때 "window = 4000"을 실은 단 하나의 ack을 잃으면, sender는 window가 0인 줄 알고 기다리고 receiver는 data가 오기를 기다립니다. 둘 다 옳게 행동했는데 영원히 멈춥니다(deadlock).</p>
<p>풀 길은 누군가 먼저 말을 거는 것이고, TCP는 그 일을 sender에게 맡겼습니다. window가 0인 동안 sender는 timer를 걸고 가끔 <b>아주 작은 probe</b>를 보냅니다. receiver는 받은 것에 ack을 해야 하고, 그 ack에 지금의 window가 실려 옵니다. 13.7절에서 본 on-off flow control의 약점(ON 신호를 잃으면 멈춤)을 TCP가 어떻게 막았는지가 이 한 줄입니다. 바로 다음 줄의 <b>silly window syndrome</b>은 반대쪽의 병입니다. receiver가 buffer가 조금 빌 때마다 작은 window를 알리고 sender가 그때마다 작은 segment를 보내면, 40 byte의 header를 붙여 data 몇 byte를 나르게 됩니다. 멈추는 것도 병이고 너무 잘게 움직이는 것도 병입니다.</p>`,
 fig: seq('window = 0에서 생기는 deadlock과 probe', [['sender', 'b'], ['receiver', 'g']], [[0, 1, 'data', 'b'], [1, 0, 'ack, window = 0 (buffer가 참)', 'r', 1], [1, 0, 'ack, window = 4000 … 잃음 ✕', 'k', 1], [0, 1, '(둘 다 기다림)', 'k', 1], [0, 1, 'persist timer → 작은 probe', 'o'], [1, 0, 'ack, window = 4000', 'g', 1], [0, 1, 'data 다시 흐름', 'b']], 'window를 다시 여는 ack을 잃으면 둘 다 기다립니다. sender의 probe가 그것을 풉니다. 순서와 숫자는 슬라이드 23의 한 줄을 이 노트가 풀어 그린 것입니다.', { dur: 11, left: 150 }),
 think: ['window size는 16 bit라 64 Kbyte까지입니다. 13.7절의 optimal window(bR)로 셈해 보세요. 100 Mbps, RTT 100 ms인 길에서 window는 얼마가 필요합니까? "scaling을 쓰면 더"가 필요한 까닭이 보입니까?', 'sequence number는 32 bit인데 window는 16 bit입니다. 12.4절의 규칙(sequence number의 공간은 window보다 충분히 커야 한다)에 비춰 이 크기는 넉넉합니까?'],
 basis: `TCP의 여섯 성질은 ${sd(21)}에, header의 field와 20 bytes는 ${sd(22)}의 그림에, window size의 네 줄은 ${sd(23)}에 있습니다. deadlock이 생기는 순서, probe, silly window syndrome의 풀이는 <b>이 노트의 풀이</b>입니다(슬라이드에는 이름만 있습니다).` });
o += ana('창고의 빈자리 알림', `<p>공장이 창고로 상자를 실어 보냅니다. 창고는 받을 때마다 "빈자리 몇 칸"이라고 적은 <b>인수증</b>을 돌려보냅니다. 창고가 꽉 차면 "빈자리 0"이 가고 공장은 멈춥니다. 창고가 비면 "빈자리 40"이라는 쪽지를 보냅니다. 그 쪽지가 열차 사고로 사라지면? 공장은 0인 줄 알고 기다리고, 창고는 상자가 안 오니 조용합니다. 그래서 공장의 규칙이 하나 있습니다. <b>0을 받은 뒤 한참 소식이 없으면 작은 상자 하나를 보내 본다.</b> 창고는 그것의 인수증에 지금의 빈자리를 적어 보냅니다.</p>
${fig(140, [B(60, 40, 150, 50, 'b', ['공장'], { s: 12 }), B(550, 40, 150, 50, 'g', ['창고'], { s: 12 }), ln(210, 65, 550, 65, C.z, 2), `<g>${an('opacity', '1;1;0;0;1', 8, '0;0.3;0.35;0.95;1')}${M(380, 50, '"빈자리 0"', { s: 12, c: 'r', w: 1 })}</g>`, `<rect x="220" y="76" width="22" height="16" rx="3" fill="${C.o}" opacity="0">${an('opacity', '0;0;1;1;0', 8, '0;0.4;0.45;0.7;0.75')}${an('x', '220;220;520;520', 8, '0;0.45;0.7;1')}</rect>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.72;0.76;0.95;1')}${M(380, 50, '"빈자리 40"', { s: 12, c: 'g', w: 1 })}</g>`, M(380, 122, '소식이 없으면 작은 상자 하나를 보내 다시 묻습니다', { s: 12, c: 'n', w: 1 })], '주황색 작은 상자가 창고로 가고, 새 빈자리 알림이 돌아옵니다.', true)}`);
o += video({ t: 'header의 칸마다 강의가 하나씩', k: [[...K35, 'TCP를 같은 말로 엽니다. point-to-point, reliable in-order <b>byte stream</b>(message의 경계가 없음), full duplex, cumulative ACK, pipelining, connection-oriented, flow controlled. segment structure의 그림에는 칸마다 설명을 답니다. sequence number는 segment가 아니라 <b>byte를 센다</b>. receive window는 "receiver가 받으려는 byte의 수"(flow control). RST, SYN, FIN은 connection management. 그리고 Keshav의 그림에서 reserved였던 자리에 <b>C, E</b>(congestion notification)가 들어 있습니다. flow control의 장은 물음으로 시작합니다. network layer가 application이 꺼내 가는 것보다 빨리 넘겨주면?']],
 m: [[...L12, '7.5.6.2절', 77, 'window를 <b>receiver의 buffer</b>에서 끌어냅니다. receiver가 받을 수 있는 양을 알리고 sender가 그만큼만 보내는 fixed window에서 시작해, 그 window가 실제로 어디에서 막히는지를 따집니다.']],
 h: `<p><b>Keshav의 한 장짜리 그림을 Kurose는 한 절에 걸쳐 풉니다.</b> 그리고 이 책도 그랬습니다. sequence number와 ack은 12.3–12.4절, SYN과 FIN은 12.6절, checksum은 12.1절, window는 13.7절과 13.9절에서 원리로 다뤘습니다. 이 절의 header는 그 원리들이 <b>20 byte 안에 어떻게 함께 앉았는지</b>를 보이는 그림입니다. 슬라이드 2의 말로 "실제 protocol은 여러 가지를 한데 끌어모은다"입니다.</p>
<p>두 그림의 차이 한 칸이 눈에 띕니다. Keshav의 header(1997년)에서 reserved 6 bit였던 자리의 일부가 Kurose의 header(2020년)에서는 C와 E입니다. 13.8절의 DECbit(router가 bit 하나로 congestion을 알림)와 같은 생각이 뒤에 TCP에 들어온 자리로 읽을 수 있습니다. 6.13절의 extensibility가 실제로 쓰인 예입니다. 비워 둔 bit가 있어서 header의 꼴을 바꾸지 않고 넣을 수 있었습니다(DECbit와 이은 것은 이 노트의 풀이입니다).</p>
<p>슬라이드 23의 <b>sender persistence</b>와 <b>silly window syndrome</b>은 이 노트가 읽은 Kurose 강의 슬라이드 3.5와 MIT 교재 7.5절에서 찾지 못했습니다. 이 절의 🤔는 슬라이드의 이름 두 개를 이 노트가 푼 것입니다.</p>`,
 basis: `Kurose는 강의 슬라이드 3.5의 "TCP: overview", "TCP segment structure", "TCP flow control" 장을, MIT는 교재 7.5.6.2절(${skp(77)}–78)을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`header에 담긴 원리들. sequence number <a class="xlink to-neteng" href="ch12-error-control.html#s12-3">🧭 12.3절</a> · 3-way handshake <a class="xlink to-neteng" href="ch12-error-control.html#s12-6">🧭 12.6절</a> · window <a class="xlink to-neteng" href="ch13-flow-control.html#s13-7">🧭 13.7절</a> · TCP의 congestion control <a class="xlink to-neteng" href="ch13-flow-control.html#s13-9">🧭 13.9절</a>`, `LTE의 RLC AM에도 window가 있고, window가 막혀 멈추는 일을 막는 장치가 있습니다. sender가 "지금 어디까지 받았나"를 묻는 poll입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절 Polling</a> · <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-5-2">📡 무선 5.5.2절 AM Window</a>`, `비워 둔 자리로 뒤의 확장을 받는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-13">🧭 6.13절 Extensibility</a>`]);

/* ---------------- 15.9 ---------------- */
o += h2('s15-9', '15.9', 'HTTP — 단순한 Protocol, 복잡한 Browser');
o += book(24, '슬라이드 24', `<p><b>HTTP (슬라이드 24).</b></p>
<ul>
  <li><b>request response</b></li>
  <li><b>protocol은 단순하고 browser가 복잡합니다.</b></li>
  <li>address space encapsulation</li>
  <li>request의 종류: <b>GET</b>, <b>HEAD</b>, <b>POST</b></li>
  <li>response: <b>status</b>, <b>headers</b>, <b>body</b></li>
</ul>`);
o += why({ t: '왜 단순한 쪽이 protocol이어야 하나', q: 'web은 그림, 글꼴, 양식, 동영상을 다루는 복잡한 system입니다. 그런데 그것을 나르는 HTTP는 슬라이드 한 장에 다섯 줄입니다. "protocol은 단순하고 browser가 복잡하다"는 것은 우연일까, 고른 것일까?',
 h: `<p>고른 것으로 읽을 수 있습니다. protocol은 <b>둘이 함께 바꿔야 하는 것</b>이고, browser는 <b>혼자 바꿀 수 있는 것</b>이기 때문입니다. protocol에 넣은 기능은 세상의 모든 server와 모든 client가 똑같이 알아야 합니다. 한번 퍼지면 고치기 어렵습니다. browser 안에 넣은 기능은 그 browser를 만드는 사람이 내일 고칠 수 있습니다. 그러니 둘 사이의 약속은 <b>"이름을 대면 그것을 준다"</b>로 줄이고(GET과 response), 받은 것을 어떻게 그리고 무엇을 더 받아 올지는 받은 쪽이 알아서 하게 했습니다. page 하나에 그림이 스무 개 있어도 protocol은 그것을 모릅니다. browser가 page를 읽고 GET을 스무 번 더 할 뿐입니다.</p>
<p>이것은 15.5절의 IP와 같은 꼴입니다. 가운데(약속)를 가늘게 하고 끝을 두껍게 합니다. 6.13절의 눈으로 보면 response의 <b>headers</b>가 확장의 자리입니다. 이름과 값의 쌍을 얼마든지 더 붙일 수 있고, 모르는 header는 못 본 척하면 됩니다. request의 종류도 셋으로 시작해 늘릴 수 있는 꼴입니다. "address space encapsulation"은 슬라이드에 풀이가 없습니다. 이 노트는 URL이 다른 protocol의 주소 공간(ftp://… 같은)까지 한 가지 꼴의 이름 안에 싸서 담는다는 뜻으로 읽었습니다(이 문장은 이 노트의 짐작입니다).</p>`,
 fig: seq('page 하나를 여는 동안', [['browser', 'b'], ['server', 'g']], [[0, 1, 'GET /page', 'b'], [1, 0, 'status 200, headers, body (글)', 'g', 1], [0, 1, 'GET /그림1', 'b'], [1, 0, 'status 200, headers, body (그림)', 'g', 1], [0, 1, 'HEAD /그림2 (바뀌었나?)', 'o'], [1, 0, 'status, headers (body 없음)', 'g', 1]], 'protocol이 하는 일은 "달라"와 "여기 있다"뿐입니다. page에 무엇이 더 필요한지는 browser가 body를 읽고 알아냅니다. 순서는 이 노트의 예입니다.', { dur: 10, left: 170 }),
 think: ['HEAD는 GET과 같되 body를 돌려주지 않습니다. 이것이 왜 쓸모 있을까요? browser가 이미 가진 사본이 아직 쓸 만한지 알고 싶을 때를 생각해 보세요(6.6절의 cache).', 'HTTP는 TCP 위에서 돕니다. 짧은 request 하나마다 TCP connection을 새로 맺으면 12.6절의 3-way handshake와 13.9절의 slow start가 매번 무엇을 치르게 합니까?'],
 basis: `다섯 줄이 모두 ${sd(24)}에 있습니다. 약속은 함께 바꿔야 하고 browser는 혼자 바꿀 수 있다는 설명, headers가 확장의 자리라는 것, address space encapsulation의 풀이는 <b>이 노트의 풀이와 짐작</b>입니다.` });
o += ana('주문서와 납품서', `<p>부품 가게와 공장 사이의 약속은 종이 두 장입니다. <b>주문서</b>에는 "○○번 부품을 주시오"(또는 "○○번 부품의 명세만 주시오")라고 적습니다. <b>납품서</b>에는 "있음/없음", 명세 몇 줄, 그리고 부품이 딸려 옵니다. 가게는 공장이 그 부품으로 무엇을 만드는지 모릅니다. 공장은 받은 설계도를 읽고 필요한 부품을 스무 번 더 주문합니다. 조립의 어려움은 다 공장 안에 있고, 둘 사이를 오가는 종이는 언제나 같은 두 장입니다.</p>
${fig(130, [B(60, 36, 160, 50, 'b', ['공장 (browser)', '조립은 여기에서'], { s: 11.5 }), B(540, 36, 160, 50, 'g', ['부품 가게 (server)'], { s: 11.5 }), ln(220, 50, 540, 50, C.z, 1.5), ln(220, 74, 540, 74, C.z, 1.5), dot('b', '226;534;226', '50', 3), dot('g', '534;226;534', '74', 3), M(380, 42, '주문서', { s: 11, c: 'b', w: 1 }), M(380, 92, '납품서 + 부품', { s: 11, c: 'g', w: 1 }), M(380, 116, '오가는 종이는 늘 같은 두 장입니다', { s: 12, c: 'n', w: 1 })], '파란 점(주문)과 초록 점(납품)이 번갈아 오갑니다.', true)}`);
o += video({ t: '기억하지 않는 server', k: [[...K22, 'HTTP를 client/server model로 열고 한 줄을 굵게 적습니다. HTTP는 "<b>stateless</b>"다. server는 지난 client request에 대한 정보를 아무것도 갖지 않는다. 옆에 까닭을 답니다. state를 갖는 protocol은 <b>복잡하다</b>. 지난 일을 간직해야 하고, server나 client가 죽으면 둘이 본 state가 어긋나 맞춰야 한다. request message는 사람이 읽을 수 있는 ASCII이고, method로 GET, POST, HEAD, PUT을 듭니다. response는 status line(200 OK, 301, 400, 404, 505), header line, data의 세 부분. 그리고 non-persistent와 persistent HTTP를 견줍니다(object 하나마다 TCP connection을 새로 맺느냐, 하나를 열어 두고 여럿을 받느냐).']],
 h: `<p><b>Kurose의 "stateless"가 Keshav의 "protocol은 단순하다"의 속입니다.</b> Keshav의 슬라이드는 단순하다고만 적고, Kurose는 무엇을 뺐기에 단순한지를 적습니다. server가 client를 기억하지 않는 것. 6.10절(soft state)에서 본 대로 state를 양쪽이 맞춰 들고 있는 일이 protocol을 어렵게 만드는 큰 까닭이고, HTTP는 그 state를 아예 두지 않았습니다.</p>
<p>Keshav의 request 셋(GET, HEAD, POST)에 Kurose는 PUT을 더해 넷을 듭니다. response의 세 부분(status, headers, body)은 두 자료가 같습니다. 20년이 지나도 틀이 그대로라는 것이 이 절의 🤔(약속은 가늘게)를 받칩니다.</p>
<p>persistent HTTP는 Keshav의 슬라이드에 없습니다. 이 절의 둘째 생각거리(짧은 request마다 connection을 새로 맺는 값)에 대한 답이 Kurose 2.2절에 있습니다.</p>
<p>MIT 6.033 교재 7장에는 HTTP가 나오지 않습니다.</p>`,
 basis: `Kurose 강의 슬라이드 2.2의 "HTTP overview (continued)", "HTTP connections: two types", "HTTP request message", "Other HTTP request messages", "HTTP response message", "HTTP response status codes" 장을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`이름을 주소로 바꾸는 일(browser가 GET을 보내기 전에 하는 일). <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-7">🧭 10.7절 Name Resolution과 DNS</a>`, `state를 두지 않거나 저절로 사라지게 하는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-10">🧭 6.10절 Soft State</a>`, `다시 받아 오지 않으려고 사본을 두는 것. <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절 Locality와 Common Case</a>`]);

/* ---------------- 15.10 ---------------- */
o += h2('s15-10', '15.10', 'ATM과 Virtual Path — 길을 묶어서 다루기');
o += book(25, '슬라이드 25–27', `<p><b>ATM stack (슬라이드 25).</b> 15.1절의 표에 있습니다. data plane은 AAL1-5 / ATM / Many이고, control plane은 UNI·PNNI, Q.2931 / SSCOP / S-AAL (AAL5) / ATM / Many입니다.</p>
<p><b>ATM (슬라이드 26).</b></p>
<ul>
  <li><b>connection-oriented</b></li>
  <li><b>in-sequence</b></li>
  <li><b>unreliable</b></li>
  <li><b>quality of service assured</b></li>
</ul>
<p><b>Virtual path (슬라이드 27).</b></p>
<ul>
  <li><b>VCI의 높은 자리 bit들</b>입니다.</li>
  <li>한 VP 안의 모든 VCI는 <b>path와 resource reservation을 함께</b> 씁니다.</li>
  <li>switch의 table 공간을 아낍니다. lookup이 빨라집니다.</li>
  <li><b>signaling을 피합니다.</b></li>
  <li>자원을 낭비할 수 있습니다.</li>
  <li>VP capacity의 dynamic renegotiation이 도움이 될 수 있습니다.</li>
  <li>virtual path의 묶음이 <b>virtual private network</b>를 이룹니다.</li>
</ul>`);
o += why({ t: 'connection 위에 왜 또 묶음을 두나', q: 'ATM은 call마다 virtual circuit을 세웁니다(connection-oriented). 그것으로 QoS를 지킵니다. 그런데 그 위에 virtual path라는 묶음을 또 뒀습니다. call마다 길을 세우는 것이 ATM의 뜻인데, 왜 길을 묶어 버릴까?',
 h: `<p>call마다 세우는 일이 <b>network 한가운데에서는 너무 많기</b> 때문입니다. 서울의 switch와 부산의 switch 사이에 call이 동시에 만 개 있다고 합시다. 그 사이의 switch 다섯은 저마다 만 줄의 table을 가져야 하고, call 하나가 생기고 끝날 때마다 다섯 switch가 모두 signaling message를 받아 table을 고쳐야 합니다. 그런데 그 만 개는 <b>같은 길로, 같은 두 곳 사이를</b> 갑니다. 가운데 switch에게는 구분할 까닭이 없는 것들입니다.</p>
<p>그래서 label을 둘로 쪼갭니다. 높은 자리(VP)는 "서울–부산 묶음"을, 낮은 자리는 그 안의 call을 가리킵니다. 가운데 switch는 <b>높은 자리만</b> 보고 넘깁니다. table은 만 줄이 아니라 한 줄입니다. 새 call이 생기면 양 끝의 switch만 "묶음 안의 빈 번호 하나"를 정하면 되고 가운데는 아무것도 모릅니다(슬라이드의 "signaling을 피한다"). 10.3절의 address aggregation, 11.7절의 hierarchical routing과 같은 생각입니다. 멀리 있는 것은 뭉뚱그려 본다. 값도 같은 자리에서 나옵니다. 자원을 묶음 단위로 미리 잡아 두니, 묶음 안의 call이 적은 때에는 그 자리가 놉니다("자원을 낭비할 수 있다"). 14.8절의 renegotiation을 묶음에 대어 쓰자는 것이 그다음 줄입니다.</p>`,
 fig: fig(260, [T(20, 22, '가운데 switch는 묶음의 번호만 본다', { w: 1 }), B(30, 80, 110, 80, 'b', ['끝 switch', '(서울)'], { s: 11.5 }), B(620, 80, 110, 80, 'b', ['끝 switch', '(부산)'], { s: 11.5 }), ...[0, 1].map(i => `${B(260 + i * 150, 156, 90, 30, 'k', ['가운데 switch'], { s: 10.5 })}${ln(305 + i * 150, 142, 305 + i * 150, 156, C.k, 2)}`),
  `<rect x="140" y="98" width="480" height="44" rx="22" fill="${C.o}" opacity="0.22"/>`, ...[0, 1, 2, 3].map(i => `<line x1="140" y1="${106 + i * 9.5}" x2="620" y2="${106 + i * 9.5}" stroke="${[C.b, C.g, C.r, C.p][i]}" stroke-width="2.5" stroke-dasharray="14 8">${an('stroke-dashoffset', '0;-22', 1 + i * 0.3)}</line>`),
  T(150, 76, 'VP 하나 (서울–부산)', { s: 12, c: 'o', w: 1 }), T(330, 76, '안의 VC 넷: 양 끝만 구분', { s: 11.5, c: 'n' }), M(380, 208, '가운데의 table: "VP 7 → 다음 link" 한 줄', { s: 12, c: 'n', w: 1 }), M(380, 228, '새 call은 양 끝이 묶음 안의 빈 번호를 고르면 끝. 가운데로 가는 signaling이 없습니다', { s: 11.5, c: 'k' }), M(380, 248, '숫자와 도시는 이 노트의 예입니다', { s: 11, c: 'k' })], '네 개의 VC가 주황색 VP 안을 흐릅니다.', true),
 think: ['ATM의 네 성질 가운데 "in-sequence"는 IP에 없던 것입니다. connection-oriented이면 왜 순서가 저절로 지켜질까요? 한 connection의 cell이 가는 길을 생각해 보세요.', '"unreliable"인데 "quality of service assured"입니다. 둘은 어떻게 함께 설 수 있습니까? QoS의 약속이 무엇에 대한 것인지(14.5절), cell이 bit error로 깨졌을 때 ATM이 무엇을 하는지를 나눠 보세요.'],
 basis: `ATM의 네 성질은 ${sd(26)}에, virtual path의 일곱 줄은 ${sd(27)}에, stack은 ${sd(25)}에 있습니다. 가운데 switch의 table과 signaling을 예로 든 설명, aggregation과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += trade({ t: '놀리는 자원을 내주고 table과 signaling을 줄인다', lack: '<b>가운데 switch의 table 공간과 signaling을 처리할 힘</b>. call마다 state를 두면 call의 수만큼 듭니다', spare: 'bandwidth(묶음 단위로 넉넉히 미리 잡아 둘 여유)', tech: '같은 두 곳 사이의 VC들을 virtual path로 묶고, 가운데 switch는 VP 번호만 보고 넘깁니다. 자원도 VP 단위로 reserve합니다.', ne: 7, paid: '<b>묶음 안에서 노는 자원</b>(call이 적을 때), 묶음의 크기를 다시 정하는 일(renegotiation)',
 g: [['lack', '가운데 switch의 table', 90, 10], ['spare', 'call마다의 signaling', 80, 15], ['paid', '묶음 안에서 노는 bandwidth', 5, 40]], note: 'VC마다 따로 → virtual path로 묶음. 길이는 예시입니다.',
 h: '6.7절의 hierarchy입니다. label을 두 층으로 나눠, 위층만 봐도 되는 곳에서는 아래층을 보지 않습니다. 묶을수록 다루기 쉽고, 묶을수록 안쪽을 따로 조절하지 못합니다.',
 basis: `table 공간, 빠른 lookup, signaling을 피함, 자원 낭비, renegotiation은 ${sd(27)}에 있습니다. 6.7절과 이은 것은 <b>이 노트의 풀이</b>입니다.` });
o += ana('한 편성으로 묶인 객차', `<p>서울에서 부산으로 가는 손님 천 명을 한 명씩 따로 다루면, 가운데의 대전역은 천 명의 표를 하나하나 봐야 합니다. 철도는 그렇게 하지 않습니다. 천 명을 <b>한 편성</b>에 태우고, 대전역은 "KTX 101편은 3번 선로로"만 압니다. 누가 몇 호차 몇 번 자리에 앉았는지는 서울역과 부산역만 압니다. 손님 한 명이 더 타도 대전역에는 알릴 것이 없습니다. 빈자리에 앉으면 됩니다. 대신 편성은 손님이 백 명뿐인 날에도 열 량을 다 끌고 갑니다.</p>
${fig(130, [...['서울', '대전', '부산'].map((t, i) => B(40 + i * 290, 70, 100, 34, i === 1 ? 'k' : 'b', [t], { s: 12 })), ln(140, 60, 620, 60, C.k, 2), `<g>${an('transform', 'translate(0,0);translate(330,0)', 6)}${[0, 1, 2, 3, 4].map(i => `<rect x="${150 + i * 28}" y="38" width="24" height="18" rx="3" fill="${C.o}"/>`).join('')}</g>`, T(300, 30, '대전역이 아는 것: "101편 → 3번 선로"', { s: 11.5, c: 'k', w: 1 }), M(380, 122, '자리 번호는 양 끝 역만 압니다', { s: 12, c: 'n', w: 1 })], '다섯 량의 편성이 통째로 지나갑니다.', true)}`);
o += novideo(`<p><b>이 절에 꼭 맞는 강의는 찾지 못했습니다.</b> virtual path는 이 노트가 읽은 Kurose 강의 슬라이드 1–6장과 MIT 6.033 교재 7장에 나오지 않습니다. Kurose의 슬라이드에서 ATM은 4.1절의 service model 표에 두 줄(Constant Bit Rate, Available Bit Rate)로 나올 뿐이고, cell이나 VCI, VP는 다루지 않습니다(14.6절의 🎬).</p><p>슬라이드 26의 네 성질을 그 표에 대어 볼 수는 있습니다. 표의 ATM CBR 줄은 bandwidth, loss, order, timing이 모두 보장이고 Internet의 best effort 줄은 모두 없음입니다. Keshav의 "in-sequence"와 "quality of service assured"가 표의 order와 timing 칸에 해당합니다. Keshav가 ATM을 "unreliable"이라고 적은 것과 Kurose의 표가 CBR의 loss를 보장이라고 적은 것은 서로 다른 것을 말합니다. 앞의 것은 깨진 cell을 다시 보내지 않는다는 뜻이고, 뒤의 것은 congestion으로 버리지 않는다는 약속입니다(이 구분은 <b>이 노트의 풀이</b>입니다).</p>`);
o += lte([`묶어서 다루는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-7">🧭 6.7절 Hierarchy</a> · address의 aggregation <a class="xlink to-neteng" href="ch10-naming-addressing.html#s10-3">🧭 10.3절</a> · hierarchical routing <a class="xlink to-neteng" href="ch11-routing.html#s11-7">🧭 11.7절</a>`, `VCI로 forwarding하는 switch. <a class="xlink to-neteng" href="ch08-switching.html#s8-5">🧭 8.5절</a>`, `LTE의 bearer도 connection입니다. 망이 세우고, bearer마다 QoS가 붙고, 순서가 지켜집니다. <a class="xlink to-radio" href="../radio/ch01-introduction.html#s1-5-2">📡 무선 1.5.2절 QoS 구조 — Bearer</a>`, `묶음의 크기를 고쳐 가며 쓰기. <a class="xlink to-neteng" href="ch14-traffic-management.html#s14-8">🧭 14.8절 Renegotiation</a>`]);
export const PB = o;
