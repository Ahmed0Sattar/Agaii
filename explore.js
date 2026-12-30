// Keep Chrome's install offer for remind.js, which loads later
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.agaiiInstallEvent=e});
(()=>{
const root=document.documentElement,isHome=!!document.querySelector('.intro'),q=s=>document.querySelector(s),langs=['ckb','ar','en'];
let lang,i,tools,home;
const t=s=>s.split('|')[i],key='agaii.shortcuts.v1',defaults=['academy','relax','games','wellness'];
const icons={
 podcast:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V6M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
 academy:'M2 9l10-5 10 5-10 5z M6 12v5q6 5 12 0v-5 M22 9v7',
 relax:'M2 9Q7 3 12 9T22 9 M2 15Q7 9 12 15T22 15',
 games:'M9 6h6q5-2 6 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-8 6-6Z M6 11h4m-2-2v4m8-3h.3m2 2h.3',
 wellness:'M12 21Q-4 10 5 5Q9 3 12 8Q15 3 19 5Q28 10 12 21Z',
 lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 media:'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z',
 paths:'M5 20h11a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h11m-3-3 3 3-3 3',
 conversations:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
 topics:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 doctors:'M3 3h18v18H3zM7 12h10M12 7v10',
 help:'M12 21Q-4 10 5 5Q9 3 12 8Q15 3 19 5Q28 10 12 21ZM12 10v6M9 13h6',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
function icon(k){return '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+icons[k]+'"/></svg>'}
function make(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e}
let pins=defaults;
try{const ids=JSON.parse(localStorage.getItem(key));if(Array.isArray(ids)&&ids.length===4&&new Set(ids).size===4&&ids.every(k=>Object.hasOwn(icons,k)&&k!=='all'&&k!=='help'))pins=ids;
if(!isHome&&q('link[href="topic.css"]')){const p=localStorage.getItem('agaii-theme');if(['midnight','dark','ocean','forest'].includes(p))root.dataset.palette=p}
// Dark colours in the tool styles hang on this class. The home page sets it itself.
if(!isHome){const night=matchMedia('(prefers-color-scheme:dark)'),mark=()=>{const p=root.dataset.palette;root.classList.toggle('dark',p?p==='midnight'||p==='dark':night.matches)};mark();night.addEventListener?.('change',mark)}
}catch{}
const sheet=make('dialog','toolSheet');sheet.setAttribute('aria-labelledby','toolTitle');document.body.append(sheet);
const trigger=(isHome&&q('.toolArea .toolOpen'))||make('button','toolOpen');trigger.onclick=()=>open(false);
const bar=make('div','toolRow'),grid=make('div','toolGrid'),area=q('.toolArea')||make('div','toolArea wrap'),edit=make('button','toolEdit');
edit.onclick=()=>open(true);

if(isHome){
 bar.append(make('h2','shortTitle'),edit);area.append(trigger,bar,grid);
}else{
 bar.append(trigger,make('a','toolBack'));q('header').after(bar)
}
function tile(k){
 const [href,label]=tools[k],a=make('a','toolTile');a.href=href;a.dataset.tool=k;
 a.innerHTML='<span>'+icon(k)+'</span>';a.append(make('b','',label));a.onclick=()=>sheet.close();return a
}
function doneToday(d=new Date()){
 try{
  const days=JSON.parse(localStorage.getItem('agaii.daily.v1'))?.days;
  return Array.isArray(days)&&days.includes(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
 }catch{return false}
}
// Each destination has one place in the directory. Anchors keep distinct activities.
function directory(){
 const page=id=>id+'.html?lang='+lang;
 const sections=[
  ['یارمەتی و چاودێری|الدعم والرعاية|Help and care',[
   [home+(i?'#support':'#help'),t('ئێستا یارمەتیم دەوێت|أحتاج مساعدة الآن|I need help now')],
   [page('guide'),t('ئامانج و ڕێنمایی ئاگایی|هدف ئاگایی ودليل الاستعمال|The aim of Agaii and how to use it')],
   [page('feelings'),t('ڕاستی هەستەکەم چییە؟|شنو حقيقة إحساسي؟|What am I really feeling?')],
   [page('hard'),t('ئەو شتانەی ناتوانین باسیان بکەین|أشياء ما نگدر نحچي بيها|Things we cannot talk about')],
   [page('teach'),t('چۆن بە خێزانەکەم بڵێم؟|شلون أشرح لأهلي؟|Explain it to my family')],
   [page('first-visit'),t('یەکەم سەردانم بۆ پزیشکی دەروونی|أول زيارة إلي للطبيب النفسي|My first psychiatric appointment')],
   [page('directory'),t('لە کوێ یارمەتی وەربگرم؟|وين ألگى مساعدة؟|Where can I get help?')],
   [page('firstaid'),t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid')],
   [page('chat'),t('چاتی ئاگایی|دردشة ئاگایی|Agaii Chat')],
   [page('help'),t('یارمەتیی گونجاو بدۆزەرەوە|شلون تلگى المساعدة المناسبة؟|Find the Right Help')],
   tools.doctors,
   [page('now'),t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?')],
   [page('health'),t('تەندروستیی خێزان|صحة العائلة|Family Health')],
   [page('reset'),t('ڕێگەیەک لە ١٢ خولەکدا|١٢ دقيقة لنفسك|A 12-minute reset')],
   [page('check'),t('خۆپشکنین بۆ پزیشک|فحص ذاتي للطبيب|Self-check for the doctor')],
   [page('treat'),t('دەرمانە دەروونییەکان و چارەسەر|الأدوية النفسية والعلاج|Psychiatric medicines and treatment')],
   [page('visit'),t('ئامادەکاری بۆ پزیشک|التحضير لزيارة الطبيب|Prepare for a doctor visit')]]],
  ['ڕۆژی من|يومي|My day',[
   [page('daily'),t('ئەمڕۆ|اليوم|Today')],
   [page('news'),t('هەواڵی ڕۆژانەی دەروونناسی|أخبار الطب النفسي اليومية|Daily Psych & Psychiatry News')],
   [page('cards'),t('٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards')],
   [page('night'),t('پەناگەی شەو (خەو)|ملاذ الليل (النوم)|Night Sanctuary')],
   [page('daily')+'#myday',t('پلانی ڕۆژ و عادەتەکان|خطة اليوم والعادات|Planner and habits')],
   [page('worry-journal'),t('دەفتەری نیگەرانی|دفتر القلق|Worry journal')],
   [page('sleep-diary'),t('ڕۆژانەی خەو|يوميات النوم|Sleep diary')],
   [page('weekly'),t('هەفتەکەم|أسبوعي|Weekly insights')],tools.wellness,
   [page('program'),t('بەرنامەی کورت|برامج قصيرة|Short programmes')],
   [page('thought'),t('تاقیکردنەوەی بیرێک|مراجعة فكرة مقلقة|3-minute thought check')]]],
  ['بابەت و کۆرس|المواضيع والدورات|Topics and courses',[
   tools.topics,tools.academy,tools.paths,
   [page('start'),t('کام کۆرس بۆ منە؟|أي دورة تناسبني؟|Which course is for me?')],
   [page('story'),t('چیرۆکی هیوا (٥ بەش)|قصة هيوا (٥ أجزاء)|Hiwa’s story (5 parts)')],
   [page('course'),t('کۆرسی CBT|دورة CBT|CBT course')],
   [page('social-course'),t('کۆرسی ترس لە خەڵک|دورة القلق الاجتماعي|Social anxiety course')],
   [page('anxiety-course'),t('کۆرسی نیگەرانی|دورة القلق|Worry and anxiety course')],
   [page('sleep-course'),t('کۆرسی خەو|دورة النوم|Sleep course')],
   [page('depression-course'),t('کۆرسی خەمۆکی|دورة الاكتئاب|Depression course')],
   [page('ocd-course'),t('کۆرسی وەسواس|دورة الوسواس|OCD course')],
   [page('panic-course'),t('کۆرسی پانیک|دورة الهلع|Panic course')],
   [page('dictionary'),t('فەرهەنگی دەروونناسی|قاموس علم النفس|Psychology dictionary')],
   [page('students'),t('دەروونناسیی خوێندکار|نفسية الطالب|Student psychology')],
   [page('faith'),t('ئایین و دەروونناسی|الدين وعلم النفس|Psychology and faith')],
   [page('clinicians'),t('بۆ پزیشک و مامۆستایان|للأطباء والمعلمين|For clinicians and teachers')],
   [page('study'),t('خوێندن و تاقیکردنەوە|الدراسة والامتحانات|Study and exams')]]],
  ['پەیوەندی و گفتوگۆ|العلاقات والحوار|Relationships and conversations',[
   tools.conversations,[page('family'),t('خێزانی کوردی: حەوت ڕووداو|العائلة الكوردية: سبع مواقف|Kurdish family: seven scenes')],[page('say'),t('چی بڵێم؟|ماذا أقول؟|What should I say?')],
   [page('question'),t('پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day')],
   [page('together'),t('چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?')],
   [page('bonds'),t('پێش هاوسەرگیری|قبل الزواج|Before marriage')],
   [page('why'),t('بۆچی وا دەکات؟|لماذا نتصرف هكذا؟|Why do people behave this way?')],
   [page('discover'),t('خۆت بناسە|اكتشف نفسك|Discover yourself')]]],
  ['یاری و بیرەوەری|الألعاب والذاكرة|Games and memory',[
   tools.games,[page('bazaar'),t('ڕۆژێک لە قەیسەری · 3D|يوم في القيصرية · 3D|A Day in the Qaysari · 3D')],[page('palace'),t('کۆشکی بیرەوەری · 3D|قصر الذاكرة · 3D|Memory palace · 3D')],
   [page('focuslab'),t('تاقیگەی مێشک|مختبر العقل|Mind Lab')],
   [page('detective'),t('لێکۆڵەری مێشک|محقّق العقل|Mind Detective')],
   [page('life'),t('ئەگەر تۆ بوویتایە؟|لو كنت مكاني؟|Life simulator')],
   [page('arcade'),t('یاریگەی مێشک|ساحة العقل|Mind Arcade')],
   [page('gym'),t('ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym')],
   tools.lab]],
  ['دەنگ و چیرۆک|الصوت والقصص|Audio and stories',[
   [page('voice'),t('دەنگی ئاگایی|صوت ئاگایی|Agaii Voice')],tools.podcast,tools.relax,tools.media,[page('creator'),t('دروستکردنی کارتی چیرۆک|تصميم بطاقات القصص|Story card creator')]]]
 ];
 if(isHome&&!i){
  for(const a of document.querySelectorAll('.quick a[href^="#"]')){
   if(a.hash!=='#doctors')sections[2][1].push([a.hash,a.textContent.trim()]);
  }
 }
 const catalog=make('div','catalog'),seen=new Set();
 for(const [heading,items] of sections){
  const group=make('details','shelf'),links=make('div','shelfLinks');
  group.append(make('summary','',t(heading)),links);
  for(const [href,label] of items){
   if(seen.has(href))continue;
   seen.add(href);
   const a=make('a','',label);a.href=href;a.onclick=()=>sheet.close();links.append(a);
  }
  if(!catalog.children.length)group.open=true;
  catalog.append(group);
 }
 return catalog;
}
const topicNames={
 "depression": "خەمۆکی|الاكتئاب|Depression",
 "anxiety": "تێکچوونی نیگەرانی|القلق|Anxiety",
 "bipolar": "تێکچوونی دووجەمسەری|اضطراب ثنائي القطب|Bipolar disorder",
 "trauma": "تێکچوونی دوای ڕووداوی ترسناک|اضطراب ما بعد الصدمة|Post-traumatic stress",
 "psychosis": "سایکۆز و شیزۆفرینیا|الذهان والفصام|Psychosis and schizophrenia",
 "daily": "چاودێریی خۆت|العناية بالنفس|Self-care",
 "adhd": "کەم‌سەرنجی و زۆرجووڵەیی|اضطراب نقص الانتباه وفرط الحركة|ADHD",
 "ocd": "وەسواس و کرداری ناچاری|الوسواس القهري|OCD",
 "relations": "پەیوەندیی تەندروست|العلاقات الصحية|Healthy relationships",
 "personality": "کەسایەتی|الشخصية|Personality",
 "sleep": "خەو و پشوودان|النوم والراحة|Sleep and rest",
 "panic": "هێرشی پانیک|نوبات الهلع|Panic attacks",
 "social": "نیگەرانیی کۆمەڵایەتی|القلق الاجتماعي|Social anxiety",
 "phobias": "فۆبیا|الرهاب|Phobias",
 "agoraphobia": "ئاگۆرافۆبیا|رهاب الساحات|Agoraphobia",
 "gad": "نیگەرانیی گشتی|القلق المعمّم|Generalised anxiety",
 "health-anxiety": "نیگەرانی لە تەندروستی|قلق المرض|Health anxiety",
 "bdd": "نیگەرانیی توند لە ڕواڵەت|اضطراب تشوّه صورة الجسم|Body dysmorphic disorder",
 "hoarding": "کۆکردنەوەی زۆری شت|اضطراب الاكتناز|Hoarding",
 "postnatal": "خەمۆکیی دوای منداڵبوون|اكتئاب ما بعد الولادة|Postnatal depression",
 "postpartum-psychosis": "سایکۆزی دوای منداڵبوون|ذهان ما بعد الولادة|Postpartum psychosis",
 "pms": "نیشانەکانی پێش سووڕی مانگانە|أعراض ما قبل الحيض|Premenstrual symptoms",
 "seasonal": "خەمۆکیی وەرزی|الاكتئاب الموسمي|Seasonal depression",
 "grief": "شین و لەدەستدان|الحزن بعد الفقد|Grief",
 "anger": "تووڕەیی|الغضب|Anger",
 "esteem": "بەهادان بە خۆت|تقدير الذات|Self-esteem",
 "loneliness": "هەستی تەنیایی|الوحدة|Loneliness",
 "stress": "فشاری دەروونی|الضغط النفسي|Stress",
 "reframe": "ڕوانینێکی تر بۆ بیرەکان|مراجعة الأفكار|Checking a thought",
 "problem-solving": "چارەسەرکردنی کێشە|حلّ المشكلات|Problem solving",
 "mindfulness": "ئاگایی لە ساتی ئێستا|اليقظة الذهنية|Mindful attention",
 "insomnia": "بێخەوی|الأرق|Insomnia",
 "apnoea": "وەستانی هەناسە لە خەودا|انقطاع النفس أثناء النوم|Sleep apnoea",
 "nightmares": "کابووس و ترسی شەوانە|الكوابيس|Nightmares",
 "paralysis": "فەلەجی خەو|شلل النوم|Sleep paralysis",
 "legs": "بێئارامیی قاچ|تململ الساقين|Restless legs",
 "autism": "ئۆتیزم لە منداڵاندا|التوحّد|Autism",
 "mutism": "بێدەنگی لە دۆخی دیاریکراودا|الصمت الانتقائي|Selective mutism",
 "separation": "نیگەرانیی جیابوونەوە|قلق الانفصال|Separation anxiety",
 "dyslexia": "دیسلێکسیا لە گەورەساڵاندا|عسر القراءة|Dyslexia",
 "tics": "تیکەکان|العرّات|Tics",
 "anorexia": "ئەنۆرێکسیا|القهم العصبي|Anorexia nervosa",
 "bulimia": "بولیمیا|النهام العصبي|Bulimia nervosa",
 "binge": "تێکچوونی زۆرخواردن|نوبات الأكل بنهم|Binge eating",
 "gambling": "زیانەکانی قومار|أضرار القمار|Gambling harms",
 "alcohol": "وابەستەیی بە ئەلکهول|الاعتماد على الكحول|Alcohol dependence",
 "smoking": "ئارەزووی جگەرە|الإقلاع عن التدخين|Quitting smoking",
 "memory": "کێشەی بیرەوەری|مشاكل الذاكرة|Memory problems",
 "dementia": "دیمێنشیا|الخرف|Dementia",
 "cbt": "چارەسەریی هزری و ڕەفتاری|العلاج السلوكي المعرفي|Cognitive behavioural therapy",
 "antidepressants": "دەرمانە دژەخەمۆکییەکان|مضادّات الاكتئاب|Antidepressants"
};
function fold(value){
 return value.normalize('NFKC').toLowerCase()
 .replace(/[\u064b-\u065f\u0640\u200b-\u200f]/g,'')
 .replace(/[يىێ]/g,'ی').replace(/ك/g,'ک').replace(/[ۀة]/g,'ە')
 .replace(/[أإآ]/g,'ا').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ۆ/g,'و')
 .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
function ranked(rows,input,category){
 const query=fold(input),words=query.split(' ');
 return rows.filter(r=>(!category||category===r.group)&&words.every(w=>r.key.includes(w)||r.body.includes(w)))
 .map(r=>({r,score:!query?0:r.names.includes(query)?5:r.names.some(n=>n.startsWith(query))?4:
  r.names.some(n=>n.includes(query))?3:r.key.includes(query)?2:words.every(w=>r.key.includes(w))?1:0}))
 .sort((a,b)=>b.score-a.score).map(x=>x.r)
}
function installSearch(page){
 const groups=['هەموو|الكل|All','ئامراز|أدوات|Tools','بابەت|مواضيع|Topics','یاری|ألعاب|Games','دەنگ|صوت|Audio'];
 const rows=[],media=tools.media[0];
 function add(group,url,names,extra='',body=''){
  const prior=rows.find(row=>row.url===url);
  if(prior){
   prior.key+=' '+fold(names+' '+extra);prior.body+=' '+fold(body);return;
  }
  rows.push({group,url,title:t(names),names:names.split('|').map(fold),
   key:fold(names+' '+extra+' '+groups[group]),body:fold(body)})
 }
 const names={
 academy:'ئەکادیمیا|الأكاديمية|Academy',paths:'ڕێگای فێربوون|مسارات التعلم|Learning paths',
 lab:'تاقیگە|المختبر|Psychology lab',conversations:'گفتوگۆ|تدريب الحوار|Conversations',
 games:'یاریگەی ٣ ڕەهەندیی مێشک|ألعاب العقل ثلاثية الأبعاد|3D Mind Games Arena',podcast:'ستۆدیۆی پۆدکاست|استوديو البودكاست|Podcast Studio',
 relax:'تێکەڵکەری دەنگ|مازج الأصوات|Calm Sound Mixer',media:'دەنگ و چیرۆک|صوت وقصص|Audio & stories',
 wellness:'کات بۆ خۆم|وقت لنفسي|My wellness',doctors:'پزیشکانی هەولێر|أطباء أربيل|Erbil specialists'
 };
 for(const [id,label] of Object.entries(names)){
  const aliases={
   doctors:'doctors psychiatrist doctor طبيب دكتور پزیشک',
   relax:'sleep sounds rain ocean forest brown noise خەو نوم',
   podcast:'پودکاست پادکاست بودكاست podcast audio guided session',
   games:'arena 3d game cube matrix tunnel labyrinth balance spatial daily seed challenge یاری سێ ڕەهەندی تونێل مێشک تەحەدا لعبة ثلاثية الأبعاد متاهة مكعب نفق تحدي'
  }
  add(id==='games'?3:['podcast','relax','media'].includes(id)?4:1,tools[id][0],label,aliases[id]||id)
 }
 add(1,i?'#support':'#help','یارمەتی|الدعم|Get help','emergency urgent help مساعدة طوارئ فریاکەوتن suicide suicidal kill myself i want to die self harm hurt myself خۆکوشتن خۆم بکوژم دەمەوێت بمرم نامەوێت بژیم ئازاری خۆم دەدەم انتحار أريد أن أموت أقتل نفسي أؤذي نفسي لا أريد العيش')
 add(1,page('chat'),'چاتی ئاگایی|دردشة ئاگایی|Agaii Chat','chatbot chat bot assistant چات دردشة بوت');
 add(1,page('help'),'یارمەتیی گونجاو بدۆزەرەوە|شلون تلگى المساعدة المناسبة؟|Find the Right Help','therapy therapist psychiatrist referral معالج نفسي علاج نفسي دەروونناس چارەسەر');
 add(1,'#notifications','🔔 ئاگادارکردنەوە و بیرهێنانەوەی ڕۆژانە|🔔 الإشعارات والتذكير اليومي|🔔 Daily Notifications & Reminders','notification notifications remind reminder alarm calendar install app pwa ئاگادارکردنەوە بیرهێنانەوە زەنگ دامەزراندن إشعار إشعارات تذكير منبه تثبيت التطبيق')
 add(1,page('creator'),'دروستکردنی کارتی چیرۆک|تصميم بطاقات القصص|Story card creator','creator studio');
 add(1,page('start'),'لە کوێوە دەست پێ بکەم؟|من أين أبدأ؟|Where do I start?','start here which course guide where do i begin help me choose کام کۆرس لە کوێوە دەستپێک ڕێنیشاندەر من أين أبدأ أي دورة دليل')
 add(1,page('social-course'),'کۆرسی ترس لە خەڵک|دورة القلق الاجتماعي|Social anxiety course','social anxiety shy shyness course public speaking blushing judged شەرم شەرمن ترس لە خەڵک قسەکردن خجل خوف من الناس رهاب اجتماعي')
 add(1,page('brave'),'هەنگاوی بوێری|خطوات شجاعة صغيرة|Small brave steps','brave steps social practice exposure confidence shy بوێری متمانە شەرم شجاعة ثقة خجل')
 add(1,page('anxiety-course'),'کۆرسی نیگەرانی|دورة القلق|Worry and anxiety course','worry anxiety course gad overthinking what if stress uncertainty نیگەرانی بیرکردنەوەی زۆر دڵەڕاوکێ قلق توتر تفكير زائد')
 add(1,page('worry-journal'),'دەفتەری نیگەرانی|دفتر القلق|Worry journal','worry journal prediction overthinking diary نیگەرانی پێشبینی دەفتەر قلق دفتر توقع')
 add(1,page('sleep-course'),'کۆرسی خەو|دورة النوم|Sleep course','sleep course insomnia cbt-i cannot sleep wake at night tired ramadan fajr night shift بێخەوی خەوم نایەت شەو ڕەمەزان أرق لا أنام نوم رمضان')
 add(1,page('sleep-diary'),'ڕۆژانەی خەو|يوميات النوم|Sleep diary','sleep diary log tracker hours خەو تۆمار کاتژمێر سجل النوم ساعات')
 add(1,page('depression-course'),'کۆرسی خەمۆکی|دورة الاكتئاب|Depression course','depression course sad low mood no energy tired hopeless behavioural activation خەمۆکی دڵتەنگ خەم وزە بێهیوا كآبة اكتئاب حزن تعب')
 add(1,page('ocd-course'),'کۆرسی وەسواس|دورة الوسواس|OCD course','ocd course obsessive compulsive washing checking intrusive thoughts scrupulosity wudu وەسواس شوشتن پشکنین دەستنوێژ نوێژ وسواس قهري وضوء غسل صلاة erp')
 add(1,page('panic-course'),'کۆرسی پانیک|دورة الهلع|Panic course','panic attack course fear heart racing palpitations dying هێرشی پانیک ترس دڵەکوتە دەمرم نوبة هلع خفقان خوف دورة')
 add(1,page('course'),'کۆرسی CBT|دورة CBT|CBT course','cbt course therapy lessons cognitive behavioural چارەسەری هزری ڕەفتاری کۆرس وانە دورة علاج معرفي سلوكي دروس exposure socratic formulation')
 add(3,page('detective'),'لێکۆڵەری مێشک|محقّق العقل|Mind Detective','detective mystery clues psychology evidence یاری بەڵگە أدلة تحقيق');
 add(1,page('daily')+'#myday','ڕۆژی من|يومي|My Day','mood planner habits مزاج هەست')
 for(const [id,label,extra] of [
 ['daily','پێنج خولەک بۆ خۆت|خمس دقائق لنفسك|Five minutes for you','daily check in'],
 ['news','هەواڵی ڕۆژانەی دەروونناسی و دەروونپزیشکی|أخبار علم النفس والطب النفسي اليومية|Everyday Psychology & Psychiatry News','news psychiatry psychology research study journal pubmed lancet jama who nimh science briefing هەواڵ توێژینەوە دەروونپزیشکی دەروونناسی زانست أخبار أبحاث دراسات الطب النفسي علم النفس'],
 ['cards','٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards','cards swipe story 5 cards daily instagram tiktok whatsapp کارت ستۆری پێنج کارت بطاقات ستوري'],
 ['night','پەناگەی شەو (خەو)|ملاذ الليل (النوم)|Night Sanctuary','night sleep sanctuary insomnia bedtime amber rain breathing 4-7-8 خەو شەو بێخەوی خەوم نایەت پەناگە نوم ليل أرق تنفس مطر'],
 ['study','پلانی تاقیکردنەوە|خطة الامتحانات|Exam planner','students study خوێندن دراسة'],
 ['weekly','هەفتەکەم|أسبوعي|Weekly insights','report progress'],
 ['now','ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?','overthinking'],
 ['say','چی بڵێم؟|ماذا أقول؟|What should I say?','communication boundaries'],
 ['discover','خۆت بناسە|اكتشف نفسك|Discover yourself','personality'],
 ['together','چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?','friends'],
 ['bonds','پەیوەندییەکان|العلاقات|Relationships','marriage couples الزواج هاوسەرگیری'],
 ['why','بۆچی وا دەکات؟|لماذا نتصرف هكذا؟|Why do people behave this way?','behaviour'],
 ['firstaid','فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid','first aid emergency choking burn bleeding stroke seizure fit epilepsy cpr heart attack chest pain فریاگوزاری خنکان سووتان خوێن جەڵتە فێ گەشکە دڵ سنگ إسعاف اختناق غصة حرق نزيف جلطة سكتة تشنج صرع قلب صدر'],
 ['health','تەندروستیی خێزان|صحة العائلة|Family Health','family health medicine medicines allergy emergency card QR doctor record blood group دەرمان هەستیاری خێزان کارت پزیشک شەکرە پەستان أدوية حساسية بطاقة طوارئ عائلة'],
 ['reset','ڕێگەیەک لە ١٢ خولەکدا|١٢ دقيقة لنفسك|A 12-minute reset','sad low overthinking hopeless reset دڵتەنگ خەم بیرکردنەوە بێهیوا حزين تفكير يأس'],
 ['story','چیرۆکی هیوا|قصة هيوا|Hiwa’s story','story program energy depression behavioural activation چیرۆک وزە خەمۆکی قصة طاقة اكتئاب'],
 ['check','خۆپشکنینی مەزاج و نیگەرانی|فحص المزاج والقلق|Mood and anxiety self-check','phq gad test score self check پشکنین تاقیکردنەوە خەمۆکی نیگەرانی فحص اختبار اكتئاب قلق'],
 ['treat','دەرمانە دەروونییەکان و چارەسەر|الأدوية النفسية والعلاج|Psychiatric medicines and treatment','addiction medicine side effects therapy family دەرمان ئالوودە خێزان دواء إدمان عائلة'],
 ['guide','ئامانج و ڕێنمایی ئاگایی|هدف ئاگایی ودليل الاستعمال|The aim of Agaii and how to use it','aim mission guide how to use help ئامانج ڕێنمایی چۆن بەکاربهێنم هدف دليل شلون أستعمل'],
 ['feelings','ڕاستی هەستەکەم چییە؟|شنو حقيقة إحساسي؟|What am I really feeling?','feeling word dictionary دڵم تەنگە تاقەتم نییە مێشکم ناوەستێت ضايج مخنوگ إحساس numb empty'],
 ['hard','ئەو شتانەی ناتوانین باسیان بکەین|أشياء ما نگدر نحچي بيها|Things we cannot talk about','shame secret marriage pressure divorce infertility intrusive thoughts money شەرم نهێنی تەڵاق عيب سر طلاق خەڵک چی دەڵێن'],
 ['family','خێزانی کوردی|العائلة الكوردية|Kurdish family simulator','family simulator scenes marriage failure guests خێزان عائلة ضيوف زواج'],
 ['teach','چۆن بە خێزانەکەم بڵێم؟|شلون أشرح لأهلي؟|Explain it to my family','teach family mother father depression panic whatsapp card خێزان دایک باوک أهل أم أب'],
 ['first-visit','یەکەم سەردانم بۆ پزیشکی دەروونی|أول زيارة إلي للطبيب النفسي|My first psychiatric appointment','first appointment psychiatrist fees confidentiality privacy سەردان نهێنی نرخ موعد سرية أجور'],
 ['faith','ئایین و دەروونناسی|الدين وعلم النفس|Psychology and faith','faith islam prayer waswas ocd wudu jinn evil eye sabr ئیمان نوێژ وەسواس جن چاوەزار سەبر إيمان صلاة وسواس حسد صبر'],
 ['students','دەروونناسیی خوێندکار|نفسية الطالب|Student psychology','student exam grade 12 university medical osce burnout پۆلی ١٢ وەزاری زانکۆ سادس وزاري جامعة طب'],
 ['voice','دەنگی ئاگایی|صوت ئاگایی|Agaii Voice','voice audio night overthinking دەنگ صوت'],
 ['directory','لە کوێ یارمەتی وەربگرم؟|وين ألگى مساعدة؟|Where can I get help?','doctor psychiatrist erbil hospital clinic directory پزیشک هەولێر نەخۆشخانە طبيب أربيل مستشفى'],
 ['clinicians','بۆ پزیشک و مامۆستایان|للأطباء والمعلمين|For clinicians and teachers','clinician handout qr print doctor psychologist چاپ پزیشک طبيب طباعة'],
 ['visit','ئامادەکاری بۆ دیداری پزیشک|التحضير لزيارة الطبيب|Doctor Appointment Prep','doctor appointment psychiatrist clinic symptoms نۆرە پزیشک کلینیک نیشانە دیدار طبيب موعد عيادة أعراض'],
 ['thought','پوچەڵکەرەوەی بیرە ئاڵۆزەکان (CBT)|مُعيد صياغة الأفكار (CBT)|3-Minute CBT Thought Check','cbt thought reframe worry overthinking cognitive distortion بیر بیرۆکە تەڵەی بیرکردنەوە نیگەرانی فكرة أفكار علاج معرفي تشوه']
 ])add(1,page(id),label,id+' '+extra)
 for(const [id,label,extra] of [
 ['focuslab','تاقیگەی مێشک|مختبر العقل|Mind Lab','advanced psychological games flanker rotation switch یاری ألعاب تركيز'],
 ['life','ئەگەر تۆ بوویتایە؟|لو كنت مكاني؟|What would you do?','life simulator scenarios stories چیرۆک محاكاة قصص'],
 ['gym','ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym','memory focus attention technique 8 drills'],
 ['bazaar','ڕۆژێک لە قەیسەری|يوم في القيصرية|A Day in the Qaysari','qaysari bazaar memory game list errands names faces focus قەیسەری بازاڕ لیست ناو'],
 ['palace','کۆشکی بیرەوەری|قصر الذاكرة|Memory Palace','memory palace 3D loci'],
 ['arcade','یاریگەی مێشک|ساحة العقل|Mind Arcade','brain puzzle connections stroop']
 ])add(3,page(id),label,id+' '+extra)
 add(3,page('question'),'پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day','question whatsapp couple family friends پرسیار واتساپ هاوسەر خێزان هاوڕێ سؤال واتساب زوج عائلة صديق')
 add(1,page('program'),'بەرنامەی کورت|برامج قصيرة|Short programmes','programme program plan course sleep anxiety anger study خەو نیگەرانی تووڕەیی خوێندن نوم قلق غضب دراسة reminder بیرهێنانەوە تذكير')
 for(const [id,label,extra] of [
  ['money','نیگەرانیی پارە|القلق بسبب المال|Money worries','money debt loan salary poor bills قەرز پارە مووچە بێکاری کرێ دين ديون راتب مال بطالة إيجار'],
  ['interview','چاوپێکەوتنی کار|مقابلة العمل|Job interviews','interview job work cv کار چاوپێکەوتن دامەزراندن مقابلة عمل وظيفة سيرة'],
  ['parenting','پەروەردەی منداڵ|تربية الأطفال|Parenting','child children baby shouting hitting منداڵ پەروەردە گوێ ناگرێت لێدان هاوار طفل أطفال تربية ضرب صراخ my child won\'t listen'],
  ['family','کێشەی خێزان و خەزووران|مشاكل العائلة وأهل الزوج|Family and in-law problems','family in-laws mother-in-law husband wife خێزان خەزوور خەسوو هاوسەر دایک باوک میرات عائلة حماة زوج أهل ميراث']
 ])add(2,lang+'-'+id+'.html',label,id+' '+extra)
 add(1,page('dictionary'),'فەرهەنگی دەروونناسی|قاموس علم النفس|Psychology dictionary','dictionary words terms زاراوە')
 ;[
  'نامەیەکی بێ وەڵام|رسالة بلا رد|An Unanswered Message',
  'لە ناو هێرشی پانیکدا|داخل نوبة الهلع|Inside a Panic Attack',
  'شکاندنی بازنەی ئەی ئەگەر؟|كسر حلقة ماذا لو؟|Breaking the What-If Loop',
  'پەرداخە ئاوەکە و پشوو بێ تاوانباری|الكوب والراحة بلا ذنب|Resting Without Guilt',
  'کردار پێش هاندەر (خەمۆکی)|الفعل يسبق الحافز (اكتئاب)|Action Before Motivation',
  'هەڵگرتنی شین و تەنهایی|حمل الحزن والوحدة|Carrying Grief & Loneliness',
  'بیرکردنەوەی زۆر لە نیوەشەودا|كثرة التفكير منتصف الليل|Overthinking at 2 AM',
  'ئامادەکاریی پێش خەو|التهيؤ لنوم عميق|Bedtime Wind-Down',
  'بۆچی پشکنین وەسواس بەهێز دەکات؟|لماذا يغذّي الفحص الوسواس؟|Why Checking Feeds OCD',
  'ترس لە قسەی خەڵک|الخوف من كلام الناس|Fear of Judgment',
  'جێگیرکردنی خۆت دوای تروما|التجذير بعد الصدمة|Grounding After Trauma',
  'پێش ئەوەی بڵێیت بەڵێ|قبل أن تقول نعم|Before You Say Yes',
  'گوێ بگرم یان یارمەتیت بدەم؟|أستمع أم أساعد؟|Listen or Help?',
  'سوپاس بۆ چی؟|شكراً على ماذا؟|Thanks for What?',
  'پەروەردەی هێمن بێ هاوار|التربية الهادئة بلا صراخ|Calm Parenting',
  'تەنها یەک دێڕ و بیرهێنانەوەی چالاک|سطر واحد والاسترجاع النشط|Study Freeze & Active Recall',
  'تێگەیشتن لە ADHD و کوێریی کات|فهم ADHD وعمى الوقت|Understanding ADHD',
  'یەکەم سەردانی پزیشکی دەروونی و دەرمان|أول زيارة للطبيب النفسي|First Psychiatry Visit & Meds'
 ].forEach((name,j)=>
  add(4,media+'#episode-'+(j+1),name,names.podcast+' podcast video visual ڤیدیۆ فيديو'))
 // Preserve the Sorani guide's original keywords and full-text matches.
 const originalEntries=!i&&typeof entries!=='undefined'?entries:[];
 const aliases={sleep:'xew khaw xaw',depression:'xamoki khamoki خه‌موکی زۆر دڵتەنگم دڵتەنگ حزين حزن sad hopeless i feel very sad',anxiety:'nigarani nigerani worry زۆر بیر دەکەمەوە أفكر كثيرا قلق i worry too much overthinking',stress:'stress stres فشار ضغط',
  insomnia:"ناتوانم بخەوم خەوم نایەت لا أستطيع النوم ما أنام i can't sleep cannot sleep",panic:'لەناکاو زۆر دەترسم دڵم خێرا لێدەدات خوف مفاجئ خفقان sudden fear heart racing',anger:'زوو تووڕە دەبم أغضب بسرعة عصبي angry temper',loneliness:'هەست بە تەنیایی دەکەم تەنیام أشعر بالوحدة lonely alone',adhd:"ناتوانم سەرنج بدەم لا أستطيع التركيز can't focus concentrate",grief:'مردن کۆچی دوایی موت فقدان death died loss',ocd:'دەستنوێژ نوێژ وضوء صلاة prayer washing checking',relations:'هاوسەر خێزان زواج عائلة marriage family partner'}
 for(const [id,label] of Object.entries(topicNames)){
  const article=document.getElementById(id);
  if(!article)continue;
  const old=originalEntries.find(e=>e.id===id);
  add(2,'#'+id,label,[id,aliases[id],old?.key].join(' '),old?.body||article.querySelector('p')?.textContent||'')
 }
 for(const e of originalEntries)if(!topicNames[e.id]&&!['pairs','pattern','ink','stories','reflect','doctors','games','help'].includes(e.id))
  add(1,'#'+e.id,[e.title,e.title,e.title].join('|'),e.key,e.body)
 const label=t('گەڕان لە ئاگایی|البحث في ئاگایی|Search Agaii');
 const launch=q('.find31'),dlg=make('dialog','search31');
 const hint=t('بابەت، یاری، پۆدکاست…|موضوع، لعبة، بودكاست…|Topic, game, podcast…');
 dlg.setAttribute('aria-label',label);
 const header=make('div','query31'),input=make('input',''),close=make('button','','×');
 input.type='search';input.autocomplete='off';input.maxLength=100;input.placeholder=hint;input.setAttribute('aria-label',label);
 close.setAttribute('aria-label',t('داخستن|إغلاق|Close'));close.onclick=()=>dlg.close();
 header.append(input,close);
 const filters=make('div','filters31'),status=make('div','count31'),list=make('div','hits31');
 status.setAttribute('role','status');
 dlg.append(header,filters,status,list);document.body.append(dlg);
 let active=0;
 function draw(){
  const found=ranked(rows,input.value,active);
  [...filters.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(active===j)));
  list.replaceChildren();
  status.textContent=found.length?t('ئەنجام|النتائج|Results')+' · '+found.length:
   t('وشەیەکی تر تاقی بکەرەوە یان هەموو هەڵبژێرە.|جرّب كلمة أخرى أو اختر الكل.|Try another word or choose All.');
  for(const r of found){
   const a=make('a','',r.title);a.href=r.url;a.append(make('small','',t(groups[r.group])));
   a.onclick=e=>{dlg.close();if(r.url==='#notifications'){e.preventDefault();window.agaiiRemindCenter?.open({lang})}};list.append(a)
  }
  list.scrollTop=0
 }
 groups.forEach((name,j)=>{
  const b=make('button','',t(name));b.onclick=()=>{active=j;draw()};filters.append(b)
 });
 input.oninput=draw;
 dlg.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Enter'&&e.target===input){e.preventDefault();list.firstElementChild?.click();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key)||filters.contains(e.target))return;
  const options=[input,...list.children],at=options.indexOf(e.target);
  if(at<0)return;
  e.preventDefault();options[(at+(e.key==='ArrowDown'?1:-1)+options.length)%options.length].focus()
 };
 launch.onclick=()=>{if(window.agaiiAskOpen){window.agaiiAskOpen();return}active=0;input.value='';draw();dlg.showModal();input.focus()};
 dlg.onclose=()=>{input.value='';list.replaceChildren()};
}
function dashboard(page){
 // The four choices are in the page itself, so they appear at once. This adds the date, today's story and the search.
 const date=q('.dateLine'),today=q('.today32'),small=today.querySelector('small'),plain=small.textContent;
 function refresh(){
  const d=new Date();
  date.textContent=i?new Intl.DateTimeFormat(['ckb-IQ','ar-IQ','en-GB'][i],{weekday:'long',day:'numeric',month:'long'}).format(d):'یەکشەممە دووشەممە سێشەممە چوارشەممە پێنجشەممە هەینی شەممە'.split(' ')[d.getDay()]+'، '+String(d.getDate()).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n])+'ی '+'کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|')[d.getMonth()];
  const done=doneToday(d),list=window.dailyContent?.stories,n=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5;
  today.classList.toggle('done32',done);
  small.textContent=done?t('✓ ئەمڕۆ تەواوت کردووە|✓ أكملتها اليوم|✓ Done for today'):list?t('چیرۆکی ئەمڕۆ: |قصة اليوم: |Today’s story: ')+t(list[n%list.length][1]):plain;
 }
 // Someone in a programme sees their next step first. The name stays off the home page for privacy.
 const strip=q('.prog34 small'),usual=strip?.textContent;
 function programme(){
  if(!strip)return;
  const card=q('.prog34');
  card.href=page('program');strip.textContent=usual;
  card.classList.remove('resume');
  let text=usual;
  try{if(localStorage.getItem('agaii.vault.pin.v1'))return;const all=JSON.parse(localStorage.getItem('agaii.steps.v1')),len={sleep:7,anxiety:10,anger:7,study:14};
   const now=Object.keys(len).filter(k=>Number.isInteger(all?.[k]?.done)&&all[k].done<len[k]).sort((a,b)=>(all[b].last||0)-(all[a].last||0))[0];
   if(now){card.classList.add('resume');const n=String(all[now].done+1);text=t('بەردەوام بە: هەنگاوی |أكمل: الخطوة |Continue: step ')+(i===2?n:n.replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]));q('.prog34').href=page('program')+'#'+now}

  }catch{}strip.textContent=text
 }
 programme();window.addEventListener('pageshow',programme);
 refresh();
 const load=()=>{const s=make('script','');s.src='daily-content.js';s.onload=refresh;document.head.append(s)};
 if(document.readyState==='complete')load();else window.addEventListener('load',load,{once:true});
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 installSearch(page);date.dataset.ready='1';
}
function update(){
 lang=root.lang;i=langs.indexOf(lang);if(i<0)return;
 home=isHome?'':['./','ar.html','en.html'][i];
 const media=['media.html','ar-media.html','en-media.html'][i],page=p=>p+'.html?lang='+lang;
 tools={
 topics:[home+'#topics',t('بابەتەکان|المواضيع|Topics')],
 academy:[page('academy'),t('ئەکادیمیا|الأكاديمية|Academy')],
 paths:[page('paths'),t('ڕێگای فێربوون|مسارات التعلّم|Learning paths')],
 lab:[page('lab'),t('تاقیگە|المختبر|Psychology lab')],
 conversations:[page('conversations'),t('گفتوگۆ|تدريب الحوار|Conversations')],
 games:[page('arena'),t('یاریگەی ٣ ڕەهەندی|ألعاب ثلاثية الأبعاد|3D Mind Arena')],
 podcast:[media+'#podcast',t('ستۆدیۆی پۆدکاست|استوديو البودكاست|Podcast Studio')],
 media:[media,t('دەنگ و چیرۆک|صوت وقصص|Audio & stories')],
 relax:[media+'#relax',t('تێکەڵکەری دەنگ|مازج الأصوات|Sound Mixer')],
 wellness:[page('wellness'),t('کات بۆ خۆم|وقت لنفسي|My wellness')],
 doctors:[home+'#doctors',t('پسپۆڕانی کوردستان|مختصو كوردستان|Kurdistan directory')]};
 trigger.innerHTML=icon('all')+t('هەموو ئامرازەکان|كل الأدوات|All tools');
 if(isHome){
 if(!q('.dateLine').dataset.ready)dashboard(page);
 // Shortcuts appear only for people who chose their own
 bar.hidden=grid.hidden=pins.join()===defaults.join();
 q('.shortTitle').textContent=t('ئامرازەکانم|اختصاراتي|My shortcuts');
 edit.textContent=t('دەستکاری|تعديل|Edit');grid.replaceChildren(...pins.map(tile))
 }else{const a=bar.lastChild;a.textContent=t('یارمەتی|الدعم|Get help');a.href=home+(i?'#support':'#help')}
}
function open(editing){
 sheet.replaceChildren();const head=make('div','toolRow'),title=make('h2','',editing?t('چوار ئامراز هەڵبژێرە|اختر أربع أدوات|Choose four shortcuts'):trigger.textContent),close=make('button','close14','×');
 title.id='toolTitle';close.setAttribute('aria-label',t('داخستن|إغلاق|Close'));close.onclick=()=>sheet.close();head.append(title,close);sheet.append(head);
 if(!editing){
 sheet.append(directory());
 const about=make('a','toolBack',t('دەربارەی ئاگایی|عن ئاگایی|About Agaii'));about.href=lang+'-about.html';
 const notifyBtn=make('button','vlt-trigger',t('🔔 ئاگادارکردنەوە و بیرهێنانەوەی ڕۆژانە|🔔 الإشعارات والتذكير اليومي|🔔 Daily Notifications & Reminders'));notifyBtn.type='button';notifyBtn.style.marginTop='12px';notifyBtn.onclick=()=>{sheet.close();window.agaiiRemindCenter?.open({lang})};
 const vaultBtn=make('button','vlt-trigger',t('قوفڵ و پاشەکەوت|القفل والنسخ الاحتياطي|Lock and backup'));vaultBtn.type='button';vaultBtn.style.marginTop='8px';vaultBtn.onclick=()=>{sheet.close();window.agaiiVault?.open()};
 sheet.append(notifyBtn,vaultBtn,about);
 if(isHome){const own=make('button','toolBack',t('کورتەڕێگاکانی خۆم هەڵبژێرە|اختر اختصاراتي|Choose my own shortcuts'));own.type='button';own.onclick=()=>{sheet.close();open(true)};sheet.append(own)}
 }else{
 sheet.append(make('p','hint14',t('یەکێک لە هەڵبژێردراوەکان لابەرە، پاشان یەکێکی تر هەڵبژێرە.|ألغِ اختيار أداة لإضافة أخرى مكانها.|Deselect a shortcut to choose a replacement.')));
 const list=make('div','toolGrid');sheet.append(list);
 let draft=[...pins];const bottom=make('div','toolRow'),apply=make('button','apply14',t('جێبەجێکردن|تطبيق|Apply')),count=make('b',''),reset=make('button','toolEdit',t('بنەڕەت|افتراضي|Defaults')),keep=make('input',''),label=make('label','keep14');keep.type='checkbox';keep.checked=true;try{if(localStorage.getItem('agaii.shortcuts.off')==='1'&&!localStorage.getItem(key))keep.checked=false}catch{}
 label.append(keep,t('لە وێبگەڕەکەدا بیپارێزە|تذكّر في هذا المتصفح|Remember in this browser'));
 count.setAttribute('role','status');count.dir='ltr';
 const sync=()=>{count.textContent=draft.length+' / 4';apply.disabled=draft.length!==4;for(const b of list.children){const active=draft.includes(b.dataset.tool);b.setAttribute('aria-pressed',active);b.disabled=!active&&draft.length===4}};
 for(const k in tools){const b=make('button','toolTile');b.dataset.tool=k;b.innerHTML=tile(k).innerHTML;b.onclick=()=>{draft=draft.includes(k)?draft.filter(x=>x!==k):[...draft,k];sync()};list.append(b)}
 reset.onclick=()=>{draft=[...defaults];sync()};
 apply.onclick=()=>{pins=draft;update();try{if(keep.checked){localStorage.removeItem('agaii.shortcuts.off');localStorage.setItem(key,JSON.stringify(pins))}else{localStorage.removeItem(key);localStorage.setItem('agaii.shortcuts.off','1')}}catch{sheet.append(make('p','',t('پاشەکەوت نەکرا|تعذّر الحفظ|Browser storage unavailable')));return}sheet.close()};
 bottom.append(count,reset,apply);sheet.append(label,bottom);sync()
 }
 sheet.showModal();sheet.scrollTop=0
}
update();new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['lang']});
const need=(tag,at,url)=>{if(document.querySelector(tag+'['+at+'="'+url+'"]'))return;const e=document.createElement(tag);if(tag==='link')e.rel='stylesheet';else e.defer=true;e[at]=url;document.head.append(e)};
for(const x of ['vault.css','sos.css'])need('link','href',x);for(const x of ['seal.js','vault.js','sos.js'])need('script','src',x);
// Reminders and reviewer names can wait until the page is ready
const later=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>{need('link','href','remind.css');need('script','src','remind.js');need('script','src','reviews.js')});
if(document.readyState==='complete')later();else addEventListener('load',later,{once:true});
})();
