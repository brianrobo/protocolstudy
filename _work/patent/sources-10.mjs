// 무선 10장(PWS)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
export const SRC = {
  c10_si:     ['RAN2 135bis 뒤 email 토의 025: 6G System Information TP 초안', R('135bis', '[POST135bis][025][6G CP] TP on SI (Apple)')],
  c10_tr:     ['RAN2 135bis 뒤 email 토의 029: TR 38.760-2 초안', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
  c10_beam:   ['RAN2 136 뒤 email 토의 016: 6G NTN beam별 SI 보고서 초안', R('136', '[POST136][016][6G NTN] Beam specific SI (CATT)')],
  c10_t33969: ['TR 33.969 v19.0.0 (PWS 보안 연구)', 'https://www.etsi.org/deliver/etsi_tr/133900_133999/133969/19.00.00_60/tr_133969v190000p.pdf'],
  c10_23041:  ['TS 23.041 v19.4.0', 'https://www.etsi.org/deliver/etsi_ts/123000_123099/123041/19.04.00_60/ts_123041v190400p.pdf'],
  c10_22268:  ['TS 22.268 v19.3.0', 'https://www.etsi.org/deliver/etsi_ts/122200_122299/122268/19.03.00_60/ts_122268v190300p.pdf'],
};
