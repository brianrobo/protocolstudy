// 네트워크 공학 페이지의 그림 검사:  node _work/neteng/nshot.mjs neteng/ch11-routing.html <outdir> [dark]
// (1) SVG 글자가 그림 밖으로 나가거나 서로 겹치는지 출력  (2) 그림을 6장씩 모은 sheetNN.png 저장  (3) 휴대폰 폭 화면 두 장(phone0/1.png)
import { spawn } from 'node:child_process'; import { writeFileSync, mkdirSync } from 'node:fs';
const page = process.argv[2], OUT = process.argv[3].replace(/\\/g, '/'), DARK = process.argv[4] === 'dark', P = 9500 + Math.floor(Math.random() * 400);
mkdirSync(OUT, { recursive: true });
const c = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${P}`, `--user-data-dir=${OUT}/cp`, 'about:blank']);
const sl = m => new Promise(r => setTimeout(r, m)); let t; for (let i = 0; i < 40 && !t; i++) { await sl(250); try { t = await (await fetch(`http://127.0.0.1:${P}/json`)).json(); } catch { } }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const w = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') console.log('EXC', m.params.exceptionDetails.exception?.description); w[m.id]?.(m.result); };
const s = (method, params = {}) => new Promise(r => { w[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async x => { const r = await s('Runtime.evaluate', { expression: x, returnByValue: true, userGesture: true }); return r.exceptionDetails ? r.exceptionDetails.exception.description : r.result.value; };
const shot = async (n, clip) => { const r = await s('Page.captureScreenshot', { format: 'png', ...(clip ? { clip: { ...clip, scale: 1 } } : {}) }); writeFileSync(`${OUT}/${n}.png`, Buffer.from(r.data, 'base64')); };
const B = 'file:///' + new URL('../../study/', import.meta.url).pathname.replace(/^\//, '');
await s('Runtime.enable'); await s('Page.enable');
const size = (W, H, m) => s('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: m });
const go = async u => { await s('Page.navigate', { url: 'about:blank' }); await s('Page.navigate', { url: B + u }); await sl(1800); };
const open = "document.documentElement.style.scrollBehavior='auto';document.querySelectorAll('.fold-all').forEach(b=>{if(document.querySelector('.folded'))b.click()});" + (DARK ? "document.documentElement.setAttribute('data-theme','dark');" : '');
await size(1100, 1400, false); await go(page); await ev(open); await sl(600);
console.log(await ev("JSON.stringify({folded:document.querySelectorAll('.folded').length,h:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth})"));
console.log(await ev(`(()=>{const out=[];document.querySelectorAll('main svg').forEach((v,n)=>{const vb=v.viewBox.baseVal;const ts=[...v.querySelectorAll('text')].filter(t=>t.textContent.trim()&&getComputedStyle(t).display!=='none').map(t=>({t:t.textContent,b:t.getBBox(),g:t.closest('g')}));
ts.forEach(({t,b})=>{if(b.x<0||b.x+b.width>vb.width+1||b.y<0||b.y+b.height>vb.height+1)out.push(n+' 밖: '+t+' '+Math.round(b.x)+'..'+Math.round(b.x+b.width)+' y'+Math.round(b.y+b.height)+'/'+vb.height);
[...v.querySelectorAll('rect')].forEach(r=>{const q=r.getBBox(),cx=b.x+b.width/2,cy=b.y+b.height/2;if(q.width>40&&q.height>16&&cx>q.x&&cx<q.x+q.width&&cy>q.y&&cy<q.y+q.height&&(b.x<q.x-1||b.x+b.width>q.x+q.width+1))out.push(n+' 상자넘침: '+t+' +'+Math.round(b.width-q.width))})});
for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){const a=ts[i].b,b=ts[j].b;const ox=Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x),oy=Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y);const alt=ts[i].g&&ts[j].g&&ts[i].g!==ts[j].g&&ts[i].g.querySelector(':scope>animate[attributeName=opacity]')&&ts[j].g.querySelector(':scope>animate[attributeName=opacity]');if(ox>2&&oy>5)out.push(n+(alt?' (번갈아) ':' ')+'겹침: '+ts[i].t+' / '+ts[j].t)}});return out.join('\\n')||'SVG 글자 문제 없음'})()`));
const figs = JSON.parse(await ev("JSON.stringify([...document.querySelectorAll('main figure.illu')].map(f=>{const r=f.getBoundingClientRect();return {x:Math.round(r.left+scrollX),y:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height)}}))"));
console.log('figures', figs.length);
// 그림을 한 장씩 찍어 6장씩 세로로 모음 (페이지 안에서 canvas로 합치지 않고, 긴 clip 한 장으로)
for (let k = 0; k < figs.length; k++) { if (DARK && k % 6) continue; const f = figs[k]; await ev(`scrollTo(0,${Math.max(0, f.y - 200)})`); await sl(k % 2 ? 2600 : 4300); await shot((DARK ? 'd' : 'f') + String(k).padStart(2, '0'), { x: f.x, y: f.y, width: f.w, height: f.h }); }
if (DARK) { await size(900, 900, false); await ev("document.querySelector('.block.video').scrollIntoView()"); await sl(800); await shot('dvideo'); }
if (!DARK) { await size(390, 1300, true); await go(page); await ev(open + "document.querySelector('.block.video').scrollIntoView()"); await sl(1500); await shot('phone0'); await ev("document.querySelectorAll('.block.trade')[1].scrollIntoView()"); await sl(2500); await shot('phone1'); }
ws.close(); c.kill(); process.exit(0);
