import './ch12setup.mjs';
import { writeFileSync } from 'node:fs';
import { sd } from './nlib.mjs';
const { PA } = await import('./ch12a.mjs');
const { PB } = await import('./ch12b.mjs');
const s = n => `<span class="src">(${n})</span>`;
const toc = [['12.1', 'CRC와 checksum'], ['12.2', 'Packet error의 종류'], ['12.3', 'Sequence number'], ['12.4', '번호의 크기와 MPL'], ['12.5', 'Packet insertion'], ['12.6', '3-way handshake'], ['12.7', 'NACK과 timeout'], ['12.8', 'Timeout 값 고르기'], ['12.9', 'Window와 go-back-N'], ['12.10', 'Selective retransmission']];
const head = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.12 Error Control — 네트워크 공학 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 네트워크 공학 목차</a>
  <ol>
${toc.map(([n, t]) => `    <li><a href="#s${n.replace('.', '-')}">${n} ${t}</a></li>`).join('\n')}
    <li><a href="#map">＋ 재전송 방식 한눈에 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>

<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER 12 · 슬라이드 32장</div>
  <h1>Error Control — 잃고, 겹치고, 뒤바뀌는 packet 다루기</h1>
  <p>11장까지로 packet은 길을 찾아 상대에게 갑니다. 그런데 가는 길에 bit가 깨지고, packet이 사라지고, 두 번 오고, 순서가 바뀌고, 남의 packet이 끼어듭니다. 12장은 그것을 <b>알아채고 고치는</b> 방법입니다. 앞의 절반은 알아채기(CRC, sequence number, 그리고 번호가 헷갈리지 않게 하는 MPL과 handshake), 뒤의 절반은 고치기(timeout을 어떻게 잡고, 무엇을 다시 보낼까)입니다. 이 장의 비유는 <b>번호를 매긴 이삿짐 상자</b>입니다.</p>
  <div class="legend">
    <span class="l-book">📖 슬라이드 내용</span>
    <span class="l-why">🤔 왜 이렇게 만들었을까</span>
    <span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>
    <span class="l-analogy">🚚 일상 비유</span>
    <span class="l-video">🎬 강의로 보기</span>
    <span class="l-ref">📚 LTE에서는 이렇게 쓰였다</span>
  </div>
</header>

<div class="block spec"><span class="tag">📜 이 장에서 쓰는 자료</span>
<table>
  <tr><th>자료</th><th>내용</th><th>역할</th></tr>
  <tr><td><a href="https://www.cs.cornell.edu/skeshav/book/slides/error_control/error_control.pdf">Keshav 슬라이드 12장</a></td><td>Error Control, 32장</td><td>이 장의 <b>교재</b>입니다. "슬라이드 N"은 이 PDF의 N쪽입니다.</td></tr>
  <tr><td><a href="https://gaia.cs.umass.edu/kurose_ross/videos/3/" target="_blank" rel="noopener">Kurose 강의 3장</a> · <a href="https://gaia.cs.umass.edu/kurose_ross/videos/6/" target="_blank" rel="noopener">6장</a></td><td>3.4 Principles of Reliable Data Transfer, 3.5 Connection-oriented Transport: TCP, 6.2 Error Detection and Correction</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>12강 End-to-end Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.5절 The End-to-End Layer (7.5.2 at-least-once와 timer, 7.5.3 at-most-once, 7.5.5 data integrity, 7.5.6 window)</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="ch06-system-design.html">🧭 6장 System Design</a></td><td>맞바꿈의 기법들</td><td>⚖️ 블록이 기대는 곳입니다.</td></tr>
</table>
<p class="src">Keshav 책의 본문은 폴더에 없습니다. 슬라이드는 1997년 것이라 "TCP에서 쓴다"는 말은 그때의 TCP 기준입니다. <b>강의 영상은 보지 못했습니다.</b> 🎬 블록의 설명은 강의 슬라이드와 교재에 적힌 것만 옮겼고, 영상에서 실제로 그렇게 말하는지는 확인하지 못했습니다. 슬라이드 18, 19, 29에는 본디 그림이나 식이 있었던 것으로 보이지만 받은 PDF와 원본 그림 파일에 남아 있지 않습니다. 해당 절에 그 사실을 적었습니다.</p>
</div>
`;
const map = `
<h2 id="map"><span class="num">＋</span>재전송 방식 한눈에 비교</h2>
<p>12.7–12.10절에 나온 방식을 두 표로 모았습니다. 슬라이드에 적힌 칸에는 슬라이드 번호를 달았습니다. 번호가 없는 칸은 이 노트의 풀이입니다.</p>
<table>
  <tr><th>loss를 알아채는 법</th><th>누가</th><th>무엇을 보고</th><th>약점</th></tr>
  <tr><td><a href="#s12-7">timeout</a></td><td>sender ${s(20)}</td><td>한동안 ack가 없음 ${s(20)}</td><td>값을 고르기 어려움. loss인지 늦은 ack인지 잃은 ack인지 모름 ${s(26)}</td></tr>
  <tr><td><a href="#s12-7">nack</a></td><td>receiver ${s(20)}</td><td>sequence space의 빈틈 ${s(20)}</td><td>loss 중에 load를 더함. 잃으면 receiver에 timer가 필요 ${s(21)}</td></tr>
  <tr><td><a href="#s12-10">fast retransmit</a></td><td>sender</td><td>같은 cumulative ack의 되풀이 ${s(31)}</td><td>첫 빈틈 하나만 앎. 뒤따르는 packet이 있어야 함</td></tr>
  <tr><td><a href="#s12-10">SMART</a></td><td>sender</td><td>cumulative 번호 + ack를 일으킨 packet의 번호 ${s(32)}</td><td>다시 보낸 것을 또 잃으면 주기적 확인이 필요 ${s(32)}</td></tr>
</table>
<table>
  <tr><th>무엇을 다시 보내나</th><th>receiver</th><th>좋은 점</th><th>값</th></tr>
  <tr><td><a href="#s12-9">go-back-N</a>: window 전체 ${s(29)}</td><td>순서대로 온 것만 받음. buffer 없음 ${s(29)}</td><td>단순함 ${s(29)}</td><td>bandwidth 낭비, congestion을 보탬 ${s(29)}</td></tr>
  <tr><td><a href="#s12-10">selective retransmission</a>: 잃은 것만 ${s(30)}</td><td>순서가 아닌 것도 buffer에 둠</td><td>다시 보내는 양이 적음</td><td>bitmap이면 header의 자리 ${s(30)}, receiver의 buffer와 복잡함</td></tr>
</table>
`;
const q = (t, a) => `<details class="quiz"><summary>${t}</summary>\n${a}</details>`;
const sum = `
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key">
  <b class="t">12장을 한 문단으로</b>
  error는 두 층입니다. <b>bit error</b>는 CRC나 checksum 같은 redundancy로 찾고, <b>packet error</b>(loss, duplication, insertion, reordering)는 <b>sequence number</b>와 <b>timeout</b>으로 찾아 <b>retransmission</b>으로 고칩니다. 번호는 한 바퀴 돌아도 헷갈리지 않을 만큼 길어야 하고, 그 길이는 packet이 망에 머무는 최대 시간(<b>MPL</b>)에 달려 있습니다. 끝난 connection의 늦은 packet을 막으려고 port를 차례로 쓰고, initial sequence number를 clock에서 고르고, crash 뒤 1 MPL을 기다립니다. 시작 번호는 <b>3-way handshake</b>로 서로 확인합니다. loss는 receiver의 nack로도 알 수 있지만 timeout은 어차피 필요합니다. timeout 값은 RTT의 평균과 흔들림으로 잡되(Jacobson), 틀릴 수 있는 추측이니 <b>드물게</b> 씁니다. 다시 보낼 때는 window 전체(<b>go-back-N</b>: 단순하고 receiver buffer가 없지만 낭비)나 잃은 것만(<b>selective retransmission</b>: 아끼지만 ack에 더 많은 정보가 필요) 보냅니다. fast retransmit과 SMART는 ack의 내용으로 loss를 알아내 timer에 덜 기댑니다.
</div>

${q('Q1. CRC가 반드시 찾아내는 error 셋과, generator 길이가 M일 때 burst에 대한 성질은?', `모든 1 bit error, error의 수가 홀수인 모든 경우, 길이 M까지의 모든 burst입니다(2 bit error는 "거의 모두"). 더 긴 burst는 2<sup>−m</sup>의 확률로 놓칩니다(${sd(2)}).`)}
${q('Q2. TCP, UDP, IP의 checksum은 어떻게 계산하고 얼마나 놓치나?', `data를 16 bit 정수로 보고 end-around carry로 더한 뒤 one's complement를 취합니다. 모든 1 bit error를 잡고, 더 긴 error는 1/65536의 확률로 놓칩니다(${sd(4)}).`)}
${q('Q3. packet error 네 가지와 각각의 흔한 까닭은?', `loss(고칠 수 없는 bit error, buffer overflow), duplication(보통 retransmission), insertion(header가 깨짐), reordering(보통 retransmission, 순서를 바꾸는 router)입니다(${sd(6)}, ${sd(7)}).`)}
${q('Q4. R이 초당 100 packet, T = 200초, A = 100초, MPL = 300초일 때 sequence number는 몇 bit 이상이어야 하나?', `2 × 300 + 200 + 100 = 900초 뒤에도 ack가 올 수 있고, 그동안 900 × 100 = 90,000개를 보냅니다. 2<sup>17</sup> = 131,072 &gt; 90,000이므로 <b>17 bit</b>입니다. 일반식은 2<sup>seq_size</sup> &gt; R (2 MPL + T + A)입니다(${sd(11)}).`)}
${q('Q5. Internet은 MPL을 어떻게 묶나?', `header에 counter를 넣고 hop마다 줄입니다. 투박하지만 됩니다. 망의 최대 지름과 forwarding 시간의 한계를 가정합니다. 만든 시각을 넣는 방법은 너무 복잡합니다(${sd(12)}).`)}
${q('Q6. packet insertion을 막는 표준 해법 세 가지는?', `port number를 차례로 고르고, initial sequence number를 clock에서 고르고, crash 뒤 1 MPL을 기다립니다(${sd(18)}).`)}
${q('Q7. 2-way handshake로 모자란 까닭은?', `SYN 자신은 sequence number로 보호받지 못하기 때문입니다. 3-way handshake가 늦게 온 SYN으로부터 지켜 줍니다(${sd(19)}). server의 답을 받은 client가 "그 SYN을 지금 내가 보냈는가"를 확인해 주는 것이 세 번째 packet입니다(풀이는 이 노트의 것).`)}
${q('Q8. nack가 있어도 timeout이 필요한 까닭은?', `nack를 잃으면 receiver가 다시 보내야 해서 timeout 문제가 receiver로 옮겨질 뿐이고, nack는 loss 중에 load를 더합니다(${sd(21)}). 마지막 packet의 loss처럼 receiver가 빈틈을 볼 수 없는 경우도 있습니다(이 노트의 풀이).`)}
${q('Q9. 옛 TCP와 Jacobson의 timeout 식은 무엇이 다른가?', `옛 방식은 timeout = b × srtt (b = 2)로 평균에만 기댑니다(${sd(24)}). Jacobson은 mean deviation의 평균 sm을 따로 두고 timeout = srtt + b × sm으로 잡습니다(${sd(25)}). 그래도 처음 값, 큰 변동, timeout의 뜻을 가리기 어려움이 남아 "timeout은 드물게 써라"가 교훈입니다(${sd(26)}).`)}
${q('Q10. ack가 (cumulative, 일으킨 packet)으로 (3, 5), (3, 6), (3, 7)이 왔다. 무엇을 다시 보내나? 이 방식의 이름과 장점은?', `<b>4번</b>만 다시 보냅니다. cumulative 번호가 3에 멈춘 채 5, 6, 7이 닿았으니 4만 빠졌습니다. <b>SMART</b>이고, sender가 ack에서 bitmap을 만들므로 timer가 필요 없습니다(${sd(32)}).`)}

<div class="pager">
  <a href="ch11-routing.html">← 11장 Routing</a>
  <a href="ch13-flow-control.html">13장 Flow Control →</a>
</div>
</main>
</div>
</body>
</html>
`;
const all = head + PA + PB + map + sum;
writeFileSync(new URL('../../study/neteng/ch12-error-control.html', import.meta.url), all);
console.log('written', all.length);
