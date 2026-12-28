(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],STORE_KEY='agaii.arena.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const homeUrl=()=>['./','ar.html','en.html'][i];
const d=n=>i===2?String(n):String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

/* Opt-in local high scores & active days (only saved when visitor checks #arenaKeep) */
const dayNum=()=>{const x=new Date();return Math.floor(Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/864e5)};
let keep=false,best={matrix3d:0,tunnel3d:0,zen3d:0,days:[]};
try{
  const raw=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
  if(raw&&typeof raw==='object'){
    keep=true;
    for(const k of ['matrix3d','tunnel3d','zen3d'])if(Number.isFinite(raw[k]))best[k]=raw[k];
    if(Array.isArray(raw.days))best.days=[...new Set(raw.days.filter(x=>Number.isInteger(x)))].slice(-60);
  }
}catch{}
function saveBest(){
  try{
    if(keep)localStorage.setItem(STORE_KEY,JSON.stringify(best));
    else localStorage.removeItem(STORE_KEY);
  }catch{}
}
function recordScore(game,score){
  let changed=false;
  const today=dayNum();
  if(score>0&&!best.days.includes(today)){best.days.push(today);changed=true}
  if(score>best[game]){best[game]=score;changed=true;saveBest();renderBest();return true}
  if(changed)saveBest();
  return false;
}

/* Soft Procedural Web Audio Synthesizer */
let audioCtx=null,soundOn=true;
const PENTA=[261.6,293.7,329.6,392.0,440.0,523.3,587.3,659.3,784.0];
function sfx(type,n=0){
  if(!soundOn)return;
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!audioCtx)audioCtx=new Ctx();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const now=audioCtx.currentTime,osc=audioCtx.createOscillator(),g=audioCtx.createGain();
    osc.connect(g);g.connect(audioCtx.destination);
    if(type==='note'||type==='match'||type==='crystal'){
      osc.type=type==='crystal'?'sine':'triangle';
      const f=PENTA[n%PENTA.length]*(type==='crystal'?1.5:1);
      osc.frequency.setValueAtTime(f,now);
      g.gain.setValueAtTime(.001,now);
      g.gain.exponentialRampToValueAtTime(.11,now+.02);
      g.gain.exponentialRampToValueAtTime(.001,now+.28);
      osc.start(now);osc.stop(now+.3);
    }else if(type==='level'){
      osc.type='sine';osc.frequency.setValueAtTime(523.3,now);osc.frequency.setValueAtTime(659.3,now+.09);osc.frequency.setValueAtTime(784,now+.18);
      g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.12,now+.03);g.gain.exponentialRampToValueAtTime(.001,now+.45);
      osc.start(now);osc.stop(now+.48);
    }else if(type==='rule'){
      osc.type='sine';osc.frequency.setValueAtTime(440,now);osc.frequency.exponentialRampToValueAtTime(660,now+.16);
      g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.09,now+.02);g.gain.exponentialRampToValueAtTime(.001,now+.24);
      osc.start(now);osc.stop(now+.26);
    }else if(type==='move'){
      osc.type='sine';osc.frequency.setValueAtTime(300,now);osc.frequency.exponentialRampToValueAtTime(220,now+.06);
      g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.04,now+.01);g.gain.exponentialRampToValueAtTime(.001,now+.08);
      osc.start(now);osc.stop(now+.09);
    }else{
      osc.type='sawtooth';osc.frequency.setValueAtTime(170,now);osc.frequency.exponentialRampToValueAtTime(95,now+.22);
      g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.08,now+.02);g.gain.exponentialRampToValueAtTime(.001,now+.25);
      osc.start(now);osc.stop(now+.26);
    }
  }catch{}
}

const GAMES={
  matrix3d:{
    tab:'🎲 کوبی بیرەوەری (3D)|🎲 مكعب الذاكرة (3D)|🎲 3D Cube Matrix',
    sub:'سووراندنەوەی مێشک و بیرەوەریی شوێن|التدوير الذهني والذاكرة المكانية|Spatial memory & rotation',
    title:'کوبی بیرەوەریی ٣ ڕەهەندی|مكعب الذاكرة ثلاثي الأبعاد|3D Spatial Cube Matrix',
    intro:'چاودێریی ئەو کوبانە بکە کە بە زێڕین ڕووناک دەبنەوە. لە ئاستی ٢ بە دواوە کامێراکە دەسووڕێتەوە! مێشکەت بسووڕێنە و هەمان کوبەکان بە ڕیز هەڵبژێرە.|راقب المكعبات التي تضيء بالذهبي. من المستوى ٢ تدور الكاميرا! دوّر المشهد واختر المكعبات نفسها بالترتيب.|Watch the cubes glow gold. From level 2, the 3D camera rotates! Orbit the cube and tap the exact sequence back.',
    sciTitle:'بۆچی ئەم یارییە گرنگە؟|لماذا تفيدك هذه اللعبة؟|The brain science',
    sci:'ئەم ڕاهێنانە بەشی بینین–شوێنی (Visuospatial Working Memory) و توانای سووڕاندنەوەی مێشک (Mental Rotation) چالاک دەکات — گرنگە بۆ بیرکاری، نەخشەخوێندنەوە و بیرەوەری.|ينشّط هذا التمرين الذاكرة العاملة البصرية المكانية ومهارة التدوير الذهني المهمة للتركيز وتخيّل المساحات.|Trains visuospatial working memory and mental rotation — holding a 3D map steady even when your viewpoint shifts.'
  },
  tunnel3d:{
    tab:'🚀 تونێلی سەرنج (3D)|🚀 نفق التركيز (3D)|🚀 3D Focus Tunnel',
    sub:'کۆنترۆڵی پەلە و گۆڕینی یاسا|ضبط الاندفاع ومرونة الانتباه|Impulse control & rule shift',
    title:'تونێلی سەرنجی ٣ ڕەهەندی|نفق التركيز ثلاثي الأبعاد|3D Focus Tunnel Runner',
    intro:'فڕۆکەکە بە ناو دەروازە ڕووناکەکاندا ببە بەپێی یاسای سەرەوە (فیروزەیی یان زێڕین). کاتێک یاساکە دەگۆڕێت، خێرا خۆت بگونجێنە و لە دەروازەی هەڵە خۆت بپارێزە!|وجّه الطائرة عبر البوابات المضيئة حسب القاعدة بالأعلى (فيروزي أو ذهبي). تكيّف فوراً عند تغيّر القاعدة وتجنّب الحواجز.|Pilot through the glowing gate matching the active rule (TEAL or GOLD). Adapt when the rule flips and dodge red walls and X-decoys!',
    sciTitle:'گۆڕینی یاسا و سەرنج|مرونة الانتباه (Stroop & Go/No-Go)|Cognitive flexibility & Stroop',
    sci:'لەم تونێلە ٣ ڕەهەندییەدا مێشکت ڕاهێنان لەسەر دوو کارامەیی سەرەکی دەکات: کۆنترۆڵی کاردانەوەی خۆکار و خێرا گونجان کاتێک یاساکە دەگۆڕێت.|تجمع هذه اللعبة بين ضبط الاندفاع والمرونة المعرفية عند تغيّر القاعدة وتجاهل البوابات المضللة.|Combines Stroop inhibition (ignoring X-decoys) with cognitive shifting as the safe gate color flips mid-flight.'
  },
  zen3d:{
    tab:'🔮 تۆپی هاوسەنگی (3D)|🔮 متاهة التوازن (3D)|🔮 3D Mind Labyrinth',
    sub:'فیزیای ڕاستەقینە و ئارامبوونەوە|فيزياء حقيقية وتحكم هادئ|Real-time physics & calm focus',
    title:'گەردوونی هاوسەنگیی ٣ ڕەهەندی|متاهة التوازن ثلاثية الأبعاد|3D Mind Labyrinth',
    intro:'تەختەکە بە هێمنی لار بکەرەوە، هەموو بلوورە فیروزەییەکان کۆبکەرەوە و تۆپەکە ببە ناو دەرگای زێڕین — بێ ئەوەی بکەویتە ناو چاڵەکان.|أمِل اللوحة بهدوء، واجمع كل البلورات الفيروزية ثم وجّه الكرة إلى البوابة الذهبية دون السقوط في الثقوب.|Tilt the floating 3D board gently, collect every glowing teal crystal, and guide the sphere into the golden portal.',
    sciTitle:'ئارامیی جووڵە و وردی|التركيز الهادئ والتحكم الدقيق|Steady hands, steady mind',
    sci:'پەلەکردن تۆپەکە دەخاتە چاڵەوە؛ لێرەدا هەناسەدانی هێمن و جووڵەی بچووک و ورد سەرکەوتنت بۆ دەهێنێت (٥ ئاستی جیاواز).|التسرّع يُسقط الكرة؛ هنا الهدوء والحركات الصغيرة المتزنة تقودك إلى الفوز عبر ٥ مستويات.|Rushing tips the ball off course. Calm, deliberate micro-adjustments unlock all 5 handcrafted 3D levels.'
  }
};

const todayIso=()=>{const x=new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const puzzleNum=iso=>{const [y,m,dd]=iso.split('-').map(Number);return Math.max(1,Math.floor((Date.UTC(y,m-1,dd)-Date.UTC(2026,0,1))/864e5)+1)};
const params=new URLSearchParams(location.search);
let activeGame='matrix3d',engine=null,playing=false,lastRun=null;
let dailyMode=false,dailySeed=todayIso(),beatTarget=0;
if(/^\d{4}-\d{2}-\d{2}$/.test(params.get('seed')||'')){dailySeed=params.get('seed');dailyMode=true}
const bVal=parseInt(params.get('beat')||'',10);
if(Number.isFinite(bVal)&&bVal>0){beatTarget=Math.min(99999,bVal);dailyMode=true}
const qGame=params.get('game');
const h=location.hash.slice(1);
if(h==='daily'){dailyMode=true;activeGame=(puzzleNum(dailySeed)%2===0)?'tunnel3d':'matrix3d'}
if(Object.hasOwn(GAMES,h))activeGame=h;
if(Object.hasOwn(GAMES,qGame))activeGame=qGame;

function renderBest(){
  const box=$('arnBest');
  box.innerHTML=['matrix3d','tunnel3d','zen3d'].map(id=>
    best[id]?'<span class="arn-best-pill">🏆 '+t(GAMES[id].tab).split(' ').slice(1,3).join(' ')+': '+d(best[id])+'</span>':''
  ).join('');
}

function setStatus(msg){$('arnStatus').textContent=msg}

function renderPad(){
  const pad=$('arnPad');pad.replaceChildren();
  if(activeGame==='matrix3d'){
    [
      ['↶ '+t('چەپ|يسار|Left'),()=>engine?.rotateMatrix(-.7,0)],
      ['↻ '+t('ڕاست|يمين|Right'),()=>engine?.rotateMatrix(.7,0)],
      ['↑ '+t('سەرەوە|أعلى|Up'),()=>engine?.rotateMatrix(0,.35)],
      ['↓ '+t('خوارەوە|أسفل|Down'),()=>engine?.rotateMatrix(0,-.35)]
    ].forEach(([lbl,fn])=>{
      const b=document.createElement('button');b.type='button';b.textContent=lbl;b.onclick=fn;pad.append(b);
    });
  }else if(activeGame==='tunnel3d'){
    [
      ['◀ '+t('هێڵی چەپ|المسار الأيسر|Left Lane'),0],
      ['▲ '+t('ناوەڕاست|الوسط|Center'),1],
      [t('هێڵی ڕاست|المسار الأيمن|Right Lane')+' ▶',2]
    ].forEach(([lbl,l])=>{
      const b=document.createElement('button');b.type='button';b.textContent=lbl;b.onclick=()=>engine?.setLane(l);pad.append(b);
    });
  }else{
    const g=document.createElement('div');g.className='arn-dpad';
    const cells=[
      null,['▲',-.22,0],null,
      ['◀',0,-.22],['●',0,0],['▶',0,.22],
      null,['▼',.22,0],null
    ];
    cells.forEach(c=>{
      if(!c){const s=document.createElement('span');s.className='empty';g.append(s);return}
      const [sym,tx,tz]=c,b=document.createElement('button');b.type='button';b.textContent=sym;
      b.setAttribute('aria-label',sym);
      b.onpointerdown=e=>{e.preventDefault();engine?.tilt(tx,tz)};
      b.onpointerup=b.onpointercancel=b.onpointerleave=()=>engine?.tilt(0,0);
      b.onclick=()=>{engine?.tilt(tx,tz);setTimeout(()=>engine?.tilt(0,0),260)};
      g.append(b);
    });
    pad.append(g);
  }
}

function updateHud(id,st){
  if(id!==activeGame)return;
  if(id==='matrix3d'){
    $('hudLevel').textContent=t('ئاست|المستوى|Level')+': '+d(st.level||1);
    $('hudScore').textContent=t('خاڵ|النقاط|Score')+': '+d(st.score||0);
    $('hudExtra').textContent='🛡 '+d(st.lives??3);
    $('arnRule').hidden=true;
    if(st.phase==='watch')setStatus(t('سەیری ڕیزبەندییە زێڕینەکە بکە…|راقب التسلسل الذهبي…|Watch the golden sequence…'));
    else if(st.phase==='recall')setStatus((st.rotated?t('🔄 کامێرا سووڕایەوە! |🔄 دارت الكاميرا! |🔄 Camera rotated! '):'')+t('ئێستا کوبەکان هەڵبژێرە|الآن اختر المكعبات|Now tap the cubes')+': '+d(st.progress)+' / '+d(st.seqLen));
    else if(st.phase==='cleared')setStatus('✨ '+t('ئافەرین! ئاستی دواتر…|أحسنت! المستوى التالي…|Level cleared! Advancing…'));
    else if(st.phase==='retry')setStatus('⚠️ '+t('هەڵە بوو — دووبارە سەیری ڕیزبەندییەکە بکە|خطأ — شاهد التسلسل مجدداً|Not quite — watch the pattern again'));
    else if(st.phase==='over')showGameOver(id,st);
  }else if(id==='tunnel3d'){
    $('hudLevel').textContent='×'+d(st.combo||1)+' '+t('زنجیرە|مضاعف|Flow');
    $('hudScore').textContent=t('خاڵ|النقاط|Score')+': '+d(st.score||0);
    $('hudExtra').textContent='🛡 '+d(st.lives??3);
    const rule=$('arnRule');
    rule.hidden=st.phase!=='play';
    rule.className='arn-rule'+(st.rule?' gold':'');
    rule.textContent=st.rule?t('یاسا: بە دەروازەی زێڕیندا بڕۆ!|القاعدة: اعبر البوابة الذهبية!|RULE: FLY THROUGH GOLD!'):t('یاسا: بە دەروازەی فیروزەییدا بڕۆ!|القاعدة: اعبر البوابة الفيروزية!|RULE: FLY THROUGH TEAL!');
    if(st.ruleShift)setStatus('⚡ '+t('یاساکە گۆڕا!|تغيّرت القاعدة!|Rule shifted!'));
    else if(st.phase==='play')setStatus(t('دەروازەی تێپەڕکراو|البوابات|Gates cleared')+': '+d(st.passed||0));
    if(st.phase==='over')showGameOver(id,st);
  }else{
    $('hudLevel').textContent=t('ئاست|المستوى|Level')+': '+d(st.level||1)+' / '+d(st.totalLevels||5);
    $('hudScore').textContent=t('خاڵ|النقاط|Score')+': '+d(st.score||0);
    $('hudExtra').textContent='💎 '+d(st.crystals||0)+' / '+d(st.totalCrystals||3);
    $('arnRule').hidden=true;
    if(st.phase==='hole')setStatus(t('تۆپەکە کەوتە چاڵ — بە هێمنی دووبارە دەست پێ بکە|سقطت الكرة — حاول بهدوء مجدداً|Ball dropped — take a calm breath and retry'));
    else if(st.phase==='next')setStatus('🎉 '+t('ئافەرین! ئاستی نوێ کرایەوە|أحسنت! تم فتح المستوى التالي|Portal reached! Next level unlocked'));
    else if(st.phase==='won')showGameOver(id,st);
    else if(st.phase==='play')setStatus(st.crystals===st.totalCrystals?t('✨ دەرگا زێڕینەکە کرایەوە! بڕۆ ناوی|✨ فُتحت البوابة الذهبية!|✨ Exit portal is open! Roll inside'):t('هەموو بلوورەکان کۆبکەرەوە|اجمع كل البلورات|Collect all glowing crystals'));
  }
}

function buildChallengeUrl(id,score){
  const u=new URL(location.pathname,location.href);
  u.searchParams.set('lang',langs[i]);
  u.searchParams.set('seed',dailySeed);
  u.searchParams.set('game',id);
  if(score>0)u.searchParams.set('beat',String(score));
  u.hash='daily';
  return u.href;
}

function buildScoreCard(id,st){
  const pNum=puzzleNum(dailySeed),sc=st.score||0;
  const blocks=id==='matrix3d'
    ?'🟦'.repeat(Math.min(8,Math.max(1,(st.level||1))))+(st.lives>0?'✨':'🟨')
    :id==='tunnel3d'
      ?'🟩'.repeat(Math.min(8,Math.max(1,Math.ceil((st.passed||0)/3))))+'⚡'
      :'🔮'.repeat(5)+'🏆';
  const gName=t(GAMES[id].tab).replace(/^\S+\s+/,'');
  return [
    t('ئاگایی 3D #|ئاگایی 3D #|Agaii 3D #')+pNum+' · '+gName,
    blocks,
    t('خاڵ|النقاط|Score')+': '+sc+(id==='matrix3d'?' · '+t('ئاست|المستوى|Lv')+' '+(st.level||1):id==='tunnel3d'?' · ×'+(st.peakCombo||1):''),
    t('دەتوانیت لە من باشتر بیت لە هەمان یاریی 3D؟|هل يمكنك تخطّي نتيجتي في نفس جولة 3D؟|Can you beat my score on the exact same 3D run?'),
    buildChallengeUrl(id,sc)
  ].join('\n');
}

function showGameOver(id,st){
  playing=false;
  lastRun={id,st};
  const sc=st.score||0;
  const isNew=recordScore(id,sc);
  const beatWin=dailyMode&&beatTarget>0&&sc>beatTarget;
  $('arnOverlay').hidden=false;
  $('arnRestart').hidden=true;
  $('arnRule').hidden=true;
  $('ovNote').textContent='';
  $('ovTitle').textContent=beatWin
    ?t('🏆 لە خاڵی هاوڕێکەت بردتەوە!|🏆 تخطّيت نتيجة صديقك!|🏆 You Beat Your Friend’s Score!')
    :id==='zen3d'?t('🏆 هەر ٥ ئاستەکەت تەواو کرد!|🏆 أكملت المستويات الخمسة!|🏆 All 5 Labyrinths Completed!')
    :t('خولی یاری تەواو بوو|انتهت الجولة|Run Complete');
  $('ovBody').textContent=(beatWin?t('ئافەرین! خاڵی ئامانج ('+d(beatTarget)+')ت تێپەڕاند. |أحسنت! تجاوزت هدف ('+d(beatTarget)+'). |Awesome! You topped the target ('+d(beatTarget)+'). '):'')
    +(isNew?t('🎉 ژمارەی پێوانەیی نوێ! |🎉 رقم قياسي جديد! |🎉 New personal best! '):'')
    +t('ئەنجامەکەت لەگەڵ هاوڕێیەک هاوبەش بکە تا هەمان یاری تاقی بکاتەوە.|شارك نتيجتك مع صديق ليلعب نفس الجولة تماماً.|Share your score card so a friend can try the exact same 3D run.');
  const stats=$('ovStats');stats.hidden=false;
  const pills=['<span>'+t('خاڵ|النقاط|Score')+': '+d(sc)+'</span>','<span>🏆 '+t('باشترین|الأفضل|Best')+': '+d(best[id])+'</span>'];
  if(dailyMode)pills.push('<span>📅 #'+d(puzzleNum(dailySeed))+'</span>');
  if(id==='matrix3d')pills.push('<span>'+t('ئاست|المستوى|Level')+': '+d(st.level||1)+'</span>');
  if(id==='tunnel3d'){
    const acc=st.attempts?Math.round((st.passed/st.attempts)*100):0;
    pills.push('<span>'+t('وردی|الدقة|Accuracy')+': '+d(acc)+'%</span>');
    pills.push('<span>'+t('زنجیرەی لوتکە|أعلى مضاعف|Peak Flow')+': ×'+d(st.peakCombo||1)+'</span>');
  }
  stats.innerHTML=pills.join('');
  $('ovGo').textContent=t('دووبارە یاری بکە|العب مجدداً|Play Again');
  $('ovShare').hidden=false;
  $('ovShare').textContent=t('📋 کارتی ئەنجام|📋 نسخ بطاقة النتيجة|📋 Share Score Card');
  $('ovChallenge').hidden=false;
  $('ovChallenge').textContent=t('🤝 چاڵێنجی هاوڕێ|🤝 تحدَّ صديقاً|🤝 Challenge a Friend');
}

function showIntroOverlay(){
  playing=false;
  const g=GAMES[activeGame];
  $('arnOverlay').hidden=false;
  $('arnRestart').hidden=true;
  $('arnRule').hidden=true;
  $('ovShare').hidden=true;
  $('ovChallenge').hidden=true;
  $('ovNote').textContent='';
  $('ovTitle').textContent=(dailyMode?'📅 #'+d(puzzleNum(dailySeed))+' · ':'')+t(g.title);
  $('ovBody').textContent=(dailyMode&&beatTarget>0
    ?t('🏆 هاوڕێیەکت چاڵێنجت دەکات: دەتوانیت لە '+d(beatTarget)+' خاڵ زیاتر بهێنیت لە هەمان یاریی 3D؟ |🏆 صديق يتحدّاك: هل يمكنك تخطّي '+d(beatTarget)+' نقطة في نفس الجولة؟ |🏆 Friend Challenge: Can you beat '+d(beatTarget)+' points on the exact same 3D run? ')
    :'')+t(g.intro);
  $('ovStats').hidden=true;
  $('ovGo').textContent=dailyMode?t('دەستپێکردنی چاڵێنجی ڕۆژانە|ابدأ التحدي اليومي|Play Daily Seed (3D)'):t('دەستپێکردن (3D)|ابدأ اللعب (3D)|Play in 3D');
  $('hudLevel').textContent=t('ئاست|المستوى|Level')+': '+d(1);
  $('hudScore').textContent=t('خاڵ|النقاط|Score')+': '+d(0);
  $('hudExtra').textContent=activeGame==='zen3d'?'💎 0':'🛡 '+d(3);
  setStatus('');
}

function startRun(){
  if(!engine?.ok)return;
  playing=true;
  $('arnOverlay').hidden=true;
  $('arnRestart').hidden=false;
  engine.start(dailyMode?(dailySeed+':'+activeGame):null);
  sfx('rule');
  $('arenaCanvas').focus?.();
}

function render(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+'#'+(dailyMode?'daily':activeGame));render()};
  });
  $('arnTitle').textContent=t('یاریگەی ٣ ڕەهەندیی مێشک|ألعاب العقل ثلاثية الأبعاد|3D Mind Games Arena');
  document.title=$('arnTitle').textContent+' · Agaii';
  $('arnSub').textContent=t('سێ یاریی پێشکەوتووی WebGL بەبێ هیچ لایبرەرییەک و ١٠٠٪ بێ ئینتەرنێت — بۆ بیرەوەریی شوێن، کۆنترۆڵی سەرنج و هاوسەنگیی هێمن.|ثلاث ألعاب WebGL متقدّمة تعمل ١٠٠٪ دون إنترنت لتدريب الذاكرة المكانية والتركيز والتحكم الهادئ.|Three zero-dependency offline WebGL 3D games designed for spatial memory, flexible focus, and calm control.');

  document.querySelectorAll('#arnTabs [role="tab"]').forEach(tab=>{
    const id=tab.dataset.game,sel=id===activeGame;
    tab.setAttribute('aria-selected',String(sel));
    tab.innerHTML='<span>'+t(GAMES[id].tab)+'</span><small>'+t(GAMES[id].sub)+'</small>';
    tab.onclick=()=>{
      activeGame=id;
      history.replaceState(null,'','?lang='+langs[i]+'#'+id);
      engine?.setGame(id);
      render();
    };
  });
  $('arnPanel').setAttribute('aria-labelledby','tab-'+activeGame);
  $('arnStart').textContent=t('دەستپێکردن|ابدأ|Start');
  $('arnRestart').textContent=t('سەرلەنوێ|إعادة|Restart');
  $('arnDaily').setAttribute('aria-pressed',String(dailyMode));
  $('arnDaily').textContent=dailyMode
    ?'📅 '+t('چاڵێنجی ڕۆژانە #|التحدي اليومي #|Daily Seed #')+d(puzzleNum(dailySeed))
    :'📅 '+t('چاڵێنجی ڕۆژانە|التحدي اليومي|Daily Seed');

  const banner=$('arnDailyBanner');
  banner.hidden=!dailyMode;
  if(dailyMode){
    banner.innerHTML='<span><strong>📅 '+t('چاڵێنجی جیهانیی ئەمڕۆ #|تحدّي اليوم الموحّد #|Global Daily Seed #')+d(puzzleNum(dailySeed))+' ('+dailySeed+')</strong> — '
      +(beatTarget>0
        ?t('ئامانجی هاوڕێکەت: |هدف صديقك: |Friend’s score to beat: ')+'<b>'+d(beatTarget)+'</b>'
        :t('هەموو یاریزانەکان ئەمڕۆ هەمان ڕیزبەندیی 3D یاری دەکەن!|يلعب الجميع اليوم نفس الترتيب ثلاثي الأبعاد تماماً!|Everyone plays the exact same 3D sequence today!'))+'</span>';
  }

  $('arnSound').textContent=soundOn?t('🔊 دەنگ|🔊 الصوت|🔊 Sound'):t('🔇 بێدەنگ|🔇 مكتوم|🔇 Muted');
  $('arnSound').setAttribute('aria-pressed',String(soundOn));
  $('arnFull').textContent=document.fullscreenElement?t('دەرچوون لە پڕشاشە|إنهاء ملء الشاشة|Exit Fullscreen'):t('⛶ پڕشاشە|⛶ ملء الشاشة|⛶ Fullscreen');
  $('arnFull').setAttribute('aria-pressed',String(!!document.fullscreenElement));
  $('sciTitle').textContent=t(GAMES[activeGame].sciTitle);
  $('sciBody').textContent=t(GAMES[activeGame].sci);
  $('lblKeep').textContent=t('باشترین خاڵەکانم لەم وێبگەڕەدا بپارێزە|احفظ أعلى نتائجي في هذا المتصفح|Remember my high scores in this browser');
  $('keepHint').textContent=t('ئەگەر هەڵبژاردنەکە ناچالاک بێت، هیچ شتێک پاشەکەوت ناکرێت.|إذا كان الخيار غير مفعّل فلن يُحفظ شيء على الجهاز.|Nothing is stored locally unless you turn this on.');
  $('arenaKeep').checked=keep;

  const langQ='?lang='+langs[i];
  const links=[
    ['lnkPalace','palace.html'+langQ,'کۆشکی بیرەوەری (3D)|قصر الذاكرة (3D)|3D Memory Palace','١٠٠ وێستگەی سێ ڕەهەندی|١٠٠ محطة ثلاثية الأبعاد|100 interactive loci'],
    ['lnkBrain','lab.html'+langQ+'#brain','مێشکی 3D و تاقیگە|دماغ 3D والمختبر|3D Brain & Lab','هەڵەی بینین و بڕیاردان|خدع بصرية وقرارات|Illusions & framing'],
    ['lnkArcade','arcade.html'+langQ,'یاریگەی مێشک|ساحة العقل|Mind Arcade','مەتەڵی ڕۆژانە و CBT|لغز يومي وCBT|Daily puzzle & CBT'],
    ['lnkGym','gym.html'+langQ,'ڕاهێنگەی بیرەوەری|تدريب الذاكرة|Memory Gym','٨ تەکنیکی زانستی|٨ تقنيات علمية|8 training drills']
  ];
  links.forEach(([elId,href,b,sm])=>{
    const el=$(elId);el.href=href;el.querySelector('b').textContent=t(b);el.querySelector('small').textContent=t(sm);
  });

  renderBest();
  renderPad();
  if(!playing)showIntroOverlay();
}

$('arnStart').onclick=$('arnRestart').onclick=$('ovGo').onclick=startRun;
$('arnDaily').onclick=()=>{
  dailyMode=!dailyMode;
  if(dailyMode&&!dailySeed)dailySeed=todayIso();
  if(!dailyMode)beatTarget=0;
  playing=false;
  engine?.setGame(activeGame);
  render();
};
$('ovShare').onclick=async()=>{
  if(!lastRun)return;
  const text=buildScoreCard(lastRun.id,lastRun.st);
  if(navigator.share){
    try{await navigator.share({title:'Agaii 3D Mind Arena',text});$('ovNote').textContent=t('✓ هاوبەش کرا!|✓ تمت المشاركة!|✓ Shared!');return}catch{}
  }
  try{await navigator.clipboard.writeText(text);$('ovNote').textContent=t('✓ کارتی ئەنجام کۆپی کرا — لە واتساپ یان ستۆری داینێ!|✓ تم نسخ بطاقة النتيجة للمشاركة!|✓ Score card copied — paste in WhatsApp or Stories!')}catch{}
};
$('ovChallenge').onclick=async()=>{
  if(!lastRun)return;
  const url=buildChallengeUrl(lastRun.id,lastRun.st.score||0);
  const text=t('دەتوانیت لە خاڵی من ('+d(lastRun.st.score||0)+') زیاتر بهێنیت لە یاریی 3D ی ئاگایی؟|هل يمكنك تخطّي نتيجتي ('+d(lastRun.st.score||0)+') في ألعاب ئاگایی 3D؟|Can you beat my score ('+d(lastRun.st.score||0)+') in Agaii 3D Mind Arena?');
  if(navigator.share){
    try{await navigator.share({title:'Agaii 3D Challenge',text,url});$('ovNote').textContent=t('✓ لینکی چاڵێنج نێردرا!|✓ تم إرسال رابط التحدي!|✓ Challenge link sent!');return}catch{}
  }
  try{await navigator.clipboard.writeText(text+'\n'+url);$('ovNote').textContent=t('✓ لینکی چاڵێنج کۆپی کرا بۆ هاوڕێکەت!|✓ تم نسخ رابط التحدي لصديقك!|✓ Friend challenge link copied!')}catch{}
};
$('arnSound').onclick=()=>{soundOn=!soundOn;render()};
$('arnFull').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await $('arnViewport').requestFullscreen();
  }catch{}
};
document.addEventListener('fullscreenchange',render);
$('arenaKeep').onchange=e=>{
  keep=e.target.checked;
  saveBest();
  renderBest();
};

// Keyboard controls
window.addEventListener('keydown',e=>{
  if(!playing||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;
  if(activeGame==='tunnel3d'){
    if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){e.preventDefault();engine?.moveLane(-1)}
    else if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){e.preventDefault();engine?.moveLane(1)}
  }else if(activeGame==='matrix3d'){
    if(e.key==='ArrowLeft'){e.preventDefault();engine?.rotateMatrix(-.5,0)}
    else if(e.key==='ArrowRight'){e.preventDefault();engine?.rotateMatrix(.5,0)}
    else if(e.key==='ArrowUp'){e.preventDefault();engine?.rotateMatrix(0,.28)}
    else if(e.key==='ArrowDown'){e.preventDefault();engine?.rotateMatrix(0,-.28)}
  }else if(activeGame==='zen3d'){
    if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){e.preventDefault();engine?.tilt(0,-.24)}
    else if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){e.preventDefault();engine?.tilt(0,.24)}
    else if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){e.preventDefault();engine?.tilt(-.24,0)}
    else if(e.key==='ArrowDown'||e.key==='s'||e.key==='S'){e.preventDefault();engine?.tilt(.24,0)}
  }
});
window.addEventListener('keyup',e=>{
  if(activeGame==='zen3d'&&/Arrow|^[wasd]$/i.test(e.key))engine?.tilt(0,0);
});

// Initialize WebGL 3D engine
engine=window.Arena3D($('arenaCanvas'),{onState:updateHud,onSfx:sfx});
if(!engine.ok){
  $('arnNoGl').hidden=false;
  $('arnNoGl').textContent=t('وێبگەڕەکەت پشتگیری WebGL ناکات. کۆشکی بیرەوەری یان یاریگەی مێشک تاقی بکەرەوە.|متصفحك لا يدعم WebGL حالياً. جرّب ساحة العقل أو تدريب الذاكرة.|Your browser does not support WebGL. Try Mind Arcade or the Memory Gym instead.');
  $('arnOverlay').hidden=true;
}else{
  engine.setGame(activeGame);
}

// Hash switching
window.addEventListener('hashchange',()=>{
  const next=location.hash.slice(1);
  if(Object.hasOwn(GAMES,next)&&next!==activeGame){
    activeGame=next;engine?.setGame(activeGame);render();
  }
});

render();
})();
