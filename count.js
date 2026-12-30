// Counts page openings as daily totals. No names, no cookies, no ID.
// Sent: the page's name and its language. On the first page of a visit also: the kind of place it was opened from, the kind of
// device, app or browser, and whether this phone opened Agaii before. The server adds the country and the hour. Each is a separate total.
// Kept on the phone: only the day of the last visit (agaii.last.v1), so a second visit on the same day isn't counted as a new person.
(()=>{
if(location.hostname!=='ahmed0sattar.github.io'||navigator.webdriver||navigator.doNotTrack==='1'||navigator.globalPrivacyControl||window.agaiiCounted)return;
window.agaiiCounted=true;
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
if(get('agaii.nocount.v1')||/^(reload|back_forward)$/.test(performance.getEntriesByType?.('navigation')[0]?.type||''))return;
const file=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
if(/^(card|chat|founder|creator|stats|404)$/.test(file))return;
const m=file.match(/^(ckb|ar|en)(?:-(.+))?$/),q=new URLSearchParams(location.search),lang=m?m[1]:q.get('lang')||'ckb',ua=navigator.userAgent;
const body={p:m?m[2]||'index':file,l:['ckb','ar','en'].includes(lang)?lang:'ckb'};
try{
 const host=document.referrer?new URL(document.referrer).hostname:'';
 if(host!==location.hostname){
  const site=[['instagram',/(^|\.)instagram\.com$/,/Instagram/],['facebook',/(^|\.)(facebook\.com|fb\.me)$/,/FBAN|FBAV/],['tiktok',/(^|\.)tiktok\.com$/,/musical_ly|TikTok|BytedanceWebview/],['telegram',/(^|\.)(t\.me|telegram\.(org|me))$|^org\.telegram/,/Telegram/],['whatsapp',/(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp/,/WhatsApp/],['snapchat',/(^|\.)snapchat\.com$/,/Snapchat/],['youtube',/(^|\.)(youtube\.com|youtu\.be)$/],['x',/(^|\.)(t\.co|twitter\.com|x\.com)$/],['linkedin',/(^|\.)linkedin\.com$/]].find(([,h,u])=>h.test(host)||u?.test(ua));
  body.f=q.get('from')==='card'?'card':site?'social':!host?'direct':/(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia)\./.test(host)?'search':'other';
  if(site&&body.f==='social')body.r=site[0];
  body.v=/iPad|Tablet/.test(ua)||(/Android/.test(ua)&&!/Mobile/.test(ua))||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'tablet':/Mobi|Android|iPhone/.test(ua)?'phone':'computer';
  body.a=matchMedia('(display-mode: standalone)').matches||navigator.standalone?'app':'browser';
  const today=Math.floor((Date.now()+108e5)/864e5),last=+get('agaii.last.v1');
  if(last!==today){localStorage.setItem('agaii.last.v1',today);body.u=last?'back':'new'}
 }
}catch{}
fetch('push-config.json').then(r=>r.json()).then(c=>c.endpoint&&fetch(c.endpoint+'/count',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'origin',headers:{'Content-Type':'text/plain'},body:JSON.stringify(body)})).catch(()=>{});
})();
