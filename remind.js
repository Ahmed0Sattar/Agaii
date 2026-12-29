// Agaii Smart Daily Reminder, Notification & PWA Install Engine
// Works on every device with zero backend servers:
// 1. Browser / PWA notifications (instant test, active-tab scheduler, App Badge, and Android/Chromium Periodic Background Sync)
// 2. Exact-time native phone calendar alarms (Google Calendar + multi-slot .ics for iPhone / Android)
// 3. 1-tap PWA Install (beforeinstallprompt) + clean iOS Add-to-Home-Screen guide
// Privacy-first: settings are saved in Cache Storage ONLY after the visitor turns notifications on.
(()=>{
'use strict';
if(window.agaiiRemind&&window.agaiiRemindCenter)return;
if(!document.querySelector('link[href="remind.css"]')){
  const l=document.createElement('link');l.rel='stylesheet';l.href='remind.css';document.head.append(l);
}

// Real push while the site is closed. push-config.json is filled in by the "Turn on notifications" action (see push-worker/README.md).
// While it is empty, nothing is contacted and no invitation is shown.
let pushConfig=null;
const getPush=()=>pushConfig??=fetch('push-config.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(c=>c.endpoint&&c.vapidPublicKey?c:null).catch(()=>{pushConfig=null;return null});
const BOX='agaii-notify',STATE='./notify-state',LANGS=['ckb','ar','en'];
const dayNum=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const langIdx=(l)=>{const i=LANGS.indexOf((l||document.documentElement.lang||'ckb').toLowerCase());return i<0?0:i};
const tr=(s,l)=>s.split('|')[langIdx(l)];
const digits=(n,l)=>langIdx(l)===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

function urlBase64ToUint8(b64){
  const pad='='.repeat((4-b64.length%4)%4);
  const raw=atob((b64+pad).replace(/-/g,'+').replace(/_/g,'/'));
  return Uint8Array.from(raw,ch=>ch.charCodeAt(0));
}
const sameKey=(sub,key)=>{const k=sub.options?.applicationServerKey;return !k||String(new Uint8Array(k))===String(key)};
const tellPush=(c,path,data)=>fetch(c.endpoint+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
async function syncWebPush(reg,times,subscribe){
  const c=await getPush();
  if(!c||!reg?.pushManager)return false;
  try{
    let sub=await reg.pushManager.getSubscription();
    if(!subscribe){
      if(sub){
        await tellPush(c,'/unsubscribe',{endpoint:sub.endpoint}).catch(()=>{});
        await sub.unsubscribe().catch(()=>{});
      }
      return true;
    }
    const key=urlBase64ToUint8(c.vapidPublicKey);
    if(sub&&!sameKey(sub,key)){await sub.unsubscribe();sub=null}
    sub||=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    // Chosen times as minutes of the UTC day
    const slots=times.map(tm=>{const [h,m]=tm.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);return d.getUTCHours()*60+d.getUTCMinutes()});
    return (await tellPush(c,'/subscribe',{endpoint:sub.endpoint,slots})).ok;
  }catch{return false}
}

const load=async()=>{
  if(!('caches' in window))return null;
  try{return await (await (await caches.open(BOX)).match(STATE))?.json()||null}catch{return null}
};
const store=async s=>{
  if(!('caches' in window))return;
  await (await caches.open(BOX)).put(STATE,new Response(JSON.stringify(s),{headers:{'Content-Type':'application/json'}}));
};

// Capture standard PWA install prompt globally as early as possible
let deferredInstall=window.agaiiInstallEvent||null;
const isStandalone=()=>window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredInstall=e;
  document.dispatchEvent(new CustomEvent('agaii:installable'));
});
window.addEventListener('appinstalled',()=>{
  deferredInstall=null;
  document.dispatchEvent(new CustomEvent('agaii:installed'));
});

function announce(el,msg){
  if(el)el.textContent=msg;
  try{if(typeof document.ariaNotify==='function')document.ariaNotify(msg)}catch{}
}

const PRESETS=[
  {id:'morning',time:'09:00',label:'🌅 بەیانی (٠٩:٠٠)|🌅 الصباح (٠٩:٠٠)|🌅 Morning (09:00)'},
  {id:'afternoon',time:'14:30',label:'🌤 پاشنیوەڕۆ (١٤:٣٠)|🌤 بعد الظهر (١٤:٣٠)|🌤 Afternoon (14:30)'},
  {id:'evening',time:'21:00',label:'🌙 شەو (٢١:٠٠)|🌙 المساء (٢١:٠٠)|🌙 Evening (21:00)'}
];

const FOCUSES=[
  {id:'daily',page:'daily',label:'پێنج خولەک بۆ خۆت (ئەمڕۆ)|خمس دقائق لنفسك (اليوم)|Today’s 5-min check-in'},
  {id:'news',page:'news',label:'هەواڵی ڕۆژانەی دەروونناسی و دەروونپزیشکی|أخبار علم النفس والطب النفسي اليومية|Daily Psych & Psychiatry News'},
  {id:'cards',page:'cards',label:'٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards'},
  {id:'arena',page:'arena',hash:'#daily',label:'تەحەدای ڕۆژانەی 3D|تحدّي 3D اليومي|Daily 3D Challenge'},
  {id:'night',page:'night',label:'پەناگەی شەو (خەو)|ملاذ الليل (النوم)|Night Sanctuary (Bedtime)'},
  {id:'podcast',page:'media',hash:'#podcast',label:'ستۆدیۆی پۆدکاست|استوديو البودكاست|Podcast Studio'},
  {id:'program',page:'program',label:'بەرنامەی کورت|برامج قصيرة|Short programmes'}
];

const NEUTRAL_COPY={
  ckb:['کاتی پێنج خولەک بۆ خۆت هاتووە.','چیرۆک و هەنگاوی ئەمڕۆت ئامادەن.','کەمێک بوەستە و هەناسەیەکی هێمن بدە.','ئەمڕۆ چۆنیت؟ کەمێک کات بۆ خۆت تەرخان بکە.'],
  ar:['حان وقت خمس دقائق لنفسك.','قصة اليوم وخطوتك الصغيرة جاهزتان.','توقّف قليلاً وخذ نفساً هادئاً.','كيف حالك اليوم؟ خصّص لحظة هادئة لنفسك.'],
  en:['Time for five calm minutes for yourself.','Today’s story and small step are ready.','Pause for a moment and take a slow breath.','How are you today? Take a quiet minute for yourself.']
};

function focusUrl(focusId,lang){
  const f=FOCUSES.find(x=>x.id===focusId)||FOCUSES[0];
  if(f.id==='podcast'){
    const m=lang==='ar'?'ar-media.html':lang==='en'?'en-media.html':'media.html';
    return m+'#podcast';
  }
  return f.page+'.html?lang='+lang+(f.hash||'');
}

function isDailyDone(){
  try{
    const a=JSON.parse(localStorage.getItem('agaii.daily.v1')||'null');
    if(Array.isArray(a?.days)&&a.days.includes(dayNum()))return true;
    const h=JSON.parse(localStorage.getItem('agaii.hub.v1')||'null');
    if(h&&h.day===dayNum()&&h.done)return true;
  }catch{}
  return false;
}

async function syncAppBadge(){
  if(!('setAppBadge' in navigator))return;
  try{
    const s=await load();
    if(!s||Notification.permission!=='granted'||isDailyDone()){
      await navigator.clearAppBadge?.();
    }else{
      await navigator.setAppBadge(1);
    }
  }catch{}
}

async function fireBrowserNotification({title,body,lang,url}){
  const dir=lang==='en'?'ltr':'rtl';
  const opts={body,lang,dir,icon:'app-192.png',badge:'app-badge.png',tag:'agaii-daily',data:url};
  if('serviceWorker' in navigator){
    try{
      const reg=await navigator.serviceWorker.getRegistration();
      if(reg?.showNotification){
        await reg.showNotification(title,opts);
        return true;
      }
    }catch{}
  }
  if('Notification' in window&&Notification.permission==='granted'){
    const n=new Notification(title,opts);
    n.onclick=()=>{window.focus();location.href=url;n.close()};
    return true;
  }
  return false;
}

// Active / resumed tab scheduler (works on ALL browsers when notifications are enabled)
let ticker=null;
async function checkScheduledSlot(){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  const s=await load();
  if(!s||!Array.isArray(s.times)||!s.times.length)return;
  const now=new Date(),today=dayNum(now);
  const mins=now.getHours()*60+now.getMinutes();
  const shownToday=(s.shownDay===today&&Array.isArray(s.shownSlots))?s.shownSlots:[];
  for(const slot of s.times){
    if(shownToday.includes(slot))continue;
    const [h,m]=slot.split(':').map(Number);
    const target=h*60+m;
    // Fire if current time is within [target, target+90 min]
    if(mins>=target&&mins<=target+90){
      const l=LANGS.includes(s.lang)?s.lang:'ckb';
      const lines=NEUTRAL_COPY[l]||NEUTRAL_COPY.ckb;
      const body=lines[(today+h)%lines.length];
      const ok=await fireBrowserNotification({
        title:'ئاگایی · Agaii',
        body,
        lang:l,
        url:focusUrl(s.focus||'daily',l)
      });
      if(ok){
        await store({...s,seen:today,shown:today,shownDay:today,shownSlots:[...shownToday,slot]});
        document.dispatchEvent(new CustomEvent('agaii:notified'));
      }
      break;
    }
  }
  syncAppBadge();
}

function startTicker(){
  if(ticker)return;
  checkScheduledSlot();
  ticker=setInterval(checkScheduledSlot,60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkScheduledSlot()});
}

// Mark visit today (when already opted in) and kick off local scheduler + badge sync
load().then(s=>{
  if(s){
    store({...s,seen:dayNum()}).catch(()=>{});
    if('Notification' in window&&Notification.permission==='granted')startTicker();
    // Connect people who said yes earlier, and refresh the connection once a week
    if('Notification' in window&&Notification.permission==='granted'&&dayNum()-(s.pushDay||0)>=7){
      navigator.serviceWorker?.getRegistration().then(async reg=>{
        if(reg&&await syncWebPush(reg,s.times?.length?s.times:['21:00'],true)){const now=await load();if(now)await store({...now,pushDay:dayNum()})}
      }).catch(()=>{});
    }
  }
  syncAppBadge();
}).catch(()=>{});

// Light-dismiss fallback for browsers without native dialog[closedby] (per Modern Web Guidance)
function attachLightDismiss(dlg){
  if('closedBy' in HTMLDialogElement.prototype)return;
  const outside=(e)=>{
    const r=dlg.getBoundingClientRect();
    return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
  };
  let downOut=false;
  dlg.addEventListener('pointerdown',e=>{downOut=outside(e)});
  dlg.addEventListener('pointerup',e=>{if(downOut&&outside(e))dlg.close()});
}

function buildInstallSection(parent,lang){
  const t=s=>tr(s,lang);
  const box=document.createElement('div');
  box.className='remInstallBox';
  const h=document.createElement('h3');
  h.textContent=t('📲 ئاگایی وەک ئەپ دابمەزرێنە|📲 ثبّت ئاگایی كتطبيق|📲 Install Agaii as an App');
  box.append(h);

  const p=document.createElement('p');
  if(isStandalone()){
    p.textContent=t('✓ ئاگایی وەک ئەپ دامەزراوە لەسەر ئامێرەکەت. بە یەک کرتە هەموو ڕۆژێک دەیکەیتەوە.|✓ ئاگایی مثبّت كتطبيق على جهازك. افتحه بلمسة واحدة كل يوم.|✓ Agaii is installed as an app on your device for 1-tap daily access.');
    box.append(p);
    parent.append(box);
    return;
  }

  p.textContent=t('دامەزراندنی لەسەر شاشەی سەرەکی خۆڕاییە، بەبێ ئینتەرنێت کار دەکات و یارمەتی ئاگادارکردنەوەی ڕۆژانە دەدات.|تثبيته على الشاشة الرئيسية مجاني، يعمل دون إنترنت ويدعم الإشعارات اليومية.|Putting Agaii on your home screen is free, works offline, and improves daily reminders.');
  box.append(p);

  if(deferredInstall){
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='remInstallBtn';
    btn.textContent=t('📲 دامەزراندنی ئەپی ئاگایی ئێستا|📲 تثبيت تطبيق ئاگایی الآن|📲 Install Agaii App Now');
    const st=document.createElement('p');st.className='soft33';st.setAttribute('role','status');
    btn.onclick=async()=>{
      if(!deferredInstall)return;
      try{
        deferredInstall.prompt();
        const choice=await deferredInstall.userChoice;
        if(choice?.outcome==='accepted'){
          announce(st,t('✓ داواکاریی دامەزراندن پەسەند کرا.|✓ تم قبول التثبيت.|✓ Installation started.'));
          btn.disabled=true;
        }
      }catch{}
    };
    box.append(btn,st);
  }else{
    const ol=document.createElement('ol');ol.className='remSteps';
    const steps=isIOS()?[
      t('لە Safari دوگمەی Share (⎋) لە خوارەوە دابگرە.|في Safari اضغط زر المشاركة (⎋) في الأسفل.|In Safari, tap the Share button (⎋) at the bottom.'),
      t('بڕۆ خوارەوە و «Add to Home Screen» هەڵبژێرە.|اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).|Scroll down and choose “Add to Home Screen”.'),
      t('ئەپەکە لە شاشەی سەرەکی بکەرەوە بۆ ئاگادارکردنەوە و کاری خێرا.|افتح التطبيق من الشاشة الرئيسية للوصول السريع والإشعارات.|Open Agaii from your home screen for 1-tap access and notifications.')
    ]:[
      t('لە Chrome یان Edge لیستی گۆشەی سەرەوە (⋮) بکەرەوە.|في Chrome أو Edge افتح القائمة (⋮) في الأعلى.|Open the browser menu (⋮) in Chrome or Edge.'),
      t('«Install app» یان «Add to Home screen» هەڵبژێرە.|اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».|Select “Install app” or “Add to Home screen”.'),
      t('ئەپەکە لە شاشەی سەرەکی بکەرەوە تا ئاگادارکردنەوەی پاشبنەماش چالاک بێت.|افتحه من الشاشة الرئيسية لتفعيل إشعارات الخلفية أيضاً.|Open it from your home screen to also unlock background notifications.')
    ];
    steps.forEach(txt=>{const li=document.createElement('li');li.textContent=txt;ol.append(li)});
    box.append(ol);
  }
  parent.append(box);
}

// Shared builder used by both inline window.agaiiRemind and global modal agaiiRemindCenter
let icsUrl=null;
function renderReminderUI(box,{lang,days=30,program=false,page,inModal=false}={}){
  const curLang=LANGS.includes(lang)?lang:(LANGS[langIdx()]||'ckb');
  const t=s=>tr(s,curLang);
  const add=(p,tag,text,cls,fn)=>{
    const e=document.createElement(tag);
    if(text)e.textContent=text;
    if(cls)e.className=cls;
    if(tag==='button')e.type='button';
    if(fn)e.onclick=fn;
    p.append(e);return e;
  };

  let selectedTimes=['21:00'];
  let selectedFocus=program?'program':page==='arena'?'arena':page==='media'?'podcast':'daily';

  box.replaceChildren();
  const card=add(box,'section','','remind33');
  add(card,'h2',t('🔔 ڕۆژانە بەبیرم بهێنەرەوە|🔔 ذكّرني كل يوم|🔔 Daily reminders & notifications'));

  // 1. Multi-slot schedule chips
  const slotsWrap=add(card,'div','','remSlots');
  slotsWrap.setAttribute('role','group');
  slotsWrap.setAttribute('aria-label',t('کاتەکانی بیرهێنانەوە|أوقات التذكير|Reminder times'));

  // 2. Custom time + focus row
  const row=add(card,'div','','remRow');
  const timeLbl=add(row,'label',t('کاتی تایبەت|وقت مخصّص|Custom time'),'time33');
  const timeInput=add(timeLbl,'input');timeInput.type='time';timeInput.value='21:00';

  const focusLbl=add(row,'label',t('چی بکاتەوە؟|ماذا يفتح؟|Open'),'remPick');
  const focusSel=add(focusLbl,'select','','remSelect');
  FOCUSES.forEach(f=>{
    const o=document.createElement('option');o.value=f.id;o.textContent=t(f.label);
    if(f.id===selectedFocus)o.selected=true;
    focusSel.append(o);
  });

  // 3. Neutral lock-screen preview
  const preview=add(card,'div','','remPreview');
  preview.innerHTML='<small>'+t('🔒 پاراستنی نهێنی لەسەر شاشەی قوفڵکراو|🔒 نص محايد وآمن على شاشة القفل|🔒 Neutral lock-screen preview (private)')+'</small><strong>ئاگایی · Agaii — '+NEUTRAL_COPY[curLang][0]+'</strong>';

  // 4. Browser & Phone Notifications block
  const bellWrap=add(card,'div','','bell33');
  const statusEl=add(card,'p','','soft33');statusEl.setAttribute('role','status');

  // 5. Calendar Alarms block (works on 100% of phones even when browser is closed)
  const calWrap=add(card,'div','','remSection');
  add(calWrap,'h2',t('📅 زەنگی ڕۆژژمێری مۆبایل (کاتی ورد بۆ iPhone و Android)|📅 منبّه تقويم الهاتف (وقت دقيق لـ iPhone و Android)|📅 Exact-time phone calendar alarms (iPhone & Android)'));
  const ways=add(calWrap,'div','','ways33');
  const gCal=add(ways,'a','Google Calendar');gCal.target='_blank';gCal.rel='noopener noreferrer';
  const icsLink=add(ways,'a',t('iPhone / ڕۆژژمێری مۆبایل (.ics)|iPhone / تقويم الهاتف (.ics)|iPhone / Calendar alarm (.ics)'));
  icsLink.download='agaii-daily-reminder.ics';
  add(calWrap,'p',t('بیرهێنانەوەکە بۆ |يستمر التذكير |Repeats for ')+digits(days,curLang)+t(' ڕۆژ دووبارە دەبێتەوە، تەنانەت کاتێک وێبگەڕ داخراوە. تەنها ناونیشانێکی سادە دەردەکەوێت.| يوماً حتى لو كان المتصفح مغلقاً، بعنوان محايد وبسيط.| days even when the browser is closed, using a neutral title.'),'soft33');

  // 6. Install App section (shown in modal, or if installable inline)
  const installHost=add(card,'div');

  const title=t('٥ خولەک بۆ خۆم|٥ دقائق لنفسي|5 minutes for myself');
  const pad=x=>String(x).padStart(2,'0');
  const localStamp=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';

  function getActiveTimes(){
    const list=[...new Set(selectedTimes.filter(v=>/^\d\d:\d\d$/.test(v)))];
    return list.length?list:[/^\d\d:\d\d$/.test(timeInput.value)?timeInput.value:'21:00'];
  }

  function rebuildCalendar(){
    const times=getActiveTimes();
    const targetUrl=new URL(focusUrl(selectedFocus,curLang),location.href).href;
    const rule='RRULE:FREQ=DAILY;COUNT='+days;
    const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
    const dtStamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';

    // Google Calendar uses the first selected slot
    const [h0,m0]=times[0].split(':').map(Number);
    const d0=new Date();d0.setHours(h0,m0,0,0);
    if(program||d0<=new Date())d0.setDate(d0.getDate()+1);
    const end0=new Date(+d0+6e5);
    const q=new URLSearchParams({action:'TEMPLATE',text:title,details:targetUrl,dates:localStamp(d0)+'/'+localStamp(end0),recur:rule});
    if(zone)q.set('ctz',zone);
    gCal.href='https://calendar.google.com/calendar/render?'+q;

    // .ics includes ALL selected daily slots!
    const events=times.map((tm,idx)=>{
      const [h,m]=tm.split(':').map(Number);
      const d=new Date();d.setHours(h,m,0,0);
      if(program||d<=new Date())d.setDate(d.getDate()+1);
      const end=new Date(+d+6e5);
      return ['BEGIN:VEVENT','UID:'+Date.now()+'-'+idx+'@agaii','DTSTAMP:'+dtStamp,'DTSTART:'+localStamp(d),'DTEND:'+localStamp(end),rule,'SUMMARY:'+title,'URL:'+targetUrl,'CLASS:PRIVATE','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:'+title,'END:VALARM','END:VEVENT'].join('\r\n');
    }).join('\r\n');
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Agaii//DailyReminder//EN',events,'END:VCALENDAR',''].join('\r\n');
    if(icsUrl)URL.revokeObjectURL(icsUrl);
    icsUrl=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
    icsLink.href=icsUrl;
  }

  function syncSlots(){
    slotsWrap.replaceChildren();
    PRESETS.forEach(p=>{
      const on=selectedTimes.includes(p.time);
      const b=add(slotsWrap,'button',t(p.label),'remSlot',()=>{
        if(selectedTimes.includes(p.time)){
          if(selectedTimes.length>1)selectedTimes=selectedTimes.filter(x=>x!==p.time);
        }else{
          selectedTimes=[...selectedTimes,p.time].sort();
        }
        timeInput.value=selectedTimes[0];
        syncSlots();rebuildCalendar();saveIfEnabled();
      });
      b.setAttribute('aria-pressed',String(on));
    });
  }

  timeInput.oninput=()=>{
    if(!/^\d\d:\d\d$/.test(timeInput.value))return;
    // Keep any preset slots that are still selected and add/update custom time
    const presetTimes=new Set(PRESETS.map(p=>p.time));
    const kept=selectedTimes.filter(x=>presetTimes.has(x));
    selectedTimes=[...new Set([...kept,timeInput.value])].sort();
    if(!selectedTimes.includes(timeInput.value))selectedTimes=[timeInput.value];
    syncSlots();rebuildCalendar();saveIfEnabled();
  };
  focusSel.onchange=()=>{selectedFocus=focusSel.value;rebuildCalendar();saveIfEnabled()};

  async function saveIfEnabled(){
    const s=await load();
    if(!s)return;
    const times=getActiveTimes();
    await store({...s,lang:curLang,times,focus:selectedFocus});
    try{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await syncWebPush(reg,times,true)}catch{}
    document.dispatchEvent(new CustomEvent('agaii:remindchange'));
  }

  async function renderBellControls(){
    bellWrap.replaceChildren();
    if(!('Notification' in window)){
      add(bellWrap,'span',t('ئەم وێبگەڕە ئاگادارکردنەوەی ناوخۆیی نییە — زەنگی ڕۆژژمێر لە خوارەوە بەکاربهێنە.|هذا المتصفح لا يدعم الإشعارات — استخدم منبّه التقويم أدناه.|This browser doesn’t support web notifications — use the exact-time calendar alarm below.'),'soft33');
      return;
    }
    const s=await load();
    const active=!!s&&Notification.permission==='granted';
    if(active){
      add(bellWrap,'b',t('🔔 ئاگادارکردنەوە چالاکە|🔔 الإشعارات مفعّلة|🔔 Notifications ON'));
      add(bellWrap,'button',t('تاقیکردنەوەی ئاگادارکردنەوە|جرّب إشعاراً الآن|Send test notification'),'',async()=>{
        const ok=await fireBrowserNotification({
          title:'ئاگایی · Agaii',
          body:NEUTRAL_COPY[curLang][0],
          lang:curLang,
          url:focusUrl(selectedFocus,curLang)
        });
        announce(statusEl,ok
          ?t('✓ ئاگادارکردنەوەی تاقیکاری نێردرا.|✓ تم إرسال إشعار تجريبي.|✓ Test notification sent.')
          :t('ئاگادارکردنەوە نەدەرکەوت — دڵنیابە لە مۆڵەتی سیستەم.|لم يظهر الإشعار — تحقّق من أذونات الجهاز.|Notification blocked by device settings.'));
      });
      add(bellWrap,'button',t('ناچالاککردن|إيقاف|Turn off'),'',async()=>{
        try{
          const reg=await navigator.serviceWorker?.getRegistration();
          if(reg){
            await syncWebPush(reg,[],false);
            await reg.periodicSync?.unregister('agaii-daily');
          }
        }catch{}
        if('caches' in window)await caches.delete(BOX);
        await syncAppBadge();
        announce(statusEl,t('ئاگادارکردنەوە ناچالاک کرا.|تم إيقاف الإشعارات.|Notifications turned off.'));
        document.dispatchEvent(new CustomEvent('agaii:remindchange'));
        renderBellControls();
      });
    }else{
      add(bellWrap,'button',t('🔔 چالاککردنی ئاگادارکردنەوەی ڕۆژانە|🔔 فعّل الإشعارات اليومية|🔔 Turn on daily notifications'),'remPrimary',async()=>{
        let perm=Notification.permission;
        if(perm!=='granted'){
          try{perm=await Notification.requestPermission()}catch{perm='denied'}
        }
        if(perm!=='granted'){
          announce(statusEl,t('ڕێگە بە ئاگادارکردنەوە نەدراوە. دەتوانیت زەنگی ڕۆژژمێر لە خوارەوە بەکاربهێنیت.|لم يُسمح بالإشعارات. يمكنك استخدام منبّه التقويم أدناه.|Notifications were blocked. You can still use the exact-time calendar alarm below.'));
          return;
        }
        const times=getActiveTimes();
        let bgOk=false,pushOk=false;
        if('serviceWorker' in navigator){
          try{
            await navigator.serviceWorker.register('./sw.js');
            const reg=await navigator.serviceWorker.ready;
            pushOk=await syncWebPush(reg,times,true);
            if('periodicSync' in reg){
              const permSync=await navigator.permissions?.query({name:'periodic-background-sync'}).catch(()=>null);
              if(permSync?.state==='granted'){
                await reg.periodicSync.register('agaii-daily',{minInterval:12*60*60*1000});
                bgOk=true;
              }
            }
          }catch{}
        }
        await store({lang:curLang,times,focus:selectedFocus,seen:dayNum(),shown:0,shownDay:0,shownSlots:[],pushDay:pushOk?dayNum():0});
        startTicker();
        await syncAppBadge();
        await fireBrowserNotification({
          title:'ئاگایی · Agaii',
          body:t('✓ ئاگادارکردنەوەی ڕۆژانەت چالاک کرا!|✓ تم تفعيل تذكيرك اليومي!|✓ Your daily Agaii reminder is now on!'),
          lang:curLang,
          url:focusUrl(selectedFocus,curLang)
        });
        announce(statusEl,pushOk
          ?t('✓ ئاگادارکردنەوەی ڕاستەقینەی سەر شاشە چالاک کرا! بەبێ هیچ نووسینێکی تایبەت.|✓ تم تفعيل إشعارات شاشة القفل بنجاح وبخصوصية تامة!|✓ Lock-screen Web Push turned on with zero personal text sent!')
          :bgOk
            ?t('✓ چالاک کرا لەگەڵ ئاگادارکردنەوەی پاشبنەما! بۆ کاتی سەد لە سەد ورد، ڕۆژژمێریش دابنێ.|✓ تم التفعيل مع إشعارات الخلفية! لوقت دقيق تماماً أضف التقويم أيضاً.|✓ Turned on with background sync! Add a calendar alarm below too for exact lock-screen timing.')
            :t('✓ چالاک کرا! کاتێک ئاگایی کراوەیە ئاگادارت دەکاتەوە. بۆ زەنگی کاتی ورد کاتێک وێبگەڕ داخراوە، ئەپەکە دابمەزرێنە یان ڕۆژژمێر هەڵبژێرە.|✓ تم التفعيل! سيذكّرك عند فتح المتصفح، وللتنبيه الدقيق عند إغلاقه ثبّت التطبيق أو أضف التقويم أدناه.|✓ Turned on! You’ll get reminders while Agaii is open. For exact alerts when closed, install the app or tap Calendar Alarm below.'));
        document.dispatchEvent(new CustomEvent('agaii:remindchange'));
        renderBellControls();
      });
    }
  }

  // Hydrate previously saved preferences if notifications are active
  load().then(s=>{
    if(s){
      if(Array.isArray(s.times)&&s.times.length){selectedTimes=s.times;timeInput.value=s.times[0]}
      if(s.focus&&FOCUSES.some(f=>f.id===s.focus)){selectedFocus=s.focus;focusSel.value=s.focus}
    }
    syncSlots();
    rebuildCalendar();
    renderBellControls();
    if(inModal||deferredInstall||!isStandalone())buildInstallSection(installHost,curLang);
  }).catch(()=>{
    syncSlots();rebuildCalendar();renderBellControls();
    if(inModal||deferredInstall)buildInstallSection(installHost,curLang);
  });
}

// Backwards-compatible inline API
window.agaiiRemind=(box,opts={})=>renderReminderUI(box,{...opts,inModal:false});

// Global Notification & Install Center Modal (<dialog closedby="any">)
let modal=null;
function openCenter(opts={}){
  const curLang=LANGS.includes(opts.lang)?opts.lang:(LANGS[langIdx()]||'ckb');
  const t=s=>tr(s,curLang);
  if(!modal){
    modal=document.createElement('dialog');
    modal.className='remindModal';
    modal.setAttribute('closedby','any');
    modal.setAttribute('aria-labelledby','remModalTitle');
    document.body.append(modal);
    attachLightDismiss(modal);
  }
  modal.replaceChildren();
  const head=document.createElement('div');head.className='remHead';
  const title=document.createElement('h1');title.id='remModalTitle';
  title.textContent=t('🔔 ئاگادارکردنەوە و بیرهێنانەوەی ڕۆژانە|🔔 الإشعارات والتذكير اليومي|🔔 Daily Notifications & Reminders');
  const close=document.createElement('button');close.type='button';close.className='remClose';close.textContent='×';
  close.setAttribute('aria-label',t('داخستن|إغلاق|Close'));
  close.onclick=()=>modal.close();
  head.append(title,close);
  const body=document.createElement('div');
  modal.append(head,body);
  renderReminderUI(body,{...opts,lang:curLang,inModal:true});
  modal.showModal();
  modal.scrollTop=0;
}

window.agaiiRemindCenter={
  open:openCenter,
  getState:async()=>{
    const s=await load();
    return {
      enabled:!!s&&('Notification' in window)&&Notification.permission==='granted',
      times:s?.times||[],
      focus:s?.focus||'daily',
      installed:isStandalone(),
      canInstall:!!deferredInstall
    };
  },
  canInstall:()=>!!deferredInstall,
  isInstalled:isStandalone,
  promptInstall:async()=>{
    if(!deferredInstall)return false;
    deferredInstall.prompt();
    const res=await deferredInstall.userChoice.catch(()=>null);
    return res?.outcome==='accepted';
  },
  syncBadge:syncAppBadge
};

/* Invitation for every visitor: one small bar, one tap. The phone itself then asks for permission. */
(()=>{
const KEY='agaii.invite.v1',INSTALL='agaii.install.v1',QUIET=/\/(feelings|hard|family|teach|first-visit|faith|directory|clinicians|now|firstaid|reset|check|treat|story|help|health|card|chat|visit|founder|creator)(\.html)?$/;
const memory=(k=KEY)=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}};
const remember=(o,k=KEY)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch{}};
const rested=k=>{const m=memory(k);return !((m.no||0)>=3||(m.no&&dayNum()-m.day<7))};
const refuse=k=>remember({no:(memory(k).no||0)+1,day:dayNum()},k);
// Instagram, Facebook, TikTok and Snapchat open links in their own window, which can't add to the home screen
const inApp=/Instagram|FBAN|FBAV|FB_IAB|Snapchat|musical_ly|TikTok|BytedanceWebview/i.test(navigator.userAgent);
const phone=isIOS()||/android/i.test(navigator.userAgent);
const usable=()=>!inApp&&('Notification' in window&&Notification.permission==='default'&&'PushManager' in window&&'serviceWorker' in navigator);
const busy=()=>document.hidden||document.querySelector('dialog[open],#game.big')||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');

async function offer(){
  if(QUIET.test(location.pathname))return;
  // Home screen first, because reminders on iPhone need it. One bar per page.
  if(!isStandalone()&&rested(INSTALL)&&(deferredInstall||isIOS()||(inApp&&phone)))return calmly(showInstall);
  if(!usable()||!rested(KEY)||await load()||!await getPush())return;
  calmly(show);
}
function calmly(fn){
  if(!busy())return fn();
  let tries=0;
  const wait=setInterval(()=>{if(!busy()){clearInterval(wait);fn()}else if(++tries>40)clearInterval(wait)},3000);
}
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';return e};
const SHARE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M7 11H5v10h14V11h-2"/></svg>',
 PLUS='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8m-4-4h8"/></svg>',
 DOTS='<b aria-hidden="true">•••</b>',CHECK='<b aria-hidden="true">✓</b>';

function showInstall(){
  if(document.querySelector('.remInvite'))return;
  const lang=LANGS[langIdx()],t=s=>tr(s,lang);
  const bar=document.createElement('section');bar.className='remInvite';bar.setAttribute('aria-labelledby','remInviteT');
  const top=el('div','','remInviteTop'),icon=new Image(46,46);icon.src='app-192.png';icon.alt='';
  const words=document.createElement('div'),h=el('strong',t('ئاگایی بخەرە سەر شاشەی مۆبایلەکەت|أضف ئاگایی إلى شاشة هاتفك|Add Agaii to your home screen'));h.id='remInviteT';
  words.append(h,el('p',t('وەک ئەپ دەکرێتەوە. بەخۆڕایی، بەبێ App Store.|يفتح كتطبيق. مجاناً وبدون متجر التطبيقات.|Opens like an app. Free, no app store needed.')));
  top.append(icon,words);
  const row=el('div','','remInviteRow'),yes=el('button',t('زیادی بکە|أضفه|Add it'),'yes'),no=el('button',t('ئێستا نا|ليس الآن|Not now'));
  no.onclick=()=>{refuse(INSTALL);bar.remove()};
  const guide=(steps,done)=>{
    const ol=el('ol','','remGuide');
    steps.forEach(([pic,text])=>{const li=document.createElement('li'),i=el('span','','remPic');i.innerHTML=pic;li.append(i,el('span',t(text)));ol.append(li)});
    words.querySelector('p').remove();row.replaceChildren(...done);row.before(ol);
  };
  const finish=el('button',t('تەواو|تم|Done'),'yes');finish.onclick=()=>{remember({no:3,day:dayNum()},INSTALL);bar.remove()};
  yes.onclick=async()=>{
    if(inApp){
      const copy=el('button',t('کۆپیکردنی بەستەر|انسخ الرابط|Copy the link'),'yes');
      copy.onclick=async()=>{try{await navigator.clipboard.writeText(new URL('./',location.href).href);copy.textContent=t('✓ کۆپی کرا|✓ تم النسخ|✓ Copied')}catch{copy.textContent='ahmed0sattar.github.io/Agaii'}};
      guide(isIOS()
        ?[[DOTS,'دوگمەی سێ خاڵ دابگرە.|اضغط زر النقاط الثلاث.|Tap the three dots.'],[SHARE,'لە Safari بیکەرەوە، یان بەستەرەکە کۆپی بکە و لەوێ دایبنێ.|افتحه في Safari، أو انسخ الرابط والصقه هناك.|Open it in Safari, or copy the link and paste it there.'],[PLUS,'لەوێ دووبارە «زیادی بکە» دابگرە.|اضغط «أضفه» هناك مرة أخرى.|Tap “Add it” again there.']]
        :[[DOTS,'دوگمەی سێ خاڵ دابگرە.|اضغط زر النقاط الثلاث.|Tap the three dots.'],[SHARE,'لە Chrome بیکەرەوە، یان بەستەرەکە کۆپی بکە و لەوێ دایبنێ.|افتحه في Chrome، أو انسخ الرابط والصقه هناك.|Open it in Chrome, or copy the link and paste it there.'],[PLUS,'لەوێ دووبارە «زیادی بکە» دابگرە.|اضغط «أضفه» هناك مرة أخرى.|Tap “Add it” again there.']],[copy,no]);
      no.textContent=t('داخستن|إغلاق|Close');
      return;
    }
    if(isIOS()){
      guide([
        [SHARE,'دوگمەی Share دابگرە. ئەگەر نایبینیت، سەرەتا ••• دابگرە.|اضغط زر المشاركة (Share). إن لم تجده فاضغط ••• أولاً.|Tap Share. If you don’t see it, tap ••• first.'],
        [PLUS,'«Add to Home Screen» هەڵبژێرە. ئەگەر نایبینیت، «View More» دابگرە یان بڕۆ خوارەوە.|اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen). إن لم تجده فاضغط «عرض المزيد» (View More) أو انزل للأسفل.|Choose “Add to Home Screen”. If you don’t see it, tap “View More” or scroll down.'],
        [CHECK,'«Open as Web App» با کراوە بێت، دواتر «Add» دابگرە.|اترك «Open as Web App» مفعّلاً ثم اضغط «إضافة» (Add).|Leave “Open as Web App” on, then tap “Add”.']
      ],[finish,no]);
      return;
    }
    const e=deferredInstall;if(!e){bar.remove();openCenter({lang});return}
    deferredInstall=null;window.agaiiInstallEvent=null;
    try{
      e.prompt();
      if((await e.userChoice)?.outcome==='accepted'){remember({no:3,day:dayNum()},INSTALL);
        h.textContent=t('✓ ئاگایی زیاد دەکرێت|✓ تجري إضافة ئاگایی|✓ Agaii is being added');h.setAttribute('role','status');
        words.querySelector('p').textContent=t('چەند چرکەیەکی تر لە شاشەی مۆبایلەکەت یان لیستی ئەپەکاندا دەیبینیت.|ستجده خلال ثوانٍ على شاشة هاتفك أو في قائمة التطبيقات.|In a few seconds you’ll find it on your home screen or in your app list.');
        row.remove();setTimeout(()=>{bar.remove();offer().catch(()=>{})},6000);return}
    }catch{}
    refuse(INSTALL);bar.remove();
  };
  row.append(yes,no);bar.append(top,row);document.body.append(bar);
}
function show(){
  if(document.querySelector('.remInvite'))return;
  const lang=LANGS[langIdx()],t=s=>tr(s,lang);
  const bar=document.createElement('section');
  bar.className='remInvite';bar.setAttribute('aria-labelledby','remInviteT');
  const h=el('strong',t('🔔 ڕۆژانە یەک بیرهێنانەوەی هێمن؟|🔔 تذكير هادئ واحد كل يوم؟|🔔 One gentle reminder a day?'));h.id='remInviteT';
  const p=el('p',t('نزیکەی کاتژمێر ٩ی شەو. نووسینەکە سادەیە و هیچ شتێکی تایبەتت دەرناخات. تەنها ناونیشانی ئاگادارکردنەوەی مۆبایلەکەت و کاتەکە هەڵدەگیرێن. هەرکات بتەوێت دەیکوژێنیتەوە.|نحو الساعة ٩ مساءً. نص بسيط لا يكشف شيئاً خاصاً. نحفظ فقط عنوان إشعارات هاتفك والوقت، ويمكنك إيقافه متى شئت.|Around 9 pm. The words are neutral and show nothing private. We keep only your phone’s notification address and the time. Turn it off whenever you like.'));
  const row=el('div','','remInviteRow');
  const yes=el('button',t('بەڵێ، چالاکی بکە|نعم، فعّله|Yes, turn it on'),'yes'),no=el('button',t('ئێستا نا|ليس الآن|Not now'));
  const st=el('p','','remInviteSt');st.setAttribute('role','status');
  no.onclick=()=>{refuse(KEY);bar.remove()};
  yes.onclick=async()=>{
    yes.disabled=true;
    let perm='denied';try{perm=await Notification.requestPermission()}catch{}
    if(perm!=='granted'){
      yes.disabled=false;refuse(KEY);
      announce(st,t('مۆبایلەکە ڕێگەی نەدا. دەتوانیت دواتر لە «هەموو ئامرازەکان» چالاکی بکەیت.|لم يسمح الهاتف بذلك. يمكنك تفعيله لاحقاً من «كل الأدوات».|Your phone didn’t allow it. You can turn it on later from “All tools”.'));
      no.textContent=t('داخستن|إغلاق|Close');return;
    }
    announce(st,t('کەمێک چاوەڕێ بە…|لحظة…|One moment…'));
    const times=['21:00'];let ok=false;
    try{await navigator.serviceWorker.register('./sw.js');ok=await syncWebPush(await navigator.serviceWorker.ready,times,true)}catch{}
    if(!ok){
      yes.disabled=false;
      announce(st,t('پەیوەندییەکە سەرکەوتوو نەبوو. ئینتەرنێتەکەت بپشکنە و دووبارە هەوڵ بدەرەوە.|لم ينجح الاتصال. تحقق من الإنترنت وحاول مرة أخرى.|That didn’t connect. Check your internet and try again.'));return;
    }
    await store({lang,times,focus:'daily',seen:dayNum(),shown:0,shownDay:0,shownSlots:[],pushDay:dayNum()});
    startTicker();document.dispatchEvent(new CustomEvent('agaii:remindchange'));
    h.textContent=t('✓ چالاک کرا|✓ تم التفعيل|✓ It’s on');
    p.textContent=t('شەوانە نزیکەی کاتژمێر ٩ بیرت دەهێنینەوە.|سنذكّرك كل مساء نحو الساعة ٩.|We’ll remind you each evening around 9 pm.');
    st.textContent='';yes.disabled=false;yes.textContent=t('گۆڕینی کات|تغيير الوقت|Change the time');yes.onclick=()=>{bar.remove();openCenter({lang})};
    no.textContent=t('داخستن|إغلاق|Close');no.onclick=()=>bar.remove();
  };
  row.append(yes,no);bar.append(h,p,row,st);document.body.append(bar);
}
setTimeout(()=>offer().catch(()=>{}),5000);
// Chrome sometimes says a little later that the site can be added
document.addEventListener('agaii:installable',()=>setTimeout(()=>{if(!document.querySelector('.remInvite'))offer().catch(()=>{})},5000),{once:true});
})();
})();
