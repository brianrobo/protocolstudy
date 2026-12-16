// 스마트폰 폭에서 가로로 넘치는 요소 찾기:  node _work/mobile-check.mjs [width] [페이지 일부 이름]   (여럿이 동시에 돌려도 됨)
// (Chrome을 디버그 포트로 띄워 각 페이지의 scrollWidth와 넘치는 요소를 출력)
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
const W = +(process.argv[2] || 390), ONLY = process.argv[3] || '', PORT = ONLY ? 9400 + Math.floor(Math.random() * 500) : 9333;
const root = resolve(import.meta.dirname, '..').replace(/\\/g, '/');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',
  ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${root}/_work/render/chrome-prof-check${ONLY ? '-' + PORT : ''}`, 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs; for (let i = 0; i < 40 && !tabs; i++) { await sleep(250); try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch {} }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const wait = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && wait[m.id]) wait[m.id](m.result); };
const send = (method, params = {}) => new Promise(r => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: W, height: 800, deviceScaleFactor: 2, mobile: true });
const pages = readdirSync(`${root}/study`, { recursive: true }).map(f => String(f).replace(/\\/g, '/')).filter(f => f.endsWith('.html') && f.includes(ONLY)).sort();
for (const p of pages) {
  await send('Page.navigate', { url: `file:///${root}/study/${p}` }); await sleep(700);
  for (let i = 0; i < 40; i++) { const q = await send('Runtime.evaluate', { returnByValue: true, expression: `document.readyState === 'complete' && (!document.querySelector('main table') || !!document.querySelector('.tbl-wrap'))` }); if (q.result?.value) break; await sleep(250); }  // 큰 페이지: 표 감싸기가 끝날 때까지
  await sleep(400);
  await send('Runtime.evaluate', { expression: `document.querySelectorAll('.fold-body[hidden]').forEach(b => b.removeAttribute('hidden'))` });  // 접힌 🤔⚖️ 블록도 펼쳐서 잼
  await sleep(200);
  const r = await send('Runtime.evaluate', { returnByValue: true, expression: `(() => {
    const vw = document.documentElement.clientWidth, bad = [];
    for (const el of document.querySelectorAll('main *')) {
      const b = el.getBoundingClientRect(); if (b.right <= vw + 1 || !b.width) continue;
      if (el.closest('.tbl-wrap, figure.illu, pre')) continue;          // 의도된 가로 스크롤 영역
      bad.push(el.tagName.toLowerCase() + '.' + el.className + ' ' + Math.round(b.right) + ' "' + (el.textContent||'').trim().slice(0, 40) + '"');
    }
    return { vw, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 8) };
  })()` });
  const v = r.result.value; console.log(`${v.sw > v.vw ? 'OVERFLOW' : 'ok      '} ${p} scrollWidth=${v.sw} viewport=${v.vw}`); v.bad.forEach(b => console.log('    ' + b));
}
ws.close(); chrome.kill(); process.exit(0);
