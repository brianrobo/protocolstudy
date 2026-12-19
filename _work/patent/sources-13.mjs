// 무선 13장(Relay)의 특허 도메인 블록이 인용하는 공개 자료. 모두 2026-12-19에 열어서 확인. 회사 이름은 3GPP 폴더 제목의 일부.
const enc = s => encodeURIComponent(s).replace(/\(/g, '%28').replace(/\)/g, '%29');
const R = (m, d) => 'https://www.3gpp.org/ftp/Email_Discussions/RAN2/' + enc(`[RAN2#${m}]`) + '/' + enc(d);
const AX = id => 'https://arxiv.org/abs/' + id;
export const SRC = {
  c13_tr6g:   ['RAN2 135bis 뒤 email 토의 029: 6G 연구 TR 38.760-2 draft 갱신', R('135bis', '[POST135bis][029][6G] TR update (CMCC)')],
  c13_manet:  ['RAN2 135bis 뒤 email 토의 408: MANET multicast 합의에 대한 reply LS draft', R('135bis', '[Post135bis][408][Relay] Reply LS to CT1 SA2 SA3 on MANET multicast agreements (ZTE)')],
  c13_ax_pd:  ['arXiv 2602.13311: multi-hop IAB에서 packet duplication과 scheduling (초록)', AX('2602.13311')],
  c13_ax_wab: ['arXiv 2511.16259: WAB로 움직이는 기지국을 만든 multi-band 실험 (초록)', AX('2511.16259')],
  c13_ax_miab:['arXiv 2206.14946: mobile IAB의 문제와 과제 (초록)', AX('2206.14946')],
  c13_ax_fd:  ['arXiv 2611.29708: mmWave full-duplex IAB의 scheduling (초록)', AX('2611.29708')],
  c13_ax_ris: ['arXiv 2603.19999: NCR과 RIS의 SNR 비교 (초록)', AX('2603.19999')],
  c13_ax_pa:  ['arXiv 2604.13745: power amplifier 비선형 아래의 NCR (초록)', AX('2604.13745')],
};
