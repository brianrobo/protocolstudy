// 무선 11장(MBMS)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
const A = id => 'https://arxiv.org/abs/' + id;
export const SRC = {
  c11_tr:    ['RAN2 135bis 뒤 email 토의 029: TR 38.760-2 초안', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
  c11_ntn:   ['RAN2 136 뒤 email 토의 026: 6G NTN TP 초안', R('136', '[POST136][026][6G NTN] TP on NTN  (CATT VC)')],
  c11_sa2:   ['SA2 TR 23.801-01 v0.b.0 (zip)', 'https://www.3gpp.org/ftp/Specs/archive/23_series/23.801-01/23801-01-0b0.zip'],
  c11_aConv: ['논문: 방송과 broadband의 수렴 구조 (2023)', A('2309.05242')],
  c11_aTesla: ['논문: TESLA-for-5G, SIB1 방송 인증 (2026)', A('2606.26528')],
  c11_aLocal: ['논문: local·hyper-local multicast 전송 (2024)', A('2402.03963')],
  c11_aDymo: ['논문: DyMo, eMBMS의 feedback 수집 (2017)', A('1701.02809')],
};
