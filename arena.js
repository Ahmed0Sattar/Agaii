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
const C=window.ArenaCoach,ALL=['matrix3d','tunnel3d','zen3d','birds3d','twist3d','sort3d','nback3d','garden3d'];
let keep=false,best={days:[],lv:{},hist:{}};
try{
  const raw=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
  if(raw&&typeof raw==='object'){
    keep=true;
    for(const k of ALL){
      if(Number.isFinite(raw[k]))best[k]=raw[k];
      if(Number.isInteger(raw.lv?.[k])&&raw.lv[k]>0&&raw.lv[k]<21)best.lv[k]=raw.lv[k];
      if(Array.isArray(raw.hist?.[k]))best.hist[k]=raw.hist[k].filter(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isInteger)).slice(-20);
    }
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
  if(score>(best[game]||0)){best[game]=score;changed=true;saveBest();renderBest();return true}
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
  matrix3d:{ico:'🎲',name:'کوبی بیرەوەری|مكعب الذاكرة|Memory cube',
    intro:'سەیری ئەو کوبانە بکە کە ڕووناک دەبنەوە، پاشان بە هەمان ڕیز دەستیان لێ بدە. لە ئاستی ٢ەوە کوبەکە دەسووڕێت، و لە هەندێک ئاستدا دەبێت لە کۆتاییەوە دەست پێ بکەیت.|راقب المكعبات التي تضيء، ثم المسها بالترتيب نفسه. من المستوى ٢ يدور المكعب، وفي بعض المستويات تبدأ من النهاية.|Watch which cubes light up, then tap them in the same order. From level 2 the cube turns, and on some levels you go backwards.',
    sci:'یاد گرتنی شوێن و ڕیز، کاتێک گۆشەی بینین دەگۆڕێت.|تذكّر المكان والترتيب مع تغيّر زاوية النظر.|Remembering place and order while your point of view changes.'},
  tunnel3d:{ico:'🚀',name:'تونێلی سەرنج|نفق التركيز|Focus tunnel',
    intro:'بە ناو ئەو دەروازەیەدا بفڕە کە یاساکە دەیڵێت. یاساکە دەگۆڕێت، و دواتر ڕەنگی سێیەم و یاسای «جگە لە…» زیاد دەبن.|حلّق عبر البوابة التي تحددها القاعدة. القاعدة تتغير، ثم يأتي لون ثالث وقاعدة «ما عدا…».|Fly through the gate the rule names. The rule changes, then a third colour and “anything but…” rules join in.',
    sci:'گۆڕینی یاسا و ڕاگرتنی وەڵامی پەلە.|تبديل القاعدة وكبح الرد المتسرّع.|Switching rules and holding back a hasty response.'},
  zen3d:{ico:'🔮',name:'تۆپی هاوسەنگی|كرة التوازن|Labyrinth',
    intro:'تەختەکە بە هێمنی لار بکەرەوە، بلوورەکان کۆ بکەرەوە، پاشان تۆپەکە ببە بۆ بازنە زێڕینەکە. ١٠ ئاست هەیە و کاتژمێر نییە.|أمِل اللوح بهدوء، اجمع البلورات، ثم أوصل الكرة إلى الدائرة الذهبية. عشرة مستويات بلا مؤقّت.|Tilt the board gently, collect the crystals, then roll into the gold circle. Ten boards, no timer.',
    sci:'جووڵەی ورد و هێمن، و پلاندانان پێش جووڵە.|حركة دقيقة هادئة وتخطيط قبل الحركة.|Small, steady movements and planning ahead.'},
  birds3d:{ico:'🕊️',name:'باڵندەی ناوەڕاست|طائر الوسط|Middle bird',
    intro:'باڵندەی ناوەڕاست بەرەو کوێ دەفڕێت؟ گوێ بە باڵندەکانی تر مەدە. لە ئاستی ٣ەوە چوار ئاراستە هەیە، و لە ئاستی ٦ەوە زوو لەناو هەوردا ون دەبن. لە ئاستی ٧ەوە، ئەگەر باڵندەی ناوەڕاست زێڕین بوو، ئاراستە پێچەوانەکە هەڵبژێرە.|إلى أين يطير طائر الوسط؟ تجاهل الطيور الأخرى. من المستوى ٣ أربعة اتجاهات، ومن المستوى ٦ تختفي سريعاً في الغيوم. ومن المستوى ٧ إن كان طائر الوسط ذهبياً فاختر الاتجاه المعاكس.|Which way is the middle bird flying? Ignore the others. From level 3 there are four directions, and from level 6 they soon vanish into cloud. From level 7, if the middle bird is gold, choose the opposite way.',
    sci:'سەرنجدان لە یەک شت و پشتگوێخستنی ئەوەی دەوروبەری.|التركيز على شيء واحد وتجاهل ما حوله.|Attending to one thing and ignoring what surrounds it.'},
  twist3d:{ico:'🧊',name:'سووڕاندنی شێوە|تدوير الشكل|Twist',
    intro:'ئایا هەردووکیان هەمان شێوەن کە سووڕاونەتەوە، یان یەکێکیان وێنەی ئاوێنەیە؟ دەتوانیت شێوە زێڕینەکە بسووڕێنیت، بەڵام نیوەی خاڵ وەردەگریت.|هل هما الشكل نفسه بعد التدوير، أم أحدهما صورة مرآة؟ يمكنك تدوير الشكل الذهبي مقابل نصف النقاط.|Are they the same figure turned round, or is one a mirror image? You can turn the gold one, for half the points.',
    sci:'سووڕاندنی شێوەیەک لە خەیاڵدا.|تدوير شكل في الخيال.|Turning a solid shape in your mind.'},
  sort3d:{ico:'📦',name:'گۆڕینی یاسا|تبديل القاعدة|Rule switch',
    intro:'هەر شتێک بنێرە بۆ بازنە ڕاستەکە. جارێک بەپێی ڕەنگ، جارێک بەپێی شێوە، و لە ئاستی ٤ەوە بەپێی قەبارەش. لە ئاستی ٧ەوە هەندێک یاسا پێچەوانەن.|أرسل كل شيء إلى الحلقة الصحيحة: مرة حسب اللون، ومرة حسب الشكل، ومن المستوى ٤ حسب الحجم أيضاً. ومن المستوى ٧ تنعكس بعض القواعد.|Send each object to the right ring: sometimes by colour, sometimes by shape and, from level 4, by size too. From level 7 some rules are turned round.',
    sci:'بەردان لە یاسای کۆن و وەرگرتنی یاسای نوێ.|ترك القاعدة القديمة واتباع الجديدة.|Letting go of an old rule and picking up a new one.'},
  nback3d:{ico:'🏛️',name:'ستوونەکانی بیرەوەری|أعمدة الذاكرة|Memory pillars',
    intro:'ستوونێک ڕووناک دەبێتەوە. دەست لێ بدە تەنها ئەگەر هەمان ستوونی پێشوو بێت. کە باش بوویت، دەبێتە دوو هەنگاو لەمەوبەر، پاشان سێ.|يضيء عمود. اضغط فقط إذا كان هو نفسه الذي أضاء قبله. عندما تتقن ذلك تصبح المقارنة بما قبل خطوتين، ثم ثلاث.|A pillar lights up. Press only if it’s the same one as last time. Once you do well, compare with two steps back, then three.',
    sci:'وەرگرتنی زانیاریی نوێ و هێشتنەوەی کۆن لە یاددا.|استقبال معلومة جديدة مع الاحتفاظ بالقديمة.|Taking in the new while keeping hold of the old.'},
  garden3d:{ico:'🦋',name:'باخچەکە|الحديقة|Garden',
    intro:'کە پەپوولەیەک نیشتەوە، دەست لێ بدە. کە هەنگ بوو، وازی لێ بهێنە. لە ئاستی ٤ەوە تەنها پەپوولەی شین.|عندما تحطّ فراشة المس الشاشة. إذا كانت نحلة فاتركها. من المستوى ٤ الفراشة الزرقاء فقط.|Tap when a butterfly lands. Leave the bee alone. From level 4, only blue butterflies count.',
    sci:'ڕاگرتنی جووڵەیەک کە خەریکە بیکەیت.|إيقاف حركة كدت تقوم بها.|Stopping a movement you were about to make.'}
};
const IDS=Object.keys(GAMES),DAILY=IDS.filter(k=>k!=='zen3d');
const gname=id=>GAMES[id].ico+' '+t(GAMES[id].name);

const todayIso=()=>{const x=new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const puzzleNum=iso=>{const [y,m,dd]=iso.split('-').map(Number);return Math.max(1,Math.floor((Date.UTC(y,m-1,dd)-Date.UTC(2026,0,1))/864e5)+1)};
const params=new URLSearchParams(location.search);
const startLevel=id=>dailyMode||easy?1:(best.lv[id]||1);
let activeGame='matrix3d',engine=null,playing=false,lastRun=null;
let calm=false,big=false,easy=false,work=null,dailyMode=false,dailySeed=todayIso(),beatTarget=0;
if(/^\d{4}-\d{2}-\d{2}$/.test(params.get('seed')||'')){dailySeed=params.get('seed');dailyMode=true}
const bVal=parseInt(params.get('beat')||'',10);
if(Number.isFinite(bVal)&&bVal>0){beatTarget=Math.min(99999,bVal);dailyMode=true}
const qGame=params.get('game');
const h=location.hash.slice(1);
if(h==='daily'){dailyMode=true;activeGame=DAILY[puzzleNum(dailySeed)%DAILY.length]}
if(Object.hasOwn(GAMES,h))activeGame=h;
if(Object.hasOwn(GAMES,qGame))activeGame=qGame;

function renderBest(){
  $('arnBest').innerHTML=best[activeGame]?'<span class="arn-best-pill">🏆 '+t('باشترین خاڵت|أفضل نتيجة لك|Your best')+': '+d(best[activeGame])+'</span>':'';
}

// Today's training: one memory, one focus and one switching game
function renderWork(){
  const list=work?work.list:C.plan(best.hist,dayNum());
  $('arnWorkTitle').textContent='🎯 '+t('ڕاهێنانی ئەمڕۆ|تدريب اليوم|Today’s training');
  $('arnWorkText').textContent=list.map((id,k)=>(work?(k<work.k?'✓ ':k===work.k?'▸ ':''):'')+gname(id)).join(' · ')+' · '+t('نزیکەی ٦ خولەک|نحو ٦ دقائق|about 6 minutes');
  $('arnWorkGo').textContent=work?t('وازهێنان|إيقاف|Stop'):t('دەست پێ بکە|ابدأ|Start');
  $('arnWorkGo').classList.toggle('primary',!work);$('arnWorkBox').hidden=!engine?.ok;
}
// The highest level of the last rounds of each game
function renderProgress(){
  const ids=ALL.filter(id=>best.hist[id]?.length),box=$('arnProg');box.hidden=!ids.length;if(!ids.length)return;
  $('progTitle').textContent='📈 '+t('پێشکەوتنت لە یارییەکاندا|تقدّمك في الألعاب|Your progress in the games');
  $('progHint').textContent=t('هەر هێڵێک بەرزترین ئاستی خولێکە. ئەمە پێوانەی یارییەکەیە، نەک پێوانەی مێشکت.|كل عمود هو أعلى مستوى في جولة. هذا قياس للعبة لا لعقلك.|Each bar is the highest level of one round. It measures the game, not your mind.')+(keep?'':' '+t('بۆ ئەوەی بمێنێتەوە، پاراستن چالاک بکە.|لكي يبقى، فعّل الحفظ.|Turn on saving below to keep it.'));
  $('progList').replaceChildren(...ids.map(id=>{
    const li=document.createElement('li'),n=document.createElement('span'),g=document.createElement('span'),v=document.createElement('b'),h=best.hist[id].slice(-10),max=Math.max(4,...h.map(x=>x[1]));
    n.textContent=gname(id);g.className='bars';g.setAttribute('aria-hidden','true');for(const x of h){const e=document.createElement('i');e.style.height=Math.max(8,Math.round(x[1]/max*100))+'%';g.append(e)}
    v.textContent=t('ئاست|مستوى|Level')+' '+d(h.at(-1)[1]);li.append(n,g,v);return li}));
}

function recordDay(){const x=dayNum();if(!best.days.includes(x)){best.days.push(x);saveBest()}}
function setStatus(msg){$('arnStatus').textContent=msg}

function renderPad(){
  const pad=$('arnPad');pad.replaceChildren();pad.dir='ltr';pad.className='arn-pad pad-'+activeGame;
  const btn=(label,fn,cls='',aria)=>{const b=document.createElement('button');b.type='button';b.innerHTML=label;b.className=cls;if(aria)b.setAttribute('aria-label',aria);b.onclick=fn;pad.append(b);return b};
  const L=t('چەپ|يسار|Left'),R=t('ڕاست|يمين|Right'),U=t('سەرەوە|أعلى|Up'),D=t('خوارەوە|أسفل|Down');
  if(activeGame==='matrix3d'){btn('↶',()=>engine?.turn(-.75,0),'',L);btn('↑',()=>engine?.turn(0,.35),'',U);btn('↓',()=>engine?.turn(0,-.35),'',D);btn('↷',()=>engine?.turn(.75,0),'',R)}
  else if(activeGame==='tunnel3d'){btn('◀',()=>engine?.move(-1),'wide',L);btn('▶',()=>engine?.move(1),'wide',R)}
  else if(activeGame==='birds3d'){btn('◀',()=>engine?.act(1),'go',L);btn('▲',()=>engine?.act(0),'go',U);btn('▼',()=>engine?.act(2),'go',D);btn('▶',()=>engine?.act(3),'go',R)}
  else if(activeGame==='twist3d'){btn('↶',()=>engine?.turn(-.5),'',t('سووڕاندن بۆ چەپ|تدوير لليسار|Turn left'));btn(t('هەمان شێوە|نفس الشكل|Same'),()=>engine?.act(true),'go');btn(t('ئاوێنەیی|مرآة|Mirror'),()=>engine?.act(false),'go');btn('↷',()=>engine?.turn(.5),'',t('سووڕاندن بۆ ڕاست|تدوير لليمين|Turn right'))}
  else if(activeGame==='sort3d'){btn('◀ '+L,()=>engine?.act(0),'go wide');btn(R+' ▶',()=>engine?.act(1),'go wide')}
  else if(activeGame==='nback3d')btn(t('هەمان ستوون!|نفس العمود!|Same pillar!'),()=>engine?.act(),'go full');
  else if(activeGame==='garden3d')btn('🦋 '+t('دەست لێ بدە|المس|Tap'),()=>engine?.act(),'go full');
  else{
    [['◀',0,-.22,L],['▲',-.22,0,U],['▼',.22,0,D],['▶',0,.22,R]].forEach(([k,x,z,a])=>{const b=btn(k,null,'',a);
      b.onpointerdown=e=>{e.preventDefault();engine?.tilt(x,z)};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>engine?.tilt(0,0);
      b.onclick=e=>{if(e.detail===0){engine?.tilt(x,z);setTimeout(()=>engine?.tilt(0,0),260)}};b.oncontextmenu=e=>e.preventDefault()});
  }
}

const GATE=['فیرۆزەیی|الفيروزية|TEAL','زێڕین|الذهبية|GOLD','مۆر|البنفسجية|VIOLET'];
const SORT=['ڕەنگ|اللون|COLOUR','شێوە|الشكل|SHAPE','قەبارە|الحجم|SIZE'];
function rule(text,cls=''){const r=$('arnRule');r.hidden=!text;r.textContent=text||'';r.className='arn-rule '+cls}
function updateHud(id,st){
  if(id!==activeGame)return;
  const lvl=t('ئاست|المستوى|Level')+' '+d(st.level||1),lives=st.lives===undefined?'':'🛡 '+d(st.lives);
  $('hudLevel').textContent=id==='nback3d'?d(st.level)+' '+t('هەنگاو لەمەوبەر|خطوة للخلف|back'):id==='zen3d'?lvl+' / '+d(st.totalLevels||10):lvl;
  $('hudScore').textContent=t('خاڵ|النقاط|Score')+' '+d(st.score||0);
  $('hudExtra').textContent=id==='zen3d'?'💎 '+d(st.crystals||0)+' / '+d(st.totalCrystals||0):id==='nback3d'?d(st.block||1)+' / '+d(st.blocks||4):lives||(st.total?d(st.n)+' / '+d(st.total):'');
  if(id==='zen3d'&&st.phase==='next'&&!dailyMode){best.lv.zen3d=st.level;saveBest()}
  if(['over','won'].includes(st.phase)){rule('');return showGameOver(id,st)}
  const good=t('دروستە|صحيح|Correct'),bad=t('ئەمجارە نا|ليس هذه المرة|Not this time');
  if(id==='matrix3d'){
    rule(st.back&&st.phase==='recall'?t('لە کۆتاییەوە دەست پێ بکە|ابدأ من النهاية|START FROM THE END'):'','gold');
    setStatus(st.phase==='watch'?(st.back?t('سەیر بکە. ئەمجارە لە کۆتاییەوە وەڵام دەدەیتەوە.|راقب. هذه المرة ستجيب من النهاية.|Watch. This time you’ll answer backwards.'):t('سەیری ڕیزەکە بکە…|راقب الترتيب…|Watch the order…'))
      :st.phase==='recall'?t('ئێستا دەست لە کوبەکان بدە|الآن المس المكعبات|Now tap the cubes')+' · '+d(st.progress)+' / '+d(st.seqLen)+(st.rotated?' · '+t('کوبەکە سووڕا|دار المكعب|the cube has turned'):'')
      :st.phase==='cleared'?'✨ '+good:t('هەڵە بوو. جارێکی تر سەیری بکە.|غير صحيح. شاهد مرة أخرى.|Not quite. Watch it once more.'));
  }else if(id==='tunnel3d'){
    const g=t(GATE[st.rule]);rule(st.not?t('هەر دەروازەیەک جگە لە |أي بوابة ما عدا |ANY GATE BUT ')+g:t('دەروازەی |البوابة |')+g+(i===2?' GATE':''),['','gold','violet'][st.rule]+(st.not?' not':''));
    setStatus(st.ruleShift?'⚡ '+t('یاساکە گۆڕا|تغيّرت القاعدة|The rule has changed'):t('دەروازە|البوابات|Gates')+' '+d(st.passed)+' · ×'+d(st.combo));
  }else if(id==='zen3d'){
    setStatus(st.phase==='hole'?t('تۆپەکە کەوتە چاڵەکەوە. بە هێمنی دووبارە.|سقطت الكرة. مرة أخرى بهدوء.|The ball dropped. Once more, gently.'):st.phase==='next'?'✨ '+t('تەختەی نوێ|لوح جديد|A new board'):st.crystals===st.totalCrystals?t('بازنەی زێڕین کرایەوە|فُتحت الدائرة الذهبية|The gold circle is open'):t('بلوورەکان کۆ بکەرەوە|اجمع البلورات|Collect the crystals'));
  }else if(id==='sort3d'){
    rule((st.flip?'↔ '+t('پێچەوانە · |بالعكس · |OPPOSITE · '):'')+t('بەپێی: |حسب: |SORT BY ')+t(SORT[st.rule||0]),['','gold','violet'][st.rule||0]+(st.flip?' not':''));
    setStatus(st.phase==='answer'?(st.ok?'✓ '+good:(st.late?t('کات تەواو بوو|انتهى الوقت|Time ran out'):bad)+' · '+t('بۆ |إلى |it goes ')+(st.answer?t('ڕاست|اليمين|right'):t('چەپ|اليسار|left'))):st.shift?'⚡ '+t('یاساکە گۆڕا|تغيّرت القاعدة|The rule has changed'):t('چەپ یان ڕاست؟|يسار أم يمين؟|Left or right?'));
  }else if(id==='nback3d'){
    rule(t('وەک |مثل ما قبل |SAME AS ')+(i===2?(st.level===1?'THE LAST ONE':d(st.level)+' STEPS BACK'):d(st.level)+t(' هەنگاو لەمەوبەر؟| خطوة؟|')));
    setStatus(st.phase==='ready'?t('ئامادە بە…|استعد…|Get ready…'):st.phase==='missed'?t('ئەوە هەمان ستوون بوو|كان ذلك نفس العمود|That one was the same'):st.ok===true?'✓ '+good:st.ok===false?bad:t('ستوون|العمود|Pillar')+' '+d(st.n)+' / '+d(st.total));
  }else if(id==='garden3d'){
    rule(st.strict?t('تەنها پەپوولەی شین|الفراشة الزرقاء فقط|ONLY BLUE BUTTERFLIES'):'');
    setStatus(st.held?'✓ '+t('باش خۆت ڕاگرت|أحسنت التوقف|Well held'):st.ok===true?'✓ '+good:st.bee?t('پێویست بوو وازی لێ بهێنیت|كان عليك تركها|That was one to leave'):st.ok===false?t('پەپوولەکە ڕۆیشت|طارت الفراشة|The butterfly got away'):'');
  }else{
    rule(id==='birds3d'&&st.level>=7?t('ناوەڕاستی زێڕین؟ پێچەوانە|الوسط ذهبي؟ اعكس|GOLD IN THE MIDDLE? OPPOSITE WAY'):'','gold');
    const why=()=>(st.late?t('کات تەواو بوو|انتهى الوقت|Time ran out'):bad)+' · '+(id==='birds3d'?t('وەڵام: |الجواب: |answer: ')+['▲','◀','▼','▶'][st.answer]:st.answer?t('هەمان شێوە بوون|كانا الشكل نفسه|they were the same'):t('وێنەی ئاوێنە بوو|كانت صورة مرآة|it was a mirror image'));
    setStatus(st.phase==='answer'?(st.ok?'✓ '+good:why()):id==='twist3d'?t('هەمان شێوە، یان وێنەی ئاوێنە؟|نفس الشكل أم صورة مرآة؟|Same figure, or a mirror image?'):t('باڵندەی ناوەڕاست بەرەو کوێ دەفڕێت؟|إلى أين يطير طائر الوسط؟|Which way is the middle bird flying?'));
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
  const blocks=GAMES[id].ico.repeat(Math.min(8,Math.max(1,st.top||st.level||1))),gName=t(GAMES[id].name);
  return [
    t('ئاگایی 3D #|ئاگایی 3D #|Agaii 3D #')+pNum+' · '+gName,
    blocks,
    t('خاڵ|النقاط|Score')+': '+d(sc)+' · '+t('ئاست|المستوى|Level')+' '+d(st.top||st.level||1),
    t('دەتوانیت لە من باشتر بیت لە هەمان یاریی 3D؟|هل يمكنك تخطّي نتيجتي في نفس جولة 3D؟|Can you beat my score on the exact same 3D run?'),
    buildChallengeUrl(id,sc)
  ].join('\n');
}

function showGameOver(id,st){
  playing=false;
  lastRun={id,st};setStatus('');
  const sc=st.score||0;
  const isNew=!calm&&recordScore(id,sc);if(calm)recordDay();
  const beatWin=dailyMode&&beatTarget>0&&sc>beatTarget;
  $('arnOverlay').hidden=false;
  $('arnRestart').hidden=true;
  $('arnRule').hidden=true;
  $('ovNote').textContent='';
  $('ovTitle').textContent=beatWin
    ?t('🏆 لە خاڵی هاوڕێکەت بردتەوە!|🏆 تخطّيت نتيجة صديقك!|🏆 You Beat Your Friend’s Score!')
    :id==='zen3d'?t('🏆 هەر ١٠ تەختەکەت تەواو کرد|🏆 أكملت الألواح العشرة|🏆 All ten boards finished')
    :t('خولی یاری تەواو بوو|انتهت الجولة|Run Complete');
  $('ovBody').textContent=(beatWin?t('ئافەرین! خاڵی ئامانج ('+d(beatTarget)+')ت تێپەڕاند. |أحسنت! تجاوزت هدف ('+d(beatTarget)+'). |Awesome! You topped the target ('+d(beatTarget)+'). '):'')
    +(isNew?t('🎉 باشترین خاڵت تا ئێستا! |🎉 أفضل نتيجة لك حتى الآن! |🎉 Your best score so far! '):'');
  if(!dailyMode)best.lv[id]=Math.min(20,C.nextLevel(id,st));
  best.hist[id]=[...(best.hist[id]||[]),[dayNum(),st.top||st.level||1]].slice(-20);saveBest();renderProgress();
  const f=C.T[C.finding(id,st)],cmp=C.compare(id,st),co=$('ovCoach');co.replaceChildren();co.hidden=false;
  const line=(ico,head,text)=>{const q=document.createElement('p'),b=document.createElement('b');b.textContent=ico+' '+head+': ';q.append(b,text);co.append(q)};
  line('🔎',t('لەم خولەدا|في هذه الجولة|This round'),t(f[0]));
  if(cmp){const max=Math.max(cmp.a,cmp.b),box=document.createElement('div');box.className='arn-cmp';
    for(const [k,v] of [[0,cmp.a],[1,cmp.b]]){const row=document.createElement('div'),n=document.createElement('span'),bar=document.createElement('i'),x=document.createElement('em');n.textContent=t(cmp.label[k]);bar.style.width=Math.round(v/max*46)+'%';if(k)bar.className='two';x.textContent=d(v.toFixed(2))+' '+t('چرکە|ث|s');row.append(n,bar,x);box.append(row)}co.append(box)}
  line('💡',t('جاری داهاتوو|في المرة القادمة|Next time'),t(f[1]));
  const stats=$('ovStats');stats.hidden=false;
  const pills=['<span>'+t('خاڵ|النقاط|Score')+' '+d(sc)+'</span>'],pct=(x,y)=>d(Math.round(x/y*100))+'%',add=x=>pills.push('<span>'+x+'</span>');
  if(!calm&&best[id])add('🏆 '+t('باشترین|الأفضل|Best')+' '+d(best[id]));
  if(dailyMode)add('📅 #'+d(puzzleNum(dailySeed)));
  if(id==='nback3d')add(t('بەرزترین|الأعلى|Highest')+' '+d(st.top)+'-back');else if(id!=='zen3d')add(t('بەرزترین ئاست|أعلى مستوى|Highest level')+' '+d(st.top||st.level||1));
  const all=st.attempts||st.all||(id!=='nback3d'&&st.total)||0,ok=st.passed??st.right;if(all)add(t('وردی|الدقة|Accuracy')+' '+pct(ok,all));
  if(st.rt&&!calm)add(t('ناوەندی کات|متوسط الزمن|Average time')+' '+d(st.rt.toFixed(1))+' '+t('چرکە|ث|s'));
  if(id==='zen3d')add(t('کەوتن|السقطات|Falls')+' '+d(st.falls||0));
  stats.innerHTML=pills.join('');
  const next=work&&work.list[work.k]===id?work.list[work.k+1]:undefined;
  if(work&&work.list[work.k]===id&&!next){$('ovTitle').textContent='🎯 '+t('ڕاهێنانی ئەمڕۆت تەواو کرد|أكملت تدريب اليوم|Today’s training is done');work=null;renderWork()}
  $('ovGo').textContent=next?t('یاریی دواتر: |اللعبة التالية: |Next game: ')+gname(next)+' ('+d(work.k+2)+' / '+d(work.list.length)+')':t('دووبارە یاری بکە|العب مجدداً|Play Again');
  $('ovGo').dataset.next=next||'';
  $('ovEasy').hidden=true;$('ovCalm').hidden=dailyMode||!!next;$('ovShare').hidden=!!next;
  $('ovShare').textContent=t('📋 کارتی ئەنجام|📋 نسخ بطاقة النتيجة|📋 Share Score Card');
  $('ovChallenge').hidden=!!next;$('arnOverlay').scrollTop=0;
  $('ovChallenge').textContent=t('🤝 چاڵێنجی هاوڕێ|🤝 تحدَّ صديقاً|🤝 Challenge a Friend');
}

function showIntroOverlay(){
  playing=false;rule('');
  const g=GAMES[activeGame];
  $('arnOverlay').hidden=!engine?.ok;$('arnRestart').hidden=true;$('ovShare').hidden=$('ovChallenge').hidden=$('ovStats').hidden=true;$('ovNote').textContent='';
  $('ovCoach').hidden=true;$('ovGo').dataset.next='';
  $('ovTitle').textContent=(dailyMode?'📅 #'+d(puzzleNum(dailySeed))+' · ':'')+t(g.name);
  $('ovBody').textContent=(dailyMode&&beatTarget>0?t('🏆 هاوڕێیەکت چاڵێنجت دەکات. ئامانج: |🏆 صديق يتحدّاك. الهدف: |🏆 A friend has challenged you. Score to beat: ')+d(beatTarget)+'. ':'')+t(g.intro);
  const lv=startLevel(activeGame),had=!dailyMode&&(best.lv[activeGame]||1)>1;
  if(had&&!easy)$('ovNote').textContent=activeGame==='zen3d'?t('لە تەختەی |تبدأ من اللوح |You start from board ')+d(lv)+t('ەوە بەردەوام دەبیت.|.|.'):t('لە ئاستی |تبدأ من المستوى |You start at your level: ')+d(lv)+t('ەوە دەست پێ دەکەیت، چونکە ئەوە ئاستی خۆتە.| لأنه مستواك.|.');
  $('ovEasy').hidden=!had;$('ovEasy').textContent=easy?t('لە ئاستی خۆمەوە|من مستواي|From my level'):t('لە ئاستی ١ەوە|من المستوى ١|From level 1');
  $('ovGo').textContent=(work?'🎯 '+d(work.k+1)+' / '+d(work.list.length)+' · ':'')+t('دەست پێ بکە|ابدأ|Start');$('ovCalm').hidden=dailyMode;
  $('hudLevel').textContent=$('hudScore').textContent=$('hudExtra').textContent='';
  setStatus('');
}

function startRun(quiet){
  if(!engine?.ok)return;
  calm=!!quiet&&!dailyMode;playing=true;
  $('arnOverlay').hidden=true;$('arnRestart').hidden=false;
  engine.start(dailyMode?(dailySeed+':'+activeGame):null,calm,startLevel(activeGame));
  sfx('rule');
  if(matchMedia('(max-width:760px)').matches&&!big)$('arnPanel').scrollIntoView({block:'start',behavior:'auto'});
}
function setBig(on){
  big=on;$('arnPanel').classList.toggle('big',on);root.classList.toggle('arn-lock',on);
  try{if(on)$('arnPanel').requestFullscreen?.()?.catch?.(()=>{});else if(document.fullscreenElement)document.exitFullscreen()}catch{}
  labelFull();
}
function labelFull(){$('arnFull').textContent=big?'✕ '+t('داخستن|إغلاق|Close'):'⛶ '+t('گەورە|تكبير|Full screen');$('arnFull').setAttribute('aria-pressed',String(big))}

function render(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+'#'+(dailyMode?'daily':activeGame));render()};
  });
  $('arnTitle').textContent=t('یاریگەی ٣ ڕەهەندیی مێشک|ألعاب العقل ثلاثية الأبعاد|3D Mind Games Arena');
  document.title=$('arnTitle').textContent+' · Agaii';
  $('arnSub').textContent=t('هەشت یاری بۆ سەرنج و بیرەوەری. بێ ئینتەرنێت کار دەکەن و دۆخی هێمنیان هەیە.|ثماني ألعاب للتركيز والذاكرة. تعمل دون إنترنت وفيها وضع هادئ.|Eight games for focus and memory. They work offline and have a calm mode.');
  $('arnTabs').setAttribute('aria-label',t('یارییەکان|الألعاب|Games'));
  $('arnTabs').replaceChildren(...IDS.map(id=>{
    const b=document.createElement('button');b.type='button';b.className='arn-tab';b.role='tab';b.id='tab-'+id;b.setAttribute('aria-selected',String(id===activeGame));
    b.innerHTML='<span aria-hidden="true">'+GAMES[id].ico+'</span><b>'+t(GAMES[id].name)+'</b>';
    b.onclick=()=>{easy=false;if(work&&work.list[work.k]!==id)work=null;activeGame=id;history.replaceState(null,'','?lang='+langs[i]+'#'+id);engine?.setGame(id);playing=false;render()};return b;
  }));
  $('arnPanel').setAttribute('aria-labelledby','tab-'+activeGame);
  $('ovCalm').textContent='🌿 '+t('دۆخی هێمن|الوضع الهادئ|Calm mode');
  $('arnRestart').textContent=t('سەرلەنوێ|إعادة|Restart');
  $('arnDaily').setAttribute('aria-pressed',String(dailyMode));
  $('arnDaily').textContent=dailyMode
    ?'📅 '+t('چاڵێنجی ڕۆژانە #|التحدي اليومي #|Daily challenge #')+d(puzzleNum(dailySeed))
    :'📅 '+t('چاڵێنجی ڕۆژانە|التحدي اليومي|Daily challenge');

  const banner=$('arnDailyBanner');
  banner.hidden=!dailyMode;
  if(dailyMode){
    banner.innerHTML='<span><strong>📅 '+t('چاڵێنجی جیهانیی ئەمڕۆ #|تحدّي اليوم الموحّد #|Today’s challenge #')+d(puzzleNum(dailySeed))+' ('+dailySeed+')</strong> — '
      +(beatTarget>0
        ?t('ئامانجی هاوڕێکەت: |هدف صديقك: |Friend’s score to beat: ')+'<b>'+d(beatTarget)+'</b>'
        :t('هەموو یاریزانەکان ئەمڕۆ هەمان ڕیزبەندیی 3D یاری دەکەن!|يلعب الجميع اليوم نفس الترتيب ثلاثي الأبعاد تماماً!|Everyone plays the exact same 3D sequence today!'))+'</span>';
  }

  $('arnSound').textContent=soundOn?t('🔊 دەنگ|🔊 الصوت|🔊 Sound'):t('🔇 بێدەنگ|🔇 مكتوم|🔇 Muted');
  $('arnSound').setAttribute('aria-pressed',String(soundOn));
  labelFull();
  $('sciTitle').textContent=t('ئەم یارییە داوای چی دەکات؟|ماذا تتطلب هذه اللعبة؟|What this game asks of you');
  $('sciBody').textContent=t(GAMES[activeGame].sci)+' '+t('بە ڕاهێنان لەم یارییەدا باشتر دەبیت. بەڵام نەسەلماوە بیرەوەری یان سەرنجی ژیانی ڕۆژانە باشتر بکات، و خاڵەکەت پێوانەی مێشکت نییە.|بالتدريب تتحسن في هذه اللعبة، لكن لم يثبت أنها تحسّن الذاكرة أو التركيز في الحياة اليومية، ونتيجتك ليست قياساً لعقلك.|You’ll get better at this game with practice. That isn’t proven to improve everyday memory or focus, and your score doesn’t measure your mind.');
  $('lblKeep').textContent=t('خاڵ و ئاستەکانم لەم وێبگەڕەدا بپارێزە|احفظ نتائجي ومستواي في هذا المتصفح|Remember my scores and levels in this browser');
  $('keepHint').textContent=t('ئەگەر هەڵبژاردنەکە ناچالاک بێت، هیچ شتێک پاشەکەوت ناکرێت.|إذا كان الخيار غير مفعّل فلن يُحفظ شيء على الجهاز.|Nothing is stored locally unless you turn this on.');
  $('arenaKeep').checked=keep;


  renderBest();renderWork();renderProgress();
  renderPad();
  if(!playing)showIntroOverlay();
}

const openGame=id=>{activeGame=id;easy=false;playing=false;history.replaceState(null,'','?lang='+langs[i]+'#'+id);engine?.setGame(id);render()};
$('ovGo').onclick=()=>{const n=$('ovGo').dataset.next;if(n&&work){work.k++;openGame(n)}else startRun(false)};
$('ovEasy').onclick=()=>{easy=!easy;showIntroOverlay()};
$('arnWorkGo').onclick=()=>{if(work){work=null;renderWork();showIntroOverlay();return}dailyMode=false;beatTarget=0;work={list:C.plan(best.hist,dayNum()),k:0};openGame(work.list[0]);$('arnPanel').scrollIntoView({block:'start'})};$('ovCalm').onclick=()=>startRun(true);$('arnRestart').onclick=()=>startRun(calm);
$('arnDaily').onclick=()=>{
  dailyMode=!dailyMode;work=null;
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
$('arnFull').onclick=()=>setBig(!big);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&big)setBig(false)});
$('arenaKeep').onchange=e=>{
  keep=e.target.checked;
  saveBest();
  renderBest();
};

// Keyboard controls
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&big){setBig(false);return}
  if(!playing||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;
  const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',a:'L',d:'R',w:'U',s:'D',' ':'X',Enter:'X'}[e.key.length===1?e.key.toLowerCase():e.key];
  if(!k||(k==='X'&&/BUTTON|A/.test(document.activeElement?.tagName||'')))return;
  const g=activeGame,go={
    matrix3d:{L:()=>engine.turn(-.5,0),R:()=>engine.turn(.5,0),U:()=>engine.turn(0,.28),D:()=>engine.turn(0,-.28)},
    tunnel3d:{L:()=>engine.move(-1),R:()=>engine.move(1)},
    zen3d:{L:()=>engine.tilt(0,-.24),R:()=>engine.tilt(0,.24),U:()=>engine.tilt(-.24,0),D:()=>engine.tilt(.24,0)},
    birds3d:{U:()=>engine.act(0),L:()=>engine.act(1),D:()=>engine.act(2),R:()=>engine.act(3)},
    twist3d:{L:()=>engine.turn(-.4),R:()=>engine.turn(.4)},
    sort3d:{L:()=>engine.act(0),R:()=>engine.act(1)},nback3d:{X:()=>engine.act()},garden3d:{X:()=>engine.act()}}[g][k];
  if(!go)return;e.preventDefault();if(e.repeat&&g!=='zen3d'&&g!=='matrix3d')return;go();
});
window.addEventListener('keyup',e=>{if(activeGame==='zen3d'&&/^Arrow|^[wasd]$/i.test(e.key))engine?.tilt(0,0)});

// Initialize WebGL 3D engine
engine=window.agaiiArena=window.Arena3D($('arenaCanvas'),{onState:updateHud,onSfx:sfx,onSwipe:k=>{if(activeGame==='birds3d')engine.act({up:0,left:1,down:2,right:3}[k]);else if(activeGame==='sort3d'&&(k==='left'||k==='right'))engine.act(k==='left'?0:1)}});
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
    if(work&&work.list[work.k]!==next)work=null;easy=false;activeGame=next;engine?.setGame(activeGame);render();
  }
});

render();
})();
