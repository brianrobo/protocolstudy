// node _work/neteng/mark-done.mjs <장 번호> <html 파일명> <done 목록 "6,7,8"> <memory dir> "<가이드에 넣을 진행 줄>"
import { readFileSync, writeFileSync } from 'node:fs';
const [n, file, doneCsv, M, line] = process.argv.slice(2);
const done = doneCsv.split(',').map(Number);
const ed = (f, fn) => { const s = readFileSync(f, 'utf8'); const t = fn(s); if (s === t) console.log('UNCHANGED', f); writeFileSync(f, t); };
ed('study/neteng/index.html', s => s.replace(new RegExp(`<div class="ch"><span class="badge">예정</span>(<div class="n">${n}장 · .*?)</div>(\\r?\\n)`), (m, a, nl) => `<a class="ch ready" href="${file}"><span class="badge">작성됨</span>${a}</a>${nl}`));
const list = done.map(d => d + '장').join(', ');
ed('study/index.html', s => s.replace(/(<div class="bar"><i style="width:)\d+(%"><\/i><\/div>\s*<div class="pg">)\d+ \/ 16장 작성됨 · (?=\d+장, )[^<]*/, `$1${Math.round(done.length / 16 * 100)}$2${done.length} / 16장 작성됨 · ${list}`));
ed('_work/STUDY_GUIDE.md', s => s.replace(/(\| 🧭 네트워크 공학 \|[^\n]*\| )[^|\n]*완료 \(\d+ \/ 16\)( \|)/, `$1${list} 완료 (${done.length} / 16)$2`).replace(/((?:- 진행\([^\n]*\n)+)(?![\s\S]*- 진행\(2026-12-1[89]\): \*\*\d+장)/, m => m) + '');
ed('_work/STUDY_GUIDE.md', s => { const i = s.lastIndexOf('\n- 진행(2026-12-18): **'); const j = s.indexOf('\n', i + 1); return s.slice(0, j + 1) + line + '\n' + s.slice(j + 1); });
const mem = 'ch' + done.map(d => String(d).padStart(2, '0')).join(', ').replace(/^(\d+)/, '$1');
for (const f of [M + '/lte-study-site-plan.md', M + '/MEMORY.md']) ed(f, s => s.replace(/ch06(, \d\d)+ done/g, mem + ' done').replace(/Keshav network engineering ch06(, \d\d)+ done/g, 'Keshav network engineering ' + mem + ' done'));
