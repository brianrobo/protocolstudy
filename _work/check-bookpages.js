const fs=require('fs');const pg=fs.readFileSync('_work/book_text/refD_LTE_Security.txt','utf8').split('\f');const m={};
pg.forEach((t,i)=>{const l=t.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,2).join(' | ');const a=l.match(/^(\d{1,3})\s{2,}\S/)||l.match(/^[A-Z].*\s{2,}(\d{1,3})(?: \||$)/);if(a)m[+a[1]]=i+1;});
const real=p=>{if(m[p])return m[p];if(m[p+1])return m[p+1]-1;if(m[p-1])return m[p-1]+1;};
for(const p of [27,28,29,30,31,32,33,66,67,68,72,73,108,109,110,174,175,182,183,184,185,186,322,323])console.log(p,m[p],real(p));
let n=0;for(const dir of ['security','radio','idle'])for(const f of fs.readdirSync('study/'+dir).filter(x=>/^[cu]h?\d\d/.test(x))){const s=fs.readFileSync(`study/${dir}/${f}`,'utf8');
 for(const x of s.matchAll(/href="[^"]*LTE%20Security[^"]*\.pdf#page=(\d+)">(?:책 )?(?:PDF )?p\.(\d+)/g)){if(/PDF p/.test(x[0]))continue;n++;const p=+x[2],r=real(p);if(r&&r!==+x[1])console.log(dir,f,'p.'+p,'->',x[1],'real',r);}}
console.log(n,'links');
