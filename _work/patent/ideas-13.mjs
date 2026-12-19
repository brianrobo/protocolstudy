// 무선 13장(Relay)의 특허 도메인. 공개된 사실과 열린 질문만(STUDY_GUIDE §21). 2026-12-19 확인.
import { spec as S } from './sources.mjs';
const L = (path, name, sec, p) => `<a href="../../specs/${path}.pdf#page=${p}">${name} ${sec} (PDF p.${p})</a>`;
const BAP = (sec, p) => L('5G/ts_138340v190000p', 'TS 38.340', sec, p);
const P213 = (sec, p) => L('5G/ts_138213v190500p', 'TS 38.213', sec, p);
const L216 = (sec, p) => L('4G/ts_136216v100301p', 'TS 36.216', sec, p);
const A401 = (sec, p) => L('5G/ts_138401v190300p', 'TS 38.401', sec, p);
const PD = (sec, p) => L('4G/ts_136323v100300p', 'TS 36.323', sec, p);
export const P = {
'ch13-relay': { pick: 0, date: '2026년 12월 19일', list: [
 { t: '여러 hop의 backhaul에서 "그만 보내라"를 전하기', s: ['s13-6', '13.6절'],
   five: 'IAB node가 남은 buffer 크기를 부모 node에게 알립니다', stuck: '무엇을 언제 알릴지는 node의 구현에 맡겨져 있고, 알림은 한 hop 위까지만 갑니다', q: '여러 hop 아래에서 생긴 막힘을 위쪽이 얼마나 빨리, 얼마나 자세히 알아야 할까?',
   now: 'Release 10의 RN은 downlink flow control을 넣지 않았습니다(13.6절). 5G의 IAB는 BAP 계층에 넣었습니다. node는 buffer가 일정 수준을 넘거나 부모가 물으면 <b>BH RLC channel별 또는 routing ID별</b>로 남은 buffer를 알립니다. 그런데 TS 38.340은 어느 channel과 routing ID를 feedback에 넣을지를 <b>node의 구현에 맡긴다</b>고 적었습니다. 공개된 연구(arXiv 2602.13311의 초록)는 공장의 multi-hop IAB에서 신뢰도를 올리려고 packet을 복제하면 <b>부하가 두 배</b>가 되어 혼잡이 심해진다는 점을 문제로 삼습니다.',
   ask: ['부모가 feedback을 받았을 때 그 부모의 부모는 언제 알게 될까?', '막힌 곳이 access link 하나뿐일 때 backhaul 전체를 늦추지 않으려면 무엇을 구분해야 할까?', 'feedback 자체가 무선 자원을 쓰는데, 얼마나 자주 보내는 것이 이득일까?'],
   read: [S('st2', '§4.7.3.2 Flow and Congestion Control', 38), BAP('§5.3.1 Flow control feedback', 19), S('lst2', '§4.7 Support for relaying', 31)],
   lab: '13.6절의 buffer 그림을 hop 셋으로 늘려 그립니다. 맨 아래 link가 느려졌을 때 각 node의 buffer가 차는 순서와, 맨 위가 알게 되는 시점을 적습니다.',
   src: ['c13_ax_pd'], seen: '낮음', sw: 'feedback은 backhaul 무선 구간에 실리지만 그것을 받아 scheduler가 어떻게 하는지는 겉에서 보이지 않습니다', kw: 'integrated access and backhaul, multi-hop, flow control feedback, BAP, buffer status, congestion, hop-by-hop', cpc: 'H04W 28/10, H04W 40/22, H04B 7/155' },
 { t: '움직이는 기지국 — mobile IAB와 WAB', s: ['s13-1', '13.1절'],
   five: 'RN은 한 자리에 서 있고, 붙을 DeNB는 켤 때 한 번 고릅니다', stuck: '기지국이 움직이면 그 아래 단말 모두의 backhaul이 한꺼번에 바뀝니다', q: '기지국이 통째로 옮겨 갈 때 그 아래 단말은 무엇을 겪고, 무엇을 몰라도 될까?',
   now: 'LTE의 RN은 고정이었습니다. Release 19의 TS 38.300에는 움직이는 것이 둘 있습니다. <b>mobile IAB</b> node는 자식 node를 <b>둘 수 없습니다</b>. <b>WAB</b> node는 gNB를 통째로 싣고 "stationary or mobile"이라고 적혀 있습니다. 공개된 실험(arXiv 2511.16259의 초록)은 FR2를 backhaul로, FR1을 access로 쓰는 WAB testbed를 만들어 차량에서 시험했다고 합니다. 다른 연구(arXiv 2206.14946의 초록)는 버스에 실은 mobile IAB를 다루며 남은 과제를 정리합니다.',
   ask: ['움직이는 기지국의 cell 번호(PCI)가 지나가는 곳의 고정 cell과 겹치면 누가 알아차릴까?', '버스 안의 단말과 버스 밖을 지나는 단말을 기지국은 어떻게 가를까?', 'backhaul이 끊긴 몇 초 동안 그 아래 단말들에게 무엇을 알려야 할까?'],
   read: [S('st2', '§4.7.5 mobile IAB', 40), S('st2', '§4.11 Wireless Access Backhaul', 47), A401('§6.1.7 WAB 구조', 24), S('lst2', '§4.7.6.3 RN startup', 35)],
   lab: '13.5절의 start-up 순서 그림에서 "RN이 다른 DeNB 아래로 옮겨 간다"면 어느 단계를 다시 해야 하는지 색칠합니다. 그동안 단말이 보는 것을 옆에 적습니다.',
   src: ['c13_ax_wab', 'c13_ax_miab'], seen: '보통', sw: '움직이는 cell이 방송하는 정보와 단말의 handover는 공중에서 보이지만 backhaul 쪽의 전환은 망 안의 일입니다', kw: 'mobile IAB, wireless access backhaul, vehicle mounted relay, mobile base station, group mobility, PCI collision', cpc: 'H04W 36/00, H04W 84/00, H04B 7/155' },
 { t: '같은 주파수에서 backhaul과 access를 나누기 — 시간표에서 full duplex로', s: ['s13-4-3', '13.4.3절'],
   five: '시간을 나눠 한쪽을 쓸 때 다른 쪽을 쉽니다', stuck: '쉬는 시간만큼 용량을 잃고, hop이 늘수록 지연이 쌓입니다', q: 'node가 보내면서 동시에 받을 수 있게 되면, 누가 무엇을 근거로 시간표를 짜야 할까?',
   now: 'Release 10의 in-band RN은 8 bit 시간표로 Un과 Uu를 나눴고, FDD에서 Un이 쓸 수 있는 하향 subframe은 많아야 40개 가운데 24개였습니다(13.4.3절). IAB는 symbol을 <b>hard, soft, unavailable</b>로 나누고, soft는 부모 쪽이 쓰지 않을 때 같은 조건에서만 씁니다. 공개된 연구(arXiv 2611.29708의 초록)는 half duplex에서는 node의 panel이 한 slot에 <b>모두 보내거나 모두 받도록</b> 묶여 지연과 처리량이 나빠진다고 보고, full duplex가 되면 자기 간섭 때문에 node들의 schedule이 서로 얽힌다는 점을 문제로 삼습니다.',
   ask: ['자기 간섭이 얼마나 남는지는 node마다, 빔마다 다른데 그것을 누가 알고 있을까?', '부모가 soft 자원을 풀어 준다는 신호가 늦으면 그 자원은 어떻게 될까?', '한 hop의 시간표를 바꾸면 그 아래 hop은 언제 따라 바꿔야 할까?'],
   read: [L216('§5.2 Resource partitioning', 8), P213('§14 IAB operation', 261), S('st2', '§4.7 IAB', 35)],
   lab: '13.4.3절의 40 ms 시간표를 hop 둘로 늘려 그립니다. 가운데 node가 위와 아래를 동시에 쓸 수 없다는 조건에서 빈칸이 몇 개 생기는지 셉니다.',
   src: ['c13_ax_fd'], seen: '보통', sw: '어느 symbol에서 어느 쪽이 쏘는지는 공중에서 재면 보이지만, 그렇게 정한 까닭은 보이지 않습니다', kw: 'integrated access and backhaul, resource multiplexing, hard soft not available, full duplex, self-interference, half-duplex constraint', cpc: 'H04W 72/04, H04L 5/14, H04B 7/155' },
 { t: '돌아온 repeater — 망이 조종하는 NCR', s: ['s13-3', '13.3.1절'],
   five: 'repeater는 받은 것을 그대로 키워서 다시 쏩니다', stuck: '잡음과 간섭도 함께 커지고, 누구에게 쏘는지 모릅니다', q: 'repeater에게 얼마만큼만 알려 주면 "그냥 키우는 장비"의 약점을 덜 수 있을까?',
   now: 'Release 10은 repeater(Layer 1 RN)를 잡음까지 키운다는 이유로 고르지 않았습니다(13.3.1절). TS 38.300 v19에는 <b>NCR</b>(Network-Controlled Repeater)이 있습니다. 여전히 RF repeater이지만, 안에 든 단말 기능(NCR-MT)이 gNB에게서 <b>side control information</b>을 받아 키우는 쪽(NCR-Fwd)의 동작을 정합니다. 공개된 분석(arXiv 2603.19999의 초록)은 NCR의 SNR이 <b>잡음 증폭 때문에 단말과 repeater 사이 channel에 묶인다</b>고 하고, 다른 연구(arXiv 2604.13745의 초록)는 power amplifier의 비선형 왜곡이 신호와 함께 실려 간다는 점을 다룹니다.',
   ask: ['NCR은 신호를 풀어 보지 않는데, 지금 지나가는 것이 누구의 신호인지 gNB는 어떻게 맞춰 줄까?', '제어 link가 끊겼을 때 NCR은 계속 키워야 할까, 멈춰야 할까?', 'NCR 둘이 서로의 출력을 다시 키우는 일은 누가 막을까?'],
   read: [S('st2', '§4.9 Network-Controlled Repeaters', 41), S('lst2', '§4.7.1 General', 31)],
   lab: '13.3.1절의 세 갈래 그림 옆에 NCR을 그려 넣고, Layer 1 RN의 약점 가운데 제어 link로 덜 수 있는 것과 그대로 남는 것을 나눠 적습니다.',
   src: ['c13_ax_ris', 'c13_ax_pa'], seen: '높음', sw: 'repeater가 언제 어느 방향으로 쏘는지는 공중에서 잴 수 있습니다', kw: 'network-controlled repeater, side control information, amplify-and-forward, beam indication, noise amplification, reconfigurable intelligent surface', cpc: 'H04B 7/155, H04B 7/06, H04W 16/26' },
 { t: '6G의 첫 release에 relay가 들어갈까 — 그리고 단말이 잇는 여러 hop', s: ['s13-4-2', '13.4.2절'],
   five: 'relay를 위해 PDCP에 새 PDU 형식을 하나 더합니다', stuck: '예외 형식이 release마다 늘고, 새 세대는 그것을 다 물려받을지 정해야 합니다', q: '새 세대의 첫 규격은 relay를 위한 자리를 얼마나 비워 둬야 할까?',
   now: '13.4.2절에서 LTE는 RN을 위해 MAC-I가 붙은 DRB용 PDU 형식을 새로 만들었습니다. 같은 일이 지금도 있습니다. RAN2의 Release 20 reply LS draft는 단말끼리 여러 hop을 잇는 <b>L3 UE-to-UE multi-hop relay</b>의 MANET multicast를 위해 <b>16 bit PDCP SN</b>과 key 식별자를 header에 담는 <b>새 PDCP Data PDU 형식</b>을 넣기로 했다고 적었습니다. 한편 6G 연구의 TR draft(이 노트가 연 판)에는 <b>relay나 IAB를 다루는 절이 없습니다</b>. 보안 논의 가운데 "IAB, V2X, sidelink 같은 MAC CE는 6G 첫 기능과 관계없을 수 있다"는 메모가 있을 뿐입니다.',
   ask: ['처음부터 넣지 않은 기능을 나중에 넣을 때, 무엇을 미리 비워 두면 덜 고칠까?', 'hop을 건널 때마다 PDCP의 번호와 열쇠는 누구의 것을 써야 할까?', 'Release 10의 RN처럼 "단순한 한 가지만" 넣는다면 6G에서 그 한 가지는 무엇이 될까?'],
   read: [PD('§6.2.8 RN용 PDU 형식', 23), S('lrrc', '§5.3.1.2a RN security', 37), S('st2', '§4.7 IAB', 35)],
   lab: '13.4.2절의 PDU 형식 그림 옆에 Release 8의 DRB용 형식을 나란히 그리고, relay 때문에 더해진 field를 색칠합니다. 같은 방식으로 hop이 둘일 때 무엇이 더 필요한지 적어 봅니다.',
   src: ['c13_manet', 'c13_tr6g'], seen: '높음', sw: 'PDU 형식은 규격에 적히고 공중의 packet에서 보입니다', kw: 'UE-to-UE relay, multi-hop relay, PDCP data PDU format, sidelink groupcast, MANET multicast, 6G relay', cpc: 'H04W 88/04, H04W 80/02, H04W 12/03' },
] } };
