(()=>{
'use strict';
if(window.agaiiSOS)return;

const langIdx=()=>{
  const l=(document.documentElement.lang||'ckb').toLowerCase();
  const i=['ckb','ar','en'].indexOf(l);
  return i<0?0:i;
};
const t=s=>s.split('|')[langIdx()];
const homeUrl=()=>['./','ar.html','en.html'][langIdx()];
const curLang=()=>['ckb','ar','en'][langIdx()];

/* Hospitals to show under the emergency numbers. Add one only after phoning it, for example:
   {name:'ناو|الاسم|Name',phone:'+9647500000000',verified:'2027-01-15'}
   An empty list shows nothing. Never add a number that was not checked. */
const HOSPITALS=[];

/* Floating button */
const fab=document.createElement('button');
fab.type='button';
fab.id='agaiiSosBtn';
fab.className='sos-fab';
fab.innerHTML='<span class="sos-dot" aria-hidden="true"></span><span class="sos-label"></span>';
function syncFab(){
  fab.querySelector('.sos-label').textContent=t('ئێستا باش نیم|أحتاج للهدوء|Need calm now');
  fab.setAttribute('aria-label',t('ئارامبوونەوەی خێرا و یارمەتی|تهدئة سريعة ودعم|Quick calm reset and support'));
}
syncFab();
// Inner pages have a toolbar: the button lives there, so it never covers the text
const bar=document.querySelector('body>.toolRow');
if(bar&&!document.querySelector('.intro')){fab.classList.add('sos-inline');bar.classList.add('sos-bar');bar.insertBefore(fab,bar.lastElementChild)}
else{document.body.append(fab);document.body.classList.add('sos-space')}

/* Dialog + State */
let dialog=null,tab=0,breathTimer=null,breathRunning=false,phaseIdx=0,secLeft=4,cycles=0;
let rainCtx=null,rainOn=false;
const checked=[false,false,false,false,false];

const phases=[
  {cls:'in',sec:4,label:'بە هێواشی هەناسە بکێشە|استنشق ببطء|Breathe in slowly',short:'هەناسە|شهيق|Inhale'},
  {cls:'hold',sec:4,label:'بە ئارامی ڕایبگرە|احبس النفس بلطف|Hold gently',short:'ڕاگرتن|حبس|Hold'},
  {cls:'out',sec:6,label:'بە درێژی و هێواشی بیدەرەوە|أخرج النفس ببطء|Breathe out slowly',short:'دەرکردن|زفير|Exhale'}
];

function toggleRain(forceOff=false){
  if(rainOn||forceOff){
    if(rainCtx){try{rainCtx.close()}catch{}rainCtx=null}
    rainOn=false;
    return;
  }
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    const c=rainCtx=new Ctx();
    c.resume();
    const g=c.createGain();
    g.gain.setValueAtTime(0,c.currentTime);
    g.gain.linearRampToValueAtTime(.18,c.currentTime+.6);
    g.connect(c.destination);
    const rate=c.sampleRate,buf=c.createBuffer(2,rate*8,rate);
    for(let ch=0;ch<2;ch++){
      const d=buf.getChannelData(ch);let low=0,slow=0;
      for(let k=0;k<d.length;k++){
        const x=Math.random()*2-1;
        low+=.14*(x-low);slow+=.02*(x-slow);
        d[k]=.18*x+.34*low+.25*slow;
      }
    }
    const src=c.createBufferSource();
    src.buffer=buf;src.loop=true;src.connect(g);src.start();
    rainOn=true;
  }catch{rainOn=false}
}

function stopBreath(){
  clearInterval(breathTimer);
  breathTimer=null;
  breathRunning=false;
  phaseIdx=0;
  secLeft=phases[0].sec;
}

function stopAll(){
  stopBreath();
  toggleRain(true);
}

function renderBreathView(panel){
  const p=phases[phaseIdx];
  panel.innerHTML=
    '<div class="sos-breath-wrap">'+
      '<div class="sos-stage '+(breathRunning?p.cls:'')+'" id="sosStage">'+
        '<div class="sos-ring" aria-hidden="true"></div>'+
        '<div class="sos-orb"><b id="sosSec" dir="ltr">'+(breathRunning?secLeft:'4–4–6')+'</b><small id="sosShort">'+(breathRunning?t(p.short):t('ئامادەیت|جاهز|Ready'))+'</small></div>'+
      '</div>'+
      '<p class="sos-cue" id="sosCue" role="status">'+(breathRunning?t(p.label):t('شانەکانت شل بکەرەوە و دەست پێ بکە.|أرخِ كتفيك واضغط ابدأ.|Drop your shoulders and press Start.'))+'</p>'+
      '<p class="sos-cycles" id="sosCyc">'+t('سووڕی تەواوکراو|دورات مكتملة|Completed cycles')+': '+cycles+'</p>'+
      '<div class="sos-controls">'+
        '<button type="button" class="sos-btn primary" id="sosStart">'+(breathRunning?t('وەستان|إيقاف|Pause'):t('دەستپێکردن|ابدأ التنفّس|Start breathing'))+'</button>'+
        '<button type="button" class="sos-btn" id="sosRain">'+(rainOn?t('ڕاگرتنی دەنگی باران|إيقاف صوت المطر|Mute rain'):t('دەنگی باران|صوت مطر هادئ|Soft rain'))+'</button>'+
      '</div>'+
    '</div>';

  panel.querySelector('#sosStart').onclick=()=>{
    if(breathRunning){
      stopBreath();
      renderBreathView(panel);
      return;
    }
    breathRunning=true;phaseIdx=0;secLeft=phases[0].sec;
    renderBreathView(panel);
    if(navigator.vibrate)try{navigator.vibrate(25)}catch{}
    breathTimer=setInterval(()=>{
      secLeft--;
      if(secLeft<=0){
        phaseIdx=(phaseIdx+1)%phases.length;
        if(phaseIdx===0)cycles++;
        secLeft=phases[phaseIdx].sec;
        if(navigator.vibrate)try{navigator.vibrate(20)}catch{}
      }
      const st=panel.querySelector('#sosStage');
      if(!st){stopBreath();return}
      const cur=phases[phaseIdx];
      st.className='sos-stage '+cur.cls;
      panel.querySelector('#sosSec').textContent=String(secLeft);
      panel.querySelector('#sosShort').textContent=t(cur.short);
      panel.querySelector('#sosCue').textContent=t(cur.label);
      panel.querySelector('#sosCyc').textContent=t('سووڕی تەواوکراو|دورات مكتملة|Completed cycles')+': '+cycles;
    },1000);
  };

  panel.querySelector('#sosRain').onclick=()=>{
    toggleRain();
    renderBreathView(panel);
  };
}

function renderGroundView(panel){
  const items=[
    ['5','٥ شت کە ئێستا دەیبینیت|٥ أشياء تراها حولك الآن|5 things you can see right now','سەیری ڕەنگ و شێوەکان بکە.|لاحظ الألوان والأشكال.|Notice colors, light, and shapes.'],
    ['4','٤ شت کە بە دەست یان جەستە هەستی پێ دەکەیت|٤ أشياء تلمسها بجسدك|4 things you can physically feel','پێیەکانت لەسەر زەوی، جلەکەت، کورسییەکە.|قدماك على الأرض، ملابسك، المقعد.|Your feet on the floor, your clothes, the chair.'],
    ['3','٣ دەنگ کە دەیبیستیت|٣ أصوات تسمعها الآن|3 sounds you can hear','دەنگێکی نزیک و دەنگێکی دوور.|صوت قريب وصوت بعيد.|One nearby sound and one distant sound.'],
    ['2','٢ بۆن کە هەستی پێ دەکەیت|رائحتان تلاحظهما|2 scents you notice','هەوای ژوورەکە یان شتێکی نزیک.|هواء الغرفة أو شيء قريب.|The air in the room or something nearby.'],
    ['1','١ شت کە ئێستا بۆت سەلامەتە|شيء واحد يشعرك بالأمان الآن|1 reassuring thing right here','لە ئێستادا لێرەیت و هەناسە دەدەیت.|أنت هنا الآن وهذه الموجة ستمر.|You are here right now, and this wave will pass.']
  ];
  const doneCount=checked.filter(Boolean).length;
  panel.innerHTML='<div class="sos-ground-list"></div><div class="sos-ground-msg" role="status"></div>';
  const list=panel.querySelector('.sos-ground-list');
  items.forEach(([num,title,sub],idx)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='sos-step'+(checked[idx]?' done':'');
    b.setAttribute('aria-pressed',String(checked[idx]));
    b.innerHTML='<span class="sos-num">'+(checked[idx]?'✓':num)+'</span><span><b>'+t(title)+'</b><small>'+t(sub)+'</small></span>';
    b.onclick=()=>{checked[idx]=!checked[idx];renderGroundView(panel)};
    list.append(b);
  });
  const msg=panel.querySelector('.sos-ground-msg');
  if(doneCount===5){
    msg.textContent=t('ئافەرین! هەر پێنج هەنگاوەکەت تەواو کرد. کەمێک ئاو بخۆرەوە و بە هێواشی هەناسە بدە.|أحسنت! أكملت الخطوات الخمس. اشرب قليلاً من الماء وتنفّس بهدوء.|Well done. You completed all five steps. Take a sip of water and breathe gently.');
  }else{
    msg.textContent=doneCount+' / 5 '+t('تەواوکراو · پەنجە لە هەر هەنگاوێک بدە کاتێک ئەنجامت دا|مكتمل · اضغط على كل خطوة بعد إنهائها|completed · tap each step as you do it');
  }
}

function renderHelpView(panel){
  const waText=t(
    'سڵاو، ئێستا کاتێکی قورسم هەیە و پێویستم بە دەنگێکی ئارامە. ئەگەر کاتت هەیە ٥ خولەک پەیوەندیم پێوە بکەیت؟|مرحباً، أمرّ بلحظة صعبة الآن وأحتاج لسماع صوت مطمئن. هل يمكنك الاتصال بي لخمس دقائق؟|Hi, I am having a really hard moment right now and could use a calm voice. Are you free to call me for 5 minutes?'
  );
  const waHref='https://wa.me/?text='+encodeURIComponent(waText);
  panel.innerHTML=
    '<div class="sos-box">'+
      '<h3>'+t('پەیوەندی بە کەسێکی متمانەپێکراو|تواصل مع شخص تثق به|Message someone you trust')+'</h3>'+
      '<p>'+t('پێویست ناکات هیچ بنووسیت — نامەیەکی ئامادە بە یەک کرتە بنێرە یان کۆپی بکە.|لا تحتاج للكتابة — أرسل رسالة جاهزة بنقرة واحدة أو انسخها.|No need to type — send or copy a ready-made message in one tap.')+'</p>'+
      '<div class="sos-controls" style="justify-content:flex-start">'+
      '<a class="sos-btn" href="firstaid.html?lang='+curLang()+'">'+t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid')+'</a>'+
        '<a class="sos-btn wa" target="_blank" rel="noopener noreferrer" href="'+waHref+'">'+t('ناردن لە واتساپ|إرسال عبر واتساب|Send on WhatsApp')+'</a>'+
        '<button type="button" class="sos-btn" id="sosCopy">'+t('کۆپیکردنی نامە|نسخ الرسالة|Copy message')+'</button>'+
      '</div>'+
      '<p class="sos-note" id="sosCopyMsg" role="status"></p>'+
    '</div>'+
    '<div class="sos-box">'+
      '<h3>'+t('فریاکەوتنی خێرا (هەرێمی کوردستان و عێراق)|أرقام الطوارئ (كوردستان والعراق)|Emergency numbers (Kurdistan & Iraq)')+'</h3>'+
      '<p>'+t('ئەگەر مەترسیی دەستبەجێ هەیە، بەتەنها مەمێنەوە. ئێستا پەیوەندی بکە یان بچۆ بۆ نزیکترین نەخۆشخانە.|إذا كان هناك خطر فوري، لا تبقَ وحدك واتصل الآن أو توجّه لأقرب طوارئ.|If there is immediate danger, do not stay alone — call now or go to the nearest emergency department.')+'</p>'+
      '<div class="sos-nums">'+
        '<a class="sos-call" href="tel:122"><strong>122</strong><small>'+t('فریاکەوتن (کوردستان)|الإسعاف (كوردستان)|Ambulance (Kurdistan)')+'</small></a>'+
        '<a class="sos-call" href="tel:911"><strong>911</strong><small>'+t('عێراق، دەرەوەی کوردستان|العراق خارج كوردستان|Iraq outside Kurdistan')+'</small></a>'+
        '<a class="sos-call" href="tel:104"><strong>104</strong><small>'+t('پۆلیس|الشرطة|Police')+'</small></a>'+
        '<a class="sos-call" href="tel:119"><strong>119</strong><small>'+t('هێڵی پاراستنی خێزان (کوردستان)|حماية الأسرة (كوردستان)|KRG Family Helpline')+'</small></a>'+
      HOSPITALS.filter(h=>h.phone&&h.verified).map(h=>'<a class="sos-call" href="tel:'+h.phone+'"><strong dir="ltr">'+h.phone+'</strong><small>'+t(h.name)+'</small></a>').join('')+
      '</div>'+
    '</div>'+
    '<div class="sos-controls" style="justify-content:flex-start">'+
      '<a class="sos-btn" href="firstaid.html?lang='+curLang()+'">'+t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid')+'</a>'+
      '<a class="sos-btn" href="now.html?lang='+curLang()+'">'+t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What should I do now?')+'</a>'+
      '<a class="sos-btn" href="directory.html?lang='+curLang()+'">'+t('پزیشکانی دەروونی|الأطباء النفسيون|Specialists')+'</a>'+
    '</div>';

  // The phone numbers always come first
  panel.prepend(panel.querySelector('.sos-nums').closest('.sos-box'));
  panel.querySelector('#sosCopy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(waText);
      panel.querySelector('#sosCopyMsg').textContent=t('نامەکە کۆپی کرا.|تم نسخ الرسالة.|Message copied.');
    }catch{
      panel.querySelector('#sosCopyMsg').textContent=waText;
    }
  };
}

function renderDialog(){
  dialog.innerHTML=
    '<div class="sos-head">'+
      '<h2 id="sosTitle">'+t('با یەک هەنگاوی بچووک بنێین|لنأخذ خطوة صغيرة واحدة|Let’s take one small step')+'</h2>'+
      '<button type="button" class="sos-close" id="sosClose" aria-label="'+t('داخستن|إغلاق|Close')+'">×</button>'+
    '</div>'+
    '<p class="sos-sub">'+t('یەکێک لەمانە هەڵبژێرە. ئەگەر لە مەترسیدایت، «یارمەتی خێرا» بکەرەوە.|اختر واحدة من هذه. إن كنت في خطر، افتح «مساعدة».|Choose one of these. If you are in danger, open “Reach out”.')+'</p>'+
    '<div class="sos-tabs" role="tablist">'+
      '<button type="button" class="sos-tab" role="tab" aria-selected="'+(tab===0)+'" data-tab="0">'+t('هەناسەدان|تنفّس|Breathe')+'</button>'+
      '<button type="button" class="sos-tab" role="tab" aria-selected="'+(tab===1)+'" data-tab="1">'+t('٥-٤-٣-٢-١|٥-٤-٣-٢-١|5-4-3-2-1')+'</button>'+
      '<button type="button" class="sos-tab" role="tab" aria-selected="'+(tab===2)+'" data-tab="2">'+t('یارمەتی خێرا|مساعدة|Reach out')+'</button>'+
    '</div>'+
    '<div id="sosPanel"></div>';

  dialog.querySelector('#sosClose').onclick=()=>dialog.close();
  dialog.querySelectorAll('.sos-tab').forEach(b=>{
    b.onclick=()=>{
      const next=Number(b.dataset.tab);
      if(next!==tab){stopBreath();tab=next;renderDialog()}
    };
  });

  const panel=dialog.querySelector('#sosPanel');
  if(tab===0)renderBreathView(panel);
  else if(tab===1)renderGroundView(panel);
  else renderHelpView(panel);
}

function openSOS(startTab=0){
  tab=startTab;
  if(!dialog){
    dialog=document.createElement('dialog');
    dialog.className='sos-dialog';
    dialog.id='agaiiSosDialog';
    dialog.setAttribute('aria-labelledby','sosTitle');
    dialog.addEventListener('close',stopAll);
    document.body.append(dialog);
  }
  renderDialog();
  if(!dialog.open)dialog.showModal();
}

fab.onclick=()=>openSOS(0);
window.addEventListener('pagehide',stopAll);
new MutationObserver(syncFab).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

window.agaiiSOS={open:openSOS,close:()=>{if(dialog?.open)dialog.close()}};
})();
