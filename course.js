(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],KEY='agaii.cbt.v1',stage=$('stage');
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const parts=[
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
 sleep:['European Insomnia Guideline 2023','https://doi.org/10.1111/jsr.14035'],
 rcpsych:['Royal College of Psychiatrists','https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/cognitive-behavioural-therapy-(cbt)'],
 ucl:['UCL CBT competences','https://www.ucl.ac.uk/pals/sites/pals/files/cbt_competences_map.pdf'],
 ctsr:['CTS-R manual','https://sheffield.ac.uk/media/37021/download']
};
const tools={'thought.html':'بیرێکی خۆت تاقی بکەرەوە|افحص فكرة لديك|Test one of your own thoughts','now.html':'ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?','visit.html':'ئامادەکاری بۆ دیداری پزیشک|التحضير لزيارة الطبيب|Prepare for an appointment','program.html':'بەرنامەی ڕۆژانە|البرنامج اليومي|The daily programme'};
const lessons=window.cbtCourse.flatMap((src,part)=>src.split('\n\n').map(block=>{
 const [head,...rest]=block.split('\n'),[id,icon,read,source]=head.slice(2).split('|'),l={id,icon,read,source,part,text:[],wrong:[]};
 for(const line of rest){const v=line.slice(2);if(line[0]==='P')l.text.push(v);else if(line[0]==='-')l.wrong.push(v);else l[line[0]]=v}
 return l
}));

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
function hub(){
 const h=add(stage,'h1',t('کۆرسی CBT|دورة CBT|CBT course'));h.tabIndex=-1;h.id='heading';
 add(stage,'p',num(24)+t(' وانە بە خۆڕایی. هەر وانەیەک: ڕوونکردنەوە، نموونە، ڕاهێنان و پرسیارێک.| درساً مجانياً. في كل درس: شرح ومثال وتمرين وسؤال.| free lessons. Each has an explanation, an example, an exercise and a question.'),'lead');
 const next=lessons.find(l=>!done.has(l.id));
 if(next){const a=link(stage,'',next.id,'next');add(a,'small',done.size?t('بەردەوام بە|أكمل|Continue')+' · '+num(done.size)+' / '+num(24):t('لێرەوە دەست پێ بکە|ابدأ من هنا|Start here'));add(a,'b',next.icon+' '+t(next.T));if(done.size){const b=add(a,'progress');b.max=24;b.value=done.size;b.setAttribute('aria-hidden','true')}}
 else{const d=add(stage,'div','','next');add(d,'small',num(24)+' / '+num(24));add(d,'b',t('پیرۆزە! هەموو کۆرسەکەت تەواو کرد.|مبارك! أكملت الدورة كلها.|Well done! You finished the whole course.'));add(d,'span',t('ئەمە فێربوونی خۆتە. مۆڵەتی چارەسەرکردنی خەڵکی تر نییە.|هذا تعلّم ذاتي، وليس تأهيلاً لعلاج الآخرين.|This is your own learning. It doesn’t qualify you to treat others.'))}
 parts.forEach(([name,sub],p)=>{const s=add(stage,'section','','part');add(s,'h2',t(name));add(s,'p',t(sub));const o=add(s,'ol');
  lessons.forEach((l,n)=>{if(l.part!==p)return;const a=link(add(o,'li'),'',l.id);add(a,'span',l.icon).setAttribute('aria-hidden','true');add(a,'b',num(n+1)+'. '+t(l.T));if(done.has(l.id))add(a,'i','✓').setAttribute('aria-label',t('تەواوکراو|مكتمل|Completed'))})});
 saver(stage);
 add(stage,'p',t('ئەم کۆرسە لەسەر ڕێنمایی NHS، NICE، ڕێنمایی ئەوروپیی بێخەوی و چوارچێوەی کارامەیی UCL بنیات نراوە. هێشتا پسپۆڕێکی سەربەخۆ پێداچوونەوەی بۆ نەکردووە.|استندت الدورة إلى إرشادات NHS وNICE والدليل الأوروبي للأرق وإطار كفاءات UCL. لم يراجعها مختص مستقل بعد.|This course draws on NHS and NICE guidance, the European insomnia guideline and the UCL competence framework. An independent specialist has not reviewed it yet.'),'review')
}
function box(p,label,text,cls){const d=add(p,'div','','box '+cls);add(d,'b',t(label));d.append(t(text));return d}
function lesson(l){
 const n=lessons.indexOf(l),a=add(stage,'article','','lesson');
 add(a,'small',t(parts[l.part][0])+' · '+t('وانەی |الدرس |Lesson ')+num(n+1)+' / '+num(24));
 const h=add(a,'h1',l.icon+' '+t(l.T));h.tabIndex=-1;h.id='heading';
 if(l.C)box(a,'گرنگ|مهم|Important',l.C,'care');
 for(const x of l.text)add(a,'p',t(x));
 box(a,'نموونە|مثال|Example',l.E,'');
 const d=box(a,'✍️ ڕاهێنانی تۆ|✍️ تمرينك|✍️ Your exercise',l.D,'do');
 if(l.L){d.append(document.createElement('br'));const k=add(d,'a',t(tools[l.L.split('#')[0]])+(i===2?' →':' ←')),[page,hash]=l.L.split('#');k.href=page+'?lang='+langs[i]+(hash?'#'+hash:'')}
 const f=add(a,'fieldset','','quiz');add(f,'legend',t(l.Q));
 const opts=[l['+'],...l.wrong];if(!order.length){order=[0,1,2];for(let k=2;k;k--){const r=Math.floor(Math.random()*(k+1));[order[k],order[r]]=[order[r],order[k]]}}
 for(const k of order){const b=add(f,'button',(answer!==null&&!k?'✓ ':'')+t(opts[k]),answer===null?'':!k?'right':k===answer?'wrong':'',()=>{answer=k;done.add(l.id);if(keep)store();draw();$('why').focus({preventScroll:true})});b.disabled=answer!==null}
 if(answer!==null){const w=add(f,'p',(answer?t('وەڵامی گونجاوتر بە ✓ نیشان کراوە. |الإجابة الأنسب عليها علامة ✓. |The better answer is marked ✓. '):t('دروستە. |صحيح. |Correct. '))+t(l.W));w.id='why';w.tabIndex=-1;w.style.outline='0'}
 const g=add(a,'div','','go2');
 if(n<23)link(g,t('وانەی دواتر|الدرس التالي|Next lesson'),lessons[n+1].id,'main');
 link(g,t('هەموو وانەکان|كل الدروس|All lessons'),'',n<23?'':'main');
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
 document.title=(l?t(l.T)+' · ':'')+t('کۆرسی CBT بە کوردی|دورة CBT مجانية|Free CBT course')+' | '+(i===2?'Agaii':'ئاگایی');
 if(l)lesson(l);else hub();
 const s=$('safe');s.replaceChildren(t('ئەم کۆرسە بۆ فێربوونە و جێگەی چارەسەر ناگرێتەوە. ئەگەر ناتوانیت خۆت بپارێزیت، بەتەنها مەمێنەوە. |هذه الدورة للتعلّم ولا تغني عن العلاج. إن كنت لا تستطيع الحفاظ على سلامتك فلا تبقَ وحدك. |This course is for learning and doesn’t replace treatment. If you can’t keep yourself safe, don’t stay alone. '));
 add(s,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i];
 if(move){move=false;scrollTo(0,0);$('heading').focus({preventScroll:true})}
}
load();draw();
addEventListener('popstate',()=>{move=true;draw()});
addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});
})();
