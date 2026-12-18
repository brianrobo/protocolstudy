import { readFileSync } from 'node:fs';
for (const f of process.argv.slice(2)) {
  const s = readFileSync(f, 'utf8');
  let bad = 0, n = 0;
  for (const m of s.matchAll(/<animate[^>]*>/g)) {
    const t = m[0]; n++;
    const kt = /keyTimes="([^"]*)"/.exec(t), v = /values="([^"]*)"/.exec(t);
    if (!kt || !v) continue;
    const k = kt[1].split(';').map(Number), vals = v[1].split(';');
    let ok = k[0] === 0 && k[k.length - 1] === 1 && k.length === vals.length;
    for (let i = 1; i < k.length; i++) if (!(k[i] >= k[i - 1])) ok = false;
    if (k.some(x => Number.isNaN(x) || x > 1)) ok = false;
    if (!ok) { bad++; if (bad <= 6) console.log('BAD', f.split('/').pop(), kt[1], '|', v[1].slice(0, 60)); }
  }
  console.log(f.split('/').pop(), 'animate', n, 'bad', bad);
}
