(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],X=window.courseConfig||{},KEY=X.key||'agaii.cbt.v1',stage=$('stage');
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const parts=X.parts||[
 ['بەشی یەکەم: بناغەکان|الجزء الأول: الأساسيات|Part 1: Foundations','بۆ هەموو کەس. لێرەوە دەست پێ بکە.|للجميع. ابدأ من هنا.|For everyone. Start here.'],
 ['بەشی دووەم: بۆ کێشەی دیاریکراو|الجزء الثاني: لمشكلات محددة|Part 2: For specific problems','دوای بناغەکان، ئەوە هەڵبژێرە کە پێویستتە.|بعد الأساسيات اختر ما تحتاجه.|After the foundations, choose what you need.'],
 ['بەشی سێیەم: ئاستی پێشکەوتوو|الجزء الثالث: مستوى متقدّم|Part 3: Advanced','بۆ خوێندکاران، پسپۆڕان و ئەوانەی دەیانەوێت قووڵتر بن.|للطلبة والمختصين ومن يريد التعمّق.|For students, clinicians and anyone who wants more depth.']
];
const sources={
 nhs:['NHS','https://www.nhs.uk/tests-and-treatments/cognitive-behavioural-therapy-cbt/'],
 ng222:['NICE NG222','https://www.nice.org.uk/guidance/ng222/chapter/Recommendations'],
 cg113:['NICE CG113','https://www.nice.org.uk/guidance/cg113'],
 cg159:['NICE CG159','https://www.nice.org.uk/guidance/cg159/chapter/Recommendations'],
 cg31:['NICE CG31','https://www.nice.org.uk/guidance/cg31/chapter/Recommendations'],
 ng116:['NICE NG116','https://www.nice.org.uk/guidance/ng116/chapter/Recommendations'],
 nhsi:['NHS insomnia','https://www.nhs.uk/conditions/insomnia/'],
 aasm:['AASM: brief behavioural treatment for insomnia','https://aasm.org/wp-content/uploads/2025/11/ProviderFS_BBTI_updated-2025_final.pdf'],
 caffeine:['Drake 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807'],
 ng215:['NICE NG215','https://nice.org.uk/guidance/ng215/resources/patient-decision-aid-pdf-13072600333'],
 worry:['LaFreniere & Newman 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7233480'],
 dugas:['Dugas 2022','https://pubmed.ncbi.nlm.nih.gov/36229113/'],
 mcm:['McManus 2008','https://ora.ox.ac.uk/objects/uuid:0abb384b-ee45-43ef-97be-6dbf43b8c3c7'],
 leigh:['Leigh 2025','https://www.psy.ox.ac.uk/publications/2084886'],
 video:['Warnock-Parkes 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5627505'],
 sleep:['European Insomnia Guideline 2023','https://doi.org/10.1111/jsr.14035'],
 rcpsych:['Royal College of Psychiatrists','https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/cognitive-behavioural-therapy-(cbt)'],
 who:['WHO','https://www.who.int/en/news-room/fact-sheets/detail/Depression'],
 mhgap:['WHO mhGAP 2023','https://www.who.int/teams/mental-health-and-substance-use/treatment-care/mental-health-gap-action-programme/evidence-centre/depression'],
 watkins:['Watkins 2009','https://pmc.ncbi.nlm.nih.gov/articles/PMC3357968'],
 iocdf:['IOCDF','https://iocdf.org/faith-ocd/living-with-ocd-religious-traditions/islam-and-ocd/'],
 concordia:['Concordia University','https://www.eurekalert.org/pub_releases/2014-04/cu-tst040814.php'],
 ucl:['UCL CBT competences','https://www.ucl.ac.uk/pals/sites/pals/files/cbt_competences_map.pdf'],
 ctsr:['CTS-R manual','https://sheffield.ac.uk/media/37021/download']
};
const tools={'social-course.html':'کۆرسی تەواوی ترس لە خەڵک: ١٠ وانە|دورة القلق الاجتماعي الكاملة: ١٠ دروس|Full social anxiety course: 10 lessons','brave.html':'هەنگاوی بوێری بکەرەوە|افتح خطوات الشجاعة|Open small brave steps','anxiety-course.html':'کۆرسی تەواوی نیگەرانی: ١٠ وانە|دورة القلق الكاملة: ١٠ دروس|Full worry course: 10 lessons','worry-journal.html':'دەفتەری نیگەرانی بکەرەوە|افتح دفتر القلق|Open the worry journal','sleep-course.html':'کۆرسی تەواوی خەو: ١٠ وانە|دورة النوم الكاملة: ١٠ دروس|Full sleep course: 10 lessons','sleep-diary.html':'ڕۆژانەی خەو بکەرەوە|افتح يوميات النوم|Open the sleep diary','depression-course.html':'کۆرسی تەواوی خەمۆکی: ٩ وانە|دورة الاكتئاب الكاملة: ٩ دروس|Full depression course: 9 lessons','ocd-course.html':'کۆرسی تەواوی وەسواس: ٩ وانە|دورة الوسواس الكاملة: ٩ دروس|Full OCD course: 9 lessons','panic-course.html':'کۆرسی تەواوی پانیک: ٨ وانە|دورة الهلع الكاملة: ٨ دروس|Full panic course: 8 lessons','thought.html':'بیرێکی خۆت تاقی بکەرەوە|افحص فكرة لديك|Test one of your own thoughts','now.html':'ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?','visit.html':'ئامادەکاری بۆ دیداری پزیشک|التحضير لزيارة الطبيب|Prepare for an appointment','program.html':'بەرنامەی ڕۆژانە|البرنامج اليومي|The daily programme'};
const lessons=(X.data||window.cbtCourse).flatMap((src,part)=>src.split('\n\n').map(block=>{
 const [head,...rest]=block.split('\n'),[id,icon,read,source]=head.slice(2).split('|'),l={id,icon,read,source,part,text:[],wrong:[],rows:[]};
 for(const line of rest){const v=line.slice(2);if(line[0]==='P')l.text.push(v);else if(line[0]==='-')l.wrong.push(v);else if(line[0]==='B')l.rows.push(v);else l[line[0]]=v}
 return l
})),N=lessons.length;

/* Finished lessons are stored only if the visitor asks */
let done=new Set(),keep=false,answer=null,order=[],move=false;
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(d)){done=new Set(d.filter(x=>lessons.some(l=>l.id===x)));keep=true}else if(keep){keep=false;done=new Set()}}catch{}}
function store(){try{if(keep)localStorage.setItem(KEY,JSON.stringify([...done]));else localStorage.removeItem(KEY);return true}catch{return false}}

function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
function go(id){history.pushState(null,'',location.pathname+'?lang='+langs[i]+(id?'#'+id:''));move=true;draw()}
function link(p,text,id,cls){const a=add(p,'a',text,cls);a.href='?lang='+langs[i]+(id?'#'+id:'');a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();go(id)};return a}
function saver(p){
 const k=add(p,'div',keep?t('پێشکەوتنت تەنها لەم وێبگەڕەدا پارێزراوە.|تقدّمك محفوظ في هذا المتصفح فقط.|Your progress is saved in this browser only.'):t('پێشکەوتنت پاشەکەوت نەکراوە. ئەگەر پاشەکەوتی بکەیت، کەسانی تر کە ئەم وێبگەڕە بەکاردەهێنن دەیبینن.|تقدّمك غير محفوظ. إن حفظته فسيراه من يستخدم هذا المتصفح.|Your progress isn’t saved. If you save it, anyone using this browser can see it.'),'keep');
 add(k,'br');add(k,'button',keep?t('سڕینەوەی پێشکەوتن|حذف التقدّم|Delete my progress'):t('پێشکەوتنم بپارێزە|احفظ تقدّمي|Save my progress'),'',()=>{
  if(keep){if(!confirm(t('پێشکەوتنت لە کۆرسەکەدا بسڕیتەوە؟|حذف تقدّمك في الدورة؟|Delete your progress in this course?')))return;keep=false;store();done=new Set()}
  else{keep=true;if(!store()){keep=false;alert(t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.'))}}
  draw()})
}
function urgent(at,text=X.alert){
 const d=add(at,'div','','box care alert');add(d,'b',t(text));const p=add(d,'p');
 add(p,'a','☎ '+num(122)+t(' (کوردستان)| (كوردستان)| (Kurdistan)')).href='tel:122';add(p,'a','☎ '+num(911)+t(' (شوێنەکانی تری عێراق)| (باقي العراق)| (rest of Iraq)')).href='tel:911';add(p,'a',t('یارمەتیی زیاتر|مساعدة أكثر|More help')).href=['./#help','ar.html#support','en.html#support'][i]
}
function hub(){
 const h=add(stage,'h1',t(X.name||'کۆرسی CBT|دورة CBT|CBT course'));h.tabIndex=-1;h.id='heading';
 add(stage,'p',X.lead?t(X.lead):num(N)+t(' وانە بە خۆڕایی. هەر وانەیەک: ڕوونکردنەوە، نموونە، ڕاهێنان و پرسیارێک.| درساً مجانياً. في كل درس: شرح ومثال وتمرين وسؤال.| free lessons. Each has an explanation, an example, an exercise and a question.'),'lead');
 if(X.alert)urgent(stage);
 const next=lessons.find(l=>!done.has(l.id));
 if(next){const a=link(stage,'',next.id,'next');add(a,'small',done.size?t('بەردەوام بە|أكمل|Continue')+' · '+num(done.size)+' / '+num(N):t('لێرەوە دەست پێ بکە|ابدأ من هنا|Start here'));add(a,'b',next.icon+' '+t(next.T));if(done.size){const b=add(a,'progress');b.max=N;b.value=done.size;b.setAttribute('aria-hidden','true')}}
 else{const d=add(stage,'div','','next');add(d,'small',num(N)+' / '+num(N));add(d,'b',t('پیرۆزە! هەموو کۆرسەکەت تەواو کرد.|مبارك! أكملت الدورة كلها.|Well done! You finished the whole course.'));add(d,'span',t('ئەمە فێربوونی خۆتە. مۆڵەتی چارەسەرکردنی خەڵکی تر نییە.|هذا تعلّم ذاتي، وليس تأهيلاً لعلاج الآخرين.|This is your own learning. It doesn’t qualify you to treat others.'))}
 if(X.tool){const [u,ic,n,d]=X.tool,a=add(add(stage,'section','','part'),'a');a.href=u+'?lang='+langs[i];add(a,'span',ic).setAttribute('aria-hidden','true');const b=add(a,'b',t(n));add(b,'small',t(d)).style.cssText='display:block;font-weight:normal;color:var(--muted)'}
 parts.forEach(([name,sub],p)=>{const s=add(stage,'section','','part');add(s,'h2',t(name));add(s,'p',t(sub));const o=add(s,'ol');
  lessons.forEach((l,n)=>{if(l.part!==p)return;const a=link(add(o,'li'),'',l.id);add(a,'span',l.icon).setAttribute('aria-hidden','true');add(a,'b',num(n+1)+'. '+t(l.T));if(done.has(l.id))add(a,'i','✓').setAttribute('aria-label',t('تەواوکراو|مكتمل|Completed'))})});
 if(X.test){const a=link(add(stage,'section','','part'),'','test');add(a,'span','🎓').setAttribute('aria-hidden','true');add(a,'b',t('تاقیکردنەوەی کۆتایی|الاختبار النهائي|Final test')+' · '+num(X.test.length)+t(' پرسیار| أسئلة| questions'))}
 {const a=add(add(stage,'section','','part'),'a');a.href='start.html?lang='+langs[i];add(a,'span','🧭').setAttribute('aria-hidden','true');add(a,'b',t('دڵنیا نیت ئەم کۆرسە بۆ تۆیە؟|لست متأكداً أن هذه الدورة لك؟|Not sure this course is for you?'))}
 saver(stage);
 add(stage,'p',t(X.review||'ئەم کۆرسە لەسەر ڕێنمایی NHS، NICE، ڕێنمایی ئەوروپیی بێخەوی و چوارچێوەی کارامەیی UCL بنیات نراوە. هێشتا پسپۆڕێکی سەربەخۆ پێداچوونەوەی بۆ نەکردووە.|استندت الدورة إلى إرشادات NHS وNICE والدليل الأوروبي للأرق وإطار كفاءات UCL. لم يراجعها مختص مستقل بعد.|This course draws on NHS and NICE guidance, the European insomnia guideline and the UCL competence framework. An independent specialist has not reviewed it yet.'),'review')
}
function box(p,label,text,cls){const d=add(p,'div','','box '+cls);add(d,'b',t(label));d.append(t(text));return d}
/* One question with three shuffled answers; the first option in the data is the better one */
function ask(a,l,then){
 const f=add(a,'fieldset','','quiz');add(f,'legend',t(l.Q));
 const opts=[l['+'],...l.wrong];if(!order.length){order=[0,1,2];for(let k=2;k;k--){const r=Math.floor(Math.random()*(k+1));[order[k],order[r]]=[order[r],order[k]]}}
 for(const k of order){const b=add(f,'button',(answer!==null&&!k?'✓ ':'')+t(opts[k]),answer===null?'':!k?'right':k===answer?'wrong':'',()=>{answer=k;then(k)});b.disabled=answer!==null}
 if(answer!==null){const w=add(f,'p',(answer?t('وەڵامی گونجاوتر بە ✓ نیشان کراوە. |الإجابة الأنسب عليها علامة ✓. |The better answer is marked ✓. '):t('دروستە. |صحيح. |Correct. '))+t(l.W));w.id='why';w.tabIndex=-1;w.style.outline='0'}
}
let at=0,score=0;
function test(){
 const a=add(stage,'article','','lesson'),n=X.test.length;
 add(a,'small',t('تاقیکردنەوەی کۆتایی|الاختبار النهائي|Final test')+(at<n?' · '+num(at+1)+' / '+num(n):''));
 if(at<n){
  const h=add(a,'h1',t('تۆ چی هەڵدەبژێریت؟|ماذا تختار؟|What would you choose?'));h.id='heading';h.tabIndex=-1;
  ask(a,X.test[at],k=>{if(!k)score++;draw();$('why').focus({preventScroll:true})});
  if(answer!==null)add(add(a,'div','','go2'),'button',at<n-1?t('پرسیاری دواتر|السؤال التالي|Next question'):t('ئەنجام ببینە|اعرض النتيجة|See my result'),'main',()=>{at++;move=true;draw()})
 }else{
  const h=add(a,'h1',num(score)+' / '+num(n));h.id='heading';h.tabIndex=-1;
  add(a,'p',score>=n-1?t('زۆر باشە! باش لە وانەکان تێگەیشتوویت.|ممتاز! فهمت الدروس جيداً.|Excellent. You understand the lessons well.'):score>=n/2?t('باشە. ئەو وانانە دووبارە بخوێنەوە کە پرسیارەکانیان سەخت بوون.|جيد. أعد قراءة الدروس التي صعبت أسئلتها.|Good. Reread the lessons whose questions felt hard.'):t('هیچ کێشە نییە. وانەکان لە سەرەتاوە بخوێنەوە و دووبارە تاقی بکەرەوە.|لا بأس. أعد الدروس من البداية وجرّب ثانية.|That’s all right. Go through the lessons again and try once more.'));
  add(a,'p',t('ئەم نمرەیە تێگەیشتنت لە وانەکان پیشان دەدات، نەک تەندروستیت.|هذه الدرجة تقيس فهمك للدروس لا صحتك.|This score shows how well you understood the lessons, not your health.'),'review');
  const g=add(a,'div','','go2');add(g,'button',t('دووبارە تاقی بکەرەوە|أعد الاختبار|Try again'),'',()=>{at=score=0;move=true;draw()});link(g,t('هەموو وانەکان|كل الدروس|All lessons'),'','main')
 }
}
function lesson(l){
 const n=lessons.indexOf(l),a=add(stage,'article','','lesson');
 add(a,'small',t(parts.length>1?parts[l.part][0]:X.name)+' · '+t('وانەی |الدرس |Lesson ')+num(n+1)+' / '+num(N));
 const h=add(a,'h1',l.icon+' '+t(l.T));h.tabIndex=-1;h.id='heading';
 if(l.id==='safe')urgent(a,l.C);else if(l.C)box(a,'گرنگ|مهم|Important',l.C,'care');
 for(const x of l.text)add(a,'p',t(x));
 if(l.rows.length){const tb=add(a,'table','','cmp');l.rows.forEach((x,k)=>{const tr=add(tb,'tr');for(const c of t(x).split(' / ')){const d=add(tr,k?'td':'th',c);if(!k)d.scope='col'}})}
 if(l.E)box(a,'نموونە|مثال|Example',l.E,'');
 if(l.S)box(a,X.story||'نموونە|مثال|Example',l.S,'');
 if(l.K){const d=add(a,'div','','talk');add(d,'b',t('لە ژووری چارەسەردا|في غرفة العلاج|In the therapy room'));for(const line of t(l.K).split(' / ')){const at=line.indexOf(':'),p=add(d,'p','',/^(چارەسەرکار|المعالج|Therapist)/.test(line)?'':'mine');add(p,'strong',line.slice(0,at+1));p.append(line.slice(at+1))}}
 if(l.M)box(a,'⚠️ هەڵەی باو|⚠️ خطأ شائع|⚠️ Common mistake',l.M,'');
 const d=box(a,'✍️ ڕاهێنانی تۆ|✍️ تمرينك|✍️ Your exercise',l.D,'do');
 if(l.L){d.append(document.createElement('br'));const k=add(d,'a',t(tools[l.L.split('#')[0]])+(i===2?' →':' ←')),[page,hash]=l.L.split('#');k.href=page+'?lang='+langs[i]+(hash?'#'+hash:'')}
 if(l.F)window.courseSheet?.(a,l.F,i);
 ask(a,l,()=>{done.add(l.id);if(keep)store();draw();$('why').focus({preventScroll:true})});
 const g=add(a,'div','','go2');
 if(n<N-1)link(g,t('وانەی دواتر|الدرس التالي|Next lesson'),lessons[n+1].id,'main');
 else if(X.test)link(g,t('تاقیکردنەوەی کۆتایی|الاختبار النهائي|Final test'),'test','main');
 link(g,t('هەموو وانەکان|كل الدروس|All lessons'),'',n<N-1||X.test?'':'main');
 if(n)link(g,t('وانەی پێشوو|الدرس السابق|Previous lesson'),lessons[n-1].id);
 const m=add(a,'div','','more'),r=add(m,'a',t('بابەتی پەیوەندیدار|موضوع ذو صلة|Related guide'));r.href=langs[i]+'-'+l.read+'.html';
 const s=add(m,'a',t('سەرچاوە: |المصدر: |Source: ')+sources[l.source][0]+' ↗');s.href=sources[l.source][1];s.target='_blank';s.rel='noopener noreferrer';
 const pr=add(m,'a',t('چاپکردن|طباعة|Print'));pr.href='#'+l.id;pr.onclick=e=>{e.preventDefault();print()};
 if(!keep&&answer!==null)saver(a)
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('header nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+location.hash);draw()}});
 $('home').href=['./','ar.html','en.html'][i];stage.replaceChildren();
 if(move){answer=null;order=[]}
 const l=lessons.find(x=>x.id===location.hash.slice(1));
 document.title=(l?t(l.T)+' · ':'')+t(X.title||'کۆرسی CBT بە کوردی|دورة CBT مجانية|Free CBT course')+' | '+(i===2?'Agaii':'ئاگایی');
 if(l)lesson(l);else if(X.test&&location.hash==='#test')test();else{at=score=0;hub()}
 const s=$('safe');s.replaceChildren(t('ئەم کۆرسە بۆ فێربوونە و جێگەی چارەسەر ناگرێتەوە. ئەگەر ناتوانیت خۆت بپارێزیت، بەتەنها مەمێنەوە. |هذه الدورة للتعلّم ولا تغني عن العلاج. إن كنت لا تستطيع الحفاظ على سلامتك فلا تبقَ وحدك. |This course is for learning and doesn’t replace treatment. If you can’t keep yourself safe, don’t stay alone. '));
 add(s,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i];
 if(move){move=false;scrollTo(0,0);$('heading').focus({preventScroll:true})}
}
load();draw();
addEventListener('popstate',()=>{move=true;draw()});
addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});
})();
