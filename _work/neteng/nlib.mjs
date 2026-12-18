// 네트워크 공학(Keshav) 장을 조립하는 도우미. 장마다 setup({...})을 먼저 부릅니다.
export const C = { b: '#2f6fb3', o: '#c27a12', g: '#2e8b57', p: '#7a4bb5', r: '#c0392b', k: '#5f6670', n: '#23272e', z: '#9aa3ad' };
const F = { b: '#eef4fb', o: '#fdf5e7', g: '#edf7f1', p: '#f4effb', r: '#fde8e4', k: '#f4f6f9', z: '#f4f6f9' };
export const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.w ? ' font-weight="700"' : ''} font-size="${o.s || 12.5}" fill="${C[o.c] || C.n}">${s}${o.x || ''}</text>`;
export const M = (x, y, s, o = {}) => T(x, y, s, { a: 'middle', ...o });
export const B = (x, y, w, h, c, lines = [], o = {}) => { const L = [].concat(lines), y0 = y + h / 2 + 4.5 - (L.length - 1) * 8.5; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${o.f || F[c]}" stroke="${C[c]}"${o.d ? ' stroke-dasharray="5 4"' : ''}/>` + L.map((s, i) => M(x + w / 2, y0 + i * 17, s, { c: i ? 'n' : c, w: !i, s: o.s })).join(''); };
export const R = (x, y, w, h, c, extra = '', op = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C[c]}" opacity="${op}">${extra}</rect>`;
export const A = (x1, y1, x2, y2, c = 'k', dash = 0) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, t) => `${(x2 - d * Math.cos(a + t)).toFixed(1)},${(y2 - d * Math.sin(a + t)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C[c]}" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/><polygon points="${x2},${y2} ${p(9, .45)} ${p(9, -.45)}" fill="${C[c]}"/>`; };
// keyTimes는 0에서 시작해 1로 끝나야 브라우저가 움직임을 돌립니다. 어긋나면 양 끝을 채워 고칩니다.
const fixKT = (values, kt) => {
  if (!kt) return [values, kt];
  let k = String(kt).split(';').map(x => Math.min(1, Math.max(0, Math.round(Number(x) * 10000) / 10000)));
  let v = String(values).split(';');
  if (k.length !== v.length) return [values, kt];
  if (k[0] > 0) { k.unshift(0); v.unshift(v[0]); }
  if (k[k.length - 1] < 1) { k.push(1); v.push(v[v.length - 1]); }
  return [v.join(';'), k.join(';')];
};
export const an = (attr, values, dur = 8, kt = '') => { [values, kt] = fixKT(values, kt); return `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" values="${values}"${kt ? ` keyTimes="${kt}"` : ''}/>`; };
export const dot = (c, xs, ys, dur = 8, kt = '', r = 6) => `<circle cx="${xs.split(';')[0]}" cy="${ys.split(';')[0]}" r="${r}" fill="${C[c]}">${xs.includes(';') ? an('cx', xs, dur, kt) : ''}${ys.includes(';') ? an('cy', ys, dur, kt) : ''}</circle>`;
export const fig = (h, body, cap, mov = false) => `<figure class="illu">
<svg viewBox="0 0 760 ${h}" font-family="Malgun Gothic, sans-serif" font-size="13">
${[].concat(body).join('\n')}
</svg>
<figcaption>${mov ? '움직이는 그림: ' : ''}${cap}</figcaption>
</figure>`;


let CH = {};
// setup({ folder: 'routing', emoji: '🚦', kurose: 5, sk: 'Ch.7' })
export const setup = o => { CH = o; };
const PDF = () => `https://www.cs.cornell.edu/skeshav/book/slides/${CH.folder}/${CH.folder}.pdf`;
export const sd = (n, label) => `<a href="${PDF()}#page=${n}">${label || '슬라이드 ' + n}</a>`;
export const book = (n, label, html) => `<div class="block book"><span class="tag">📖 슬라이드 내용 · ${sd(n, label)}</span>\n${html}\n</div>\n`;
export const ana = (t, html) => `<div class="block analogy"><span class="tag">${CH.emoji} 일상 비유 — ${t}</span>\n${html}\n</div>\n`;
export const lte = (items) => `<div class="block ref"><span class="tag">📚 LTE에서는 이렇게 쓰였다</span>\n<ul>\n${items.map(s => '  <li>' + s + '</li>').join('\n')}\n</ul>\n</div>\n`;
export const note = s => `<p class="src"><b>이 노트의 풀이</b>: ${s}</p>`;
// 🎬 강의로 보기. k = Kurose 항목 [[절, 제목, [영상 id...], 한 줄]], m = MIT 6.033 항목 [[강 번호, 제목, 영상 id, 교재 절, 교재 PDF 쪽, 한 줄]]
const KS = sec => `https://gaia.cs.umass.edu/kurose_ross/videos/${sec.split('.')[0]}/`;
export const SK = 'https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf';
export const skp = (p, label) => `<a href="${SK}#page=${p + 32}">${label || '교재 p.7–' + p}</a>`;
export const video = (o) => `<div class="block video"><span class="tag">🎬 강의로 보기 — ${o.t}</span>
<ul class="lec">
${(o.k || []).map(([sec, title, ids, one]) => `  <li><span class="who">Kurose ${sec}</span><b>${title}</b> · ${ids.length ? ids.map((id, i) => `<a href="https://youtu.be/${id}" target="_blank" rel="noopener">영상${ids.length > 1 ? ' ' + (i + 1) : ''}</a>`).join(' · ') : '영상 없음'} · <a href="${KS(sec)}" target="_blank" rel="noopener">슬라이드</a><br>${one}</li>`).join('\n')}
${(o.m || []).map(([lec, title, id, sec, p, one]) => `  <li><span class="who">MIT 6.033 ${lec}강</span><b>${title}</b> · <a href="https://youtu.be/${id}" target="_blank" rel="noopener">영상</a>${sec ? ` · 읽을거리 ${skp(p, '교재 ' + sec)}` : ''}<br>${one}</li>`).join('\n')}
</ul>
${o.h || ''}
<p class="basis"><b>근거</b>: ${o.basis}</p>
</div>\n`;
export const novideo = s => `<div class="block video"><span class="tag">🎬 강의로 보기</span>\n<p>${s}</p>\n</div>\n`;
export const why = (o) => `<div class="block why"><span class="tag">🤔 왜 이렇게 만들었을까 — ${o.t}</span>
<p class="q">Q. ${o.q}</p>
${o.h}
${o.fig}
<ul class="think">
${o.think.map(s => `  <li>${s}</li>`).join('\n')}
</ul>
<p class="basis"><b>근거</b>: ${o.basis}</p>
</div>\n`;
const NE = { 2: '자원과 제약', 3: 'Bottleneck', 4: 'Statistical Multiplexing', 5: 'Batching', 6: 'Common Case', 7: 'Hierarchy', 8: 'Indirection', 9: 'Randomization', 10: 'Soft State', 11: 'Hysteresis', 12: 'Data와 Control의 분리', 13: 'Extensibility' };
export const trade = (o) => `<div class="block trade"><span class="tag">⚖️ 무엇이 모자라서 무엇을 내줬나 — ${o.t}</span>
<div class="swap">
  <div class="lack"><b>모자란 것 (bottleneck)</b>${o.lack}</div>
  <div class="spare"><b>남는 것</b>${o.spare}</div>
  <div class="tech"><b>맞바꾼 방법</b>${o.tech} <a class="xlink to-neteng" href="ch06-system-design.html#s6-${o.ne}">🧭 6.${o.ne}절 ${NE[o.ne]}</a></div>
  <div class="paid"><b>치른 값 → 새 bottleneck</b>${o.paid}</div>
</div>
<div class="gauge">
${o.g.map(([k, s, a, b]) => `  <div class="${k}"><span>${s}</span><div class="g"><i style="--from:${a}%;--to:${b}%"></i></div></div>`).join('\n')}
</div>
<p class="gauge-note">움직이는 막대: ${o.note}</p>
<p>${o.h}</p>
<p class="basis"><b>근거</b>: ${o.basis}</p>
</div>\n`;
export const h2 = (id, n, t) => `\n<!-- ============================ ${n} ============================ -->\n<h2 id="${id}"><span class="num">${n}</span>${t}</h2>\n\n`;

// 신호 순서 그림: actors=[[이름,색]], steps=[[from,to,글자,색,점선?]] (from===to면 그 자리에서 하는 일)
export const seq = (title, actors, steps, cap, o = {}) => {
  const n = actors.length, L = o.left ?? 60, W = 760 - 2 * L, X = actors.map((_, i) => L + W * i / (n - 1)), y0 = 66, dy = o.dy || 36, H = y0 + steps.length * dy + 22;
  const b = [T(20, 20, title, { w: 1 })];
  X.forEach((x, i) => { b.push('<line x1="' + x + '" y1="56" x2="' + x + '" y2="' + (H - 10) + '" stroke="#9aa3ad" stroke-width="1.3" stroke-dasharray="3 4"/>'); const w = o.w || 84; b.push(B(x - w / 2, 30, w, 28, actors[i][1], actors[i][0], { s: 12 })); });
  const xs = [], ys = [], kt = [], m = steps.length;
  steps.forEach(([f, t, s, c, d], k) => { const y = y0 + 24 + k * dy;
    if (f === t) { const w = s.length * 10.5 + 20, x = Math.max(8, Math.min(752 - w, X[f] - w / 2)); b.push(B(x, y - 17, w, 22, c, s, { s: 11.5, rx: 5 })); }
    else { const p = X[f] < X[t] ? 1 : -1; b.push(A(X[f] + 2 * p, y, X[t] - 2 * p, y, c, d)); b.push(M((X[f] + X[t]) / 2, y - 6, s, { s: 11.5, c })); }
    xs.push(X[f], X[t]); ys.push(y, y); kt.push((k / m).toFixed(3), ((k + .72) / m).toFixed(3)); });
  xs.push(xs.at(-1)); ys.push(ys.at(-1)); kt.push('1');
  b.push(dot('r', xs.join(';'), ys.join(';'), o.dur || Math.max(8, m * 1.4), kt.join(';'), 5));
  return fig(H, b, cap, true);
};
