// 무선 12장(CA)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
export const SRC = {
  c12_pcell: ['RAN2 136 뒤 email 토의 024: 6G CA의 PCell failure 처리 보고서 초안', R('136', '[Post136][024][CA] Pcell failure handling (MediaTek)')],
  c12_ca:    ['RAN2 135bis 뒤 email 토의 027: 6G CA의 serving cell 기능과 role change 보고서 초안', R('135bis', '[POST135bis][027][6G CP] CA (Mediatek)')],
  c12_fb:    ['RAN2 136 뒤 email 토의 005: 6G UE capability의 fallback band combination 보고서 초안', R('136', '[POST136][005][6G UE capability] Fallback (MediaTek, Samsung)')],
};
