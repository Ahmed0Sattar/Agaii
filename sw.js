const cacheName='agaii-offline-144';
const files=['lantern.html','lantern.css','lantern.webp','lantern.js','lantern-gfx.js','lantern-world.js','lantern-levels.js','lantern-loop.js','lantern-walker.js','lantern-night.js','lantern-sound.js','lantern-tales.js','lantern-places.js','lantern-stories.js','lantern-film.js','ask.js','menu.js','data/find.js','guide.html','guide.js','pagehelp.js','data/guide.js','feelings.html','hard.html','family.html','teach.html','first-visit.html','faith.html','students.html','voice.html','directory.html','clinicians.html','mod.js','mod.css','family.js','directory.js','clinicians.js','data/feelings.js','data/hard.js','data/family.js','data/teach.js','data/first-visit.js','data/treat.js','data/faith.js','data/students.js','data/voice.js','data/directory.js','care.js','care.css','reset.html','reset.js','safety-words.js','story.html','hiwa.js','hiwa-data.js','check.html','check.js','treat.html','seal.js','seal.css','reviews.js','firstaid.html','firstaid.css','firstaid.js','calm.js','calm.css','health.html','health.css','health.js','health-data.js','qr.js','card.html','card.js','bazaar.html','bazaar.css','bazaar.js','bazaar-3d.js','media-studio-engine.js','count.js','app-maskable.png','app-badge.png','app-180.png','app-192.png','app-512.png','base-ui.css','summit.css','valley.svg','bloom.svg','news.html','news.js','news-data.js','news-feed.json','night.html','night.css','night.js','cards.html','cards.css','cards.js','chat.html','chat.css','chat.js','help.html','social-course.html','social-data.js','brave.html','brave.css','brave.js','daily-hub.css','daily-hub.js','start.html','start.css','start.js','arena.html','arena.css','arena-3d.js','arena-coach.js','arena-gfx.js','arena-levels.js','arena.js','podcast-data.js','anxiety-course.html','anxiety-data.js','worry-journal.html','worry-journal.css','worry-journal.js','sleep-course.html','sleep-data.js','sleep-diary.html','sleep-diary.css','sleep-diary.js','detective.html','detective.js','detective-data.js','depression-course.html','depression-data.js','focuslab.html','ocd-course.html','ocd-data.js','panic-course.html','panic-data.js','course-sheet.js','course.html','course.css','course.js','course-data.js','life.html','life.css','life-stories.js','life.js','visit.html','visit.css','visit.js','thought.html','thought.css','thought.js','founder.html','founder.css','founder.js','question.html','question.css','question.js','question-data.js','program.html','program.css','program.js','program-data.js','remind.css','remind.js','guide-360.webp','guide-760.webp','simple.css','simple.js','patients.html','hospital.html','gym.html','gym.css','gym.js','recall-box.js','palace.html','palace.css','palace.js','palace-3d.js','palace-data.js','dictionary.html','dictionary.css','dictionary.js','poli12.css','poli12.js','creator.html','arcade.html','arcade.css','arcade.js','arcade-data.js','garden.css','garden.js','vault.css','vault.js','sos.css','sos.js','daily.html','daily.css','daily.js','daily-content.js','weekly.html','weekly.css','weekly.js','history28.js','study.html','study.css','study.js','why.html','why.js','why.css','bonds.html','bonds.js','bonds.css','together.html','together.js','together.css','story.js','discover.html','discover.js','discover.css','say.html','say.js','say.css','ckb-sleep.html','ar-sleep.html','en-sleep.html','now.html','now.js','now.css','myday.js','./','paths.html','academy.html','academy.js','explore.js','report.js','ckb-about.html','ar-about.html','en-about.html','explore.css','academy.css','conversations.html','conversations.js','paths.js','paths.css','topic.css','topic.js','en-stress.html','en-problem-solving.html','en-mindfulness.html','en-reframe.html','en-esteem.html','en-daily.html','en-relations.html','en-loneliness.html','en-anger.html','ar-stress.html','ar-problem-solving.html','ar-mindfulness.html','ar-reframe.html','ar-esteem.html','ar-daily.html','ar-relations.html','ar-loneliness.html','ar-anger.html','ckb-stress.html','ckb-problem-solving.html','ckb-mindfulness.html','ckb-reframe.html','ckb-esteem.html','ckb-daily.html','ckb-relations.html','ckb-loneliness.html','ckb-anger.html','ar.html','en.html','lab.html','media.html','en-media.html','ar-media.html','media.js','media.css','wellness.html','wellness.css','wellness.js','lab.css','brain.js','lab.js','lab-more.js','app.webmanifest','app.js','illustrations.js','home.css','home.js','checkin.js','community.js','platform.js','style.css','checkin.css','community.css','platform.css','Bold.woff','Regular.woff','library.webp','guide.webp','logo.webp'].map(f=>new URL(f,self.registration.scope).href);
// Articles load after the essentials, so one failed page can't block installation
const articles=['ckb-money.html','ckb-interview.html','ckb-parenting.html','ckb-family.html','ar-money.html','ar-interview.html','ar-parenting.html','ar-family.html','en-money.html','en-interview.html','en-parenting.html','en-family.html','ar-adhd.html','ar-agoraphobia.html','ar-alcohol.html','ar-anorexia.html','ar-antidepressants.html','ar-anxiety.html','ar-apnoea.html','ar-autism.html','ar-bdd.html','ar-binge.html','ar-bipolar.html','ar-bulimia.html','ar-cbt.html','ar-dementia.html','ar-depression.html','ar-dyslexia.html','ar-gad.html','ar-gambling.html','ar-grief.html','ar-health-anxiety.html','ar-hoarding.html','ar-insomnia.html','ar-legs.html','ar-memory.html','ar-mutism.html','ar-nightmares.html','ar-ocd.html','ar-panic.html','ar-paralysis.html','ar-personality.html','ar-phobias.html','ar-pms.html','ar-postnatal.html','ar-postpartum-psychosis.html','ar-psychosis.html','ar-seasonal.html','ar-separation.html','ar-smoking.html','ar-social.html','ar-tics.html','ar-trauma.html','ckb-adhd.html','ckb-agoraphobia.html','ckb-alcohol.html','ckb-anorexia.html','ckb-antidepressants.html','ckb-anxiety.html','ckb-apnoea.html','ckb-autism.html','ckb-bdd.html','ckb-binge.html','ckb-bipolar.html','ckb-bulimia.html','ckb-cbt.html','ckb-dementia.html','ckb-depression.html','ckb-dyslexia.html','ckb-gad.html','ckb-gambling.html','ckb-grief.html','ckb-health-anxiety.html','ckb-hoarding.html','ckb-insomnia.html','ckb-legs.html','ckb-memory.html','ckb-mutism.html','ckb-nightmares.html','ckb-ocd.html','ckb-panic.html','ckb-paralysis.html','ckb-personality.html','ckb-phobias.html','ckb-pms.html','ckb-postnatal.html','ckb-postpartum-psychosis.html','ckb-psychosis.html','ckb-seasonal.html','ckb-separation.html','ckb-smoking.html','ckb-social.html','ckb-tics.html','ckb-trauma.html','en-adhd.html','en-agoraphobia.html','en-alcohol.html','en-anorexia.html','en-antidepressants.html','en-anxiety.html','en-apnoea.html','en-autism.html','en-bdd.html','en-binge.html','en-bipolar.html','en-bulimia.html','en-cbt.html','en-dementia.html','en-depression.html','en-dyslexia.html','en-gad.html','en-gambling.html','en-grief.html','en-health-anxiety.html','en-hoarding.html','en-insomnia.html','en-legs.html','en-memory.html','en-mutism.html','en-nightmares.html','en-ocd.html','en-panic.html','en-paralysis.html','en-personality.html','en-phobias.html','en-pms.html','en-postnatal.html','en-postpartum-psychosis.html','en-psychosis.html','en-seasonal.html','en-separation.html','en-smoking.html','en-social.html','en-tics.html','en-trauma.html','article.css','favicon.svg'].map(f=>new URL(f,self.registration.scope).href);
files.push(...articles);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const fresh=url=>new Request(url,{cache:'reload',credentials:'omit'});
 await cache.addAll(files.filter(url=>!articles.includes(url)).map(fresh));
 await Promise.allSettled(articles.map(url=>cache.add(fresh(url))));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('agaii-offline-')&&name!==cacheName)await caches.delete(name);
 await self.clients.claim()
})()));
self.addEventListener('message',e=>{
 if(e.data==='check')e.waitUntil(caches.open(cacheName).then(async c=>e.ports[0].postMessage((await Promise.all(files.map(f=>c.match(f)))).every(Boolean))))
});
// Answers from a saved file, also when only a part of it is asked for
async function piece(r,cached){
 if(!cached)return Response.error();
 const range=r.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/);
 if(!range)return cached.redirected?new Response(cached.body,{headers:cached.headers}):cached;
 const blob=await cached.blob(),start=Number(range[1]),end=range[2]?Math.min(Number(range[2]),blob.size-1):blob.size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':blob.type||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Accept-Ranges':'bytes'}})
}
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url);
 if(url.origin!==self.location.origin||r.method!=='GET')return;
 url.search='';url.hash='';
 // Podcast audio comes from the saved episodes (media.js) or straight from the network. Phones ask for it in pieces.
 if(/\/audio\/ep-\d+\.mp3$/.test(url.pathname)){e.respondWith((async()=>{const saved=await caches.match(url.href,{cacheName:'agaii-audio'});return saved?piece(r,saved):fetch(r)})());return}
 let key=url.href.replace(/\/index\.html$/,'/').replace(/\/(en|ar|lab|wellness|media|en-media|ar-media)$/,'/$1.html');
 if(files.includes(key+'.html'))key+='.html';
 if(!files.includes(key))return;
 e.respondWith((async()=>{
 try{
  // Text and scripts always ask if there is a newer copy, so corrections reach returning visitors at once
  const res=await fetch(r,r.mode!=='navigate'&&/\.(js|css|json)$/.test(url.pathname)?{cache:'no-cache'}:undefined);
  if(res.ok||res.status<500)return res;
 }catch{}
 const cached=await (await caches.open(cacheName)).match(key);
 return piece(r,cached)
 })())
});

/* Daily notification, only after the visitor turned it on (remind.js). The words stay neutral for a locked screen. */
const lines={
 ckb:['پێنج خولەک بۆ خۆت؟','هەنگاوێکی بچووکی ئەمڕۆ چاوەڕێتە.','چیرۆکی ئەمڕۆ ئامادەیە.','کەمێک بوەستە و هەناسەیەکی هێمن بدە.','ئەمڕۆ چۆنیت؟','شتێکی بچووک بۆ خۆت بکە.','کاتێک ئامادە بوویت، لێرەین.','یارییەکی ٣ خولەکی بۆ چالاککردنی مێشک؟','ئەڵقەیەکی نوێی پۆدکاست چاوەڕێتە.','دەقەیەک ئارامی پێش تەواوبوونی ڕۆژ.','بەیانیت باش — دەستپێکێکی هێمن بۆ ئەمڕۆ.','پشوویەکی کورت بۆ مێشکت لە ناوەڕاستی ڕۆژدا.','یەک دێڕ سوپاسگوزاری یان ئارامی بۆ ئەمشەو.','ڕۆژی نوێ، هەنگاوێکی سادە و ئارام.'],
 ar:['خمس دقائق لنفسك؟','خطوة اليوم الصغيرة بانتظارك.','قصة اليوم جاهزة.','توقّف قليلاً وخذ نفساً هادئاً.','كيف حالك اليوم؟','افعل شيئاً صغيراً لنفسك.','نحن هنا حين تكون مستعداً.','٣ دقائق لتنشيط ذهنك اليوم؟','حلقة بودكاست قصيرة بانتظارك.','دقيقة هدوء قبل نهاية اليوم.','صباح هادئ — بداية لطيفة ليومك.','استراحة قصيرة لذهنك في منتصف اليوم.','سطر واحد من الامتنان أو الهدوء لهذه الليلة.','يوم جديد وخطوة بسيطة ومريحة.'],
 en:['Five minutes for yourself?','Today’s small step is waiting.','Today’s story is ready.','Pause for a moment and take a calm breath.','How are you today?','Do one small thing for yourself.','We’re here when you’re ready.','Ready for a 3-minute brain boost?','Today’s short podcast pick is ready.','One quiet minute before your day ends.','Good morning — a gentle start to your day.','A brief midday reset for your focus.','One calm minute to wind down tonight.','New day, one small peaceful step.']
};
const focusHref=(focus,lang)=>{
 if(focus==='arena')return 'arena.html?lang='+lang+'#daily';
 if(focus==='podcast')return (lang==='ar'?'ar-media.html':lang==='en'?'en-media.html':'media.html')+'#podcast';
 if(focus==='program')return 'program.html?lang='+lang;
 if(focus==='night')return 'night.html?lang='+lang;
 if(focus==='cards')return 'cards.html?lang='+lang;
 if(focus==='news')return 'news.html?lang='+lang;
 return 'daily.html?lang='+lang;
};
async function showNeutralNotification(s,overrideBody){
 const d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),h=d.getHours();
 const lang=lines[s?.lang]?s.lang:'ckb';
 const target=focusHref(s?.focus||'daily',lang);
 const openLbl=lang==='ar'?'افتح الآن':lang==='en'?'Open':'کردنەوە';
 const playLbl=lang==='ar'?'تحدي 3D':lang==='en'?'3D Daily':'چاڵێنجی 3D';
 await self.registration.showNotification('ئاگایی · Agaii',{
  body:overrideBody||lines[lang][(n+h)%lines[lang].length],
  lang,dir:lang==='en'?'ltr':'rtl',icon:'app-192.png',badge:'app-badge.png',
  tag:'agaii-daily',data:target,
  actions:[{action:'open',title:openLbl},{action:'arena',title:playLbl}]
 });
}
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const box=await caches.open('agaii-notify'),raw=await box.match('./notify-state');
 const s=raw?await raw.json().catch(()=>({})):{};
 let payload=null;
 try{payload=e.data?.json()}catch{}
 await showNeutralNotification(s,payload?.body);
 if(!raw)return;
 // Mark this time as done, so an open page doesn't remind again
 const d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),mins=d.getHours()*60+d.getMinutes();
 const done=(s.times||[]).filter(x=>{const [h,m]=x.split(':').map(Number);return mins>=h*60+m-2&&mins<=h*60+m+150});
 await box.put('./notify-state',new Response(JSON.stringify({...s,shown:n,shownDay:n,shownSlots:[...new Set([...(s.shownDay===n?s.shownSlots||[]:[]),...done])]}),{headers:{'Content-Type':'application/json'}}));
})()));
self.addEventListener('periodicsync',e=>{if(e.tag==='agaii-daily')e.waitUntil((async()=>{
 const box=await caches.open('agaii-notify'),raw=await box.match('./notify-state');if(!raw)return;
 const s=await raw.json(),d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),h=d.getHours(),mins=h*60+d.getMinutes();
 const times=Array.isArray(s.times)&&s.times.length?s.times:['20:00'];
 const shownToday=(s.shownDay===n&&Array.isArray(s.shownSlots))?s.shownSlots:[];
 let matched=null;
 for(const slot of times){
  if(shownToday.includes(slot))continue;
  const [sh,sm]=slot.split(':').map(Number);
  if(mins>=sh*60+sm-30&&mins<=sh*60+sm+180){matched=slot;break}
 }
 if(!matched){
  if(h<8||h>22||s.shown===n||s.seen===n)return;
  matched='daily';
 }
 await showNeutralNotification(s);
 await box.put('./notify-state',new Response(JSON.stringify({...s,shown:n,shownDay:n,shownSlots:[...shownToday,matched]}),{headers:{'Content-Type':'application/json'}}))
})())});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const rawData=typeof e.notification.data==='string'?e.notification.data:'daily.html';
 const langMatch=rawData.match(/lang=(ckb|ar|en)/);
 const lang=langMatch?langMatch[1]:'ckb';
 const dest=e.action==='arena'?'arena.html?lang='+lang+'#daily':rawData;
 const targetUrl=new URL(dest,self.registration.scope).href;
 e.waitUntil((async()=>{
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const c of list){if(c.url===targetUrl&&'focus' in c)return c.focus()}
  return self.clients.openWindow(targetUrl);
 })());
});
