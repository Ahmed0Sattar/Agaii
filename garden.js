(()=>{
'use strict';
const root=document.documentElement;
const langIdx=()=>{const i=['ckb','ar','en'].indexOf((root.lang||'ckb').toLowerCase());return i<0?0:i};
const t=s=>s.split('|')[langIdx()];
const dayNum=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);

function readJSON(k,fallback){try{const v=JSON.parse(localStorage.getItem(k)||'null');return v??fallback}catch{return fallback}}

function collectActivityMap(){
  const map=new Map(); // dayNum -> count of distinct activities
  const bump=(dn,w=1)=>{if(Number.isInteger(dn))map.set(dn,(map.get(dn)||0)+w)};

  // 1. Daily 5-minute check-in days
  const daily=readJSON('agaii.daily.v1',null);
  if(Array.isArray(daily?.days))daily.days.forEach(d=>bump(d,2));

  // 2. Today practice days
  const td=readJSON('agaii.today.v1',null);
  if(Array.isArray(td?.days))td.days.forEach(d=>bump(d,1));

  // 3. Mind Arcade & 3D Mind Arena active days
  const arc=readJSON('agaii.arcade.v1',null);
  if(Array.isArray(arc?.daysPlayed))arc.daysPlayed.forEach(d=>bump(d,1));
  const arena=readJSON('agaii.arena.v1',null);
  if(Array.isArray(arena?.days))arena.days.forEach(d=>bump(d,1));

  // 4. Homepage Daily Hub & Podcast listened days
  const hub=readJSON('agaii.hub.v1',null);
  if(Array.isArray(hub?.days))hub.days.forEach(d=>bump(d,1));
  const pod=readJSON('agaii.podcast.v1',null);
  if(Array.isArray(pod?.days))pod.days.forEach(d=>bump(d,1));

  // 5. Journal entries
  const j=readJSON('agaii.journal.v1',[]);
  if(Array.isArray(j)){
    const seen=new Set();
    j.forEach(e=>{
      if(e&&Number.isSafeInteger(e.id)){
        const dn=dayNum(new Date(e.id));
        if(!seen.has(dn)){seen.add(dn);bump(dn,1)}
      }
    });
  }

  // 6. Summary history (tasks/habits)
  const sum=readJSON('agaii.summary.v1',null);
  if(sum&&typeof sum==='object'){
    Object.entries(sum).forEach(([k,v])=>{
      const d=new Date(k);
      if(!Number.isNaN(d.getTime())&&(v?.done>0||v?.habits>0))bump(dayNum(d),1);
    });
  }
  return map;
}

function oakSvg(totalDays){
  // 6 peaceful stages of a Kurdish mountain oak (Bero)
  const stage=totalDays===0?0:totalDays<3?1:totalDays<7?2:totalDays<14?3:totalDays<25?4:5;
  const sun=stage>=4?'<circle cx="95" cy="24" r="13" fill="#ffcf77" opacity=".9"/>':'<circle cx="95" cy="24" r="10" fill="#ffe4a8" opacity=".7"/>';
  const ground='<path d="M8 106 Q60 94 112 106 L112 116 L8 116 Z" fill="#89c3b8" opacity=".55"/>';
  let plant='';
  if(stage===0){
    plant='<ellipse cx="60" cy="96" rx="9" ry="7" fill="#9a643d"/><path d="M55 92 Q60 85 65 92" fill="#6b4226"/>';
  }else if(stage===1){
    plant='<path d="M60 100 V80" stroke="#5d8a55" stroke-width="4" stroke-linecap="round"/><path d="M60 84 Q48 74 47 83 Q54 88 60 84Z" fill="#3da37d"/><path d="M60 80 Q72 69 73 79 Q66 84 60 80Z" fill="#23886c"/>';
  }else if(stage===2){
    plant='<path d="M60 101 V66 M60 82 L47 72 M60 76 L73 67" stroke="#785035" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="68" r="13" fill="#46b08a"/><circle cx="74" cy="63" r="13" fill="#2a9474"/><circle cx="60" cy="54" r="16" fill="#1e7d69"/>';
  }else if(stage===3){
    plant='<path d="M60 102 V58 M60 78 L42 64 M60 72 L78 60" stroke="#754b30" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="60" r="17" fill="#3da884"/><circle cx="80" cy="58" r="17" fill="#2b9174"/><circle cx="60" cy="46" r="22" fill="#167969"/><circle cx="54" cy="39" r="5" fill="#9ee9dd" opacity=".6"/>';
  }else if(stage===4){
    plant='<path d="M60 103 V54 M60 76 L37 60 M60 72 L83 58 M60 62 L48 45" stroke="#6d4329" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="58" r="19" fill="#3da884"/><circle cx="86" cy="57" r="19" fill="#2a8d71"/><circle cx="48" cy="41" r="20" fill="#1f856e"/><circle cx="72" cy="42" r="20" fill="#136f66"/><circle cx="60" cy="34" r="20" fill="#0d6460"/>';
  }else{
    plant='<path d="M60 103 V52 M60 76 L35 58 M60 72 L85 57" stroke="#633b23" stroke-width="9" stroke-linecap="round"/><circle cx="33" cy="57" r="20" fill="#39a280"/><circle cx="87" cy="56" r="20" fill="#23886c"/><circle cx="48" cy="39" r="21" fill="#1b7e6b"/><circle cx="73" cy="40" r="21" fill="#116c63"/><circle cx="60" cy="32" r="22" fill="#0d5f5c"/><circle cx="44" cy="46" r="3.5" fill="#ffcf77"/><circle cx="75" cy="44" r="3.5" fill="#ffcf77"/><circle cx="61" cy="28" r="3.5" fill="#ffe699"/><circle cx="34" cy="60" r="3" fill="#ffd98a"/><circle cx="84" cy="58" r="3" fill="#ffd98a"/>';
  }
  const stageName=[
    'تۆوی ئارامی|بذرة الهدوء|Calm Seed',
    'چەکەرەی یەکەم|البرعم الأول|First Sprout',
    'نەمامی بەڕوو|شتلة بلوط|Young Oak Sapling',
    'داری بەڕووی گەشاوە|شجرة بلوط نامية|Growing Oak',
    'داری بەڕووی پڕسێبەر|شجرة بلوط وارفة|Full Canopy Oak',
    'بەڕووی زێڕینی کوردستان|بلوط كوردستان الذهبي|Golden Kurdistan Oak'
  ][stage];
  return {svg:'<svg viewBox="0 0 120 116" aria-hidden="true">'+sun+ground+plant+'</svg>',stageName};
}

function openDoctorReport(){
  const journal=readJSON('agaii.journal.v1',[]);
  const moods=['😊 دڵخۆش / Happy','😢 دڵتەنگ / Sad','😟 نیگەران / Worried','😠 تووڕە / Angry','😴 ماندوو / Tired','😔 تەنیا / Lonely','🤔 پڕبیر / Preoccupied'];
  const cutoff=Date.now()-28*86400000;
  const recent=Array.isArray(journal)?journal.filter(e=>e&&e.id>=cutoff):[];
  const counts={};
  let sleepSum=0,sleepN=0,stressSum=0,stressN=0;
  recent.forEach(e=>{
    if(Number.isInteger(e.mood)&&moods[e.mood])counts[moods[e.mood]]=(counts[moods[e.mood]]||0)+1;
    if(Number.isFinite(e.sleep)){sleepSum+=e.sleep;sleepN++}
    if(Number.isFinite(e.stress)){stressSum+=e.stress;stressN++}
  });
  const map=collectActivityMap();
  const td=dayNum(new Date());
  let active28=0;for(let k=td-27;k<=td;k++)if(map.has(k))active28++;

  const moodRows=Object.entries(counts).sort((a,b)=>b[1]-a[1])
    .map(([m,c])=>'<li>'+m+': <b>'+c+'</b></li>').join('')||'<li>'+t('هیچ هەستێک لە ٢٨ ڕۆژی ڕابردوو تۆمار نەکراوە.|لا توجد مشاعر مسجلة في آخر ٢٨ يوماً.|No mood entries recorded in the last 28 days.')+'</li>';

  const noteRows=recent.filter(e=>e.note&&e.note.trim()).slice(0,12).map(e=>{
    const dt=new Date(e.id).toLocaleDateString(['ckb-IQ','ar-IQ','en-GB'][langIdx()],{month:'short',day:'numeric'});
    const m=Number.isInteger(e.mood)&&moods[e.mood]?' ('+moods[e.mood]+')':'';
    const esc=e.note.replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
    return '<li><b>'+dt+m+':</b> '+esc+'</li>';
  }).join('')||'<li>'+t('هیچ تێبینییەک نەنووسراوە.|لا توجد ملاحظات مكتوبة.|No written notes.')+'</li>';

  const w=window.open('','_blank','width=780,height=900');
  if(!w)return;
  const dir=langIdx()===2?'ltr':'rtl';
  w.document.write('<!doctype html><html dir="'+dir+'"><head><meta charset="utf-8"><title>Agaii · Clinical Visit Summary</title><style>body{font-family:Tahoma,Arial,sans-serif;max-width:720px;margin:28px auto;padding:0 20px;color:#102e48;line-height:1.75}h1,h2{color:#006f79}h1{border-bottom:2px solid #d9e6eb;padding-bottom:10px}.box{background:#f4f9fb;border:1px solid #d9e6eb;border-radius:12px;padding:14px 18px;margin:14px 0}ul{margin:8px 0;padding-inline-start:20px}.meta{font-size:.9rem;color:#405d70}.btn{background:#006f79;color:#fff;border:none;padding:10px 18px;border-radius:10px;font-weight:700;cursor:pointer;margin-bottom:16px}@media print{.btn{display:none}}</style></head><body>'+
    '<button class="btn" onclick="window.print()">🖨 '+t('چاپکردن / پاشەکەوت وەک PDF|طباعة / حفظ كـ PDF|Print / Save as PDF')+'</button>'+
    '<h1>'+t('پوختەی ٢٨ ڕۆژ بۆ دیداری پزیشک · ئاگایی|ملخص ٢٨ يوماً لزيارة الطبيب · Agaii|28-Day Wellbeing Summary for Clinician Visit · Agaii')+'</h1>'+
    '<p class="meta">'+t('بەرواری ئامادەکردن|تاريخ الإعداد|Generated')+': '+new Date().toLocaleDateString()+' · '+t('ڕۆژە چالاکەکان لە ٢٨ ڕۆژدا|الأيام النشطة في ٢٨ يوماً|Active days in last 28')+': <b>'+active28+' / 28</b></p>'+
    '<div class="box"><h2>'+t('دابەشبوونی هەستەکان|توزيع المشاعر|Mood frequency (last 28 days)')+'</h2><ul>'+moodRows+'</ul>'+
    (sleepN?'<p>'+t('تێکڕای خەو|متوسط النوم|Avg sleep')+': <b>'+(sleepSum/sleepN).toFixed(1)+' h</b></p>':'')+
    (stressN?'<p>'+t('تێکڕای فشار|متوسط التوتر|Avg stress')+': <b>'+(stressSum/stressN).toFixed(1)+' / 10</b></p>':'')+
    '</div>'+
    '<div class="box"><h2>'+t('تێبینییە نوێیەکان|أحدث الملاحظات|Recent reflections (up to 12)')+'</h2><ul>'+noteRows+'</ul></div>'+
    '<p class="meta">'+t('ئەم پوختەیە لە تۆمارە خۆماڵییەکانی بەکارهێنەر لە ئاگایی دروستکراوە و دەستنیشانکردنی پزیشکی نییە.|أُعدّ هذا الملخص من السجلات الشخصية للمستخدم في Agaii وليس تشخيصاً طبياً.|Self-reported summary generated locally in Agaii for discussion with a healthcare professional. Not a medical diagnosis.')+'</p>'+
  '</body></html>');
  w.document.close();
}

function mountGarden(){
  const host=document.getElementById('myday')||document.getElementById('report');
  if(!host)return;
  let box=document.getElementById('agaiiGarden');
  if(!box){
    box=document.createElement('section');
    box.id='agaiiGarden';
    box.className='gdn-card';
    host.before(box);
  }
  const map=collectActivityMap();
  const td=dayNum(new Date());
  const totalDays=map.size;
  let last28=0;
  const cells=[];
  for(let k=td-27;k<=td;k++){
    const v=map.get(k)||0;
    if(v>0)last28++;
    const lvl=v===0?'':v===1?' l1':v===2?' l2':' l3';
    const dStr=new Date(k*86400000).toLocaleDateString(['ckb-IQ','ar-IQ','en-GB'][langIdx()],{month:'short',day:'numeric'});
    cells.push('<span class="gdn-cell'+lvl+(k===td?' today':'')+'" title="'+dStr+': '+v+'"></span>');
  }
  const {svg,stageName}=oakSvg(totalDays);
  const isWeekly=location.pathname.endsWith('weekly.html');

  box.innerHTML=
    '<div class="gdn-grid">'+
      '<div class="gdn-tree">'+svg+'</div>'+
      '<div>'+
        '<span class="gdn-stage">🌿 '+t(stageName)+'</span>'+
        '<h3>'+t('دارستانی ئاگایی · بەڕووی تۆ|بستان ئاگایی · شجرة البلوط|Your Agaii Oak Tree')+'</h3>'+
        '<p class="gdn-sub">'+
          t('کۆی ڕۆژە ئاگادارەکانت|إجمالي أيام اهتمامك بنفسك|Total mindful days')+': <b>'+totalDays+'</b> · '+
          t('لە ٢٨ ڕۆژی ڕابردوودا|في آخر ٢٨ يوماً|In the last 28 days')+': <b>'+last28+' / 28</b>. '+
          t('ئەگەر ڕۆژێکت لەدەست چوو، دارەکەت هەرگیز وشک نابێت — تەنها چاوەڕێی گەڕانەوەت دەکات.|إن فاتك يوم لن تذبل شجرتك أبداً — إنها تنتظر عودتك بهدوء.|Missing a day never harms your tree — it simply waits peacefully for you.')+
        '</p>'+
      '</div>'+
    '</div>'+
    '<div class="gdn-heat-head">'+
      '<span>'+t('نەخشەی ٢٨ ڕۆژی ڕابردوو|خريطة آخر ٢٨ يوماً|Last 28 days heatmap')+'</span>'+
      '<span>'+last28+' / 28</span>'+
    '</div>'+
    '<div class="gdn-heat" aria-label="'+t('نەخشەی ٢٨ ڕۆژ|خريطة ٢٨ يوماً|28-day activity heatmap')+'">'+cells.join('')+'</div>'+
    '<div class="gdn-actions">'+
      '<a class="gdn-btn" href="arcade.html?lang='+root.lang+'">🧩 '+t('یاریگەی مێشک|ساحة العقل|Mind Arcade')+'</a>'+
      (isWeekly?'<button type="button" class="gdn-btn go" id="gdnDocBtn">🖨 '+t('پوختەی PDF بۆ دیداری پزیشک|ملخص PDF لزيارة الطبيب|Printable Doctor Visit Summary')+'</button>':'<a class="gdn-btn" href="weekly.html?lang='+root.lang+'">📊 '+t('هەفتەکەم و پوختەی پزیشک|أسبوعي وملخص الطبيب|Weekly Mirror & Doctor Summary')+'</a>')+
    '</div>';

  const docBtn=box.querySelector('#gdnDocBtn');
  if(docBtn)docBtn.onclick=openDoctorReport;
}

mountGarden();
document.addEventListener('agaii:lang',mountGarden);
new MutationObserver(mountGarden).observe(root,{attributes:true,attributeFilter:['lang']});
window.addEventListener('storage',mountGarden);
})();
