# Brief: add ⚖️ trade-off blocks to existing Korean LTE study pages

Repo ROOT: D:/___AB_Protocol_EBook/2023_PDCP_but_very_good_each_layer (Windows, Git Bash, node, no Python). Pages are already published; you only ADD to them.
Reader: one Korean telecom engineer. They asked to see each concept from the System Design angle of Keshav ch.6 ("모자란 것을 남는 것으로 바꾸는 기술"): what was scarce / the bottleneck, what was plentiful, how they were exchanged, what it cost.

Read first: `_work/STUDY_GUIDE.md` §18; as examples 3–4 `block trade` blocks in `study/security/ch09-mobility.html` and `study/security/ch10-algorithms.html`; `study/neteng/ch06-system-design.html` headings and gist of each technique; then your page(s) completely.

What to add
- One `<div class="block trade">` directly AFTER the section's `block why` (outside it, before the analogy). Markup exactly as in the examples: span.tag "⚖️ 무엇이 모자라서 무엇을 내줬나 — 짧은 제목", div.swap (lack / spare / tech / paid), div.gauge (2–3 bars with --from/--to), p.gauge-note, 2–4 sentences, p.basis. CSS exists; add none.
- In at least half of the why-blocks, where a real exchange of resources exists (bandwidth, latency, battery, round trips, memory, processing, signalling, core load, complexity, flexibility, accuracy...). Skip where forced; don't repeat the same swap in two sections of a page (link to the earlier one instead).
- Don't restate the why-block: it answers "why"; this one names the scarce resource, the exchange and the NEW bottleneck. The "paid" cell should say where the bottleneck moved and, if the page/track covers the remedy, point to that section.
- "맞바꾼 방법" cell has one link to the fitting technique: `<a class="xlink to-neteng" href="../neteng/ch06-system-design.html#s6-N">🧭 6.N절 …</a>`: s6-2 자원, s6-3 bottleneck, s6-4 multiplexing, s6-5 pipelining/batching, s6-6 locality/common case, s6-7 hierarchy, s6-8 binding/indirection, s6-9 randomization, s6-10 soft state, s6-11 hysteresis, s6-12 data/control, s6-13 extensibility. Use different ones as appropriate; pick the truly matching one.
- Numbers: use real numbers when the page, book or spec gives them (e.g. header sizes, timers) and cite section/clause; otherwise say "길이는 예시입니다". Bars: from = before the exchange, to = after; directions must agree with the text (scarce cost falls, spent resource rises, new cost rises).
- p.basis separates what the book (page) / spec (clause) states from "이 노트의 공학적 해석". Every fact you use must be on the page already or verified by you in `specs/_text` / `_work/book_text` (helpers: `source _work/spec.sh`). No invented history or numbers.
- Korean, `~합니다`, short plain sentences, concrete.
- Add the legend chip after the 🤔 chip in the page header: `<span class="l-trade">⚖️ 무엇이 모자라서 무엇을 내줬나</span>` (if the header has no 🤔 chip, add after the 📖 chip).
- If while doing this you find a factual error on the page, report it; fix only when certain by the spec, and say so.

Check: `node _work/check-page.mjs <track>/<file>` ok; `node _work/mobile-check.mjs 390 <file name part>` ok; look at 3+ of your blocks rendered in light and 1 in dark (`bash _work/render.sh <track>/<file> light 60000`, slices in _work/render; or a temp page with only your blocks, deleted later). Work only on your files. No git, no agents, no outside services. Delete temp files.
Report briefly: per file the list "section: scarce → spent → paid", sections skipped and why (one line), errors found, not verified.
