// 무선 프로토콜 각 장 끝에 "💡 특허로 파고들 만한 도메인"을 넣습니다:  node _work/add-patent-ideas.mjs
// 내용은 _work/patent/ideas-*.mjs, 근거 링크는 sources.mjs. 다시 돌리면 같은 자리를 새 내용으로 바꿉니다.
// 규칙(STUDY_GUIDE §21): 공개된 사실과 열린 질문만. 해결책은 쓰지 않습니다(공개 사이트라 신규성을 잃음).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { SRC } from './patent/sources.mjs';
import { A } from './patent/ideas-1-3.mjs';
import { B } from './patent/ideas-4-6.mjs';
import { D } from './patent/ideas-7.mjs';
import { E } from './patent/ideas-8.mjs';
import { G } from './patent/ideas-9.mjs';
// 10장부터는 장마다 ideas-NN.mjs(export const P)와 sources-NN.mjs(export const SRC)를 둡니다. 있으면 읽습니다.
// node _work/add-patent-ideas.mjs ch10-pws 처럼 페이지 이름을 주면 그 페이지만 고칩니다.
const X = {}, ONLY = process.argv[2];
for (const n of [10, 11, 12, 13, 14, 15, 16]) {
  const d = import.meta.dirname.replace(/\\/g, '/') + '/patent/';
  if (existsSync(d + `sources-${n}.mjs`)) Object.assign(SRC, (await import(`./patent/sources-${n}.mjs`)).SRC);
  if (existsSync(d + `ideas-${n}.mjs`)) Object.assign(X, (await import(`./patent/ideas-${n}.mjs`)).P);
}
const root = import.meta.dirname.replace(/\\/g, '/') + '/../study/radio/';
const BEG = '<!-- ==== patent ideas (add-patent-ideas.mjs) ==== -->', END = '<!-- ==== /patent ideas ==== -->';
const no = '①②③④⑤';
const bare = s => s.replace(/<[^>]+>/g, '').replace(/&/g, '&amp;');
const COL = ['#2f6fb3', '#2e8b57', '#c27a12', '#7a4bb5', '#b0457a'];

const timeline = `<figure class="illu">
<svg viewBox="0 0 760 190" font-family="Malgun Gothic, sans-serif" font-size="13">
  <line x1="40" y1="92" x2="730" y2="92" stroke="#9aa1ab" stroke-width="2"/>
  <rect x="40" y="76" width="300" height="32" rx="8" fill="#fdf3e3" stroke="#c27a12"/>
  <text x="190" y="97" text-anchor="middle" font-weight="700" fill="#9a5b06">RAN2의 6G 연구 (Rel-20)</text>
  <rect x="350" y="76" width="290" height="32" rx="8" fill="#eef4fb" stroke="#2f6fb3"/>
  <text x="495" y="97" text-anchor="middle" font-weight="700" fill="#2f6fb3">6G 규격 작성 (Rel-21)</text>
  <text x="40" y="130" font-size="12" fill="#5f6670">2025 4분기</text>
  <text x="340" y="130" text-anchor="middle" font-size="12" fill="#5f6670">2027-06 연구 끝</text>
  <text x="640" y="130" text-anchor="middle" font-size="12" fill="#5f6670">2028-12 Stage-3 동결</text>
  <line x1="246" y1="46" x2="246" y2="112" stroke="#c0392b" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="246" y="38" text-anchor="middle" font-weight="700" fill="#c0392b">지금 (2026-12)</text>
  <circle cx="40" cy="66" r="5" fill="#c0392b"><animate attributeName="cx" dur="6s" repeatCount="indefinite" values="40;246;246" keyTimes="0;0.6;1"/></circle>
  <text x="380" y="168" text-anchor="middle" font-size="12.5" fill="#23272e">질문은 정해졌는데 답은 안 정해진 때입니다. FFS(For Further Study)라고 적힌 곳이 그 자리입니다</text>
</svg>
<figcaption>막대의 시작과 끝은 3GPP Highlights 13호(2026-12)의 일정입니다.</figcaption>
</figure>`;

function map(ch, list) {
  const H = 46, top = 46, h = top + list.length * H + 26;
  const rows = list.map((d, i) => {
    const y = top + i * H, c = COL[i], cy = y + 16;
    return `  <rect x="20" y="${y}" width="96" height="32" rx="8" fill="#ffffff" stroke="${c}"/><text x="68" y="${cy + 5}" text-anchor="middle" font-weight="700" fill="${c}">${d.s[1]}</text>
  <line x1="116" y1="${cy}" x2="196" y2="${cy}" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/>
  <circle cx="116" cy="${cy}" r="5" fill="${c}"><animate attributeName="cx" dur="3s" begin="${(i * 0.5).toFixed(1)}s" repeatCount="indefinite" values="116;196;196" keyTimes="0;0.6;1"/></circle>
  <rect x="200" y="${y}" width="540" height="32" rx="8" fill="#f7f7f4" stroke="${c}"/><text x="214" y="${cy + 5}" fill="#23272e">${no[i]} ${bare(d.t)}</text>`;
  }).join('\n');
  return `<figure class="illu">
<svg viewBox="0 0 760 ${h}" font-family="Malgun Gothic, sans-serif" font-size="13">
  <text x="68" y="28" text-anchor="middle" font-size="12" fill="#5f6670">배운 절</text>
  <text x="470" y="28" text-anchor="middle" font-size="12" fill="#5f6670">지금 열려 있는 문제</text>
${rows}
</svg>
<figcaption>${ch}장에서 배운 것이 어느 문제로 이어지는지</figcaption>
</figure>`;
}

function block(d, i, pick) {
  const src = d.src.map(k => { if (!SRC[k]) throw Error('근거 없음: ' + k); return `<a href="${SRC[k][1].replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${SRC[k][0]}</a>`; }).join(' · ');
  return `<div class="block idea" id="idea-${i + 1}"><span class="tag">💡 ${no[i]} ${d.t}${i === pick ? ' <span class="pick">먼저 추천</span>' : ''}</span>
<div class="swap three">
  <div class="spare"><b>지금까지의 방식</b>${d.five}</div>
  <div class="lack"><b>막히는 곳</b>${d.stuck}</div>
  <div class="tech"><b>열린 질문</b>${d.q}</div>
</div>
<p><b>지금 무엇을 하고 있나.</b> ${d.now}</p>
<p><b>더 파고들 질문</b></p>
<ul class="think">${d.ask.map(q => `<li>${q}</li>`).join('')}</ul>
<p><b>깊이 파는 순서</b></p>
<ol class="dig">
  <li>이 장의 <a href="#${d.s[0]}">${d.s[1]}</a>을 다시 읽습니다.</li>
  <li>spec을 읽습니다: ${d.read.join(', ')}</li>
  <li>손으로 해 봅니다: ${d.lab}</li>
  <li>선행 특허를 찾습니다. 검색어 <code>${d.kw}</code>, 분류 <code>${d.cpc}</code></li>
</ol>
<p><b>남이 썼을 때 알아볼 수 있나:</b> ${d.seen}. ${d.sw}.</p>
<p class="basis"><b>근거</b>: ${src}</p>
</div>`;
}

for (const [page, { pick, list, date }] of Object.entries({ ...A, ...B, ...D, ...E, ...G, ...X })) {
  if (ONLY && page !== ONLY) continue;
  const f = root + page + '.html'; let h = readFileSync(f, 'utf8'); const crlf = h.includes('\r\n'); if (crlf) h = h.replace(/\r\n/g, '\n');
  const ch = +page.match(/ch(\d+)/)[1];
  for (const d of list) if (!h.includes(`id="${d.s[0]}"`)) throw Error(page + ' 앵커 없음 ' + d.s[0]);
  const html = `${BEG}
<h2 id="patent"><span class="num">💡</span>특허로 파고들 만한 도메인</h2>
<p>이 장에서 배운 것이 지금 어디서 다시 설계되고 있는지, ${list.length}곳을 골랐습니다. ${date || '2026년 12월 17일'}에 3GPP 회의 문서와 논문을 읽고 정리했습니다. 제목을 누르면 펼쳐집니다.</p>
${map(ch, list)}
<div class="block idea warn" id="patent-rule"><span class="tag">💡 시작하기 전에 — 내 아이디어는 여기에 적지 않습니다</span>
<p><b>출원하기 전에 공개하면 특허를 못 받을 수 있습니다.</b> 이 페이지는 인터넷에 공개되어 있습니다. 그래서 여기에는 이미 공개된 사실과 질문만 있고, 해결책은 일부러 쓰지 않았습니다. 떠오른 답은 공개되지 않는 곳에 날짜와 함께 적어 두세요. 공개한 뒤에도 일정 기간 봐주는 제도가 있는 나라가 있지만(한국은 12개월), 예외가 매우 좁은 곳도 있어 기대지 않는 편이 안전합니다.</p>
<p><b>회사에 다닌다면 직무발명인지 먼저 확인하세요.</b> 하는 일과 관련된 발명은 회사에 먼저 알려야 할 수 있습니다. 자세한 것은 회사의 특허 담당자나 변리사에게 물어보는 것이 맞습니다.</p>
${timeline}
<p><b>한 도메인을 파는 다섯 걸음</b></p>
<ol class="dig">
  <li><b>지금 방식을 그립니다.</b> 신호가 오가는 순서를 그림 한 장으로 그립니다.</li>
  <li><b>막히는 순간을 한 문장으로 적습니다.</b> "언제, 누가, 무엇을 몰라서, 얼마나 손해인가"가 들어가야 합니다.</li>
  <li><b>회의 문서의 FFS를 봅니다.</b> 이미 합의된 것과 제출된 제안은 선행기술입니다. 남은 빈칸만 봅니다.</li>
  <li><b>선행 특허를 찾습니다.</b> <a href="https://patents.google.com/" target="_blank" rel="noopener">Google Patents</a>와 <a href="https://www.kipris.or.kr/" target="_blank" rel="noopener">KIPRIS</a>에서 검색어와 분류 번호를 함께 씁니다. 가장 가까운 세 건과의 차이를 표로 만듭니다.</li>
  <li><b>차이를 숫자로 보입니다.</b> 작은 계산이나 simulation으로 좋아지는 조건과 나빠지는 조건을 모두 적습니다.</li>
</ol>
<p class="basis"><b>근거</b>: 일정은 <a href="${SRC.h13[1]}" target="_blank" rel="noopener">${SRC.h13[0]}</a>. 회의 문서는 대부분 초안이라 다음 회의에서 바뀔 수 있습니다. 어느 도메인을 고를지, "먼저 추천" 표시, "알아볼 수 있나"의 높고 낮음은 <b>이 노트의 판단</b>입니다. 선행 특허가 있는지는 조사하지 않았습니다. 분류 번호도 검색의 출발점일 뿐입니다.</p>
</div>

${list.map((d, i) => block(d, i, pick)).join('\n\n')}
${END}

`;
  const i = h.indexOf(BEG); if (i >= 0) h = h.slice(0, i) + h.slice(h.indexOf(END) + END.length).replace(/^\n+/, '');
  const at = h.indexOf('<div class="pager"'); if (at < 0) throw Error('pager 없음 ' + page);
  h = h.slice(0, at) + html + h.slice(at);
  if (!h.includes('href="#patent"')) { const m = h.match(/\n( *<li[^>]*><a href="#summary">[^\n]*<\/li>)/); if (!m) throw Error('toc 없음 ' + page); h = h.replace(m[0], () => m[0] + '\n    <li><a href="#patent">💡 특허 도메인</a></li>'); }
  if (!h.includes('l-idea')) h = h.replace(/(<div class="legend">[\s\S]*?)(\n\s*<\/div>)/, (_, a, b) => a + '\n    <span class="l-idea">💡 특허 도메인</span>' + b);
  writeFileSync(f, crlf ? h.replace(/\n/g, '\r\n') : h); console.log('ok', page, list.length);
}
