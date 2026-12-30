// Podcast, calm sounds and short guides. Episodes: podcast-data.js (texts) + audio/ep-NN.mp3. Sounds and pictures: media-studio-engine.js
// One <audio> element plays every episode, so two voices can never overlap, it keeps playing with the screen off,
// and the next episode starts without another tap. The voice never goes through Web Audio: on iPhones that can make it silent.
(()=>{
'use strict';
const root=document.documentElement,L=['ckb','ar','en'],n=Math.max(0,L.indexOf(root.lang)),lang=L[n];
const t=s=>{const p=String(s??'').split('|');return p[n]??p[0]},num=v=>n===2?String(v):String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $=id=>document.getElementById(id),el=(p,g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;p.append(e);return e};
const btn=(p,x,fn,c)=>{const b=el(p,'button',x,c);b.type='button';b.onclick=fn;return b};
const studio=$('studio'),home=['./','ar.html','en.html'][n],eps=window.agaiiPodcasts.episodes,series=window.agaiiPodcasts.series,snd=window.AgaiiStudioAudio,pic=window.AgaiiVisualVideo;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,clock=s=>{s=Math.max(0,Math.floor(s||0));return num(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))};
try{const v=localStorage.getItem('agaii-theme');if(v){root.dataset.palette=v;root.classList.toggle('dark',v==='midnight'||v==='dark')}}catch{}
$('heading').textContent=t('گوێ بگرە|استمع|Listen');$('notice').textContent='';
$('return').href=$('back').href=home;$('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى ئاگایی|Back to Agaii');
const TABS=[['podcast','پۆدکاست|بودكاست|Podcast'],['relax','دەنگی ئارام|أصوات هادئة|Calm sounds'],['explain','ڕوونکردنەوەی کورت|شروحات قصيرة|Short guides']];
$('tabs').setAttribute('aria-label',t('بەشەکان|الأقسام|Sections'));for(const [k,x] of TABS)el($('tabs'),'a',t(x)).href='#'+k;
const link=raw=>{let [b,h]=raw.split('#');if(/^(ckb|ar|en)-/.test(b))b=b.replace(/^(ckb|ar|en)-/,lang+'-');else b+='?lang='+lang;return b+(h?'#'+h:'')};

/* ---------- The picture. It moves only while something plays ---------- */
let raf=0,look=null,clockV=0;
function picture(canvas,theme,palette,moving){look={canvas,theme,palette};cancelAnimationFrame(raf);let last=0;
 const paint=()=>pic.renderFrame(canvas,{bare:true,theme,palette,time:clockV,reduced:still});
 const tick=now=>{if(look?.canvas!==canvas||!canvas.isConnected)return;if(moving()&&!still){raf=requestAnimationFrame(tick);if(document.hidden||now-last<40)return;clockV+=Math.min(.1,(now-(last||now))/1000);last=now;paint()}};
 paint();return ()=>{last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}}

/* ---------- Saved progress, only if the person ticks the box ---------- */
const KEY='agaii.podcast.v1';let keep=false,st={done:[],pos:{},days:[]};
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&typeof r==='object'){keep=true;st={done:Array.isArray(r.done)?r.done:[],pos:r.pos&&typeof r.pos==='object'?r.pos:{},days:Array.isArray(r.days)?r.days:[]}}}catch{}
const save=()=>{if(!keep)return;const d=new Date(),x=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);if(!st.days.includes(x))st.days.push(x);st.days=st.days.filter(y=>y>x-90);try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};

/* ---------- The player ---------- */
const au=new Audio();au.preload='metadata';au.id='voice';
let cur=-1,want=false,next=true,speed=1,bed='off',bedOn=false,sleepT=null,sleepMin=0,filter='all',term='',ui=null,savedAt=0,tries=0;
const ep=()=>eps[cur],dur=()=>Number.isFinite(au.duration)&&au.duration>1?au.duration:ep()?.durationSec||60;
const sceneAt=s=>{let k=0;(ep().sceneStarts||[]).forEach((x,j)=>{if(s>=x-.2)k=j});return k};
function bedSync(){const on=bed!=='off'&&!au.paused;if(on&&bedOn!==bed){snd.startSoundscape(bed,.16);bedOn=bed}else if(!on&&bedOn){snd.stopSoundscape();bedOn=false}}
function load(i,start=0){cur=i;tries=0;au.src=ep().audio;au.playbackRate=au.defaultPlaybackRate=speed;au.preservesPitch=true;pend=start;au.load()}
let pend=0;
function play(){want=true;if(au.error||au.networkState===3)load(cur,au.currentTime||pend);
 if(au.ended)au.currentTime=0;const p=au.play();p?.catch(e=>{if(e.name==='AbortError')return;if(e.name==='NotAllowedError'){want=false;sync()}});sync()}
function pause(){want=false;au.pause();sync()}
function seek(s){s=Math.max(0,Math.min(dur()-.3,s));if(au.readyState)au.currentTime=s;else pend=s;sync()}
function go(i,start){if(i<0||i>=eps.length)return;const same=i===cur;if(!same)load(i,0);if(!same||!ui?.root.isConnected){history.replaceState(null,'','#episode-'+(i+1));for(const a of $('langs').children)a.hash='episode-'+(i+1);drawEpisode()}if(start)play();marks()}
au.addEventListener('loadedmetadata',()=>{if(pend>0){au.currentTime=Math.min(pend,dur()-1);pend=0}au.playbackRate=speed;sync()});
for(const e of ['playing','pause','waiting','stalled','canplay','timeupdate','seeking','seeked','durationchange'])au.addEventListener(e,()=>{if(e==='playing')tries=0;sync(e)});
au.addEventListener('error',()=>{if(!au.getAttribute('src'))return;if(want&&tries<1){tries++;const at=au.currentTime||pend,i=cur;setTimeout(()=>{if(cur===i&&want){const k=tries;load(i,at);tries=k;au.play().catch(()=>{})}},900);return}want=false;sync()});
au.addEventListener('ended',()=>{if(!st.done.includes(cur))st.done.push(cur);st.pos[cur]=0;save();if(next&&cur+1<eps.length&&sleepMin!==-1)go(cur+1,true);else{want=false;sync();marks()}});
function sync(e){
 bedSync();if(cur<0)return;const d=dur(),s=au.readyState?au.currentTime:pend,bad=!!au.error&&!want,wait=want&&!bad&&(au.paused||au.readyState<3)&&!au.ended;
 if(keep&&e==='timeupdate'&&Math.abs(s-savedAt)>4){savedAt=s;st.pos[cur]=Math.floor(s);save()}
 if('mediaSession' in navigator){navigator.mediaSession.playbackState=au.paused?'paused':'playing';try{if(au.readyState&&s<=d)navigator.mediaSession.setPositionState({duration:d,position:s,playbackRate:speed})}catch{}}
 if(!ui?.root.isConnected)return;const on=want&&!bad;
 if(ui.on!==on){ui.on=on;ui.play.innerHTML=on?PAUSE:PLAY;ui.play.setAttribute('aria-label',on?t('ڕاگرتن|إيقاف مؤقت|Pause'):t('لێدان|تشغيل|Play'));if(on)ui.move();marks()}
 if(e!=='timeupdate'||!ui.drag){ui.bar.max=d;ui.bar.value=s;ui.bar.style.setProperty('--p',s/d*100+'%');ui.bar.setAttribute('aria-valuetext',clock(s)+' / '+clock(d));ui.a.textContent=clock(s);ui.b.textContent=clock(d)}
 const k=sceneAt(s);if(ui.k!==k){ui.k=k;const c=ep().scenes[k];ui.h.textContent=t(c[1]);ui.c.textContent=t(c[2]);ui.c2.textContent=t(c[3]);ui.ch.forEach((b,j)=>b.setAttribute('aria-current',String(j===k)))}
 ui.note.textContent=bad?(navigator.onLine===false?t('ئینتەرنێت نییە. دەقەکە لە خوارەوە بخوێنەرەوە.|لا يوجد إنترنت. اقرأ النص في الأسفل.|No internet. You can read the text below.'):t('دەنگەکە بار نەبوو. دووبارە لێی بدە.|لم يُحمَّل الصوت. اضغط تشغيل مرة أخرى.|The audio didn’t load. Press play again.')):wait?t('باردەکرێت…|جارٍ التحميل…|Loading…'):''
}
function marks(){document.querySelectorAll('.ep57').forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-current',String(i===cur));b.querySelector('.st57').innerHTML=i===cur&&want?PAUSE:PLAY;b.querySelector('.ok57').hidden=!st.done.includes(i)})}
const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>',PLAY=svg('<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>'),PAUSE=svg('<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/>');
if('mediaSession' in navigator){const h=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch{}};h('play',play);h('pause',pause);h('seekbackward',()=>seek(au.currentTime-15));h('seekforward',()=>seek(au.currentTime+15));h('previoustrack',()=>go(cur-1,true));h('nexttrack',()=>go(cur+1,true));h('seekto',d=>seek(d.seekTime))}

const WARN={1:'ئازاری سنگ بۆ یەکەم جار، یان ئازارێک کە بۆ قۆڵ یان شەویلگە دەچێت، لەوانەیە دڵ بێت: پەیوەندی بە ١٢٢ یان ٩١١ بکە.|ألم الصدر لأول مرة، أو ألم يمتد إلى الذراع أو الفك، قد يكون من القلب: اتصل بـ ١٢٢ أو ٩١١.|Chest pain for the first time, or pain that spreads to the arm or jaw, may be the heart: call 122 or 911.'};
const DANGER='ئەگەر بیری مردن یان ئازاردانی خۆتت هەیە، ئێستا پەیوەندی بکە: ١٢٢ یان ٩١١.|إذا كانت لديك أفكار موت أو إيذاء للنفس، اتصل الآن: ١٢٢ أو ٩١١.|If you have thoughts of dying or hurting yourself, call now: 122 or 911.';for(const i of [4,5,10])WARN[i]=DANGER;
function drawEpisode(){
 const e=ep(),box=$('now57');if(!box)return;box.replaceChildren();ui={root:box,k:-1,on:null,drag:false};
 const cv=el(box,'canvas');cv.width=960;cv.height=360;cv.setAttribute('aria-hidden','true');ui.move=picture(cv,e.visual,e.palette,()=>want&&!au.paused);
 const body=el(box,'div',null,'body57');el(body,'p',t('ئەڵقەی |الحلقة |Episode ')+num(cur+1)+t(' لە | من | of ')+num(eps.length),'mut57');const h=el(body,'h2',t(e.title));h.id='epTitle';h.tabIndex=-1;
 const time=el(body,'div',null,'time57');time.dir='ltr';ui.a=el(time,'span','');ui.bar=el(time,'input');ui.bar.type='range';ui.bar.min=0;ui.bar.step=.5;ui.bar.setAttribute('aria-label',t('کاتی ئەڵقە|وقت الحلقة|Episode time'));ui.b=el(time,'span','');
 ui.bar.oninput=()=>{ui.drag=true;ui.a.textContent=clock(+ui.bar.value);ui.bar.style.setProperty('--p',ui.bar.value/dur()*100+'%')};ui.bar.onchange=()=>{ui.drag=false;seek(+ui.bar.value)};
 const c=el(body,'div',null,'ctl57');c.dir='ltr';const b1=btn(c,'',()=>seek((au.readyState?au.currentTime:pend)-15));b1.innerHTML='−'+num(15);b1.setAttribute('aria-label',t('١٥ چرکە بۆ دواوە|١٥ ثانية للخلف|Back 15 seconds'));ui.play=btn(c,'',()=>want?pause():play(),'big57');const b2=btn(c,'',()=>seek((au.readyState?au.currentTime:pend)+15));b2.innerHTML='+'+num(15);b2.setAttribute('aria-label',t('١٥ چرکە بۆ پێشەوە|١٥ ثانية للأمام|Forward 15 seconds'));
 ui.note=el(body,'p','','note57');ui.note.setAttribute('role','status');
 const cap=el(body,'div',null,'cap57');ui.h=el(cap,'b','');ui.c=el(cap,'p','');ui.c2=el(cap,'p','');
 if(WARN[cur])el(body,'p',t(WARN[cur]),'warn57');
 const opt=el(body,'div',null,'opt57'),sp=btn(opt,'',()=>{speed=speed===1?1.25:speed===1.25?.85:1;au.playbackRate=au.defaultPlaybackRate=speed;lab()}),sl=btn(opt,'',()=>{const o=[0,5,10,20,30];sleepMin=o[(o.indexOf(sleepMin)+1)%o.length];clearTimeout(sleepT);if(sleepMin)sleepT=setTimeout(()=>{sleepMin=0;pause();lab()},sleepMin*6e4);lab()}),nx=btn(opt,'',()=>{next=!next;lab()});
 const lab=()=>{sp.textContent=t('خێرایی |السرعة |Speed ')+num(speed)+'×';sl.textContent=sleepMin?t('دەوەستێت دوای |يتوقف بعد |Stops in ')+num(sleepMin)+t(' خولەک| دقيقة| min'):t('تایمەری خەو|مؤقّت النوم|Sleep timer');sl.setAttribute('aria-pressed',String(!!sleepMin));nx.textContent=t('ئەڵقەی دواتر خۆکارانە|التالية تلقائياً|Play next by itself');nx.setAttribute('aria-pressed',String(next))};lab();ui.lab=lab;
 const d1=el(body,'details');el(d1,'summary',t('دەقی تەواو بخوێنەرەوە|اقرأ النص كاملاً|Read the full text'));ui.ch=e.scenes.map((s,k)=>{const b=btn(d1,'',()=>{seek(e.sceneStarts?.[k]||0);if(!want)play()},'sc57');el(b,'b',t(s[1]));el(b,'span',t(s[2])+' '+t(s[3]));return b});
 const d2=el(body,'details');el(d2,'summary',t('سێ خاڵی گرنگ و پرسیارێک|ثلاث نقاط وسؤال|Three key points and a question'));const u=el(d2,'ul');e.takeaways.forEach(x=>el(u,'li',t(x)));el(d2,'p',t(e.recall[0])).style.fontWeight='700';const an=el(d2,'details');el(an,'summary',t('وەڵام ببینە|اعرض الإجابة|Show the answer'));el(an,'p',t(e.recall[1]));
 const d3=el(body,'details');el(d3,'summary',t('هاوبەشکردن و ڕێکخستن|مشاركة وإعدادات|Share and settings'));const r=el(d3,'div',null,'opt57'),url='https://ahmed0sattar.github.io/Agaii/'+['media','ar-media','en-media'][n]+'.html#episode-'+(cur+1);
 const w=el(r,'a',t('واتساپ|واتساب|WhatsApp'));w.href='https://wa.me/?text='+encodeURIComponent(t(e.title)+'\n'+url);w.target='_blank';w.rel='noopener noreferrer';const cp=btn(r,t('کۆپی بەستەر|نسخ الرابط|Copy link'),async()=>{try{await navigator.clipboard.writeText(url);cp.textContent='✓'}catch{prompt('',url)}});btn(r,t('وێنەی ستۆری|صورة ستوري|Story picture'),()=>story(e));
 const lb=el(d3,'label',t('دەنگی پاشبنەما: |صوت الخلفية: |Background sound: '),'lab57'),se=el(lb,'select');for(const [v,x] of [['off','هیچ|بلا|None'],['rainChords','باران|مطر|Rain'],['oceanLullaby','دەریا|بحر|Sea'],['forestDrift','دارستان|غابة|Forest']])el(se,'option',t(x)).value=v;se.value=bed;se.onchange=()=>{bed=se.value;bedSync()};
 const kl=el(d3,'label',null,'lab57'),kc=el(kl,'input');kc.type='checkbox';kc.checked=keep;el(kl,'span',t('شوێنی وەستانم لەم مۆبایلەدا بپارێزە|احفظ مكان توقفي على هذا الهاتف|Remember where I stopped on this phone'));kc.onchange=()=>{keep=kc.checked;if(keep)save();else try{localStorage.removeItem(KEY)}catch{}};
 const go2=el(body,'a',t(e.action.label),'cta57');go2.href=link(e.action.href);
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:t(e.title),artist:'Agaii · ئاگایی',artwork:[{src:'app-512.png',sizes:'512x512',type:'image/png'}]})}catch{}
 sync()
}
function story(e){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),[a,b,k]=e.palette,g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,'#08131d');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.direction=n===2?'ltr':'rtl';x.textAlign=n===2?'left':'right';const X=n===2?120:960;let y=420;
 const put=(s,f,col,lh,max)=>{x.font=f+' Agaii,system-ui,sans-serif';x.fillStyle=col;let l='',m=0;for(const w of s.split(/\s+/)){if(x.measureText(l+' '+w).width>840&&l){x.fillText(l,X,y);y+=lh;l=w;if(++m>=max)return}else l=l?l+' '+w:w}x.fillText(l,X,y);y+=lh};
 put(t('پۆدکاستی ئاگایی|بودكاست ئاگایی|Agaii podcast'),'700 40px',k,110,1);put(t(e.title),'700 66px','#fff',96,5);y+=50;put(t(e.quote),'400 46px','#eaf6f8',76,8);x.textAlign='center';x.fillStyle='#fff';x.font='700 36px Agaii,system-ui,sans-serif';x.fillText('ahmed0sattar.github.io/Agaii',540,1770);
 c.toBlob(async z=>{if(!z)return;const f=new File([z],'agaii-'+e.id+'.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return}catch(q){if(q.name==='AbortError')return}const l=document.createElement('a');l.href=URL.createObjectURL(z);l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)},'image/png')}

const flat=s=>s.toLowerCase().replace(/[يىێ]/g,'ی').replace(/ك/g,'ک').replace(/[ةە]/g,'ه').replace(/ۆ/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/[أإآ]/g,'ا');
function podcast(i,start){
 studio.replaceChildren();const first=cur<0;
 el(studio,'p',t('هەر ئەڵقەیەک نزیکەی یەک خولەکە. گوێ بگرە یان بیخوێنەرەوە.|كل حلقة نحو دقيقة. الصوت بالكردية، والنص بالعربية.|Each episode is about a minute. The audio is in Kurdish, the text is in English.'),'lead57');
 const now=el(studio,'section',null,'now57');now.id='now57';if(i==null)i=first?0:cur;if(i!==cur){load(i,keep&&st.pos[i]>3?st.pos[i]:0)}drawEpisode();if(start)play();
 el(studio,'h2',t('هەموو ئەڵقەکان|كل الحلقات|All episodes')).className='all57';
 const f=el(studio,'div',null,'find57'),s=el(f,'input');s.type='search';s.value=term;s.placeholder=t('گەڕان: خەو، پانیک، خێزان…|بحث: نوم، هلع، عائلة…|Search: sleep, panic, family…');s.setAttribute('aria-label',s.placeholder);const o=el(f,'select');o.setAttribute('aria-label',t('بابەت|الموضوع|Topic'));series.forEach(x=>el(o,'option',t(x.name).replace(/^[^\p{L}]+/u,'')).value=x.id);o.value=filter;
 const list=el(studio,'div',null,'list57');
 const draw=()=>{list.replaceChildren();const w=flat(term).split(/\s+/).filter(Boolean);let c=0;eps.forEach((e,k)=>{const hay=flat(e.title+' '+e.summary+' '+(e.topics||''));if((filter!=='all'&&e.series!==filter)||!w.every(x=>hay.includes(x)))return;c++;const b=btn(list,'',()=>{if(k===cur){want?pause():play()}else{go(k,true);$('now57').scrollIntoView({block:'start',behavior:still?'auto':'smooth'})}},'ep57');b.dataset.i=k;el(b,'span',null,'st57');const m=el(b,'span',null,'tx57');el(m,'b',num(k+1)+'. '+t(e.title).split(' — ')[0]);el(m,'small',(t(e.title).split(' — ')[1]||t(e.summary)));const z=el(b,'span',null,'du57');el(z,'span',num(e.duration)).dir='ltr';el(z,'span','✓','ok57').setAttribute('aria-label',t('تەواو|مكتملة|Done'))});if(!c)el(list,'p',t('هیچ ئەڵقەیەک نەدۆزرایەوە.|لا توجد حلقة مطابقة.|No episode found.'),'mut57');marks()};
 s.oninput=()=>{term=s.value;draw()};o.onchange=()=>{filter=o.value;draw()};draw();offline();
 el(studio,'p',t('دەنگەکان بە کۆمپیوتەر دروست کراون. ئەگەر وشەیەک هەڵە بوو، پێمان بڵێ. بۆ فێربوونە و جێی پزیشک ناگرێتەوە.|الأصوات مولّدة بالحاسوب. إن سمعت كلمة خاطئة فأخبرنا. للتعلّم ولا يغني عن الطبيب.|The voices are computer-made. If a word sounds wrong, tell us. For learning; it doesn’t replace a doctor.'),'mut57')
}
/* All episodes for listening without internet. Kept in their own cache, which updates don't delete (sw.js). */
const BOX='agaii-audio',MB=Math.round(14156/1024);
async function offline(){if(!('caches' in window)||!navigator.serviceWorker)return;const c=el(studio,'div',null,'off57'),m=el(c,'span',''),b=btn(c,'',null);m.setAttribute('role','status');const have=async()=>{const x=await caches.open(BOX),k=await x.keys();return k.length};
 const show=async()=>{const h=await have();if(h>=eps.length){m.textContent=t('✓ هەموو ئەڵقەکان بێ ئینتەرنێت کار دەکەن.|✓ كل الحلقات تعمل بلا إنترنت.|✓ All episodes work without internet.');b.textContent=t('سڕینەوە|حذف|Remove');b.onclick=async()=>{await caches.delete(BOX);show()}}else{m.textContent=t('بۆ گوێگرتن بێ ئینتەرنێت|للاستماع بلا إنترنت|To listen without internet');b.textContent=t('هەمووی دابگرە · |نزّل الكل · |Save all · ')+num(MB)+' MB';b.onclick=get}b.disabled=false};
 const get=async()=>{b.disabled=true;let k=0,bad=0;const x=await caches.open(BOX);for(const e of eps){m.textContent=t('داگرتن |جارٍ التنزيل |Saving ')+num(++k)+' / '+num(eps.length);const u=new URL(e.audio,location.href).href;try{if(!await x.match(u)){const r=await fetch(u,{cache:'reload'});if(r.status!==200)throw 0;await x.put(u,r)}}catch{bad++;if(navigator.onLine===false)break}}await show();if(bad)m.textContent=t('هەندێکی دانەگیرا. دووبارە هەوڵ بدەرەوە.|لم يُنزَّل بعضها. حاول مرة أخرى.|Some didn’t save. Please try again.')};
 try{await show()}catch{c.remove()}}

/* ---------- Calm sounds, made on the phone, no download ---------- */
let mixT=null,mixOn=false;const mixStop=()=>{clearInterval(mixT);mixT=null;if(mixOn)snd.stopMixer();mixOn=false};
function relax(){
 studio.replaceChildren();let min=15,left=min*60,lv=[45,25,0,20,0],end=0,pick=0;
 el(studio,'p',t('دەنگێک هەڵبژێرە. خۆی دەوەستێت.|اختر صوتاً. يتوقف وحده.|Choose a sound. It stops by itself.'),'lead57');
 const box=el(studio,'section',null,'now57'),cv=el(box,'canvas');cv.width=960;cv.height=300;cv.setAttribute('aria-hidden','true');const move=picture(cv,'night',['#0a1d2b','#153c4c','#7ce2ec'],()=>mixOn),body=el(box,'div',null,'body57');
 const P=[['باران|مطر|Rain',[60,0,0,10,0]],['دەریا|بحر|Sea',[0,65,0,10,0]],['دارستان|غابة|Forest',[0,0,65,10,0]],['دەنگی نزم|ضوضاء ناعمة|Soft low noise',[0,0,0,60,0]],['باران و پیانۆ|مطر وبيانو|Rain and piano',[40,0,0,10,45]]];
 const g=el(body,'div',null,'opt57 pre57'),pb=P.map(([x,v],k)=>btn(g,t(x),()=>{pick=k;lv=v.slice();sl();start()}));
 const c=el(body,'div',null,'ctl57'),big=btn(c,'',()=>mixOn?halt():start(),'big57'),tm=el(body,'p','','clk57');tm.setAttribute('role','timer');
 const len=el(body,'div',null,'opt57'),lb=[5,15,30,45].map(m=>btn(len,num(m)+t(' خولەک| دقيقة| min'),()=>{min=m;left=m*60;end=Date.now()+left*1000;show()}));
 const start=()=>{if(!left)left=min*60;end=Date.now()+left*1000;mixOn=true;snd.setMixerLevels(lv);clearInterval(mixT);mixT=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));if(!left){halt();left=min*60}show()},500);move();show()},halt=()=>{mixStop();show()};
 const d=el(body,'details');el(d,'summary',t('خۆت تێکەڵی بکە|امزج بنفسك|Mix your own'));const ins=['باران|مطر|Rain','دەریا|بحر|Sea','دارستان|غابة|Forest','دەنگی نزم|ضوضاء ناعمة|Low noise','پیانۆ|بيانو|Piano'].map((x,k)=>{const l=el(d,'label',null,'mix57');el(l,'span',t(x));const r=el(l,'input');r.type='range';r.min=0;r.max=80;r.dir='ltr';r.oninput=()=>{lv[k]=+r.value;pick=-1;if(mixOn){if(lv.some(Boolean))snd.setMixerLevels(lv);else halt()}show()};return r}),sl=()=>ins.forEach((r,k)=>{r.value=lv[k]});
 el(body,'p',t('ئەگەر مۆبایلەکەت دەنگی نییە، دوگمەی بێدەنگی بپشکنە. لە هەندێک ئایفۆن کاتێک شاشە دەکوژێتەوە دەنگەکە دەوەستێت.|إن لم تسمع صوتاً فتحقق من زر الصامت. على بعض أجهزة الآيفون يتوقف الصوت عند إطفاء الشاشة.|If you hear nothing, check the silent switch. On some iPhones the sound stops when the screen turns off.'),'mut57');
 const show=()=>{big.innerHTML=mixOn?PAUSE:PLAY;big.setAttribute('aria-label',mixOn?t('ڕاگرتن|إيقاف|Stop'):t('لێدان|تشغيل|Play'));tm.textContent=clock(left);pb.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===pick)));lb.forEach((b,k)=>b.setAttribute('aria-pressed',String([5,15,30,45][k]===min)))};lv=P[0][1].slice();sl();show()
}

/* ---------- Short guides: three steps with a picture ---------- */
const GUIDES=[
  {id:'social',visual:'lanterns',palette:['#112536','#21485e','#f5c27b'],name:'نیگەرانیی کۆمەڵایەتی|القلق الاجتماعي|Social Anxiety',steps:[
    'پێش دیدار، سارا نیگەرانە لەوەی هەمووان حوکمی لەسەر بدەن.|قبل اللقاء تقلق سارة من حكم الناس عليها.|Before meeting friends, Sara fears everyone will judge her.',
    'لە کاتی دیداردا لە ترسی هەڵەکردن بێدەنگ دەمێنێتەوە — بەڵام خەڵک سەرقاڵی خۆیانن.|تتجنّب الحديث خوفاً من الخطأ — لكن معظم الناس مشغولون بأنفسهم.|She holds back — unaware that others are mostly focused on themselves.',
    'سەرنج گواستنەوە بۆ پرسیارێکی سادە لە بەرامبەر، شڵەژانەکە بە خێرایی دەشکێنێت.|تحويل الانتباه لسؤال لطيف عن الآخر يكسر التوتر بسرعة.|Shifting attention outward with one curious question breaks the cycle.'
  ]},
  {id:'ocd',visual:'ripples',palette:['#0f2035','#214563','#80d8ff'],name:'بازنەی وەسواس (OCD)|دورة الوسواس القهري|The OCD Cycle',steps:[
    'بیرێکی ناخوازراو دێت: «دەرگاکەم بە تەواوی داخست؟»|تتكرر فكرة مزعجة: «هل أغلقت الباب فعلاً؟»|An intrusive doubt pops up: “Did I really lock the door?”',
    'پشکنینی دووبارە بۆ ٥ خولەک ئارامیی کاتی دەدات، بەڵام مێشک فێری گومانی زیاتر دەکات.|الفحص المتكرر يمنح راحة لحظية فقط، ثم يضاعف الشك لاحقاً.|Re-checking brings 5 minutes of relief, yet trains louder doubts next time.',
    'دواخستنی پشکنین بۆ ٥ خولەک (ERP) ڕێگە دەدات دڵەڕاوکێکە خۆی دابەزێت.|تأجيل الطقس لـ ٥ دقائق (ERP) يسمح للقلق أن ينخفض تلقائياً.|Delaying the ritual by 5 minutes (ERP) lets anxiety fall on its own.'
  ]},
  {id:'insomnia',visual:'night',palette:['#0c1222','#1d2742','#f0a85b'],name:'بێخەوی و کاتژمێری خەو|الأرق والساعة البيولوجية|Insomnia & Sleep Clock',steps:[
    'مانەوەی درێژ بە بێداری و مۆبایل لە جێگادا مێشک فێر دەکات جێگا شوێنی نیگەرانییە.|البقاء مستيقظاً بالهاتف يربط السرير بالقلق لا بالنوم.|Scrolling awake in bed teaches your brain that bed equals alertness.',
    '١٠ خولەک تیشکی خۆری بەیانی + کاتی هەستانی جێگیر کاتژمێری مێلاتۆنین ڕێک دەخاتەوە.|١٠ دقائق ضوء صباحي وتثبيت وقت الاستيقاظ يضبطان الميلاتونين.|10 minutes of morning daylight + a steady wake time reset melatonin.',
    'لە شەودا ڕووناکیی گەرم و پارککردنی بیرەکان لە پەناگەی شەودا خەوت ئارام دەکات.|ليلاً، الضوء الدافئ وإيداع الأفكار في ملاذ الليل يسهّلان النوم.|At night, warm dim light and parking worries restore calm sleep.'
  ]},
  {id:'panic',visual:'horizon',palette:['#0a2538','#154d63','#7de2d1'],name:'شەپۆلی پانیک|موجة الهلع|The Panic Wave',steps:[
    'ئەدرینالین بە هەڵە دەڕێژرێت: دڵەکوتە، سەرسووڕان و هەناسەبڕکێی کتوپڕ.|ينطلق الأدرينالين بالخطأ: خفقان سريع ودوخة وضيق نفس.|Adrenaline misfires like a smoke alarm: fast pulse and tight chest.',
    'شەڕکردن لەگەڵ ترسەکە ئەدرینالینی زیاتر دەڕێژێت — بەڵام شەپۆلەکە ناتوانێت بەردەوام بەرز بێتەوە.|مقاومة الأعراض تزيد التوتر — لكن الموجة لا تستطيع الصعود للأبد.|Fighting it adds fuel — yet adrenaline always peaks and starts falling.',
    'قاچ جێگیرکردن + هەناسەدانەوەی درێژی ٦ چرکەیی سیستەمی هێورکەرەوە چالاک دەکات.|تثبيت القدمين وزفير لـ ٦ ثوانٍ يفعّلان مكابح التهدئة الطبيعية.|Planting your feet and exhaling for 6 seconds activates your natural brake.'
  ]},
  {id:'depression',visual:'sunrise',palette:['#162635','#2a5163','#f4c078'],name:'بازنەی خەمۆکی و جووڵە|دورة الاكتئاب والتفعيل|Depression & Action',steps:[
    'لە خەمۆکیدا وزە دادەبەزێت و حەزی دەرچوون نامێنێت، ئەمەش گۆشەگیری زیاد دەکات.|في الاكتئاب تقل الطاقة فتتوقف الأنشطة، مما يزيد الإحباط.|Low energy leads to pulling back, which deepens low mood further.',
    'چاوەڕوانی «کەی حەزم لێ بێت» بازنەکە درێژ دەکاتەوە.|انتظار «الشعور بالرغبة أولاً» يُبقي الدائرة مغلقة.|Waiting to feel motivated first keeps the loop locked.',
    'یەک هەنگاوی ٢ خولەکیی نەرم (کردار پێش هاندەر) وزە بە هێواشی دەگەڕێنێتەوە.|خطوة صغيرة من دقيقتين (الفعل قبل الحافز) تعيد شرارة الطاقة تدريجياً.|One tiny 2-minute action can slowly bring some energy back.'
  ]},
  {id:'adhd',visual:'neural',palette:['#0c1b33','#1c3b63','#6ce5e8'],name:'ADHD و کوێریی کات|ADHD وعمى الوقت|ADHD & Time Blindness',steps:[
    'مێشکی ADHD کات بە دوو شت دەبینێت: «ئێستا» و «دواتر» — نەک تەمبەڵی.|يرى دماغ ADHD الوقت كخانتين فقط: «الآن» أو «لاحقاً» — وليس كسلاً.|ADHD brains experience time as “Now” vs. “Not Now” — never laziness.',
    'کارە گەورەکان بێ سنوور مێشک قوفڵ دەکەن.|المهام الكبيرة غير المقسّمة تسبب شللاً في البدء.|Unstructured big tasks trigger starting paralysis.',
    'تایمەری بینراوی ١٠ خولەکی + تەنها ٣ کاری سەرەکی سەرنج و دەستپێک ئازاد دەکات.|مؤقت مرئي لـ ١٠ دقائق مع ٣ أولويات فقط يفتح باب الإنجاز.|A visible 10-minute timer + 3 daily priorities unlocks calm focus.'
  ]}
];

function explain(j=0){
 studio.replaceChildren();const G=GUIDES[j];let k=0;el(studio,'p',t('سێ هەنگاو بۆ تێگەیشتن لە کێشەیەک.|ثلاث خطوات لفهم مشكلة.|Three steps to understand a problem.'),'lead57');
 const g=el(studio,'div',null,'opt57');GUIDES.forEach((x,h)=>btn(g,t(x.name),()=>explain(h)).setAttribute('aria-pressed',String(h===j)));
 const box=el(studio,'section',null,'now57'),cv=el(box,'canvas');cv.width=960;cv.height=360;cv.setAttribute('aria-hidden','true');picture(cv,G.visual,G.palette,()=>true)();
 const b=el(box,'div',null,'body57'),p=el(b,'p','','mut57');el(b,'h2',t(G.name));const c=el(b,'p','','big58');c.setAttribute('aria-live','polite');const r=el(b,'div',null,'opt57'),pv=btn(r,t('پێشوو|السابق|Previous'),()=>{k--;draw()}),nx=btn(r,'',()=>{if(k<2){k++;draw()}else location.href=lang+'-'+G.id+'.html'},'go57');
 const draw=()=>{p.textContent=num(k+1)+' / '+num(3);c.textContent=t(G.steps[k]);pv.disabled=!k;nx.textContent=k<2?t('دواتر|التالي|Next'):t('ڕێبەری تەواو بخوێنەرەوە|اقرأ الدليل الكامل|Read the full guide')};draw()
}

/* ---------- Which part is open ---------- */
function route(){
 const h=location.hash.slice(1),m=/^episode-(\d+)$/.exec(h);
 if(['games','pairs','pattern','ink','reflect','stories'].includes(h)){location.replace('arena.html?lang='+lang);return}
 const tab=h==='relax'||h==='senses'?'relax':h==='explain'||h==='quiz'?'explain':'podcast';
 // Leaving a part stops its sound, so nothing plays on top of something else
 if(tab!=='relax')mixStop();if(tab!=='podcast'){pause();clearTimeout(sleepT);sleepMin=0}
 for(const a of $('tabs').children)if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 [...$('langs').children].forEach((a,j)=>{a.hash=m?h:tab;if(j===n)a.setAttribute('aria-current','page')});
 if(tab==='relax')relax();else if(tab==='explain')explain();else podcast(m?Math.min(eps.length,Math.max(1,+m[1]))-1:null)
}
addEventListener('hashchange',route);addEventListener('pagehide',()=>{mixStop();if(bedOn){snd.stopSoundscape();bedOn=false}});addEventListener('beforeunload',save);
route();
})();
