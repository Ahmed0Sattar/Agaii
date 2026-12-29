// The offline copy is refused by browsers if a file is listed twice or is missing.  node tests/offline.mjs
import fs from 'node:fs';
const root=new URL('../',import.meta.url),s=fs.readFileSync(new URL('sw.js',root),'utf8'),list=n=>eval(s.match(new RegExp('const '+n+'=(\\[[^\\]]*\\])'))[1]),all=[...list('files'),...list('articles')];
const dup=all.filter((x,i)=>all.indexOf(x)!==i),gone=all.filter(x=>x!=='./'&&!/^https?:/.test(x)&&!fs.existsSync(new URL(x.split('?')[0],root)));
const pages=new Set(all),need=[];for(const h of all.filter(x=>x.endsWith('.html')&&fs.existsSync(new URL(x,root))))for(const m of fs.readFileSync(new URL(h,root),'utf8').matchAll(/<(?:script[^>]*src|link rel="stylesheet" href)="([^":?]+)"/g))if(!pages.has(m[1]))need.push(h+' needs '+m[1]);
console.log('twice',dup,'missing',gone,'not saved for offline',[...new Set(need)].slice(0,20));process.exit(dup.length||gone.length?1:0);
