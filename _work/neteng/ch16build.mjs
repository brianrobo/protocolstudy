import './ch16setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch16a.mjs');
const { PB } = await import('./ch16b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['16.1', '구조와 환경'], ['16.2', 'Partitioning'], ['16.3', 'Single context와 tasks'], ['16.4', 'Upcalls'], ['16.5', 'Some numbers'], ['16.6', 'Rules of thumb']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.16 Protocol Implementation — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 구현 방식 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 16 · 슬라이드 14장</div>
  <h1>Protocol Implementation — 같은 Protocol을 어디에, 어떤 꼴로 놓을까</h1>
  <p>15장까지는 <b>무엇을 주고받을까</b>였습니다. 마지막 장은 그 일을 computer 안의 <b>어디에서 누가 할까</b>를 봅니다. 같은 TCP라도 kernel 안에 두느냐 밖에 두느냐, layer를 저마다의 task로 만드느냐 한 흐름으로 꿰느냐에 따라 빠르기가 몇 배 달라집니다. 까닭은 packet 하나에 드는 시간의 대부분이 protocol이 시키는 일이 아니라 <b>copy, context switch, interrupt, scheduling</b>에 들기 때문입니다. 슬라이드는 열네 장으로 짧고 그 가운데 여덟 장이 그림입니다. 이 장의 비유는 <b>식당의 주방과 홀</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🍳 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/protocol_implementation/protocol_implementation.pdf">Keshav 슬라이드 16장</a></td><td>Protocol Implementation, 14장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td>Kurose 강의 <a href="https://gaia.cs.umass.edu/kurose_ross/videos/1/" target="_blank" rel="noopener">1장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/2/" target="_blank" rel="noopener">2장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/4/" target="_blank" rel="noopener">4장</a></td><td>1.4(delay의 네 원인, L/R), 2.1과 2.7(socket), 4.2(router의 hardware와 software)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 10강 Layering and Link Layer, 12강 End-to-end Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1.2절(delay, Sidebar 7.1의 checksum), 7.2.2절(upcall), 7.3.2절(받는 thread), 7.5.6절(piggybacking)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록과 16.6절의 경험칙이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 이 장의 슬라이드는 이름과 그림뿐이라 <b>풀이가 거의 없습니다</b>. 그래서 다른 장보다 "이 노트의 풀이"가 많고, 그런 곳마다 그렇게 적었습니다. 그림 슬라이드 여덟 장(5, 6, 7, 9, 10, 11, 12, 13)은 원본 그림 파일을 내려받아 봤습니다. 숫자는 1997년 무렵의 것입니다. 두 강의는 network를 가르치므로 computer 안의 구현(kernel, context switch)은 거의 다루지 않습니다. 맞닿는 곳만 🎬 블록에 적었습니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>구현 방식 한눈에 비교</h2>
<p>슬라이드에 있는 것은 방식의 이름과 그림, 그리고 견줄 네 기준(software engineering, customizability, security, performance)입니다 ${s(sd(3))}. 칸 안의 평은 모두 <b>이 노트의 풀이</b>입니다.</p>
<table>
  <tr><th>partitioning</th><th>performance</th><th>customizability</th><th>software engineering</th><th>security</th></tr>
  <tr><td><b>monolithic in kernel</b> ${s(5)}</td><td>좋음. 경계를 app과 stack 사이에서 한 번 넘음</td><td>낮음. 모두가 같은 stack</td><td>어려움. kernel을 고쳐야 함</td><td>kernel이 모두 맡음</td></tr>
  <tr><td><b>monolithic in user space</b> ${s(6)}</td><td>나쁨. app, stack의 process, kernel의 proxy를 오감</td><td>중간. stack을 바꿔 끼울 수 있음</td><td>쉬움. 여느 program</td><td>stack의 process 하나와 proxy가 맡음</td></tr>
  <tr><td><b>per-process in user space</b> ${s(7)}</td><td>중간. app 안에서 stack을 지나 proxy로</td><td>높음. app마다 제 stack</td><td>쉬움. library</td><td>proxy와 registry server가 지킴</td></tr>
</table>
<table>
  <tr><th>interface</th><th>layer 사이를 건너는 법</th><th>얻는 것</th><th>내주는 것</th></tr>
  <tr><td><b>tasks</b> ${s(10)}</td><td>layer마다 task. 사이에 buffer, scheduler가 차례로 돌림</td><td>layer의 독립. 따로 schedule</td><td>layer마다 queue와 context switch</td></tr>
  <tr><td><b>single context</b> ${s(9)}</td><td>한 흐름이 함수 호출로 끝까지. queue는 양 끝에만</td><td>context switch가 없음</td><td>한 layer가 막히면 전체가 막힘</td></tr>
  <tr><td><b>upcalls</b> ${s(11)}</td><td>내려갈 때는 SEP, 올라올 때는 아래층이 REP를 부름. 미리 RGP로 등록</td><td>받는 길도 한 흐름. layer를 뒤에 끼워 맞춤</td><td>아래층의 흐름에서 위층의 code가 돎</td></tr>
</table>
<table>
  <tr><th>host가 치르는 값 ${s(sd(13))}</th><th>크기</th><th>무엇에 비례하나 (이 노트의 가름)</th><th>줄이는 길</th></tr>
  <tr><td>scheduling delay</td><td>~150 µs</td><td>packet의 수 × layer를 건너는 횟수</td><td>single context, upcalls <a href="#s16-3">16.3</a>, <a href="#s16-4">16.4</a></td></tr>
  <tr><td>user-to-kernel context switch</td><td>~40 µs</td><td>경계를 넘는 횟수</td><td>partitioning <a href="#s16-2">16.2</a>, 큰 packet <a href="#s16-6">16.6</a></td></tr>
  <tr><td>interrupt handling</td><td>~10–50 µs</td><td>packet의 수</td><td>큰 packet <a href="#s16-6">16.6</a></td></tr>
  <tr><td>protocol processing</td><td>~15–100 µs</td><td>packet의 수</td><td>흔한 경우를 빠르게 <a href="#s16-6">16.6</a></td></tr>
  <tr><td>copy</td><td>~25 µs</td><td>byte의 수</td><td>data를 덜 건드리기 <a href="#s16-6">16.6</a></td></tr>
  <tr><td>checksum (software)</td><td>~40 µs</td><td>byte의 수</td><td>copy와 함께 한 번에, 또는 hardware <a href="#s16-6">16.6</a></td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">16장을 한 문단으로</b>
  protocol의 구현은 <b>structure</b>와 <b>environment</b>에 달려 있습니다. environment는 copy, interrupt, context switch, memory latency, cache의 값이고, structure는 그 값을 몇 번 치를지를 정합니다. structure의 첫 물음은 <b>partitioning</b>입니다. stack을 kernel에 한 덩어리로 두거나, user space에 한 덩어리로 두거나, application마다 user space에 따로 둡니다. software engineering, customizability, security, performance 사이의 맞바꿈입니다. 둘째 물음은 layer 사이의 <b>interface</b>입니다. layer마다 task를 두거나(tasks), 한 흐름으로 꿰거나(single context), 아래층이 등록된 위층의 entry point를 부릅니다(upcalls). layer 하나는 위에서의 send, 아래에서의 receive, timeout의 세 입구로 불리는 함수의 묶음입니다. 숫자를 보면 host가 packet 하나에 쓰는 시간은 수백 µs이고, 느린 link에서는 보이지 않다가 100 Mbps에서는 link의 전송 시간(40 µs)보다 커져 <b>bottleneck이 host로 옮겨 옵니다</b>. 열 가지 경험칙은 6장의 원리를 구현에 옮긴 것입니다. 흔한 경우를 빠르게, 막힌 곳을 먼저, data를 덜 건드리고, packet을 크게 적게.
</div>

${q('Q1. protocol의 구현이 달려 있다는 두 가지는? 각각 무엇을 가리키는가?', `structure와 environment입니다. structure는 기능을 user와 kernel 사이에 나누는 것(partitioning)과 layer 처리를 떼어 놓는 것(interface)입니다. environment는 data copy cost, interrupt overhead, context switch time, memory에 접근하는 latency, cache effect입니다(${sd(2)}).`)}
${q('Q2. partitioning에서 맞바꾸는 네 가지와 세 방식은?', `software engineering, customizability, security, performance 사이의 tradeoff입니다. 방식은 monolithic in kernel space, monolithic in user space, per-process in user space입니다(${sd(3)}).`)}
${q('Q3. 슬라이드 5–7의 그림에서 kernel 안에 있는 것은 방식마다 무엇인가?', `monolithic in kernel에서는 session, transport, network, device driver, device가 모두 kernel에 있습니다(${sd(5)}). monolithic in user space에서는 proxy와 device만 있습니다(${sd(6)}). per-process in user space에서도 proxy와 device이고, user space에 registry server가 더 있어 proxy와 control 선으로 이어집니다(${sd(7)}).`)}
${q('Q4. user space 방식에 proxy와 registry server가 왜 필요한가?', `슬라이드에는 그림만 있습니다. 이 노트의 풀이로는, device는 여럿이 함께 쓰므로 누군가 지켜야 하고(남의 주소로 꾸민 packet, 남에게 온 packet), 온 packet을 맞는 process에게 가려 줘야 하기 때문입니다. proxy가 그 일을 하고, registry server는 누가 어느 port의 주인인지를 정해 proxy에게 알려 줍니다.`)}
${q('Q5. 세 interface 방식의 이름은? tasks 방식의 그림에는 무엇이 있는가?', `single-context, tasks, upcalls입니다(${sd(4)}). tasks의 그림에는 layer마다의 task(T, N, DL), 그것들을 잇는 scheduler, 가운데의 buffer, 그리고 application과 device가 있습니다(${sd(10)}).`)}
${q('Q6. tasks 방식이 느린 까닭과 single context가 그것을 피하는 법은?', `이 노트의 풀이입니다. tasks에서는 packet이 layer를 건널 때마다 queue에 들어가고 scheduler가 다음 task로 갈아탑니다. scheduling delay(~150 µs)가 protocol processing(~15–100 µs)보다 큽니다(${sd(13)}). single context는 한 흐름이 함수 호출로 모든 layer를 지나가고 queue를 길의 양 끝에만 둡니다(${sd(9)}의 그림).`)}
${q('Q7. SEP, REP, RGP는 무엇이고 언제 쓰이는가?', `send entry point, receive entry point, registration entry point입니다. registration time에 layer들이 RGP를 거쳐 이어지고, run time에 보내는 packet은 SEP를 거쳐 내려가고 받은 packet은 REP를 거쳐 올라갑니다(${sd(11)}).`)}
${q('Q8. layer 하나를 드나드는 다섯 화살표는?', `upper layer send(위에서 들어옴), upper layer receive(위로 나감), lower layer send(아래로 나감), lower layer receive(아래에서 들어옴), 그리고 timeout(옆에서 들어옴)입니다(${sd(12)}). 들어오는 것이 셋이라 layer는 그 세 사건에 불리는 함수의 묶음입니다(이 풀이는 이 노트의 것).`)}
${q('Q9. 슬라이드 13에서 host가 치르는 여섯 값과 그 크기는? 100 Mbps에서 무슨 일이 일어나는가?', `user-to-kernel context switch ~40 µs, copy ~25 µs, software checksum ~40 µs, scheduling delay ~150 µs, interrupt handling ~10–50 µs, protocol processing ~15–100 µs입니다(${sd(13)}). 더하면 280–405 µs이고(이 노트의 계산), 100 Mbps의 40 µs보다 일곱 배에서 열 배 큽니다. bottleneck이 link에서 host로 옮겨 옵니다.`)}
${q('Q10. 열 가지 rules of thumb는?', `optimize common case, watch out for bottlenecks, fine tune inner loops, choose good data structures, beware of data touching, minimize # packets sent, send largest packets possible, cache hints, use hardware, exploit application properties입니다(${sd(14)}).`)}
${q('Q11. "send largest packets possible"과 "beware of data touching"은 어긋나지 않는가?', `이 노트의 풀이입니다. host가 치르는 값을 packet의 수에 비례하는 것(interrupt, context switch, scheduling, protocol processing)과 byte의 수에 비례하는 것(copy, checksum)으로 가릅니다. 보낼 data의 양이 같으면 뒤의 것은 어떻게 자르든 같고, 앞의 것은 packet을 크게 해 수를 줄이면 줄어듭니다. byte에 비례하는 값은 data를 덜 건드려(copy를 줄이고 copy와 checksum을 한 번에) 따로 줄입니다.`)}

<div class="pager">
  <a href="ch15-common-protocols.html">← 15장 Common Protocols</a>
  <a href="index.html">네트워크 공학 목차 (Part 1은 예정) →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch16-protocol-implementation.html', import.meta.url), all);
console.log('written', all.length);
