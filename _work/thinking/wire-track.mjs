// 여섯 번째 트랙(thinking)을 공통 파일에 등록. 여러 번 돌려도 같음.
import { readFileSync, writeFileSync } from 'node:fs';
const ed = (f, fn) => { const s = readFileSync(f, 'utf8'); const t = fn(s); console.log(s === t ? 'UNCHANGED' : 'changed', f); writeFileSync(f, t); };
ed('study/assets/theme.js', s => s.includes('thinking') ? s : s
  .replace(`/\\/neteng\\//.test(path) ? "neteng" : "home"`, `/\\/neteng\\//.test(path) ? "neteng" : /\\/thinking\\//.test(path) ? "thinking" : "home"`)
  .replace(`["neteng", up + "neteng/index.html", "🧭 네트워크 공학"]]`, `["neteng", up + "neteng/index.html", "🧭 네트워크 공학"], ["thinking", up + "thinking/index.html", "🔍 Critical Thinking"]]`));
ed('study/assets/style.css', s => s.includes('thinking') ? s : s
  .replace(`:root[data-theme="dark"][data-track="neteng"] { --track: #e6a765; --track-bg: #2e2316; }`, m => m + `\n:root[data-track="thinking"] { --track: #7a6c10; --track-bg: #f7f3dc; }\n:root[data-theme="dark"][data-track="thinking"] { --track: #d8c75c; --track-bg: #2a2714; }`)
  .replace(`.track.neteng { --tc: #a8611b; --tb: #fbf1e4; }`, m => m + `  .track.thinking { --tc: #7a6c10; --tb: #f7f3dc; }`)
  .replace(`:root[data-theme="dark"] .track.neteng { --tc: #e6a765; --tb: #2e2316; }`, m => m + `  :root[data-theme="dark"] .track.thinking { --tc: #d8c75c; --tb: #2a2714; }`)
  .replace(`a.xlink.to-neteng { color: #a8611b; }`, m => m + `  a.xlink.to-thinking { color: #7a6c10; }`)
  .replace(`:root[data-theme="dark"] a.xlink.to-neteng { color: #e6a765; }`, m => m + `  :root[data-theme="dark"] a.xlink.to-thinking { color: #d8c75c; }`));
