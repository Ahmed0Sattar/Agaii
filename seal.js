// Real encryption for private notes, plus the safety bar (urgent help and quick exit) and Clear session.
// A password unlocks a private key; a public key lets the page lock notes again without asking for the password.
// Nothing leaves the phone. Notes are readable only between unlocking and locking (or the next time Agaii opens).
(()=>{
'use strict';
if(window.agaiiSeal)return;
const KEY='agaii.sealed.v1',OPEN='agaii.seal.open',ROUNDS=600000;
const DATA=['agaii.journal.v1','agaii.worryjournal.v1','agaii.sleepdiary.v1','agaii.visit.v1','agaii.check.v1','agaii.reset.v1','agaii.story.v1','agaii.summary.v1','agaii.night.v1','agaii.brave.v1','agaii.daily.v1'];
const GATE=['daily','wellness','weekly','worry-journal','sleep-diary','visit','brave','check','story','thought'],NOBAR=['card','founder','404'];
const page=(location.pathname.split('/').pop()||'').replace(/\.html$/,''),lang=()=>Math.max(0,['ckb','ar','en'].indexOf(document.documentElement.lang)),t=s=>s.split('|')[lang()];
const b64=a=>{let s='';for(const x of new Uint8Array(a))s+=String.fromCharCode(x);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),enc=s=>new TextEncoder().encode(s),dec=a=>new TextDecoder().decode(a),S=globalThis.crypto?.subtle;
const conf=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));return c&&c.v===1&&c.pub&&c.priv&&Array.isArray(c.boxes)?c:null}catch{return null}};
const isOpen=()=>{try{return sessionStorage.getItem(OPEN)==='1'}catch{return false}},setOpen=v=>{try{v?sessionStorage.setItem(OPEN,'1'):sessionStorage.removeItem(OPEN)}catch{}};
const wrapKey=async(pass,salt,n,use)=>S.deriveKey({name:'PBKDF2',salt,iterations:n,hash:'SHA-256'},await S.importKey('raw',enc(pass.normalize('NFKC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,[use]);
const RSA={name:'RSA-OAEP',hash:'SHA-256'};
async function create(pass){
 const pair=await S.generateKey({...RSA,modulusLength:3072,publicExponent:new Uint8Array([1,0,1])},true,['encrypt','decrypt']),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const d=await S.encrypt({name:'AES-GCM',iv},await wrapKey(pass,salt,ROUNDS,'encrypt'),await S.exportKey('pkcs8',pair.privateKey));
 localStorage.setItem(KEY,JSON.stringify({v:1,n:ROUNDS,salt:b64(salt),pub:b64(await S.exportKey('spki',pair.publicKey)),priv:{iv:b64(iv),d:b64(d)},boxes:[]}))
}
async function privateKey(c,pass){return S.importKey('pkcs8',await S.decrypt({name:'AES-GCM',iv:un(c.priv.iv)},await wrapKey(pass,un(c.salt),c.n,'decrypt'),un(c.priv.d)),RSA,false,['decrypt'])}
// Moves readable notes into a locked box. The box is written and read back before any note is removed.
async function seal(){
 const c=conf();if(!c)return false;const raw={};for(const k of DATA){const v=localStorage.getItem(k);if(v!==null)raw[k]=v}
 if(Object.keys(raw).length){
  const key=await S.generateKey({name:'AES-GCM',length:256},true,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12)),d=await S.encrypt({name:'AES-GCM',iv},key,enc(JSON.stringify(raw))),k=await S.encrypt(RSA,await S.importKey('spki',un(c.pub),RSA,false,['encrypt']),await S.exportKey('raw',key));
  const now=conf();if(!now)return false;now.boxes.push({iv:b64(iv),k:b64(k),d:b64(d)});const text=JSON.stringify(now);localStorage.setItem(KEY,text);if(localStorage.getItem(KEY)!==text)throw Error('not stored');
  for(const n in raw)if(localStorage.getItem(n)===raw[n])localStorage.removeItem(n)
 }
 setOpen(false);try{sessionStorage.removeItem('agaii.check.now')}catch{}return true
}
const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
function merge(a,b){ // a is older, b is newer. Lists are joined, nothing is dropped
 if(Array.isArray(a)&&Array.isArray(b)){const id=x=>plain(x)&&x.id!==undefined?'i'+x.id:JSON.stringify(x),m=new Map();for(const x of [...a,...b])m.set(id(x),x);return [...m.values()]}
 if(plain(a)&&plain(b)){const o={...a};for(const k in b)o[k]=k in a?merge(a[k],b[k]):b[k];return o}
 return b===null||b===undefined?a:b
}
async function open(pass){
 const c=conf();if(!c)return false;let pk;try{pk=await privateKey(c,pass)}catch{return false}
 const all={};for(const x of c.boxes){const key=await S.importKey('raw',await S.decrypt(RSA,pk,un(x.k)),'AES-GCM',false,['decrypt']),raw=JSON.parse(dec(await S.decrypt({name:'AES-GCM',iv:un(x.iv)},key,un(x.d))));for(const k in raw){try{const v=JSON.parse(raw[k]);all[k]=k in all?merge(all[k],v):v}catch{}}}
 for(const k in all){let v=all[k];const cur=localStorage.getItem(k);if(cur!==null)try{v=merge(v,JSON.parse(cur))}catch{}if(k==='agaii.journal.v1'&&Array.isArray(v))v.sort((x,y)=>(y?.id||0)-(x?.id||0));localStorage.setItem(k,JSON.stringify(v))}
 c.boxes=[];localStorage.setItem(KEY,JSON.stringify(c));setOpen(true);return true
}
/* Another open tab may already be unlocked. Ask it before locking. */
const bus=globalThis.BroadcastChannel?new BroadcastChannel('agaii-seal'):null;
if(bus)bus.onmessage=e=>{if(e.data==='open?'&&isOpen())bus.postMessage('yes');if(e.data==='lock'){setOpen(false);if(GATE.includes(page))location.reload()}};
const otherOpen=()=>new Promise(r=>{if(!bus)return r(false);const f=e=>{if(e.data==='yes'){bus.removeEventListener('message',f);r(true)}};bus.addEventListener('message',f);bus.postMessage('open?');setTimeout(()=>{bus.removeEventListener('message',f);r(false)},250)});

/* ---------- Password screens ---------- */
const el=(p,tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;p.append(e);return e};
function ask(mode){
 document.getElementById('agaiiSealGate')?.remove();const g=el(document.body,'dialog','','seal51');g.id='agaiiSealGate';g.setAttribute('aria-labelledby','sealT');
 const f=el(g,'form'),h=el(f,'h2',mode==='new'?t('قوفڵی بەهێز بە وشەی نهێنی|قفل قوي بكلمة مرور|Strong lock with a password'):t('تۆمارەکانت قوفڵ کراون|ملاحظاتك مقفلة|Your notes are locked'));h.id='sealT';
 el(f,'p',mode==='new'?t('تۆمارە تایبەتەکانت بە شێوەیەک دەشارێتەوە کە بێ وشەی نهێنی کەس ناتوانێت بیانخوێنێتەوە، ئێمەش نا. ئەگەر لەبیرت بچێت، ناگەڕێنەوە.|يخفي ملاحظاتك الخاصة بحيث لا يقرؤها أحد بلا كلمة المرور، ولا حتى نحن. إن نسيتها فلن تعود.|Your private notes are scrambled so nobody can read them without the password, not even us. If you forget it, they can’t be recovered.'):t('وشەی نهێنیەکەت بنووسە.|أدخل كلمة المرور.|Enter your password.'));
 const inp=label=>{const l=el(f,'label',label),x=el(l,'input');x.type='password';x.required=true;x.dir='ltr';x.autocomplete=mode==='new'?'new-password':'current-password';if(mode==='new')x.minLength=8;return x};
 const a=inp(mode==='new'?t('وشەی نهێنی (لانیکەم ٨ پیت)|كلمة المرور (٨ أحرف على الأقل)|Password (at least 8 characters)'):t('وشەی نهێنی|كلمة المرور|Password')),b=mode==='new'?inp(t('دووبارە بینووسەوە|أعد كتابتها|Type it again')):null;
 const m=el(f,'p','','msg');m.setAttribute('role','alert');const r=el(f,'div','','row'),ok=el(r,'button',mode==='new'?t('قوفڵەکە دابنێ|فعّل القفل|Turn on the lock'):t('بیکەرەوە|افتح|Unlock'),'go');ok.type='submit';
 const no=el(r,'button',mode==='new'?t('پاشگەزبوونەوە|إلغاء|Cancel'):t('سەرەکی|الرئيسية|Home'));no.type='button';no.onclick=()=>{if(mode==='new'||!GATE.includes(page))g.close();else location.href=['./','ar.html','en.html'][lang()]};
 if(mode!=='new'){const now=el(r,'a',t('ئێستا یارمەتیم دەوێت|أحتاج مساعدة الآن|I need help now'));now.href='now.html?lang='+['ckb','ar','en'][lang()];const z=el(f,'button',t('وشەکەم لەبیر چوو|نسيت كلمة المرور|I forgot the password'),'plain');z.type='button';z.onclick=()=>{if(confirm(t('تەنها ڕێگە سڕینەوەی تۆمارە قوفڵکراوەکانە. دەسڕێنەوە و ناگەڕێنەوە. دڵنیایت؟|الطريقة الوحيدة هي حذف الملاحظات المقفلة. ستُحذف ولن تعود. هل أنت متأكد؟|The only way is to delete the locked notes. They will be gone for good. Are you sure?'))){localStorage.removeItem(KEY);setOpen(false);location.reload()}}}
 g.addEventListener('cancel',e=>{if(mode!=='new'&&GATE.includes(page))e.preventDefault()});
 f.onsubmit=async e=>{e.preventDefault();m.textContent='';if(b&&a.value!==b.value){m.textContent=t('وەک یەک نین.|غير متطابقتين.|They don’t match.');return}ok.disabled=true;m.textContent=t('چاوەڕێ بە…|انتظر…|Please wait…');try{
   if(b){if(!conf())await create(a.value);setOpen(true);g.close();window.agaiiVault?.open();return}
   if(await open(a.value)){location.reload();return}m.textContent=t('وشەی نهێنی هەڵەیە.|كلمة المرور غير صحيحة.|That password isn’t right.');a.select()
  }catch{m.textContent=t('سەرکەوتوو نەبوو. هیچ تۆمارێک نەسڕایەوە.|لم تنجح العملية. لم تُحذف أي ملاحظة.|It didn’t work. No notes were deleted.')}ok.disabled=false};
 g.showModal();a.focus()
}
async function lock(){await seal();bus?.postMessage('lock');location.reload()}
async function remove(){localStorage.removeItem(KEY);setOpen(false)} // offered only while unlocked, when notes are already readable
/* Leaves at once. It cannot clear the browser's history, and the page says so in settings. */
async function leave(){document.documentElement.style.visibility='hidden';try{sessionStorage.removeItem('agaii.vault.unlocked');sessionStorage.removeItem('agaii.check.now');await Promise.race([conf()?seal():null,new Promise(r=>setTimeout(r,700))])}catch{}location.replace('https://www.google.com/')}

const css=document.createElement('link');css.rel='stylesheet';css.href='seal.css';document.head.append(css);
// The one bar at the top of every page: home, urgent help, menu (menu.js) and quick exit.
if(!NOBAR.includes(page)){
 const bar=el(document.body,'div','','bar53');document.body.prepend(bar);bar.setAttribute('role','region');document.documentElement.classList.add('has53');
 const logo=el(bar,'a','','logo55'),h=el(bar,'button','','help53'),g=el(bar,'button','','menubtn55'),x=el(bar,'button','','exit53');h.type=g.type=x.type='button';const im=el(logo,'img');im.src='app-192.png';im.alt='';im.width=im.height=30;el(logo,'b','Agaii');g.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';g.setAttribute('aria-haspopup','dialog');
 const paint=()=>{const l=lang();logo.href=['./','ar.html','en.html'][l];logo.setAttribute('aria-label',t('ئاگایی، سەرەکی|ئاگایی، الرئيسية|Agaii, home'));bar.setAttribute('aria-label',t('سەرەوەی پەڕە|أعلى الصفحة|Top bar'));h.textContent=t('یارمەتی خێرا|مساعدة عاجلة|Urgent help');g.setAttribute('aria-label',t('لیست و زمان|القائمة واللغة|Menu and language'));x.textContent='✕ '+t('دەرچوون|خروج|Exit');x.setAttribute('aria-label',t('دەرچوونی خێرا|خروج سريع|Quick exit'))};paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(['lantern','arena','arcade','gym','bazaar','palace','detective','life','lab','together'].includes(page)){const m=document.querySelector('main');if(m){const a=el(m,'a','','allgames56'),f=()=>{a.textContent=t('هەموو یارییەکان|كل الألعاب|All games');a.href=['./','ar.html','en.html'][lang()]+'#playroom'};f();new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}}
 x.onclick=leave;
 const load=u=>new Promise((ok,no)=>{const j=el(document.head,'script');j.src=u;j.onload=ok;j.onerror=no});
 const guide=async()=>{try{if(!window.GUIDE)await load('data/guide.js');if(!window.agaiiHelp)await load('pagehelp.js');window.agaiiHelp()}catch{location.href='guide.html?lang='+['ckb','ar','en'][lang()]}};
 const ask=async v=>{try{if(!window.agaiiAsk)await load('ask.js');window.agaiiAsk(v)}catch{location.href='help.html?lang='+['ckb','ar','en'][lang()]}};window.agaiiAskOpen=ask;
 g.onclick=async()=>{try{if(!window.agaiiMenu)await load('menu.js');window.agaiiMenu({guide,ask})}catch{location.href='guide.html?lang='+['ckb','ar','en'][lang()]}};
 h.onclick=()=>{const go=()=>window.agaiiSOS.open(2);if(window.agaiiSOS)return go();const far=()=>{location.href='now.html?lang='+['ckb','ar','en'][lang()]};if(!document.querySelector('link[href="sos.css"]')){const l=el(document.head,'link');l.rel='stylesheet';l.href='sos.css'}const j=el(document.head,'script');j.src='sos.js';j.onload=()=>{document.getElementById('agaiiSosBtn')?.classList.add('gone53');window.agaiiSOS?go():far()};j.onerror=far}
}
/* Clear session: forgets everything typed or chosen on this visit. Notes the person chose to save are kept (and locked again, if a lock is on). */
async function clear(){try{for(const k of Object.keys(sessionStorage))if(k.startsWith('agaii')&&k!==OPEN)sessionStorage.removeItem(k);if(conf())await seal()}catch{}document.querySelectorAll('input,textarea').forEach(e=>{if(e.type==='checkbox'||e.type==='radio')e.checked=false;else e.value=''});const u=new URL(location.href);u.hash='';u.searchParams.set('cleared','1');location.replace(u)}
if(new URLSearchParams(location.search).has('cleared')){const u=new URL(location.href);u.searchParams.delete('cleared');history.replaceState(null,'',u);const m=el(document.body,'p',t('✓ ئەم دانیشتنە پاک کرایەوە. تۆماری پاشەکەوتکراو نەسڕایەوە.|✓ انمسحت الجلسة. الملاحظات اللي حفظتها ما انمسحت.|✓ This session is cleared. Notes you saved were not deleted.'),'ok53');m.setAttribute('role','status');setTimeout(()=>m.remove(),6000)}
window.agaiiSeal={supported:!!S,on:()=>!!conf(),isOpen,setup:()=>ask('new'),unlock:()=>ask('open'),lock,remove,clear,_:{create,seal,open,merge}};
(async()=>{const c=conf();if(!c||!S||isOpen())return;if(await otherOpen()){setOpen(true);return}
 const had=DATA.some(k=>localStorage.getItem(k)!==null);if(had)await seal();if(GATE.includes(page)&&conf().boxes.length){if(had)location.reload();else ask('open')}})().catch(()=>{});
})();
