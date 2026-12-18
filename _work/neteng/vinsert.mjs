// 손으로 쓴 장(6장, 7장)에 🎬 블록을 끼워 넣는다. 여러 번 돌려도 같은 결과가 나온다.
// blocks = { 's6-1': html, ... }, 절마다 마지막 "block ref" 바로 앞에 넣는다.
import fs from 'node:fs';

export function insertVideos(file, blocks, { srcRows, srcNote }) {
  let s = fs.readFileSync(file, 'utf8');
  // 전에 넣은 것 지우기
  s = s.replace(/<!--video:[^>]*-->[\s\S]*?<!--\/video-->\n/g, '');
  let n = 0;
  for (const [id, html] of Object.entries(blocks)) {
    const a = s.indexOf(`<h2 id="${id}"`);
    if (a < 0) { console.log('MISSING h2', id); continue; }
    let b = s.indexOf('<h2 id="', a + 10);
    if (b < 0) b = s.length;
    const r = s.lastIndexOf('<div class="block ref">', b);
    if (r < a) { console.log('MISSING ref', id); continue; }
    s = s.slice(0, r) + `<!--video:${id}-->\n${html}<!--/video-->\n` + s.slice(r);
    n++;
  }
  // 범례
  if (!s.includes('class="l-video"')) {
    const k = s.indexOf('</div>', s.indexOf('<div class="legend">'));
    s = s.slice(0, k) + '  <span class="l-video">🎬 강의로 보기</span>\n  ' + s.slice(k);
  }
  // 자료 표 (첫 번째 표 = 이 장에서 쓰는 자료)
  const sp = s.indexOf('<div class="block spec">');
  const te = s.indexOf('</table>', sp);
  const marked = `<!--vsrc-->${srcRows}<!--/vsrc-->\n`;
  const seg = s.slice(sp, te).replace(/<!--vsrc-->[\s\S]*?<!--\/vsrc-->\n/, '');
  s = s.slice(0, sp) + seg + marked + s.slice(te);
  const pe = s.indexOf('</div>', s.indexOf('</table>', sp));
  const seg2 = s.slice(sp, pe).replace(/<!--vnote-->[\s\S]*?<!--\/vnote-->\n/, '');
  s = s.slice(0, sp) + seg2 + `<!--vnote-->${srcNote}<!--/vnote-->\n` + s.slice(pe);
  fs.writeFileSync(file, s);
  console.log(file, 'video blocks', n);
}
