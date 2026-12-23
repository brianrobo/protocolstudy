// 접기 확인:  node _work/fold-check.mjs <outdir> <track/page.html> ...
// 블록 종류별로 접힌 수 / 전체 수, 범례 버튼 글자를 출력하고, 첫 📚 블록 근처 화면을 한 장 찍습니다.
import { spawn } from 'node:child_process'; import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2].replace(/\\/g, '/'), pages = process.argv.slice(3), P = 9300 + Math.floor(Math.random() * 150);
mkdirSync(OUT, { recursive: true });
const c = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${P}`, `--user-data-dir=${OUT}/cp`, 'about:blank']);
const sl = m => new Promise(r => setTimeout(r, m)); let t; for (let i = 0; i < 40 && !t; i++) { await sl(250); try { t = await (await fetch(`http://127.0.0.1:${P}/json`)).json(); } catch { } }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const w = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') console.log('EXC', m.params.exceptionDetails.exception?.description); w[m.id]?.(m.result); };
const s = (method, params = {}) => new Promise(r => { w[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async x => { const r = await s('Runtime.evaluate', { expression: x, returnByValue: true, userGesture: true }); return r.exceptionDetails ? r.exceptionDetails.exception.description : r.result.value; };
const B = 'file:///' + new URL('../study/', import.meta.url).pathname.replace(/^\//, '');
await s('Runtime.enable'); await s('Page.enable');
await s('Emulation.setDeviceMetricsOverride', { width: 900, height: 1300, deviceScaleFactor: 1, mobile: false });
for (const pg of pages) {
  await s('Page.navigate', { url: 'about:blank' }); await s('Page.navigate', { url: B + pg }); await sl(1500);
  console.log(pg, await ev(`(()=>{const o={};for(const k of ['book','spec','analogy','why','trade','ref','video','idea']){const a=[...document.querySelectorAll('main .block.'+k)];if(a.length)o[k]=a.filter(b=>b.classList.contains('folded')).length+'/'+a.length}o.btn=[...document.querySelectorAll('.fold-all')].map(b=>b.textContent).join(' | ');return JSON.stringify(o)})()`));
  await ev("document.documentElement.style.scrollBehavior='auto';const r=document.querySelector('main .block.ref');if(r)scrollTo(0,r.getBoundingClientRect().top+scrollY-700)"); await sl(900);
  const r = await s('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${OUT}/${pg.replace(/[\/.]/g, '_')}.png`, Buffer.from(r.data, 'base64'));
}
// 접힌 📚 안을 가리키는 링크로 들어오면 펼쳐지는지, 누르면 펼쳐지는지 (마지막 페이지에서)
console.log('누르기', await ev("(()=>{const b=document.querySelector('main .block.ref');b.querySelector('.tag').click();const a=!b.classList.contains('folded');b.querySelector('.fold-close').click();return a+' → 다시 접힘 '+b.classList.contains('folded')})()"));
console.log('모두 펼치기', await ev("(()=>{document.querySelector('.legend .fold-all').click();return document.querySelectorAll('main .block.folded:not(.idea)').length+' 남음, 버튼: '+document.querySelector('.legend .fold-all').textContent})()"));
ws.close(); c.kill(); process.exit(0);
