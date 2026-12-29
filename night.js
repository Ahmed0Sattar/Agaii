// Agaii Night Sanctuary — Warm, dim bedtime companion
// Strict opt-in privacy: Worry Parking Lot saves to localStorage ONLY when visitor checks #ngKeep.
(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const LANGS=['ckb','ar','en'],KEY='agaii.night.v1';
let i=Math.max(0,LANGS.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const d=n=>i===2?String(n):String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const homeUrl=()=>['./','ar.html','en.html'][i];
const mediaUrl=()=>['media.html','ar-media.html','en-media.html'][i];

/* ---------- Dimmer ---------- */
function applyDim(){
  const v=Number($('ngDim').value)||90;
  $('ngDimVal').textContent=v+'%';
  // 100% brightness -> 0 opacity; 35% brightness -> 0.65 dark amber overlay
  $('nightDimmer').style.opacity=String(((100-v)/100).toFixed(2));
}
$('ngDim').oninput=applyDim;
applyDim();

/* ---------- 1. 4-7-8 Breathing Engine ---------- */
const PHASES=[
  {id:'in',sec:4,lbl:'هەناسە بکێشە|شهيق هادئ|Inhale slowly'},
  {id:'hold',sec:7,lbl:'بە هێمنی ڕایبگرە|احبس بلطف|Hold gently'},
  {id:'out',sec:8,lbl:'بە درێژی بیدەرەوە|زفير طويل|Exhale slowly'}
];
let bRun=false,bTimer=null,bPhase=0,bSec=4,bCycles=0;

function syncBreathUI(){
  const orb=$('ngOrb');
  $('ngCycle').textContent=bCycles?t('خوول|دورات|Cycles')+': '+d(bCycles):'4 · 7 · 8';
  $('ngBreathToggle').textContent=bRun?t('⏸ ڕاگرتن|⏸ إيقاف مؤقت|⏸ Pause'):t('🌙 دەستپێکردنی ٤-٧-٨|🌙 ابدأ تنفّس ٤-٧-٨|🌙 Start 4-7-8 Breathing');
  if(!bRun){
    orb.dataset.phase='idle';
    $('ngPhase').textContent=t('ئامادەیت؟|مستعد؟|Ready?');
    $('ngCount').textContent='4 · 7 · 8';
    return;
  }
  const p=PHASES[bPhase];
  orb.dataset.phase=p.id;
  $('ngPhase').textContent=t(p.lbl);
  $('ngCount').textContent=d(bSec);
}

function tickBreath(){
  bSec--;
  if(bSec<=0){
    bPhase=(bPhase+1)%3;
    if(bPhase===0){
      bCycles++;
      // Auto-dim gently as the user relaxes
      const curDim=Number($('ngDim').value);
      if(curDim>55){$('ngDim').value=String(curDim-5);applyDim()}
      if(bCycles>=6){
        stopBreath(true);
        $('ngBreathStatus').textContent=t('✨ ٦ خوولت تەواو کرد — جەستەت ئامادەیە بۆ خەو.|✨ أكملت ٦ دورات — جسمك مستعد للنوم.|✨ 6 calm cycles complete — your body is ready for rest.');
        return;
      }
    }
    bSec=PHASES[bPhase].sec;
  }
  syncBreathUI();
}
function stopBreath(silent=false){
  bRun=false;clearInterval(bTimer);bTimer=null;
  if(!silent)$('ngBreathStatus').textContent='';
  syncBreathUI();
}
$('ngBreathToggle').onclick=()=>{
  if(bRun){stopBreath();return}
  bRun=true;bPhase=0;bSec=PHASES[0].sec;
  $('ngBreathStatus').textContent=t('شانت شل بکەرەوە و لەسەر هەناسەکەت بمێنەرەوە.|أرخِ كتفيك وتابع الإيقاع ببطء.|Drop your shoulders and follow the slow glow.');
  syncBreathUI();
  bTimer=setInterval(tickBreath,1000);
};
$('ngBreathReset').onclick=()=>{bCycles=0;stopBreath()};

/* ---------- 2. Worry Parking Lot (Strict Opt-in) ---------- */
let keep=false,parked=[];
try{
  const raw=JSON.parse(localStorage.getItem(KEY)||'null');
  if(raw&&Array.isArray(raw.items)){keep=true;parked=raw.items.filter(x=>typeof x==='string'&&x.trim()).slice(0,3)}
}catch{}

function saveParked(){
  try{
    if(keep&&parked.length)localStorage.setItem(KEY,JSON.stringify({items:parked,savedAt:Date.now()}));
    else localStorage.removeItem(KEY);
  }catch{}
}
function renderParked(){
  $('ngKeep').checked=keep;
  const has=parked.length>0;
  $('ngParkedBox').hidden=!has;
  $('ngClearParked').hidden=!has;
  $('ngParkInputs').classList.toggle('tucked',has);
  if(!has)return;
  $('ngParkedMsg').textContent=t('🌙 بیرەکانت بە سەلامەتی تا بەیانی پارک کران. ئێستا مێشکت مۆڵەتی پشوودانی هەیە.|🌙 تم إيداع أفكارك بأمان حتى الصباح. لذهنك الآن إذن بالراحة.|🌙 Your thoughts are safely parked until morning. Your mind has permission to rest now.');
  $('ngParkedSum').textContent=t('بینینی بیرە پارککراوەکان|عرض الأفكار المحفوظة|View parked thoughts')+' ('+d(parked.length)+')';
  const ul=$('ngParkedList');ul.replaceChildren();
  parked.forEach(item=>{const li=document.createElement('li');li.textContent=item;ul.append(li)});
}
$('ngKeep').onchange=e=>{keep=e.target.checked;saveParked()};
$('ngParkBtn').onclick=()=>{
  const vals=[$('ngW1').value,$('ngW2').value,$('ngW3').value].map(s=>s.trim()).filter(Boolean);
  if(!vals.length){
    $('ngW1').focus();
    return;
  }
  parked=vals;
  $('ngW1').value=$('ngW2').value=$('ngW3').value='';
  if(keep)saveParked();
  renderParked();
};
$('ngClearParked').onclick=()=>{
  parked=[];
  try{localStorage.removeItem(KEY)}catch{}
  renderParked();
};

/* ---------- 3. Offline Procedural Sleep Soundscape + Auto-Fade ---------- */
let ctx=null,master=null,gRain=null,gBrown=null,gPad=null,audioOn=false;
let fadeMins=15,fadeEnd=0,fadeTick=null;

function makeNoiseBuf(audioCtx,brown=false){
  const len=audioCtx.sampleRate*3,buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate),data=buf.getChannelData(0);
  let last=0;
  for(let k=0;k<len;k++){
    const w=Math.random()*2-1;
    if(brown){last=(last+.02*w)/1.02;data[k]=last*3.4}
    else data[k]=w*.45;
  }
  return buf;
}

function startAudio(){
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  if(!ctx){
    ctx=new Ctx();
    master=ctx.createGain();master.gain.value=.85;master.connect(ctx.destination);

    // Rain (filtered pink/white noise)
    const rSrc=ctx.createBufferSource();rSrc.buffer=makeNoiseBuf(ctx,false);rSrc.loop=true;
    const rFilt=ctx.createBiquadFilter();rFilt.type='bandpass';rFilt.frequency.value=950;rFilt.Q.value=.5;
    gRain=ctx.createGain();
    rSrc.connect(rFilt);rFilt.connect(gRain);gRain.connect(master);rSrc.start();

    // Deep Brown Noise
    const bSrc=ctx.createBufferSource();bSrc.buffer=makeNoiseBuf(ctx,true);bSrc.loop=true;
    const bFilt=ctx.createBiquadFilter();bFilt.type='lowpass';bFilt.frequency.value=260;
    gBrown=ctx.createGain();
    bSrc.connect(bFilt);bFilt.connect(gBrown);gBrown.connect(master);bSrc.start();

    // Warm Sleep Drone (soft 110Hz + 165Hz sine pair)
    const o1=ctx.createOscillator(),o2=ctx.createOscillator();
    o1.type='sine';o1.frequency.value=110;
    o2.type='sine';o2.frequency.value=164.81;
    gPad=ctx.createGain();
    o1.connect(gPad);o2.connect(gPad);gPad.connect(master);
    o1.start();o2.start();
  }
  if(ctx.state==='suspended')ctx.resume();
  audioOn=true;
  syncVolumes();
  fadeEnd=Date.now()+fadeMins*60000;
  clearInterval(fadeTick);
  fadeTick=setInterval(tickFade,1000);
  tickFade();
  renderAudioUI();
}
function stopAudio(faded=false){
  audioOn=false;
  clearInterval(fadeTick);fadeTick=null;
  if(master&&ctx){
    try{master.gain.setTargetAtTime(.0001,ctx.currentTime,.15)}catch{}
    setTimeout(()=>{if(!audioOn&&ctx?.state==='running')ctx.suspend().catch(()=>{})},350);
  }
  $('ngFadeLeft').textContent='';
  if(faded)$('ngSoundStatus').textContent=t('🌙 دەنگەکە بە هێواشی خامۆش بووەوە. شەوت ئارام.|🌙 خفت الصوت تدريجياً. ليلة هادئة.|🌙 Audio faded out gently. Sleep well.');
  else $('ngSoundStatus').textContent='';
  renderAudioUI();
}
function syncVolumes(){
  const rv=Number($('ngRain').value),bv=Number($('ngBrown').value),pv=Number($('ngPad').value);
  $('ngRainV').textContent=rv+'%';
  $('ngBrownV').textContent=bv+'%';
  $('ngPadV').textContent=pv+'%';
  if(!ctx||!audioOn)return;
  const now=ctx.currentTime;
  gRain.gain.setTargetAtTime((rv/100)*.32,now,.08);
  gBrown.gain.setTargetAtTime((bv/100)*.38,now,.08);
  gPad.gain.setTargetAtTime((pv/100)*.08,now,.08);
}
function tickFade(){
  if(!audioOn)return;
  const left=Math.max(0,Math.ceil((fadeEnd-Date.now())/1000));
  const mm=String(Math.floor(left/60)).padStart(2,'0'),ss=String(left%60).padStart(2,'0');
  $('ngFadeLeft').textContent='⏱ '+mm+':'+ss;
  if(master&&ctx){
    // Smooth linear-to-quiet fade during the final 60 seconds
    const gain=left<=60?Math.max(.0005,(left/60)*.85):.85;
    master.gain.setTargetAtTime(gain,ctx.currentTime,.25);
  }
  if(left<=0)stopAudio(true);
}
function renderAudioUI(){
  const btn=$('ngAudioToggle');
  btn.setAttribute('aria-pressed',String(audioOn));
  btn.textContent=audioOn?t('⏸ ڕاگرتنی دەنگی خەو|⏸ إيقاف صوت النوم|⏸ Stop Sleep Audio'):t('🎧 لێدانی دەنگی خەو بە خامۆشبوونەوە|🎧 تشغيل صوت النوم مع تلاشي تدريجي|🎧 Play Sleep Audio with Auto-Fade');
  document.querySelectorAll('.ng-chip').forEach(b=>{
    const m=Number(b.dataset.min);
    b.setAttribute('aria-pressed',String(m===fadeMins));
    b.textContent=d(m)+' '+t('خولەک|دقيقة|min');
  });
}

$('ngRain').oninput=$('ngBrown').oninput=$('ngPad').oninput=syncVolumes;
$('ngAudioToggle').onclick=()=>audioOn?stopAudio():startAudio();
document.querySelectorAll('.ng-chip').forEach(b=>{
  b.onclick=()=>{
    fadeMins=Number(b.dataset.min);
    if(audioOn)fadeEnd=Date.now()+fadeMins*60000;
    renderAudioUI();
  };
});

/* ---------- Trilingual Render ---------- */
function render(){
  root.lang=LANGS[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+LANGS[i]);render()};
  });
  $('ngTitle').textContent=t('پەناگەی شەو|ملاذ الليل|Night Sanctuary');
  document.title=$('ngTitle').textContent+' · Agaii';
  $('ngBadge').textContent=t('🌙 دۆخی شەوانە · ڕووناکیی کز و گەرم|🌙 وضع ليلي · ضوء خافت ودافئ|🌙 NIGHT SANCTUARY · WARM, DIM LIGHT');
  $('ngSub').textContent=t('شاشەیەکی گەرم و هێمن بۆ ئەو شەوانەی خەوت لێ ناکەوێت — هەناسەی هێواش، پارککردنی بیرەکان و دەنگی خەو.|شاشة دافئة وهادئة لليالي الأرق — تنفّس بطيء وإيداع الأفكار وأصوات نوم تتلاشى تدريجياً.|A warm amber screen for sleepless nights — slow 4-7-8 breathing, worry parking, and auto-fading sleep audio.');
  $('ngDimLbl').textContent=t('ڕووناکی شاشە|سطوع الشاشة|Screen warmth');

  $('ngBreathTitle').textContent=t('١ · هەناسەدانی خەوی ٤-٧-٨|١ · تنفّس النوم ٤-٧-٨|1 · 4-7-8 Sleep Breathing');
  $('ngBreathSub').textContent=t('لێدانی دڵ هێواش دەکاتەوە و مێشک ئاگادار دەکاتەوە کە کاتی پشووە. دوای هەر خوولێک شاشە کەمێک تاریکتر دەبێت.|يهدّئ نبض القلب ويخبر دماغك أن وقت النوم حان، مع خفوت تدريجي للشاشة.|Calms your heart rate and signals rest. The screen dims subtly after each cycle.');
  $('ngBreathReset').textContent=t('سەرلەنوێ|إعادة|Reset');
  syncBreathUI();

  $('ngParkTitle').textContent=t('٢ · بیرەکانت تا بەیانی پارک بکە|٢ · أودِع أفكارك حتى الصباح|2 · Worry Parking Lot');
  $('ngBreathCare').textContent=t('ئەگەر ڕاگرتنی هەناسە ناخۆشە یان سەرت سووڕا، بوەستە و بە ئاسایی هەناسە بدە. ئەگەر دووگیانیت یان نەخۆشیی دڵ یان سییەکانت هەیە، هەناسەکەت ڕامەگرە.|إن كان حبس النفس مزعجاً أو شعرت بدوار فتوقف وتنفس عادياً. وإن كنتِ حاملاً أو لديك مرض قلب أو رئة فلا تحبس نفسك.|If holding your breath feels bad or you get dizzy, stop and breathe normally. If you’re pregnant or have heart or lung disease, skip the hold.');
  $('ngCare').innerHTML=t('بیری مردن یان زیانگەیاندن بە خۆت تا بەیانی هەڵمەگرە. ئێستا بە کەسێک بڵێ و پەیوەندی بکە: کوردستان <a href="tel:122">١٢٢</a>، شوێنەکانی تری عێراق <a href="tel:911">٩١١</a>.|لا تؤجل أفكار الموت أو إيذاء النفس حتى الصباح. أخبر أحداً الآن واتصل: كوردستان <a href="tel:122">١٢٢</a>، باقي العراق <a href="tel:911">٩١١</a>.|Don’t park thoughts of death or hurting yourself until morning. Tell someone now and call: Kurdistan <a href="tel:122">122</a>, rest of Iraq <a href="tel:911">911</a>.');
  $('ngParkSub').textContent=t('مێشکت بەردەوام بیر لە کارێک یان نیگەرانییەک دەکاتەوە؟ لێرە بینووسە تا بەیانی بە سەلامەتی هەڵبگیرێت.|فكرة تقلقك وتمنعك من النوم؟ اكتبها هنا لتتركها بأمان حتى الصباح.|Brain replaying a worry or to-do? Write it here and park it until morning.');
  $('ngW1Lbl').textContent=t('بیری ١|الفكرة ١|Thought 1');
  $('ngW2Lbl').textContent=t('بیری ٢ (ئارەزوومەندانە)|الفكرة ٢ (اختياري)|Thought 2 (optional)');
  $('ngW3Lbl').textContent=t('بیری ٣ (ئارەزوومەندانە)|الفكرة ٣ (اختياري)|Thought 3 (optional)');
  $('ngW1').placeholder=t('بۆ نموونە: سبەی کاتژمێر ٩ کارەکەم تەواو دەکەم…|مثلاً: سأتابع هذا الأمر غداً الساعة ٩…|e.g. Follow up on this tomorrow at 9 AM…');
  $('ngW2').placeholder=t('شتێکی تر کە لە مێشکتدایە…|أمر آخر يدور في ذهنك…|Another thought on your mind…');
  $('ngW3').placeholder=t('یەک شتی تر…|فكرة أخيرة…|One more thought…');
  $('ngKeepLbl').textContent=t('تا بەیانی لەم وێبگەڕەدا هەڵیبگرە (ئارەزوومەندانە)|احفظها في هذا المتصفح حتى الصباح (اختياري)|Keep parked in this browser until morning (optional)');
  $('ngParkBtn').textContent=t('🌙 پارککردن تا بەیانی|🌙 إيداع حتى الصباح|🌙 Park until morning');
  $('ngClearParked').textContent=t('پاککردنەوەی بیرە پارککراوەکان|مسح الأفكار المحفوظة|Clear parked thoughts');
  renderParked();

  $('ngSoundTitle').textContent=t('٣ · دەنگی خەو بە خامۆشبوونەوەی هێواش|٣ · أصوات النوم مع تلاشي تدريجي|3 · Auto-Fading Sleep Soundscape');
  $('ngSoundSub').textContent=t('١٠٠٪ بێ ئینتەرنێت کار دەکات. لە خولەکی کۆتاییدا دەنگەکە زۆر بە هێواشی کز دەبێت تا خەبەرت نەبێتەوە.|تعمل ١٠٠٪ دون إنترنت، ويتلاشى الصوت بهدوء في الدقيقة الأخيرة حتى لا يوقظك.|100% offline Web Audio. Gently fades to silence over the final 60 seconds so it never wakes you.');
  $('ngRainLbl').textContent=t('🌧 بارانی شەو|🌧 مطر الليل|🌧 Night Rain');
  $('ngBrownLbl').textContent=t('🌊 دەنگی قاوەیی|🌊 ضوضاء بنّية|🌊 Brown Noise');
  $('ngPadLbl').textContent=t('✨ نەغمەی گەرم|✨ نغمة دافئة|✨ Warm Pad');
  syncVolumes();
  renderAudioUI();

  const q='?lang='+LANGS[i];
  const links=[
    ['lnkBedPod',mediaUrl()+'#episode-8','ئامادەکاریی پێش خەو (ڤیدیۆ)|التهيؤ لنوم عميق (فيديو)|Bedtime Wind-Down (Visual Video)','ئەڵقەی ٨ لە ستۆدیۆی ڤیدیۆ-پۆدکاست|الحلقة ٨ في استوديو البودكاست المرئي|Episode 8 in Visual Podcast Studio'],
    ['lnkSleepCourse','sleep-course.html'+q,'کۆرسی خەو (CBT-I)|دورة النوم (CBT-I)|Sleep Course (CBT-I)','١٠ وانەی زانستی بۆ بێخەوی|١٠ دروس عملية للأرق|10 lessons for calmer nights'],
    ['lnkSleepDiary','sleep-diary.html'+q,'ڕۆژانەی خەو|يوميات النوم|Sleep Diary','بەیانیان دوو خولەک تۆماری بکە|دقيقتان كل صباح|Two minutes each morning']
  ];
  links.forEach(([id,href,b,sm])=>{
    const el=$(id);el.href=href;el.querySelector('b').textContent=t(b);el.querySelector('small').textContent=t(sm);
  });
}

render();
})();
