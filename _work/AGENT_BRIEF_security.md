# Brief: writing one LTE Security study page (Korean)

Repo: D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer (call it ROOT). Windows, Git Bash, node v24, no Python.
Reader: one Korean telecom engineer who studies the book "LTE Security, 2nd ed. (Forsberg, Horn, Moeller, Niemi, 2012)" section by section, on PC and phone. They learn fastest from everyday analogies and (moving) pictures. They also want to know WHY each concept exists, and they insist that every book claim is checked against the 3GPP security specs.

## Read first
1. `_work/STUDY_GUIDE.md` sections 4, 6, 7, 8, 13, 16, 18, 19 (format rules).
2. `study/security/ch10-algorithms.html` — the exemplar: head, toc, header, legend (7 chips), spec table, one 🤔 why block, one ⚖️ trade block. Copy head/toc/legend structure exactly.
3. One section of `study/radio/ch04-pdcp.html` for book/analogy/ref/spec block markup and the ending (map/summary/quiz/pager).
4. The book text of your chapter, completely: `awk 'BEGIN{RS="\f"} NR>=A && NR<=B' _work/book_text/refD_LTE_Security.txt` (record number = PDF page = `#page=`). Visible page = printed page; printed→PDF offset: p.1–27 +17; 29–66 +16; 67–108 +15; 109–173 +14; 175–181 +13; 183–317 +12; after that +11.
   Book link: `../../LTE%20Security,%20Second%20Edition%20by%20Dan%20Forsberg,%20Gunther%20Horn,%20WolfDietrich%20Moeller,%20Valtteri%20Niemi(auth.)%20(z-lib.org).pdf#page=PDF`

## Page
- File `study/security/chNN-name.html`. Title `Ch.N Title — LTE Security 학습 노트`. h2 ids `sN-M`, h3 ids `sN-M-K` (`<h2 id="s7-2"><span class="num">7.2</span>제목</h2>`). Use the book's section numbers. Merge tiny neighbouring subsections into one block set, but every book subsection must be covered and every h3 id that other pages may link to (sN-M-K) must exist (an empty `<span id="s7-4-3"></span>` anchor inside the merged section is fine).
- Order within each section (h2 or h3 unit):
  1. 📖 `block book` — explain the concept in plain Korean (not a translation; do not copy long book passages: copyright. Short phrases only). Tables where clearer. Cite `p.N` links and figure/table numbers.
  2. 🤔 `block why` — question `p.q`, answer with a small table ("이것이 없다면"), ONE animated `figure.illu`, `ul.think` with 2 questions, `p.basis`.
  3. ⚖️ `block trade` — guide §18. In at least half of the units; skip where forced. Vary the resource: bandwidth, latency, HSS load, battery, storage in UE/eNB, trust, round trips, operator effort...
  4. 🏠 `block analogy` — the chapter's single theme, a small SVG scene, mapping (analogy ↔ real term), and where the analogy breaks ("비유가 깨지는 곳").
  5. ⚔️ `block attack` `<span class="tag">⚔️ 공격 → 방어 — …</span>` only where the section is about a threat: table attack / what becomes possible / what stops it / what's left. Conceptual level, defensive; no attack recipes.
  6. 📚 `block ref` — where other notes treat it: existing radio/idle/neteng pages by `<a class="xlink to-radio|to-idle|to-neteng" href="../radio/ch04-pdcp.html#s4-3">📡 …</a>` (check the anchor exists and the page really says it), and other books where easy to find (refA/B/C text files; guide §4 offsets). Omit when nothing useful.
  7. 📜 `block spec` — MANDATORY in every unit.
- End: `<h2 id="map">` (＋) one overview table or figure of the chapter (or comparison 4G ↔ 5G via TS 33.501), `<h2 id="summary">` with `div.key` one-paragraph summary, 7 `details.quiz` with section references, then `div.pager` (prev / next chapter).
- Links to security pages that don't exist yet: `<a class="xlink to-security" data-to="ch09-mobility.html#s9-4">🔐 9.4절 Handover</a>` (no href). Files: ch02-background (ch 1–2), ch03-gsm, ch04-umts, ch05-wlan, ch06-architecture, ch07-aka, ch08-protection, ch09-mobility, ch10-algorithms, ch11-interworking, ch12-volte, ch13-henb, ch14-relay, ch15-mtc, ch16-future. Use data-to also when the target file exists already but you aren't sure of the anchor. Pager links likewise with data-to.

## Spec check (the heart of this track)
- Text files in `specs/_text/*.txt`, PDFs in `specs/2G|3G|4G|5G|all_generations/`. `source _work/spec.sh` then `hd FILE REGEX [N]`, `show FILE REGEX N`, `pg FILE LINE` → page number = `#page=`. Available: 33.401 v10.7/v11.9/v19.2, 33.402 v11.4/v19, 33.102 v11.7/v19.1, 33.501 v19.7, 33.203 v11.2/v19.1, 33.210 v11.4/v19.3, 33.310 v11.2/v19.5, 33.320 v11.6/v19, 33.187 v19, 33.220 v11.5/v19.1, 33.234 v19, 33.328 v11, 23.401 v11.11, 23.272 v11.10, 23.251 v11.6, 43.020 v19, 35.201/202/206 v19, 24.301 v10.15/v19.8, 24.008 v19, 24.501, 36.300 v19, 36.331 v10.22/v19.4, 36.323 v10.3/v19, 38.323, 38.331, 25.331… (`ls specs/_text`). Page links: `../../specs/4G/ts_133401v110900p.pdf#page=N` (check the directory with `ls specs/*/ts_X*`; a few specs, e.g. 33.187, may have their PDF elsewhere).
- Base = the Rel-11 version (the book's baseline); then look at v19 for changes and, where instructive, 5G 33.501.
- Quote English verbatim in `blockquote.spec-quote` with `span.cite` naming spec, version, clause and PDF page link. Then verdict paragraphs: `<span class="check ok">일치</span>`, `<span class="check diff">책에 빠진 디테일</span>` / `책과 spec 값이 다름`, `<span class="check new">그 뒤 바뀜</span>` / `더 알기`, or `<span class="check new">spec에서 못 찾음</span>`. NEVER write 일치 without having located the clause. Say "확인하지 못함" for what you could not check. Write numbers/names as in the spec.
- Run `node _work/check-quotes.mjs security/chNN-name.html`: every NOT FOUND must be a layout artifact (table/list/equation) you looked at by eye; otherwise fix the quote or page number.

## Honesty
- `p.basis` of 🤔 and ⚖️ separates what book (page) / spec (clause) state from "이 노트의 공학적 해석". Don't invent 3GPP history, dates, companies, incidents or numbers. Illustrative numbers are labelled 예시.
- Post-2012 facts (e.g. 5G changes) only if found in the local specs; else leave out.

## Writing style
Korean, `~합니다`, short sentences, everyday words, technical terms in English as in spec with a short Korean explanation at first use. No em-dash chains, no hype. Concrete over abstract. Don't cram; a table beats a long paragraph.

## SVG
`<figure class="illu"><svg viewBox="0 0 760 H" font-family="Malgun Gothic, sans-serif" font-size="13">…</svg><figcaption>…</figcaption></figure>`, H 180–280. No HTML tags inside `<text>` (tspan only). Text must not overflow boxes or overlap (Korean glyph ≈ 13px at font-size 13, Latin ≈ 7px): leave margin. Palette: blue #2f6fb3/#eef4fb, orange #c27a12/#fdf5e7, green #2e8b57/#edf7f1, purple #7a4bb5/#f4effb, red #c0392b/#fde8e4, gray #5f6670/#9aa3ad, ink #1f2328. SMIL only (`<animate>`, `<animateTransform>`, `<animateMotion>`), dur 6–10s, repeatCount indefinite, the still frame at t=0 must already make sense (dimmed ≥0.18). figcaption of a moving figure starts "움직이는 그림: ". Ids prefixed with the chapter (`s7m1`). Vary picture types (sequence chart, key tree, timeline, map, scale), don't repeat one template.

## Check before reporting
1. `node _work/check-page.mjs security/chNN-name.html` → ok (pending links fine).
2. `node _work/mobile-check.mjs 390 chNN-name` → ok.
3. Render and LOOK at every figure: `bash _work/render.sh security/chNN-name.html light 60000` → `_work/render/security-chNN-name_light_pN.png` (2400px slices). Fix overlap/clipping and re-look. If white rectangles appear in a very tall page, view the figures via a temp page `study/security/_figsNN.html` and delete it afterwards. Look at one or two slices in dark mode.
4. check-quotes as above.
Work only on your own file(s). No git. Don't edit style.css, index, hub, guide or other chapters. Don't spawn agents. Don't send anything to outside services. Delete your temp files.

## Report (short, plain)
File; units written; book ↔ spec mismatches found (book page, spec clause); things marked 확인하지 못함; book facts which radio/idle pages should link to (anchor pairs); anything not verified (e.g. animations only seen as still frames).
