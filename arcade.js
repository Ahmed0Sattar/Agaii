(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement,{BOARDS,LEVELS,TRAPS,EMOTIONS}=window.ArcadeData;
const langs=['ckb','ar','en'],STORE_KEY='agaii.arcade.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
// Answers are shown in a random order, so the right one is never always first
const mix=(opts,ans)=>{const o=shuffle(opts.map((_,k)=>k));return {o,opts:o.map(k=>opts[k]),ans:o.indexOf(ans)}};
const homeUrl=()=>['./','ar.html','en.html'][i];
const todayNum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)};

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

function loadStore(){
  try{
    const d=JSON.parse(localStorage.getItem(STORE_KEY)||'{}');
    return {
      dailySolved:Array.isArray(d.dailySolved)?d.dailySolved:[],
      cbtBest:Number.isFinite(d.cbtBest)?d.cbtBest:0,
      stroopBest:Number.isFinite(d.stroopBest)?d.stroopBest:0,
      stroop2Best:Number.isFinite(d.stroop2Best)?d.stroop2Best:0,
      emoBest:Number.isFinite(d.emoBest)?d.emoBest:0,
      daysPlayed:Array.isArray(d.daysPlayed)?d.daysPlayed:[]
    };
  }catch{return {dailySolved:[],cbtBest:0,stroopBest:0,stroop2Best:0,emoBest:0,daysPlayed:[]}}
}
// Saved only when the visitor ticks the box
let keep=false;try{keep=!!localStorage.getItem(STORE_KEY)}catch{}
let store=loadStore();
const write=()=>{if(keep)try{localStorage.setItem(STORE_KEY,JSON.stringify(store))}catch{}};
const d=n=>i===2?String(n):String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
function saveStore(){
  const d=todayNum();
  if(!store.daysPlayed.includes(d))store.daysPlayed.push(d);
  store.daysPlayed=store.daysPlayed.filter(x=>x>d-90);
  store.dailySolved=store.dailySolved.filter(x=>x>d-90);
  write();
  renderStats();
}

function shuffle(arr){
  const a=arr.slice();
  for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}
  return a;
}

/* ==================== 1. DAILY MIND CONNECTIONS ==================== */
const EMOJI_ROW=['🟩','🟨','🟦','🟪'];

/* ==================== 2. CBT THOUGHT TRAP DETECTOR ==================== */
// Each round has six questions, unseen ones first
const ROUND=6,met={t:new Set(),e:new Set()};
function draw(all,seen){
  let fresh=shuffle([...all.keys()].filter(k=>!seen.has(k)));
  if(fresh.length<ROUND){seen.clear();fresh=[...fresh,...shuffle([...all.keys()].filter(k=>!fresh.includes(k)))]}
  const out=fresh.slice(0,ROUND);out.forEach(k=>seen.add(k));return shuffle(out);
}
const isTrue=x=>t(x.opts[x.ans])===t(FITS),FITS='تەڵە نییە: لەگەڵ ڕاستییەکان دەگونجێت|ليس فخاً: الفكرة تناسب الوقائع|Not a trap: it fits the facts';
// At least one thought in every round is true, so "trap" is never a safe guess
function trapRound(){
  const r=draw(TRAPS,met.t);
  if(!r.some(k=>isTrue(TRAPS[k])))r[Math.floor(Math.random()*ROUND)]=shuffle([...TRAPS.keys()].filter(k=>isTrue(TRAPS[k])))[0];
  return r;
}
TRAPS.forEach(x=>{let m=mix(x.opts,x.ans);x.opts=m.opts;x.ans=m.ans;m=mix(x.reframes,x.refAns);x.reframes=m.opts;x.refAns=m.ans});

/* ==================== 3. EMOTIONAL NUANCE WHEEL ==================== */
/* ==================== RENDER SHELL & TABS ==================== */
EMOTIONS.forEach(x=>{const m=mix(x.opts,x.ans);x.opts=m.opts;x.ans=m.ans});
let activeTab='daily',stroopTimer=null;
const tabDefs=[
  ['daily','پەیوەندیی ئەمڕۆ|روابط اليوم|Daily Puzzle','١٦ وشە · ٤ گرووپ|١٦ كلمة · ٤ مجموعات|16 words · 4 groups'],
  ['traps','تەڵەی بیرکردنەوە|فخاخ التفكير|Thought Traps','کام بیر دەتخەڵەتێنێت؟|أي فكرة تخدعك؟|Which thought is fooling you?'],
  ['stroop','ڕەنگ یان وشە|لون أم كلمة|Colour or word','ڕەنگەکە، نەک وشەکە|اللون لا الكلمة|The colour, not the word'],
  ['emotions','ناوی هەستەکە|اسم الشعور|Name the feeling','شەرم یان تاوانباری؟|خجل أم ذنب؟|Shame or guilt?']
];

function renderStats(){
  const now=todayNum(),solvedToday=store.dailySolved.includes(now);
  let streak=0,cur=solvedToday?now:now-1;
  while(store.dailySolved.includes(cur)){streak++;cur--}
  $('arcStats').innerHTML=
    '<span class="arc-pill">🧩 '+t('پەیوەندیی ئەمڕۆ|لغز اليوم|Daily puzzle')+': '+(solvedToday?'✓':'—')+(streak>1?' · '+d(streak):'')+'</span>'+
    (store.stroopBest?'<span class="arc-pill">⚡ '+t('باشترین لە ڕەنگ یان وشە|أفضل نتيجة في لون أم كلمة|Best in Colour or word')+': '+d(store.stroopBest)+'</span>':'');
}

function renderShell(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+location.hash);renderShell()};
  });
  $('arcTitle').textContent=t('یاریی وشە و بیر|ألعاب الكلمات والأفكار|Word and thinking games');
  document.title=$('arcTitle').textContent+' · Agaii';
  $('arcSub').textContent=t(
    'چوار یاریی کورت. یەکێک هەڵبژێرە.|أربع ألعاب قصيرة. اختر واحدة.|Four short games. Choose one.'
  );
  $('arcTabs').innerHTML=tabDefs.map(([id,name,sub])=>
    '<button type="button" class="arc-tab" role="tab" data-tab="'+id+'" aria-selected="'+(activeTab===id)+'">'+
      '<span>'+t(name)+'</span><small>'+t(sub)+'</small>'+
    '</button>'
  ).join('');
  $('arcTabs').querySelectorAll('button').forEach(b=>{
    b.onclick=()=>{
      clearInterval(stroopTimer);
      activeTab=b.dataset.tab;
      history.replaceState(null,'','?lang='+langs[i]+'#'+activeTab);
      renderShell();
    };
  });
  const k=$('arcKeep');k.checked=keep;k.nextElementSibling.textContent=t('ئەنجامەکانم لەم وێبگەڕەدا بپارێزە|احفظ نتائجي في هذا المتصفح|Keep my results in this browser');
  k.onchange=()=>{keep=k.checked;if(keep)write();else{try{localStorage.removeItem(STORE_KEY)}catch{}}renderStats()};
  renderStats();
  renderActive();
}

/* ==================== GAME 1: DAILY CONNECTIONS ==================== */
let connState=null;
function initConn(boardIdx){
  const b=BOARDS[boardIdx%BOARDS.length];
  const tiles=[];
  b.forEach((cat,ci)=>cat.words.forEach((w,wi)=>tiles.push({id:ci+'-'+wi,cat:ci,word:w})));
  connState={boardIdx,tiles:shuffle(tiles),selected:[],solved:[],mistakes:4,history:[],tried:new Set(),hint:null,msg:''};
}
function renderDaily(){
  if(!connState)initConn(todayNum()%BOARDS.length);
  const b=BOARDS[connState.boardIdx%BOARDS.length];
  const finished=connState.solved.length===4||connState.mistakes===0;
  const stage=$('arcStage');

  let html='<div class="arc-head"><h2>🧩 '+t('پەیوەندییەکانی ئەمڕۆ|روابط اليوم|Daily Mind Connections')+'</h2>'+
    '<button type="button" class="arc-btn" id="connNextBoard">'+t('تەختەیەکی تر تاقی بکەرەوە|جرّب لوحة أخرى|Try another board')+'</button></div>'+
    '<p class="arc-level" aria-label="'+t('ئاست|المستوى|Level')+' '+d(LEVELS[connState.boardIdx])+'">'+t(['ئاسان|سهل|Easy','مامناوەند|متوسط|Medium','قورس|صعب|Hard'][LEVELS[connState.boardIdx]-1])+' · '+'★'.repeat(LEVELS[connState.boardIdx])+'☆'.repeat(3-LEVELS[connState.boardIdx])+'</p>'+
    '<p class="arc-muted">'+t('چوار وشەی پەیوەندیدار هەڵبژێرە و پشکنین بکە بۆ دۆزینەوەی هەر ٤ گرووپەکە.|اختر ٤ كلمات مرتبطة ببعضها واضغط «تحقق» لاكتشاف المجموعات الأربع.|Select 4 related words and tap Check to uncover all 4 hidden groups.')+'</p>'+
    '<div class="conn-solved">';

  connState.solved.forEach(ci=>{
    const cat=b[ci];
    html+='<div class="conn-banner conn-c'+ci+'"><b>'+t(cat.name)+'</b><span>'+cat.words.map(t).join(' · ')+'</span></div>';
  });
  html+='</div>';

  if(!finished){
    const remaining=connState.tiles.filter(x=>!connState.solved.includes(x.cat));
    if(connState.hint!==null&&!connState.solved.includes(connState.hint))html+='<p class="arc-hint">💡 '+t('گرووپێک بدۆزەرەوە بە ناوی: |ابحث عن مجموعة اسمها: |Look for a group called: ')+'<b>'+t(b[connState.hint].name)+'</b></p>';
    html+='<div class="conn-grid" id="connGrid">'+remaining.map(x=>
      '<button type="button" class="conn-tile" data-id="'+x.id+'" aria-pressed="'+connState.selected.includes(x.id)+'">'+t(x.word)+'</button>'
    ).join('')+'</div>';
    html+='<div class="conn-lives">'+t('هەوڵی ماوە|المحاولات المتبقية|Tries left')+': '+
      [0,1,2,3].map(k=>'<span class="conn-dot'+(k>=connState.mistakes?' lost':'')+'"></span>').join('')+'</div>';
    html+='<div class="arc-row">'+
      '<button type="button" class="arc-btn go" id="connCheck" '+(connState.selected.length!==4?'disabled':'')+'>'+t('پشکنین|تحقق|Check')+' '+d(connState.selected.length)+'/'+d(4)+'</button>'+
      '<button type="button" class="arc-btn" id="connShuf">'+t('تێکەڵکردن|خلط|Shuffle')+'</button>'+
      '<button type="button" class="arc-btn" id="connClear" '+(connState.selected.length===0?'disabled':'')+'>'+t('پاککردنەوە|إلغاء التحديد|Clear')+'</button>'+
      '<button type="button" class="arc-btn" id="connHint" '+(connState.hint!==null?'disabled':'')+'>💡 '+t('یارمەتی|تلميح|Hint')+'</button>'+
    '</div>';
  }else{
    if(connState.mistakes===0){
      // Reveal remaining categories gently
      [0,1,2,3].filter(ci=>!connState.solved.includes(ci)).forEach(ci=>{
        const cat=b[ci];
        html+='<div class="conn-banner conn-c'+ci+'" style="margin-bottom:9px;opacity:.88"><b>'+t(cat.name)+'</b><span>'+cat.words.map(t).join(' · ')+'</span></div>';
      });
    }
    const shareGrid=connState.history.map(row=>row.map(c=>EMOJI_ROW[c]).join('')).join('\n');
    const shareText='Agaii word puzzle '+(connState.boardIdx+1)+'\n'+shareGrid+'\nhttps://ahmed0sattar.github.io/Agaii/arcade.html?lang='+langs[i];
    html+='<div class="arc-share-box">'+shareGrid+'</div>'+
      '<div class="arc-row">'+
        '<button type="button" class="arc-btn go" id="connShare">'+t('کۆپیکردنی ئەنجام بۆ هاوبەشکردن|نسخ النتيجة للمشاركة|Copy emoji result')+'</button>'+
        '<button type="button" class="arc-btn" id="connReplay">'+t('تەختەی داهاتوو|اللوحة التالية|Next board')+'</button>'+
      '</div>';
    stage.dataset.share=shareText;
  }
  html+='<div class="arc-msg" id="connMsg" role="status">'+connState.msg+'</div>';
  stage.innerHTML=html;

  stage.querySelector('#connNextBoard').onclick=()=>{initConn((connState.boardIdx+1)%BOARDS.length);renderDaily()};
  if(!finished){
    stage.querySelectorAll('.conn-tile').forEach(btn=>{
      btn.onclick=()=>{
        const id=btn.dataset.id;
        if(connState.selected.includes(id))connState.selected=connState.selected.filter(x=>x!==id);
        else if(connState.selected.length<4)connState.selected.push(id);
        connState.msg='';
        renderDaily();
      };
    });
    stage.querySelector('#connShuf').onclick=()=>{connState.tiles=shuffle(connState.tiles);renderDaily()};
    stage.querySelector('#connClear').onclick=()=>{connState.selected=[];connState.msg='';renderDaily()};
    stage.querySelector('#connHint').onclick=()=>{const left=[0,1,2,3].filter(c=>!connState.solved.includes(c));connState.hint=left[Math.floor(Math.random()*left.length)];renderDaily()};
    stage.querySelector('#connCheck').onclick=()=>{
      // The same four words again cost nothing
      const key=connState.selected.slice().sort().join();
      if(connState.tried.has(key)){connState.msg=t('ئەم چوار وشەیەت پێشتر تاقی کردووەتەوە. هەوڵت لێ کەم نەبووەوە.|جرّبت هذه الكلمات الأربع من قبل. لم تخسر محاولة.|You already tried these four. No try lost.');renderDaily();return}
      connState.tried.add(key);
      const chosen=connState.selected.map(id=>connState.tiles.find(x=>x.id===id));
      const cats=chosen.map(x=>x.cat);
      connState.history.push(cats);
      const counts={};cats.forEach(c=>counts[c]=(counts[c]||0)+1);
      const maxCount=Math.max(...Object.values(counts));
      if(maxCount===4){
        connState.solved.push(cats[0]);
        connState.selected=[];
        connState.msg=connState.solved.length===4
          ? t('ئافەرین! هەر چوار گرووپەکەت دۆزییەوە! 🎉|أحسنت! وجدت المجموعات الأربع كلها! 🎉|Awesome! You solved all 4 groups! 🎉')
          : t('دروستە! گرووپێک دۆزرایەوە.|صحيح! تم كشف مجموعة.|Spot on! Group found.');
        if(connState.solved.length===4){
          if(!store.dailySolved.includes(todayNum()))store.dailySolved.push(todayNum());
          saveStore();
        }
        renderDaily();
      }else{
        connState.mistakes--;
        connState.msg=connState.mistakes===0
          ? t('هەوڵەکان تەواو بوون — وەڵامە دروستەکان ببینە و تەختەیەکی تر تاقی بکەرەوە.|انتهت المحاولات — شاهد الإجابات وجرّب لوحة أخرى.|Out of tries — here are the groups. Try another board!')
          : maxCount===3
            ? t('زۆر نزیک بوویت! تەنها یەک وشە جیاواز بوو.|قريب جداً! كلمة واحدة فقط كانت مختلفة.|So close — one word away!')
            : t('ئەم چوار وشەیە لە هەمان گرووپ نین. دووبارە بیر بکەرەوە.|هذه الكلمات ليست من نفس المجموعة.|Not quite the same group. Try again.');
        renderDaily();
        const g=$('connGrid');if(g)g.classList.add('shake');
      }
    };
  }else{
    stage.querySelector('#connShare').onclick=async()=>{
      try{await navigator.clipboard.writeText(stage.dataset.share);$('connMsg').textContent=t('ئەنجام کۆپی کرا! دەتوانیت لە واتساپ یان ئینستاگرام بینێریت.|تم النسخ! يمكنك مشاركته الآن.|Result copied! Ready to share.')}
      catch{$('connMsg').textContent=t('دەتوانیت وێنەی شاشە بگریت بۆ هاوبەشکردن.|يمكنك أخذ لقطة شاشة للمشاركة.|Take a screenshot to share.')}
    };
    stage.querySelector('#connReplay').onclick=()=>{initConn((connState.boardIdx+1)%BOARDS.length);renderDaily()};
  }
}

/* ==================== GAME 2: CBT THOUGHT TRAP DETECTOR ==================== */
const newTraps=()=>({list:trapRound(),idx:0,phase:0,score:0,missed:[],picked:null,refPicked:null});let cbt=null;
function renderTraps(){
  cbt=cbt||newTraps();const stage=$('arcStage');
  if(cbt.idx>=ROUND){
    if(cbt.score>store.cbtBest){store.cbtBest=cbt.score;saveStore()}
    else saveStore();
    stage.innerHTML=
      '<h2>🧠 '+t('تەڵەی بیرکردنەوە · ئەنجام|فخاخ التفكير · النتيجة|Thought Traps · Complete')+'</h2>'+
      '<p class="arc-muted">'+t('خاڵەکەت|نتيجتك|Your score')+': <b>'+d(cbt.score)+' / '+d(ROUND*2)+'</b> · '+t('باشترین ئەنجام|أفضل نتيجة|Personal best')+': <b>'+d(store.cbtBest)+'</b></p>'+
      (cbt.missed.length?'<div class="cbt-explain"><b>'+t('ئەمانە دووبارە ببینە|راجع هذه|Worth another look')+'</b><ul>'+[...new Set(cbt.missed)].map(x=>'<li>'+t(x)+'</li>').join('')+'</ul></div>':'<p class="cbt-explain">'+t('هەر شەش بیرەکەت بە دروستی ناسییەوە.|ميّزت الأفكار الست كلها.|You read all six thoughts correctly.')+'</p>')+
      '<p class="arc-muted">'+t('پرسیارێک بۆ ژیانی ڕۆژانە: «چ بەڵگەیەک هەیە، و چ شتێکی تر دەکرێت ڕاست بێت؟»|سؤال لحياتك اليومية: «ما الدليل؟ وما الاحتمال الآخر؟»|One question to take with you: “What is the evidence, and what else could be true?”')+'</p>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="cbtAgain">'+t('شەش بیری تر|ست أفكار أخرى|Six more thoughts')+'</button></div>';
    stage.querySelector('#cbtAgain').onclick=()=>{cbt=newTraps();renderTraps()};
    return;
  }
  const item=TRAPS[cbt.list[cbt.idx]];
  const stepLabel=cbt.phase===0
    ? t('هەنگاوی ١: تەڵەیە، یان بیرێکی ڕاستە؟|الخطوة ١: فخ أم فكرة صحيحة؟|Step 1: A trap, or a fair thought?')
    : t('هەنگاوی ٢: کام بیرکردنەوەیەکی واقعی و تەندروستترە؟|الخطوة ٢: ما الفكرة الأكثر واقعية وتوازناً؟|Step 2: Choose the healthiest reframe');
  stage.innerHTML=
    '<div class="arc-head"><h2>🧠 '+t('تەڵەی بیرکردنەوە|فخاخ التفكير|Thought Trap Detector')+'</h2>'+
    '<span class="arc-pill">'+d(cbt.idx+1)+' / '+d(ROUND)+' · '+t('خاڵ|نقاط|Score')+': '+d(cbt.score)+'</span></div>'+
    '<div class="cbt-card"><small>'+stepLabel+'</small><p class="cbt-quote">'+t(item.scene)+'</p></div>'+
    '<div class="cbt-opts" id="cbtOpts"></div>'+
    '<div id="cbtAfter"></div>';

  const optsBox=stage.querySelector('#cbtOpts');
  if(cbt.phase===0){
    item.opts.forEach((opt,k)=>{
      const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(opt);
      if(cbt.picked!==null){
        b.disabled=true;
        if(k===item.ans)b.classList.add('ok');
        else if(k===cbt.picked)b.classList.add('no');
      }
      b.onclick=()=>{
        cbt.picked=k;
        if(k===item.ans)cbt.score++;else cbt.missed.push(item.opts[item.ans]);
        renderTraps();
      };
      optsBox.append(b);
    });
    if(cbt.picked!==null){
      stage.querySelector('#cbtAfter').innerHTML=
        '<div class="cbt-explain"><b>'+(cbt.picked===item.ans?t('دروستە!|صحيح!|Spot on!'):(isTrue(item)?'':t('تەڵەکە: |الفخ الصحيح: |Trap: '))+t(item.opts[item.ans]))+'</b> — '+t(item.why)+'</div>'+
        '<div class="arc-row"><button type="button" class="arc-btn go" id="cbtStep2">'+t('هەنگاوی ٢: گۆڕینی بیر ←|الخطوة ٢: إعادة الصياغة ←|Step 2: Reframe it →')+'</button></div>';
      stage.querySelector('#cbtStep2').onclick=()=>{cbt.phase=1;renderTraps()};
    }
  }else{
    item.reframes.forEach((rf,k)=>{
      const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(rf);
      if(cbt.refPicked!==null){
        b.disabled=true;
        if(k===item.refAns)b.classList.add('ok');
        else if(k===cbt.refPicked)b.classList.add('no');
      }
      b.onclick=()=>{
        cbt.refPicked=k;
        if(k===item.refAns)cbt.score++;
        renderTraps();
      };
      optsBox.append(b);
    });
    if(cbt.refPicked!==null){
      stage.querySelector('#cbtAfter').innerHTML=
        '<p class="cbt-explain">'+t('بیری هاوسەنگ هەموو ڕاستییەکان دەبینێت: نە ڕەشی دەکات، نە بە درۆ جوانی دەکات.|الفكرة المتوازنة ترى كل الوقائع: لا تسوّدها ولا تجمّلها كذباً.|A balanced thought keeps all the facts: not darker than they are, and not falsely rosy.')+'</p>'+
        '<div class="arc-row">'+
          '<button type="button" class="arc-btn go" id="cbtNext">'+(cbt.idx+1<ROUND?t('چیرۆکی دواتر|الموقف التالي|Next scenario'):t('بینینی ئەنجام|عرض النتيجة|See score'))+'</button>'+
          '<a class="arc-btn" href="'+langs[i]+'-'+item.topic+'.html">'+t('بابەتی پەیوەندیدار بخوێنەوە|اقرأ الموضوع المرتبط|Read related topic')+'</a>'+
        '</div>';
      stage.querySelector('#cbtNext').onclick=()=>{cbt.idx++;cbt.phase=0;cbt.picked=null;cbt.refPicked=null;renderTraps()};
    }
  }
}

/* ==================== GAME 3: STROOP 30s SPRINT ==================== */
const COLORS=[
  ['شین|أزرق|Blue','#1658b5'],
  ['سوور|أحمر|Red','#c72a34'],
  ['سەوز|أخضر|Green','#00834d'],
  ['مۆر|بنفسجي|Purple','#8b36b2']
];
/* Level 1: always the colour. Level 2: the rule switches. With a frame, answer with the word; without one, the colour. */
let str={mode:1,running:false,left:30,score:0,total:0,log:[],target:0,word:1,framed:false,shownAt:0};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
function nextStroop(){
  str.target=Math.floor(Math.random()*4);
  const others=[0,1,2,3].filter(x=>x!==str.target);
  str.word=Math.random()<.25?str.target:others[Math.floor(Math.random()*others.length)];
  str.prev=str.framed;str.framed=str.mode===2&&Math.random()<.5;
  str.shownAt=performance.now();
}
function startStroop(mode){
  str={mode,running:true,left:30,score:0,total:0,log:[],framed:false};
  nextStroop();renderStroop();clearInterval(stroopTimer);
  stroopTimer=setInterval(()=>{
    str.left--;const tEl=$('strTime');if(tEl)tEl.textContent=d(str.left);
    if(str.left<=0){
      clearInterval(stroopTimer);str.running=false;const k=mode===2?'stroop2Best':'stroopBest';
      if(str.score>store[k])store[k]=str.score;
      saveStore();renderStroop();
    }
  },1000);
}
// One honest sentence about this round, or none when there is too little to say
function stroopNote(){
  const ok=str.log.filter(x=>x.ok),by=(f,v)=>ok.filter(x=>x[f]===v).map(x=>x.ms);
  const pair=(a,b)=>a.length>=4&&b.length>=4?Math.round((mean(a)/mean(b)-1)*100):0;
  if(str.total&&str.score/str.total<.8)return t('زۆر خێرا بوویت و هەڵەت زۆر بوو. جاری داهاتوو کەمێک خاوتر بە: وردی پێش خێرایی دێت.|كنت سريعاً وكثرت الأخطاء. أبطئ قليلاً في المرة القادمة: الدقة قبل السرعة.|You were fast but made many mistakes. Slow down a little next time: accuracy first.');
  if(str.mode===2){const p=pair(by('sw',true),by('sw',false));return p>=8?t('کاتێک یاساکە گۆڕا، {}٪ خاوتر بوویت. ئەمە نرخی گۆڕینی ئەرکە: لە ژیانیشدا لە کارێکەوە بۆ کارێکی تر باز مەدە.|حين تغيّرت القاعدة كنت أبطأ بنسبة {}٪. هذه كلفة التبديل بين المهام، في الحياة أيضاً.|When the rule changed you were {}% slower. That is the cost of switching tasks, in daily life too.').replace('{}',d(p)):t('گۆڕینی یاساکە زۆر خاوی نەکردیتەوە.|تغيّر القاعدة لم يبطئك كثيراً.|The rule change hardly slowed you down.')}
  const p=pair(by('same',false),by('same',true));
  return p>=8?t('کاتێک وشە و ڕەنگ جیاواز بوون، {}٪ خاوتر بوویت. ئەمە ئاساییە: خوێندنەوە خۆکارە.|حين اختلفت الكلمة عن اللون كنت أبطأ بنسبة {}٪. هذا طبيعي: القراءة تلقائية.|When word and colour differed you were {}% slower. That is normal: reading is automatic.').replace('{}',d(p)):'';
}
function renderStroop(){
  const stage=$('arcStage');
  if(!str.running&&str.total===0){
    const best=(k)=>store[k]?' · 🏆 '+d(store[k]):'';
    stage.innerHTML=
      '<h2>⚡ '+t('ڕەنگ یان وشە · ٣٠ چرکە|لون أم كلمة · ٣٠ ثانية|Colour or word · 30 seconds')+'</h2>'+
      '<div class="str-modes">'+
        '<button type="button" class="cbt-opt" data-mode="1"><b>'+t('ئاستی ١ · ڕەنگ|المستوى ١ · اللون|Level 1 · Colour')+best('stroopBest')+'</b><br>'+t('هەمیشە ڕەنگی نووسینەکە هەڵبژێرە، نەک مانای وشەکە.|اختر دائماً لون الكتابة لا معنى الكلمة.|Always choose the colour of the writing, not the word.')+'</button>'+
        '<button type="button" class="cbt-opt" data-mode="2"><b>'+t('ئاستی ٢ · یاسا دەگۆڕێت|المستوى ٢ · القاعدة تتغيّر|Level 2 · The rule switches')+best('stroop2Best')+'</b><br>'+t('ئەگەر چوارچێوەی هەبوو: وشەکە. ئەگەر نەیبوو: ڕەنگەکە.|إن كان حولها إطار: الكلمة. وإن لم يكن: اللون.|With a frame: the word. Without a frame: the colour.')+'</button>'+
      '</div>';
    stage.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>startStroop(Number(b.dataset.mode)));
    return;
  }
  if(!str.running){
    const acc=str.total?Math.round(str.score/str.total*100):0,note=stroopNote();
    stage.innerHTML=
      '<h2>⚡ '+t('کات تەواو بوو!|انتهى الوقت!|Time’s up!')+'</h2>'+
      '<div class="str-hud">'+
        '<span>'+t('دروست|صحيح|Correct')+': '+d(str.score)+'</span>'+
        '<span>'+t('وردی|الدقة|Accuracy')+': '+d(acc)+(i===2?'%':'٪')+'</span>'+
        '<span>🏆 '+t('باشترین|الأفضل|Best')+': '+d(store[str.mode===2?'stroop2Best':'stroopBest'])+'</span>'+
      '</div>'+(note?'<p class="cbt-explain">'+note+'</p>':'')+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="strAgain">'+t('دووبارە تاقی بکەرەوە|العب مجدداً|Play again')+'</button><button type="button" class="arc-btn" id="strMenu">'+t('ئاستەکان|المستويات|Levels')+'</button></div>';
    stage.querySelector('#strAgain').onclick=()=>startStroop(str.mode);
    stage.querySelector('#strMenu').onclick=()=>{str.total=0;renderStroop()};
    return;
  }
  stage.innerHTML=
    '<div class="str-hud">'+
      '<span>⏱ <b id="strTime">'+d(str.left)+'</b></span>'+
      '<span>✓ '+d(str.score)+'</span>'+
      (str.mode===2?'<span>'+t('چوارچێوە = وشە|إطار = كلمة|Frame = word')+'</span>':'')+
    '</div>'+
    '<div class="str-word'+(str.framed?' framed':'')+'" style="color:'+COLORS[str.target][1]+'">'+t(COLORS[str.word][0])+'</div>'+
    '<div class="str-btns">'+COLORS.map(([name,hex],k)=>
      '<button type="button" class="str-choice" data-k="'+k+'"><span class="str-dot" style="background:'+hex+'"></span>'+t(name)+'</button>'
    ).join('')+'</div>';
  stage.querySelectorAll('.str-choice').forEach(b=>{
    b.onclick=()=>{
      const ok=Number(b.dataset.k)===(str.framed?str.word:str.target);
      if(str.total)str.log.push({ok,ms:performance.now()-str.shownAt,same:str.word===str.target,sw:str.framed!==str.prev});
      str.total++;if(ok)str.score++;
      nextStroop();renderStroop();
    };
  });
}

/* ==================== GAME 4: EMOTIONAL NUANCE WHEEL ==================== */
const newEmo=()=>({list:draw(EMOTIONS,met.e),idx:0,score:0,picked:null});let emo=null;
function renderEmotions(){
  emo=emo||newEmo();const stage=$('arcStage');
  if(emo.idx>=ROUND){
    if(emo.score>store.emoBest)store.emoBest=emo.score;
    saveStore();
    stage.innerHTML=
      '<h2>🎨 '+t('ناوی هەستەکە · تەواو|اسم الشعور · انتهى|Name the feeling · Done')+'</h2>'+
      '<p class="arc-muted">'+t('خاڵەکەت|نتيجتك|Score')+': <b>'+d(emo.score)+' / '+d(ROUND)+'</b> · '+t('باشترین|الأفضل|Best')+': <b>'+d(store.emoBest)+'</b></p>'+
      '<p class="cbt-explain">'+t('هەندێک توێژینەوە پەیوەندییەک دەبینن لەنێوان ناونانی وردی هەست و باشتر مامەڵەکردن لەگەڵیدا. مانای ئەوە نییە بۆ هەموو کەسێک کار دەکات.|تربط بعض الدراسات بين تسمية المشاعر بدقة والتعامل معها بشكل أفضل. لا يعني ذلك أنها تنفع كل شخص.|Some studies link naming feelings precisely (“emotional granularity”) with handling them better. That doesn’t mean it helps everyone.')+'</p>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="emoAgain">'+t('شەش پرسیاری تر|ستة أسئلة أخرى|Six more')+'</button></div>';
    stage.querySelector('#emoAgain').onclick=()=>{emo=newEmo();renderEmotions()};
    return;
  }
  const q=EMOTIONS[emo.list[emo.idx]];
  stage.innerHTML=
    '<div class="arc-head"><h2>🎨 '+t('ناوی هەستەکە|اسم الشعور|Name the feeling')+'</h2>'+
    '<span class="arc-pill">'+d(emo.idx+1)+' / '+d(ROUND)+'</span></div>'+
    '<div class="cbt-card"><p class="cbt-quote">'+t(q.prompt)+'</p></div>'+
    '<div class="cbt-opts" id="emoOpts"></div>'+
    '<div id="emoAfter"></div>';
  const box=stage.querySelector('#emoOpts');
  q.opts.forEach((opt,k)=>{
    const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(opt);
    if(emo.picked!==null){
      b.disabled=true;
      if(k===q.ans)b.classList.add('ok');
      else if(k===emo.picked)b.classList.add('no');
    }
    b.onclick=()=>{emo.picked=k;if(k===q.ans)emo.score++;renderEmotions()};
    box.append(b);
  });
  if(emo.picked!==null){
    stage.querySelector('#emoAfter').innerHTML=
      '<div class="cbt-explain">'+t(q.why)+'</div>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="emoNext">'+(emo.idx+1<ROUND?t('پرسیاری دواتر|السؤال التالي|Next'):t('ئەنجام|النتيجة|Finish'))+'</button></div>';
    stage.querySelector('#emoNext').onclick=()=>{emo.idx++;emo.picked=null;renderEmotions()};
  }
}

function renderActive(){
  if(activeTab==='daily')renderDaily();
  else if(activeTab==='traps')renderTraps();
  else if(activeTab==='stroop')renderStroop();
  else renderEmotions();
}

const h=location.hash.slice(1);
if(['daily','traps','stroop','emotions'].includes(h))activeTab=h;
window.addEventListener('pagehide',()=>clearInterval(stroopTimer));
renderShell();
})();
