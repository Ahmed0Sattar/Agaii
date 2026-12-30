// Small shared base for the guided pages. Nothing is saved or sent from here.
window.Care=(()=>{
'use strict';
const langs=['ckb','ar','en'],root=document.documentElement,$=id=>document.getElementById(id);
const C={i:Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')))};
const t=C.t=s=>s.split('|')[C.i];
C.lang=()=>langs[C.i];C.num=n=>C.i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
C.page=(p,x='')=>p+'.html?lang='+langs[C.i]+x;C.home=(x='')=>['./','ar.html','en.html'][C.i]+x;
C.add=(p,tag,text='',cls='',fn)=>{const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e};
C.link=(p,text,href,cls='b')=>{const a=C.add(p,'a',text,cls);a.href=href;return a};
C.read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
C.write=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
C.calls=p=>{const d=C.add(p,'div','','calls');for(const [n,l] of [['122','کوردستان|كوردستان|Kurdistan'],['911','باقی عێراق|باقي العراق|Rest of Iraq']]){const a=C.add(d,'a');a.href='tel:'+n;const b=C.add(a,'b',C.num(n));b.dir='ltr';C.add(a,'span',t(l))}return d};
C.alert=(p,text)=>{const d=C.add(p,'div','','alert');d.setAttribute('role','alert');C.add(d,'p',t(text)).style.margin='0';C.calls(d);const r=C.add(d,'div','','row');C.link(r,t('یارمەتی و پسپۆڕەکان|المساعدة والمختصون|Help and specialists'),C.home(C.i?'#support':'#help'));return d};
C.scale=(p,label,n,ends,value,done,cls='')=>{const f=C.add(p,'fieldset');C.add(f,'legend',t(label));const g=C.add(f,'div','','scale '+cls);for(let v=1;v<=n;v++){const b=C.add(g,'button',C.num(v),'',()=>{[...g.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));done(v)});b.setAttribute('aria-pressed',String(value===v))}const e=C.add(f,'p','','ends');C.add(e,'span',t(ends[0]));C.add(e,'span',t(ends[1]));return f};
C.choose=(p,items,value,done,multi)=>{const g=C.add(p,'div','','opts');items.forEach((s,k)=>{const on=()=>multi?value.includes(k):value===k,b=C.add(g,'button',t(s),'',()=>{if(multi){value.includes(k)?value.splice(value.indexOf(k),1):value.push(k)}else value=k;[...g.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(multi?value.includes(j):j===value)));done(value)});b.setAttribute('aria-pressed',String(on()))});return g};
C.tick=(p,text,on,done)=>{const l=C.add(p,'label','','tick'),x=C.add(l,'input');x.type='checkbox';x.checked=on;x.onchange=()=>done(x.checked);C.add(l,'span',t(text));return x};
C.foot=(p,note,src)=>{const f=C.add(p,'footer','','foot');C.add(f,'p',t(note)+' '+t('هێشتا پزیشک پێداچوونەوەی بۆ نەکردووە.|لم يراجعها طبيب بعد.|Not yet reviewed by a doctor.'));if(src?.length){const s=C.add(f,'p',t('سەرچاوەکان|المصادر|Sources')+': ');src.forEach(([n,u],k)=>{if(k)s.append(' · ');const a=C.link(s,n,u,'');a.target='_blank';a.rel='noopener noreferrer';a.dir='ltr'})}
 const z=C.add(f,'button',t('ئەم دانیشتنە پاک بکەرەوە|امسح هالجلسة|Clear session'),'b',()=>window.agaiiSeal?window.agaiiSeal.clear():location.reload());z.style.marginTop='6px';
 C.add(f,'p',t('ئەگەر مۆبایلەکەت هاوبەشە: داخستنی پەڕەکە مێژووی وێبگەڕ ناسڕێتەوە. خۆت لە ڕێکخستنەکانی وێبگەڕ بیسڕەوە، یان دۆخی تایبەت (Incognito) بەکاربهێنە.|إذا موبايلك مشترك: سد الصفحة ما يمسح سجل المتصفح. امسحه من إعدادات المتصفح أو استعمل التصفح الخفي (Incognito).|If you share this phone: closing the page doesn’t clear the browser history. Delete it in your browser settings, or use a private (Incognito) window.'));return f};
C.start=(title,draw)=>{const go=()=>{root.lang=langs[C.i];root.dir=C.i===2?'ltr':'rtl';document.title=t(title)+' · Agaii';$('home').href=C.home();document.querySelectorAll('nav button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===C.i)));draw()};
 document.body.classList.add('carepage');document.querySelectorAll('nav button').forEach((b,k)=>b.onclick=()=>{C.i=k;const u=new URL(location.href);u.searchParams.set('lang',langs[k]);history.replaceState(null,'',u);go()});C.redraw=go;go()};
C.show=(moved=true)=>{if(moved){scrollTo(0,0);const h=document.querySelector('#app h2,#app h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}};
return C;
})();
