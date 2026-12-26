(()=>{
'use strict';
const root=document.documentElement;
const DATE_KEY='agaii.poli12.date.v1';
const langIdx=()=>{const i=['ckb','ar','en'].indexOf((root.lang||'ckb').toLowerCase());return i<0?0:i};
const t=s=>s.split('|')[langIdx()];

function defaultExamDate(){
  const now=new Date();
  let y=now.getFullYear();
  if(now.getMonth()>5||(now.getMonth()===5&&now.getDate()>20))y++;
  return y+'-06-01';
}

let examDate=defaultExamDate();
try{
  const saved=localStorage.getItem(DATE_KEY);
  if(saved&&/^\d{4}-\d{2}-\d{2}$/.test(saved))examDate=saved;
}catch{}
let activeTab=0; // 0 = Student Survival, 1 = Parents Guide

const studentTips=[
  ['خەو بەشێکە لە خوێندن|النوم جزء من المذاكرة|Sleep locks in memory','مێشک لە کاتی خەودا زانیارییەکان دەباتە یادەوەریی درێژخایەن. ٧ کاتژمێر خەو لە شەونخوونیی بێسەرنج زۆر کاریگەرترە.|الدماغ يثبّت المعلومات أثناء النوم. ٧ ساعات نوم أفيد بكثير من السهر المرهق.|Your brain consolidates facts during deep sleep. 7 hours of sleep beats an exhausted all-nighter.'],
  ['خۆت بە کاتژمێری هاوڕێکەت مەپێوە|لا تقارن ساعاتك بغيرك|Stop comparing study hours','٤ کاتژمێر خوێندنی چالاک (بە داخستنی کتێب) لە ١٠ کاتژمێر سەیرکردنی پەڕە بە ماندوویی باشترە.|٤ ساعات تركيز حقيقي أفضل من ١٠ ساعات قراءة مشتتة.|4 hours of active recall beats 10 hours of tired rereading.'],
  ['یاسای ٥ خولەک بۆ دەستپێکردن|قاعدة ٥ دقائق للبدء|The 5-minute start rule','کاتێک هەست بە قورسی و ترس دەکەیت، مەڵێ «هەموو بەشەکە دەخوێنم» — بڵێ «تەنها ٥ خولەک و یەک پرسیار».|عندما تشعر بالتثاقل لا تقل «سأنهي الفصل» — قل «٥ دقائق وسؤال واحد فقط».|When overwhelmed, don’t aim for a whole chapter — commit to just 5 minutes and 1 question.'],
  ['بەهای تۆ = نمرەی پۆلی ١٢ نییە|قيمتك ليست درجتك|Your worth ≠ your exam score','پۆلی ١٢ قۆناغێکی گرنگە، بەڵام تاکە ڕێگای سەرکەوتن نییە لە ژیاندا. مرۆڤایەتی و تەندروستیت لەپێش هەموو شتێکە.|الصف ١٢ محطة مهمة لكنها ليست الطريق الوحيد للنجاح. صحتك النفسية أهم من أي رقم.|Poli 12 matters, but it is never the only path to a good life. Your health always comes first.']
];

const parentTips=[
  ['هەرگیز بەراوردی مەکە بە کەسی تر|لا تقارنه بأقاربه أو زملائه|Never compare with cousins or classmates','«ببینە کوڕی فڵان چەند دەخوێنێت» تەنها شەرم و ترس زیاد دەکات و سەرنج دەکوژێت.|جملة «انظر لابن فلان» تزيد القلق وتضعف التركيز والثقة.|Comparing your child to others raises anxiety and actually hurts memory and performance.'],
  ['ستایشی هەوڵەکەی بکە نەک تەنها ٩٩٪|امدح الجهد لا الدرجة فقط|Praise effort, not just 99%','بڵێ: «دەبینم چەند ماندوو دەبیت و شانازیت پێوە دەکەم، ئەنجام هەرچییەک بێت.»|قل: «أرى تعبك واجتهادك وأنا فخور بك مهما كانت النتيجة.»|Say: “I see how hard you are working and I’m proud of you no matter the score.”'],
  ['ماڵێکی ئارام لە کاتی تاقیکردنەوەدا|وفّر بيتاً هادئاً بلا توتر|Keep home calm and safe','لەبری پرسیاری بەردەوامی «چەندت تەواو کرد؟»، بپرسە: «چیت بۆ بهێنم؟ کەمێک پشووت دەوێت؟»|بدلاً من «كم أنهيت؟» اسأل: «هل تحتاج شيئاً؟ هل تريد استراحة قصيرة؟»|Instead of “How many pages did you finish?”, ask “Can I bring you tea or help you take a short break?”'],
  ['پشتیوانی بیت دوای تاقیکردنەوەیەکی قورس|كن سنداً بعد الامتحان الصعب|Support them after a hard paper','ئەگەر بە گریانەوە گەڕایەوە، لۆمەی مەکە — لەباوەشی بگرە و بڵێ «ئەمە تێپەڕی، با پشوو بدەیت بۆ سبەی».|إن عاد محبطاً لا تلمه — استمع له وذكّره أن الخطأ لا ينهي مستقبله.|If they come home upset, skip criticism — offer warmth so they can recover for the next exam.']
];

function daysLeft(){
  const target=Date.parse(examDate+'T00:00:00Z');
  const now=new Date();
  const todayUtc=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
  return Math.round((target-todayUtc)/86400000);
}

function render(){
  const main=document.querySelector('main');
  const anchor=document.getElementById('stress');
  if(!main||!anchor)return;
  let box=document.getElementById('poli12Suite');
  if(!box){
    box=document.createElement('section');
    box.id='poli12Suite';
    box.className='p12-wrap';
    anchor.before(box);
  }
  const left=daysLeft();
  const badgeText=left>0
    ? left+' '+t('ڕۆژ ماوە بۆ وزاری|يوماً للامتحان الوزاري|days to exams')
    : left===0
      ? t('ئەمڕۆ ڕۆژی تاقیکردنەوەیە — سەرکەوتوو بیت!|اليوم يوم الامتحان — بالتوفيق!|Exam day — you’ve got this!')
      : t('بەرواری تاقیکردنەوەی داهاتووت دیاری بکە|حدّد تاريخ امتحانك القادم|Set your next exam date');

  const tips=activeTab===0?studentTips:parentTips;
  const parentShareText=t(
    'ڕێبەری خێرا بۆ دایک و باوکی خوێندکارانی پۆلی ١٢ (لە ئاگایی):\n١) هەرگیز بەراوردی مەکە بە کەسی تر.\n٢) ستایشی هەوڵەکەی بکە نەک تەنها نمرە.\n٣) لەبری پرسیاری بەردەوامی «چەندت خوێند؟»، بپرسە «چۆن یارمەتیت بدەم؟»\n٤) دڵنیای بکەرەوە بەهای ئەو لە هەموو نمرەیەک گەورەترە.\nhttps://ahmed0sattar.github.io/Agaii/study.html|دليل سريع لأهالي طلبة الصف ١٢ (من Agaii):\n١) لا تقارنه بغيره.\n٢) امدح جهده لا الدرجة فقط.\n٣) اسأله كيف تساعده بدلاً من الضغط.\n٤) ذكّره أن قيمته أكبر من أي درجة.\nhttps://ahmed0sattar.github.io/Agaii/study.html?lang=ar|Quick Guide for Grade 12 Parents (from Agaii):\n1) Never compare them with cousins or classmates.\n2) Praise effort, not just 99%.\n3) Ask how you can support them instead of pressuring.\n4) Remind them their worth is bigger than any score.\nhttps://ahmed0sattar.github.io/Agaii/study.html?lang=en'
  );

  box.innerHTML=
    '<div class="p12-head">'+
      '<h2>🎓 '+t('پشتگیریی پۆلی ١٢ و دایک و باوکان|دعم الصف ١٢ والأهالي|Poli 12 & Parents Survival Suite')+'</h2>'+
      '<span class="p12-badge">⏳ '+badgeText+'</span>'+
    '</div>'+
    '<p class="p12-sub">'+t('ئامرازی تایبەت بۆ خوێندکارانی پۆلی ١٢ و زانکۆ لە کوردستان — لەگەڵ ڕێبەری هاوبەشکردن بۆ دایک و باوکان.|أدوات عملية لطلبة الصف ١٢ والجامعة مع دليل قابل للمشاركة للأهالي.|Dedicated mental survival tools for Poli 12 & university students — plus a shareable Parents’ Guide.')+'</p>'+
    '<div class="p12-bar">'+
      '<label>'+t('بەرواری یەکەم تاقیکردنەوە|تاريخ أول امتحان|First exam date')+': <input type="date" id="p12Date" value="'+examDate+'"></label>'+
      '<button type="button" class="p12-btn go" id="p12Calm">🫁 '+t('ئارامبوونەوەی ٣ خولەک پێش تاقیکردنەوە|تهدئة ٣ دقائق قبل الامتحان|3-Min Pre-Exam Reset')+'</button>'+
      '<a class="p12-btn" href="'+['media.html','ar-media.html','en-media.html'][langIdx()]+'#relax">🎧 '+t('دەنگی قاوەیی بۆ سەرنج|ضوضاء بنية للتركيز|Focus Brown Noise')+'</a>'+
    '</div>'+
    '<div class="p12-tabs" role="tablist">'+
      '<button type="button" class="p12-tab" role="tab" aria-selected="'+(activeTab===0)+'" data-t="0">'+t('بۆ خوێندکار (پۆلی ١٢)|للطالب (الصف ١٢)|For Students (Poli 12)')+'</button>'+
      '<button type="button" class="p12-tab" role="tab" aria-selected="'+(activeTab===1)+'" data-t="1">'+t('بۆ دایک و باوکان ❤️|للأهل ❤️|For Parents ❤️')+'</button>'+
    '</div>'+
    '<ul class="p12-list">'+tips.map(([h,b])=>'<li class="p12-item"><b>'+t(h)+'</b>'+t(b)+'</li>').join('')+'</ul>'+
    (activeTab===1
      ? '<div class="p12-share">'+
          '<a class="p12-btn wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(parentShareText)+'">'+t('ناردن بۆ گرووپی خێزان لە واتساپ|مشاركة مع العائلة عبر واتساب|Share with family on WhatsApp')+'</a>'+
          '<button type="button" class="p12-btn" id="p12Copy">'+t('کۆپیکردنی ڕێبەری دایک و باوک|نسخ دليل الأهل|Copy Parents’ Guide')+'</button>'+
          '<span class="p12-status" id="p12Msg" role="status"></span>'+
        '</div>'
      : '');

  box.querySelector('#p12Date').onchange=e=>{
    if(e.target.value){examDate=e.target.value;try{localStorage.setItem(DATE_KEY,examDate)}catch{}render()}
  };
  box.querySelector('#p12Calm').onclick=()=>{if(window.agaiiSOS)window.agaiiSOS.open(0)};
  box.querySelectorAll('.p12-tab').forEach(b=>{b.onclick=()=>{activeTab=Number(b.dataset.t);render()}});
  const cp=box.querySelector('#p12Copy');
  if(cp)cp.onclick=async()=>{
    try{await navigator.clipboard.writeText(parentShareText);box.querySelector('#p12Msg').textContent=t('✓ کۆپی کرا!|✓ تم النسخ!|✓ Copied!')}
    catch{box.querySelector('#p12Msg').textContent=t('کۆپی نەکرا|تعذّر النسخ|Copy failed')}
  };
}

render();
new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['lang']});
})();
