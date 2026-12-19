// 무선 15장(eICIC)의 특허 도메인. 공개된 사실과 열린 질문만(STUDY_GUIDE §21). 2026-12-19 확인.
import { spec as S } from './sources.mjs';
const L = (path, label, p) => `<a href="../../specs/${path}.pdf#page=${p}">${label} (PDF p.${p})</a>`;
const X2 = (sec, p) => L('4G/ts_136423v100700p', 'TS 36.423 v10 ' + sec, p);
export const P = {
'ch15-eicic': { pick: 0, date: '2026년 12월 19일', list: [
 { t: '기지국이 쉬는 시간의 무늬를 단말에게 어떻게 알릴까', s: ['s15-3', '15.3절'],
   five: 'ABS는 이웃을 위해 비우는 subframe의 무늬이고, 5G의 cell DTX/DRX는 전기를 아끼려고 쉬는 시간의 무늬입니다', stuck: '쉬는 시간에도 꼭 오가야 하는 신호가 있고, 그 예외가 늘수록 쉬는 시간이 줄어듭니다', q: '쉬는 시간의 무늬를 얼마나 자주, 누구에게, 어느 신호로 알려야 할까?',
   now: 'RAN2의 6G 연구 보고서(TR 38.760-2) 초안의 에너지 효율 절은 connected 단말을 위한 <b>기지국의 쉬는 시간</b>(예: Cell DTX/DRX)을 다룹니다. 알리는 길은 두 가지를 연구합니다. <b>명시적인 길</b>은 RRC나 단말 묶음 공통의 하위 계층 신호로 무늬를 설정하고 켜고 끄며, 초안은 이것을 "supported"로 적었습니다. <b>암묵적인 길</b>은 성긴 설정과 촘촘한 설정을 여러 벌 주고 L1 공통 신호나 RRC로 바꾸는 것입니다. 쉬는 동안 단말은 PDCCH를 보지 않아도 되지만, <b>RACH·재전송·SR 같은 예외</b>는 editor\'s note로 남아 있고, 늦으면 안 되는 traffic의 SR 예외도 FFS이며, CSI 보고와 SRS는 RAN1의 진행에 달려 있습니다.',
   ask: ['쉬는 무늬가 바뀌는 순간에 옛 무늬로 재던 단말의 측정값은 어떻게 다뤄야 할까?', '이웃 기지국이 서로의 쉬는 무늬를 알면 무엇이 좋아지고, 모르면 무엇이 어긋날까?', '예외로 남긴 신호가 쉬는 시간의 몇 %를 다시 깨우는지 무엇으로 셀 수 있을까?'],
   read: [S('lst2', '§16.1.5 Inter-cell Interference Coordination', 122), X2('§9.2.54 ABS Information', 73), S('st2', '§15.4.2.3 Cell DTX/DRX', 158), S('lrrc', '§6.3.6 MeasSubframePattern', 234)],
   lab: '15.3절의 40칸 띠를 종이에 두 줄 그립니다. 윗줄에는 ABS를, 아랫줄에는 "전기를 아끼려고 쉬는 칸"을 칠하고, 각 줄에서 그래도 보내야 하는 신호를 칸마다 적어 견줍니다. 칸 수는 예시입니다.',
   src: ['c15_tr'], seen: '높음', sw: '기지국이 언제 보내고 언제 쉬는지는 공중에서 받아 보면 드러납니다', kw: 'cell DTX, cell DRX, network energy saving, almost blank subframe, sleep pattern indication, group common signalling', cpc: 'H04W 52/02, H04W 72/04, H04W 76/28' },
 { t: '같은 기준 신호를 쓰임마다 따로 설정하는 문제', s: ['s15-3-1', '15.3.1절'],
   five: 'Rel-10은 측정을 제한하는 무늬를 RRM, RLM, CSI의 쓰임마다 따로 내려보냅니다', stuck: '쓰임이 늘 때마다 설정 묶음이 하나씩 늘고, 같은 신호를 가리키는 설정이 겹칩니다', q: '무엇을 잴지와 어디에 쓸지를 어디까지 한 묶음으로 적을 수 있을까?',
   now: 'RAN2는 135bis 회의에서 5G 측정 틀의 아픈 곳을 확인했습니다. <b>같은 기준 신호(CSI-RS, SSB)를 다시 쓸 수 있는데도 자원 설정이 쓰임(RRM, LTM, CSI)마다 겹친다</b>는 것입니다. 136 회의 뒤의 RAN1행 LS 초안에는 이동성을 위한 L3 측정에서 <b>측정 식별자로 자원과 보고 설정을 잇도록 힘쓴다</b>는 합의와, 이동성용 RRM 측정과 CA용 L3 측정에 <b>공통 자원 설정 구조</b>를 쓰도록 힘쓴다는 합의가 실려 있습니다. L1 측정에 같은 방식을 쓸지, serving cell의 CSI 획득과 beam 관리에 쓸지는 <b>FFS</b>이고 RAN1의 답을 기다립니다.',
   ask: ['쓰임마다 재는 시간 창이 다르면, 자원 설정을 하나로 합쳤을 때 창은 어디에 적어야 할까?', '한 설정을 여러 쓰임이 함께 가리킬 때 한 쓰임만 바꾸려면 무엇을 다시 보내야 할까?', 'RRM과 CSI의 요구가 다른 작업반(RAN4, RAN1)에서 정해지는 점은 공통 구조에 어떤 제약을 줄까?'],
   read: [S('lrrc', '§5.5.3.1 측정 수행(제한된 subframe)', 80), S('lrrc', 'CQI-ReportConfig(csi-SubframePatternConfig)', 168), S('lrrc', '§6.3.6 MeasSubframePattern', 234), S('rrc', 'CSI-IM-Resource', 834)],
   lab: '15.3.1절의 Pattern 1, 2, 3을 표로 옮겨 "어느 IE에 실리는지, 무엇을 재는지, 누가 요구를 정하는지"를 한 줄씩 적습니다. 세 줄에서 같은 말이 되풀이되는 칸에 표시합니다.',
   src: ['c15_meas', 'c15_tr'], seen: '높음', sw: 'RRC 설정 메시지의 구조는 규격과 신호 기록에서 그대로 보입니다', kw: 'measurement configuration, measurement identifier, common resource configuration, restricted measurement, CSI subframe set, RRM', cpc: 'H04W 24/10, H04L 5/00, H04W 36/00' },
 { t: '재지 않고 미리 짐작하는 측정값', s: ['s15-3-2', '15.3.2절'],
   five: '단말은 정해진 subframe에서 이웃 cell의 신호를 실제로 재서 보고합니다', stuck: '간섭은 시간 칸마다 달라서, 잰 때와 쓰는 때가 어긋나면 값이 맞지 않습니다', q: '재지 않은 시간과 주파수의 값을 짐작한다면, 그 짐작이 틀린 것은 누가 언제 알아챌까?',
   now: 'RAN2 136 회의 뒤의 Rel-20 AI/ML 이동성 Stage 2 CR 초안은 <b>RRM 측정 예측</b>을 적습니다. 시간 영역의 예측과 주파수 사이의 예측이 있고, <b>SSB에 바탕을 둔 RSRP 예측만</b> 받칩니다. 단말 쪽 model은 <b>cell 수준 예측만</b> 됩니다. 같은 초안의 합의 목록은 <b>RSRQ와 SINR은 RAN4의 뒷받침이 없으면 Rel-20에 넣지 않는다</b>고 적습니다. 예측을 쓸 수 없게 되면 단말은 미리 받은 <b>예측 없는 측정 설정으로 돌아가며</b>, 성능을 지켜보는 절차가 따로 있습니다. 쓸 수 있는지를 알리는 보고의 세부에는 FFS가 남아 있습니다.',
   ask: ['RSRP는 신호의 세기이고 RSRQ와 SINR에는 간섭이 들어갑니다. 간섭이 낀 값의 예측이 더 어려운 까닭은 무엇일까?', '이웃 cell이 시간 칸마다 켜고 끄는 무늬를 가지면 예측의 입력에는 무엇이 더 있어야 할까?', '예측값으로 내린 handover 판단이 틀렸다는 것을 망은 어떤 기록으로 알 수 있을까?'],
   read: [S('lrrc', '§5.5.3.1 측정 수행(제한된 subframe)', 80), S('lst2', '§16.1.5 Inter-cell Interference Coordination', 122), L('4G/ts_136133v102200p', 'TS 36.133 v10 §8.1.2.8 제한된 측정의 요구', 112)],
   lab: '15.3.2절의 그래프에서 ABS 칸과 보통 칸의 RSRQ를 번갈아 20개 적습니다(값은 예시). 앞의 10개만 보고 뒤의 10개를 짐작해 본 뒤, 무늬를 알 때와 모를 때의 차이를 견줍니다.',
   src: ['c15_aimob'], seen: '보통', sw: '설정과 보고는 신호에서 보이지만, 단말 안에서 값을 어떻게 짐작했는지는 밖에서 보이지 않습니다', kw: 'RRM measurement prediction, AI/ML mobility, RSRP prediction, fallback, performance monitoring, restricted measurement', cpc: 'H04W 24/10, H04W 36/00, G06N 20/00' },
 { t: '기지국끼리 자원을 미리 나눠 두는 약속', s: ['s15-3-4', '15.3.4절'],
   five: 'Macro는 X2의 Load Information으로 ABS 무늬를 알리고, pico는 ABS를 얼마나 썼는지 돌려줍니다', stuck: '약속을 단말마다 맺으면 신호가 늘고, 한꺼번에 맺으면 쓰지 않는 자원이 남습니다', q: '이웃과 미리 나눠 둘 자원의 크기는 무엇을 보고 정하고, 언제 고쳐야 할까?',
   now: 'RAN2 136 회의 뒤의 RAN3행 LS 초안은 6G 이동성에서 source와 후보 기지국이 <b>자원(CFRA preamble, configured grant, SR 자원)을 조율</b>하는 일을 다룹니다. 조율은 handover를 시작할 때 하거나 <b>그보다 먼저</b> 할 수 있고, 방식은 둘을 가정합니다. <b>단말마다 조율</b>하는 것과, 후보 기지국이 내준 <b>공용 자원 묶음</b>에서 source가 고르는 것입니다. 초안은 Rel-18 LTM에서 preamble을 단말 context와 source DU에 하나씩 묶어 두던 방식의 한계도 논의했다고 적고, RAN3에 한계와 방법을 연구해 달라고 묻습니다. 아직 답은 없습니다.',
   ask: ['공용 묶음의 크기를 정한 뒤 실제 쓰임이 달라지면, 누가 먼저 알고 누가 고치자고 해야 할까?', 'ABS Status처럼 "얼마나 썼는지"를 돌려주는 보고가 없으면 무엇이 어긋날까?', '후보 기지국이 여럿일 때 한 단말을 위해 잡아 둔 자원은 언제 풀어야 할까?'],
   read: [X2('§8.3.1 Load Indication', 20), X2('§9.2.54 ABS Information', 73), X2('§9.2.58 ABS Status', 77), S('lst2', '§16.1.5 Inter-cell Interference Coordination', 122)],
   lab: '15.3.4절의 X2 순서 그림을 옮겨 그리고, 화살표마다 "누가 정하고 누가 따르는지"를 적습니다. 그 옆에 handover 자원을 미리 나누는 경우를 같은 틀로 그려 빠진 화살표를 찾습니다.',
   src: ['c15_mob', 'c15_x2'], seen: '낮음', sw: '기지국 사이의 interface는 공중에서 보이지 않고, 망 안의 기록으로만 드러납니다', kw: 'resource coordination, inter-node signalling, shared resource pool, ABS status, load information, handover resource reservation', cpc: 'H04W 36/00, H04W 72/27, H04W 92/20' },
] },
};
