// Counts page openings as daily totals. No names, no cookies, no ID, nothing saved on the phone.
// Sent: the page's name, its language and, on the first page of a visit, the kind of place it was opened from.
(()=>{
if(location.hostname!=='ahmed0sattar.github.io'||navigator.webdriver||navigator.doNotTrack==='1'||navigator.globalPrivacyControl||window.agaiiCounted)return;
window.agaiiCounted=true;
const file=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
if(/^(card|chat|founder|creator|stats|404)$/.test(file))return;
const m=file.match(/^(ckb|ar|en)(?:-(.+))?$/),lang=m?m[1]:new URLSearchParams(location.search).get('lang')||'ckb';
let from;
try{
 const host=document.referrer?new URL(document.referrer).hostname:'';
 if(host!==location.hostname)from=new URLSearchParams(location.search).get('from')==='card'?'card':!host?'direct':/(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia)\./.test(host)?'search':/(^|\.)(instagram|facebook|fb|tiktok|t|twitter|x|youtube|telegram|whatsapp|snapchat|linkedin)\.(com|co|me|org)$/.test(host)?'social':'other';
}catch{}
fetch('push-config.json').then(r=>r.json()).then(c=>c.endpoint&&fetch(c.endpoint+'/count',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'origin',headers:{'Content-Type':'text/plain'},body:JSON.stringify({p:m?m[2]||'index':file,l:['ckb','ar','en'].includes(lang)?lang:'ckb',f:from})})).catch(()=>{});
})();
