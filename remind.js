// A daily reminder that the visitor chooses. Two ways:
// 1. a repeating event in their own calendar (works on every phone)
// 2. a notification from this browser, only where it can wake up by itself (installed app on Android)
(()=>{
'use strict';
if(window.agaiiRemind)return;
if(!document.querySelector('link[href="remind.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='remind.css';document.head.append(l)}
const BOX='agaii-notify',STATE='./notify-state',day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const load=async()=>{try{return await (await (await caches.open(BOX)).match(STATE))?.json()||null}catch{return null}};
const store=async s=>(await caches.open(BOX)).put(STATE,new Response(JSON.stringify(s)));
// Visiting today means no notification today
if('caches' in window)load().then(s=>{if(s)store({...s,seen:day()})}).catch(()=>{});
let url,time='20:00';
window.agaiiRemind=(box,{lang,days=30,program=false,page})=>{
 const i=Math.max(0,['ckb','ar','en'].indexOf(lang)),t=s=>s.split('|')[i],digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 const add=(p,tag,text,cls,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e};
 const title=t('٥ خولەک بۆ خۆم|٥ دقائق لنفسي|5 minutes for myself'),link=new URL((page||(program?'program':'daily'))+'.html?lang='+lang,location.href).href;
 box.replaceChildren();const card=add(box,'section','','remind33');
 add(card,'h2',t('ڕۆژانە بەبیرم بهێنەرەوە|ذكّرني كل يوم|Remind me every day'));
 const l=add(card,'label',t('کاتژمێر|الوقت|Time'),'time33'),input=add(l,'input');input.type='time';input.value=time;
 const r=add(card,'div','','ways33'),g=add(r,'a','Google Calendar'),f=add(r,'a',t('iPhone یان ڕۆژژمێری تر|iPhone أو تقويم آخر|iPhone or other calendar'));
 g.target='_blank';g.rel='noopener noreferrer';f.download='agaii.ics';
 add(card,'p',t('بیرهێنانەوەکە بۆ |يستمر التذكير |The reminder repeats for ')+digits(days)+t(' ڕۆژ دووبارە دەبێتەوە. لە ڕۆژژمێرەکەتدا تەنها نووسراوە «| يوماً. لا يظهر في تقويمك إلا «| days. Your calendar only shows “')+title+t('» و بەستەری ماڵپەڕەکە.|» ورابط الموقع.|” and the site link.'),'soft33');
 const pad=x=>String(x).padStart(2,'0'),local=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';
 function build(){
  const ok=/^\d\d:\d\d$/.test(input.value);r.hidden=!ok;if(!ok)return;time=input.value;
  const [h,m]=time.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);
  // In a programme today's step is already done, so start tomorrow
  if(program||d<=new Date())d.setDate(d.getDate()+1);const end=new Date(+d+6e5),rule='RRULE:FREQ=DAILY;COUNT='+days;
  const q=new URLSearchParams({action:'TEMPLATE',text:title,details:link,dates:local(d)+'/'+local(end),recur:rule});
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;if(zone)q.set('ctz',zone);g.href='https://calendar.google.com/calendar/render?'+q;
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Agaii//Reminder//EN','BEGIN:VEVENT','UID:'+Date.now()+'@agaii','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+local(d),'DTEND:'+local(end),rule,'SUMMARY:'+title,'URL:'+link,'CLASS:PRIVATE','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:'+title,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));f.href=url
 }
 input.oninput=build;build();
 // Notifications from this browser
 if(!('Notification' in window)||!('serviceWorker' in navigator)||!('PeriodicSyncManager' in window))return;
 const n=add(card,'div','','bell33'),say=add(card,'p','','soft33');say.setAttribute('role','status');
 async function show(){
  const s=await load(),on=!!s&&Notification.permission==='granted';n.replaceChildren();
  if(on){add(n,'b',t('🔔 ئاگادارکردنەوەی ئاگایی چالاکە|🔔 إشعارات ئاگایی مفعّلة|🔔 Agaii notifications are on'));add(n,'button',t('ناچالاکی بکە|أوقفها|Turn off'),'',off)}
  else add(n,'button',t('🔔 ئاگادارکردنەوە لەم مۆبایلەدا چالاک بکە|🔔 فعّل الإشعارات على هذا الهاتف|🔔 Turn on notifications on this phone'),'',start)
 }
 async function off(){try{const reg=await navigator.serviceWorker.getRegistration();await reg?.periodicSync?.unregister('agaii-daily')}catch{}await caches.delete(BOX);say.textContent=t('ناچالاک کرا.|تم الإيقاف.|Turned off.');show()}
 async function start(){
  let can='denied';try{can=(await navigator.permissions.query({name:'periodic-background-sync'})).state}catch{}
  if(can!=='granted'){say.textContent=t('سەرەتا ئاگایی دابمەزرێنە: لە لیستی Chrome دا «Add to Home screen» هەڵبژێرە، پاشان لەوێوە بیکەرەوە و دووبارە هەوڵ بدەرەوە.|ثبّت ئاگایی أولاً: اختر «Add to Home screen» من قائمة Chrome، ثم افتحه من هناك وحاول مجدداً.|Install Agaii first: choose “Add to Home screen” in the Chrome menu, open it from there and try again.');return}
  if(await Notification.requestPermission()!=='granted'){say.textContent=t('ڕێگە بە ئاگادارکردنەوە نەدراوە. دەتوانیت ڕۆژژمێر بەکاربهێنیت.|لم يُسمح بالإشعارات. يمكنك استعمال التقويم.|Notifications weren’t allowed. You can use the calendar instead.');return}
  try{await navigator.serviceWorker.register('./sw.js');const reg=await navigator.serviceWorker.ready;await reg.periodicSync.register('agaii-daily',{minInterval:72e6});await store({lang,seen:day(),shown:0});
   say.textContent=t('چالاک کرا. نزیکەی ڕۆژی جارێک دێت، بەڵام کاتەکەی مۆبایلەکەت دیاری دەکات. بۆ کاتێکی دیاریکراو، ڕۆژژمێر بەکاربهێنە.|تم التفعيل. يصل نحو مرة يومياً، لكن هاتفك يحدّد الوقت. لوقت محدد استعمل التقويم.|Turned on. It comes about once a day, but your phone chooses the time. For an exact time, use the calendar.')
  }catch{say.textContent=t('لەم مۆبایلەدا کار ناکات. ڕۆژژمێر بەکاربهێنە.|لا تعمل على هذا الهاتف. استعمل التقويم.|This doesn’t work on this phone. Use the calendar instead.')}
  show()
 }
 show()
}
})();
