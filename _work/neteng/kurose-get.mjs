// Kurose 강의 한 장의 목록, 슬라이드(PPTX)를 받아 텍스트로 풉니다:  node _work/neteng/kurose-get.mjs <장 번호>
// 결과는 specs/lectures/kurose/chN/ (gitignore). index.json = [{sec,title,videos:[id],pptx}], N.M.txt = 슬라이드별 글자.
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const ch = process.argv[2], dir = `specs/lectures/kurose/ch${ch}`; mkdirSync(dir, { recursive: true });
const curl = (u, o) => execFileSync('curl', ['-sL', '--retry', '5', '--retry-all-errors', '--retry-delay', '2', '-o', o, u]);
curl(`https://gaia.cs.umass.edu/kurose_ross/videos/${ch}`, `${dir}/page.html`); const h = readFileSync(`${dir}/page.html`, 'utf8');
const idx = [];
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
h.split(/<h2>/).slice(1).forEach((p, i) => { const sec = (p.match(/videos\/\d+\/(\d+)\//) || [])[1] || String(i + 1);
  idx.push({ sec: ch + '.' + sec, title: txt(p.split('</h2>')[0]), sub: txt((p.match(/<h3>(.*?)<\/h3>/s) || [])[1] || ''), videos: [...p.matchAll(/youtu\.be\/([\w-]{11})/g)].map(x => x[1]), pptx: (p.match(/href="([^"]+\.pptx)"/) || [])[1] }); });
for (const s of idx) { if (!s.pptx) continue; const f = `${dir}/${s.sec}.pptx`;
  if (!existsSync(f)) curl(s.pptx, f);
  const names = execFileSync('unzip', ['-Z1', f], { encoding: 'utf8' }).split(/\r?\n/).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]);
  let out = ''; for (const n of names) { const x = execFileSync('unzip', ['-p', f, n], { encoding: 'utf8', maxBuffer: 1 << 26 });
    const t = [...x.matchAll(/<a:p>(.*?)<\/a:p>/gs)].map(p => [...p[1].matchAll(/<a:t>([^<]*)<\/a:t>/g)].map(y => y[1]).join('')).filter(Boolean).join(' | ');
    out += `[${n.match(/\d+/)[0]}] ${t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")}\n`; }
  writeFileSync(`${dir}/${s.sec}.txt`, out); s.slides = names.length; }
writeFileSync(`${dir}/index.json`, JSON.stringify(idx, null, 1)); console.log(idx.map(s => `${s.sec} ${s.title} | ${s.videos.join(',') || '영상 없음'} | 슬라이드 ${s.slides ?? '-'}`).join('\n'));
