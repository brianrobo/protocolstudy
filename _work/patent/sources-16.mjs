// 무선 16장(MTC)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
export const SRC = {
  c16_tr:      ['RAN2 135bis 뒤 email 토의 029: TR 38.760-2 초안', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
  c16_sdt:     ['RAN2 135bis 뒤 email 토의 016: 6G SDT의 관찰을 담는 TP', R('135bis', '[POST135bis][016][6G CP] TP for SDT (ZTE)')],
  c16_aiot300: ['RAN2 136 뒤 email 토의 410: Ambient IoT의 TS 38.300 running CR', R('136', '[Post136][410][AIoT] Running CR to 38.300 (CMCC)')],
  c16_aols:    ['RAN2 135 뒤 email 토의 406: access occasion 고르기에 관한 RAN1행 LS', R('135', '[Post135][406][AIoT] LS to RAN1 on access occasion selection for DT DO-DTT for active devices (Apple)')],
  c16_aiotps:  ['RAN2 136 뒤 email 토의 412: access occasion 전의 절전', R('136', '[Post136][412][AIoT] Power saving before access occasion (LG)')],
};
