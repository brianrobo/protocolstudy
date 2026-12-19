// 무선 10장(PWS)의 특허 도메인. 공개된 사실과 열린 질문만(STUDY_GUIDE §21). 2026-12-19 확인.
import { spec as S } from './sources.mjs';
const L = (path, label, p) => `<a href="../../specs/${path}.pdf#page=${p}">${label} (PDF p.${p})</a>`;
const T41 = (sec, p) => L('all_generations/ts_123041v190400p', 'TS 23.041 v19 ' + sec, p);
const T68 = (sec, p) => L('4G/ts_122268v190300p', 'TS 22.268 v19 ' + sec, p);
const T69 = (sec, p) => L('all_generations/tr_133969v190000p', 'TR 33.969 ' + sec, p);
export const P = {
'ch10-pws': { pick: 0, date: '2026년 12월 19일', list: [
 { t: '6G의 system information에서 경보를 어떻게 알릴까', s: ['s10-4-1', '10.4.1절'],
   five: 'Paging의 한 bit로 깨우고, 단말은 SIB1을 다시 읽어 경보 SIB의 자리를 찾습니다', stuck: 'SIB가 늘수록 바뀌지 않은 것까지 다시 읽게 되고, 늘 방송하지 않는 SIB도 생겼습니다', q: '경보의 "지금 바로"를 지키면서 방송과 다시 읽기를 얼마나 줄일 수 있을까?',
   now: 'RAN2의 6G 연구 보고서(TR 38.760-2) 초안은 system information의 설계가 <b>공공 경보의 요구를 지켜야 한다</b>고 적고, 긴급 호와 PWS 같은 규제 요구는 <b>첫날부터</b> 맞춘다고 가정합니다. Paging의 쓰임에는 idle과 inactive 단말에 SI 변경과 ETWS/CMAS를 알리는 일이 들어 있고, <b>connected 단말에도 같은 길을 쓸지는 FFS</b>입니다. System information 글 초안은 SI message 묶음마다 바뀐 것을 알리는 방식을 다루는데, 바뀔 SI를 받으려면 <b>SIB1을 꼭 다시 읽어야 하는지</b>, 변경 알림을 <b>어느 신호에 실을지</b>가 FFS입니다. PWS 절에는 "PWS 설계를 고칠지 FFS", "PWS SIB의 내용 FFS"라는 editor\'s note만 있습니다.',
   ask: ['경보 SIB를 요청이 있을 때만 보내는 SI로 두면, 깨어난 단말 수만 대의 요청은 어떻게 될까?', 'SIB1을 다시 읽지 않고 경보 SIB의 자리를 알려면 단말이 무엇을 미리 알고 있어야 할까?', 'Connected 단말에 경보를 알리는 길을 idle과 다르게 하면 무엇을 얻고 무엇을 잃을까?'],
   read: [S('lrrc', '§5.3.2.3 Paging을 받았을 때', 38), S('lrrc', '§5.2.2.4 SI를 얻는 규칙', 28), S('rrc', '§5.2.2.2.2 SI 변경과 PWS 알림', 53), S('st2', '§7.3.3 SI Modification', 78)],
   lab: '10.4.2절의 순서 그림에서 Paging부터 화면 표시까지 단말이 읽는 것을 차례로 적고, 걸리는 시간이 어느 주기에 묶이는지 표시합니다. 같은 표를 NR의 Short Message로 한 번 더 그립니다.',
   src: ['c10_si', 'c10_tr'], seen: '높음', sw: '방송되는 SIB와 paging의 bit는 공중에서 그대로 보입니다', kw: 'public warning system, system information, SI change notification, SIB1 reacquisition, on-demand SI, short message', cpc: 'H04W 4/90, H04W 48/10, H04W 68/00' },
 { t: '위성 beam 하나가 여러 지역을 덮을 때의 경보 구역', s: ['s10-3', '10.3절'],
   five: '경보 구역을 cell, TAI, Emergency Area의 목록으로 적고, 그 cell이 방송합니다', stuck: '위성의 cell은 지상 cell보다 훨씬 넓어 경보가 관계없는 곳까지 갑니다', q: '방송 범위보다 좁은 구역에만 경보를 보이려면 누가 무엇을 알아야 할까?',
   now: 'TS 23.041 v19는 CBC가 <b>Warning Area Coordinates</b>(좌표로 그린 구역)를 실어 보내고, 단말이 자기 위치와 견줘 보일지 정하는 길을 두었습니다. TS 36.300 v19는 NTN에서 일부 단말 종류에 <b>ETWS geofencing</b>을 받친다고 적습니다. RAN2의 6G 위성 논의는 RAN2#136에서 <b>beam마다 다른 SI</b>를 연구하기로 했고, 같은 합의문에 <b>beam 선택의 신뢰도(예: PWS)</b>가 들어 있습니다. 보고서 초안은 PWS SIB를 <b>관계있는 beam에서만</b> 방송하는 것을 후보로 들며, 위치 측정에 기대지 않는 단말에도 도움이 된다고 적었습니다. 지금은 의견을 모으는 단계입니다.',
   ask: ['단말이 경보 구역 경계의 beam 둘 사이에 있으면 어느 쪽 방송을 따라야 할까?', '단말이 자기 위치를 모르거나 틀리게 알면 좌표로 거르는 방식은 어떻게 될까?', 'Beam이 땅 위를 움직이는 위성에서는 "이 구역의 beam"이 몇 초마다 바뀔까?'],
   read: [T41('§9.1.3.4.2 Warning Area Coordinates를 쓰는 절차', 30), T41('§9.3.63 Warning Area Coordinates', 73), L('4G/ts_136300v190200p', 'TS 36.300 v19 §23.3.1 NTN의 ETWS geofencing', 354), S('st2', '§16.14.1 NTN 개요', 234)],
   lab: '10.3절의 Warning Area 그림 위에 지름이 훨씬 큰 원(위성 cell, 크기는 예시)을 겹쳐 그리고, 경보가 넘치는 곳을 색칠합니다. 그 안에 beam 셋을 그려 다시 색칠해 봅니다.',
   src: ['c10_beam', 'c10_23041'], seen: '보통', sw: '어느 beam에 어떤 SIB가 실리는지는 받아 보면 알지만, 단말이 안에서 거르는 일은 겉에서 보이지 않습니다', kw: 'non-terrestrial network, beam specific system information, public warning, geofencing, warning area coordinates', cpc: 'H04W 4/90, H04W 4/021, H04B 7/185, H04W 84/06' },
 { t: '가짜 기지국이 보내는 거짓 경보', s: ['s10-2-b', '10.2절 ②'],
   five: 'Rel-8은 ETWS primary에 서명 칸을 두었으나 뒤에 쓰지 않게 되었고, 경보 SIB는 보호 없이 방송됩니다', stuck: '서명을 요구하면 key를 못 받은 roaming 단말이 진짜 경보를 버릴 수 있습니다', q: '경보를 놓치지 않으면서 거짓 경보를 가려낼 길이 있을까?',
   now: 'TR 33.969는 후보 일곱을 만들어 일부만 평가했고, 규제 기관의 의견이 없어 <b>규범으로 권고하는 것은 없다</b>고 끝맺습니다. 모든 후보가 다른 나라에서 roaming 중인 가입자가 경보를 <b>못 받을 수 있음</b>을 뜻한다고도 적습니다. 가짜 기지국이 PWS 보안을 쓰지 않는 다른 망인 척하는 <b>우회 공격</b>도 따로 다룹니다. SA3의 6G 보안 연구(TR 33.801-01) 초안은 부록에 <b>방송 system information의 위험 평가</b>를 두고 NR의 SIB6, 7, 8을 보호되지 않는 것으로 목록에 올렸지만, 공격 표면은 TBD, 평가는 FFS입니다. 같은 초안의 한 key issue는 <b>SIB와 MIB의 보호는 범위 밖</b>이라고 적습니다.',
   ask: ['서명이 맞지 않는 경보를 버리는 것과 보여 주는 것 가운데 어느 쪽의 해가 더 클까?', '망에 붙지 못한 단말(limited service)은 무엇을 근거로 방송을 믿을 수 있을까?', '거짓 경보가 한 번 나간 뒤 그것을 거두는 방송은 누가, 어떻게 믿게 할까?'],
   read: [T69('§6.1.2 우회 공격', 15), T69('§10 결론', 102), S('lrrc', '§6.3.1 SIB10의 dummy field', 164), T68('§4.8 Security', 11)],
   lab: '10.2절 ②의 그림에 가짜 기지국을 하나 더 그리고, 단말이 가진 정보만으로 둘을 가를 수 있는 칸이 있는지 표로 적습니다.',
   src: ['c10_t33969', 'sa3'], seen: '보통', sw: '서명이나 검증용 field가 방송에 실리면 보이지만, 단말이 검증에 실패했을 때의 동작은 시험해야 드러납니다', kw: 'public warning system security, false base station, false warning message, broadcast signature, system information protection', cpc: 'H04W 12/122, H04W 12/106, H04W 4/90' },
 { t: '화면이 없는 단말과 relay 뒤의 단말에 경보 전하기', s: ['s10-2', '10.2절'],
   five: '경보는 글자로 된 원고이고, 단말은 Message Identifier와 Serial Number로 중복을 거릅니다', stuck: '글을 보일 수 없는 IoT 단말, 그 나라 말을 모르는 사람, 기지국이 닿지 않는 단말이 있습니다', q: '글자 원고 하나를 서로 다른 단말이 각자 쓸모 있게 받으려면 무엇이 더 정해져야 할까?',
   now: 'TS 22.268 v19의 ePWS는 화면이 없는 단말이 경보를 <b>무시하거나, 기계를 멈추는 것 같은 제 기능에 맞는 동작</b>을 할 수 있다고 요구합니다. TS 23.041 v19는 재난에 대응하는 <b>언어와 무관한 내용</b>(예: 그림 문자)을 두었는데, <b>어떤 글자를 쓸지는 editor\'s note로 FFS</b>입니다. 글을 못 보이는 단말은 Message Identifier를 단말에 저장된 내용에 대응시킵니다. Relay에 관해서는 relay 단말이 받은 경보를 <b>조건 없이 전달</b>하고, remote 단말은 <b>중복을 스스로 걸러야</b> 한다고 요구합니다. 두 절 모두 미국 WEA와 일본 ETWS에는 적용하지 않는다고 적혀 있습니다.',
   ask: ['같은 경보를 기지국에서 직접, 그리고 relay 둘을 거쳐 받은 단말은 무엇으로 같은 것임을 알까?', '기계를 멈추는 단말에 시험용 경보나 거짓 경보가 오면 어떤 일이 생길까?', 'Message Identifier만 보고 동작하는 단말은 새로 생긴 재난 종류를 어떻게 다뤄야 할까?'],
   read: [T68('§9 ePWS', 18), T68('§10 Relay of Warning Notification', 20), T41('§8.3 ePWS functionality', 20), T41('§8.2 중복 검출', 20)],
   lab: '10.2절의 번호 두 개 그림에 받는 길을 셋(직접, relay 하나, relay 둘)으로 그리고, 각 길로 온 같은 원고가 중복 검사에서 어떻게 되는지 따라가 봅니다.',
   src: ['c10_22268', 'c10_23041'], seen: '낮음', sw: '경보를 받은 뒤 단말 안에서 하는 동작이라 겉에서 보기 어렵습니다. Relay가 다시 내보내는 신호는 보입니다', kw: 'ePWS, language-independent content, warning notification relay, UE-to-network relay, duplicate detection, IoT device', cpc: 'H04W 4/90, H04W 88/04, H04W 4/70' },
] } };
