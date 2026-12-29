(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],STORE_KEY='agaii.visit.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const homeUrl=()=>['./','ar.html','en.html'][i];
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

/* Clinically mapped symptom groups: [id, Kurdish, Arabic, Everyday English, Clinical English for Physician] */
const SYMPTOM_GROUPS=[
  ['mood','مەزاج و وزە|المزاج والطاقة|Mood & Energy',[
    ['low_mood','دڵتەنگی یان قورسیی بەردەوام زۆربەی ڕۆژ|حزن أو ضيق مستمر معظم اليوم|Persistent sadness or low mood','Persistent depressed mood most of the day'],
    ['anhedonia','نەمان یان کەمبوونەوەی چێژ لە شتەکان|فقدان المتعة والاهتمام بالأنشطة|Loss of interest or pleasure in usual activities','Anhedonia / markedly diminished interest or pleasure'],
    ['fatigue','ماندووبوونی زۆر و نەمانی وزە|إرهاق مستمر ونفاد الطاقة|Constant fatigue or low energy','Fatigue / anergia nearly every day'],
    ['hopeless','هەستی بێهیوایی یان خۆتاوانبارکردنی زۆر|شعور باليأس أو لوم الذات الشديد|Feelings of hopelessness or excessive self-blame','Hopelessness or excessive/inappropriate guilt'],
    ['irritable','زوو تووڕەبوون یان بێئارامی|سرعة الغضب أو التهيّج|Increased irritability or frustration','Heightened irritability / low frustration tolerance']
  ]],
  ['anxiety','نیگەرانی و نیشانەی جەستەیی|القلق وأعراض الجسد|Anxiety & Body Signs',[
    ['worry','بیرکردنەوەی زۆر و نیگەرانی کە کۆنترۆڵ ناکرێت|تفكير مفرط وقلق يصعب إيقافه|Excessive, hard-to-control worry','Excessive, difficult-to-control generalized worry'],
    ['panic','لێدانی خێرای دڵ، هەناسەتەنگی یان لەرزینی لەناکاو|نوبات خفقان وضيق نفس أو رجفة مفاجئة|Sudden racing heart, shortness of breath, or trembling','Episodic palpitations, dyspnea, or tremor (panic-like surges)'],
    ['social_fear','ترسی زۆر لە شوێنی قەرەباڵغ یان حوکمی خەڵک|خوف شديد من الزحام أو حكم الناس|Avoiding crowds or social situations due to fear','Social or agoraphobic avoidance'],
    ['somatic','گرژیی ماسولکە، گەدەئێشە یان ژانەسەری فشار|تشنّج العضلات أو ألم المعدة والصداع مع التوتر|Muscle tension, stomach discomfort, or stress headaches','Somatic tension symptoms (myalgia, GI distress, tension headaches)']
  ]],
  ['sleep','خەو و خواردن|النوم والشهية|Sleep & Appetite',[
    ['onset_insomnia','درەنگ خەولێکەوتن بەهۆی پڕبیریی شەوانە|صعوبة الدخول في النوم بسبب كثرة التفكير|Difficulty falling asleep at night','Sleep-onset insomnia'],
    ['maint_insomnia','بێداربوونەوەی زۆر لە شەودا یان خەونی ناخۆش|تقطّع النوم المتكرر أو كوابيس مزعجة|Waking repeatedly at night or distressing nightmares','Sleep-maintenance insomnia / recurrent nightmares'],
    ['hypersomnia','خەوتنی زۆر زیاتر لە جاران بەڵام هەر بە ماندوویی|النوم لساعات طويلة مع بقاء التعب|Sleeping much more than usual yet waking tired','Hypersomnia / non-restorative sleep'],
    ['appetite','گۆڕانی بەرچاو لە ئارەزووی خواردن یان کێش|تغيّر واضح في الشهية أو الوزن|Noticeable decrease or increase in appetite/weight','Significant appetite or weight change']
  ]],
  ['focus','سەرنج و بیرە دووبارەکان|التركيز والأفكار المتكررة|Focus & Repetitive Thoughts',[
    ['concentration','تێکچوونی سەرنج، لەبیرچوونەوە یان قورسیی بڕیاردان|ضعف التركيز والنسيان أو صعوبة اتخاذ القرار|Trouble concentrating, forgetfulness, or indecisiveness','Impaired concentration, working memory, or decisiveness'],
    ['intrusive','بیری ناخوازیاری دووبارە یان کرداری پشکنینی ناچاری|أفكار اقتحامية متكررة أو فحص وطقوس قهرية|Unwanted repetitive thoughts or repeated checking/washing','Intrusive ego-dystonic thoughts or compulsive checking/rituals'],
    ['trauma_mem','گەڕانەوەی بیرەوەریی ڕووداوێکی ترسناک یان ڕاچڵەکین|استرجاع ذكريات حادث مؤلم أو التيقّظ الدائم|Flashbacks/memories of a traumatic event or feeling constantly on guard','Trauma re-experiencing or hypervigilance']
  ]]
];

const DURATIONS=[
  ['lt2w','کەمتر لە ٢ هەفتە|أقل من أسبوعين|Less than 2 weeks','Less than 2 weeks'],
  ['2to4w','٢ بۆ ٤ هەفتە|من ٢ إلى ٤ أسابيع|2 to 4 weeks','2–4 weeks'],
  ['1to6m','١ بۆ ٦ مانگ|من ١ إلى ٦ أشهر|1 to 6 months','1–6 months'],
  ['gt6m','زیاتر لە ٦ مانگ|أكثر من ٦ أشهر|More than 6 months','More than 6 months (chronic / persistent)']
];

const IMPACTS=[
  ['imp_work','خوێندن یان کارکردن|الدراسة أو العمل|Work or academic study','Occupational / academic functioning'],
  ['imp_sleep','خەو و پشووی ڕۆژانە|النوم والراحة اليومية|Sleep & daily energy','Sleep & daytime restoration'],
  ['imp_family','پەیوەندی لەگەڵ خێزان و هاوڕێ|العلاقة مع الأسرة والأصدقاء|Family & social relationships','Interpersonal & family relationships'],
  ['imp_out','چوونە دەرەوە لە ماڵ|الخروج من المنزل|Leaving home / errands','Mobility & leaving home'],
  ['imp_self','گرنگیدان بە خۆم و ئەرکی ڕۆژانە|العناية بالنفس والمهام اليومية|Basic self-care & daily chores','Activities of daily living / self-care']
];

const SLEEP_OPTS=[
  ['','هەڵبژێرە (ئارەزوومەندانە)|اختر (اختياري)|Select (optional)','Not specified'],
  ['lt5','کەمتر لە ٥ کاتژمێر لە شەوێکدا|أقل من ٥ ساعات ليلاً|Under 5 hours / night','< 5 hours/night'],
  ['5to6','٥ بۆ ٦ کاتژمێر (پچڕپچڕ)|٥ إلى ٦ ساعات (متقطّع)|5–6 hours (fragmented)','5–6 hours/night (fragmented)'],
  ['7to8','٧ بۆ ٨ کاتژمێر|٧ إلى ٨ ساعات|7–8 hours / night','7–8 hours/night'],
  ['gt9','زیاتر لە ٩ کاتژمێر|أكثر من ٩ ساعات|Over 9 hours / night','> 9 hours/night']
];

const PREV_OPTS=[
  ['first','یەکەم جارمە سەردانی پسپۆڕی دەروونی بکەم|هذه أول زيارة لي لمختص نفسي|First mental health consultation','First mental health consultation'],
  ['followup','پێشتر سەردانم کردووە / چارەسەرم وەرگرتووە|سبق أن راجعت مختصاً أو تلقيت علاجاً|Previous mental health visit or treatment','History of prior psychiatric/psychological consultation']
];

const QUESTIONS=[
  ['q_diag','تێگەیشتنی سەرەتاییت چییە بۆ دۆخەکەم؟|ما هو تقييمك الأولي لحالتي؟|What is your initial impression of what I’m experiencing?','What is your initial clinical impression?'],
  ['q_options','ئایا پێویستم بە گفتوگۆی دەروونی (CBT)، دەرمان، یان گۆڕینی شێوازی ژیانە؟|هل أحتاج إلى علاج بالكلام (CBT)، أم دواء، أم تغييرات يومية؟|Would you recommend talk therapy (CBT), medication, lifestyle steps, or a combination?','What treatment options fit best (CBT/psychotherapy, medication, or lifestyle adjustments)?'],
  ['q_meds','ئەگەر دەرمان پێویست بوو: کەی سوودەکەی دەردەکەوێت و چ کاریگەرییەکی لاوەکی هەیە؟|إذا وُصف دواء: متى يبدأ التحسن وما الآثار الجانبية المحتملة؟|If medication is prescribed: how long until it helps and what side effects should I expect?','If medication is indicated, what is the expected onset timeline and key side effects?'],
  ['q_next','لە نێوان ئەم سەردانە و سەردانی داهاتوودا لە ماڵەوە چی بکەم باشە؟|ما الذي تنصحني بفعله في البيت حتى الموعد القادم؟|What practical step can I focus on at home before our next follow-up?','What practical self-care step should I focus on before follow-up, and when should I return?']
];

function emptyState(){
  return {
    reason:'',
    symptoms:[],
    duration:'2to4w',
    impacts:[],
    sleep:'',
    prev:'first',
    meds:'',
    questions:['q_diag','q_options'],
    customQ:'',
    journalSummary:null,
    remember:false
  };
}

let state=emptyState();
try{
  const saved=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
  if(saved&&typeof saved==='object'){
    state={...emptyState(),...saved,remember:true};
  }
}catch{}

function saveDraft(){
  try{
    if(state.remember)localStorage.setItem(STORE_KEY,JSON.stringify(state));
    else localStorage.removeItem(STORE_KEY);
  }catch{}
}

function importFromJournal(){
  try{
    const entries=JSON.parse(localStorage.getItem('agaii.journal.v1')||'[]');
    if(!Array.isArray(entries)||!entries.length){
      $('visImportMsg').textContent=t('هیچ تۆمارێک لە ڕۆژنامچەی ئەم وێبگەڕەدا نەدۆزرایەوە.|لا توجد سجلات محفوظة في يوميات هذا المتصفح.|No saved journal entries found in this browser.');
      return;
    }
    const cutoff=Date.now()-28*86400000;
    const recent=entries.filter(e=>e&&Number.isSafeInteger(e.id)&&e.id>=cutoff);
    if(!recent.length){
      $('visImportMsg').textContent=t('لە ٢٨ ڕۆژی ڕابردوودا تۆماری نوێ نییە.|لا توجد سجلات خلال آخر ٢٨ يوماً.|No journal entries in the last 28 days.');
      return;
    }
    const moodNames=[
      ['دڵخۆش','سعيد','Happy'],
      ['دڵتەنگ','حزين','Sad'],
      ['نیگەران','قلق','Worried'],
      ['تووڕە','غاضب','Angry'],
      ['ماندوو','متعب','Tired'],
      ['تەنیا','وحيد','Lonely'],
      ['پڕبیر','مشغول البال','Preoccupied']
    ];
    const counts={};
    let sleepSum=0,sleepN=0,stressSum=0,stressN=0;
    recent.forEach(e=>{
      if(Number.isInteger(e.mood)&&moodNames[e.mood])counts[e.mood]=(counts[e.mood]||0)+1;
      if(Number.isFinite(e.sleep)){sleepSum+=e.sleep;sleepN++}
      if(Number.isFinite(e.stress)){stressSum+=e.stress;stressN++}
    });
    const topMoods=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([m,c])=>({m:Number(m),c,names:moodNames[Number(m)]}));
    state.journalSummary={
      count:recent.length,
      topMoods,
      avgSleep:sleepN?(sleepSum/sleepN).toFixed(1):null,
      avgStress:stressN?(stressSum/stressN).toFixed(1):null
    };
    saveDraft();
    renderSheet();
    $('visImportMsg').textContent=t('✓ پوختەی ٢٨ ڕۆژ لە ڕۆژنامچەکەتەوە زیاد کرا.|✓ أُضيف ملخص ٢٨ يوماً من يومياتك.|✓ Added 28-day summary from your journal.');
  }catch{
    $('visImportMsg').textContent=t('نەتوانرا ڕۆژنامچە بخوێنرێتەوە.|تعذّرت قراءة اليوميات.|Could not read journal data.');
  }
}

function readFormIntoState(){
  state.reason=$('visReason').value.trim();
  state.sleep=$('visSleep').value;
  state.prev=$('visPrev').value;
  state.meds=$('visMeds').value.trim();
  state.customQ=$('visCustomQ').value.trim();
  state.remember=$('visRemember').checked;
  state.symptoms=[...document.querySelectorAll('input[name="sym"]:checked')].map(x=>x.value);
  const dur=document.querySelector('input[name="dur"]:checked');
  if(dur)state.duration=dur.value;
  state.impacts=[...document.querySelectorAll('input[name="imp"]:checked')].map(x=>x.value);
  state.questions=[...document.querySelectorAll('input[name="q"]:checked')].map(x=>x.value);
  saveDraft();
}

function getSelectedSymptoms(){
  const list=[];
  SYMPTOM_GROUPS.forEach(([,gLabel,items])=>{
    items.forEach(([id,tri,clinEn])=>{
      if(state.symptoms.includes(id))list.push({id,local:t(tri),ckb:tri.split('|')[0],ar:tri.split('|')[1],en:clinEn,group:gLabel});
    });
  });
  return list;
}

/* Lines from the self-check (check.js), kept for this tab only and shown until the visitor removes them */
let checkLines=[];
try{const c=JSON.parse(sessionStorage.getItem('agaii.check.now')||'null');if(Array.isArray(c))checkLines=c.filter(x=>typeof x==='string').slice(0,12)}catch{}

function buildPlainText(){
  const syms=getSelectedSymptoms();
  const dur=DURATIONS.find(d=>d[0]===state.duration)||DURATIONS[1];
  const imps=IMPACTS.filter(x=>state.impacts.includes(x[0]));
  const slp=SLEEP_OPTS.find(x=>x[0]===state.sleep)||SLEEP_OPTS[0];
  const prv=PREV_OPTS.find(x=>x[0]===state.prev)||PREV_OPTS[0];
  const qs=QUESTIONS.filter(x=>state.questions.includes(x[0]));
  const dt=new Date().toISOString().slice(0,10);

  const lines=[
    '=== AGAII BILINGUAL DOCTOR VISIT SUMMARY ('+dt+') ===',
    '',
    '[CLINICAL SUMMARY — ENGLISH FOR CLINICIAN]',
    '• Consultation context: '+prv[2],
    '• Symptom duration: '+dur[2],
    state.reason?'• Patient’s chief concern (own words): '+state.reason:null,
    checkLines.length?'• Self-check (Agaii):':null,
    ...checkLines.map(x=>'  - '+x),
    '• Reported symptoms ('+syms.length+'):',
    ...(syms.length?syms.map(s=>'  - '+s.en):['  - None checked yet']),
    imps.length?'• Functional impact: '+imps.map(x=>x[2]).join('; '):null,
    state.sleep?'• Reported sleep duration: '+slp[2]:null,
    state.meds?'• Current medications / medical conditions: '+state.meds:null,
    state.journalSummary?'• 28-day self-tracking (Agaii): '+state.journalSummary.count+' entries'+(state.journalSummary.avgSleep?', avg sleep '+state.journalSummary.avgSleep+'h':'')+(state.journalSummary.avgStress?', avg stress '+state.journalSummary.avgStress+'/10':''):null,
    (qs.length||state.customQ)?'• Patient’s questions for today:':null,
    ...qs.map(q=>'  - '+q[2]),
    state.customQ?'  - '+state.customQ:null,
    '',
    '['+t('پوختەی نەخۆش بە کوردی|ملخص المريض بالعربية|PATIENT COPY')+']',
    state.reason?'• '+t('هۆکاری سەرەکی|السبب الرئيسي|Main concern')+': '+state.reason:null,
    '• '+t('ماوەی نیشانەکان|مدة الأعراض|Duration')+': '+t(dur[1]),
    '• '+t('نیشانە دیاریکراوەکان|الأعراض المحددة|Selected symptoms')+':',
    ...(syms.length?syms.map(s=>'  - '+s.local):['  - '+t('هیچ نیشانەیەک هەڵنەبژێردراوە|لم تُحدّد أعراض بعد|None selected yet')]),
    (qs.length||state.customQ)?'• '+t('پرسیارەکانم بۆ پزیشک|أسئلتي للطبيب|My questions')+':':null,
    ...qs.map(q=>'  - '+t(q[1])),
    state.customQ?'  - '+state.customQ:null,
    '',
    'Generated privately offline on Agaii · https://ahmed0sattar.github.io/Agaii/visit.html'
  ];
  return lines.filter(x=>x!==null).join('\n');
}

function renderSheet(){
  const syms=getSelectedSymptoms();
  const dur=DURATIONS.find(d=>d[0]===state.duration)||DURATIONS[1];
  const imps=IMPACTS.filter(x=>state.impacts.includes(x[0]));
  const slp=SLEEP_OPTS.find(x=>x[0]===state.sleep)||SLEEP_OPTS[0];
  const prv=PREV_OPTS.find(x=>x[0]===state.prev)||PREV_OPTS[0];
  const qs=QUESTIONS.filter(x=>state.questions.includes(x[0]));
  const dt=new Date().toLocaleDateString(['ckb-IQ','ar-IQ','en-GB'][i],{year:'numeric',month:'short',day:'numeric'});
  const dtEn=new Date().toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric'});

  const localLang=i===1?'ar':'ckb';
  const localTitle=i===1?'ملخصي للزيارة (بالعربية)':'پوختەی من بۆ دیدارەکە (بە کوردی)';

  let jLocal='',jEn='';
  if(state.journalSummary){
    const js=state.journalSummary;
    const mLoc=js.topMoods.map(x=>x.names[i===1?1:0]+' ('+x.c+')').join('، ');
    const mEn=js.topMoods.map(x=>x.names[2]+' ('+x.c+')').join(', ');
    jLocal='<h5>'+t('پوختەی ٢٨ ڕۆژی ڕۆژنامچە|ملخص يوميات ٢٨ يوماً|28-Day Log')+'</h5><p>'+js.count+' '+t('تۆمار|سجل|entries')+(mLoc?' · '+mLoc:'')+(js.avgSleep?' · '+t('خەو|النوم|Sleep')+' '+js.avgSleep+'h':'')+(js.avgStress?' · '+t('فشار|التوتر|Stress')+' '+js.avgStress+'/10':'')+'</p>';
    jEn='<h5>28-Day Self-Tracking Log</h5><p>'+js.count+' entries'+(mEn?' · Frequent moods: '+mEn:'')+(js.avgSleep?' · Avg sleep: '+js.avgSleep+' h/night':'')+(js.avgStress?' · Avg stress: '+js.avgStress+'/10':'')+'</p>';
  }

  $('visSheet').innerHTML=
    '<button type="button" class="vis-btn go vis-exit-doc" id="btnExitDoc">← '+t('گەڕانەوە بۆ دەستکاری|العودة للتعديل|Back to editing')+'</button>'+
    '<div class="vis-sheet-top">'+
      '<div>'+
        '<h3>'+t('پەڕەی دووزمانەی دیداری پزیشک · ئاگایی|ملخص الزيارة ثنائي اللغة · Agaii|Bilingual Clinical Visit Handout · Agaii')+'</h3>'+
        '<small>'+t('نەخۆش بە زمانی خۆی دەیخوێنێتەوە · پزیشک بە ئینگلیزیی پزیشکی دەیخوێنێتەوە|نسخة المريض بلغته + ملخص سريري بالإنجليزية للطبيب|Patient copy + Clinical English summary side-by-side for the physician')+'</small>'+
      '</div>'+
      '<small dir="ltr">'+esc(dtEn)+' · '+esc(dt)+'</small>'+
    '</div>'+
    '<div class="vis-bilingual">'+
      '<div class="vis-col" lang="'+(i===2?'ckb':localLang)+'" dir="rtl">'+
        '<h4>'+(i===2?'پوختەی نەخۆش (بە کوردی)':localTitle)+'</h4>'+
        '<h5>'+(i===1?'السبب الرئيسي للزيارة':'هۆکاری سەرەکیی سەردان')+'</h5>'+
        '<p>'+(state.reason?esc(state.reason):(i===1?'(لم يُكتب نص بعد — اختر الأعراض أو اكتب سبب الزيارة أعلاه)':'(هێشتا نەنووسراوە — دەتوانیت لە سەرەوە بینووسیت یان نیشانەکان هەڵبژێریت)'))+'</p>'+
        '<h5>'+(i===1?'المدة والخلفية':'ماوە و پێشینە')+'</h5>'+
        '<p>'+esc(dur[1].split('|')[i===1?1:0])+' · '+esc(prv[1].split('|')[i===1?1:0])+(state.sleep?' · '+esc(slp[1].split('|')[i===1?1:0]):'')+'</p>'+
        '<h5>'+(i===1?'الأعراض المحددة':'نیشانە دیاریکراوەکان')+' ('+syms.length+')</h5>'+
        (syms.length?'<ul>'+syms.map(s=>'<li>'+esc(i===1?s.ar:s.ckb)+'</li>').join('')+'</ul>':'<p>'+(i===1?'لم تُحدّد أعراض بعد.':'هێشتا هیچ نیشانەیەک دیاری نەکراوە.')+'</p>')+
        (imps.length?'<h5>'+(i===1?'التأثير على الحياة اليومية':'کاریگەری لەسەر ژیانی ڕۆژانە')+'</h5><p>'+imps.map(x=>esc(x[1].split('|')[i===1?1:0])).join('، ')+'</p>':'')+
        (state.meds?'<h5>'+(i===1?'الأدوية أو الحالات الصحية':'دەرمان یان نەخۆشیی تر')+'</h5><p>'+esc(state.meds)+'</p>':'')+
        (checkLines.length?'<h5>'+(i===1?'الفحص الذاتي':'خۆپشکنین')+'</h5><p>'+(i===1?'أُضيفت إجاباتك عن المزاج والقلق والنوم إلى قسم الطبيب.':'وەڵامەکانت لەسەر مەزاج، نیگەرانی و خەو بۆ بەشی پزیشک زیاد کراون.')+'</p>':'')+
        jLocal+
        ((qs.length||state.customQ)?'<h5>'+(i===1?'أسئلتي للطبيب':'پرسیارەکانم بۆ پزیشک')+'</h5><ul>'+qs.map(q=>'<li>'+esc(q[1].split('|')[i===1?1:0])+'</li>').join('')+(state.customQ?'<li>'+esc(state.customQ)+'</li>':'')+'</ul>':'')+
      '</div>'+

      '<div class="vis-col" lang="en" dir="ltr">'+
        '<h4>Clinical Summary (For Physician / Therapist)</h4>'+
        '<h5>Chief Concern (Patient’s Words)</h5>'+
        '<p dir="auto">'+(state.reason?esc(state.reason):'<em>Not entered in free text — see symptom checklist below.</em>')+'</p>'+
        '<h5>Onset, Duration & Context</h5>'+
        '<p><b>Duration:</b> '+esc(dur[2])+'<br><b>History:</b> '+esc(prv[2])+(state.sleep?'<br><b>Sleep:</b> '+esc(slp[2]):'')+'</p>'+
        (checkLines.length?'<h5>Self-Check (PHQ-9, GAD-7, Sleep)</h5><ul>'+checkLines.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
        '<h5>Self-Reported Symptoms ('+syms.length+')</h5>'+
        (syms.length?'<ul>'+syms.map(s=>'<li>'+esc(s.en)+'</li>').join('')+'</ul>':'<p><em>No checklist items selected yet.</em></p>')+
        (imps.length?'<h5>Functional Impairment</h5><p>'+imps.map(x=>esc(x[2])).join(' · ')+'</p>':'')+
        (state.meds?'<h5>Current Medications / Medical Conditions</h5><p dir="auto">'+esc(state.meds)+'</p>':'')+
        jEn+
        ((qs.length||state.customQ)?'<h5>Patient’s Questions for Today’s Visit</h5><ul>'+qs.map(q=>'<li>'+esc(q[2])+'</li>').join('')+(state.customQ?'<li dir="auto">'+esc(state.customQ)+'</li>':'')+'</ul>':'')+
      '</div>'+
    '</div>'+
    '<div class="vis-sheet-foot">'+
      '<span>'+t('ئەم پەڕەیە نەخۆش خۆی لە ئاگایی ئامادەی کردووە بۆ ئاسانکاریی گفتوگۆ لەگەڵ پزیشک (دەستنیشانکردنی پزیشکی نییە).|أعدّ المريض هذه الورقة في Agaii لتسهيل الحوار مع الطبيب (ليست تشخيصاً طبياً).|Patient-prepared intake note via Agaii to assist clinical communication (not a diagnostic instrument).')+'</span>'+
      '<span dir="ltr">agaii · ahmed0sattar.github.io/Agaii</span>'+
    '</div>';

  $('btnExitDoc').onclick=()=>{document.body.classList.remove('doctor-screen')};
}

function renderForm(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);renderForm()};
  });

  $('visTitle').textContent=t('ئامادەکاری بۆ دیداری پزیشک (کوردی ↔ ئینگلیزی)|التحضير لزيارة الطبيب (عربي ↔ إنجليزي)|Bilingual Doctor Appointment Prep (Kurdish ↔ English)');
  document.title=$('visTitle').textContent+' · Agaii';
  $('visSub').textContent=t(
    'لە ژووری پزیشکدا زۆرجار مرۆڤ بەهۆی شەرم یان پەلەپەل نیوەی نیشانە و پرسیارەکانی بیردەچێتەوە. لێرە بە کوردی دیارییان بکە؛ ئاگایی یەکسەر پەڕەیەکی ڕوون بە کوردی و ئینگلیزیی پزیشکی دروست دەکات بۆ ئەوەی پیشانی پزیشکەکەتی بدەیت.|في العيادة ينسى الكثيرون نصف الأعراض والأسئلة بسبب التوتر. حدّدها هنا بلغتك ليُنشئ ئاگایی ملخصاً واضحاً بلغتك وبالإنجليزية الطبية لتعرضه على طبيبك.|It is easy to freeze or forget key symptoms during a short clinic visit. Check them off here in Kurdish, Arabic, or English to generate a side-by-side Kurdish + Clinical English handout for your doctor.'
  );
  $('visPriv').textContent='🔒 '+t(
    'ئەوەی لێرە دەینووسیت نانێردرێت بۆ هیچ شوێنێک. بە داخستنی پەڕەکە نامێنێتەوە، مەگەر خۆت نیشانەی پاشەکەوتکردن هەڵبژێریت.|ما تكتبه هنا لا يُرسل إلى أي مكان، ولا يبقى بعد إغلاق الصفحة ما لم تختر الحفظ بنفسك.|What you write here isn’t sent anywhere, and it doesn’t stay after you close the page unless you tick Remember below.'
  );

  $('visUrgent').innerHTML=
    '<b>'+t('ئەگەر مەترسیی دەستبەجێ هەیە:|في حال وجود خطر فوري:|If there is immediate danger:')+'</b> '+
    t(
      'ئەگەر ئێستا بیر لە زیانگەیاندن بە خۆت دەکەیتەوە یان ئازاری توندی سنگ و هەناسەتەنگیت هەیە، چاوەڕێی نۆرەی کلینیک مەکە — پەیوەندی بە <a href="tel:122" dir="ltr">122</a> (دەرەوەی کوردستان <a href="tel:911" dir="ltr">911</a>) بکە یان بچۆ نزیکترین فریاکەوتن.|إذا كانت لديك أفكار فورية لإيذاء النفس أو ألم صدر حاد، لا تنتظر موعد العيادة — اتصل بـ <a href="tel:122" dir="ltr">122</a> (خارج كوردستان <a href="tel:911" dir="ltr">911</a>) أو توجّه لأقرب طوارئ.|If you feel unsafe right now or have new chest pain/severe breathlessness, do not wait for an appointment — call <a href="tel:122" dir="ltr">122</a> (<a href="tel:911" dir="ltr">911</a> outside Kurdistan) or go to emergency care.'
    );

  $('lblReason').textContent=t('١. بە وشەی خۆت: چی وای لێکردیت بیر لە سەردانی پزیشک بکەیتەوە؟|١. بكلماتك: ما أكثر ما يدفعك لزيارة الطبيب الآن؟|1. In your own words: What brings you in today?');
  $('hintReason').textContent=t('ئارەزوومەندانەیە — یەک یان دوو ڕستەی سادە بەسە (ناوی تەواو مەنووسە ئەگەر ئامێرەکە هاوبەشە).|اختياري — جملة أو جملتان تكفيان (تجنّب كتابة اسمك الكامل على جهاز مشترك).|Optional — one or two plain sentences (omit your full name on shared devices).');
  $('visReason').placeholder=t('بۆ نموونە: ماوەی مانگێکە خەوم تێکچووە و دڵم لەناکاو خێرا لێدەدات…|مثال: منذ شهر ونومي متقطع وأشعر بخفقان مفاجئ وقلق مستمر…|e.g. For the past month I have woken up exhausted with sudden heart-racing episodes…');
  $('visReason').value=state.reason;

  let ck=$('visCheck');if(!ck){ck=document.createElement('p');ck.id='visCheck';$('visUrgent').after(ck)}
  ck.replaceChildren();const ca=document.createElement(checkLines.length?'button':'a');ca.className='vis-btn';
  if(checkLines.length){ca.type='button';ca.textContent='✕ '+t('خۆپشکنینەکە لە پەڕەی پزیشک لاببە|أزل الفحص الذاتي من ورقة الطبيب|Remove the self-check from the doctor’s page');ca.onclick=()=>{checkLines=[];try{sessionStorage.removeItem('agaii.check.now')}catch{}renderForm()}}
  else{ca.href='check.html?lang='+langs[i];ca.textContent=t('خۆپشکنینی ٤ خولەکی زیاد بکە|أضف فحصاً ذاتياً من ٤ دقائق|Add a 4-minute self-check')}
  ck.append(ca);

  $('visImportJournal').textContent='📓 '+t('هێنانی پوختەی ٢٨ ڕۆژ لە ڕۆژنامچەی ئاگایی|إدراج ملخص ٢٨ يوماً من يومياتي|Add 28-day stats from my Agaii journal');

  $('legSymptoms').textContent=t('٢. کام لەم نیشانانەت هەبووە؟|٢. أي من هذه الأعراض شعرت بها مؤخراً؟|2. Which symptoms have you noticed recently?');
  $('hintSymptoms').textContent=t('هەر دانەیەک هەڵبژێریت، زاراوە ئینگلیزییە پزیشکییەکەی بە شێوەی خۆکار لە بەشی پزیشک زیاد دەبێت.|كل عرض تختاره يُترجم تلقائياً إلى المصطلح الطبي الإنجليزي في خانة الطبيب.|Each item you tick automatically maps to standard clinical English on the doctor’s side.');

  const symBox=$('symGroups');symBox.replaceChildren();
  SYMPTOM_GROUPS.forEach(([gid,gTitle,items])=>{
    const sec=document.createElement('div');sec.className='vis-sym-group';
    const h3=document.createElement('h3');h3.textContent=t(gTitle);
    const grid=document.createElement('div');grid.className='vis-sym-grid';
    items.forEach(([sid,tri,clinEn])=>{
      const row=document.createElement('div');row.className='vis-choice';
      const inp=document.createElement('input');inp.type='checkbox';inp.name='sym';inp.id='sym-'+sid;inp.value=sid;
      inp.checked=state.symptoms.includes(sid);
      inp.onchange=()=>{readFormIntoState();renderSheet()};
      const lbl=document.createElement('label');lbl.htmlFor='sym-'+sid;
      lbl.innerHTML=esc(t(tri))+(i!==2?'<small lang="en">'+esc(clinEn)+'</small>':'');
      row.append(inp,lbl);grid.append(row);
    });
    sec.append(h3,grid);symBox.append(sec);
  });

  $('legDuration').textContent=t('٣. چەند کاتە ئەم نیشانانە هەن؟|٣. منذ متى بدأت هذه الأعراض؟|3. How long has this been going on?');
  const durBox=$('durOptions');durBox.replaceChildren();
  DURATIONS.forEach(([did,tri])=>{
    const row=document.createElement('div');row.className='vis-choice';
    const inp=document.createElement('input');inp.type='radio';inp.name='dur';inp.id='dur-'+did;inp.value=did;
    inp.checked=state.duration===did;
    inp.onchange=()=>{readFormIntoState();renderSheet()};
    const lbl=document.createElement('label');lbl.htmlFor='dur-'+did;lbl.textContent=t(tri);
    row.append(inp,lbl);durBox.append(row);
  });

  $('legImpact').textContent=t('٤. لە کام بواردا ژیانی قورس کردوویت؟|٤. أي جوانب حياتك تأثرت؟|4. Where is it affecting daily life?');
  const impBox=$('impOptions');impBox.replaceChildren();
  IMPACTS.forEach(([iid,tri])=>{
    const row=document.createElement('div');row.className='vis-choice';
    const inp=document.createElement('input');inp.type='checkbox';inp.name='imp';inp.id='imp-'+iid;inp.value=iid;
    inp.checked=state.impacts.includes(iid);
    inp.onchange=()=>{readFormIntoState();renderSheet()};
    const lbl=document.createElement('label');lbl.htmlFor='imp-'+iid;lbl.textContent=t(tri);
    row.append(inp,lbl);impBox.append(row);
  });

  $('hdContext').textContent=t('٥. خەو، دەرمان و پێشینەی تەندروستی|٥. النوم والأدوية والتاريخ الصحي|5. Sleep, Medications & Medical Context');
  $('lblSleep').textContent=t('تێکڕای خەوی شەوانە|متوسط ساعات النوم ليلاً|Average sleep per night');
  const slpSel=$('visSleep');slpSel.replaceChildren();
  SLEEP_OPTS.forEach(([val,tri])=>{
    const o=document.createElement('option');o.value=val;o.textContent=t(tri);
    if(state.sleep===val)o.selected=true;
    slpSel.append(o);
  });

  $('lblPrev').textContent=t('سەردانی پێشوو|الزيارات السابقة|Previous consultations');
  const prvSel=$('visPrev');prvSel.replaceChildren();
  PREV_OPTS.forEach(([val,tri])=>{
    const o=document.createElement('option');o.value=val;o.textContent=t(tri);
    if(state.prev===val)o.selected=true;
    prvSel.append(o);
  });

  $('lblMeds').textContent=t('دەرمانی ئێستا، ڤیتامین، یان نەخۆشیی جەستەیی (وەک غودە، کەمخوێنی، شەکرە)|الأدوية الحالية أو الأمراض الجسدية (مثل الغدة الدرقية أو فقر الدم)|Current medications, supplements, or physical conditions (e.g., thyroid, anemia)');
  $('hintMeds').textContent=t('ناوی دەرمانەکان بە ئینگلیزی یان کوردی بنووسە ئەگەر هەن.|اكتب أسماء الأدوية إن وجدت.|List medication names and doses if applicable.');
  $('visMeds').value=state.meds;

  $('legQuestions').textContent=t('٦. ئەو پرسیارانەی نامەوێت لە ژووری پزیشک لەبیرم بچێت|٦. أسئلة لا أريد نسيانها أثناء الموعد|6. Questions I want to ask the doctor');
  const qBox=$('qOptions');qBox.replaceChildren();
  QUESTIONS.forEach(([qid,tri])=>{
    const row=document.createElement('div');row.className='vis-choice';
    const inp=document.createElement('input');inp.type='checkbox';inp.name='q';inp.id='q-'+qid;inp.value=qid;
    inp.checked=state.questions.includes(qid);
    inp.onchange=()=>{readFormIntoState();renderSheet()};
    const lbl=document.createElement('label');lbl.htmlFor='q-'+qid;lbl.textContent=t(tri);
    row.append(inp,lbl);qBox.append(row);
  });
  $('lblCustomQ').textContent=t('پرسیارێکی تایبەتی خۆم (ئارەزوومەندانە)|سؤال إضافي خاص بي (اختياري)|My own extra question (optional)');
  $('visCustomQ').value=state.customQ;

  $('visRemember').checked=state.remember;
  $('lblRemember').textContent=t('ڕەشنووسەکەم لەم وێبگەڕەدا بپارێزە تا کاتی دیدارەکەم|احفظ مسودتي في هذا المتصفح حتى موعد الزيارة|Remember my draft in this browser until my appointment');
  $('btnBuild').textContent='✓ '+t('نوێکردنەوە و بینینی پەڕەی پزیشک ↓|تحديث وعرض ورقة الطبيب ↓|Update & view doctor handout ↓');
  $('btnClear').textContent=t('پاککردنەوەی هەمووی|مسح الكل|Clear all');

  $('sheetHeading').textContent=t('پەڕە ئامادەکراوەکەت (ئامادەیە بۆ پیشاندان یان چاپکردن)|ورقتك الجاهزة (للعرض على الهاتف أو الطباعة)|Your Ready Handout (Show on Phone or Print)');
  $('btnPrint').textContent='🖨 '+t('چاپکردن / پاشەکەوت وەک PDF|طباعة / حفظ PDF|Print / Save as PDF');
  $('btnDoctorScreen').textContent='📱 '+t('پڕشاشە بۆ پیشاندان بە پزیشک|ملء الشاشة لعرضها على الطبيب|Full-screen view for doctor');
  $('btnCopy').textContent='📋 '+t('کۆپیکردنی دەق|نسخ النص|Copy bilingual text');

  renderSheet();
}

['visReason','visSleep','visPrev','visMeds','visCustomQ','visRemember'].forEach(id=>{
  $(id).addEventListener('input',()=>{readFormIntoState();renderSheet()});
  $(id).addEventListener('change',()=>{readFormIntoState();renderSheet()});
});

$('visImportJournal').onclick=importFromJournal;
$('visForm').onsubmit=e=>{
  e.preventDefault();
  readFormIntoState();
  renderSheet();
  $('sheetHeading').focus();
  $('visOutput').scrollIntoView({behavior:'smooth',block:'start'});
};
$('btnClear').onclick=()=>{
  if(!confirm(t('هەموو هەڵبژاردن و نووسینەکانی ئەم پەڕەیە پاک بکرێنەوە؟|هل تريد مسح جميع الاختيارات والنصوص في هذه الصفحة؟|Clear all selections and text on this page?')))return;
  state=emptyState();
  try{localStorage.removeItem(STORE_KEY)}catch{}
  $('visImportMsg').textContent='';$('visCopyMsg').textContent='';
  renderForm();
};
$('btnPrint').onclick=()=>{readFormIntoState();renderSheet();window.print()};
$('btnDoctorScreen').onclick=()=>{
  readFormIntoState();renderSheet();
  document.body.classList.add('doctor-screen');
  window.scrollTo({top:0,behavior:'smooth'});
};
$('btnCopy').onclick=async()=>{
  readFormIntoState();
  const txt=buildPlainText();
  try{
    await navigator.clipboard.writeText(txt);
    $('visCopyMsg').textContent='✓ '+t('دەقی دووزمانە کۆپی کرا!|تم نسخ النص ثنائي اللغة!|Bilingual summary copied!');
  }catch{
    $('visCopyMsg').textContent=t('کۆپی نەکرا — تکایە دوگمەی PDF بەکاربهێنە.|تعذّر النسخ — استعمل زر PDF.|Copy unavailable — use Print / Save PDF.');
  }
};

renderForm();
})();
