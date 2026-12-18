import { C, T, M, B, R, A, an, dot, fig, seq, sd, book, why, trade, ana, lte, note, video, novideo, skp, h2 } from './nlib.mjs';
let o = '';
const ln = (a, b, c, d, col = C.z, w = 2, extra = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"${extra}/>`;
const K14 = ['1.4', 'Performance', ['hm1y4LsphQQ']], K42 = ['4.2', "What's Inside a Router?", ['NfHR94JAO-s', 'zfzzz9KQOog']];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'], L10 = [10, 'Layering and Link Layer', 'r0o9DJmvYNg'], L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];

/* ---------------- 16.4 ---------------- */
o += h2('s16-4', '16.4', 'Interface ② — Upcalls');
o += book(11, '슬라이드 11–12', `<p><b>Upcalls (슬라이드 11).</b> 그림은 둘로 나뉩니다.</p>
<table>
  <tr><th>때</th><th>그림에 그려진 것</th></tr>
  <tr><td><b>registration time</b> (왼쪽)</td><td>layer마다 세 개의 entry point가 있습니다. <b>SEP</b>(send entry point), <b>REP</b>(receive entry point), <b>RGP</b>(registration entry point). layer들이 RGP를 거쳐 서로 이어집니다.</td></tr>
  <tr><td>run time (오른쪽)</td><td>session, transport, network, datalink / device driver가 쌓여 있습니다. <b>보내는 packet</b>은 layer마다의 SEP를 차례로 거쳐 내려가고, <b>받은 packet</b>은 layer마다의 REP를 차례로 거쳐 올라갑니다.</td></tr>
</table>
<p><b>Protocol implementation (슬라이드 12).</b> layer 하나를 상자로 그렸습니다. 상자로 드나드는 것은 다섯입니다. 위에서 들어오는 <b>upper layer send</b>, 위로 나가는 <b>upper layer receive</b>, 아래로 나가는 <b>lower layer send</b>, 아래에서 들어오는 <b>lower layer receive</b>, 그리고 옆에서 들어오는 <b>timeout</b>.</p>
${note('두 슬라이드 모두 그림만 있고 원본 그림으로 봤습니다. 화살표가 어느 쪽을 향하는지는 그림에서 읽은 것이고, 그 뜻풀이는 아래 🤔에서 합니다.')}`);
o += why({ t: '아래층이 위층을 부른다', q: '보내는 쪽은 쉽습니다. 위층이 아래층의 send 함수를 부르면 됩니다. 받는 쪽이 문제입니다. packet은 아래에서 올라오는데, 함수는 보통 위에서 아래로 부릅니다. 위층이 아래층에게 "온 것 있나?"를 물으며 기다리게 하면 위층마다 기다리는 흐름(task)이 하나씩 필요해집니다. 16.3절에서 피하려던 그것입니다. 어떻게 할까?',
 h: `<p><b>부르는 방향을 뒤집습니다.</b> packet이 오면 아래층이 위층의 함수를 부릅니다. 이것이 upcall입니다. 그러면 받는 길도 보내는 길처럼 한 흐름이 함수 호출로 죽 올라갑니다. 16.3절의 single context를 받는 쪽에서 이루는 방법입니다.</p>
<p>그런데 아래층은 위층을 모릅니다. IP를 만드는 사람은 그 위에 TCP가 올지 UDP가 올지, 뒤에 나올 다른 무엇이 올지 알 수 없습니다. IP의 code 안에 "TCP의 receive 함수를 불러라"라고 적어 둘 수 없습니다. 그래서 <b>registration</b>이 있습니다. 시작할 때 위층이 아래층의 RGP를 불러 "packet이 오면 이 함수를 불러 달라"며 제 REP를 맡깁니다. 아래층은 그것을 적어 두었다가 packet이 오면 적힌 함수를 부릅니다. 6.8절의 눈으로 보면 <b>늦은 binding</b>입니다. 누구를 부를지를 code를 쓸 때가 아니라 돌아가기 시작할 때 정합니다. 덕분에 layer를 따로 만들어 뒤에 끼워 맞출 수 있습니다. IP header의 protocol field(15.5절의 생각거리)가 여러 위층 가운데 누구의 REP를 부를지를 고르는 열쇠입니다.</p>
<p>슬라이드 12의 그림은 이 방식으로 만든 layer 하나의 생김새입니다. layer는 스스로 돌아가는 program이 아니라 <b>누가 불러 줘야 움직이는 함수의 묶음</b>입니다. 들어오는 화살표가 셋입니다. 위에서 보내 달라고 부르고(upper layer send), 아래에서 받았다고 부르고(lower layer receive), 시계가 때가 됐다고 부릅니다(<b>timeout</b>). timeout이 따로 그려진 까닭은 12.7절에서 본 대로 loss를 알아채는 마지막 수단이 시계이기 때문입니다. packet이 오지 않는 것은 "아무도 부르지 않는 것"이라, 시계가 불러 주지 않으면 layer는 영영 가만히 있습니다.</p>`,
 fig: fig(300, [T(20, 22, 'registration time: 위층이 제 함수를 맡긴다', { w: 1 }), B(60, 50, 180, 44, 'b', ['transport', 'REP = tcp_input'], { s: 11 }), B(60, 170, 180, 44, 'o', ['network', '적어 둠: "오면 → ?"'], { s: 11 }), `<g>${an('opacity', '1;1;0.2;0.2;1', 8, '0;0.3;0.35;0.95;1')}${A(150, 96, 150, 168, 'p')}${T(160, 136, 'RGP로 등록', { s: 11, c: 'p', w: 1 })}</g>`, `<g>${an('opacity', '0;0;1;1;0', 8, '0;0.3;0.35;0.95;1')}<rect x="62" y="194" width="176" height="18" fill="${C.o}" fill-opacity="0.01"/>${M(150, 232, '"오면 → transport의 REP"', { s: 11, c: 'g', w: 1 })}</g>`,
  ln(300, 40, 300, 270, C.k, 1, ' stroke-dasharray="4 4"'), T(330, 22, 'run time: 한 흐름이 양쪽으로', { w: 1 }), ...['session', 'transport', 'network', 'datalink'].map((t, i) => B(450, 50 + i * 54, 160, 36, i % 2 ? 'o' : 'b', [t], { s: 11.5 })), ...[0, 1, 2].map(i => A(480, 88 + i * 54, 480, 102 + i * 54, 'k') + A(580, 102 + i * 54, 580, 88 + i * 54, 'g')), T(345, 150, '보냄: SEP를', { s: 11, c: 'k', w: 1 }), T(345, 166, '불러 내려감', { s: 11, c: 'k', w: 1 }), T(642, 150, '받음: REP를', { s: 11, c: 'g', w: 1 }), T(642, 166, '불러 올라감', { s: 11, c: 'g', w: 1 }),
  dot('k', '430;430;430', '56;240;240', 8, '0;0.3;1', 6), dot('g', '624;624;624', '240;240;56', 8, '0;0.5;0.9', 6),
  M(380, 288, 'SEP, REP, RGP와 두 길은 슬라이드 11의 것이고, 함수의 이름과 "적어 둠"은 이 노트가 붙인 보기입니다', { s: 11, c: 'k' })], '왼쪽: 등록이 끝나면 아래층의 적어 둔 칸이 채워집니다. 오른쪽: 검은 점은 내려가고 초록 점은 올라갑니다.', true),
 think: ['upcall로 올라간 흐름이 transport에서 ack을 만들어 곧바로 아래로 보내려 합니다. network의 함수가 아직 끝나지 않았는데 그 network의 send를 다시 부르게 됩니다. 무엇을 조심해야 할까요?', '받는 길의 맨 처음은 누구의 흐름입니까? device가 interrupt를 걸었을 때 돌던 것이 무엇이든 그 자리에서 맨 아래 layer가 불립니다. 그 흐름이 application의 buffer까지 올라가도 될까요?'],
 basis: `SEP, REP, RGP와 registration time, 두 방향의 길은 ${sd(11)}의 그림에, layer를 드나드는 다섯 화살표는 ${sd(12)}의 그림에 있습니다. 부르는 방향을 뒤집는다는 설명, registration이 늦은 binding이라는 풀이, timeout의 뜻풀이는 <b>이 노트의 풀이</b>입니다(슬라이드에는 그림만 있습니다).` });
o += ana('"다 되면 이 벨을 눌러 주세요"', `<p>홀의 종업원이 주방 앞에 서서 "제 요리 나왔나요?"를 거듭 물으면 종업원 한 사람이 그 일에 묶입니다. 대신 주문을 넣을 때 <b>번호 벨</b>을 맡깁니다(registration). 주방은 종업원이 누구인지 몰라도 됩니다. 요리가 되면 주문서에 적힌 번호의 벨을 누를 뿐입니다(upcall). 새 종업원이 와도, 배달 기사가 와도 주방은 바뀌지 않습니다. 그리고 주방에는 <b>타이머</b>가 있습니다. 아무도 부르지 않아도 "10분이 지났다"며 요리사를 부릅니다(timeout).</p>
${fig(150, [B(60, 40, 150, 44, 'b', ['홀 (위층)'], { s: 12 }), B(540, 40, 150, 44, 'o', ['주방 (아래층)'], { s: 12 }), `<g>${an('opacity', '1;1;0.15;0.15', 6, '0;0.4;0.45;1')}${A(212, 52, 538, 52, 'p')}${M(375, 44, '① 주문 + 벨 번호를 맡김', { s: 11.5, c: 'p', w: 1 })}</g>`, `<g>${an('opacity', '0.15;0.15;1;1', 6, '0;0.5;0.55;1')}${A(538, 74, 212, 74, 'g')}${M(375, 94, '② 다 되면 주방이 벨을 누름', { s: 11.5, c: 'g', w: 1 })}</g>`, M(380, 130, '주방은 누가 주문했는지 몰라도 됩니다. 적힌 번호만 누릅니다', { s: 12, c: 'n', w: 1 })], '맡기는 화살표와 부르는 화살표가 차례로 켜집니다.', true)}`);
o += video({ t: '교재의 code가 upcall입니다', m: [[...L10, '7.2.2절', 27, '세 layer의 interface를 code로 적기 전에 방식을 밝힙니다. 위층이 아래로 RECEIVE를 불러 기다리는 대신 <b>upcall</b>을 쓴다. data가 오면 <b>아래층이 위층의 entry point로 procedure call을 올린다</b>. link layer는 받은 packet을 NETWORK_HANDLE이라는 upcall로 network layer에 넘기고, network layer는 그것이 자기 것이면 다시 upcall로 end-to-end layer에 넘깁니다.']],
 h: `<p><b>Keshav의 그림 한 장이 MIT 교재에서는 7장 전체의 뼈대입니다.</b> 교재의 모든 예제 code(LINK_SEND, NETWORK_HANDLE, 그리고 end-to-end layer의 handler)가 이 방식으로 적혀 있습니다. 내려가는 길은 SEND를 부르고 올라가는 길은 HANDLE을 부릅니다. 슬라이드 11의 SEP와 REP가 그것입니다.</p>
<p>교재가 더 자세한 곳은 <b>누구를 부를지 고르는 일</b>입니다. network layer의 handler는 packet 안의 protocol 식별자를 보고 여러 end-to-end protocol 가운데 하나를 고르는 dispatcher를 거칩니다(7.4절). 슬라이드 11의 RGP가 만들어 두는 표가 이것입니다. Keshav가 더 자세한 곳은 슬라이드 12의 <b>timeout</b>입니다. 교재의 interface 그림은 위와 아래의 둘뿐이고, 시계가 layer를 부르는 것은 7.5절의 timer 이야기에서 따로 나옵니다.</p>
<p>Kurose 강의 슬라이드 1–6장에는 upcall이 나오지 않습니다. 가장 가까운 것은 3.4절의 reliable data transfer가 layer를 그리는 방식입니다. rdt_send()는 위에서 부르고, rdt_rcv()는 아래에서 packet이 왔을 때 불리고, timeout이 사건으로 들어옵니다. 슬라이드 12의 세 입구와 같은 셋입니다(이 견줌은 <b>이 노트의 풀이</b>입니다).</p>`,
 basis: `MIT 교재 7.2.2절(${skp(27)})의 upcall 문단과 이어지는 code를 읽고 적었습니다. Kurose 3.4절의 rdt_send, rdt_rcv, timeout은 12장에서 읽은 강의 슬라이드의 것입니다. 영상은 보지 못했습니다.` });
o += lte([`누구를 부를지를 늦게 정하는 것(binding과 indirection). <a class="xlink to-neteng" href="ch06-system-design.html#s6-8">🧭 6.8절</a>`, `timeout이 loss를 알아채는 마지막 수단인 까닭. <a class="xlink to-neteng" href="ch12-error-control.html#s12-7">🧭 12.7절</a>`, `LTE의 층도 같은 세 가지에 움직입니다. 위에서 온 SDU, 아래에서 온 PDU, 그리고 timer. RLC AM은 t-PollRetransmit 같은 timer가 끝나면 스스로 움직입니다. <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-4-1">📡 무선 5.4.1절 Polling</a>`, `PDCP는 SDU마다 discard timer를 겁니다. 때가 되면 아무도 부르지 않아도 버립니다. <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-5">📡 무선 4.5절 SDU Discard</a>`]);

/* ---------------- 16.5 ---------------- */
o += h2('s16-5', '16.5', 'Some Numbers — Bottleneck은 어디에 있는가');
o += book(13, '슬라이드 13', `<p><b>Some numbers (슬라이드 13).</b></p>
<table>
  <tr><th>link의 속도</th><th>시간</th><th></th><th>host가 치르는 값</th><th>시간</th></tr>
  <tr><td>10 Kbps</td><td>400 ms</td><td></td><td>user-to-kernel context switch</td><td>~40 µs</td></tr>
  <tr><td>100 Kbps</td><td>40 ms</td><td></td><td>packet을 copy하기</td><td>~25 µs</td></tr>
  <tr><td>1 Mbps</td><td>4 ms</td><td></td><td>software로 checksum</td><td>~40 µs</td></tr>
  <tr><td>100 Mbps</td><td>40 µs</td><td></td><td>scheduling delay</td><td>~150 µs (workload에 달림)</td></tr>
  <tr><td></td><td></td><td></td><td>interrupt handling</td><td>~10–50 µs (bus에 달림)</td></tr>
  <tr><td></td><td></td><td></td><td>protocol processing</td><td>~15–100 µs (protocol의 복잡함에 달림)</td></tr>
</table>
${note('슬라이드에는 왼쪽 네 줄이 무엇의 시간인지 적혀 있지 않습니다. 속도와 시간을 곱하면 네 줄 모두 4000 bit(500 byte)가 되므로, <b>500 byte짜리 packet 하나를 link로 내보내는 시간</b>으로 읽었습니다. 이 노트의 계산입니다. 숫자는 1997년 무렵의 computer의 것입니다.')}`);
o += why({ t: 'link가 빨라지면 host가 드러난다', q: '오른쪽의 값을 모두 더하면 packet 하나에 280–405 µs입니다(이 노트의 계산). 1 ms도 안 됩니다. 이렇게 작은 값을 놓고 한 장을 쓸 일일까?',
 h: `<p>무엇과 견주느냐에 달렸습니다. link가 10 Kbps이면 packet 하나를 내보내는 데 400 ms가 듭니다. host의 0.4 ms는 그 <b>천분의 일</b>입니다. stack을 아무리 다듬어도 달라지는 것이 없습니다. 6.3절의 말로 bottleneck은 link이고, bottleneck이 아닌 곳을 고치는 것은 헛일입니다. 1 Mbps에서도 4 ms 대 0.4 ms라 host는 십분의 일입니다.</p>
<p>100 Mbps에서 뒤집힙니다. link는 packet을 40 µs에 내보내는데 host는 그것을 처리하는 데 280–405 µs를 씁니다. <b>일곱 배에서 열 배</b>입니다. link가 받아 줄 수 있는 것의 십분의 일밖에 host가 만들어 내지 못합니다. bottleneck이 link에서 host로 옮겨 온 것입니다. 8.7절에서 packet switch의 세 세대를 보며 "bottleneck은 없어지지 않고 옮겨 간다"고 했는데, 같은 일이 끝 host에서 일어났습니다. 이 슬라이드가 장의 가운데에 있는 까닭입니다. 16.2–16.4절의 구조(어디에 둘까, 어떻게 이을까)가 중요해지는 것은 link가 host보다 빨라졌을 때부터입니다.</p>
<p>그리고 표의 오른쪽을 다시 보면 가장 큰 값이 protocol processing이 아닙니다. <b>scheduling delay</b>(~150 µs)입니다. 16.3절의 tasks 방식이 layer마다 치르는 값이고, single context와 upcall이 없애려는 값입니다. 둘째로 큰 묶음은 packet의 내용을 건드리는 일(copy 25 + checksum 40)과 경계를 넘는 일(context switch 40)입니다. protocol이 시키는 일은 적게는 15 µs입니다.</p>`,
 fig: fig(280, [T(20, 22, '500 byte packet 하나: link가 내보내는 시간 대 host가 처리하는 시간', { w: 1 }), ...[['1 Mbps', 4000, 60], ['100 Mbps', 40, 170]].map(([n, us, y]) => `${T(20, y + 16, n, { s: 12, w: 1 })}${T(20, y + 46, 'host', { s: 12, c: 'r', w: 1 })}`),
  `<rect x="110" y="64" width="0" height="18" fill="${C.b}">${an('width', '0;600;600', 6, '0;0.4;1')}</rect>`, T(716, 78, '4 ms', { s: 11, c: 'b', w: 1 }), `<rect x="110" y="94" width="0" height="18" fill="${C.r}">${an('width', '0;51;51', 6, '0;0.05;1')}</rect>`, T(170, 108, '0.34 ms (가운데 값)', { s: 11, c: 'r', w: 1 }), M(380, 138, '→ link가 bottleneck. host는 십분의 일', { s: 11.5, c: 'n', w: 1 }),
  `<rect x="110" y="174" width="0" height="18" fill="${C.b}">${an('width', '0;60;60', 6, '0;0.06;1')}</rect>`, T(178, 188, '40 µs', { s: 11, c: 'b', w: 1 }), `<rect x="110" y="204" width="0" height="18" fill="${C.r}">${an('width', '0;510;510', 6, '0;0.5;1')}</rect>`, T(628, 218, '340 µs', { s: 11, c: 'r', w: 1 }), M(380, 248, '→ host가 bottleneck. link의 여덟 배 남짓', { s: 11.5, c: 'r', w: 1 }),
  M(380, 270, '위와 아래는 눈금이 다릅니다(위는 4 ms, 아래는 400 µs가 끝). 340 µs는 280–405의 가운데쯤이고 이 노트의 계산입니다', { s: 11, c: 'k' })], '막대가 자라며 두 경우의 길이가 뒤바뀌는 것을 보입니다.', true),
 think: ['host가 packet 하나에 340 µs를 쓴다면 1초에 몇 개를 처리합니까? packet이 500 byte라면 몇 Mbps입니까? (이 노트의 풀이: 약 2900개, 약 12 Mbps.)', '표의 값 가운데 packet이 커지면 함께 커지는 것과 그대로인 것을 갈라 보세요. 다음 절의 "가장 큰 packet을 보내라"가 여기에서 나옵니다.'],
 basis: `표의 숫자는 모두 ${sd(13)}에 있습니다. packet의 크기(500 byte), 합(280–405 µs), 몇 배인지, bottleneck이 옮겨 갔다는 풀이는 <b>이 노트의 계산과 풀이</b>입니다.` });
o += ana('배달이 느릴 때와 빠를 때', `<p>배달에 40분이 걸리던 때에는 주방에서 3분을 줄여도 손님은 모릅니다. 배달이 2분으로 줄면 이야기가 달라집니다. 손님이 기다리는 시간의 대부분이 <b>주방</b>이 됩니다. 그때 주방을 들여다보면 요리하는 시간보다 주문서가 넘어가기를 기다리는 시간, 재료를 옮겨 담는 시간이 더 깁니다. 길이 뚫리자 주방이 드러난 것입니다.</p>
${fig(130, [T(40, 40, '배달 40분', { s: 12, w: 1 }), `<rect x="140" y="26" width="480" height="18" fill="${C.b}"/><rect x="620" y="26" width="36" height="18" fill="${C.r}"/>`, T(40, 84, '배달 2분', { s: 12, w: 1 }), `<rect x="140" y="70" width="24" height="18" fill="${C.b}"/><rect x="164" y="70" width="36" height="18" fill="${C.r}">${an('opacity', '0.4;1;0.4', 1.8)}</rect>`, M(380, 116, '파랑: 길 · 빨강: 주방. 주방의 시간은 그대로인데 몫이 달라졌습니다', { s: 12, c: 'n', w: 1 })], '아래 줄의 붉은 부분(주방)이 깜박입니다.', true)}`);
o += video({ t: 'L/R, 그리고 식에 없는 것', k: [[...K14, 'transmission delay를 식으로 적습니다. <b>d<sub>trans</sub> = L/R</b>. L은 packet의 길이(bit), R은 link의 transmission rate(bps). 네 delay를 더한 d<sub>nodal</sub> = d<sub>proc</sub> + d<sub>queue</sub> + d<sub>trans</sub> + d<sub>prop</sub>가 node 하나의 delay입니다.']],
 m: [[...L9, '7.1.2절', 10, 'transmission delay를 말로 풉니다. frame을 한 switch에서 보내고 다음 switch에서 받는 데 드는 시간은 <b>link의 data rate와 frame의 길이</b>에 달려 있다. packet이 link를 건널 때마다 한 번씩 더 든다.']],
 h: `<p><b>슬라이드 13의 왼쪽 칸이 Kurose의 L/R입니다.</b> L = 4000 bit를 넣으면 10 Kbps에서 0.4초, 100 Mbps에서 40 µs. 슬라이드에 식은 없지만 네 줄이 이 식을 따릅니다(이 노트의 계산).</p>
<p>오른쪽 칸은 두 강의의 식에 <b>자리가 없습니다</b>. Kurose의 네 delay는 router 하나의 것이고 끝 host에서 application까지 올라가는 시간은 d<sub>nodal</sub>에 들어 있지 않습니다. 굳이 넣자면 d<sub>proc</sub>인데, Kurose는 그것을 "microsecond보다 짧다"고 했고 Keshav의 host는 수백 microsecond를 씁니다. 둘 다 맞습니다. 재는 곳이 다릅니다(16.1절의 🎬).</p>
<p>이 차이가 요즘의 물음으로 이어집니다. link는 1997년의 100 Mbps에서 훨씬 빨라졌고 L/R은 그만큼 줄었습니다. host가 치르는 값도 줄었지만 같은 비율로 줄지는 않았습니다. 그래서 슬라이드의 결론(빠른 link에서는 host가 bottleneck)은 숫자가 바뀐 뒤에도 남아 있습니다(이 문단은 <b>이 노트의 덧붙임</b>이고 요즘의 숫자는 두 강의 자료에 없습니다).</p>`,
 basis: `Kurose 강의 슬라이드 1.4의 "Packet delay: four sources" 장과 MIT 교재 7.1.2절(${skp(10)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`bottleneck을 찾아 그곳을 고친다는 원리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-3">🧭 6.3절</a> · bottleneck이 옮겨 간 다른 예. <a class="xlink to-neteng" href="ch08-switching.html#s8-7">🧭 8.7절 Packet Switch의 세 세대</a>`, `LTE의 무선 구간은 보낼 기회가 정해진 간격으로 오고, 그 사이에 층들이 PDU를 만들어 내야 합니다. HARQ는 정해진 때에 답이 오가도록 짜여 있습니다(HARQ RTT Timer 8 subframe). 층의 처리가 그 시간 안에 끝나야 한다는 것은 이 노트의 풀이입니다. <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-8">📡 무선 6.8절 HARQ</a>`]);

/* ---------------- 16.6 ---------------- */
o += h2('s16-6', '16.6', 'Rules of Thumb — 열 가지 경험칙');
o += book(14, '슬라이드 14', `<p><b>Rules of thumb (슬라이드 14).</b> 열 줄입니다.</p>
<table>
  <tr><th>#</th><th>슬라이드의 말</th><th>이 노트가 이은 곳</th></tr>
  <tr><td>1</td><td><b>optimize common case</b></td><td><a href="ch06-system-design.html#s6-6">6.6절</a></td></tr>
  <tr><td>2</td><td><b>watch out for bottlenecks</b></td><td><a href="ch06-system-design.html#s6-3">6.3절</a>, <a href="#s16-5">16.5절</a></td></tr>
  <tr><td>3</td><td><b>fine tune inner loops</b></td><td><a href="ch06-system-design.html#s6-13">6.13절</a></td></tr>
  <tr><td>4</td><td><b>choose good data structures</b></td><td><a href="ch08-switching.html#s8-5">8.5절</a>(주소 찾기의 자료 구조)</td></tr>
  <tr><td>5</td><td><b>beware of data touching</b></td><td><a href="#s16-5">16.5절</a>의 copy와 checksum</td></tr>
  <tr><td>6</td><td><b>minimize # packets sent</b></td><td>이 절의 ⚖️</td></tr>
  <tr><td>7</td><td><b>send largest packets possible</b></td><td>이 절의 ⚖️, <a href="ch15-common-protocols.html#s15-6">15.6절</a>(path MTU)</td></tr>
  <tr><td>8</td><td><b>cache hints</b></td><td><a href="ch06-system-design.html#s6-6">6.6절</a>(locality)</td></tr>
  <tr><td>9</td><td><b>use hardware</b></td><td><a href="ch08-switching.html#s8-7">8.7절</a></td></tr>
  <tr><td>10</td><td><b>exploit application properties</b></td><td><a href="#s16-2">16.2절</a>(customizability)</td></tr>
</table>
${note('슬라이드에는 열 줄의 이름만 있고 풀이가 없습니다. 셋째 칸은 이 노트가 앞 장들과 이은 것입니다.')}`);
o += why({ t: '왜 "큰 packet을 적게"인가', q: '6번과 7번은 같은 말을 두 번 합니다. packet을 적게 보내라, 가장 크게 보내라. 그런데 5번은 data를 건드리는 것을 조심하라고 합니다. packet이 크면 건드릴 data도 많습니다. 서로 어긋나지 않나?',
 h: `<p>슬라이드 13의 값을 <b>둘로 가르면</b> 어긋나지 않습니다. 한쪽은 packet의 <b>수</b>에 비례하는 값입니다. interrupt, context switch, scheduling, protocol processing(header를 읽고 상태를 고치는 일). packet이 100 byte이든 1500 byte이든 같은 값을 냅니다. 다른 쪽은 <b>byte의 수</b>에 비례하는 값입니다. copy와 checksum. 슬라이드의 "data touching"이 이것입니다.</p>
<p>보낼 data의 양은 정해져 있습니다. 그러면 byte에 비례하는 값은 packet을 어떻게 자르든 같습니다. 줄일 수 있는 것은 packet의 수에 비례하는 값뿐이고, 그 길이 packet을 크게 해서 수를 줄이는 것입니다(6, 7번). 16.5절의 숫자로 packet마다의 값은 215–340 µs이고 byte에 비례하는 값은 500 byte에 65 µs입니다. packet을 세 배로 키우면 같은 data에 packet마다의 값이 삼분의 일이 됩니다(이 가름과 계산은 이 노트의 것입니다).</p>
<p>byte에 비례하는 값은 다른 길로 줄입니다. data를 <b>덜 건드리는 것</b>입니다(5번). copy를 두 번 하던 것을 한 번으로, copy하면서 checksum을 함께 계산해 data를 한 번만 훑기. 한 번 훑으면 data가 cache에 올라와 있으므로 두 번째 일은 거의 값이 들지 않습니다. 16.1절의 "memory에 접근하는 latency"와 "cache effect"가 여기에서 돈이 됩니다. 나머지 일곱 줄은 6장에서 본 원리의 되풀이입니다. 흔한 경우를 빠르게(1), 막힌 곳을 먼저(2), 자주 도는 곳을 다듬고(3), 지난 답을 기억하고(8), 그래도 모자라면 hardware로(9).</p>`,
 fig: fig(270, [T(20, 22, '같은 1500 byte를 보내는 두 방법', { w: 1 }), T(20, 62, '500 byte × 3', { s: 12, w: 1 }), ...[0, 1, 2].map(i => `<rect x="${150 + i * 190}" y="46" width="110" height="24" fill="${C.r}"><animate attributeName="opacity" values="0.3;1;0.3" dur="3s" begin="${i}s" repeatCount="indefinite"/></rect><rect x="${260 + i * 190}" y="46" width="60" height="24" fill="${C.b}"/>`), T(20, 132, '1500 byte × 1', { s: 12, w: 1 }), `<rect x="150" y="116" width="110" height="24" fill="${C.r}">${an('opacity', '0.3;1;0.3', 3)}</rect><rect x="260" y="116" width="180" height="24" fill="${C.b}"/>`,
  `<rect x="150" y="176" width="16" height="14" fill="${C.r}"/>`, T(174, 188, 'packet마다 내는 값 (interrupt, context switch, scheduling, protocol 처리)', { s: 11.5 }), `<rect x="150" y="200" width="16" height="14" fill="${C.b}"/>`, T(174, 212, 'byte마다 내는 값 (copy, checksum) — 어떻게 자르든 같음', { s: 11.5 }),
  M(380, 250, '빨강이 세 번에서 한 번으로 줄었습니다. 막대의 길이는 16.5절의 숫자를 어림한 것이고 가름은 이 노트의 풀이입니다', { s: 11, c: 'k' })], '붉은 칸(packet마다의 값)이 위에서는 세 번, 아래에서는 한 번 깜박입니다.', true),
 think: ['packet을 한없이 크게 할 수 없는 까닭을 세 가지 들어 보세요. 15.6절(MTU와 fragmentation), 12장(packet 하나를 잃었을 때 다시 보낼 양), 그리고 다른 사용자가 기다리는 시간(9장)을 떠올려 보세요.', '"cache hints"의 hint는 틀릴 수 있는 답이라는 뜻입니다. 틀려도 되는 답을 기억해 두는 것이 왜 쓸모가 있습니까? 틀렸을 때 무엇으로 알아챕니까?'],
 basis: `열 줄은 ${sd(14)}에, 값의 숫자는 ${sd(13)}에 있습니다. 값을 packet마다의 것과 byte마다의 것으로 가른 것, 6·7번과 5번을 그것으로 푼 것, copy와 checksum을 한 번에 하는 예는 <b>이 노트의 풀이</b>입니다(슬라이드에는 이름만 있습니다).` });
o += trade({ t: '기다림을 내주고 packet마다의 값을 줄인다', lack: '<b>host의 CPU 시간</b>. packet마다 interrupt, context switch, scheduling, header 처리의 값이 듭니다', spare: '기다릴 수 있는 시간(작은 data가 조금 모일 때까지), 그리고 link가 받아 주는 packet의 크기', tech: '작은 것을 모아 큰 packet 하나로 보냅니다. 보낼 것이 따로 있으면 거기에 얹어 보냅니다(packet의 수를 줄이기).', ne: 5, paid: '<b>delay</b>(모일 때까지 첫 byte가 기다림), 그리고 packet 하나를 잃었을 때 다시 보낼 양이 커짐',
 g: [['lack', 'packet마다의 CPU 값', 85, 30], ['spare', '기다릴 수 있는 시간', 60, 25], ['paid', '첫 byte의 delay', 10, 45]], note: '작은 packet 여럿 → 큰 packet 하나. 길이는 예시입니다.',
 h: '6.5절의 batching입니다. 일마다 드는 고정된 값이 클 때 여럿을 묶어 한 번에 치릅니다. 값은 언제나 기다림입니다. 그래서 대화형 application처럼 기다릴 수 없는 것은 작은 packet을 그대로 보내게 두어야 하고, 그것을 app이 고를 수 있어야 합니다(10번: exploit application properties).',
 basis: `"minimize # packets sent", "send largest packets possible", "exploit application properties"는 ${sd(14)}에 있습니다. batching과 이은 것, 값이 delay라는 것은 <b>이 노트의 풀이</b>이고 6.5절에 기댑니다.` });
o += ana('한 번에 들고 나가기', `<p>종업원이 접시 하나를 들고 홀까지 다녀오는 데 30초가 듭니다. 걷는 시간은 접시가 하나이든 넷이든 같습니다. 그래서 <b>쟁반</b>을 씁니다. 네 접시가 모이면 한 번에 나갑니다. 걸음이 사분의 일로 줄었습니다. 값은 첫 접시가 식는 것입니다. 네 번째가 나올 때까지 기다려야 하니까요. 그래서 국처럼 식으면 안 되는 것은 나오는 대로 들고 나갑니다. 무엇이 급한지는 요리가 압니다(application의 성질).</p>
${fig(140, [B(40, 50, 110, 44, 'o', ['주방'], { s: 12 }), B(610, 50, 110, 44, 'b', ['손님 상'], { s: 12 }), `<g><animateTransform attributeName="transform" type="translate" values="0 0;430 0;430 0;0 0" keyTimes="0;0.45;0.55;1" dur="5s" repeatCount="indefinite"/><rect x="160" y="58" width="76" height="28" rx="6" fill="none" stroke="${C.g}" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<circle cx="${172 + i * 17}" cy="72" r="6" fill="${C.g}"/>`).join('')}</g>`, M(380, 124, '쟁반 하나에 네 접시: 걸음은 한 번, 첫 접시는 기다립니다', { s: 12, c: 'n', w: 1 })], '쟁반이 네 접시를 싣고 한 번에 오갑니다.', true)}`);
o += video({ t: '경험칙 셋이 강의에 나타난 곳', k: [[...K42, 'router의 얼개를 그리며 두 plane의 시간 단위를 적습니다. forwarding <b>data plane은 hardware이고 nanosecond</b> 단위로 움직인다. routing과 management의 <b>control plane은 software이고 millisecond</b> 단위로 움직인다.']],
 m: [[...L9, '7.1.2절 Sidebar 7.1', 10, 'checksum이 정교할수록 계산에 시간이 들어 processing delay가 늘어나므로, 통신 system은 예상되는 error를 잡을 만한 <b>가장 단순한 checksum</b>을 쓴다고 적습니다.'], [...L12, '7.5.6절', 77, '<b>piggybacking</b>을 정의합니다. ack을 따로 packet으로 보내지 않고, 마침 거꾸로 가는 다음 packet의 header에 실어 보내는 기법.']],
 h: `<p><b>열 줄 가운데 셋이 두 강의에 구체적인 꼴로 있습니다.</b></p>
<p><b>9번 use hardware</b>가 Kurose 4.2절의 한 줄입니다. packet마다 하는 일(forwarding)은 hardware로, 가끔 하는 일(routing)은 software로. nanosecond와 millisecond는 백만 배 차이입니다. 그리고 이 나눔은 1번(optimize common case)이기도 합니다. hardware로 만드는 것은 비싸고 고치기 어려우니 흔한 길만 hardware에 넣습니다. 16.2절의 kernel과 user space의 나눔과 같은 꼴의 결정입니다.</p>
<p><b>5번 beware of data touching</b>이 MIT의 Sidebar 7.1입니다. checksum은 packet의 모든 byte를 읽어야 하는 일이고, 그래서 교재는 "쓸 만한 가장 단순한 것"을 권합니다. 12.1절은 TCP가 왜 약한 checksum을 쓰는지를 다뤘습니다. software로 빨리 계산할 수 있다는 점이 그 선택의 한 까닭으로 흔히 꼽힙니다(이 문장은 <b>이 노트의 덧붙임</b>입니다).</p>
<p><b>6번 minimize # packets sent</b>가 piggybacking입니다. ack 하나를 위해 packet 하나(와 그 packet마다의 값 전부)를 쓰지 않고, 어차피 갈 packet에 얹습니다. 교재는 7.6절에서도 같은 낱말을 씁니다. 혼잡 신호를 "어차피 보낼 packet에" 실으면 packet이 더 들지 않는다고.</p>`,
 basis: `Kurose 강의 슬라이드 4.2의 "Router architecture overview" 장, MIT 교재 Sidebar 7.1(${skp(10)})과 7.5.6절의 piggybacking(${skp(77)})을 읽고 적었습니다. 영상은 보지 못했습니다.` });
o += lte([`묶어서 packet(PDU)의 수를 줄이기. LTE의 RLC는 작은 SDU 여럿을 PDU 하나에 이어 붙입니다(concatenation). <a class="xlink to-radio" href="../radio/ch05-rlc.html#s5-2">📡 무선 5.2절 Framing</a>`, `어차피 갈 것에 얹기. MAC PDU에 자리가 남으면 거기에 BSR을 실어 보냅니다(Padding BSR). <a class="xlink to-radio" href="../radio/ch06-mac.html#s6-5-1">📡 무선 6.5.1절</a>`, `지난 것을 기억해 덜 보내기. ROHC는 header에서 바뀌지 않는 부분을 양쪽이 기억해 두고 바뀐 것만 보냅니다. 8번(cache hints)과 닮은 생각입니다(닮았다는 것은 이 노트의 풀이). <a class="xlink to-radio" href="../radio/ch04-pdcp.html#s4-2">📡 무선 4.2절 ROHC</a>`, `원리의 본디 자리. <a class="xlink to-neteng" href="ch06-system-design.html#s6-5">🧭 6.5절</a> · <a class="xlink to-neteng" href="ch06-system-design.html#s6-6">🧭 6.6절</a> · <a class="xlink to-neteng" href="ch06-system-design.html#s6-13">🧭 6.13절</a> · checksum. <a class="xlink to-neteng" href="ch12-error-control.html#s12-1">🧭 12.1절</a>`]);
export const PB = o;
