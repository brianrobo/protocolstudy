# LTE 학습 노트 — 진행 상태와 작성 가이드

다음 세션에서 이 파일부터 읽고 이어서 작업합니다. "N장 진행하자"라고 하면 아래 **5. 새 장 만들기 절차**를 그대로 따릅니다.

---

## 1. 목표와 사용자 선호

- 책 **Radio Protocols for LTE and LTE-Advanced**(Yi 외, 2012)를 **목차 순서대로** 공부합니다. 목적은 **개념 이해**입니다.
- 각 절은 네 단계로 씁니다: **① 책 내용 설명 → ② 일상 비유 + 삽화 → ③ 다른 책의 연관 내용 → ④ 3GPP spec 원문 확인**.
- 결과물은 로컬 HTML 폴더 `study/`이고, **장(Chapter) 하나 = 페이지 하나**입니다.
- 언어는 **한국어**입니다. 용어(RRC_IDLE, PLMN, TAU 등)는 영어 그대로 쓰고, 처음 나올 때 뜻을 풀어 줍니다.
- spec은 **ETSI의 PDF**를 받아 둡니다(Word 아님). 4G는 책과 맞는 **Rel-10**과 **최신(v19)**을 같이 둡니다.
- 화면은 **라이트/다크 모드** 둘 다 지원해야 합니다(2026-12-15 요청).
- 사용자가 브라우저로 여는 주소: `file:///D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer/study/index.html`

## 2. 진행 상태 (2026-12-16 기준)

| 장 | 파일 | 상태 | 비유 테마 | 메모 |
|---|---|---|---|---|
| 1 Introduction | `study/radio/ch01-introduction.html` | ✅ 완료 | 택배 회사(EPS), 표준 협회, 옷 사이즈 등 절마다 | SVG 7개, 세대별 RRC 상태/NAS 비교 |
| 2 Idle Mode Procedure | `study/radio/ch02-idle-mode.html` | ✅ 완료 | **캠핑**(셀=캠핑장, DRX=텐트에서 잠, Paging=안내방송, TAU=본사에 위치 신고) | SVG 9개, 퀴즈 7문항, Paging PF/PO 계산 예 |
| 3 RRC | `study/radio/ch03-rrc.html` | ✅ 완료 | **호텔 체인**(RRC=프런트 데스크, SRB=창구, SI=로비 안내판, Handover=다른 지점 이동, 보안 키=마스터키→객실 열쇠) | SVG 9개, 퀴즈 7문항, Tbarring·SI-window·A3 계산 예. DRB 수: ASN.1 한도 maxDRB=11, 단말이 지원해야 하는 수는 8(36.331 §11.1, 책의 "8개") |
| 4 PDCP | `study/radio/ch04-pdcp.html` | ✅ 완료 | **우체국 등기 창구**(헤더 압축=주소 줄여 쓰기, 무결성=봉인 도장, 암호화=자물쇠, SN=일련번호, status report=수령표) | SVG 9개, 퀴즈 7문항. discardTimer는 DRB 전용, Fig 4.7의 "ACK 11"은 FMS로 암시될 뿐 |
| 5 RLC | `study/radio/ch05-rlc.html` | ✅ 완료 | **이삿짐 센터**(분할=짐칸에 맞춰 자르기, LI=송장 길이, reordering=트럭 도착 순서 정리, ARQ=분실 짐 재발송, window=번호표 범위) | SVG 10개, 퀴즈 7문항. LI 최대 2047(0 예약), window 크기는 상수(§7.2), poll 조건 5번째(window stall) |
| 6 MAC | `study/radio/ch06-mac.html` | ✅ 완료 | **공항 관제탑**(eNB=관제탑, UE=항공기, subframe=활주로 슬롯, SPS=정기편, HARQ=복행, RACH=공용 주파수 호출, TA=멀수록 일찍 출발, MAC 헤더=화물 태그 묶음) | SVG 12개, 퀴즈 7문항. DRX Active Time 조건 4개 추가, inactivity timer는 새 전송에만 재시작, PHR은 pathloss "변화" 기준 |
| 7 신기능 개요 | `study/radio/ch07-overview.html` | ✅ 완료 (2026-12-17) | **지하철 회사**(LTE=새 급행, 신기능=열차를 세우지 않는 개량 공사, CSFB=완행의 전화 부스, RN=셔틀로 잇는 임시 역, ABS=큰 역이 방송을 쉬는 1분) | SVG 절마다 2개, 퀴즈 7문항, 💡 4개. 책 쪽 p.151~158(PDF +12). 책과 다른 점: Rel-10 완료일(책 2010 → 포털 2011-06), 4초는 primary만, counting은 connected만, LTE relay 제한은 Rel-19에도 그대로 |
| 8 VoLTE | `study/radio/ch08-volte.html` | ✅ 완료 (2026-12-17) | **새 캠퍼스와 옛 캠퍼스**(LTE=강의실 없는 새 캠퍼스, 전화=수업, CSFB=셔틀, IMS=온라인 강의 시스템, SGs=두 교무실의 내선, SPS=시간표, TTI bundling=네 번 말하기) | SVG 절마다 2개 이상, 퀴즈 7문항, 💡 4개. 신호 순서 그림 3개(SRVCC, CSFB 발신, e1xCSFB). 책과 다른 점: redirection의 SI는 "최대 6개"가 아니라 UTRAN 16 / GERAN 32, combined "LAU"는 TA/LA Update, TDD에서 TTI bundling은 설정 0·1·6만이고 SPS와 동시 불가. GSMA IR.92와 One Voice 원문은 보지 않음 |
| 9 HeNB | `study/radio/ch09-henb.html` | ✅ 완료 (2026-12-18) | **시립 체육관과 단지 안 회원제 헬스장**(macro=시립 체육관, HeNB=헬스장, CSG ID=회원권 번호, Indication=회원 전용 팻말, HNB name=간판, whitelist=지갑 속 회원권, PCI split=파란 문, HeNB GW=협회, MME=시청, LIPA=정수기) | SVG 27개, 퀴즈 7문항, 💡 4개. 신호 순서 그림 2개(CSG handover, 거짓 번호). 책과 다른 점: HNB name은 ASN.1에서 OPTIONAL, SIPTO는 HeNB 전용이 아님, proximity의 5초는 RAT·주파수마다, X2 handover는 목적지가 open HeNB일 때도 됨, 긴급 전화는 access control에 실패해도 들여보냄, CSG cell에 머무는 동안 지금 주파수가 최고 순위, hybrid는 손으로 골라도 Allowed 목록에 안 넣음. 21.905와 23.830은 보지 않음 |
| 10 PWS | `study/radio/ch10-pws.html` | ✅ 완료 (2026-12-19) | **마을 재난 방송** | 10단원, SVG 22개, 퀴즈 7, 💡 4개. 10장부터는 `_work/AGENT_BRIEF_radio.md` 지침으로 장마다 따로 쓰고, 본 세션이 검토한 뒤 `node _work/radio-done.mjs`(DONE 목록)로 목차·pager·홈 막대를 맞춤. 특허 자료는 `_work/patent/ideas-NN.mjs`, `sources-NN.mjs`. 책과 다른 점: Fig 10.5에 SIB1 재획득 단계가 없음(36.331 §5.3.2.3), SIB10의 보안 field는 dummy가 됨, ETWS는 Kill 절차를 쓰지 않음(36.300 §19.2.2.17), concurrent broadcast는 PWS 공통 요구(22.268 §4.2). 44.018·25.331은 열지 않음 |
| 11 MBMS | `study/radio/ch11-mbms.html` | ✅ 완료 (2026-12-19) | **라디오 방송국과 편성표** | 15단원, SVG 32개, 퀴즈 7, 💡 4개. 책 p.217–235, PDF = 책 + 9. 책과 다른 점: IP multicast 주소는 eNB마다가 아니라 session마다 정하고 eNB가 join(23.246 §5.9.1), SIB15는 SAI–주파수 대응만 주고 시각은 USD가 줌, service continuity에서 eNB는 "does its best". v19에는 MBMS-dedicated cell·FeMBMS·SC-PTM이 생김. 48.018, 33.246, Rel-9 spec은 열지 않음 |
| 12 CA | `study/radio/ch12-ca.html` | ✅ 완료 (2026-12-19) | **가변차로가 있는 고속도로** | 13단원, SVG 30개, 퀴즈 7, 💡 4개. 책 쪽은 머리글 기준 p.237–259(목차의 241은 틀림), PDF = 책 + 8. 책과 다른 점: activation은 "n+8부터"가 아니라 n+8 이후 36.133 한계(n+24/n+34) 안, A1/A2의 serving은 SCell도 됨, 스스로 지우는 measId는 A1·A2·A6, DRX는 "activated" serving cell, cross-carrier scheduling은 blind decoding을 줄이지 않음. LCID 값과 CrossCarrierSchedulingConfig는 깨진 글자에서 줄 순서로 읽음. 36.212는 열지 않음 |
| 13 Relay | `study/radio/ch13-relay.html` | ✅ 완료 (2026-12-19) | **섬과 연락선** | 10단원, SVG 28개, 퀴즈 7, 💡 5개. 책 쪽 p.261–275(목차의 264는 틀림), PDF = 책 + 7. 책과 다른 점: UE의 RN↔이웃 eNB handover는 지원됨(36.300 §4.7.6.6, 안 되는 것은 RN 자신의 handover), SPS·TTI bundling 제한은 RN subframe 설정과 함께일 때만, DSCP는 IP header, FDD uplink subframe은 n+4로 정해짐. 36.211·36.213·29.281은 열지 않음 |
| 14 MDT | `study/radio/ch14-mdt.html` | ✅ 완료 (2026-12-19) | **시청 조사차와 택시 운행 수첩** | 12단원, SVG 27개, 퀴즈 7, 💡 4개. PDF = 책 + 6. 책과 다른 점: T330은 설정을 받을 때(connected) 시작, "64 kB = 3시간"은 spec에 없음(최대 120분), time stamp는 설정 뒤 지난 시간(0..7200 s), 48시간 뒤에는 "버려도 됨", logMeasAvailable은 handover to E-UTRA에도 실림, Immediate MDT의 M2(PHR)가 책에 없음. TR 36.805는 구하지 못함 |
| 15 eICIC | `study/radio/ch15-eicic.html` | ✅ 완료 (2026-12-19) | **도서관·강연장의 조용한 시간** | 10단원, SVG 26개, 퀴즈 7, 💡 4개. 책 p.293–304, PDF = 책 + 6. 책과 다른 점: "CA-based ICIC"라는 말은 36.300에 없음, pico 출력 24–30 dBm ↔ 36.104 Local Area는 24 dBm 이하, RNTP bit 1은 "no promise", ABS pattern은 TDD에서 20/60/70 bit, SIB1은 20 ms 주기, 8걸음 절차는 책의 예상 동작. 36.211, 38.423, TR 36.814는 열지 않음 |
| 16 MTC | `study/radio/ch16-mtc.html` | ✅ 완료 (2026-12-19) | **구청 민원실** | 6단원, SVG 17개, 퀴즈 7, 💡 4개. 책 p.305–312, PDF = 책 + 6. 책과 다른 점: Rel-8 OverloadAction은 넷이 아니라 셋(36.413 v8.10.0 §8.7.6.2), extendedWaitTime은 low priority indicator를 실은 요청에만 T3346을 시작(24.301 §5.5.1.2.6), 책의 MTC Feature 13개 목록은 발행된 22.368 어느 판과도 맞지 않음, EAB는 RAN뿐 아니라 core 과부하에도 씀(22.011 §4.3.4). TR 37.868은 구하지 못함. **이로써 무선 트랙 16장 모두 완료** |

공통 기능 완료: `index.html`(장 카드 + 참고 자료 표), `assets/style.css`, `assets/theme.js`(다크 모드).

### 장별로 필요한 spec (아직 안 받은 것은 ⬇)

- 3장 RRC: 36.331 ✅, 38.331 ✅, 25.331 ✅, 44.018 ✅, 36.300 ⬇(전체 구조), 33.401 ✅ (v10.7.0, 4장에서 받음)
- 4장 PDCP: 36.323 ✅ (v10.3.0 + v19.0.0), 38.323 ✅, 37.324 ✅(SDAP), 33.401 ✅, 25.323 ✅
- 5장 RLC: 36.322 ✅ (v10.0.0 + v19.0.0), 38.322 ✅, 25.322 ✅
- 6장 MAC: 36.321 ✅ (v10.10.0 + v19.3.0), 38.321 ✅, 25.321 ✅, 36.213 ✅ (v10.13.0)
- 1장에서 쓴 UE Category: 36.306 ✅ (v10.15.0, 3장 DRB 개수 확인에도 씀)
- 7장: 36.300 ✅ (v10.12.0 + v19.2.0), 37.320 ✅, 22.168·22.268·22.368 ✅, 22.011 ✅, 23.272·23.216 ✅, TR 36.913 ✅ (`tr_` 파일도 theme.js가 ETSI 링크로 바꿈)
- 8장: 23.272·23.216 ✅, 23.221·23.203·26.114 ✅ (Rel-10), 24.301·36.331·36.321·36.300 ✅ (Rel-10), 5G 쪽 23.501·23.502 ✅ (v19.9.0)
- 9장: 22.220·24.285 ✅ (Rel-10), 36.300·36.304·36.331·36.133·24.301 ✅ (Rel-10), 23.401 ✅ (v11.11.0), 5G 쪽 38.300·38.304·38.331·23.501 ✅ (v19)
- 10장 이후: 그 장의 Reference 목록을 보고 결정

## 3. 폴더 구조

```
2023_PDCP_but_very_good_each_layer/
├─ Radio Protocols for LTE and LTE-Advanced ( PDFDrive ).pdf    ← 메인 책
├─ LTE signaling, troubleshooting ... ( PDFDrive ).pdf          ← 참고 A
├─ Design, Deployment and Performance of 4G-LTE Networks ...pdf ← 참고 B
├─ Introduction to mobile network engineering ... .pdf          ← 참고 C
├─ LTE Security, Second Edition ... (z-lib.org).pdf             ← 참고 D (보안 전문서, 2026-12-16 추가)
├─ specs/
│  ├─ 4G/  5G/  3G/  2G/  2G_3G_common/  all_generations/        ← ETSI PDF
│  ├─ _text/        ← spec PDF를 pdftotext로 바꾼 검색용 txt (파일명 같음)
│  └─ _download/    ← 3GPP zip, Word 원본(word/)
├─ study/                ← 사용자가 보는 웹페이지 (Cloudflare가 이 폴더를 배포)
│  ├─ index.html         ← 홈: 두 트랙 카드 + 두 노트가 만나는 곳 표
│  ├─ radio/             ← 📡 무선 프로토콜 노트: index.html, ch01-introduction.html … ch06-mac.html
│  ├─ security/          ← 🔐 LTE Security 노트: index.html, chNN-….html
│  ├─ idle/              ← 🌙 Idle Mode 노트: index.html, uNN-….html
│  ├─ ntn/               ← 🛰️ NTN 노트: index.html, uNN-….html
│  ├─ neteng/            ← 🧭 네트워크 공학(Keshav) 노트: index.html, chNN-….html
│  ├─ thinking/          ← 🔍 Critical Thinking 노트: index.html, chNN-….html
│  ├─ _redirects         ← 옛 주소(/ch03-rrc) → /radio/ch03-rrc
│  └─ assets/ style.css, theme.js   (두 트랙 공통)
└─ _work/                ← 작업용 (이 가이드, 도구, 추출 텍스트)
   ├─ STUDY_GUIDE.md     ← 이 파일
   ├─ spec.sh            ← pg / hd / show 검색 함수
   ├─ render.sh, split.ps1 ← 렌더링 확인
   ├─ mobile.sh, mobile.html, mobile-check.mjs ← 스마트폰 폭 확인
   ├─ book_text/         ← 책 텍스트 (main_FULL.txt, main_chNN.txt, refA/B/C/D_*.txt)
   └─ render/            ← 스크린샷 출력
```

## 4. 페이지 번호와 링크 규칙

| 대상 | PDF 페이지 = | 링크 형식 (study/radio/, study/security/ 기준 상대경로 = `../../`) |
|---|---|---|
| 메인 책 | **장마다 다름** (아래 표) | `../../Radio%20Protocols%20for%20LTE%20and%20LTE-Advanced%20(%20PDFDrive%20).pdf#page=N` |
| 참고 A LTE Signaling | **+ 18** | `../../LTE%20signaling,%20troubleshooting%20and%20performance%20measurement%20(%20PDFDrive%20).pdf#page=N` |
| 참고 B 4G-LTE Design | **+ 30** | `../../Design,%20Deployment%20and%20Performance%20of%204G-LTE%20Networks_%20A%20Practical%20Approach%20(%20PDFDrive%20).pdf#page=N` |
| 참고 C Mobile Network Eng. | **+ 21** (p.66–87는 +22, 인용 전 확인) | `../../Introduction%20to%20mobile%20network%20engineering%20_%20GSM,%203G-WCDMA,%20LTE%20and%20teh%20road%20to%205G%20(%20PDFDrive%20).pdf#page=N` |
| 참고 D LTE Security (Forsberg 외, 2판 2012) | **장마다 다름** (아래) | `../../LTE%20Security,%20Second%20Edition%20by%20Dan%20Forsberg,%20Gunther%20Horn,%20WolfDietrich%20Moeller,%20Valtteri%20Niemi(auth.)%20(z-lib.org).pdf#page=N` |
| ETSI spec | 인쇄 페이지 **+ 1** = `pg` 함수 결과 그대로 | `../../specs/4G/ts_136304v100900p.pdf#page=N` |

- **가장 확실한 방법**: 책 전체 텍스트(`main_FULL.txt`, `refA_*.txt`, `refB_*.txt`, `refC_*.txt`, `refD_LTE_Security.txt`)에 `source _work/spec.sh; hd <파일> "제목 정규식"`을 쓰면 나오는 `p숫자`가 **그대로 PDF 쪽**입니다(오프셋 계산 불필요, 다른 책도 오프셋이 일정하지 않을 수 있음).
- **메인 책 오프셋 표** (PDF에서 장 시작 앞 빈 쪽이 빠져 장마다 1씩 줄어듦; `_work/book_text/main_pagemap_raw.txt`에 쪽별 대응):
  1–2장 **+16** (p.1–45) · 3장 **+15** (p.47–85, PDF 62–100) · 4–5장 **+14** (p.87–117, PDF 101–131) · 6장 **+13** (p.119–149, PDF 132–162) · 7–8장 **+12** (p.152–183) · 9장 **+11** (p.186–203) · 10장 **+10** (p.206–215). 그 뒤는 `main_pagemap_raw.txt`로 확인(PDF쪽 책쪽 오프셋).
- **참고 D 오프셋** (빈 쪽이 빠져 장이 바뀔 때마다 줄어듦, 2026-12-17 책 머리글로 다시 확인): p.1–27 **+17** · 3–4장 p.29–66 **+16** · 5–6장 p.67–108 **+15** · 7–9장 p.109–173 **+14** · 10장 p.175–181 **+13** · 11–16장 p.183–317 **+12** · 그 뒤(약어, 참고문헌) **+11**.
- 화면에 보이는 글자는 **책 페이지**(p.27)로, 링크의 `#page=`는 **PDF 페이지**(43)로 씁니다.
- spec 인용 출처 표기: `— TS 36.304 v10.9.0 §7.1 Discontinuous Reception for paging · PDF p.30`
- 링크 페이지는 실제로 열어 본 것처럼 확인합니다(오프셋이 1~2쪽 어긋나는 경우가 있었음: 참고 B 2.11.8.4는 129가 아니라 130).

## 5. 새 장 만들기 절차

1. **책 본문 추출**: `_work/book_text/main_FULL.txt`에서 장 범위를 찾거나, 새로 뽑기
   `pdftotext -layout -f <시작PDF쪽> -l <끝PDF쪽> "Radio Protocols ... .pdf" _work/book_text/main_chNN.txt`
   - 절 구조(N.1, N.2.1 …), 그림/표 번호, 장 끝 Reference 목록을 먼저 정리합니다.
2. **다른 책 찾기**: `grep -n -i "키워드" _work/book_text/ref*.txt`로 관련 절을 찾고, 절 번호·제목·PDF 쪽을 적습니다. 책마다 관점이 다릅니다(A=실제 시그널링/로그, B=망 설계·파라미터 실무, C=GSM→5G 역사).
3. **spec 준비**: 필요한 spec이 없으면 ETSI에서 받습니다.
   - URL 형식: `https://www.etsi.org/deliver/etsi_ts/136300_136399/136323/10.07.00_60/ts_136323v100700p.pdf`
     (폴더 `136300_136399` = 번호 범위, `10.07.00_60` = 버전. 디렉터리 페이지에서 있는 버전 목록을 먼저 확인)
   - Rel-10 마지막 버전 + 최신 v19를 받아 `specs/4G/`(5G는 `specs/5G/`)에 둡니다.
   - `pdftotext -layout file.pdf specs/_text/file.txt`
   - `source _work/spec.sh` 후 `hd specs/_text/X.txt "^5\.2\.4\s"`로 절과 PDF 쪽 찾기, `show ... 30`으로 원문 읽기.
4. **HTML 작성**: 아래 6, 7절 형식으로 `study/chNN-<slug>.html` 작성.
5. **연결**:
   - `index.html`: 해당 장 카드를 `<div class="ch">…<span class="badge">예정</span>`에서 `<a class="ch ready" href="chNN-….html"><span class="badge">작성됨</span>…</a>`로 바꿈. 새 spec을 받았으면 참고 자료 표에도 추가.
   - 이전 장의 `.pager` 오른쪽을 `<a href="chNN-….html">Chapter N … →</a>`로 바꿈.
6. **렌더링 확인** (8절).
7. **이 가이드의 2절 진행 상태 표 갱신**.
8. 사용자에게 한국어로 보고: 페이지 경로, 추가한 spec, **책과 spec이 다른 점/책에 없는 점** 목록.

## 6. 페이지 골격 (HTML)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ch.N 제목 — LTE 학습 노트</title>
<link rel="stylesheet" href="../assets/style.css">
<script src="../assets/theme.js"></script>        <!-- 다크 모드: 반드시 head 안, style.css 다음 -->
</head>
<body>
<div class="layout">
<nav class="toc">
  <a class="home" href="index.html">← 무선 프로토콜 목차</a>   <!-- 보안 노트는 "← LTE Security 목차" -->
  <ol>
    <li><a href="#intro">N.0 …</a></li>
    <li><a href="#sN-1">N.1 …</a></li>
    <li class="sub"><a href="#sN-1-1">N.1.1 …</a></li>   <!-- 하위 절 -->
    <li><a href="#gen">＋ 세대별 spec 비교</a></li>
    <li><a href="#summary">핵심 정리 · 셀프 퀴즈</a></li>
  </ol>
</nav>
<main>
<header class="chapter-head">
  <div class="kicker">CHAPTER N · 책 p.시작–끝</div>
  <h1>영문 장 제목 — 한 줄 한국어 부제</h1>
  <p>이 장이 무엇을 다루는지 2~3문장. 비유 테마가 하나면 여기서 밝힘.</p>
  <div class="legend">
    <span class="l-book">📖 책 내용</span><span class="l-analogy">🏠 일상 비유</span>
    <span class="l-ref">📚 다른 책</span><span class="l-spec">📜 3GPP spec 확인</span>
  </div>
</header>

<div class="block spec" style="margin-top:0"><span class="tag">📜 이 장에서 쓰는 spec</span>
<table><tr><th>Spec</th><th>내용</th><th>역할</th></tr> … </table></div>

<h2 id="sN-1"><span class="num">N.1</span>절 제목</h2>
  … 네 블록 …

<h2 id="gen"><span class="num">＋</span>세대별 spec 비교 — …</h2>
<h2 id="summary"><span class="num">✔</span>핵심 정리 · 셀프 퀴즈</h2>
<div class="key"><b class="t">N장을 한 문단으로</b> … </div>
<details class="quiz"><summary>Q1. …?</summary>답 …</details>
<div class="pager"><a href="이전.html">← Chapter N-1 …</a><span class="src">다음: Chapter N+1 … (예정)</span></div>
</main></div></body></html>
```

## 7. 네 가지 블록 쓰는 법

```html
<div class="block book"><span class="tag">📖 책 내용 · <a href="…#page=PDF쪽">p.책쪽</a> (Fig N.1, Table N.2)</span> … </div>
<div class="block analogy"><span class="tag">🏠 일상 비유 — "한 줄 요약"</span> … <figure class="illu"><svg …></svg><figcaption>…</figcaption></figure></div>
<div class="block ref"><span class="tag">📚 다른 책에서 함께 보기</span><ul><li><b>참고 A</b> <i>LTE Signaling</i>: 절번호 제목(<a href="…">p.NN</a>). 무엇을 더 보여 주는지.</li></ul></div>
<div class="block spec"><span class="tag">📜 Spec 확인 — TS 36.304 §5.2.4</span>
  <blockquote class="spec-quote">영어 원문 그대로 … 생략은 "…"
  <span class="cite">— TS 36.304 v10.9.0 §5.2.4 · <a href="../specs/4G/…pdf#page=N">PDF p.N</a></span></blockquote>
  <p><span class="check ok">일치</span> …</p>
  <p><span class="check diff">책에 빠진 디테일</span> …</p>
  <p><span class="check new">더 알기</span> …</p>
</div>
```

- **📖 책 내용**: 책을 번역하지 말고 **개념을 설명**합니다. 짧은 문장, `~합니다`체, 핵심어는 `<b>`. 표가 더 명확하면 표로.
- **🏠 일상 비유**: 장 전체에 **하나의 테마**를 쓰는 것이 가장 좋습니다(2장=캠핑). 비유와 실제 용어를 괄호로 짝지어 줍니다: "체크인합니다(RRC 연결)". 블록마다 SVG 삽화 1개가 원칙입니다(필요 없으면 생략 가능). 아이콘은 장 테마에 맞춰 🏠/🏕️ 등.
- **📚 다른 책**: 절 번호, 제목, PDF 링크, 그리고 "이 책이 무엇을 더 보여 주는지" 한 문장. 없으면 블록을 빼도 됩니다.
- **📜 Spec 확인**: 원문은 **영어 그대로** 인용하고 출처(버전, 절, PDF 쪽)를 붙입니다. ASN.1은 `<pre class="asn">`에 넣고 `<span class="k">`(키워드), `<span class="c">`(한국어 주석), `<span class="h">`(강조)를 씁니다. 그 뒤 **판정 라벨**을 붙입니다.
  - `check ok` — 일치
  - `check diff` — 책에 빠진 디테일 / 책 그림만 보면 오해하기 쉬운 부분 / 책보다 정확한 설명
  - `check new` — 더 알기 / 책에 없는 내용 / Rel-10 확장 / 파라미터 단위
- 이 판정이 이 사이트의 핵심 가치입니다. **책과 spec이 어긋나는 곳, 책이 생략한 조건, 최신 Rel에서 바뀐 점**을 적극적으로 찾습니다.
- **숫자 예제**를 넣으면 좋습니다(2장: IMSI로 PF/PO 계산, R 기준 비교, q-RxLevMin ×2).
- 장 끝 **세대별 비교**(2G/3G/4G/5G spec 원문으로 같은 개념이 어떻게 바뀌었는지), **핵심 정리 한 문단**, **퀴즈 5~7문항**(답은 `<details>` 안에, 근거 절 번호 포함).

## 8. SVG 삽화 규칙

- `<svg viewBox="0 0 760 H" font-family="Malgun Gothic, sans-serif" font-size="13">`, 폭 760 고정, 높이만 조절.
- 반드시 `<figure class="illu">` 안에 넣습니다. 다크 모드에서도 이 상자는 밝은 "종이"로 남으므로 SVG 안 색은 고정 색을 써도 됩니다.
- **SVG `<text>` 안에 HTML 태그(`<b>`, `<sub>`) 금지** → 그림 전체가 깨짐. 굵게는 `<tspan font-weight="700">`.
- 쓰는 색(블록 색과 맞춤): 파랑 `#2f6fb3`/`#eef4fb`, 주황 `#c27a12`/`#fdf5e7`, 초록 `#2e8b57`/`#edf7f1`, 보라 `#7a4bb5`/`#f4effb`, 빨강 `#c0392b`/`#fde8e4`, 회색 글자 `#5f6670`, 회색 막대 `#9aa3ad`.
- 자주 나온 문제: 긴 라벨이 상자 밖으로 넘침, 라벨이 막대·다른 라벨과 겹침, 축 제목과 눈금 라벨 겹침. 글자는 한 줄 약 **12.5px 글꼴 기준 1글자 ≈ 7~12px**로 어림하고, 라벨 자리를 먼저 비워 두고 막대를 배치합니다.

## 9. 렌더링 확인

```bash
cd D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer
bash _work/render.sh radio/ch03-rrc.html light          # → _work/render/radio-ch03-rrc_light_p0.png …
bash _work/render.sh radio/ch03-rrc.html dark 9000      # 다크 모드 일부 확인
```

- `_p0.png`부터 끝까지 **모든 조각을 눈으로 봅니다**. 특히 SVG 글자 겹침/잘림, 표 열 폭, 코드 블록 넘침.
- 페이지가 24000px보다 길면 세 번째 인자로 높이를 늘립니다.
- `split.ps1`은 **ASCII만** 씁니다(Windows PowerShell 5.1이 BOM 없는 UTF-8 한글 주석을 잘못 읽어 `param`이 무시됨).

### 9.1 스마트폰 확인 (2026-12-16 추가)

```bash
node _work/mobile-check.mjs 390          # 모든 페이지: 화면 폭을 넘치는 요소가 있으면 OVERFLOW + 요소 목록
bash _work/mobile.sh radio/ch03-rrc.html light 7000   # 390px 폭 화면을 2배 해상도로 찍음 → _work/render/radio-ch03-rrc_light_m_p0.png …
```

- 새 장을 만들면 `mobile-check.mjs`가 **모두 ok**여야 합니다. (`render.sh`에 좁은 폭을 주면 headless Chrome 창 최소 폭 때문에 잘못 찍히므로, 폰 화면은 iframe을 쓰는 `mobile.sh`로 봅니다.)
- 모바일 처리는 공통 파일이 다 합니다. 페이지 HTML에 따로 할 일은 없습니다.
  - `style.css`: 900px 이하 한 단 레이아웃(`minmax(0,1fr)`: 긴 코드·표가 화면을 넓히지 않게), 600px 이하 글자·여백 축소, 그림은 최소 600px로 그림 상자 안에서 옆으로 밀기, 다크 모드 버튼은 오른쪽 아래.
  - `theme.js`: 표를 `div.tbl-wrap`으로 감싸 표만 옆으로 밀리게 함, 장 목차를 "☰ 이 장 목차" 버튼으로 접음.
- 그래서 표·코드·SVG는 지금처럼 써도 됩니다. 다만 본문 문장 안에 **띄어쓰기 없는 아주 긴 영어 토큰**은 줄바꿈이 어색하니 피합니다.

## 10. 환경 메모

- Git Bash에서 `pdftotext`(mingw) 사용 가능. **Python은 사용 불가**.
- Chrome: `/c/Program Files/Google/Chrome/Application/chrome.exe` (headless 스크린샷).
- ETSI/3GPP 다운로드가 가끔 `Error code: 522`(16바이트)로 실패 → 다시 받으면 됨. 받은 뒤 파일 크기 확인.
- Word COM 자동화는 쓰지 않습니다(남은 WINWORD.EXE는 `taskkill //PID n //F`).

## 11. GitHub 저장과 웹 호스팅 (2026-12-16 결정)

- **GitHub 비공개 저장소** https://github.com/brianrobo/protocolstudy (브랜치 main, 이 저장소의 커밋 이메일은 ryun2018@gmail.com로 로컬 설정)에 프로젝트 루트를 올립니다. 올리는 것: `study/`, `_work/`(가이드·스크립트), `README.md`, `.gitignore`, `.gitattributes`, `LTE and LTE Adv.mm`.
- **절대 올리지 않는 것**(`.gitignore`): 책 PDF 4권(`*.pdf`), 책 텍스트 `_work/book_text/`(저작권), `specs/`(ETSI 원본, 웹에서는 링크로 대체), `_work/render/`.
- **Cloudflare Workers(정적 자산)**가 저장소를 가져가 무료로 호스팅합니다(새 대시보드에는 Pages 메뉴가 따로 없음). 루트의 `wrangler.jsonc`가 `study/`를 올리도록 지정합니다. 대시보드: Workers & Pages → Create application → From Git repository → protocolstudy, 프로젝트 이름 `protocolstudy`(wrangler.jsonc의 name과 같아야 함), Build command 비움, Deploy command `npx wrangler deploy`. push하면 자동 재배포. **사이트 주소: https://protocolstudy.ryun2018.workers.dev** (`.html` 주소는 확장자 없는 주소로 307 리다이렉트됨, 정상). `study/` 밖의 파일(README, 가이드)은 웹에서 404로 공개되지 않음.
- 웹에서 열면 `assets/theme.js`의 `fixLinksOnline()`이 링크를 바꿉니다: `../../specs/…/ts_NNNNNNvXXYYZZp.pdf#page=N` → ETSI 공식 URL(`…/etsi_ts/<범위>/<번호>/XX.YY.ZZ_60/…pdf#page=N`), 책 PDF 링크는 끄고 "PC에서만 열림" 표시. PC(file://)에서는 그대로 로컬 PDF.
- 새 spec 링크도 `../../specs/<세대>/ts_…p.pdf` 형식을 지키면 웹에서 자동으로 ETSI로 연결됩니다.
- 장을 끝낼 때마다 커밋하고 push합니다. 커밋 메시지는 한국어로 짧게(예: "3장 RRC 추가").

## 12. 두 트랙 구조 (2026-12-16 결정)

사용자가 무선 프로토콜 책과 별도로 **LTE Security 책도 장 단위로 공부**하기로 해서 사이트를 둘로 나눴습니다.

| 트랙 | 폴더 | 메인 책 | 색 | 상태 |
|---|---|---|---|---|
| 📡 무선 프로토콜 | `study/radio/` | Radio Protocols for LTE and LTE-Advanced | 파랑 | 1–16장 완료 (2026-12-19) |
| 🔐 LTE Security | `study/security/` | LTE Security 2nd ed. (참고 D와 같은 책) | 청록 | **16장 모두 완료** (2026-12-17, 20절) |
| 🌙 Idle Mode | `study/idle/` | TS 36.304 원문 (14절) | 보라 | **10단원 완료** |
| 🛰️ NTN | `study/ntn/` | TS 38.300 §16.14 + TR 38.821/38.811 (15절) | 자주 | 10단원 완료 (2026-12-19) |
| 🧭 네트워크 공학 | `study/neteng/` | Keshav, An Engineering Approach to Computer Networking 슬라이드 (16장) | 갈색 | 1장, 2장, 3장, 4장, 5장, 6장, 7장, 8장, 9장, 10장, 11장, 12장, 13장, 14장, 15장, 16장 완료 (16 / 16) |
| 🔍 Critical Thinking | `study/thinking/` | Browne · Keeley, Asking the Right Questions 8판 (22절) | 황록 | 1–2장 완료 (2 / 14) |

트랙 순서(사용자 지정): 무선 프로토콜 → Idle Mode → LTE Security → NTN → 네트워크 공학 → Critical Thinking. 홈 카드와 맨 위 이동 줄 모두 이 순서입니다.

- 트랙 판단, 색, 맨 위 이동 줄(🏠 홈 · 📡 · 🔐)은 `theme.js`가 주소(`/radio/`, `/security/`)를 보고 자동으로 넣습니다. 페이지 HTML에는 넣지 않습니다.
- 장을 끝내면 **세 곳**을 고칩니다: 그 트랙의 `index.html` 카드, `study/index.html`의 진행 막대(`width`, `N / M장`)와 "두 노트가 만나는 곳" 표, 이 가이드의 진행표.
- **보안 노트의 페이지 형식** = 무선 노트의 4블록 + 보안 전용 블록 하나:
  1. `block book` 📖 책 내용 → 2. `block analogy` 🏠 비유 + SVG → 3. **`block attack` ⚔️ 공격 → 방어** (필요한 절에만: "이런 공격이 가능하다 → 그래서 이 장치가 있다") → 4. `block ref` 📚 다른 책 · 무선 노트 연결 → 5. `block spec` 📜 spec 원문(주로 TS 33.401).
  - 보안 노트의 spec 기준 판: **TS 33.401 v11.9.0**(책이 Rel-11, 2012-06까지 반영). 무선 노트는 Rel-10(v10.7.0)을 그대로 씁니다. 최신 비교는 v19.2.0과 5G TS 33.501.
  - 보안 메인 책의 쪽 오프셋은 4절의 "참고 D 오프셋"과 같습니다. 텍스트: `_work/book_text/refD_LTE_Security.txt`.
  - 파일 이름: `study/security/ch07-aka.html`처럼 `chNN-짧은이름.html`.
- **절마다 상호 링크** (사용자 선택): 겹치는 절의 `block ref`에 다른 트랙으로 가는 링크를 넣습니다.
  - 무선 → 보안: `<a class="xlink to-security" href="../security/ch07-aka.html#s7-3">🔐 보안 노트 7.3절</a>`
  - 보안 → 무선: `<a class="xlink to-radio" href="../radio/ch03-rrc.html#s3-5">📡 무선 노트 3.5절</a>`
  - 아직 없는 페이지로는 링크하지 않습니다. 보안 장을 만들 때 대응하는 무선 절(홈의 표 참고)에도 링크를 추가합니다.
- 무선 노트를 만들 때도 보안과 닿는 절에는 `block ref`에 **참고 D** 항목을 넣습니다(3.5절, 3.8절, 4.3.1절에 넣어 둠).
- 보안 spec 목록은 `study/security/index.html`의 표에 있습니다(33.401 ×3판, 33.501, 33.102, 43.020, 33.210, 33.310, 33.402, 33.203, 33.320, 33.187, 35.201/202/206). SNOW 3G·ZUC 문서(35.215~216, 35.221~222)는 표지뿐이라 받지 않았습니다.
- 옛 주소 리다이렉트는 `study/_redirects`에 있습니다. 무선 장을 새로 만들 때는 추가할 필요 없습니다(처음부터 `/radio/` 주소).

## 13. 보안 노트의 spec 대조 규칙 (사용자 지시, 2026-12-16)

사용자: "LTE Security 책 내용을 학습할 때는 3GPP security spec을 **반드시** 참고해서, spec에 언급된 내용과 일관성 있는지 확인해 줘야 해."

- 보안 노트의 **모든 절**에 `block spec`을 둡니다(무선 노트처럼 "있으면 좋은" 수준이 아니라 필수). 책의 주장마다 해당 spec 조항을 찾아 원문을 인용하고 판정 라벨을 붙입니다: `일치` / `책에 빠진 디테일` / `책과 spec 값이 다름` / `그 뒤 바뀜`(Rel-11 이후 개정) / `spec에서 못 찾음`.
- 대조 순서: ① 책이 인용한 spec 번호(예: [TS33.401])와 절을 책 본문·References에서 확인 → ② **TS 33.401 v11.9.0**(책 기준)에서 `hd`/`show`로 조항 찾기 → ③ v19.2.0에서 같은 조항이 바뀌었는지 확인 → ④ 관련 프로토콜 spec(24.301 NAS, 36.331 RRC, 36.323 PDCP)에서 실제 절차·필드와 맞는지 확인.
- 숫자와 이름은 spec 표기를 기준으로 씁니다(키 길이, 알고리즘 식별자, KDF의 FC 값, 타이머 등). 책과 다르면 본문은 spec 값으로 쓰고 차이를 라벨로 밝힙니다.
- 확인하지 못한 것은 페이지에 "확인하지 못함"이라고 적고, 완료 보고에도 따로 적습니다. 추측으로 `일치`라고 쓰지 않습니다.
- 장별 주 spec: 3장 43.020 · 4장 33.102, 35.201/202/206, 33.210 · 6~11장 33.401(+33.402) · 12장 33.203 · 13장 33.320, 33.310 · 14장 33.401 Annex D · 15장 33.187. 5장(3G–WLAN, TS 33.234)과 GBA(33.220)는 아직 안 받음 → 그 장에서 받습니다.

## 14. 세 번째 트랙: UE Procedures in Idle Mode (2026-12-16 추가)

- 폴더 `study/idle/`, 색 보라, 머리줄 이름 "🌙 Idle Mode". **사용자가 이 트랙을 먼저 만들라고 지시(2026-12-16)**. **단원 1–10 모두 완료**(u01-overview … u10-comparison). 단원 1은 직접 쓰고, 2–10은 u01을 본보기로 병렬 에이전트가 쓴 뒤 검토해 연결했습니다. 페이지마다 "확인하지 못함" 항목이 남아 있습니다(spec 그림을 눈으로 볼 수 없어 다시 그린 Figure 4.1-1·5.2.2-1의 화살표, pdftotext가 열을 섞은 ASN.1의 줄 맞춤, 받지 않은 36.101/36.214/45.008/37.320 등).
- **교재가 책이 아니라 spec 원문(TS 36.304 v10.9.0)** 입니다. 10단원으로 나눴고 구성은 `study/idle/index.html`에 있습니다(단원 = 36.304의 절 묶음).
- 블록 순서가 다릅니다: ① `block spec` 📜 **원문 인용 + 문장별 풀이**(이 트랙의 주 블록. 조건문의 if/else 구조, 변수 뜻, 계산 예) → ② `block analogy` 🏠 비유 + SVG → ③ `block book` 📖 책에서는 어떻게 설명하나(메인 책 2장, 참고 A/B/C) → ④ `block ref` 📚 관련 spec(23.122, 36.331의 SIB 필드, 24.301) · 다른 세대(38.304, 25.304, 43.022) · 최신판(v19.3.0)에서 바뀐 점.
- 비유는 무선 2장의 **캠핑** 테마를 이어 씁니다. 겹치는 절은 무선 2장과 `xlink`로 서로 연결합니다(`to-idle`, `to-radio`).
- 파일 이름: `study/idle/u01-overview.html`처럼 `uNN-짧은이름.html`. 원문 쪽은 `pg`/`hd` 결과 그대로 `../../specs/4G/ts_136304v100900p.pdf#page=N`.
- 추가로 받은 spec: TS 36.133 v10.22.0(`specs/4G/`), TS 22.011 v10.4.0(`specs/all_generations/`).
- spec PDF의 그림은 이 PC에서 볼 수 없습니다(pdftoppm 없음, headless Chrome도 PDF를 못 찍음). 그림은 글자 배치와 본문으로 다시 그리고 "확인하지 못함"을 붙입니다.
- 단원을 끝내면 `study/idle/index.html` 카드, 홈의 진행 막대, 이 가이드를 고칩니다.

## 15. 네 번째 트랙: NTN (2026-12-16 추가)

- 폴더 `study/ntn/`, 색 자주(`#b0457a`, dark `#ee8fbb`), 머리줄 이름 "🛰️ NTN". 트랙 순서의 **맨 끝**(사용자 지시). **10단원 모두 작성됨(2026-12-19)**.
- NTN 책이 폴더에 없어서 Idle 트랙처럼 **spec이 교재**입니다. 10단원 구성은 `study/ntn/index.html`. "왜 문제인가"는 TR 38.821(Rel-16)·TR 38.811(Rel-15), "어떻게 정했나"는 TS 38.300 v19.4.0 §16.14(PDF 233–244쪽)에서 읽습니다. 사용자가 NTN 책을 넣으면 ③ 블록에 반영합니다.
- 블록 순서는 14절과 같습니다: ① `block spec` 📜 원문 + 풀이 → ② `block analogy` 🏠 비유 + SVG → ③ `block book` 📖 **지상망(LTE/NR)에서는 어땠나**(무선 노트의 해당 절과 대비) → ④ `block ref` 📚 관련 spec · TR의 논의 · Release별 변화.
- 받아 둔 spec: `specs/5G/` ts_138300v190400p, ts_138213v190500p, ts_13810105v190600p(38.101-5), 그리고 기존 38.321/38.331/38.304. `specs/4G/ts_136300v190200p`(IoT NTN: §4.12, §10.2.7, §23.21, Annex P).
- **TR 38.821 / TR 38.811은 PDF가 없습니다**(ETSI 미발행, Word의 PDF 변환도 실패). 원본은 `specs/_download/ntn/*.doc`, 검색용 본문은 `specs/_text/tr_38821-g20.txt`, `tr_38811-f40.txt`. 페이지에서는 링크 없이 "TR 38.821 §7.2.1"처럼 절 번호로만 인용합니다. txt의 쪽 번호는 목차의 것만 믿습니다.
- TR은 연구 단계의 **후보**를 적은 문서입니다. TR에 있다고 규격이 된 것이 아니므로, 실제 채택 여부는 반드시 TS(38.300, 38.213, 38.321, 38.331, 38.304)에서 확인하고 표시합니다.
- `theme.js`의 온라인 링크 변환은 `ts_13810105…`처럼 8자리 번호도 ETSI 주소로 바꿉니다(확인함).
- **진행(2026-12-19)**: 단원 1–10을 단원별 agent로 쓰고 검사 뒤 공개했습니다. 지침은 `_work/AGENT_BRIEF_ntn.md`, 목차 카드·앞뒤 링크·홈 막대는 `node _work/ntn-done.mjs`(`DONE` 목록)로 맞춥니다. 실제 블록 순서는 📜 spec → 🤔 왜 → ⚖️ 맞바꿈 → 🏠 비유 → 📖 지상망에서는 → 📚 이고, 특허 절은 없습니다.
- 트랙 전체가 쓰는 비유는 **하늘을 도는 비행선 우체국**입니다(비행선 = 위성, 지상 본부 = NTN Gateway, 마을 사람 = UE, 탐조등 자리 = beam/cell, 항로표 = ephemeris, 게시판 = SIB19). 대응표는 단원 1의 1.1절. 단원 10의 IoT 절만 "등대지기"를 덧붙여 씁니다.
- 단원마다 "TR의 후보 → TS의 결과" 표가 있습니다(채택됨 / 다르게 채택됨 / TR에만 있음 / 찾지 못함). 큰 것: 단말은 GNSS가 있다고 전제, TA는 단말 계산 + 방송 Common TA + gNB 명령의 합, K_offset은 셀 값 − 단말별 값, HARQ는 32 process + feedback 끄기, uplink는 HARQ mode A/B, TA는 땅에 고정, CHO는 시각(T1)·거리(D1/D2), regenerative payload는 Rel-19에 38.300에 들어옴(v17.17.0·v18.11.0과 비교), gNB-DU 탑재와 NTN DC는 TS에서 찾지 못함.
- **검증의 한계**: pdftotext가 수식 기호와 ASN.1의 열 정렬을 잃어서, 수식(Delay_common, K_offset·K_mac 식, D1/D2 부등식 등)과 OPTIONAL/Need 표시는 되살린 것이고 페이지에 그렇게 적었습니다. ta-Common의 단위(µs)도 값 범위에서 읽은 것입니다. TR과 spec의 그림은 볼 수 없어 모두 글에서 다시 그렸습니다. check-quotes는 PDF가 없는 TR 인용을 "NO CITE PAGE"로 내므로 TR 인용은 txt와 따로 맞춰 봤습니다. 열어 보지 않은 spec: 38.212, 38.423, 38.473, 36.102, 23.273, 23.401(Store and Forward).
- 추가로 받은 spec(`specs/5G/`): 38.211, 38.214, 38.133, 38.306, 38.413, 38.305, 37.340, 그리고 비교용 38.300 v17.17.0·v18.11.0.
- 병렬 agent는 scratchpad를 함께 쓰므로 다음에는 agent마다 하위 폴더를 지정합니다(이번에 임시 파일이 서로 덮였고, 완성 페이지에 섞인 내용이 없는지 제목으로 확인했습니다).
- 파일 이름 `study/ntn/u01-overview.html` 형식. 상호 링크 클래스 `xlink to-ntn`. 단원을 끝내면 `study/ntn/index.html` 카드, 홈의 진행 막대, 이 가이드를 고칩니다.

## 16. "왜 이렇게 만들었을까" 블록 (사용자 지시, 2026-12-16)

사용자: "이러한 엔지니어링 프로토콜 요구사항이 왜 생겼을까? spec을 떠나서 각 절의 내용별로 고민하고 질문을 던져 보는 section을 요구사항 설명 뒤에 하나씩 넣어 줘. 그 탄생 배경을 적는 거지."

- **모든 트랙의 새 페이지**에 넣습니다. 클래스 `block why`(청록, style.css에 있음), 범례 `<span class="l-why">🤔 왜 이렇게 만들었을까</span>`. 본보기는 `study/idle/u01-overview.html`.
- 자리: 절마다 요구사항을 설명한 블록(Idle·NTN은 `block spec`, 무선·보안은 `block book`) **바로 뒤**, 비유 블록 앞. 절마다 하나가 기본이고, 물을 것이 없는 절은 뺍니다. 단원 전체에 걸친 큰 질문(예: "Idle mode는 왜 필요해졌나")은 단원 맨 앞에 따로 둡니다.
- 구성: `tag`(🤔 왜 이렇게 만들었을까 — 제목) → `<p class="q">Q. …?</p>`("X로 하면 간단할 텐데 왜 …?" 식의 구체적인 질문) → 답(풀려는 문제, **이것이 없다면 생기는 문제**, 고른 타협점, 앞 세대에서는 어땠고 무엇을 바꿨나) → `<ul class="think">` 독자가 생각해 볼 질문 2개(답 없음) → `<p class="basis"><b>근거</b>: …</p>`.
- **근거 줄은 필수**입니다. spec이나 책에 실제로 적힌 것(절·쪽 표기)과 "이 노트의 공학적 해석"을 나눠 적습니다. 3GPP 회의 결정, 날짜, 제안 회사 같은 역사를 출처 없이 지어내지 않습니다. 배경이 TR이나 책에 있으면 그것을 인용합니다.
- 겉모습(사용자 요청): 책·spec 내용이 아니라는 것이 보이도록 **점선 테두리 + 바탕색 없음 + 제목 옆 꼬리표 "책·spec 밖의 생각"**. 모두 style.css가 자동으로 넣으므로 HTML에는 `block why`만 쓰면 됩니다.
- **그림(사용자 요청)**: **모든 `block why`에 `figure.illu` SVG를 하나씩** 넣습니다(사용자: "모든 블록에 삽화와 움직이는 그림도 넣어 줘. 이게 내용 이해 속도를 엄청 높여 준다"). 될 수 있으면 움직이는 그림으로, 움직임이 보탬이 안 되는 곳만 멈춘 그림으로 그립니다. 시간에 따라 벌어지는 일(이동, 타이머, 신호가 오가는 순서, 비용이 쌓이는 모습)은 **움직이는 SVG**가 좋습니다: SVG 안의 SMIL `<animate>`/`<animateTransform>`만 쓰고(JS 없음), `dur` 6~10초 `repeatCount="indefinite"`. 멈춘 첫 장면만 봐도 뜻이 통해야 합니다(숨겨지는 요소는 opacity 0.18 정도로 흐리게 남기고, 결과 숫자는 글자로 적음). figcaption을 "움직이는 그림: …"으로 시작합니다. 본보기: u01의 1.5절 Tracking Area 그림.
- 무선 1–6장에도 넣었습니다(2026-12-16, 사용자 지시): 9 / 13 / 17 / 14 / 14 / 15개. 2장은 Idle 트랙과 주제가 겹쳐 각 블록 끝에 해당 Idle 절 링크를 달았습니다. 페이지가 5만 px을 넘으면 `render.sh` 전체 캡처에서 그림 일부가 흰 사각형으로 비는 일이 있으니(3장), 그림만 뽑은 임시 페이지로 확인합니다.

## 17. 다섯 번째 트랙: 네트워크 공학 (Keshav) (2026-12-16 추가)

- 사용자 지시: Keshav의 *An Engineering Approach to Computer Networking*(1997)에 대한 노트를 NTN 옆에 따로 만듭니다. 폴더 `study/neteng/`, 색 갈색(`#a8611b`, dark `#e6a765`), 머리줄 이름 "🧭 네트워크 공학", 상호 링크 클래스 `a.xlink.to-neteng`. 목차만 있고 장은 아직 없습니다.
- **교재는 저자 공개 슬라이드**입니다(책 PDF는 폴더에 없음). 원본 https://www.cs.cornell.edu/skeshav/book/slides/ , 16장. PC에는 `specs/keshav_slides/chNN_이름.pdf`와 `_text/chNN_이름.txt`(pdftotext -layout, 슬라이드 경계는 form feed)로 받아 두었습니다. 저자가 복사와 재사용을 허락했지만 다른 자료와 같이 PDF는 올리지 않고, 페이지에서는 Cornell 원본으로 링크합니다.
- 블록: 📖 `block book` = 슬라이드 내용과 풀이(슬라이드 번호 표기), 🏠 비유, 📚 `block ref` = "LTE에서는 이렇게 쓰였다"(다른 트랙 절로 `xlink`), 🤔 왜 블록(§16). 슬라이드에 없는 풀이는 "이 노트의 풀이"라고 구분합니다. 책 본문에 있다고 쓰면 안 됩니다(본 적 없음).
- 6장 System Design의 설계 기법(multiplexing, batching, locality, hierarchy, indirection, randomization, soft state, hysteresis, data/control 분리 등)이 다른 트랙 왜 블록의 근거로 쓰기 좋습니다. 이 장을 쓴 뒤에는 다른 트랙 왜 블록의 근거 줄에서 `to-neteng` 링크로 이을 수 있습니다.
- 책 PDF가 생기면 "참고 E"로 등록하고 ① 블록에 쪽 번호를 보탭니다.
- 진행(2026-12-16): **6장 System Design 완료** (`study/neteng/ch06-system-design.html`, 13절, 비유 = 식당). 절마다 📖 슬라이드 내용 → 🤔 왜(움직이는 그림) → 🍳 비유(그림) → 📚 "LTE에서는 이렇게 쓰였다"(다른 트랙 절로 링크, 링크한 페이지에 실제로 있는 사실만) 순서이고, 끝에 "기법 → LTE 지도" 표와 퀴즈가 있습니다. 세 구간으로 나눠 조각 파일(`_fragA/B/C.html`)을 병렬로 쓰게 한 뒤 뼈대에 합쳤습니다. 슬라이드의 오기(슬라이드 7, 12 등)는 그대로 인용하고 이 노트가 읽는 법을 따로 적었습니다. 다음 장은 사용자가 정합니다(목차 순서로는 7장 Multiple Access, 처음부터면 1장).
- 진행(2026-12-17): **7장 Multiple Access 완료** (`study/neteng/ch07-multiple-access.html`, 13절, 비유 = 회의). 6장과 같은 틀이고, 끝에 "방식 한눈에 비교" 표가 있습니다. 그림만 있는 슬라이드는 텍스트가 비어 있으므로 `https://www.cs.cornell.edu/skeshav/book/slides/<장 폴더>/imgNNN.jpg`(NNN = 슬라이드 번호 세 자리)를 받아 봅니다. 받은 것은 `specs/keshav_slides/img/chNN/`에 둡니다. 다음은 8장 Switching.
- 진행(2026-12-18): **11장 Routing 완료** (`study/neteng/ch11-routing.html`, 13절, 비유 = 도로와 이정표). 이 장부터 🎬 블록(아래 §17.1)과 ⚖️ 블록이 들어갑니다. 사용자가 정한 순서: 11장 → Part 2 나머지(8, 9, 10, 12, 13, 14, 15, 16) → Part 1(1–5). 6장, 7장에도 🎬 블록을 보탤 예정입니다. 장마다 끝나면 push합니다.
- 진행(2026-12-18): **8장 Switching 완료** (`study/neteng/ch08-switching.html`, 12절, 비유 = 택배 분류 센터, 원본 `_work/neteng/ch08*.mjs`). Kurose 4.2절(router 안쪽)과 거의 겹치는 장입니다. 다음은 9장 Scheduling.
- 진행(2026-12-18): **9장 Scheduling 완료** (`study/neteng/ch09-scheduling.html`, 12절, 비유 = 은행 창구, 원본 `_work/neteng/ch09*.mjs`). Kurose 4.2절 뒤쪽(scheduling, buffer management)과 MIT 교재 7.5.8, 7.6절을 썼습니다. WFQ의 안쪽 계산(9.7, 9.8절)과 rate-controlled(9.10절)는 맞는 강의가 없어 `novideo()`입니다. PDF 글자에서 ρ, σ가 D, F로 나오니 식은 그림(img044)으로 확인합니다. 다음은 10장 Naming and Addressing.
- 진행(2026-12-18): **10장 Naming and Addressing 완료** (`study/neteng/ch10-naming-addressing.html`, 8절, 비유 = 우편과 주소, 원본 `_work/neteng/ch10*.mjs`). Kurose 2.4(DNS), 4.3(addressing, DHCP, IPv6), 6.4(ARP, 영상 없음 → `video()`의 ids를 빈 배열로)와 MIT 교재 7.4.3, 7.8.4절을 썼습니다. MIT 4강, 14강의 읽을거리(교재 Part I)는 없어서 쓰지 않았습니다. 진행 표시는 `node _work/neteng/mark-done.mjs`로 한 번에 고칩니다. 다음은 12장 Error Control.
- 진행(2026-12-18): **12장 Error Control 완료** (`study/neteng/ch12-error-control.html`, 10절, 비유 = 번호를 매긴 이삿짐 상자, 원본 `_work/neteng/ch12*.mjs`). Kurose 6.2(error detection), 3.4(rdt, GBN, selective repeat), 3.5(TCP: RTT, fast retransmit, 3-way handshake)와 MIT 교재 7.5.2, 7.5.3, 7.5.5, 7.5.6절을 썼습니다. 슬라이드 18, 19, 29는 그림·식이 빠져 있어 본문에 그 사실을 적었습니다. 다음은 13장 Flow Control.
- 진행(2026-12-18): **13장 Flow Control 완료** (`study/neteng/ch13-flow-control.html`, 11절, 비유 = 고속도로, 원본 `_work/neteng/ch13*.mjs`). Kurose 3.5(rwnd), 3.6, 3.7(AIMD, slow start, delay-based, ECN), 1.3과 MIT 교재 7.5.6, 7.6.2–7.6.5절, Sidebar 7.9를 썼습니다. Keshav는 congestion control까지 flow control이라고 부릅니다(13.1절에 적음). 이 장은 원본 그림이 1, 50–57쪽만 서버에 있어 슬라이드 5, 16, 17, 19, 38, 44, 48의 그림은 보지 못했고 본문에 그렇게 적었습니다. descriptor와 leaky bucket(13.3–13.5절)은 맞는 강의가 없어 `novideo()`입니다. 다음은 14장 Traffic Management.
- 진행(2026-12-18): **14장 Traffic Management 완료** (14절, 비유 항공사, ⚖️ 7개, 🎬 Kurose 4.1·4.2·1.3·1.4·2.1·2.6 + MIT 9강·13강, RSVP 절은 맞는 강의 없음). 다음은 15장 Common Protocols → 16장 → Part 1(1–5장). 6·7장 🎬 블록 추가는 남음.
- 진행(2026-12-18): **15장 Common Protocols 완료** (14절, 비유 철도, ⚖️ 8개, 🎬 Kurose 1.3·1.4·1.5·2.2·3.4·3.5·4.3·4.5·5.6 + MIT 9–12강, ATM 쪽 절은 맞는 강의 없음). 다음은 16장 Protocol Implementation → Part 1(1–5장). 6·7장 🎬 블록 추가는 남음.
- 진행(2026-12-18): **16장 Protocol Implementation 완료** (6절, 비유 식당의 주방과 홀, ⚖️ 3개). Part 2(6–16장) 끝. 다음은 Part 1의 1장 Atoms, Bits, Networks
- 진행(2026-12-18): **1장 Atoms, Bits, and Networks 완료** (4절, 비유 노래, ⚖️ 2개). 다음은 2장 The Telephone Network
- 진행(2026-12-18): **2장 The Telephone Network 완료** (10절, 비유 호텔, ⚖️ 6개). 다음은 3장 The Internet
- 진행(2026-12-18): **3장 The Internet 완료** (9절, ⚖️ 5개, 🎬 전 절, 퀴즈 12). 다음은 4장 ATM Networks → 5장 Protocol Layering → 6·7장에 🎬 블록 추가.
- 진행(2026-12-18): **4장 ATM Networks 완료** (9절, ⚖️ 5개, 🎬 7절 + novideo 2절, 퀴즈 13). 다음은 5장 Protocol Layering → 6·7장에 🎬 블록 추가.
- 진행(2026-12-18): **5장 Protocol Layering 완료** (12절, ⚖️ 6개, 🎬 전 절, 퀴즈 13). 이로써 16장 모두 노트가 있음. 남은 것은 6·7장에 🎬 블록 추가. 같은 날 움직이는 그림의 keyTimes 문제를 전 트랙에서 고침(`_work/check-anim.mjs`).
- 진행(2026-12-18): **6장·7장에 🎬 블록 추가 완료** (각 13절: 6장 🎬 12 + novideo 1(hysteresis), 7장 🎬 11 + novideo 2(FDD/TDD, CSMA/CA)). 손으로 쓴 두 장은 build script가 없어서 `_work/neteng/ch06video.mjs`, `ch07video.mjs`가 `vinsert.mjs`로 절마다 📚 블록 앞에 끼워 넣습니다(여러 번 돌려도 같음, `<!--video:sN-M-->` 표시). 슬라이드 번호는 pdftotext의 쪽 순서로 세어 확인할 것(6장에서 짐작으로 적었다가 고침). 이로써 네트워크 공학 16장 모두 🎬 블록이 있음. Kurose 7장(무선) 슬라이드와 6.5(MPLS)는 여전히 읽지 못함.

### 17.1 🎬 "강의로 보기" 블록 (사용자 지시, 2026-12-18)

- 사용자: 기존 방식에 더해 YouTube 강의 두 가지(Jim Kurose의 Computer Networking, MIT 6.033 Computer System Engineering 2005년 봄)에 관련 내용이 있는지 확인해 함께 넣습니다.
- 절마다 `block video`(붉은색, `.legend .l-video`)를 📚 LTE 블록 앞에 둡니다. 맞는 강의의 영상 링크, 강의가 그 주제를 **Keshav와 어떻게 다르게 여는지** 한두 문단, 근거 줄. 맞는 강의가 없으면 `novideo()`로 "없다"고 적습니다(억지로 잇지 않음).
- **영상은 보지 못합니다.** 자막을 받을 길이 없습니다(timedtext는 빈 응답이고, 다른 우회는 하지 않습니다). 그래서 근거는 읽은 것만 씁니다. Kurose는 **강의 슬라이드 PPTX의 글자**, MIT는 강의의 읽을거리인 **Saltzer·Kaashoek 교재 7장**. 근거 줄에 "영상은 보지 못했습니다"를 적고, 슬라이드나 교재에서 확인하지 못한 것은 쓰지 않습니다.
- 자료와 권리: Kurose 영상은 All rights reserved라 링크만 겁니다. 강의 슬라이드는 출처를 밝히면 자유 사용입니다. MIT 6.033 영상(재생 목록 PL6535748F59DCA484)과 교재는 CC BY-NC-SA입니다. 받은 파일은 `specs/lectures/`(gitignore)에 두고 올리지 않습니다. 교재 쪽 번호 "7–N"은 PDF의 N+32쪽입니다.
- Kurose는 1–6장만 영상이 있습니다(7장 wireless, 8장 security, 5.5 SDN, 5.7, 6.4–6.7은 없음). MIT 6.033에서 network는 9–13강(9 개요, 10 layering과 link, 11 network layer와 routing, 12 end-to-end, 13 congestion control)이고, 4강과 14강이 naming, 15강부터 reliability입니다.
- **도구** (`_work/neteng/`): `nlib.mjs`(블록과 그림 함수. `setup({folder, emoji})`를 먼저 부름) · `kurose-get.mjs <장>`(강의 목록과 슬라이드 글자를 `specs/lectures/kurose/chN/`에 받음) · `ch11setup/a/b/c/build.mjs`(11장 원본. 페이지를 고칠 때는 이것을 고치고 `node _work/neteng/ch11build.mjs`) · `nshot.mjs <페이지> <폴더> [dark]`(SVG 글자 넘침과 겹침 검사, 그림마다 캡처, 휴대폰 화면) · `tile.ps1 <폴더>`(캡처를 8장씩 모음) · `_work/check-links.mjs <페이지>`(내부 링크와 anchor 확인). · `_work/check-anim.mjs <html…>`(움직이는 그림의 `keyTimes`가 0에서 시작해 1로 끝나는지 확인. 어긋나면 브라우저가 그 움직임을 통째로 버립니다. `nlib.mjs`의 `an()`은 양 끝을 스스로 채우지만 SVG를 손으로 쓴 곳은 이 검사로 잡습니다).
- 슬라이드 번호는 쓰기 전에 `pdftotext -f N -l N`으로 한 번 더 맞춰 봅니다(11장에서 표의 번호가 한 장씩 밀린 것을 이 방법으로 잡았습니다).

## 18. "무엇이 모자라서 무엇을 내줬나" 블록 (사용자 지시, 2026-12-17)

사용자: "네트워크 공학 6장의 System Design(모자란 것을 남는 것으로 바꾸는 기술) 관점으로도 생각해서, 이 concept을 만들 때 무엇이 모자라고 bottleneck이었고, 어떤 점을 채우거나 tradeoff했을지도 추가하자. **앞으로 노트 만들 때 같이 포함하자.**"

- **앞으로 만드는 모든 트랙의 새 페이지**에 넣습니다. 클래스 `block trade`(갈색 점선, 꼬리표 "책·spec 밖의 생각" 자동), 범례 `<span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>`. 본보기는 `study/security/ch02-background.html`의 첫 블록.
- 자리: `block why` **바로 뒤**. 자원의 맞바꿈이 억지스러운 절에서는 뺍니다(한 장에 절 수의 절반 이상은 넣는 것이 기준).
- 구성: `div.swap`(모자란 것 → 남는 것 → 맞바꾼 방법 → 치른 값 = 새 bottleneck, 네 칸) → `div.gauge`(움직이는 막대 2~3개, `--from`/`--to`) → `p.gauge-note` → 설명 2~4문장 → `p.basis` 근거.
- "맞바꾼 방법" 칸에는 네트워크 공학 6장의 해당 기법 절로 링크(`a.xlink.to-neteng`)를 하나 겁니다.
- 무선 1~6장과 Idle 1~10단원에도 넣었습니다(2026-12-17, 사용자 지시). 같은 맞바꿈이 겹치는 절은 빼고 먼저 나온 블록으로 링크합니다. 네트워크 공학 6·7장에는 없습니다(6장은 장 전체가 이 관점). 지침은 `_work/AGENT_BRIEF_trade.md`.
- 막대 길이가 실제 수치가 아니면 "길이는 예시입니다"라고 적습니다. 책·spec에 있는 수치면 출처를 적습니다.
- **접기(사용자 지시, 2026-12-17 · 2026-12-24 넓힘)**: 본문(📖 책 설명, Idle·NTN은 📜 spec 원문)과 🏠 비유·삽화만 펼쳐 두고, **본문이 아닌 블록은 접습니다**: 🤔, ⚖️, 📚(`block ref`), 🎬(`block video`), 💡. 보안 트랙의 📜 spec 대조는 펼쳐 둡니다(사용자 확인). 범례의 "모두 펼치기" 버튼은 그 페이지에 있는 종류의 아이콘만 보여 줍니다. 확인 도구는 `node _work/fold-check.mjs <폴더> <트랙/페이지.html>…`(종류별 접힌 수 출력). 처음에 제목 한 줄로 접혀 있고 누르면 펼쳐집니다. `theme.js`의 `foldBlocks()`가 모든 페이지에 자동으로 적용하므로 HTML에는 아무것도 넣지 않습니다(블록 첫 자식이 `span.tag`이기만 하면 됨). 접힌 채로 보이는 것은 제목뿐이니, 제목의 "— …" 부분만 읽어도 내용을 짐작할 수 있게 씁니다.
- 접힌 블록 안의 id로 거는 링크와 Ctrl+F 검색은 블록을 자동으로 펼칩니다. 머리의 범례 끝에 "모두 펼치기/접기" 버튼이 붙습니다. 캡처로 블록 안을 볼 때는 먼저 펼쳐야 합니다(`mobile-check.mjs`는 스스로 펼쳐서 잽니다).

## 19. LTE Security 페이지의 블록 순서와 검사 도구 (2026-12-17)

- 절마다: 📖 `block book` → 🤔 `block why` → ⚖️ `block trade` → 🏠 `block analogy` → ⚔️ `block attack`(필요한 절만) → 📚 `block ref` → 📜 `block spec`(필수).
- `node _work/check-page.mjs security/ch07-aka.html`: 태그 짝, 중복 id, 끊긴 링크, `<text>` 안 HTML, 블록 개수. `node _work/mobile-check.mjs 390 ch07-aka`: 이름에 그 글자가 든 페이지만 폰 폭 검사(동시에 여럿 돌려도 됨).
- 아직 없는 장으로 가는 링크는 `<a class="xlink to-security" data-to="ch09-mobility.html#s9-4">…</a>`로 적어 두고, 대상이 생기면 `node _work/check-page.mjs --wire`로 이어 줍니다.

## 20. LTE Security 트랙 진행 (2026-12-17)

1~16장이 모두 있습니다(1·2장은 한 페이지). 여러 에이전트가 장을 하나씩 맡고, 본 세션이 검토·공개했습니다. 에이전트에게 준 지침은 `_work/AGENT_BRIEF_security.md`(다른 트랙에도 고쳐 쓰기 좋음)입니다.

| 장 | 파일 | 비유 |
|---|---|---|
| 1–2 배경 | ch02-background | 아파트 단지 |
| 3 GSM | ch03-gsm | 놀이공원 입장권 |
| 4 UMTS | ch04-umts | 은행 창구 |
| 5 3G–WLAN | ch05-wlan | 제휴 카드 |
| 6 EPS 구조 | ch06-architecture | 성과 성문 |
| 7 AKA·키 | ch07-aka | 은행 금고와 열쇠 |
| 8 신호·데이터 보호 | ch08-protection | 외교 행낭 |
| 9 이동성 | ch09-mobility | 이어달리기 바통 |
| 10 알고리즘 | ch10-algorithms | 자물쇠 공방 |
| 11 연동 | ch11-interworking | 국경 환전소 |
| 12 VoLTE | ch12-volte | 생방송 방송국 |
| 13 HeNB | ch13-henb | 점주 집 안의 편의점 |
| 14 Relay | ch14-relay | 중계 산장 |
| 15 MTC | ch15-mtc | 자판기와 검침기 |
| 16 전망 | ch16-future | 도시 재개발 (2012년 예측을 지금 spec으로 채점) |

- 공개 절차: `node _work/check-page.mjs` → `check-quotes.mjs`(spec 인용이 그 PDF 쪽에 있는지) → `node _work/check-bookpages.js`(책 쪽 ↔ PDF 쪽 링크) → `mobile-check.mjs` → `node _work/publish-security.mjs N`(목차 카드, 홈 진행률, 링크 잇기).
- 이번에 받은 spec: 33.102·33.203·33.210·33.310·33.320·33.402의 Rel-11 판, 33.220, 33.234 v11.4.0(v19는 껍데기뿐), 33.328, 23.401, 23.272, 23.216, 23.251. 아직 없는 것: 23.003, 22.368, 23.682, 23.402, 24.302, 36.331 Rel-11, 35.215/216/221~223, ETSI TS 102 690, 관련 RFC. 이 문서들이 필요한 주장에는 페이지에 "확인하지 못함"이라고 적었습니다.
- 아주 긴 페이지(약 4만 px 이상)는 render.sh 전체 캡처에 빈 사각형이 생깁니다. 캡처 쪽 문제라 실제 페이지에는 없습니다.

## 21. 💡 특허 도메인 절 (사용자 지시, 2026-12-17)

- **목적**: 사용자가 실제로 특허를 쓰면서 그 도메인을 깊이 이해하려고 합니다. 무선 프로토콜 트랙은 **장마다 맨 끝**(핵심 정리·퀴즈 뒤, pager 앞)에 `#patent` 절을 두고, 도메인을 3~5개 추천합니다. 7장부터도 같습니다.
- **고르는 기준**: 지금 3GPP나 학계가 실제로 다시 설계하고 있는 곳. 기억으로 쓰지 말고 최신 RAN2 회의 이메일 토론 폴더(`3gpp.org/ftp/Email_Discussions/RAN2/`), TR 초안, arXiv를 열어 확인한 것만 씁니다. 근거 링크를 꼭 답니다.
- **사이트는 공개되어 있습니다.** 페이지에는 이미 공개된 사실과 **열린 질문**만 씁니다. 구체적인 해결책은 쓰지 않습니다(출원 전 공개가 되어 사용자의 특허를 막습니다). 사용자의 회사 이름이나 아이디어도 쓰지 않습니다.
- 블록 순서: 세 칸 그림(지금까지의 방식 → 막히는 곳 → 열린 질문) → 지금 무엇을 하고 있나 → 더 파고들 질문 → 깊이 파는 순서(장의 절, spec 쪽, 손으로 해 볼 것, 검색어와 CPC) → 남이 썼을 때 알아볼 수 있나 → 근거.
- **파일**: 내용은 `_work/patent/ideas-*.mjs`, 링크는 `_work/patent/sources.mjs`. `node _work/add-patent-ideas.mjs`가 페이지에 넣습니다(다시 돌려도 중복되지 않음). 페이지를 직접 고치지 말고 데이터를 고친 뒤 다시 돌립니다.
- 접기: `.block.idea`도 `foldBlocks()`가 접습니다. 절 머리의 "💡 모두 펼치기" 버튼은 이 블록만, 범례의 버튼은 🤔⚖️만 다룹니다.
- 조사하지 않은 것: 도메인마다 선행 특허가 있는지. "먼저 추천"과 알아볼 수 있는 정도는 노트의 판단이라고 페이지에 적어 두었습니다. 회의가 지나면 내용이 낡으므로 날짜를 함께 갱신합니다.

## 22. 여섯 번째 트랙: Critical Thinking (2026-12-27 추가)

- 사용자 지시: "Asking the Right Questions로 여섯 번째 트랙 만들어줘". 예전부터 공부하고 싶던 critical thinking을 LTE 노트 옆에 둡니다. 폴더 `study/thinking/`, 색 황록(`#7a6c10`, dark `#d8c75c`), 머리줄 이름 "🔍 Critical Thinking", 상호 링크 클래스 `a.xlink.to-thinking`. 공통 파일 등록은 `node _work/thinking/wire-track.mjs`(다시 돌려도 같음).
- **교재**: M. Neil Browne · Stuart M. Keeley, *Asking the Right Questions: A Guide to Critical Thinking*, 8판 (Pearson Prentice Hall, 2007). 14장 + Final Word, 본문 207쪽. 원본은 이 폴더 밖(`D:/__Ebook/Asking the right question/`)에 있고, 링크가 다른 책과 같은 꼴이 되도록 프로젝트 루트에 `Asking the Right Questions 8th ed (Browne, Keeley).pdf`로 **복사**해 두었습니다(`*.pdf`라 올라가지 않음). 원본 폴더에는 사용자가 2009–2010년에 만든 마인드맵 두 개(`.mm`)도 있습니다(아직 읽지 않음).
- **쪽 번호**: PDF 쪽 = 책 쪽 **+ 14**, 1장부터 끝까지 같습니다(머리글로 확인, `_work/book_text/arq_pagemap.txt`). 본문 텍스트는 `_work/book_text/arq_FULL.txt`(pdftotext -layout, 쪽 경계는 form feed). 장 시작 PDF 쪽: 15, 29, 39, 51, 67, 85, 97, 117, 131, 151, 169, 181, 195, 207, Final Word 219.
- **맨 앞의 영상(사용자 지시)**: 트랙 목차 맨 위 `div.block.start#start`에 YouTube Shorts 링크(`C8GA_n9sweI`, 제목 "우리가 반드시 책을 읽고 생각을 해야 하는 이유", 채널 쿼카씨네)를 둡니다. 접히지 않는 상자입니다(`.block.start`, 링크가 바로 보여야 함). 영상은 보지 못했으므로 내용을 옮겨 적지 않았고, 제목과 채널만 oEmbed로 확인했습니다. 이중사고(doublethink, Orwell 1984)는 영상과 따로 적은 개념입니다.
- **블록 순서** (절마다): 📖 `block book` 책 내용(쪽 링크) → 🤔 `block why` "왜 그럴까, 정말 그럴까"(책의 주장에 되묻기. 이 책이 가르치는 strong-sense를 책 자신에게 씀) → ⚖️ `block trade`(절의 절반 이상. 6장 기법에 꼭 맞지 않으면 `ne`를 빼고 "링크하지 않았다"고 적음) → 🚗 `block analogy` 비유 + 그림 → 📚 `block ref` "엔지니어의 일에서는"(책의 질문을 기술 문서, 측정, 설계 검토에 옮김. 다른 트랙의 실제 절로 링크). 📜 spec 블록은 없습니다(맨 위 "이 장에서 쓰는 자료" 표만 `block spec`).
- **비유는 트랙 전체가 하나**: **중고차 매장**(판매자의 말 = 글쓴이의 주장, 손님 = 읽는 사람). 열한 질문 ↔ 매장에서 묻는 말 대응표는 1장 1.9절. 뒤 장을 쓰면서 맞지 않는 대응은 고칩니다.
- **책과 노트를 가르는 규칙**: 책에 있는 것은 쪽을 적고, 없는 것은 "이 노트의 풀이"라고 적습니다(근거 줄 필수). 책의 예문은 옮겨 싣지 않고 요지만 씁니다(저작권). 영어 원문 인용은 Attention 상자와 짧은 문장 몇 개만, `quote()`로 쪽과 함께. 목차의 PART 1–4 묶음과 "네 걸음"은 책에 없는 이 노트의 구분입니다.
- **공개 사이트에서 지킬 것**: 📚 블록에는 일반적인 엔지니어링 관행과 이 사이트의 공개된 노트만 씁니다. 사용자의 회사, 특허 아이디어, 다른 개인 프로젝트의 내용은 쓰지 않습니다(21절과 같은 까닭).
- **도구** (`_work/thinking/`): `tlib.mjs`(블록 함수. 그림 함수는 `neteng/nlib.mjs` 것을 다시 내보냄: `pg(책쪽)`, `book`, `quote`, `why`, `trade`, `ana`, `eng`, `note`, `q`, `x(트랙, 주소, 글자)`) · `chNNa.mjs`, `chNNb.mjs`(절 원본) · `chNNbuild.mjs`(머리, 정리, 퀴즈를 붙여 `study/thinking/chNN-….html`을 씀) · `home-card.mjs "1,2"`(홈 카드와 진행 막대). 목차 카드는 `<div class="ch"><span class="badge">예정</span>`을 `<a class="ch ready" href="…"><span class="badge">작성됨</span>…</a>`로 손으로 바꿉니다.
- **검사**: `node _work/check-page.mjs thinking/chNN-….html` → `node _work/check-links.mjs thinking/chNN-….html`(2026-12-27에 `%20`이 든 파일 이름을 풀도록 고침) → `node _work/check-anim.mjs study/thinking/chNN-….html` → `node _work/neteng/nshot.mjs thinking/chNN-….html <폴더>`(그림 글자 넘침, 겹침) + `tile.ps1`로 모아 보기 → `node _work/mobile-check.mjs 390 thinking`.
- 진행(2026-12-27): **트랙 뼈대와 1장 The Benefit of Asking the Right Questions 완료** (`study/thinking/ch01-benefit.html`, 9절, ⚖️ 5개, 그림 17개(움직이는 것 9), 퀴즈 10). 책의 14절을 9절로 묶었습니다. Mill 인용의 출처(On Liberty 2장)는 원문을 열어 확인하지 않았다고 페이지에 적었습니다. 다음은 2장 What Are the Issue and the Conclusion?(p.15–23). 2장부터는 장 끝에 Practice Exercises가 있습니다. 책의 지문은 싣지 않고, 같은 기술을 쓰는 이 노트의 문제(엔지니어링 예)로 "써 보기"를 만듭니다. 지금 폴더에 있는 다른 critical thinking 책(`D:/___공부방법론/`의 Think More Think Better, Smart Thinking 등)은 읽지 않았고, 쓰려면 "다른 책" 블록으로 보탭니다.
- 진행(2026-12-27, 2장): **2장 What Are the Issue and the Conclusion? 완료** (`study/thinking/ch02-issue-conclusion.html`, 7절, ⚖️ 4개(2.1, 2.2, 2.5, 2.6), 그림 14개(움직이는 것 7), 절 안의 "써 보기" 5문제 + 퀴즈 10). 책의 절 여섯과 연습 문제를 그대로 일곱 절로 적었습니다. 2.7절은 책의 지문을 싣지 않고 책의 답이 보여 주는 찾는 방법만 적었고, "써 보기" 다섯 문제는 이 노트가 지은 엔지니어링 예입니다(`q()`를 📖 블록 안에 넣음). 🤔 2.7은 책의 지문 1 답에 이 장의 도구를 되돌려 쓴 것입니다(책은 prescriptive로 읽었고, descriptive로도 읽힌다는 것은 이 노트의 풀이). 책이 descriptive 질문의 첫머리 낱말을 굵은 글씨로 표시했다는데 글자 추출본으로는 범위를 확인하지 못했다고 페이지에 적었습니다(PDF 쪽을 그림으로 볼 도구가 없음). 📚 2.4의 change request 문장은 3gpp.org의 Change Requests 안내에서 읽은 것만 썼습니다(표지의 칸 이름은 확인하지 못해 쓰지 않음). 장을 잇는 일은 `wire-ch02.mjs`처럼 작은 스크립트로 합니다(목차 카드, 앞 장 pager). 다음은 3장 What Are the Reasons?(p.25–35). 2.4절에서 "받침이 다시 받쳐지는 사슬은 3장에서 확인"이라고 적어 두었으니 3장을 쓸 때 맞춰 봅니다. 2.2절의 "5장에서 확인"(가치 전제)도 같습니다.
