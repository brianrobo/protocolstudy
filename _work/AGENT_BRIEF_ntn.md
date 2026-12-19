# Brief: writing one NTN (Non-Terrestrial Networks) study page (Korean)

Repo: D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer (ROOT). Windows, Git Bash, node v24, pdftotext, headless Chrome. No Python. The shell's working directory drifts: start every Bash command with `cd "D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer" && …`.

Reader: one Korean telecom engineer (knows LTE radio protocols well; this site already has finished notes on LTE radio protocols, Idle mode, LTE security, network engineering). They learn fastest from everyday analogies and moving pictures, want to know WHY each mechanism exists, and insist that every claim is checked against 3GPP spec text. There is NO textbook for this track: **the specs are the textbook**. "Why it is a problem" is read from the study reports (TR 38.811 Rel-15, TR 38.821 Rel-16), "what was decided" from the specifications (TS 38.300 v19.4.0 §16.14 and the stage-3 specs).

## The ten units (one page each; ten agents write them in parallel)

| Unit | File (study/ntn/) | Title | Main sources |
|---|---|---|---|
| 1 | u01-overview.html | NTN이란 무엇인가 | TR 38.811 §4, TR 38.821 §4, TS 38.300 §16.14.1 |
| 2 | u02-architecture.html | 구조: 위성은 중계기인가 기지국인가 | TR 38.821 §5, TS 38.300 §16.14.1 (+ regenerative payload text in v19) |
| 3 | u03-channel.html | 위성 채널: 긴 지연과 큰 도플러 | TR 38.811 §5.3, §6; TR 38.821 §6.1 |
| 4 | u04-timing.html | 타이밍과 동기 | TS 38.300 §16.14.2, TS 38.213 (TA formula, K_offset), TS 38.211 if needed, TS 38.331 (NTN-Config, SIB19), TR 38.821 §6.2–§6.3 |
| 5 | u05-rach-mac.html | Random Access와 MAC 타이머 | TR 38.821 §7.2.1, TS 38.321 (ra-ResponseWindow / ra-ContentionResolutionTimer offset, DRX HARQ RTT, sr-ProhibitTimer, TA reporting) |
| 6 | u06-harq-rlc-pdcp.html | HARQ · RLC · PDCP | TR 38.821 §6.4, §7.2.2–§7.2.4, TS 38.321 (HARQ feedback disabling, 32 processes), TS 38.322, 38.323, 38.331 |
| 7 | u07-idle-mobility.html | Idle / Inactive 이동성과 Paging | TS 38.300 §16.14.3.1, TR 38.821 §7.3.1, §7.3.3, §7.4, TS 38.304 (NTN parts), TS 38.331 SIB19 |
| 8 | u08-connected-mobility.html | Connected 이동성 | TS 38.300 §16.14.3.2–§16.14.3.3, TR 38.821 §7.3.2, TS 38.331 (CHO time/location events, satellite switch with resync, SMTC) |
| 9 | u09-network-procedures.html | 망 쪽 절차 | TS 38.300 §16.14.4 onward (feeder link switchover, NG-RAN signalling, AMF selection, UE location reporting/verification, coverage enhancements), TS 23.501 NTN parts |
| 10 | u10-iot-rf-releases.html | IoT NTN · RF · Release별 정리 | TS 36.300 v19.2.0 §4.12, §10.2.7, §23.21, Annex P; TS 38.101-5; release-by-release summary (Rel-15 study → Rel-19) only from text you opened |

First read `study/ntn/index.html`: its card for your unit lists the subtopics you must cover. Read your source clauses completely before writing; then split your unit into 5–9 sections of your own (ids `s1`, `s2`, … as in the Idle track).

## Read first
1. `_work/STUDY_GUIDE.md` §4 (links), §8 (SVG), §9 (rendering), §14 (Idle track = the model for a spec-as-textbook track), §15 (NTN), §16 (🤔), §18 (⚖️).
2. `study/idle/u04-cell-selection.html` — the exemplar for structure and markup (head, toc, header, legend, block spec with sentence-by-sentence explanation, why/trade blocks, analogy with SVG, ref, summary, quiz, pager). Use the NTN track's names instead: home link `<a class="home" href="index.html">← NTN 목차</a>`, title `단원 N 제목 — NTN 학습 노트`, kicker `UNIT N · <sources>`.
3. Sources. Text files are in `specs/_text/`: `tr_38821-g20.txt`, `tr_38811-f40.txt` (no PDF exists for the two TRs: cite as "TR 38.821 v16.2.0 §7.2.1" without link and without page numbers), `ts_138300v190400p.txt` (§16.14 = PDF p.233–244), `ts_138213v190500p.txt`, `ts_138321v190400p.txt`, `ts_138331v190400p.txt`, `ts_138304v190300p.txt`, `ts_138322…`, `ts_138323…`, `ts_13810105v190600p.txt`, `ts_136300v190200p.txt`, `ts_123501v190900p.txt`, `ts_124501v190800p.txt`. `source _work/spec.sh` → `hd FILE REGEX`, `show FILE REGEX N`, `pg FILE LINE` (= `#page=`). TS links: `../../specs/5G/ts_138300v190400p.pdf#page=N` (4G specs under `../../specs/4G/`; use the exact existing file name; theme.js turns these into ETSI URLs online).
   Missing specs (e.g. 38.211, 38.214, 38.133, 38.306, 38.413, 38.423, 38.305, 23.502 exists): download from ETSI (latest v19 where it exists) per guide §5 step 3. Other agents download in parallel: `ls` first; download to a name ending `.part-uNN`, `mv` when complete, check the size (16 bytes = error 522, retry), then `pdftotext -layout` into `specs/_text/`. Only ETSI/3GPP public servers. Report downloads.

## Page structure
Per section (h2 `<h2 id="sK"><span class="num">N.K</span>제목</h2>`), in this order:
1. 📜 `block spec` — the main block. Verbatim English quote(s) in `blockquote.spec-quote` + `span.cite` (spec, version, clause, PDF page link for TS; clause only for TR), then a sentence-by-sentence explanation in Korean: what each condition/variable means, the if/else structure, a worked numeric example where possible (e.g. one-way delay for 600 km LEO vs 35,786 km GEO; Doppler in ppm × carrier; TA from ephemeris; K_offset; timer offsets; cell dwell time for a moving beam). Mark TR content clearly as "연구 단계의 후보" and state from the TS whether it was adopted (`<span class="check ok">규격에 채택됨</span>` with the TS clause, `<span class="check diff">다르게 채택됨</span>`, `<span class="check new">TR에만 있음 / 규격에서 못 찾음</span>`). Never claim adoption without locating the TS text.
2. 🤔 `block why` (guide §16) — concrete question, "이것이 없다면", ONE `figure.illu` SVG (animated where time/motion matters — satellites move, signals take time, so most should be animated), `ul.think` 2 questions, `p.basis` separating spec/TR statements from "이 노트의 공학적 해석".
3. ⚖️ `block trade` (guide §18) — in at least half of the sections; "맞바꾼 방법" links to one technique section of `../neteng/ch06-system-design.html#s6-N` (s6-4 multiplexing, s6-5 pipelining/batching, s6-6 locality/common case, s6-7 hierarchy, s6-8 binding/indirection, s6-9 randomization, s6-10 soft state, s6-11 hysteresis, s6-12 data/control 분리, s6-13 extensibility). Copy markup from the exemplar.
4. 🏠 `block analogy` — the TRACK-WIDE theme (same in all ten units): **하늘을 도는 비행선 우체국**. 비행선 = 위성(중계만 하는 비행선 = transparent, 창구 직원이 탄 비행선 = regenerative), 지상 본부 = NTN Gateway, 본부와 비행선 사이 = feeder link, 비행선과 마을 사이 = service link, 마을 사람 = UE, 항로표 = ephemeris, 비행선이 비추는 탐조등 자리 = beam/cell, 소리·깃발 신호가 늦게 닿음 = propagation delay, 지나가며 음이 변함 = Doppler. Extend it for your unit; give the mapping (analogy ↔ real term) and "비유가 깨지는 곳". SVG scene per block.
5. 📖 `block book` with tag "📖 지상망(LTE/NR)에서는 어땠나" — what terrestrial LTE/NR does for the same thing and what NTN changed, with links into the finished notes where the anchor really exists and the page really says it (grep first): radio `../radio/ch02-idle-mode.html`, `ch03-rrc.html`, `ch04-pdcp.html`, `ch05-rlc.html`, `ch06-mac.html`, `ch13-relay.html`; idle `../idle/uNN-….html`; security; neteng. Link classes `a.xlink.to-radio|to-idle|to-security|to-neteng`. Reference books in `_work/book_text/ref*.txt` rarely mention satellites; use them only if grep finds something real.
6. 📚 `block ref` — related specs (stage-3 fields: ASN.1 in `pre.asn`, timers, capability bits), what TR 38.821 discussed vs what the TS adopted, and release notes (which release introduced it) ONLY when the spec text itself tells you (e.g. ASN.1 suffix `-r17`, `-r18`, `-r19`). Links to other NTN units by file name from the table above (e.g. `<a class="xlink to-ntn" href="u04-timing.html">🛰️ 단원 4</a>`; link to the page, not to anchors inside pages that are still being written).
End of page: `<h2 id="summary">` with `div.key` one-paragraph summary and 7 `details.quiz` (answers cite section and spec clause), then `div.pager`: prev = previous unit file (unit 1: `index.html` "← NTN 목차"), next = next unit file (unit 10: `<span class="src">마지막 단원입니다</span>`).
Legend chips on your page: `l-spec` 📜 ① spec 원문과 풀이 · `l-why` 🤔 왜 이렇게 만들었을까 · `l-trade` ⚖️ 무엇이 모자라서 무엇을 내줬나 · `l-analogy` 🏠 ② 일상 비유 · `l-book` 📖 ③ 지상망에서는 어땠나 · `l-ref` 📚 ④ 관련 spec · Release별 변화.
Stay inside your unit's scope; where a neighbouring unit owns a topic, give one sentence and a link.

## Honesty rules
- Don't invent 3GPP history, dates, meeting decisions, companies, satellite operators' deployments or numbers. Numbers come from the TR/TS text (cite the clause/table) or from your own arithmetic, labelled "이 노트의 계산" with the inputs shown. Illustrative values are labelled 예시; gauge lengths that aren't data: "길이는 예시입니다".
- TR tables extracted to text may be scrambled; if you cannot read a value reliably, say "확인하지 못함". Spec figures cannot be viewed on this PC (no pdftoppm); redraw from the text and say so.
- Everything not in a spec/TR you opened is "이 노트의 공학적 해석" or left out. Write "확인하지 못함" for what you could not check.

## Writing style
Korean, `~합니다`, short sentences, everyday words; technical terms in English as in the spec with a short Korean gloss at first use. No hype, no em-dash chains. Concrete over abstract. A table beats a long paragraph. Avoid very long unbroken English tokens in running text.

## SVG
`<figure class="illu"><svg viewBox="0 0 760 H" font-family="Malgun Gothic, sans-serif" font-size="13">…</svg><figcaption>…</figcaption></figure>`. No HTML tags inside `<text>` (tspan only). Text must not overflow boxes or overlap (Korean glyph ≈ 13px at size 13, Latin ≈ 7px). Palette in guide §8 (the track colour is 자주 `#b0457a` / light `#fbeef4`). SMIL only, dur 6–10s, repeatCount indefinite; the still frame at t=0 must make sense (dimmed ≥ 0.18). **`keyTimes` must start at 0, end at 1 and have the same count as `values`**, otherwise the browser silently drops the animation. figcaption of a moving figure starts "움직이는 그림: ". Prefix ids with the unit (`n04m3`). Vary picture types (orbit geometry, timeline, sequence chart, map with moving beams, stack diagram); at least one timing or sequence chart per unit.

## Checks before reporting (all must pass)
1. `node _work/check-page.mjs ntn/uNN-name.html` → ok (links to units not yet written by the parallel agents may fail: list them).
2. `node _work/check-links.mjs ntn/uNN-name.html`.
3. `node _work/check-anim.mjs study/ntn/uNN-name.html` → bad 0.
4. `node _work/check-quotes.mjs ntn/uNN-name.html` (it checks quotes that carry a PDF page link; each NOT FOUND must be a layout artifact you compared by eye). For TR quotes (no PDF) verify by grep on the text file yourself.
5. `node _work/mobile-check.mjs 390 uNN-name` → ok (rerun once if it crashes on a port).
6. LOOK at every figure: `node _work/neteng/nshot.mjs ntn/uNN-name.html <new empty dir in your scratch area>` captures each figure with folded blocks opened (Read the PNGs), or `bash _work/render.sh ntn/uNN-name.html light 60000` → `_work/render/ntn-uNN-name_light_pN.png`. Fix overlap/clipping and look again. Look at a few in dark mode.

## Hard limits
- Work only on: your page, new spec files under `specs/`, your own temp files (scratch area; if you need a temp page in study/ntn/ name it `_figsNN.html` and delete that one file by exact name afterwards). Do not edit style.css, theme.js, index pages, the guide, other units, or shared tools.
- No git commands that change anything. No spawning agents.
- Never upload spec/TR content anywhere. Nothing personal to outside services; generic client names only.
- Do not use headless Chrome with `--allow-file-access-from-files`, do not render local PDFs through pdf.js or a CDN. Do not delete with wildcards; remove only files you created, by exact name.
- If a tool is denied, do not work around it; note it in the report.

## Report (short, plain)
File and size (sections, counts of spec/why/trade/analogy/svg/quiz); check results; specs downloaded; **TR candidate vs TS outcome** differences found (the user reads this list); things marked 확인하지 못함; figures not looked at; links to other units that you wrote by file name; anything else unverified.
