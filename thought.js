(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],JOURNAL_KEY='agaii.journal.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const homeUrl=()=>['./','ar.html','en.html'][i];
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

const SAMPLES=[
  ['تاقیکردنەوە|امتحان|Exam fear','ئەگەر لەم تاقیکردنەوەیە دەرنەچم، هەموو داهاتووم فەوتاوە و خێزانەکەم لێم بێهیوا دەبن.|إذا لم أنجح في هذا الامتحان فسيدمر مستقبلي بالكامل وسيخيب أمل أهلي بي.|If I fail this exam, my entire future is ruined and my family will be disappointed in me.',2,85],
  ['نامەی بێ وەڵام|رسالة بلا رد|Unanswered text','نامەکەمی بینیوە و وەڵامی نەداوەتەوە؛ دڵنیام لێم تووڕەیە یان چیتر حەزی بە هاوڕێیەتیم نییە.|قرأ رسالتي ولم يرد؛ لا بد أنه غاضب مني أو لم يعد يريد صداقتي.|They saw my message and didn’t reply; they must be angry with me or done with our friendship.',2,75],
  ['ترس لە قسەی خەڵک|كلام الناس|Social slip','لە کۆبوونەوەکەدا قسەیەکی هەڵەم کرد؛ ئێستا هەمووان بیرم لێ دەکەنەوە و بە نەزانم دەزانن.|تلعثمت في المجلس؛ الآن الجميع يفكرون بي ويظنون أنني غبي.|I stumbled over my words at the gathering; everyone is thinking about it and judging me.',5,80],
  ['دواکەوتن لە پلان|تأخر في الخطة|Falling behind','ئەم هەفتەیە هیچم تەواو نەکرد؛ من کەسێکی بێسوود و تەمبەڵم و هەرگیز ناگۆڕێم.|لم أنجز شيئاً هذا الأسبوع؛ أنا شخص كسول وفاشل ولن أتغير أبداً.|I got nothing done this week; I am lazy, useless, and will never change.',1,80]
];

// Mapped to Agaii journal mood indices where applicable: 1=Sad, 2=Worried, 3=Angry, 4=Tired, 5=Lonely, 6=Preoccupied
const FEELINGS=[
  ['😟 نیگەران|😟 قلق|😟 Worried',2],
  ['😢 دڵتەنگ|😢 حزين|😢 Sad',1],
  ['😠 تووڕە|😠 غاضب|😠 Angry',3],
  ['😔 شەرمەزار / تەنیا|😔 خجل / وحيد|😔 Ashamed / Lonely',5],
  ['🤔 پڕبیر و قورس|🤔 مثقل بالتفكير|🤔 Overwhelmed',6],
  ['😴 شەکەت|😴 منهك|😴 Exhausted',4]
];

const TRAPS=[
  ['mind_read','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','وا دەزانیت دەزانیت خەڵک بیر لە چی دەکەنەوە بێ ئەوەی بەڵگەت هەبێت.|الافتراض أنك تعرف ما يفكر به الآخرون عنك دون دليل.|Assuming you know what others think without asking or proof.'],
  ['catastrophe','گەورەکردنی کارەسات|التهويل الكارثي|Catastrophizing','بازدان لە یەک کێشەوە بۆ خراپترین ئەنجامی ممکن.|القفز من مشكلة واحدة إلى أسوأ سيناريو ممكن.|Jumping straight from one problem to the worst imaginable future.'],
  ['all_nothing','بیرکردنەوەی ڕەش و سپی|الكل أو لا شيء|All-or-nothing thinking','ئەگەر شتێک ١٠٠٪ تەواو نەبێت، بە شکستی تەواوی دەزانیت.|اعتبار أي نتيجة غير مثالية فشلاً تاماً.|Seeing anything short of 100% perfection as a total failure.'],
  ['labeling','ناونانی توندی خۆت|وصم الذات القاسي|Harsh self-labeling','لەبری «هەڵەیەکم کرد»، بە خۆت دەڵێیت «من کەسێکی بێسوودم».|قول «أنا فاشل» بدلاً من «أخطأتُ في هذا الأمر».|Calling yourself “a failure” instead of “I made a mistake here.”'],
  ['spotlight','کاریگەریی تیشکی سەرنج|تأثير الأضواء|Spotlight effect','هەستکردن بەوەی هەمووان سەرنجی هەڵە بچووکەکەی تۆ دەدەن.|الظن بأن الجميع يراقبون هفوتك الصغيرة.|Feeling everyone is scrutinizing your small slip when people are busy with themselves.'],
  ['emotion_fact','بڕیاردان بەپێی هەست|التفكير العاطفي|Emotional reasoning','«چونکە هەست بە ترس یان تاوان دەکەم، کەواتە بە دڵنیایی ڕاستە.»|«بما أنني أشعر بالخوف أو الذنب فهذا يعني أن الأمر حقيقي.»|“Because I feel scared or guilty, my fear must be 100% true.”'],
  ['comparison','بەراوردکردنی ناڕەوا|المقارنة غير العادلة|Unfair comparison','بەراوردکردنی ناوەوەی ماندووی خۆت بە باشترین وێنەی دەرەوەی خەڵک.|مقارنة كواليس حياتك بأفضل لقطات الآخرين.|Comparing your hard behind-the-scenes to other people’s highlight reels.']
];

const STARTERS=[
  'ڕاستییەکە ئەوەیە کە هێشتا هەموو شتێک دیار نییە، و دەتوانم…|الحقيقة أن الصورة لم تكتمل بعد، ويمكنني أن…|The truth is I don’t know the full picture yet, and I can…',
  'تەنانەت ئەگەر ئەمە قورسیش بێت، مانای کۆتایی ژیان نییە؛ یەکەم هەنگاوی بچووکم ئەوەیە…|حتى لو كان الأمر صعباً فهو ليس نهاية المطاف؛ خطوتي الصغيرة هي…|Even if this is hard, it does not define my whole future; one small step is…',
  'بوونی هەڵەیەک یان دواکەوتنێک نامکات بە کەسێکی خراپ؛ وەک مرۆڤێک دەتوانم…|وقوع خطأ لا يجعلني شخصاً فاشلاً؛ كإنسان أستطيع أن…|One setback does not make me a failure; I can treat myself fairly and…'
];

function freshState(){
  return {
    step:0,
    thought:'',
    feelingIdx:0,
    beforePct:75,
    traps:[],
    cameraFact:'',
    friendWords:'',
    reframe:'',
    afterPct:40,
    savedJournal:false
  };
}

let st=freshState();

const STEP_NAMES=[
  '١. بیرەکە|١. الفكرة|1. Thought',
  '٢. تەڵەکە|٢. الفخ|2. Trap',
  '٣. پشکنین|٣. الفحص|3. Check',
  '٤. هاوسەنگی|٤. التوازن|4. Reframe'
];

function goStep(next){
  st.step=next;
  render();
  $('stepTitle')?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'smooth'});
}

function render(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);render()};
  });

  $('thtTitle').textContent=t('تاقیکردنەوەی بیرێک · ٣ خولەک (CBT)|مراجعة فكرة مقلقة · ٣ دقائق (CBT)|3-Minute Personal CBT Thought Refrainer');
  document.title=$('thtTitle').textContent+' · Agaii';
  $('thtSub').textContent=t(
    'هەموو بیرێک کە دێتە مێشکت ١٠٠٪ ڕاستی نییە. بیرە نیگەرانکەرەکەی خۆت بنووسە و لە ٤ هەنگاوی سادەدا قورساییەکەی کەم بکەرەوە.|ليست كل فكرة تخطر ببالك حقيقة مطلقة. اكتب الفكرة التي تزعجك الآن وخفّف ثقلها في ٤ خطوات عملية.|Not every loud thought in your head is a fact. Walk your own worry through 4 gentle CBT steps to take its power down.'
  );
  $('thtPriv').textContent='🔒 '+t(
    'نووسینەکانت ناگەڕێنەوە بۆ هیچ سێرڤەرێک و بە داخستنی پەڕەکە دەسڕێنەوە، مەگەر لە کۆتاییدا خۆت لە ڕۆژنامچەکەت پاشەکەوتی بکەیت.|ما تكتبه لا يُغادر جهازك أبداً ويُمسح عند إغلاق الصفحة، ما لم تختر حفظه في يومياتك في النهاية.|What you write stays in memory only and clears when you leave, unless you choose Save to Journal at the end.'
  );
  $('thtProgressNav').setAttribute('aria-label',t('قۆناغەکان|الخطوات|Steps'));

  const ol=$('thtSteps');ol.replaceChildren();
  STEP_NAMES.forEach((lbl,idx)=>{
    const li=document.createElement('li');
    li.textContent=t(lbl);
    if(idx<st.step)li.className='past';
    if(idx===st.step)li.setAttribute('aria-current','step');
    ol.append(li);
  });

  $('thtFoot').innerHTML=
    '<a class="tht-btn" href="'+langs[i]+'-cbt.html">'+t('CBT چییە؟|ما هو العلاج المعرفي CBT؟|What is CBT?')+'</a>'+
    '<a class="tht-btn" href="'+langs[i]+'-reframe.html">'+t('ڕێبەری پشکنینی بیر|دليل مراجعة الأفكار|Guide to checking thoughts')+'</a>'+
    '<a class="tht-btn" href="arcade.html?lang='+langs[i]+'#traps">'+t('یاریی تەڵەی بیرکردنەوە|لعبة فخاخ التفكير|Thought Traps Game')+'</a>';

  const stage=$('thtStage');
  if(st.step===0)renderStep0(stage);
  else if(st.step===1)renderStep1(stage);
  else if(st.step===2)renderStep2(stage);
  else renderStep3(stage);
}

/* STEP 0: Write the automatic thought + feeling + initial intensity */
function renderStep0(box){
  box.innerHTML=
    '<h2 id="stepTitle" tabindex="-1">'+t('هەنگاوی ١: کام بیر ئێستا مێشکتی سەرقاڵ کردووە؟|الخطوة ١: ما الفكرة التي تضغط على ذهنك الآن؟|Step 1: What thought is weighing on your mind right now?')+'</h2>'+
    '<p class="tht-lead">'+t('بە ڕاشکاوی هەمان ئەو ڕستەیە بنووسە کە مێشکت پێت دەڵێت (یان یەکێک لە نموونە ئامادەکان تاقی بکەرەوە).|اكتب الجملة كما يقولها ذهنك تماماً (أو جرّب أحد الأمثلة الجاهزة أدناه).|Write the exact sentence your mind is telling you (or tap a quick example below to see how it works).')+'</p>'+
    '<div class="tht-samples" id="sampleChips"></div>'+
    '<div class="tht-field">'+
      '<label for="inThought">'+t('بیرە خۆکارەکەم|فكرتي التلقائية|My automatic thought')+' *</label>'+
      '<textarea id="inThought" rows="3" maxlength="500" dir="auto" aria-describedby="errThought" required></textarea>'+
      '<p class="tht-err" id="errThought" role="status"></p>'+
    '</div>'+
    '<fieldset class="tht-fs">'+
      '<legend>'+t('چ هەستێکی دروست کردووە و چەند بەهێزە؟|أي شعور تثيره وكم شدّته الآن؟|What emotion does it bring up, and how strong is it?')+'</legend>'+
      '<div class="tht-samples" id="feelChips" style="margin-top:8px"></div>'+
      '<label for="inBefore" style="font-weight:700;font-size:.9rem">'+t('توندیی هەستەکە ئێستا (٠٪ تا ١٠٠٪)|شدّة الشعور الآن (٠٪ إلى ١٠٠٪)|Intensity right now (0% to 100%)')+'</label>'+
      '<div class="tht-slider-row">'+
        '<input type="range" id="inBefore" min="0" max="100" step="5" value="'+st.beforePct+'">'+
        '<span class="tht-pct" id="beforeVal">'+st.beforePct+'%</span>'+
      '</div>'+
    '</fieldset>'+
    '<div class="tht-moves">'+
      '<button type="button" class="tht-btn go" id="next0" enterkeyhint="next">'+t('هەنگاوی ٢: دۆزینەوەی تەڵەکە ←|الخطوة ٢: اكتشاف الفخ ←|Step 2: Spot the thought trap →')+'</button>'+
    '</div>';

  const ta=box.querySelector('#inThought');
  ta.value=st.thought;
  ta.placeholder=t('بۆ نموونە: «ئەگەر هەڵەیەک بکەم هەمووان بە بێتوانام دەزانن…»|مثال: «إذا أخطأت سيظن الجميع أنني غير كفؤ…»|e.g. “If I mess this up, everyone will think I’m incompetent…”');
  ta.oninput=()=>{
    st.thought=ta.value;
    ta.removeAttribute('aria-invalid');
    box.querySelector('#errThought').textContent='';
  };

  const sBox=box.querySelector('#sampleChips');
  SAMPLES.forEach(([tag,txt,fIdx,pct])=>{
    const b=document.createElement('button');b.type='button';b.className='tht-chip';
    b.textContent='✨ '+t(tag);
    b.onclick=()=>{
      st.thought=t(txt);st.feelingIdx=fIdx;st.beforePct=pct;st.afterPct=Math.max(15,pct-35);
      renderStep0(box);ta.focus();
    };
    sBox.append(b);
  });

  const fBox=box.querySelector('#feelChips');
  FEELINGS.forEach(([lbl],idx)=>{
    const b=document.createElement('button');b.type='button';b.className='tht-chip';
    b.setAttribute('aria-pressed',String(st.feelingIdx===idx));
    b.textContent=t(lbl);
    b.onclick=()=>{st.feelingIdx=idx;renderStep0(box)};
    fBox.append(b);
  });

  const rng=box.querySelector('#inBefore');
  rng.oninput=()=>{st.beforePct=Number(rng.value);box.querySelector('#beforeVal').textContent=st.beforePct+'%'};

  box.querySelector('#next0').onclick=()=>{
    if(!st.thought.trim()){
      ta.setAttribute('aria-invalid','true');
      box.querySelector('#errThought').textContent=t('تکایە سەرەتا بیرەکەت بنووسە یان یەکێک لە نموونەکانی سەرەوە هەڵبژێرە.|اكتب الفكرة أولاً أو اختر أحد الأمثلة أعلاه.|Please write your thought first or tap one of the quick examples above.');
      ta.focus();
      return;
    }
    goStep(1);
  };
}

/* STEP 1: Spot the cognitive distortion(s) */
function renderStep1(box){
  box.innerHTML=
    '<div class="tht-quote-box"><small>'+t('بیرەکەی تۆ|فكرتك|Your thought')+' ('+st.beforePct+'%)</small>«'+esc(st.thought)+'»</div>'+
    '<h2 id="stepTitle" tabindex="-1">'+t('هەنگاوی ٢: ئایا هیچ تەڵەیەکی بیرکردنەوەی تێدایە؟|الخطوة ٢: هل يختبئ فيها فخ من فخاخ التفكير؟|Step 2: Could a thought trap be amplifying this?')+'</h2>'+
    '<p class="tht-lead">'+t('مێشکی ماندوو یان ترساو زۆرجار یەکێک لەم کورتەڕێگایانە بەکاردەهێنێت. کامیان نزیکە لە بیرەکەت؟ (دەتوانیت زیاتر لە دانەیەک هەڵبژێریت).|يلجأ الدماغ القلق غالباً إلى أحد هذه الفخاخ. اختر ما ينطبق على فكرتك (واحداً أو أكثر).|An anxious or tired mind often falls into these habits. Check any that fit (optional, pick one or more).')+'</p>'+
    '<fieldset class="tht-fs">'+
      '<legend>'+t('تەڵەکانی بیرکردنەوە (CBT)|فخاخ التفكير الشائعة|Common CBT thought traps')+'</legend>'+
      '<div class="tht-traps" id="trapList"></div>'+
    '</fieldset>'+
    '<div class="tht-moves">'+
      '<button type="button" class="tht-btn go" id="next1">'+t('هەنگاوی ٣: پشکنینی کامێرا و هاوڕێ ←|الخطوة ٣: فحص الكاميرا والصديق ←|Step 3: Camera & Friend Check →')+'</button>'+
      '<button type="button" class="tht-btn" id="back1">'+t('گەڕانەوە|رجوع|Back')+'</button>'+
    '</div>';

  const list=box.querySelector('#trapList');
  TRAPS.forEach(([id,name,desc])=>{
    const row=document.createElement('div');row.className='tht-trap';
    const inp=document.createElement('input');inp.type='checkbox';inp.id='tr-'+id;inp.checked=st.traps.includes(id);
    inp.onchange=()=>{
      if(inp.checked){if(!st.traps.includes(id))st.traps.push(id)}
      else st.traps=st.traps.filter(x=>x!==id);
    };
    const lbl=document.createElement('label');lbl.htmlFor='tr-'+id;
    lbl.innerHTML='<b>'+esc(t(name))+'</b><span>'+esc(t(desc))+'</span>';
    row.append(inp,lbl);list.append(row);
  });

  box.querySelector('#next1').onclick=()=>goStep(2);
  box.querySelector('#back1').onclick=()=>goStep(0);
}

/* STEP 2: Camera Fact Check + Compassionate Friend Perspective */
function renderStep2(box){
  box.innerHTML=
    '<div class="tht-quote-box"><small>'+t('بیرەکەی تۆ|فكرتك|Your thought')+'</small>«'+esc(st.thought)+'»</div>'+
    '<h2 id="stepTitle" tabindex="-1">'+t('هەنگاوی ٣: دوو پرسیاری هێمنکەرەوە|الخطوة ٣: سؤالان لإعادة التوازن|Step 3: Two grounding questions')+'</h2>'+
    '<p class="tht-lead">'+t('پێویست ناکات وەڵامی درێژ بنووسیت — تەنها یەک دێڕی کورت بۆ جیاکردنەوەی ڕووداو لە خەیاڵ.|لا داعي لإجابات طويلة — سطر واحد يكفي للفصل بين الحقيقة والتوقع.|Short one-line answers are plenty — just enough to separate raw facts from anxious predictions.')+'</p>'+
    '<div class="tht-field">'+
      '<label for="inCam">📷 '+t('پشکنینی کامێرا: ئەگەر کامێرایەک تۆماری بکردایە، کام بەشی ١٠٠٪ ڕاستیی سەلمێنراوە (بێ خوێندنەوەی مێشک و پێشبینی)؟|فحص الكاميرا: لو سجّلت كاميرا الموقف، ما الحقيقة المثبتة ١٠٠٪ دون تفسير أو توقّع؟|Camera Check: What would a video camera record as 100% indisputable fact (without guesses about the future or others’ minds)?')+'</label>'+
      '<textarea id="inCam" rows="2" maxlength="400" dir="auto"></textarea>'+
    '</div>'+
    '<div class="tht-field">'+
      '<label for="inFriend">🤝 '+t('چاوی هاوڕێ: ئەگەر نزیکترین هاوڕێکەت هەمان ئەم بیرەی هەبووایە، بە میهرەبانی چیت پێ دەگوت؟|عين الصديق: لو قال لك أعزّ أصدقائك هذه الفكرة نفسها، بماذا كنت ستجيبه بلطف؟|Friend Check: If your closest friend came to you with this exact thought, what would you gently tell them?')+'</label>'+
      '<textarea id="inFriend" rows="2" maxlength="400" dir="auto"></textarea>'+
    '</div>'+
    '<div class="tht-moves">'+
      '<button type="button" class="tht-btn go" id="next2">'+t('هەنگاوی ٤: داڕشتنەوەی بیرە نوێیەکە ←|الخطوة ٤: صياغة الفكرة المتوازنة ←|Step 4: Write my balanced thought →')+'</button>'+
      '<button type="button" class="tht-btn" id="back2">'+t('گەڕانەوە|رجوع|Back')+'</button>'+
    '</div>';

  const cam=box.querySelector('#inCam'),fr=box.querySelector('#inFriend');
  cam.value=st.cameraFact;
  cam.placeholder=t('بۆ نموونە: «تەنها نامەیەکم ناردووە و هێشتا وەڵام نەهاتووە.»|مثال: «أرسلت رسالة ولم يصل رد بعد؛ هذا كل ما حدث فعلاً.»|e.g. “I sent a message and haven’t received a reply yet. That’s the only proven fact.”');
  fr.value=st.friendWords;
  fr.placeholder=t('بۆ نموونە: «ئەوەندە لە خۆت توند مەبە، تۆ هەوڵی خۆت داوە و هێشتا دەرفەت ماوە.»|مثال: «لا تقسُ على نفسك، لقد بذلت جهدك وما زال أمامك وقت.»|e.g. “Don’t be so harsh on yourself — one hard moment doesn’t erase everything you’ve done.”');
  cam.oninput=()=>{st.cameraFact=cam.value};
  fr.oninput=()=>{st.friendWords=fr.value};

  box.querySelector('#next2').onclick=()=>goStep(3);
  box.querySelector('#back2').onclick=()=>goStep(1);
}

/* STEP 3: Balanced Reframe + Intensity Re-check + Opt-in Journal Save */
function renderStep3(box){
  const trapLabels=TRAPS.filter(x=>st.traps.includes(x[0])).map(x=>t(x[1]));
  const drop=st.beforePct-st.afterPct;

  box.innerHTML=
    '<h2 id="stepTitle" tabindex="-1">'+t('هەنگاوی ٤: بیرە هاوسەنگ و واقعیترەکەم|الخطوة ٤: فكرتي الأكثر توازناً وواقعية|Step 4: My calmer, more balanced thought')+'</h2>'+
    '<p class="tht-lead">'+t('مەبەست درۆکردن لەگەڵ خۆت نییە («هەموو شتێک نایابە!») — بەڵکو ڕستەیەکی ڕاستگۆ، دادپەروەرانە و هێمنترە کە یارمەتیت بدات هەنگاوێکی بچووک بنێیت.|الهدف ليس الإيجابية الزائفة، بل جملة صادقة وعادلة تساعدك على الهدوء واتخاذ خطوة صغيرة.|The goal isn’t fake positivity (“Everything is amazing!”) — just a fair, honest sentence your nervous system can actually believe.')+'</p>'+
    '<div class="tht-samples" id="starterChips"></div>'+
    '<div class="tht-field">'+
      '<label for="inReframe">'+t('بیرە هاوسەنگەکەم|فكرتي المتوازنة الجديدة|My balanced reframe')+'</label>'+
      '<textarea id="inReframe" rows="3" maxlength="500" dir="auto"></textarea>'+
    '</div>'+
    '<fieldset class="tht-fs">'+
      '<legend>'+t('ئێستا کە بەم شێوەیە سەیری دەکەیت، توندیی هەستەکەت چەندە؟|الآن بعد إعادة النظر، كم أصبحت شدّة الشعور؟|Reading your new thought, how strong is the distressing feeling now?')+'</legend>'+
      '<div class="tht-slider-row">'+
        '<input type="range" id="inAfter" min="0" max="100" step="5" value="'+st.afterPct+'">'+
        '<span class="tht-pct" id="afterVal">'+st.afterPct+'%</span>'+
      '</div>'+
    '</fieldset>'+

    '<div id="summaryBox"></div>'+

    '<div class="tht-moves">'+
      '<button type="button" class="tht-btn go" id="btnSaveJournal" '+(st.savedJournal?'disabled':'')+'>'+(st.savedJournal?'✓ '+t('لە ڕۆژنامچە پاشەکەوت کرا|حُفظ في اليوميات|Saved to Journal'):'📓 '+t('لە ڕۆژنامچەکەم پاشەکەوتی بکە|احفظ في يومياتي|Save to my Agaii Journal'))+'</button>'+
      '<button type="button" class="tht-btn" id="btnCopyReframe">📋 '+t('کۆپیکردنی کارتەکەم|نسخ البطاقة|Copy reframe')+'</button>'+
      '<button type="button" class="tht-btn" id="back3">'+t('گەڕانەوە|رجوع|Back')+'</button>'+
      '<button type="button" class="tht-btn" id="btnRestart">'+t('بیرێکی نوێ|فكرة جديدة|Start a new thought')+'</button>'+
    '</div>'+
    '<p class="tht-status" id="thtMsg" role="status"></p>';

  const rf=box.querySelector('#inReframe');
  if(!st.reframe&&st.friendWords.trim())st.reframe=st.friendWords.trim();
  rf.value=st.reframe;
  rf.placeholder=t('بۆ نموونە: «ئەمە بارودۆخێکی ناخۆشە، بەڵام تەنها یەک وێستگەیە و دەتوانم هەنگاو بە هەنگاو چارەسەری بکەم.»|مثال: «هذا الموقف صعب، لكنه ليس نهاية الطريق ويمكنني التعامل معه خطوة بخطوة.»|e.g. “This feels stressful, and I don’t have to solve everything tonight — I can take one small step tomorrow.”');

  const sBox=box.querySelector('#starterChips');
  STARTERS.forEach(s=>{
    const txt=t(s);
    const b=document.createElement('button');b.type='button';b.className='tht-chip';
    b.textContent='+ '+txt.slice(0,34)+'…';
    b.onclick=()=>{
      st.reframe=txt.replace(/…$/,' ');
      rf.value=st.reframe;rf.focus();
      drawComparison();
    };
    sBox.append(b);
  });

  function drawComparison(){
    const diff=st.beforePct-st.afterPct;
    const badge=diff>0
      ? '<span class="tht-shift">🍃 '+t('فشارەکەت دابەزی بە بڕی |انخفضت شدّة الشعور بمقدار |Intensity dropped by ')+diff+'% ('+st.beforePct+'% → '+st.afterPct+'%)</span>'
      : '<span class="tht-shift">'+st.beforePct+'% → '+st.afterPct+'%</span>';
    box.querySelector('#summaryBox').innerHTML=
      badge+
      '<div class="tht-compare">'+
        '<div class="tht-box-before">'+
          '<small><b>'+t('پێشتر · بیرە خۆکارەکە|قبل · الفكرة التلقائية|Before · Automatic thought')+' ('+st.beforePct+'%)</b></small>'+
          '<p style="margin:6px 0 0">«'+esc(st.thought)+'»</p>'+
          (trapLabels.length?'<small style="display:block;margin-top:8px;color:var(--primary)">'+t('تەڵەکان|الفخاخ|Traps')+': '+esc(trapLabels.join(' · '))+'</small>':'')+
        '</div>'+
        '<div class="tht-box-after">'+
          '<small><b>'+t('ئێستا · بیرە هاوسەنگەکە|الآن · الفكرة المتوازنة|After · Balanced thought')+' ('+st.afterPct+'%)</b></small>'+
          '<p style="margin:6px 0 0">'+(st.reframe.trim()?'«'+esc(st.reframe.trim())+'»':'<em>'+t('(لە خانەکەی سەرەوە بینووسە)|(اكتبها في الحقل أعلاه)|(Write your balanced sentence above)')+'</em>')+'</p>'+
        '</div>'+
      '</div>';
  }
  drawComparison();

  rf.oninput=()=>{st.reframe=rf.value;drawComparison()};
  const rng=box.querySelector('#inAfter');
  rng.oninput=()=>{st.afterPct=Number(rng.value);box.querySelector('#afterVal').textContent=st.afterPct+'%';drawComparison()};

  box.querySelector('#btnSaveJournal').onclick=()=>{
    if(!st.reframe.trim()){
      box.querySelector('#thtMsg').textContent=t('سەرەتا ڕستە هاوسەنگەکەت لە سەرەوە بنووسە.|اكتب فكرتك المتوازنة أعلاه أولاً.|Write your balanced sentence above first.');
      rf.focus();return;
    }
    try{
      const all=JSON.parse(localStorage.getItem(JOURNAL_KEY)||'[]');
      const list=Array.isArray(all)?all:[];
      let id=Date.now();while(list.some(e=>e?.id===id))id++;
      const noteText=
        '[CBT '+st.beforePct+'% → '+st.afterPct+'%]\n'+
        t('بیرە خۆکارەکە|الفكرة التلقائية|Thought')+': '+st.thought.trim()+'\n'+
        (trapLabels.length?t('تەڵە|الفخ|Trap')+': '+trapLabels.join('، ')+'\n':'')+
        t('بیری هاوسەنگ|الفكرة المتوازنة|Balanced reframe')+': '+st.reframe.trim();
      const moodCode=FEELINGS[st.feelingIdx]?.[1]??2;
      list.unshift({id,mood:moodCode,note:noteText,sleep:null,stress:Math.round(st.afterPct/10)});
      localStorage.setItem(JOURNAL_KEY,JSON.stringify(list));
      st.savedJournal=true;
      renderStep3(box);
      box.querySelector('#thtMsg').textContent='✓ '+t('لە ڕۆژنامچەکەت پاشەکەوت کرا (لەم وێبگەڕەدا).|تم الحفظ في يومياتك على هذا المتصفح.|Saved privately to your Agaii journal in this browser.');
    }catch{
      box.querySelector('#thtMsg').textContent=t('نەتوانرا لە بیرگەی وێبگەڕ پاشەکەوت بکرێت.|تعذّر الحفظ في المتصفح.|Browser storage is unavailable.');
    }
  };

  box.querySelector('#btnCopyReframe').onclick=async()=>{
    const cardTxt=
      t('پشکنینی بیر (CBT) · ئاگایی|مراجعة فكرة (CBT) · Agaii|CBT Thought Reframe · Agaii')+'\n'+
      '• '+t('پێشتر|قبل|Before')+' ('+st.beforePct+'%): '+st.thought.trim()+'\n'+
      (trapLabels.length?'• '+t('تەڵەی بیرکردنەوە|فخ التفكير|Trap')+': '+trapLabels.join(' · ')+'\n':'')+
      (st.cameraFact.trim()?'• '+t('ڕاستیی کامێرا|حقيقة الكاميرا|Camera fact')+': '+st.cameraFact.trim()+'\n':'')+
      '• '+t('بیری هاوسەنگ|الفكرة المتوازنة|Balanced thought')+' ('+st.afterPct+'%): '+(st.reframe.trim()||'—');
    try{
      await navigator.clipboard.writeText(cardTxt);
      box.querySelector('#thtMsg').textContent='✓ '+t('کۆپی کرا!|تم النسخ!|Copied to clipboard!');
    }catch{
      box.querySelector('#thtMsg').textContent=t('کۆپی بەردەست نییە لەم وێبگەڕەدا.|النسخ غير متاح هنا.|Clipboard copy unavailable.');
    }
  };

  box.querySelector('#back3').onclick=()=>goStep(2);
  box.querySelector('#btnRestart').onclick=()=>{st=freshState();goStep(0)};
}

render();
})();
