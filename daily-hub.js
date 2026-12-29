// Homepage Everyday Habit Hub — gives visitors a fresh, gentle reason to open Agaii every day
// Strict opt-in privacy: reads existing opt-in keys for display, writes ONLY if visitor checks the save box.
(()=>{
'use strict';
if(window.agaiiDailyHub)return;
window.agaiiDailyHub=true;

const root=document.documentElement;
const LANGS=['ckb','ar','en'];
const lang=root.lang;
const i=LANGS.indexOf(lang);
if(i<0)return;
const anchor=document.querySelector('.four32');
if(!anchor)return;

const t=s=>s.split('|')[i];
const digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const dayNum=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const page=p=>p+'.html?lang='+lang;
const media=['media.html','ar-media.html','en-media.html'][i];
const HUB_KEY='agaii.hub.v1';

// Rotating daily 3D / Brain Challenges 
const CHALLENGES=[
  {href:page('arena')+'&game=matrix3d#daily',name:'کوبی بیرەوەری · 3D|مكعب الذاكرة · 3D|Memory cube · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=tunnel3d#daily',name:'تونێلی سەرنج · 3D|نفق التركيز · 3D|Focus tunnel · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=birds3d#daily',name:'باڵندەی ناوەڕاست · 3D|طائر الوسط · 3D|Middle bird · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=sort3d#daily',name:'گۆڕینی یاسا · 3D|تبديل القاعدة · 3D|Rule switch · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=nback3d#daily',name:'ستوونەکانی بیرەوەری · 3D|أعمدة الذاكرة · 3D|Memory pillars · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=garden3d#daily',name:'باخچەکە · 3D|الحديقة · 3D|Garden · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'&game=twist3d#daily',name:'سووڕاندنی شێوە · 3D|تدوير الشكل · 3D|Twist · 3D',sub:'هەمان یاری بۆ هەموو کەسێک ئەمڕۆ|نفس اللعبة للجميع اليوم|The same game for everyone today'},
  {href:page('arena')+'#zen3d',name:'تۆپی هاوسەنگی · 3D|كرة التوازن · 3D|Labyrinth · 3D',sub:'١٠ تەختە، بێ کاتژمێر|عشرة ألواح بلا مؤقّت|Ten boards, no timer'},
  {href:page('bazaar'),name:'ڕۆژێک لە قەیسەری · 3D|يوم في القيصرية · 3D|A Day in the Qaysari · 3D',sub:'لیست، کار، ناو و سەرنج لە بازاڕدا|قائمة ومهام وأسماء وتركيز في السوق|Lists, errands, names and focus in a 3D bazaar'},
  {href:page('palace'),name:'کۆشکی بیرەوەری · 3D|قصر الذاكرة · 3D|3D Memory Palace',sub:'١٠ ژوور و ١٠٠ وێستگە بۆ بیرەوەری|١٠ غرف و١٠٠ محطة للذاكرة|10 rooms, 100 stations in 3D'},
  {href:page('focuslab'),name:'تاقیگەی مێشک|مختبر العقل|Mind Lab',sub:'٣ ڕاهێنانی پێشکەوتووی سەرنج|٣ ألعاب نفسية متقدمة|3 advanced focus & switching drills'},
  {href:page('arcade'),name:'پەیوەندیی مێشکی ئەمڕۆ|لغز الروابط اليومي|Daily Mind Connections',sub:'مەتەڵێکی نوێ هەموو بەیانییەک|لغز جديد كل صباح|A fresh puzzle every morning'}
];

// Rotating daily Visual Video Podcast picks (all 18 all-topic episodes)
const PODCASTS=[
  {ep:1,dur:'2:00',title:'نامەیەکی بێ وەڵام|رسالة بلا رد|An Unanswered Message'},
  {ep:2,dur:'2:30',title:'لە ناو هێرشی پانیکدا|داخل نوبة الهلع|Inside a Panic Attack'},
  {ep:3,dur:'2:30',title:'شکاندنی بازنەی ئەی ئەگەر؟|كسر حلقة ماذا لو؟|Breaking the What-If Loop'},
  {ep:4,dur:'2:30',title:'پشوو بێ تاوانباری|الراحة بلا ذنب|Resting Without Guilt'},
  {ep:5,dur:'2:30',title:'کردار پێش هاندەر (خەمۆکی)|الفعل يسبق الحافز (اكتئاب)|Action Before Motivation'},
  {ep:6,dur:'2:30',title:'هەڵگرتنی شین و تەنهایی|حمل الحزن والوحدة|Carrying Grief & Loneliness'},
  {ep:7,dur:'3:00',title:'بیرکردنەوەی زۆر لە نیوەشەودا|كثرة التفكير منتصف الليل|Overthinking at 2 AM'},
  {ep:8,dur:'3:00',title:'ئامادەکاریی پێش خەو|التهيؤ لنوم عميق|Bedtime Wind-Down'},
  {ep:9,dur:'2:30',title:'بۆچی پشکنین وەسواس بەهێز دەکات؟|لماذا يغذّي الفحص الوسواس؟|Why Checking Feeds OCD'},
  {ep:10,dur:'2:30',title:'ترس لە قسەی خەڵک|الخوف من كلام الناس|Fear of Judgment'},
  {ep:11,dur:'2:30',title:'جێگیرکردنی خۆت دوای تروما|التجذير بعد الصدمة|Grounding After Trauma'},
  {ep:12,dur:'2:00',title:'پێش ئەوەی بڵێیت بەڵێ|قبل أن تقول نعم|Before You Say Yes'},
  {ep:13,dur:'2:00',title:'گوێ بگرم یان یارمەتیت بدەم؟|أستمع أم أساعد؟|Listen or Help?'},
  {ep:14,dur:'2:00',title:'سوپاس بۆ چی؟|شكراً على ماذا؟|Thanks for What?'},
  {ep:15,dur:'2:30',title:'پەروەردەی هێمن بێ هاوار|التربية الهادئة بلا صراخ|Calm Parenting'},
  {ep:16,dur:'2:30',title:'شکاندنی ترسی خوێندن|كسر رهبة الدراسة|Study Freeze & Active Recall'},
  {ep:17,dur:'2:30',title:'تێگەیشتن لە ADHD|فهم ADHD وعمى الوقت|Understanding ADHD'},
  {ep:18,dur:'2:30',title:'یەکەم سەردانی پزیشک و دەرمان|أول زيارة للطبيب النفسي|First Psychiatry Visit & Meds'}
];

// 1-tap mood pulse suggestions
const MOODS=[
  {e:'😌',lbl:'ئارام|هادئ|Calm',tip:'کاتێکی باشە بۆ ٥ کارتی هێمنی ئەمڕۆ یان گفتوگۆیەکی جوان لەگەڵ کەسێکی نزیک.|وقت رائع لـ ٥ بطاقات هادئة اليوم أو حوار لطيف مع شخص قريب.|Great moment for today’s 5 calm psychology cards or a warm chat with someone close.',cta:'٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards',href:page('cards')},
  {e:'😟',lbl:'نیگەران|قلق|Worried',tip:'مێشکت زۆر بیر دەکاتەوە؟ لە ٣ خولەکدا بیرەکەت بپشکنە و فشارەکەی کەم بکەرەوە.|هل يكثر تفكيرك؟ افحص الفكرة في ٣ دقائق وخفّف توترها.|Racing thoughts? Test one worry in 3 minutes and lower its intensity.',cta:'تاقیکردنەوەی بیر (CBT)|فحص فكرة (CBT)|3-Min CBT Check',href:page('thought')},
  {e:'🌧',lbl:'دڵتەنگ|حزين|Low',tip:'پێویست ناکات هەموو شتێک ئەمڕۆ چاک بکەیت — تەنها یەک هەنگاوی زۆر بچووک بەسە.|لا يلزم أن تحل كل شيء اليوم — خطوة صغيرة واحدة تكفي.|You don’t have to fix everything today — one gentle small step is enough.',cta:'کۆرسی نەرمی خەمۆکی|دورة الاكتئاب اللطيفة|Gentle Mood Course',href:page('depression-course')},
  {e:'😴',lbl:'ماندوو|متعب|Tired',tip:'مێشکت پێویستی بە پشوودانە. بچۆ ناو پەناگەی شەو بۆ تیشکی گەرم، هەناسەی ٤-٧-٨ و دەنگی باران.|ذهنك يحتاج استراحة. ادخل ملاذ الليل لضوء دافئ وتنفس ٤-٧-٨ وصوت مطر.|Your brain is asking for rest. Step into Night Sanctuary for warm amber light, 4-7-8 breath, and rain.',cta:'پەناگەی شەو|ملاذ الليل|Night Sanctuary',href:page('night')},
  {e:'⚡',lbl:'ئامادە|نشيط|Ready',tip:'وزەت باشە! تەحەدای ڕۆژانەی 3D تاقی بکەرەوە و نمرەکەت بۆ هاوڕێیەک بنێرە.|طاقتك جيدة! جرّب تحدّي 3D اليومي وتحدَّ صديقاً بنتيجتك.|Great energy! Play today’s Daily 3D Challenge and send your score to a friend.',cta:'تەحەدای ڕۆژانەی 3D|تحدّي 3D اليومي|Daily 3D Challenge',href:page('arena')+'#daily'}
];

function readJSON(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}

// Opt-in state
let keep=false,hubState={days:[],day:dayNum(),checks:[false,false,false]};
function loadOptIn(){
  const today=dayNum();
  const saved=readJSON(HUB_KEY);
  if(saved&&typeof saved==='object'){
    keep=true;
    hubState.days=Array.isArray(saved.days)?[...new Set(saved.days.filter(x=>Number.isInteger(x)&&x<=today&&x>today-90))]:[];
    if(saved.day===today&&Array.isArray(saved.checks)&&saved.checks.length===3){
      hubState.day=today;hubState.checks=saved.checks.map(Boolean);
    }else{
      hubState.day=today;hubState.checks=[false,false,false];
    }
  }
  // Also reflect already-opted-in activity from daily.html, arena.html, arcade.html, media.html (read-only)
  const daily=readJSON('agaii.daily.v1');
  if(Array.isArray(daily?.days)&&daily.days.includes(today))hubState.checks[0]=true;
  const arena=readJSON('agaii.arena.v1');
  const arc=readJSON('agaii.arcade.v1');
  if((Array.isArray(arena?.days)&&arena.days.includes(today))||(Array.isArray(arc?.daysPlayed)&&arc.daysPlayed.includes(today)))hubState.checks[1]=true;
  const pod=readJSON('agaii.podcast.v1');
  if(Array.isArray(pod?.days)&&pod.days.includes(today))hubState.checks[2]=true;
}

function saveOptIn(){
  if(!keep)return;
  const today=dayNum();
  const anyDone=hubState.checks.some(Boolean);
  if(anyDone&&!hubState.days.includes(today))hubState.days.push(today);
  hubState.day=today;
  try{
    localStorage.setItem(HUB_KEY,JSON.stringify({days:hubState.days,day:today,checks:hubState.checks,done:hubState.checks.every(Boolean)}));
  }catch{}
  window.agaiiRemindCenter?.syncBadge?.();
}

function monthActiveCount(){
  const now=new Date(),first=dayNum(new Date(now.getFullYear(),now.getMonth(),1));
  const set=new Set();
  const addDays=arr=>{if(Array.isArray(arr))arr.forEach(d=>{if(Number.isInteger(d)&&d>=first)set.add(d)})};
  addDays(hubState.days);
  addDays(readJSON('agaii.daily.v1')?.days);
  addDays(readJSON('agaii.arena.v1')?.days);
  addDays(readJSON('agaii.arcade.v1')?.daysPlayed);
  addDays(readJSON('agaii.podcast.v1')?.days);
  return set.size;
}

function greeting(){
  const h=new Date().getHours();
  if(h<12)return t('☀️ بەیانیت باش · ڕۆژانەی ئەمڕۆ|☀️ صباح الخير · روتينك اليوم|☀️ Good morning · Today’s rhythm');
  if(h<17)return t('🌤 ڕۆژت باش · پشوویەکی کورت|🌤 نهارك هادئ · استراحة قصيرة|🌤 Good afternoon · Today’s rhythm');
  if(h<21)return t('🌇 ئێوارەت باش · کاتێک بۆ خۆت|🌇 مساء الخير · وقت لنفسك|🌇 Good evening · Today’s rhythm');
  return t('🌙 شەوت ئارام · هێمنبوونەوەی پێش خەو|🌙 ليلة هادئة · استرخاء قبل النوم|🌙 Peaceful night · Wind-down');
}

loadOptIn();

const sec=document.createElement('section');
sec.className='dailyHub wrap';
sec.setAttribute('aria-labelledby','dhTitle');
anchor.after(sec);

let pickedMood=-1;

function render(){
  const today=dayNum();
  const ch=CHALLENGES[today%CHALLENGES.length];
  const pod=PODCASTS[today%PODCASTS.length];
  const storyTitle=window.dailyContent?.stories?t(window.dailyContent.stories[today%window.dailyContent.stories.length][1]):t('هەست، هەنگاو، چیرۆک و پرسیار|مزاج وخطوة وقصة وسؤال|Mood, step, story & question');
  const doneCount=hubState.checks.filter(Boolean).length;
  const mDays=monthActiveCount();
  const hr=new Date().getHours();

  sec.replaceChildren();

  // Gentle auto-suggested Night Sanctuary banner after 10 PM or before 5 AM
  if(hr>=22||hr<5){
    const nb=document.createElement('a');nb.className='dhNight';nb.href=page('night');
    nb.innerHTML='<span>🌙 '+t('درەنگی شەوە و خەوت نایەت؟ تیشکی گەرم، هەناسەی ٤-٧-٨ و دەنگی باران ئامادەن.|وقت متأخر ويصعب النوم؟ ضوء دافئ وتنفس ٤-٧-٨ وصوت المطر بانتظارك.|Late night and can’t sleep? Warm amber light, 4-7-8 breath & rain are ready.')+'</span><b>'+t('پەناگەی شەو|ملاذ الليل|Enter Night Sanctuary')+(i===2?' →':' ←')+'</b>';
    sec.append(nb);
  }

  // Header
  const top=document.createElement('div');top.className='dhTop';
  const tw=document.createElement('div');tw.className='dhTitleWrap';
  const h2=document.createElement('h2');h2.id='dhTitle';h2.textContent=greeting();
  tw.append(h2);
  if(mDays>0){
    const badge=document.createElement('span');badge.className='dhBadge';
    badge.textContent='🌳 '+digits(mDays)+' '+t('ڕۆژ ئەم مانگە|أيام هذا الشهر|days this month');
    tw.append(badge);
  }

  const acts=document.createElement('div');acts.className='dhActions';
  const bellBtn=document.createElement('button');bellBtn.type='button';bellBtn.className='dhBtn primary';bellBtn.id='dhRemindBtn';
  bellBtn.textContent=t('🔔 ئاگادارکردنەوەی ڕۆژانە|🔔 إشعارات يومية|🔔 Daily notifications');
  bellBtn.onclick=()=>window.agaiiRemindCenter?.open({lang});
  acts.append(bellBtn);

  const installBtn=document.createElement('button');installBtn.type='button';installBtn.className='dhBtn';installBtn.id='dhInstallBtn';
  installBtn.textContent=t('📲 دامەزراندنی ئەپ|📲 تثبيت التطبيق|📲 Install App');
  installBtn.hidden=window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
  installBtn.onclick=async()=>{
    if(window.agaiiRemindCenter?.canInstall?.()){
      const ok=await window.agaiiRemindCenter.promptInstall();
      if(ok)installBtn.hidden=true;
    }else{
      window.agaiiRemindCenter?.open({lang});
    }
  };
  acts.append(installBtn);

  top.append(tw,acts);
  sec.append(top);

  // Sync live bell active dot asynchronously
  window.agaiiRemindCenter?.getState?.().then(st=>{
    if(st?.enabled){
      bellBtn.classList.remove('primary');
      bellBtn.innerHTML='<span class="dhDot" aria-hidden="true"></span>'+t('🔔 ئاگادارکردنەوە چالاکە|🔔 الإشعارات مفعّلة|🔔 Notifications ON');
    }
    if(st?.installed)installBtn.hidden=true;
  }).catch(()=>{});

  // 1-Tap Mood Pulse
  const mRow=document.createElement('div');mRow.className='dhMoodRow';
  const mLbl=document.createElement('span');mLbl.className='dhMoodLbl';
  mLbl.textContent=t('ئێستا هەستت چۆنە؟|كيف تشعر الآن؟|How are you right now?');
  const mBtns=document.createElement('div');mBtns.className='dhMood';
  mBtns.setAttribute('role','group');mBtns.setAttribute('aria-label',mLbl.textContent);
  MOODS.forEach((m,idx)=>{
    const b=document.createElement('button');b.type='button';
    b.textContent=m.e+' '+t(m.lbl);
    b.setAttribute('aria-pressed',String(pickedMood===idx));
    b.onclick=()=>{pickedMood=pickedMood===idx?-1:idx;render()};
    mBtns.append(b);
  });
  mRow.append(mLbl,mBtns);
  sec.append(mRow);

  const tip=document.createElement('div');tip.className='dhTip';tip.setAttribute('role','status');
  if(pickedMood>=0){
    const m=MOODS[pickedMood];
    const p=document.createElement('p');p.textContent=t(m.tip);
    const a=document.createElement('a');a.href=m.href;a.textContent=t(m.cta)+(i===2?' →':' ←');
    tip.append(p,a);
  }else{
    tip.hidden=true;
  }
  sec.append(tip);

  // 3-Part Rotating Daily Loop Cards
  const grid=document.createElement('div');grid.className='dhGrid';
  const cards=[
    {kicker:'🌿 '+t('١ · پێنج خولەکی مێشک|١ · ٥ دقائق للذهن|1 · 5-Min Mind'),title:t('ئەمڕۆ، ٥ خولەک بۆ خۆت|اليوم، ٥ دقائق لنفسك|Today’s 5-Min Check-In'),sub:storyTitle,href:page('daily')},
    {kicker:'🎮 '+t('٢ · یاریی ئەمڕۆ|٢ · تحدّي اليوم|2 · Today’s 3D Challenge'),title:t(ch.name),sub:t(ch.sub),href:ch.href},
    {kicker:'🎧 '+t('٣ · پۆدکاستی ئەمڕۆ|٣ · بودكاست اليوم|3 · Today’s Podcast')+' ('+digits(pod.dur)+')',title:t(pod.title),sub:t('ستۆدیۆی پۆدکاست · ئەڵقەی |استوديو البودكاست · حلقة |Podcast Studio · Episode ')+digits(pod.ep),href:media+'#episode-'+pod.ep}
  ];

  cards.forEach((c,idx)=>{
    const done=hubState.checks[idx];
    const card=document.createElement('div');card.className='dhCard'+(done?' done':'');
    const a=document.createElement('a');a.href=c.href;
    a.innerHTML='<span class="dhKicker">'+c.kicker+'</span><b>'+c.title+'</b><small>'+c.sub+'</small>';
    a.onclick=()=>{
      if(keep&&!hubState.checks[idx]){hubState.checks[idx]=true;saveOptIn()}
    };
    const chk=document.createElement('button');chk.type='button';chk.className='dhCheck';
    chk.setAttribute('aria-pressed',String(done));
    chk.setAttribute('aria-label',(done?t('تەواوبوو: |مكتمل: |Done: '):t('نیشانەکردن وەک تەواوبوو: |تحديد كمكتمل: |Mark done: '))+c.title);
    chk.textContent=done?'✓':'○';
    chk.onclick=()=>{
      hubState.checks[idx]=!hubState.checks[idx];
      if(keep)saveOptIn();
      render();
    };
    card.append(a,chk);
    grid.append(card);
  });
  sec.append(grid);

  // 1-Tap Daily Highlights Strip (Daily Psych News · 5 Daily Cards · Daily 3D Seed · Night Sanctuary)
  const quick=document.createElement('div');quick.className='dhQuick';
  [
    {href:page('news'),text:'📰 '+t('هەواڵی ڕۆژانەی دەروونناسی|أخبار الطب النفسي اليومية|Daily Psych & Psychiatry News'),cls:''},
    {href:page('cards'),text:'✨ '+t('٥ کارتی ئەمڕۆ (ستۆری)|٥ بطاقات لليوم (ستوري)|5 Daily Cards (Story PNG)'),cls:''},
    {href:page('arena')+'#daily',text:'📅 '+t('تەحەدای 3Dی ئەمڕۆ لەگەڵ هاوڕێ|تحدّي 3D اليومي مع صديق|Daily 3D Friend Challenge'),cls:''},
    {href:page('night'),text:'🌙 '+t('پەناگەی شەو (خەو)|ملاذ الليل (النوم)|Night Sanctuary'),cls:'nightPill'}
  ].forEach(item=>{
    const qa=document.createElement('a');qa.href=item.href;qa.textContent=item.text;
    if(item.cls)qa.className=item.cls;
    quick.append(qa);
  });
  sec.append(quick);

  // Progress bar & Opt-in privacy footer
  const foot=document.createElement('div');foot.className='dhFoot';
  const pw=document.createElement('div');pw.className='dhProgWrap';
  const pr=document.createElement('progress');pr.max=3;pr.value=doneCount;
  const pt=document.createElement('span');pt.className='dhProgTxt';
  pt.textContent=doneCount===3
    ?t('✨ ٣ / ٣ تەواوبوو — دەستخۆش!|✨ ٣ / ٣ مكتمل — أحسنت!|✨ 3 / 3 Done — Well done!')
    :digits(doneCount)+' / '+digits(3)+' '+t('ئەمڕۆ|اليوم|today');
  pw.append(pr,pt);

  const keepLbl=document.createElement('label');keepLbl.className='dhKeep';
  const keepChk=document.createElement('input');keepChk.type='checkbox';keepChk.id='dhKeep';keepChk.checked=keep;
  keepChk.onchange=()=>{
    keep=keepChk.checked;
    if(keep){saveOptIn()}
    else{try{localStorage.removeItem(HUB_KEY)}catch{}}
    render();
  };
  keepLbl.append(keepChk,document.createTextNode(t('ڕیتمی ڕۆژانەم لەم وێبگەڕەدا بژمێرە|احسب روتيني اليومي في هذا المتصفح|Track my daily loop in this browser')));

  const soft=document.createElement('p');soft.className='dhSoft';
  soft.textContent=t('پشوودان پێشکەوتنەکەت ناشکێنێت — هیچ داتایەک بەبێ ڕەزامەندیی تۆ پاشەکەوت ناکرێت.|أيام الراحة لا تكسر تقدّمك — لا يُحفظ أي شيء دون اختيارك.|Rest days never break your progress — nothing is saved unless you opt in.');

  foot.append(pw,keepLbl,soft);
  sec.append(foot);
}

render();
document.addEventListener('agaii:remindchange',render);
document.addEventListener('agaii:installable',render);
document.addEventListener('agaii:installed',render);
window.addEventListener('pageshow',()=>{loadOptIn();render()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){loadOptIn();render()}});
// Refresh story title once daily-content.js finishes lazy loading from explore.js
setTimeout(()=>{if(window.dailyContent?.stories)render()},1400);
})();
