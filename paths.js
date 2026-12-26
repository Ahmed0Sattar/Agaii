(()=>{
const langs=['ckb','ar','en'],key='agaii.paths.v1',$=id=>document.getElementById(id);
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const groups=['ڕێکخستنی ڕۆژێکی قەرەباڵغ|تنظيم يوم مزدحم|Manage a busy day','پشکنینی گریمانەکان|مراجعة الافتراضات|Check assumptions','پەیوەندی لەگەڵ خەڵک|التواصل مع الآخرين|Connect with others'];
// Topic, scenario, preferred reply, distractor, coaching, second scenario, preferred reply, distractor
const cards=[
['stress','ئەمڕۆ پێنج ئەرکت هەیە. لە کوێ دەست پێدەکەیت؟|عندك خمس مهام اليوم. من أين تبدأ؟|Five tasks are due today. Where do you start?',
'دیاری دەکەم کامیان دەتوانم دابەش بکەم|أحدّد مهمة يمكن تقاسمها|Find one task I can share','هەموویان پێکەوە دەست پێدەکەم|أبدأ بها كلها معاً|Start all five together',
'یەک ئەرک هەڵبژێرە و بەشێکی بچووک دیاری بکە.|اختر مهمة وحدّد جزءاً صغيراً منها.|Pick one demand and name a small part of it.',
'ڕاپۆرتەکە زۆر درێژە. یەکەم هەنگاو چییە؟|التقرير طويل. ما الخطوة الأولى؟|A report feels huge. What is a first step?','سێ سەردێڕ بنووسە|اكتب ثلاثة عناوين|Write three headings','لە یەک دانیشتندا تەواوی بکە|أنهِه في جلسة واحدة|Finish it in one sitting'],
['problem-solving','وانەکانت کەڵەکە بوون. کام پرسیار یارمەتیدەرە؟|تراكمت الدروس. أي سؤال يساعدك؟|You are behind in class. Which question helps you act?',
'ئێستا کام لاپەڕە بخوێنمەوە؟|أي صفحة أراجع الآن؟|Which page can I review now?','بۆچی هەمیشە وام؟|لماذا أنا هكذا دائماً؟|Why am I always like this?',
'نیگەرانییەکە بکە بە پرسیارێک کە بتوانیت ئەمڕۆ وەڵامی بدەیتەوە.|حوّل القلق إلى سؤال يمكنك الإجابة عنه اليوم.|Turn a worry into a question you can answer today.',
'کاتت کەمە. کام پرسیار دیاریکراوە؟|وقتك ضيق. أي سؤال محدّد؟|Time is tight. Which question is specific?','کام دیدار دوا بخەم؟|أي موعد أؤجّل؟|Which meeting can I move?','بۆچی کات بەس نییە؟|لماذا لا يكفي الوقت؟|Why is there never enough time?'],
['mindfulness','کاتی خوێندنەوە بیرت دەچێتە شوێنێکی تر. چی دەکەیت؟|شرد ذهنك أثناء القراءة. ماذا تفعل؟|Your mind wanders while reading. What could you do?',
'بە هێمنی دەگەڕێمەوە بۆ دێڕەکە|أعود بهدوء إلى السطر|Gently return to the line','دەبێت هەموو بیرێک ڕابگرم|يجب أن أوقف كل الأفكار|Stop every thought first',
'کاتێک سەرنجت لادەدات، بە هێمنی بیگەڕێنەوە بۆ یەک شت.|حين يتشتت انتباهك أعِده بلطف إلى شيء واحد.|When you notice a distraction, gently return to one thing.',
'گوێ لە باران دەگریت و یادت بە کار دەکەوێتەوە. چی دەکەیت؟|وأنت تستمع للمطر تذكّرت العمل. ماذا تفعل؟|Listening to rain, you remember work. What next?','دووبارە گوێ لە دەنگەکە دەگرم|أعود إلى صوت المطر|Listen to the rain again','خۆم سەرزەنشت دەکەم|ألوم نفسي على الشرود|Blame myself for drifting'],
['reframe','هاوڕێکەت وەڵامی نەداوەتەوە. دڵنیایت لە چی؟|لم يردّ صديقك. ما الذي تعرفه يقيناً؟|A friend has not replied. What do you know for sure?',
'هێشتا وەڵام نەهاتووە|لم يصل رد بعد|No reply has arrived yet','لێم تووڕەیە|هو غاضب مني|They are angry with me',
'ئەوەی بینیت لەوەی پێت وایە جیا بکەوە.|افصل ما لاحظته عمّا افترضته.|Separate what you observed from what you guessed.',
'مامۆستا لە کاتژمێرەکەی ڕوانی. چی بینیت؟|نظر المدرس إلى ساعته. ماذا رأيت؟|A teacher glances at a watch. What did you see?','سەیری کاتژمێرەکەی کرد|نظر إلى الساعة|A glance at a watch','بێزار بوو|شعر بالملل|Boredom'],
['esteem','لە تاقیکردنەوەدا هەڵەت کرد. کام وەسف وردترە؟|أخطأت في اختبار. أي وصف أدقّ؟|You made a mistake on a test. Which description is more precise?',
'پرسیاری سێیەمم تێکەڵ کرد|التبس عليّ السؤال الثالث|I mixed up question three','من شکستخواردم|أنا فاشل|I am a failure',
'باسی ڕووداوەکە بکە بەبێ حوکمدان لەسەر بەهای خۆت.|صِف الموقف دون الحكم على قيمتك.|Describe the event without judging your worth.',
'پاسەکەت لەدەست چوو. کام وەسف وردە؟|فاتتك الحافلة. أي وصف دقيق؟|You missed a bus. Which description sticks to the event?','پێنج خولەک دواکەوتم|تأخرت خمس دقائق|I was five minutes late','هەرگیز پشتم پێ نابەسترێت|لا يمكن الاعتماد عليّ أبداً|I am always unreliable'],
['daily','دەڵێیت زیاتر دەجوڵێم. کام پلان ڕوونترە؟|تريد أن تتحرّك أكثر. أي خطة أوضح؟|You want to move more. Which plan is clearer?',
'دوای نیوەڕۆ پێنج خولەک دەڕۆم|أمشي خمس دقائق بعد الغداء|Walk five minutes after lunch','ڕۆژێک دەست پێدەکەم|سأبدأ يوماً ما|I will start someday',
'بۆ هەنگاوێکی بچووک کاتێک دیاری بکە.|حدّد وقتاً لخطوة صغيرة.|Give one small action a time.',
'دەتەوێت پشوویەک بدەیت. کام پلان دیاریکراوە؟|تريد استراحة. أي خطة محدّدة؟|You want a break. Which plan is concrete?','دوای وانەکە چای دەخۆمەوە|أشرب الشاي بعد الدرس|Have tea after class','دواتر پشوو دەدەم|أرتاح لاحقاً|Rest later'],
['relations','هاوڕێکەت ڕۆژێکی قورسی هەبووە. چی دەڵێیت؟|مرّ صديقك بيوم صعب. ماذا تقول؟|A friend had a hard day. What could you ask?',
'گوێت لێ بگرم یان پێکەوە چارەسەر بدۆزینەوە؟|أستمع لك أم نفكّر بحل معاً؟|Would you like me to listen or help plan?','دەزانیت دەبێت چی بکەیت؟|أتعرف ما يجب عليك فعله؟|Do you know what you have to do?',
'پێش ئامۆژگاری، بپرسە چ جۆرە یارمەتییەکی دەوێت.|اسأل عن نوع الدعم المطلوب قبل تقديم النصيحة.|Ask what support they want before giving advice.',
'دەڵێت تەنها گوێم لێ بگرە. چی دەکەیت؟|قال إنه يريد من يستمع فقط. ماذا تفعل؟|They ask you just to listen. What next?','کات دەدەم قسە بکات|أترك له وقتاً ليتحدث|Give them time to talk','دەست بە ئامۆژگاری دەکەم|أبدأ بالنصائح|Start listing solutions'],
['loneliness','بیرت لە هاوڕێیەک دەکەیت. کام بانگهێشت ڕوونترە؟|اشتقت لصديق. أي دعوة أوضح؟|You miss a friend. Which invitation is clearer?',
'ئەم ئێوارەیە دە خولەک قسە بکەین؟|نحكي عشر دقائق هذا المساء؟|Free for a ten-minute call tonight?','ڕۆژێک قسە بکەین|لنتحدث يوماً ما|We should talk sometime',
'کاتێک پێشنیار بکە و بوار بۆ وەڵام بهێڵەوە.|اقترح وقتاً واترك مجالاً للرد.|Suggest a time and leave room for their reply.',
'کام پێشنیار ئاسانترە بۆ وەڵامدانەوە؟|أي اقتراح أسهل للإجابة؟|Which offer is easier to respond to?','هەینی کاتی چات هەیە؟|هل يناسبك شاي يوم الجمعة؟|Would tea on Friday work?','زیاتر یەکتر ببینین|لنلتقِ أكثر|We should meet more'],
['anger','لە گفتوگۆدا تووڕە دەبیت. چۆن داوای پشوو دەکەیت؟|بدأت تغضب. كيف تطلب استراحة؟|You feel angry in a discussion. How can you ask for a pause?',
'با دە خولەک پشوو بدەین و بگەڕێینەوە|لنسترح عشر دقائق ثم نعود|Can we take ten minutes and come back?','تۆ هەمیشە کێشە دروست دەکەیت|أنت دائماً تسبّب المشاكل|You always cause problems',
'پێویستیی خۆت بەبێ تاوانبارکردنی بەرامبەرەکەت دەرببڕە.|عبّر عن حاجتك دون لوم الطرف الآخر.|Name what you need without blaming the other person.',
'نامەیەک بێزاری کردوویت. کام وەڵام داوای کات دەکات؟|أزعجتك رسالة. أي رد يطلب وقتاً؟|A message upsets you. Which reply asks for time?','کەمێک کاتم دەوێت پێش وەڵامدانەوە|أحتاج بعض الوقت قبل الرد|I need a little time before I reply','تۆ هەرگیز گوێ ناگریت|أنت لا تستمع أبداً|You never listen']
];
let lastReview=false,state=Array(9).fill(0),group=0,save=false,active=-1,result=null,swap=false;
const lesson=$('lesson'),summary=$('summary'),err=()=>$('error').textContent=t('پاشەکەوتکردن بەردەست نییە.|تعذّر تعديل التخزين.|Could not update browser storage.');
try{let p=JSON.parse(localStorage.getItem(key));if(p&&Array.isArray(p.s)&&p.s.length===9&&p.s.every(x=>[0,1,2,3].includes(x))&&[0,1,2].includes(p.g)){state=p.s;group=p.g;save=true}}catch{}
function persist(){
 try{if(save)localStorage.setItem(key,JSON.stringify({s:state,g:group}));else localStorage.removeItem(key);$('error').textContent='';return true}catch{err();return false}
}
function node(parent,tag,text,fn){
 const el=document.createElement(tag);el.textContent=text;parent.append(el);if(fn)el.onclick=fn;return el
}
const subset=g=>state.slice(g*3,g*3+3),count=g=>subset(g).filter(x=>x>=2).length;
function next(){
 const a=subset(group),j=a.includes(0)?a.indexOf(0):a.indexOf(1);
 active=j<0?-1:group*3+j;result=null;swap=Math.random()<.5
}
function refresh(){render();lesson.focus({preventScroll:true});lesson.scrollIntoView({block:'nearest'})}
function choose(g){group=g;if(save)persist();next();refresh()}
function render(){
 document.documentElement.lang=langs[i];document.documentElement.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);render()}});
 $('home').href=['./','ar.html','en.html'][i];$('well').href='wellness.html?lang='+langs[i];$('well').textContent=t('کاتێک بۆ خۆم|وقت لنفسي|My wellness');
 $('title').textContent=document.title=t('ڕێگای فێربوونم|مسارات التعلّم|My learning paths');
 const simLink=document.getElementById('simLink')||document.createElement('a');simLink.id='simLink';simLink.className='source';simLink.style.cssText='display:inline-flex;margin-inline-end:16px;min-height:44px;align-items:center';simLink.href='conversations.html?lang='+langs[i];simLink.textContent=['ڕاهێنانی گفتوگۆ','تدريب على الحوار','Conversation practice'][['ckb','ar','en'].indexOf(langs[i])];$('well').before(simLink);
$('intro').textContent=t('ئامانجێک هەڵبژێرە. ئەگەر هەڵەت کرد بە نموونەیەکی تر ڕاهێنان دەکەیت.|اختر هدفاً. عند الخطأ ستتدرّب على مثال آخر.|Choose a goal. If you miss a question, you’ll get another example to try.');
 $('paths').replaceChildren();lesson.replaceChildren();summary.replaceChildren();
 groups.forEach((g,j)=>{let b=node($('paths'),'button',t(g),()=>choose(j));b.setAttribute('aria-pressed',j===group);if(window.topicArt)b.prepend(window.topicArt(cards[j*3][0]));node(b,'bdi',count(j)+' / 3')});
 const label=t(groups[group]),bar=node(lesson,'progress','');bar.max=3;bar.value=count(group);bar.setAttribute('aria-label',label);
 if(active<0){
 node(lesson,'h2','✓ '+label);
 node(lesson,'p',t('هەر سێ ڕاهێنانەکەت تەواو کرد. ئەمڕۆ کامیان بەکاردەهێنیت؟|أكملت التمارين الثلاثة. أيّها ستجرّب اليوم؟|All three skills complete. Which will you use today?'));
 const g=groups.findIndex((_,j)=>count(j)<3);if(g>=0)node(lesson,'button',t(groups[g]),()=>choose(g)).className='go';
 }else{
 const c=cards[active],review=state[active]===1;
 if(result===null){
 node(lesson,'small',review?t('دووبارە ڕاهێنان|مراجعة|Review'):label);
 node(lesson,'h2',t(c[review?5:1]));
 for(const good of [!swap,swap])node(lesson,'button',t(c[(review?6:2)+(good?0:1)]),()=>{
 lastReview=review;result=good;state[active]=good?(review?3:2):1;if(save)persist();refresh()
 })
 }else{
 node(lesson,'h2',result?t('هەڵبژاردەیەکی گونجاوە|اختيار مناسب|Good choice'):t('جارێکی تر تاقی بکەوە|جرّب مرة أخرى|Try again'));
 node(lesson,'p',t(c[4]));
 if(!result)node(lesson,'p','✓ '+t(c[lastReview?6:2]));
 node(lesson,'button',t('دواتر|التالي|Continue'),()=>{next();refresh()}).className='go';
 }
 const read=node(lesson,'a',t('بابەتەکە بخوێنەوە|اقرأ عن الموضوع|Read the guide')+' ↗');read.href=langs[i]+'-'+c[0]+'.html';read.target='_blank';read.rel='noopener noreferrer'
 }
 node(summary,'h2',t('پێشکەوتنی ڕاهێنان|تقدّم التمارين|Practice progress'));
 node(summary,'div',t('تەواوکراو|مكتمل|Completed')+' '+state.filter(x=>x>=2).length+' / 9 · '+t('بۆ پێداچوونەوە|للمراجعة|To review')+' '+state.filter(x=>x===1).length+' · '+t('دوای پێداچوونەوە|أُنجز بعد المراجعة|Completed after review')+' '+state.filter(x=>x===3).length);
 node(summary,'p',t('ئەمە تەنها ڕاهێنانە، هەڵسەنگاندنی دەروونی نییە. ئەگەر پاشەکەوت بکەیت هەرکەسێک ئەم وێبگەڕە بەکاربهێنێت دەیبینێت.|هذا تدريب فقط وليس تقييماً نفسياً. إذا حفظت التقدّم يمكن لأي شخص يستخدم المتصفح رؤيته.|This tracks practice only. It is not a mental health assessment. Saved progress is visible to anyone using this browser.'));
 node(summary,'button',save?t('سڕینەوەی پاشەکەوت|إزالة الحفظ|Remove saved copy'):t('لە وێبگەڕ پاشەکەوت بکە|حفظ في المتصفح|Save in this browser'),()=>{save=!save;if(!persist())save=!save;render()});
 node(summary,'button',t('دەستپێکردنەوەی ئەم ڕێگایە|إعادة هذا المسار|Restart this path'),()=>{if(confirm(t('پێشکەوتنی ئەم ڕێگایە بسڕیتەوە؟|مسح تقدّم هذا المسار؟|Clear progress for this path?'))){state.fill(0,group*3,group*3+3);choose(group)}})
}
next();render()
})();
