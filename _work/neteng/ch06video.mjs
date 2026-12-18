// 6장 System Design에 🎬 강의로 보기 블록을 넣는다. node _work/neteng/ch06video.mjs
import { video, novideo, skp } from './nlib.mjs';
import { insertVideos } from './vinsert.mjs';

const K13 = ['1.3', 'The Network Core', ['f1nUcCdQJ8Y']];
const K14 = ['1.4', 'Performance: Delay, Loss and Throughput in Computer Networks', ['hm1y4LsphQQ']];
const K22 = ['2.2', 'The Web and HTTP', ['S9GEPaQ1lFs', '4M39gEPWPYs']];
const K24 = ['2.4', 'The Domain Name System: DNS', ['6lRcMh5Yphg']];
const K34 = ['3.4', 'Principles of Reliable Data Transfer', ['nyUHUtmxWg0', 'vxgH6r-II2Q']];
const K41 = ['4.1', 'Network Layer Overview', ['olbr3WZwrdU']];
const K43 = ['4.3', 'The Internet Protocol', ['sdIpLuIR1ZY', 'H9DivCEFuUg']];
const K51 = ['5.1', 'Introduction to the Network-layer Control Plane', ['Aeb80Q_mJp4']];
const K53 = ['5.3', 'Intra-AS Routing in the Internet: OSPF', ['iUQmn3nNjaI']];
const K63 = ['6.3', 'Multiple Access Links and Protocols', ['X2cLpzFRMT4']];
const K64 = ['6.4', 'Switched Local Area Networks', []];
const L9 = [9, 'Introduction to Networks', 'uKYAcK2JXo0'];
const L11 = [11, 'Network Layer, Routing', 'kIErDkOepts'];
const L12 = [12, 'End-to-end Layer', 'Z2ENBilJWN0'];
const NOT = '영상은 보지 못했습니다.';

const b = {};

b['s6-1'] = video({ t: '기법의 목록으로 network를 보는 또 한 사람',
  m: [[...L9, '7장 머리말', 3, 'network를 <b>system의 한 보기</b>로 놓고 시작합니다. 그리고 이 장이 network 안에서도 밖에서도 두루 쓰이는 기법 몇 가지를 가려낸다고 적습니다. framing, multiplexing, exponential backoff, best-effort contract, latency masking, error control, end-to-end argument입니다. 한 network 설계가 이것을 다 쓰지는 않고, 어떤 자리에서는 지나친 것도 있으며, network를 짜는 일에는 <b>trade-off와 careful judgement</b>가 든다고 덧붙입니다.']],
  h: `<p><b>두 자료가 같은 눈으로 봅니다.</b> Keshav의 6장도 MIT 교재의 7장도 protocol 이름보다 <b>되풀이되는 기법</b>을 먼저 내놓습니다. 목록은 다릅니다. 겹치는 것은 multiplexing(6.4절)이고, 교재의 exponential backoff는 이 장의 randomization(6.9절)과 맞닿습니다. 교재에만 있는 것은 end-to-end argument이고(5장의 5.12절 🎬에서 다뤘습니다), Keshav에만 있는 것은 hierarchy, soft state, hysteresis 같은 것입니다. 교재가 hierarchy를 안 다루는 것은 아니고 7.4.3절에서 주소에 씁니다(6.7절). 목록에 이름을 올리지 않았을 뿐입니다.</p>
<p>슬라이드 2의 "art and science"와 교재의 "trade-offs and careful judgement"는 같은 말을 합니다. 식으로 풀리지 않는 부분이 남는다는 것입니다. 다만 Keshav는 그 앞에 한 걸음을 더 둡니다. constraint와 metric을 <b>드러내어 적으라</b>는 것입니다(슬라이드 3). 판단이 필요하더라도 무엇을 두고 판단하는지는 숫자로 적을 수 있다는 뜻입니다(이 이음은 이 노트의 풀이).</p>
<p>Kurose의 강의에는 설계 기법을 모아 놓은 절이 없습니다. 같은 기법들이 장마다 흩어져 나오고, 이 장의 🎬 블록들이 그 자리를 하나씩 짚습니다.</p>`,
  basis: `MIT 교재 7장의 머리말(${skp(3)})을 읽고 적었습니다. ${NOT}` });

b['s6-2'] = video({ t: 'time이라는 자원을 packet 하나의 delay로',
  k: [[...K14, 'packet 하나가 한 node에서 겪는 delay를 넷으로 쪼갭니다. <b>d<sub>nodal</sub> = d<sub>proc</sub> + d<sub>queue</sub> + d<sub>trans</sub> + d<sub>prop</sub></b>. 그리고 <b>throughput</b>을 정의합니다. sender에서 receiver로 bit가 보내지는 rate(bits/time unit)이고, 한 순간의 값(instantaneous)과 긴 동안의 평균(average)이 있습니다.']],
  m: [[...L9, '7.1.2절', 10, 'delay를 같은 넷으로 나눕니다. propagation delay, transmission delay, processing delay, 그리고 queuing delay입니다. propagation delay는 link마다 거의 일정하다고 보고, transmission delay는 packet이 link를 지날 때마다 한 번씩 든다고 적습니다.']],
  h: `<p><b>슬라이드 6의 두 metric이 Kurose에서는 network의 낱말로 바뀝니다.</b> Keshav의 response time(task 하나를 마치는 평균 시간)이 packet의 delay이고, throughput(단위 시간에 마친 task의 수)이 bits/sec입니다. Keshav는 일부러 "task"라고 써서 network가 아닌 system에도 맞게 했고, Kurose는 처음부터 packet과 bit로 적습니다.</p>
<p>Kurose와 MIT 교재는 time을 <b>어디에서 쓰였는가</b>로 쪼갭니다. 이 쪼갬이 설계에서 쓸모 있는 까닭은 조각마다 줄이는 방법이 다르기 때문입니다. transmission delay는 link의 rate를 올리면 줄고, propagation delay는 거리에 달려 있어 rate로는 줄지 않으며, queuing delay는 load에 달렸습니다(이 문장은 이 노트의 풀이). 6.3절의 "어느 것이 bottleneck인가"를 delay에 대해 묻는 셈입니다.</p>
<p>슬라이드 6의 <b>degree of parallelism = response time × throughput</b>은 읽은 두 자료에서 찾지 못했습니다. space, computation, money, labor, social constraint, scaling을 자원이나 제약으로 늘어놓는 강의도 찾지 못했습니다. Kurose는 money를 한 번 숫자로 보입니다. Web cache의 예에서 "빠른 access link는 비싸고 cache는 싸다"고 적는데, 6.6절의 🎬에서 다룹니다.</p>`,
  basis: `Kurose 강의 슬라이드 1.4의 delay 네 조각과 throughput 정의 장, MIT 교재 7.1.2절(${skp(10)})을 읽고 적었습니다. ${NOT}` });

b['s6-3'] = video({ t: 'bottleneck link — 가장 좁은 곳이 전체를 정한다',
  k: [[...K14, 'server가 R<sub>s</sub>로 내보내고 client 쪽 link가 R<sub>c</sub>일 때 end-end throughput이 얼마인지 묻고, 답을 한 낱말로 적습니다. <b>bottleneck link</b>, end-end path에서 end-end throughput을 묶는 link입니다. 다음 장은 연결 10개가 backbone link R을 공평하게 나눠 쓰는 그림입니다. 연결 하나의 throughput은 <b>min(R<sub>c</sub>, R<sub>s</sub>, R/10)</b>이고, 실제로는 R<sub>c</sub>나 R<sub>s</sub>가 bottleneck인 때가 많다고 덧붙입니다.']],
  m: [[...L12, '7.5.6.2절', 77, '절의 제목이 "Bottlenecks, Flow Control, and Fixed Windows"입니다. 속도가 넷 있다고 적습니다. sender가 segment를 만드는 속도, network의 들머리가 그것을 받는 속도, network 안의 bottleneck이 그것을 나르는 속도, receiver가 그것을 쓰는 속도입니다. 앞의 분석은 bottleneck이 보내는 쪽에 있다고 놓았던 것이라고 밝히고, 다른 곳에 있을 때를 이어서 다룹니다.']],
  h: `<p><b>Kurose의 min()이 슬라이드 13의 첫 줄을 식으로 쓴 것입니다.</b> "system에서 가장 묶인 요소"가 min을 정하는 항입니다. 그리고 min은 슬라이드의 둘째 줄도 보여 줍니다. 가장 작은 항을 키우면 <b>그다음으로 작은 항</b>이 새 bottleneck이 됩니다. R<sub>c</sub>를 올리면 R<sub>s</sub>나 R/10이 나섭니다(이 풀이는 이 노트의 것).</p>
<p>Kurose의 덧붙임이 눈에 띕니다. backbone이 아니라 <b>가장자리</b>(R<sub>c</sub>, R<sub>s</sub>)가 bottleneck인 때가 많다는 것입니다. 슬라이드 3의 예가 바로 그것입니다. 좋은 PC가 28.8 modem으로 물려 있고 묶인 자원은 link bandwidth입니다. 30년 가까이 떨어진 두 자료가 같은 자리를 가리킵니다.</p>
<p>MIT 교재는 bottleneck을 <b>옮겨 다니는 것</b>으로 씁니다. 네 속도 가운데 어느 것이 가장 느린가에 따라 할 일이 달라집니다. receiver가 느리면 flow control이고 network 안이 느리면 congestion입니다(13장). 슬라이드 13의 "bottleneck은 system의 한 곳에서 다른 곳으로 옮겨 간다"를 transport 하나 안에서 본 것입니다. "balanced system"과 Ford Model T의 예는 두 자료에서 찾지 못했습니다.</p>`,
  basis: `Kurose 강의 슬라이드 1.4의 Throughput 두 장과 MIT 교재 7.5.6.2절의 첫 문단(${skp(77)})을 읽고 적었습니다. ${NOT}` });

b['s6-4'] = video({ t: '10명이냐 35명이냐',
  k: [[...K13, '숫자 하나로 보입니다. link는 1 Gb/s, 사용자는 active일 때 100 Mb/s를 쓰고 <b>시간의 10%만 active</b>입니다. circuit switching이면 <b>10명</b>입니다. packet switching이면 <b>35명</b>을 받아도 동시에 10명 넘게 active일 확률이 <b>0.0004보다 작습니다</b>. 다음 장은 값을 적습니다. bursty한 data에 좋고 call setup이 없어 단순하지만, congestion이 지나칠 수 있어 packet delay와 loss가 생기고, 그래서 reliable data transfer와 congestion control의 protocol이 필요합니다. "packet switching이 압승인가?"라는 물음으로 맺습니다.']],
  m: [[...L9, '7.1.1절–7.1.2절', 5, '전화망에서 시작합니다. Los Angeles에 지진이 나서 Boston의 많은 사람이 한꺼번에 전화를 걸면, multiplexed link의 capacity가 다 차서 다음 사람은 "network is busy"를 듣습니다. 이어서 isochronous multiplexing의 흠을 적습니다. 연결이 보낼 것이 없으면 그 몫의 frame이 빈 채 지나가고 다른 연결이 쓸 수 없습니다. 그래서 data network는 asynchronous multiplexing을 씁니다. 값은 queue입니다. 평균 queuing delay가 <b>1/(1−ρ)</b>에 비례해, utilization ρ가 100%에 다가가면 delay가 가파르게 늡니다. 교재의 말로, <b>갑자기 뜨는 busy signal이 차츰 늘어나는 delay로 바뀐 것</b>입니다.']],
  h: `<p><b>Kurose의 35명이 슬라이드 17의 식보다 조심스럽습니다.</b> 슬라이드는 "많아야 10%가 active라면 C ≥ Nc/10이면 된다"고 적습니다. Kurose의 숫자를 넣으면 1 Gb/s로 100명입니다. 그런데 Kurose는 35명만 받습니다. "많아야 10%"는 보장이 아니고 <b>평균</b>이기 때문입니다. 35명이면 평균 3.5명이 active이고, 10명을 넘길 확률이 0.0004 아래로 내려갑니다. 100명을 받으면 평균이 10명이라 넘기는 일이 흔합니다. 남겨 둔 여유가 통계가 빗나갈 때의 보험입니다(이 견줌과 셈은 이 노트의 풀이). 슬라이드 19의 "SMG를 얻으려면 좋은 통계가 있어야 한다"를 숫자로 본 것입니다.</p>
<p>MIT 교재는 같은 맞바꿈을 <b>실패의 꼴</b>로 말합니다. 나눠 쓰지 않는 쪽은 꽉 차면 거절하고(busy), 나눠 쓰는 쪽은 꽉 차 갈수록 느려집니다. 슬라이드 15의 "user는 response time이 늘고 기다리는 동안 space를 차지하지만 system은 싸진다"에서 response time이 느는 모양이 1/(1−ρ)입니다. 그리고 이 곡선은 link를 100%까지 채워 쓸 수 없다는 뜻이기도 합니다. delay를 어느 값 아래로 묶으려면 capacity의 얼마를 평균적으로 비워 둬야 한다고 교재는 적습니다.</p>
<p>슬라이드 19의 물음("packet-switched network에서만 되는 까닭은?")의 답이 두 자료에 있습니다. 교재의 말로 isochronous link에서는 빈 frame을 다른 연결이 쓸 수 없습니다. 말이 없는 동안의 몫을 남에게 넘기려면 몫이 미리 정해져 있지 않아야 합니다. spatial과 temporal이라는 나눔, hotel의 예는 두 자료에서 찾지 못했습니다.</p>`,
  basis: `Kurose 강의 슬라이드 1.3의 "Packet switching versus circuit switching" 두 장과 MIT 교재 7.1.1절–7.1.2절(${skp(5)}–${skp(7, '7')}, ${skp(11)})을 읽고 적었습니다. ${NOT}` });

b['s6-5'] = video({ t: '같은 낱말, 다른 pipelining',
  k: [[...K34, 'stop-and-wait(rdt3.0)가 느린 것을 보인 다음 <b>pipelining</b>을 내놓습니다. sender가 아직 ACK을 받지 못한 packet을 <b>여러 개 길 위에 둡니다</b>("in-flight"). 그러려면 sequence number의 범위를 넓히고 sender나 receiver에 buffer를 둬야 합니다. 그림 한 장의 결론은 "<b>packet 3개를 pipelining하면 utilization이 3배</b>"입니다.']],
  m: [[...L12, '7.5.6절', 77, 'acknowledgment를 따로 보내지 않고, 마침 반대 방향으로 가는 packet의 end-to-end header에 실어 보내는 것을 <b>piggybacking</b>이라 부릅니다. packet 하나가 여러 가지 acknowledgment와 여러 packet에 대한 acknowledgment를 application data와 함께 실을 수 있다고 적습니다.']],
  h: `<p><b>Kurose의 pipelining은 슬라이드의 pipelining과 다른 것입니다.</b> 슬라이드 20–22는 일 하나를 <b>stage로 쪼개</b> 늘어세우는 것입니다(assembly line). stage마다 다른 일을 하고, throughput은 가장 느린 stage가 정합니다(1/S). Kurose의 것은 쪼개지 않습니다. <b>같은 일(packet 하나 보내고 ACK 받기)을 겹쳐서</b> 여러 개 돌립니다. 기다리는 동안 비어 있던 link를 채우는 것입니다.</p>
<p>그래도 뿌리는 같습니다. 둘 다 "앞의 것이 끝나기를 기다리지 않고 다음 것을 시작한다"이고, 둘 다 response time이 아니라 <b>throughput</b>을 올립니다. packet 하나가 닿는 데 걸리는 시간은 pipelining을 해도 그대로입니다. 슬라이드 22의 말로는 degree of parallelism이 1에서 3으로 오른 것입니다(이 풀이는 이 노트의 것). 값도 같은 꼴입니다. Kurose가 적은 대로 번호의 범위와 buffer, 곧 space를 더 씁니다.</p>
<p>슬라이드 23의 batching에 맞는 강의는 찾지 못했고, 가장 가까운 것이 MIT 교재의 piggybacking입니다. ACK 하나를 packet 하나로 보내면 header와 전송의 overhead를 통째로 치르는데, 어차피 갈 packet에 얹으면 그 overhead를 나눠 냅니다. 값은 슬라이드가 적은 그대로입니다. 반대 방향으로 갈 packet이 생길 때까지 ACK이 기다립니다. batching으로 읽은 것은 이 노트의 풀이이고, 교재는 이 낱말을 쓰지 않습니다.</p>`,
  basis: `Kurose 강의 슬라이드 3.4의 pipelining 두 장과 MIT 교재의 piggybacking 문단(${skp(77)})을 읽고 적었습니다. ${NOT}` });

b['s6-6'] = video({ t: 'cache를 숫자로 — 빠른 link를 살까, cache를 둘까',
  k: [[...K22, '<b>Web cache</b>의 목표를 한 줄로 적습니다. origin server를 끌어들이지 않고 client의 request에 답한다. 그리고 셈을 합니다. access link가 1.54 Mbps인 기관에서 browser로 가는 data가 평균 1.50 Mbps이면 access link utilization이 <b>0.97</b>이고 delay가 분 단위로 늡니다. 길 1은 link를 154 Mbps로 바꾸는 것입니다. utilization이 0.0097이 되지만 <b>비쌉니다</b>. 길 2는 cache입니다. hit rate가 0.4이면 request의 60%만 link를 지나 0.6 × 1.50 = 0.9 Mbps가 됩니다. <b>쌉니다</b>. 이어지는 장은 conditional GET입니다. cache에 있는 것이 최신이면 object를 다시 보내지 않습니다.'],
      [...K24, 'name server는 mapping을 알게 되면 <b>cache</b>하고, 물음이 오면 cache한 것을 바로 돌려줍니다. cache entry는 얼마 뒤(TTL) 사라집니다. 그래서 cache한 것이 <b>낡았을 수 있습니다</b>. host가 IP address를 바꿔도 모든 TTL이 끝나기 전에는 Internet 전체가 알지 못할 수 있습니다.']],
  h: `<p><b>Kurose의 셈이 이 장 전체의 본보기입니다.</b> access link가 bottleneck입니다(6.3절). 길 1은 bottleneck 자체를 돈으로 넓히는 것이고, 길 2는 <b>남는 자원(기관 안의 storage)으로 bottleneck을 덜어 주는 것</b>입니다. 슬라이드 14의 "Use unconstrained resources to alleviate bottleneck"을 숫자로 푼 예입니다. 0.9/1.54는 약 0.58입니다(이 나눗셈은 이 노트의 계산). 0.97에서 0.58로 내려오면 6.4절의 1/(1−ρ) 곡선에서 가파른 곳을 벗어납니다.</p>
<p>cache가 듣는 까닭이 슬라이드 24의 <b>locality</b>입니다. 한 번 찾은 것을 곧 다시 찾으니(temporal) 가까이 두면 득입니다. Kurose는 locality라는 낱말을 쓰지 않고 hit rate라는 숫자로 놓습니다. hit rate 0.4가 "얼마나 되풀이해 찾는가"를 잰 값입니다. 슬라이드 25의 "need to measure first!"와 맞닿습니다. cache가 득인지는 hit rate를 재 봐야 압니다.</p>
<p>DNS의 장은 cache의 <b>값</b>을 적습니다. 빠른 대신 낡을 수 있습니다. 슬라이드는 "RAM의 속도와 disk의 capacity를 얻는다"고 좋은 쪽만 적었습니다. 낡음을 묶는 장치가 TTL이고, 이것은 6.10절의 soft state와 같은 장치입니다. 80/20 rule, RISC, Amdahl's law를 다루는 강의는 두 자료에서 찾지 못했습니다.</p>`,
  basis: `Kurose 강의 슬라이드 2.2의 Web cache 장들(목표, 까닭, 두 길의 셈, conditional GET)과 2.4의 "Caching DNS Information" 장을 읽고 적었습니다. MIT 교재 7장에서는 맞는 곳을 찾지 못했습니다. ${NOT}` });

b['s6-7'] = video({ t: 'hierarchy 세 가지 — 주소, routing, 이름',
  k: [[...K43, '<b>route aggregation</b>의 그림입니다. Fly-By-Night-ISP 밑에 200.23.16.0/23부터 200.23.30.0/23까지 여덟 기관이 있고, ISP는 밖으로 한 줄만 알립니다. "200.23.16.0/20으로 시작하는 것은 내게 보내라." 다음 장에서 Organization 1이 ISPs-R-Us로 옮깁니다. 주소는 그대로 두고, 새 ISP가 <b>more specific route</b>(200.23.18.0/23)를 따로 알립니다.'],
      [...K53, '<b>Hierarchical OSPF</b>. 두 단입니다(local area와 backbone). link-state advertisement는 area 안에서만 flood합니다. node는 제 area의 topology를 자세히 알고, 다른 곳은 어느 쪽인지만 압니다. area border router가 제 area의 거리를 <b>간추려</b> backbone에 알립니다.'],
      [...K24, 'DNS를 <b>distributed, hierarchical database</b>라 부릅니다. www.amazon.com을 찾으려면 root server에게 .com server를 묻고, .com server에게 amazon.com server를 묻고, 거기에서 답을 얻습니다. local name server는 TLD server를 흔히 cache해 둡니다.']],
  m: [[...L11, '7.4.3절', 56, '문제 둘에서 시작합니다. 주소를 한곳에서 나눠 주기 어렵고, forwarding table과 path vector가 attachment point의 수만큼 커집니다. 풀이가 hierarchy입니다. 주소를 <b>region과 station</b> 두 부분으로 짜고("11,75"), region을 가까이 이어진 router의 무리에 맞춥니다. 그러면 region 11의 router는 region 12에게 제 안의 길을 모두 <b>한 줄로 줄여</b> 알릴 수 있습니다. region 안의 router는 여전히 station마다 길을 알아야 하지만, 그 크기는 network 전체가 아니라 region의 크기에 비례합니다.']],
  h: `<p><b>네 보기가 모두 같은 일을 합니다.</b> 아래 단의 자세한 것을 위 단에 <b>한 줄로 간추려</b> 올립니다. /23 여덟 개가 /20 하나로, area의 topology가 거리의 요약으로, region의 station들이 region 번호 하나로 바뀝니다. 슬라이드 26의 "highly scaleable"이 뜻하는 것이 이것입니다. 누구도 전체를 알지 않아도 됩니다. MIT 교재는 그 득을 정확히 적습니다. 표의 크기가 전체가 아니라 제 region에 비례합니다.</p>
<p>슬라이드의 "no single point of control"은 DNS의 장에 있습니다. Kurose는 DNS를 조직으로도 물리적으로도 decentralized라고 적고, 수백만 조직이 제 record를 맡는다고 합니다. 교재도 hierarchy의 첫째 쓸모로 주소 나눠 주기의 분산을 듭니다.</p>
<p><b>hierarchy의 값도 보입니다.</b> Organization 1이 ISP를 옮기자 주소의 hierarchy와 실제 연결이 어긋났고, 예외 한 줄(more specific route)로 메웠습니다. 간추림이 깨지는 곳마다 표가 한 줄씩 늡니다. 슬라이드의 "leaf-to-leaf communication can be expensive, shortcuts help"에 가장 가까운 것은 DNS의 cache입니다. TLD server의 주소를 기억해 두면 root를 거치지 않습니다(둘 다 이 노트의 풀이이고, 강의 슬라이드는 이것을 shortcut이라 부르지 않습니다).</p>`,
  basis: `Kurose 강의 슬라이드 4.3의 "Hierarchical addressing" 장들, 5.3의 "Hierarchical OSPF" 장, 2.4의 DNS hierarchy와 caching 장들, MIT 교재 7.4.3절(${skp(56)}–${skp(57, '57')})을 읽고 적었습니다. ${NOT}` });

b['s6-8'] = video({ t: '이름에서 주소로, 주소에서 또 주소로',
  k: [[...K24, '사람에게 식별자가 여럿이듯 host에도 둘이 있습니다. datagram에 쓰는 <b>IP address</b>와 사람이 쓰는 <b>name</b>입니다. 둘을 잇는 것이 DNS입니다. record의 type 가운데 <b>CNAME</b>은 alias를 "canonical"(진짜) 이름에 잇습니다. 예가 www.ibm.com이 실제로는 servereast.backup2.ibm.com이라는 것입니다.'],
      [...K43, 'host가 IP address를 얻는 길이 둘입니다. 관리자가 config file에 적어 넣거나, <b>DHCP</b>로 server에게서 그때그때 받습니다("plug-and-play"). 붙어 있는 동안만 주소를 쥐므로 주소를 돌려쓸 수 있고, 들어왔다 나가는 mobile user를 받을 수 있습니다.'],
      [...K64, 'LAN의 IP node마다 <b>ARP table</b>이 있습니다. 한 줄이 &lt;IP address; MAC address; TTL&gt;입니다. 표에 없으면 물어서 채웁니다.']],
  m: [[...L11, '7.4.5절', 61, '<b>NAT</b>를 binding이라는 낱말로 풉니다. private network와 public Internet의 경계에 선 translating router가, 안쪽 host의 private address와 <b>잠깐 내준 public address 사이에 binding을 세웁니다</b>. packet이 지나갈 때 source address를 그것으로 바꿔 씁니다. 절의 제목에 "An Idea That Almost Works"가 붙어 있습니다.']],
  h: `<p><b>Internet에서 packet 하나를 보내려면 binding을 세 번 풉니다.</b> 이름을 IP address로(DNS), IP address를 MAC address로(ARP), 그리고 그 전에 host가 IP address를 받습니다(DHCP). 슬라이드 27의 낱말로 셋 다 "abstraction에서 instance로의 translation"이고, 표가 <b>잘 알려진 곳</b>에 있어서(local DNS server, broadcast로 묻는 LAN, DHCP server) 저절로 풀립니다. 이것이 indirection입니다(이 묶음은 이 노트의 풀이).</p>
<p>슬라이드의 첫 예 "mail alias"에 가장 가까운 것이 CNAME입니다. 밖에 내놓는 이름은 그대로 두고 뒤의 machine을 바꿀 수 있습니다. indirection의 득이 이것입니다. 가리키는 쪽을 건드리지 않고 가리켜지는 쪽을 바꿉니다. DHCP의 "주소를 돌려쓴다"는 슬라이드 28의 virtualization에 가깝습니다. 주소라는 자원을 여럿이 번갈아 쓰면서(multiplexing) 그때그때 맞춰 줍니다(indirection).</p>
<p>MIT 교재가 NAT에 붙인 꼬리표가 indirection의 값을 말합니다. "거의 되는 생각". binding이 router 하나 안에만 있고 양 끝은 그것을 모르니, 주소가 packet의 다른 곳에 적혀 있거나 밖에서 먼저 말을 걸면 어긋납니다(뒤 문장은 이 노트의 덧붙임). binding은 표가 있는 곳에 state를 만들고, state는 6.10절의 문제를 부릅니다. 슬라이드의 page table, virtual memory, virtual modem을 다루는 강의는 읽은 범위에 없습니다(MIT 교재는 virtual memory를 5장에서 다루지만 이 노트는 7장만 읽었습니다).</p>`,
  basis: `Kurose 강의 슬라이드 2.4의 DNS 첫 장과 record 장, 4.3의 DHCP 두 장, 6.4의 ARP 장, MIT 교재 7.4.5절(${skp(61)})을 읽고 적었습니다. ${NOT}` });

b['s6-9'] = video({ t: '충돌한 둘을 떼어 놓는 주사위',
  k: [[...K63, 'MAC protocol을 셋으로 나눕니다. channel partitioning, <b>random access</b>, taking turns입니다. random access는 channel을 나누지 않고 collision을 허락한 다음 collision에서 "recover"합니다. Ethernet의 CSMA/CD가 그 방법을 적습니다. m번째 collision 뒤에 <b>K를 {0, 1, 2, …, 2<sup>m</sup>−1}에서 무작위로</b> 골라 K·512 bit time을 기다립니다(binary exponential backoff). collision이 거듭될수록 고르는 범위가 넓어집니다.']],
  m: [[...L12, '7.5절의 timer', 70, '다시 보낼 때마다 timer 값을 앞의 값에 상수를 곱해 늘리는 것(1, 2, 4, 8, 16, …초)을 <b>exponential backoff</b>라 부르고, "꽤 다른 system 응용에서 다시 보게 될 기법"이라고 적습니다. 두 배씩 늘리는 까닭도 댑니다. 열 배씩보다 지나치지 않으면서 "맞는" 값의 두 배 안쪽에 빨리 닿습니다.']],
  h: `<p><b>슬라이드 29의 첫 예("broadcast medium에서 contention 풀기")가 Kurose의 CSMA/CD입니다.</b> 충돌한 두 station이 똑같은 규칙으로 똑같이 기다리면 또 충돌합니다. 둘은 서로 말을 맞출 길이 없습니다(말을 하려면 channel이 필요하고 그 channel을 다투는 중입니다). 그래서 저마다 주사위를 던집니다. 슬라이드의 "break a tie fairly"가 이것입니다. 누구에게도 순서를 미리 주지 않으니 공평하고, 조정하는 이가 없어도 됩니다(이 문단의 풀이는 이 노트의 것).</p>
<p>randomization만으로는 모자라다는 것을 두 자료가 함께 보입니다. Kurose의 K는 범위가 <b>collision 횟수에 따라 두 배씩</b> 넓어집니다. 다투는 station이 많을수록 주사위의 면이 많아야 겹치지 않기 때문입니다. MIT 교재는 Ethernet을 다루는 곳(${skp(101)})에서 같은 것을 한 문장으로 적습니다. collision을 알아챈 station은 random한 시간을 기다리고, 거듭 충돌하면 exponential backoff로 <b>고르는 범위</b>를 늘립니다. 무작위가 "누가 먼저"를 풀고, backoff가 "얼마나 붐비는가"에 맞춥니다.</p>
<p>교재가 exponential backoff를 timer의 절에서 먼저 꺼내고 "다른 곳에서 또 본다"고 한 것은 이 장의 눈과 같습니다. 기법은 protocol보다 오래 갑니다. 슬라이드의 둘째 예("multicast timeout 고르기")는 두 자료에서 찾지 못했습니다. 이 책에서는 <a class="xlink to-neteng" href="ch07-multiple-access.html#s7-10">🧭 7.10절 Ethernet</a>이 backoff를 다룹니다.</p>`,
  basis: `Kurose 강의 슬라이드 6.3의 "MAC protocols: taxonomy" 장과 "Ethernet CSMA/CD algorithm" 장, MIT 교재의 exponential backoff 문단(${skp(70)})과 Ethernet 문단(${skp(101)})을 읽고 적었습니다. ${NOT}` });

b['s6-10'] = video({ t: '이름은 안 나오지만 곳곳에 있는 TTL',
  k: [[...K64, 'ARP table의 한 줄에 <b>TTL</b>이 있습니다. address mapping을 잊기까지의 시간이고 보통 20분입니다. 같은 절의 switch table도 한 줄이 (MAC addr, interface, TTL)입니다.'],
      [...K24, 'DNS의 cache entry는 TTL이 지나면 사라집니다. host의 주소가 바뀌어도 모든 TTL이 끝날 때까지는 낡은 답이 돌 수 있어, 슬라이드는 DNS를 "<b>best-effort</b> name-to-address translation"이라 부릅니다.'],
      [...K43, 'DHCP로 받은 주소는 빌린 것입니다. host는 쓰고 있는 주소의 <b>lease를 renew</b>할 수 있습니다.']],
  h: `<p><b>"soft state"라는 낱말은 읽은 Kurose 강의 슬라이드에 없습니다. 그러나 슬라이드 30의 세 줄이 그대로 있습니다.</b> timer로 지운다(TTL), 지니고 싶으면 refresh한다(lease의 renew, 다시 묻는 ARP), 고장 뒤에 저절로 치워진다. 마지막 것이 요점입니다. host가 말없이 꺼져도 누구에게 "지워 달라"고 알릴 필요가 없습니다. 20분 뒤에 ARP table에서, lease가 끝나면 DHCP server에서 사라집니다. 지우는 message가 길에서 없어질 걱정도 없습니다. 애초에 보내지 않기 때문입니다(이 풀이는 이 노트의 것).</p>
<p>MIT 교재도 같은 장치를 이름 없이 적습니다. Ethernet 주소를 윗층 주소에 잇는 표를 다루며, 실제 system에서는 이 표를 <b>entry가 time out하는 cache</b>로 꾸려 station이 식별자를 바꿀 수 있게 한다고 합니다(${skp(106)}). 교재 7장에도 "soft state"라는 낱말은 없습니다.</p>
<p><b>값은 슬라이드와 Kurose가 다른 쪽을 적습니다.</b> 슬라이드는 "bandwidth requirement가 는다"(refresh를 자꾸 보내야 하니)고 하고, Kurose의 DNS 장은 <b>낡음</b>을 적습니다. timer가 길면 refresh는 드물지만 낡은 state가 오래 남고, 짧으면 그 반대입니다. TTL 하나가 두 값을 저울질하는 손잡이입니다. 슬라이드 31의 "explicit state exchange"를 implicit와 견주는 강의는 두 자료에서 찾지 못했습니다.</p>`,
  basis: `Kurose 강의 슬라이드 6.4의 ARP 장과 switch의 self-learning 장, 2.4의 "Caching DNS Information" 장, 4.3의 DHCP 장, MIT 교재의 ARP 문단(${skp(106)})을 읽고 적었습니다. Kurose 6.4의 영상 주소는 받아 둔 목록에 없어 싣지 못했습니다. ${NOT}` });

b['s6-11'] = novideo(`hysteresis를 다루는 강의는 두 자료에서 찾지 못했습니다. 읽은 Kurose 강의 슬라이드(1장–6장의 내려받은 절)와 MIT 6.033 교재 7장에 이 낱말이 없습니다. threshold 둘레에서 state가 떨리는 문제를 따로 다루는 곳도 찾지 못했습니다. LTE의 예는 바로 아래 📚 블록에 있습니다. 강의 영상은 보지 못했으므로, 말로만 다뤘을 가능성은 남습니다.`);

b['s6-12'] = video({ t: '두 가지로 긋는 선 — 얼마나 자주, 그리고 어디에서',
  k: [[...K41, 'network layer를 둘로 나눕니다. <b>data plane</b>은 router마다 있는 local한 기능으로, input port에 닿은 datagram을 어느 output port로 보낼지 정합니다. <b>control plane</b>은 network 전체의 logic으로, datagram이 source에서 destination까지 어느 길로 갈지 정합니다. control plane을 짜는 길이 둘이라고 적습니다. router 안에 두는 전통적인 routing algorithm과, 멀리 있는 server에 두는 SDN입니다.'],
      [...K51, '둘을 그림으로 나란히 놓습니다. <b>per-router control</b>은 router마다 routing algorithm이 들어 있어 서로 말을 주고받고, <b>logically centralized control</b>(SDN)은 그것을 router 밖으로 꺼냅니다.']],
  m: [[...L9, '7.1.1절', 7, '전화의 연결을 세 걸음으로 적습니다. connection을 <b>set up</b>하고, 길 위의 switch들이 그 connection의 <b>state</b>를 지니고, 끝나면 tear down합니다. 이어서 packet마다 길잡이 정보를 싣고 가는 connectionless의 길을 내놓습니다.']],
  h: `<p><b>Keshav와 Kurose가 선을 긋는 잣대가 다릅니다.</b> 슬라이드 33은 <b>빈도</b>로 나눕니다. data transfer 한 번에 한 번 하는 일(control path)과 packet마다 하는 일(data path)입니다. Kurose는 <b>범위</b>로 나눕니다. router 하나의 일(local)과 network 전체의 일(network-wide)입니다. 두 잣대는 대개 같은 곳을 가릅니다. packet마다 하는 일은 router 하나 안에서 끝나야 빠르고, network 전체를 보는 일은 드물게 해도 됩니다. Kurose 4.2는 forwarding data plane이 nanosecond의 timeframe에서 돈다고 적습니다.</p>
<p>슬라이드의 예 "connection-oriented network"가 MIT 교재의 세 걸음입니다. 길을 고르는 무거운 일을 set up 때 한 번 하고 state로 남기면, packet마다는 그 state를 찾기만 하면 됩니다. data path에서 일을 덜어 낸 값이 switch의 state입니다(6.10절).</p>
<p>SDN은 이 나눔을 한 걸음 더 밀어 control을 <b>다른 machine</b>으로 옮긴 것입니다. 슬라이드가 나온 1997년 뒤의 일이고, 선을 긋는 생각은 같습니다(이 이음은 이 노트의 풀이). 슬라이드의 마지막 줄 "control 정보를 data에 두는 것도 좋은 점이 있다(per-packet QoS)"는 교재의 connectionless 쪽입니다. packet이 제 길잡이를 싣고 다니면 network에 state가 없어도 됩니다.</p>`,
  basis: `Kurose 강의 슬라이드 4.1의 "Network layer: data plane, control plane" 장, 4.2의 router 구조 장, 5.1의 두 control plane 장, MIT 교재 7.1.1절(${skp(7)}–${skp(8, '8')})을 읽고 적었습니다. ${NOT}` });

b['s6-13'] = video({ t: 'version field가 쓰인 날 — IPv4에서 IPv6로',
  k: [[...K43, 'IPv4 datagram format의 field 가운데 <b>IP protocol version number</b>가 있습니다. 그리고 그 field가 쓰이는 날을 다룹니다. IPv6로 옮기는 일입니다. 모든 router를 한꺼번에 바꿀 수 없으니 <b>"flag day"는 없습니다</b>. IPv4 router와 IPv6 router가 섞인 채로 돌아야 합니다. 길이 <b>tunneling</b>입니다. IPv6 datagram을 IPv4 datagram의 payload로 실어 IPv4 router 사이를 지납니다("packet within a packet"). IPv6의 header는 처리를 빠르게 하려고 40 byte 고정이고, option은 header 밖(next header)으로 뺐습니다.']],
  h: `<p><b>슬라이드 34의 "hook"이 어떻게 쓰이는지 Kurose가 보입니다.</b> version field는 router가 packet을 읽기 전에 "이것을 어떤 규칙으로 읽을까"를 정하게 해 줍니다. 그것이 있어서 두 version이 같은 network에 섞여 있을 수 있습니다. 그러나 hook만으로는 모자랐습니다. 옛 router는 새 version을 읽지 못하니, 새 packet을 옛 packet 속에 싸서 지나가는 tunneling이 더 필요했습니다. 옛것 위에 새것을 얹어 지나가는 길입니다.</p>
<p>IPv6의 header는 extensibility와 성능의 저울질을 보여 줍니다. IPv4는 option을 header 안에 두어 header 길이가 변했고, IPv6는 header를 고정하고 늘릴 것을 <b>다음 header</b>로 넘겼습니다. 늘릴 길은 남기되 흔한 경우(option 없음)의 처리를 빠르게 한 것입니다. 6.6절의 "common case를 빠르게"와 이 절의 "hook을 남겨라"가 한 설계 안에서 만납니다(이 풀이는 이 노트의 것).</p>
<p>슬라이드의 둘째 예(modem negotiation)와 마지막 장의 performance tuning 다섯 걸음(measure, workload, model, analyze, implement)을 다루는 강의는 두 자료에서 찾지 못했습니다. "먼저 재라"에 가까운 것은 6.6절 🎬의 Web cache 셈입니다. utilization을 먼저 셈하고 나서 두 길을 견줍니다.</p>`,
  basis: `Kurose 강의 슬라이드 4.3의 IPv4 datagram format 장, IPv6 datagram format 장, "Transition from IPv4 to IPv6"와 tunneling 장들을 읽고 적었습니다. MIT 교재 7장에서는 맞는 곳을 찾지 못했습니다. ${NOT}` });

const G = n => `<a href="https://gaia.cs.umass.edu/kurose_ross/videos/${n}/" target="_blank" rel="noopener">${n}장</a>`;
insertVideos('study/neteng/ch06-system-design.html', b, {
  srcRows: `  <tr><td>Kurose 강의 ${[1, 2, 3, 4, 5, 6].map(G).join(' · ')}</td><td>1.3(packet과 circuit의 견줌), 1.4(delay, throughput, bottleneck link), 2.2(Web cache), 2.4(DNS), 3.4(pipelining), 4.1과 5.1(data plane, control plane), 4.3(hierarchical addressing, DHCP, IPv6), 5.3(hierarchical OSPF), 6.3(random access), 6.4(ARP)</td><td>🎬 블록의 첫째 자료입니다. 이 노트는 <b>강의 슬라이드를 읽고</b> 적었습니다.</td></tr>
  <tr><td><a href="https://www.youtube.com/playlist?list=PL6535748F59DCA484" target="_blank" rel="noopener">MIT 6.033 (2005년 봄)</a></td><td>9강 Introduction to Networks, 11강 Network Layer, Routing, 12강 End-to-end Layer</td><td>🎬 블록의 둘째 자료입니다(CC BY-NC-SA).</td></tr>
  <tr><td><a href="https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf" target="_blank" rel="noopener">Saltzer · Kaashoek 교재 7장</a></td><td>7.1절(multiplexing, delay), 7.4.3절(hierarchical address), 7.4.5절(NAT), 7.5절(timer, bottleneck, piggybacking), Ethernet과 ARP를 다루는 곳</td><td>6.033의 읽을거리입니다(CC BY-NC-SA). MIT 쪽 설명은 <b>이 교재를 읽고</b> 적었습니다.</td></tr>
`,
  srcNote: `<p class="src">🎬 블록은 강의 <b>영상을 보고 쓴 것이 아닙니다</b>. Kurose 강의는 공개된 강의 슬라이드를, MIT 6.033은 읽을거리인 교재 7장을 읽고 적었습니다. 맞는 강의를 찾지 못한 것(hysteresis, Amdahl's law, degree of parallelism 등)은 그 자리에 찾지 못했다고 적었습니다.</p>` });
