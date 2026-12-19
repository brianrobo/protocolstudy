// 무선 14장(MDT)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
export const SRC = {
  c14_aiphy:  ['RAN2 136 뒤 email 토의 209: AI PHY용 TS 37.320 running CR과 open issue', R('136', '[POST136][209][AI PHY] Running CR for 37.320 and open issue list (Huawei)')],
  c14_aimob:  ['RAN2 136 뒤 email 토의 117: AI mobility용 TS 37.320 CR', R('136', '[POST136][117][AI-MOB] 37.320 CR (Samsung)')],
  c14_ailog:  ['RAN2 136 뒤 email 토의 222: use case별 기록 관리 draft CR', R('136', '[Post136][222][AI PHY-MOB] draft CR for supporting per-use case logged data handling (Huawei, Nokia)')],
  c14_sonmdt: ['RAN2 136 뒤 email 토의 601: Rel-20 SON/MDT RRC running CR과 open issue', R('136', '[Post136][601][SONMDT] Running RRC CR for SONMDT (Ericsson)')],
  c14_tr:     ['RAN2 135bis 뒤 email 토의 029: TR 38.760-2 초안', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
};
