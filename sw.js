const cacheName='agaii-offline-66';
const files=['start.html','start.css','start.js','anxiety-course.html','anxiety-data.js','worry-journal.html','worry-journal.css','worry-journal.js','sleep-course.html','sleep-data.js','sleep-diary.html','sleep-diary.css','sleep-diary.js','detective.html','depression-course.html','depression-data.js','focuslab.html','focuslab.js','ocd-course.html','ocd-data.js','panic-course.html','panic-data.js','course-sheet.js','course.html','course.css','course.js','course-data.js','life.html','life.css','life-stories.js','life.js','visit.html','visit.css','visit.js','thought.html','thought.css','thought.js','founder.html','founder.css','founder.js','question.html','question.css','question.js','question-data.js','program.html','program.css','program.js','program-data.js','remind.css','remind.js','guide-360.webp','guide-760.webp','simple.css','simple.js','gym.html','gym.css','gym.js','palace.html','palace.css','palace.js','palace-3d.js','palace-data.js','dictionary.html','dictionary.css','dictionary.js','poli12.css','poli12.js','creator.html','arcade.html','arcade.css','arcade.js','garden.css','garden.js','vault.css','vault.js','sos.css','sos.js','daily.html','daily.css','daily.js','daily-content.js','weekly.html','weekly.css','weekly.js','history28.js','study.html','study.css','study.js','why.html','why.js','why.css','bonds.html','bonds.js','bonds.css','together.html','together.js','together.css','story.js','discover.html','discover.js','discover.css','say.html','say.js','say.css','ckb-sleep.html','ar-sleep.html','en-sleep.html','now.html','now.js','now.css','day.html','myday.js','sorani0.mp3','sorani1.mp3','sorani2.mp3','./','paths.html','today.js','today.html','today.css','academy.html','academy.js','explore.js','report.js','ckb-about.html','ar-about.html','en-about.html','explore.css','academy.css','conversations.html','conversations.js','paths.js','paths.css','topic.css','topic.js','en-stress.html','en-problem-solving.html','en-mindfulness.html','en-reframe.html','en-esteem.html','en-daily.html','en-relations.html','en-loneliness.html','en-anger.html','ar-stress.html','ar-problem-solving.html','ar-mindfulness.html','ar-reframe.html','ar-esteem.html','ar-daily.html','ar-relations.html','ar-loneliness.html','ar-anger.html','ckb-stress.html','ckb-problem-solving.html','ckb-mindfulness.html','ckb-reframe.html','ckb-esteem.html','ckb-daily.html','ckb-relations.html','ckb-loneliness.html','ckb-anger.html','ar.html','en.html','lab.html','media.html','en-media.html','ar-media.html','episodes.js','media.js','media.css','games-en.js','games-ar.js','wellness.html','wellness.css','wellness.js','lab.css','brain.js','lab.js','app.webmanifest','app.js','illustrations.js','home.css','home.js','checkin.js','community.js','games.js','platform.js','style.css','checkin.css','community.css','games.css','platform.css','Bold.woff','Regular.woff','library.webp','guide.webp','logo.webp','icon180.png','icon192.png','icon512.png','listen0.mp3','listen1.mp3','listen2.mp3'].map(f=>new URL(f,self.registration.scope).href);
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
self.addEventListener('fetch',e=>{
 const r=e.request,url=new URL(r.url);
 if(url.origin!==self.location.origin||r.method!=='GET')return;
 url.search='';url.hash='';
 let key=url.href.replace(/\/index\.html$/,'/').replace(/\/(en|ar|lab|wellness|media|en-media|ar-media)$/,'/$1.html');
 if(files.includes(key+'.html'))key+='.html';
 if(!files.includes(key))return;
 e.respondWith((async()=>{
 try{const res=await fetch(r);if(res.ok||res.status<500)return res}catch{}
 const cached=await (await caches.open(cacheName)).match(key);
 if(!cached)return Response.error();
 const range=r.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/);
 if(range){
 const blob=await cached.blob(),start=Number(range[1]),end=range[2]?Math.min(Number(range[2]),blob.size-1):blob.size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':blob.type,'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Accept-Ranges':'bytes'}})
 }
 return cached.redirected?new Response(cached.body,{headers:cached.headers}):cached
 })())
});

/* Daily notification, only after the visitor turned it on (remind.js). The words stay neutral for a locked screen. */
const lines={
 ckb:['پێنج خولەک بۆ خۆت؟','هەنگاوێکی بچووکی ئەمڕۆ چاوەڕێتە.','چیرۆکی ئەمڕۆ ئامادەیە.','کەمێک بوەستە و هەناسەیەکی هێمن بدە.','ئەمڕۆ چۆنیت؟','شتێکی بچووک بۆ خۆت بکە.','کاتێک ئامادە بوویت، لێرەین.'],
 ar:['خمس دقائق لنفسك؟','خطوة اليوم الصغيرة بانتظارك.','قصة اليوم جاهزة.','توقّف قليلاً وخذ نفساً هادئاً.','كيف حالك اليوم؟','افعل شيئاً صغيراً لنفسك.','نحن هنا حين تكون مستعداً.'],
 en:['Five minutes for yourself?','Today’s small step is waiting.','Today’s story is ready.','Pause for a moment and take a calm breath.','How are you today?','Do one small thing for yourself.','We’re here when you’re ready.']
};
self.addEventListener('periodicsync',e=>{if(e.tag==='agaii-daily')e.waitUntil((async()=>{
 const box=await caches.open('agaii-notify'),raw=await box.match('./notify-state');if(!raw)return;
 const s=await raw.json(),d=new Date(),n=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5,h=d.getHours();
 if(h<9||h>21||s.shown===n||s.seen===n)return;
 const lang=lines[s.lang]?s.lang:'ckb';
 await self.registration.showNotification('ئاگایی · Agaii',{body:lines[lang][n%7],lang,dir:lang==='en'?'ltr':'rtl',icon:'icon192.png',tag:'agaii-daily',data:'daily.html?lang='+lang});
 await box.put('./notify-state',new Response(JSON.stringify({...s,shown:n})))
})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow(new URL(e.notification.data||'./',self.registration.scope).href))});
