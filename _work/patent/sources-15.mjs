// 무선 15장(eICIC)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
export const SRC = {
  c15_tr:    ['RAN2 135bis 뒤 email 토의 029: TR 38.760-2 초안', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
  c15_meas:  ['RAN2 136 뒤 email 토의 013: 6G 측정 설정에 관한 RAN1행 LS 초안', R('136', '[POST136][013][6G Measurement] LS to RAN1 (Ericsson, Xiaomi)')],
  c15_mob:   ['RAN2 136 뒤 email 토의 020: 6G 이동성의 자원 조율에 관한 RAN3행 LS 초안', R('136', '[POST136][020][6G Mob] LS to RAN3 (Nokia)')],
  c15_aimob: ['RAN2 136 뒤 email 토의 114: AI/ML 이동성 Stage 2 CR 초안', R('136', '[POST136][114][AI-MOB] Stage 2 CR (Interdigital)')],
  c15_x2:    ['TS 36.423 v10.7.0 (X2AP)', 'https://www.etsi.org/deliver/etsi_ts/136400_136499/136423/10.07.00_60/ts_136423v100700p.pdf'],
};
