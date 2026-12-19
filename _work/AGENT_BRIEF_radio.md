# Brief: writing one radio-protocol study page (Korean), chapters 10–15

Repo: D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer (call it ROOT). Windows, Git Bash, node v24, pdftotext, headless Chrome. No Python. The shell's working directory drifts: start every Bash command with `cd "D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer" && …`.

Reader: one Korean telecom engineer who studies the book "Radio Protocols for LTE and LTE-Advanced" (Yi et al., 2012) chapter by chapter, on PC and phone. They learn fastest from everyday analogies and moving pictures, want to know WHY each mechanism exists, and insist that every book claim is checked against the 3GPP specs. One chapter = one page. Chapters 1–9 are done; you write one of 10–15.

| Ch | File (study/radio/) | Book pages (printed) | Analogy theme suggestion (pick one theme for the whole chapter; must differ from themes already used) |
|---|---|---|---|
| 10 PWS | ch10-pws.html | 205–215 | 마을 재난 방송 (사이렌, 이장님 방송) |
| 11 MBMS | ch11-mbms.html | 217–239 | 라디오·TV 방송국과 편성표 |
| 12 CA | ch12-ca.html | 241–262 | 차로를 여러 개 쓰는 고속도로 또는 계산대 여러 개 |
| 13 Relay | ch13-relay.html | 264–275 | 섬과 연락선, 또는 분교 (security 트랙이 "중계 산장"을 이미 씀) |
| 14 MDT | ch14-mdt.html | 277–291 | 택시 운행 기록, 시민 제보 |
| 15 eICIC | ch15-eicic.html | 293–304 | 도서관의 조용한 시간, 목소리 큰 이웃 |
| 16 MTC | ch16-mtc.html | 305–312 | (이미 쓴 것: 마을 재난 방송, 방송국, 가변차로 고속도로, 섬·분교, 택시 운행 기록, 도서관. security 15장이 "자판기와 검침기"를 씀) 예: 아파트 단지의 무인 택배함, 양봉장의 벌통 |

Themes already used in this track: 택배 회사, 캠핑, 호텔, 우체국, 이삿짐, 공항 관제탑, 지하철, 캠퍼스, 체육관과 헬스장.

## Read first
1. `_work/STUDY_GUIDE.md` §1, §4–§9 (format, page numbers, links, SVG, rendering), §16 (🤔 why block), §18 (⚖️ trade block), §21 (💡 patent section).
2. `study/radio/ch09-henb.html` — the exemplar, most recent chapter. Copy its head, toc, header, legend, spec table, block markup, the "세대별 비교" section, summary, quiz, pager exactly. Also skim `study/radio/ch07-overview.html`: it already has a short section on your chapter's feature (7장 = overview of 8–15) — link back to it and don't contradict it.
3. The book text of your chapter, completely. `_work/book_text/main_FULL.txt` is the whole book, pages separated by form feed; record number = PDF page (= the `#page=` value). Find your range with `source _work/spec.sh; hd _work/book_text/main_FULL.txt "REGEX"` or `awk 'BEGIN{RS="\f"} NR>=A && NR<=B' …`. Save your chapter as `_work/book_text/main_chNN.txt` (this folder is gitignored; never copy long passages into the page). Printed→PDF offset is +10 for p.206–215; for later chapters determine it yourself from the page headers and verify 3 pages. Visible text shows the printed page (p.241), the link uses the PDF page.
   Book link: `../../Radio%20Protocols%20for%20LTE%20and%20LTE-Advanced%20(%20PDFDrive%20).pdf#page=PDF`
4. The chapter's Reference list at its end: it tells you which specs matter.

## Page structure
- h2 ids `sN-M`, h3 ids `sN-M-K`, using the book's section numbers; every book subsection covered (tiny neighbours may be merged, but keep an anchor `<span id="sN-M-K"></span>` for each).
- Per unit, in this order:
  1. 📖 `block book` — explain the concept in plain Korean (not a translation; short phrases only, copyright). Tables where clearer. Cite `p.N` links, figure/table numbers.
  2. 🤔 `block why` (guide §16) — concrete question `p.q`, answer incl. "이것이 없다면", ONE `figure.illu` SVG (animated where time/sequence matters), `ul.think` 2 questions, `p.basis` separating book/spec facts from "이 노트의 공학적 해석".
  3. ⚖️ `block trade` (guide §18) — in at least half of the units. `div.swap` four cells, `div.gauge`, `p.gauge-note`, text, `p.basis`. The "맞바꾼 방법" cell links to ONE technique section of `../neteng/ch06-system-design.html` via `<a class="xlink to-neteng" href="../neteng/ch06-system-design.html#s6-N">🧭 …</a>` (s6-4 multiplexing, s6-5 pipelining/batching, s6-6 locality/common case, s6-7 hierarchy, s6-8 binding/indirection, s6-9 randomization, s6-10 soft state, s6-11 hysteresis, s6-12 data/control 분리, s6-13 extensibility). Copy markup from ch09.
  4. 🏠 `block analogy` — the chapter's single theme, SVG scene, mapping (analogy ↔ real term), "비유가 깨지는 곳".
  5. 📚 `block ref` — other books (refA/B/C text files in `_work/book_text/`, grep; guide §4 for links; `hd` gives the PDF page directly) and other tracks' notes via `a.xlink.to-idle|to-security|to-neteng|to-radio` (check with grep that the anchor exists and that page really says it). Relevant: security ch14-relay (Relay), idle track (PWS paging/SIB, MBMS reselection priority, logged MDT in idle), radio ch02/ch03/ch06. Omit the block if nothing useful.
  6. 📜 `block spec` — MANDATORY in every unit (below).
- End of page: `<h2 id="gen">` 세대별 비교 (how the same feature looks in 2G/3G/4G/5G specs, only from specs you actually opened), `<h2 id="summary">` with `div.key` one-paragraph summary and 7 `details.quiz` (answers cite sections), then `div.pager`: prev = previous chapter file, next = next chapter file from the table above (they are being written in parallel; link them by file name. ch10's prev is `ch09-henb.html`; ch15 has no next: `<span class="src">마지막 장입니다</span>`). Do NOT write the `#patent` section by hand (tool, below).
- Include numeric worked examples where the chapter allows (e.g. MCCH repetition/modification period, SCell activation timing, ABS pattern bitmaps, logged-measurement interval vs. memory).

## Spec check (the core value of the site)
- `ls specs/_text/` shows what is local (36.300, 36.331, 36.321, 36.304, 36.213, 36.133, 36.306, 37.320, 22.168, 22.268, 23.401, 24.301, 38.xxx …; Rel-10 and v19 for most). `source _work/spec.sh` → `hd FILE REGEX`, `show FILE REGEX N`, `pg FILE LINE` (= `#page=`). Links: `../../specs/4G/ts_136331v101600p.pdf#page=N` (use the exact file name that exists; theme.js turns it into the ETSI URL online).
- Missing spec (e.g. 23.041 CBS/PWS, 23.246, 26.346, 36.440–36.445 M1/M2/M3, 36.216, 36.116, 36.423 X2AP, 36.413 S1AP, 36.101, 38.xxx for 5G counterparts): download from ETSI, the Rel-10 last version plus the latest, per guide §5 step 3. Other agents download in parallel: first `ls` whether the file exists; download to a name ending in `.part-chNN` and `mv` when complete; check the size (a 16-byte file = error 522, retry later). Then `pdftotext -layout`. Only ETSI/3GPP public servers. Report what you downloaded.
- Base = Rel-10 (the book's baseline). Then check v19 for what changed, and the 5G counterpart where one exists (NR CA, IAB instead of relay, NR MDT, NR MBS, NR PWS), only from specs you opened.
- Quote English verbatim in `blockquote.spec-quote` + `span.cite` (spec, version, clause, PDF page link). ASN.1 in `pre.asn`. Verdicts: `<span class="check ok">일치</span>`, `<span class="check diff">책에 빠진 디테일</span>` / `책과 spec이 다름`, `<span class="check new">더 알기</span>` / `그 뒤 바뀜`. NEVER write 일치 without having located the clause. Write "확인하지 못함" for what you could not check. Actively look for places where the book and spec differ, conditions the book omits, and what later releases changed.
- `node _work/check-quotes.mjs radio/chNN-name.html`: each NOT FOUND must be a layout artifact you looked at by eye; otherwise fix the quote or page.

## 💡 Patent section (guide §21) — public site, so facts and open questions ONLY
- Write `_work/patent/ideas-NN.mjs` (`export const P = { 'chNN-name': { pick, date: '2026년 12월 19일', list: [3–5 domains] } }`) and `_work/patent/sources-NN.mjs` (`export const SRC = { cNN_key: ['label', 'url'], … }`, keys prefixed `cNN_`). Copy the field structure from `_work/patent/ideas-9.mjs` and `sources.mjs` (you may `import { spec } from './sources.mjs'`; don't edit sources.mjs). Then `node _work/add-patent-ideas.mjs chNN-name` inserts the section (idempotent, only your page).
- Domains = places where 3GPP or academia are redesigning this chapter's topic NOW. Do not write from memory: open the latest RAN2 email-discussion folders (`https://www.3gpp.org/ftp/Email_Discussions/RAN2/`), recent TRs/TSs, 3GPP news pages or arXiv, and cite only what you opened. If web access fails or you find nothing current for a domain, write fewer domains (minimum 3; if you cannot verify 3, write what you verified and say so in the report).
- Never write a concrete solution, the user's employer, or any personal detail. In web requests send no personal data; use generic search terms.

## Honesty rules
- Don't invent 3GPP history, dates, companies, incidents or numbers. Illustrative numbers are labelled 예시. Gauge lengths that aren't real data: "길이는 예시입니다".
- Everything not in the book or a spec you opened is marked as "이 노트의 공학적 해석" (in `p.basis`) or left out.

## Writing style
Korean, `~합니다`, short sentences, everyday words; technical terms in English as in the spec with a short Korean gloss at first use. No hype, no em-dash chains. Concrete over abstract. A table beats a long paragraph. Avoid very long unbroken English tokens in running text.

## SVG
`<figure class="illu"><svg viewBox="0 0 760 H" font-family="Malgun Gothic, sans-serif" font-size="13">…</svg><figcaption>…</figcaption></figure>`. No HTML tags inside `<text>` (tspan only). Text must not overflow boxes or overlap (Korean glyph ≈ 13px at size 13, Latin ≈ 7px). Palette in guide §8. SMIL only, dur 6–10s, repeatCount indefinite; the still frame at t=0 must make sense (dimmed ≥ 0.18). **`keyTimes` must start at 0, end at 1 and have the same count as `values`**, otherwise the browser silently drops the animation. figcaption of a moving figure starts "움직이는 그림: ". Prefix ids with the chapter (`c12m3`). Vary picture types (sequence chart, timeline, map, bitmap, stack), at least one signalling sequence chart per chapter.

## Checks before reporting (all must pass)
1. `node _work/check-page.mjs radio/chNN-name.html` → ok.
2. `node _work/check-links.mjs radio/chNN-name.html` (links to chapters not yet written by the parallel agents may fail: list them in the report).
3. `node _work/check-anim.mjs study/radio/chNN-name.html` → bad 0.
4. `node _work/check-quotes.mjs radio/chNN-name.html`; `node _work/check-bookpages.js` if it covers your page (read its header).
5. `node _work/mobile-check.mjs 390 chNN-name` → ok (rerun once if it crashes on a port).
6. LOOK at every figure: `bash _work/render.sh radio/chNN-name.html light 60000` → `_work/render/radio-chNN-name_light_pN.png`; Read the slices. 🤔/⚖️/💡 blocks are folded by default (theme.js) — to see their figures use a temp page `study/radio/_figsNN.html` containing just the figures (delete that one file by exact name afterwards), or `node _work/neteng/nshot.mjs radio/chNN-name.html <new empty output dir in your scratch area>` if it works for radio pages. Fix overlap/clipping, re-look. Look at one or two slices in dark mode.

## Hard limits
- Work only on: your page, `_work/book_text/main_chNN.txt`, `_work/patent/ideas-NN.mjs`, `_work/patent/sources-NN.mjs`, new spec files under `specs/`, your own temp files. Do not edit style.css, theme.js, index pages, the guide, other chapters, or shared tools.
- No git commands that change anything (no add/commit/push). No spawning agents.
- Never upload book or spec content anywhere. Nothing personal to outside services.
- Do not use headless Chrome with `--allow-file-access-from-files`, do not render local PDFs through pdf.js or a CDN, do not fetch YouTube captions or use spoofed API clients. Do not delete with wildcards; remove only files you created, by exact name.
- If a tool is denied, do not work around it; note it in the report.

## Report (short, plain, in Korean or English)
File and size (units, counts of why/trade/svg/quiz/patent domains); check results; specs downloaded (file names); book ↔ spec mismatches found (book page, spec clause) — the user reads this list; things marked 확인하지 못함; figures you could not look at; anything else unverified.
