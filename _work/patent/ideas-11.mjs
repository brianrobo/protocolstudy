// 무선 11장(MBMS)의 특허 도메인. 공개된 사실과 열린 질문만(STUDY_GUIDE §21). 2026-12-19 확인.
import { spec as S } from './sources.mjs';
const L = (path, label, p) => `<a href="../../specs/${path}.pdf#page=${p}">${label} (PDF p.${p})</a>`;
const L300 = (sec, p) => L('4G/ts_136300v190200p', 'TS 36.300 v19 ' + sec, p);
const L331 = (sec, p) => L('4G/ts_136331v190400p', 'TS 36.331 v19 ' + sec, p);
const U346 = (sec, p) => L('3G/ts_125346v190000p', 'TS 25.346 ' + sec, p);
export const P = {
'ch11-mbms': { pick: 0, date: '2026년 12월 19일', list: [
 { t: '위성에서 "이 지역에만" 방송하기', s: ['s11-3-3', '11.3 ③절'],
   five: 'cell이 방송 대상 지역(ISA)을 SIB27로 알리고, 단말이 그 안인지 스스로 판단합니다', stuck: '위성 cell 하나가 방송 지역보다 훨씬 넓고, 단말이 자기 위치를 늘 알지는 못합니다', q: '위치를 모르거나 믿기 어려운 단말은 지역 방송을 받아야 할까, 말아야 할까?',
   now: '이 장의 MBSFN area와 service area는 <b>cell의 묶음</b>으로 지역을 정합니다. 위성에서는 그 방법이 안 맞습니다. Release 19의 NR NTN은 MBS broadcast에 <b>intended service area(ISA)</b>를 두었고, 단말이 그 안에 있는지 정하는 방법은 <b>단말 구현에 맡겼습니다</b>. RAN2의 6G 연구 초안은 "PWS/MBS broadcast service over an intended area"를 출발점 목록에 올렸습니다. RAN2#136 회의 뒤의 TP 초안은 <b>PWS</b>에 대해서만 적습니다. 유효한 위치가 없는 단말은 지역으로 거르지 않고 그대로 올리고, GNSS가 약한 경우에는 "마지막으로 안 위치가 유효한 동안" 쓸 수 있다고 한 뒤, 그 <b>유효함을 어떻게 정할지</b>를 RAN1과 RAN4에 묻기로 했습니다. MBS에 대해서는 같은 문단에 아직 내용이 없습니다. "MBS broadcast and multicast via NTN" 자체는 RAN plenary에서 다룰 수 있는 항목으로 따로 적혀 있습니다.',
   ask: ['위치를 모르는 단말이 재난 문자는 다 받아도 되지만 지역 방송은 다 받으면 곤란한 까닭은 무엇일까?', '"마지막으로 안 위치"는 얼마나 오래, 얼마나 멀리까지 믿을 수 있을까?', 'ISA의 경계를 넘나드는 단말이 MRB를 세웠다 풀었다 하지 않게 하려면 무엇을 봐야 할까?'],
   read: [S('st2', '§16.14.12 ISA for MBS Broadcast in NTN', 244), S('st2', '§16.10.6.5.1 broadcast의 service continuity', 206), L300('§15.4 Service Continuity', 216)],
   lab: '11.3 ③절의 그림에서 cell 일곱 개를 위성 cell 하나로 바꿔 그립니다. 그 위에 ISA 두 개를 원으로 그리고, 위치를 아는 단말과 모르는 단말이 각각 무엇을 받는지 적습니다.',
   src: ['c11_tr', 'c11_ntn'], seen: '높음', sw: 'SIB와 MCCH에 실리는 지역 정보는 공중에서 보이지만, 단말이 안인지 밖인지 정한 과정은 겉에서 짐작해야 합니다', kw: 'MBS broadcast, intended service area, non-terrestrial network, location validity, GNSS-degraded, area filtering', cpc: 'H04W 4/06, H04W 4/021, H04B 7/185' },
 { t: '한 명씩 보낼까 함께 보낼까 — 누가, 무엇을 보고 정하나', s: ['s11-6-1', '11.6.1절'],
   five: 'multicast에서 gNB가 단말마다 PTP와 PTM을 그때그때 고르고, broadcast에는 counting이 없습니다', stuck: '함께 듣는 단말이 몇인지, 잘 받고 있는지를 망이 알기 어렵습니다', q: '방송을 켜고 끄는 판단에 필요한 최소한의 앎은 무엇이고, 그것을 누가 가져야 할까?',
   now: 'LTE의 답은 이 장에 있습니다. <b>MCE</b>가 counting으로 <b>연결된 단말만</b> 세어 방송을 멈추거나 다시 켭니다. UTRAN은 idle 단말도 세되 확률로 솎았습니다. 5G NR MBS에서는 multicast session에 든 단말을 망이 알고, gNB가 단말마다 PTP와 PTM을 고릅니다. broadcast의 RRC 절에는 counting 절차가 없습니다. 2023년의 한 논문은 5G MBS에서 전달 방식을 <b>core가 고르는 것</b>이 무선 자원을 덜 알뜰하게 쓰게 할 수 있다고 지적합니다. 2017년의 한 논문은 eMBMS에 <b>실시간 feedback이 없다</b>는 것을 운용의 어려움으로 들고, 방송된 지시에 따라 일부 단말만 품질을 보고하게 하는 방식을 다룹니다. SA2의 6G 연구 초안에는 AI agent끼리의 group communication이 있습니다. agent가 unicast, multicast, broadcast 가운데 하나를 요청할 수 있다고 적은 solution이 있고, 다른 solution은 "이 group communication은 MBS와 다르다"는 NOTE를 달았습니다.',
   ask: ['"0명인가 아닌가"만 알면 되는 판단과 "몇 명인가"를 알아야 하는 판단은 각각 무엇일까?', 'idle이나 inactive 단말의 수를 연결을 맺지 않고 어림할 근거가 망 안에 이미 있을까?', '함께 보내기에서 한 명씩 보내기로 바꾸는 순간, 받던 단말에게 끊김 없이 이어 주려면 무엇이 맞아야 할까?'],
   read: [S('st2', '§16.10.5.4 PTP와 PTM', 204), S('lrrc', '§5.8.4 MBMS Counting', 107), U346('§5.2.5 MBMS Counting (UTRAN)', 19)],
   lab: '11.6.1절의 순서 그림을 세 벌 그립니다(UTRAN, LTE, NR multicast). 각 그림에서 "듣는 이의 수"를 아는 상자에 색을 칠하고, 그 앎이 어느 message로 생기는지 적습니다.',
   src: ['c11_aConv', 'c11_aDymo', 'c11_sa2'], seen: '보통', sw: '단말이 올리는 응답과 보고는 보이지만, 켜고 끄는 판단은 망 안에서 내려집니다', kw: 'MBMS counting, PTP PTM switching, delivery mode selection, multicast feedback, group communication, audience estimation', cpc: 'H04W 72/30, H04W 4/06, H04L 12/18' },
 { t: '방송되는 제어 정보가 진짜인지 확인하기', s: ['s11-4-1-2', '11.4.1 ②절'],
   five: 'MBS의 보호는 service layer에 두고, 함께 받는 전달에서는 단말과 RAN 사이의 user plane 보안을 쓰지 않습니다', stuck: '방송은 모두가 같은 것을 받으므로 단말마다 다른 key로 지킬 수 없습니다', q: '모두가 받는 편성표와 알림을, 받는 쪽은 무엇을 근거로 믿을 수 있을까?',
   now: '이 장의 MCCH와 MTCH에는 PDCP가 없고 따라서 <b>AS security가 없습니다</b>. 내용의 암호화는 BM-SC와 단말 사이의 일입니다. 편성표(MCCH), 변경 알림(M-RNTI), 순서표(MSI) 같은 <b>무선 제어 정보</b>는 누구나 읽고, 형식만 맞으면 누구나 흉내 낼 수 있는 자리에 있습니다. 5G의 TS 33.501 Annex W도 MBS의 보호를 service layer에 둡니다. 방송되는 정보의 인증은 system information 쪽에서 먼저 논의됩니다. 2026년의 한 논문은 5G의 SIB1이 인증 없이 방송된다는 점에서 출발해, 서명을 매번 검증하는 부담을 줄이려고 <b>TESLA</b>(늦게 공개하는 대칭 key)를 쓰는 방식을 제안합니다. 그 논문이 다루는 것은 SIB1이고, MBS의 MCCH는 다루지 않습니다.',
   ask: ['가짜 편성표를 받은 단말에게 생길 수 있는 가장 나쁜 일은 무엇일까? 가짜 SIB1의 경우와 무엇이 다를까?', 'idle 단말은 망과 주고받은 것이 없는데, 무엇을 믿음의 출발점으로 삼을 수 있을까?', '방송의 인증에 드는 bit와 지연은 11.4.2절의 두 주기와 어떻게 맞물릴까?'],
   read: [S('sec', 'Annex W.4 MBS 보안', 313), S('st2', '§16.10.3 MBS protocol 구조', 198), S('lst2', '§15.3.5 MCCH Structure', 110)],
   lab: '11.4.2 ②절의 그림(알림 → 경계 → 새 MCCH)을 놓고, 각 단계에서 "이 신호를 보낸 이가 누구인지"를 단말이 확인할 근거가 있는지 표로 적습니다.',
   src: ['c11_aTesla'], seen: '보통', sw: '방송되는 정보의 형식은 공중에서 보이지만, 단말이 그것을 확인했는지는 겉에서 알기 어렵습니다', kw: 'broadcast authentication, MCCH, system information protection, TESLA, false base station, MBS security', cpc: 'H04W 12/10, H04W 12/06, H04L 9/32' },
 { t: '한 목소리 안에서 지역마다 다른 내용', s: ['s11-3', '11.3절'],
   five: '5G NR MBS에는 MBSFN이 없고 cell마다 보냅니다. LTE는 MBSFN과 SC-PTM을 session마다 고릅니다', stuck: '한 목소리를 내면 지역 내용을 섞을 수 없고, 따로 내면 경계에서 서로 간섭합니다', q: '넓은 방송의 이득과 좁은 지역 내용을 한 망에서 함께 얻을 수 있을까?',
   now: 'MBSFN의 이득은 <b>모든 cell이 똑같은 것</b>을 낼 때 생깁니다. 그래서 이 장의 MBSFN area는 O&amp;M으로 정해 두고 저절로 바뀌지 않습니다. 지역 뉴스나 한 경기장만의 내용처럼 <b>좁은 지역의 내용</b>은 이 틀과 잘 안 맞습니다. LTE는 뒤에 cell 하나가 보내는 SC-PTM을 더했고, MCE가 session마다 둘 가운데 하나를 고릅니다. 2024년의 한 논문은 local과 hyper-local 서비스를 다루며, 망 전체에서 그런 요청만 있을 때 운용자가 SC-PTM이나 multi-frequency network로 물러나게 되고, 앞의 것은 간섭에 약하고 뒤의 것은 주파수를 많이 쓴다고 문제를 적습니다. 연 6G 문서(RAN2 TR 초안, SA2 TR 초안)에서 MBSFN 같은 여러 cell 합침을 다루는 항목은 찾지 못했습니다.',
   ask: ['MBSFN area의 경계에 있는 단말은 이웃 area의 방송을 어떻게 겪을까?', '같은 subframe에 이웃 cell과 다른 내용을 낼 때, 받는 쪽이 견딜 수 있는 조건은 무엇일까?', '방송 지역이 시간에 따라 바뀐다면(경기가 있는 날만) 무엇을 얼마나 빨리 바꿔야 할까?'],
   read: [L300('§15.3.1–15.3.2 MBSFN과 SC-PTM', 210), S('lst2', '§15.3.3 Multi-cell transmission', 108), S('st2', '§16.10.6.1 지역에 따라 다른 내용 (Area Session ID)', 205)],
   lab: '11.3 ③절의 cell 일곱 개 그림에 전국 프로그램 하나와 지역 프로그램 둘을 얹어 봅니다. MBSFN으로 낼 때와 cell마다 낼 때 각각 어느 cell의 경계가 간섭을 겪는지 색칠합니다.',
   src: ['c11_aLocal'], seen: '높음', sw: 'MBSFN subframe과 area 설정은 SIB2, SIB13, MCCH에 실려 공중에서 보입니다', kw: 'MBSFN area, local service insertion, single frequency network, SC-PTM, hyper-local broadcast, area session', cpc: 'H04W 72/30, H04W 4/06, H04L 5/00' },
]},
};
