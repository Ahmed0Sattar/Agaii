(()=>{
'use strict';
const {moods,actions,stories,questions}=window.dailyContent,$=id=>document.getElementById(id);
const langs=['ckb','ar','en'],key='agaii.daily.v1',journalKey='agaii.journal.v1',root=document.documentElement,LAST=4;
const num=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000,t=s=>s.split('|')[i];
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
let day=num(new Date()),ask=0,step=0,mood=null,turn=0,answer=null,noted=false,draft='',days=[],save=false,done=false;
const problem=()=>{$('error').textContent=t('پاشەکەوتکردن لەم وێبگەڕەدا سەرکەوتوو نەبوو.|تعذّر الحفظ في هذا المتصفح.|Could not save in this browser.')};
try{
 const a=JSON.parse(localStorage.getItem(key));
 if(Array.isArray(a?.days)){save=true;days=[...new Set(a.days.filter(x=>Number.isInteger(x)&&x<=day&&x>day-62))];done=days.includes(day)}
}catch{}
function persist(){
 if(!save)return true;
 try{localStorage.removeItem('agaii.daily.off');localStorage.setItem(key,JSON.stringify({days}));$('error').textContent='';return true}catch{problem();return false}
}
// Evening questions from My Day, now the prompt for the journal line
const evening=[
'چی ئەمڕۆت کەمێک ئاسانتر کرد؟|ما الذي جعل يومك أسهل قليلاً؟|What made today a little easier?',
'سبەی دەتەوێت چی دووبارە بکەیتەوە؟|ماذا تريد أن تكرر غداً؟|What would you like to repeat tomorrow?',
'چی دەتوانێت تا سبەی چاوەڕێ بکات؟|ما الذي يمكن أن ينتظر حتى الغد؟|What can wait until tomorrow?',
'کام ساتت دەوێت لەبیرت بمێنێت؟|أي لحظة تريد أن تتذكرها؟|Which moment would you like to remember?',
'ئەمڕۆ لە چی هەوڵت دا، تەنانەت ئەگەر تەواو نەبوو؟|فيمَ بذلت جهداً اليوم حتى لو لم تكمله؟|What did you put effort into, even if it’s unfinished?'];
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;p.append(e);return e}
const at=(list,n)=>list[((n%list.length)+list.length)%list.length];
const topic=id=>langs[i]+'-'+id+'.html',page=p=>p+'.html?lang='+langs[i];
function go(n){
 step=n;
 if(step===LAST&&!done){done=true;if(!days.includes(day))days.push(day);persist();window.agaiiRemindCenter?.syncBadge?.()}
 draw();$('heading')?.focus({preventScroll:true});window.scrollTo({top:0})
}
function heading(box,text){const h=add(box,'h2',text);h.id='heading';h.tabIndex=-1;return h}
function next(box,label,to=step+1){const row=add(box,'div','','moves');add(row,'button',label,'go',()=>go(to));if(step)add(row,'button',t('گەڕانەوە|رجوع|Back'),'plain',()=>go(step-1));return row}
const views=[
box=>{
 heading(box,t('ئێستا هەستت چۆنە؟|كيف تشعر الآن؟|How do you feel right now?'));
 const list=add(box,'div','','moods');
 moods.forEach(([face,label],j)=>{const b=add(list,'button','','',()=>{mood=j;turn=0;go(1)});b.setAttribute('aria-pressed',String(mood===j));add(b,'span',face).setAttribute('aria-hidden','true');add(b,'b',t(label))});
 add(add(box,'div','','moves'),'button',t('ئەم هەنگاوە تێپەڕێنە|تخطَّ هذه الخطوة|Skip this step'),'plain',()=>{mood=null;turn=0;go(1)});
},
box=>{
 const m=mood??6;
 heading(box,t('هەنگاوێکی بچووک|خطوة صغيرة|One small step'));
 if(mood!==null)add(box,'p',moods[m][0]+' '+t(moods[m][1]),'chip');
 add(box,'p',t(at(actions[m],day+turn)),'big');
 next(box,t('باشە، بەردەوام بە|حسناً، تابع|OK, continue'));
 add(box,'button',t('هەنگاوێکی تر پیشان بدە|اقترح خطوة أخرى|Suggest another'),'plain',()=>{turn++;draw();$('heading').focus({preventScroll:true})});
},
box=>{
 const [id,title,text,audio]=at(stories,day);
 const top=add(box,'div','','storyTop');top.append(topicArt(id));const words=add(top,'div');
 add(words,'small',t('چیرۆکی ئەمڕۆ|قصة اليوم|Today’s story'));heading(words,t(title));
 if(audio){
 const a=add(box,'audio');a.controls=true;a.preload='none';a.src=audio;a.dir='ltr';a.setAttribute('aria-label',title.split('|')[0]);
 const note=add(box,'small',t('دەنگی دەستکرد بە سۆرانی|صوت اصطناعي بالسورانية|AI narration in Sorani'));
 a.onerror=()=>{a.hidden=true;note.textContent=t('دەنگ بەردەست نییە. دەقەکە بخوێنەوە.|الصوت غير متاح. يمكنك قراءة النص.|Audio unavailable. You can read the story.')}
 }
 add(box,'p',text[i],'story');
 next(box,t('پرسیاری ئەمڕۆ|سؤال اليوم|Today’s question'));
},
box=>{
 const [claim,truth,why,id]=at(questions,day);
 add(box,'small',t('ڕاست یان هەڵە؟|صح أم خطأ؟|True or false?'));heading(box,t(claim));
 const row=add(box,'div','','pick'),reply=add(box,'div','','reply');reply.setAttribute('role','status');
 const show=()=>{
 box.querySelector('.early')?.remove();
 [...row.children].forEach((b,j)=>{b.disabled=true;b.setAttribute('aria-pressed',String(answer===!j))});
 add(reply,'b',(answer===truth?t('وەڵامەکەت دروستە.|إجابتك صحيحة.|That’s right.'):t('زۆر کەس وا بیر دەکاتەوە.|كثيرون يظنون ذلك.|Many people think so.'))+' '+(truth?t('ئەم وتەیە ڕاستە.|العبارة صحيحة.|The statement is true.'):t('ئەم وتەیە هەڵەیە.|العبارة خاطئة.|The statement is false.')));
 add(reply,'p',t(why));const a=add(reply,'a',t('بابەت و سەرچاوە|الموضوع والمصدر|Topic and source'));a.href=topic(id);
 next(box,t('تەواوکردن|إنهاء|Finish'))
 };
 [true,false].forEach(v=>add(row,'button',v?t('ڕاستە|صح|True'):t('هەڵەیە|خطأ|False'),'',()=>{answer=v;show();box.querySelector('.go').focus({preventScroll:true})}));
 if(answer!==null)show();
 else add(add(box,'div','','moves early'),'button',t('گەڕانەوە|رجوع|Back'),'plain',()=>go(step-1));
},
box=>{
 heading(box,t('بۆ ئەمڕۆ تەواو|اكتملت جلسة اليوم|Done for today'));
 const now=new Date(),first=num(new Date(now.getFullYear(),now.getMonth(),1)),size=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),count=days.filter(x=>x>=first).length;
 if(save){
 add(box,'p',t('لەم مانگەدا |هذا الشهر: |This month: ')+digits(count)+t(' ڕۆژ کاتت بۆ خۆت تەرخان کردووە.| من الأيام خصصت فيها وقتاً لنفسك.|'+(count===1?' day':' days')+' with time for yourself.'));
 const dots=add(box,'div','','month');dots.setAttribute('aria-hidden','true');
 for(let k=0;k<size;k++)add(dots,'i','',days.includes(first+k)?'on':first+k===day?'now':'')
 }
 const label=add(box,'label','','keep'),check=add(label,'input');check.type='checkbox';check.checked=save;
 add(label,'span',t('ڕۆژەکانم لەم وێبگەڕەدا بژمێرە|احسب أيامي في هذا المتصفح|Count my days in this browser'));
 check.onchange=()=>{
 if(check.checked){save=true;if(!persist())save=false}
 else try{localStorage.removeItem(key);localStorage.setItem('agaii.daily.off','1');save=false;days=[day];$('error').textContent=''}catch{problem()}
 draw();box.querySelector('.keep input').focus({preventScroll:true})
 };
 add(box,'small',t('تەنها بەرواری ڕۆژەکان لەم ئامێرەدا دەمێنێتەوە. هیچ شتێک نانێردرێت.|تبقى تواريخ الأيام فقط على هذا الجهاز. لا يُرسل شيء.|Only the dates stay on this device. Nothing is sent.'));
 const note=add(box,'section','','note');
 const h=add(note,'label',t(at(evening,day+ask)));h.htmlFor='line';
 add(note,'button',t('پرسیارێکی تر|سؤال آخر|Another question'),'plain',()=>{ask++;h.textContent=t(at(evening,day+ask))});
 const area=add(note,'textarea');area.id='line';area.placeholder=t('ئەگەر دەتەوێت، یەک دێڕ بنووسە|اكتب سطراً إن أردت|Write one line if you like');area.rows=2;area.maxLength=600;area.dir='auto';area.autocomplete='off';area.value=draft;area.oninput=()=>{draft=area.value};
 const write=add(note,'button',t('لە ڕۆژنامچە پاشەکەوتی بکە|احفظ في اليوميات|Save to my journal'),'plain'),status=add(note,'span');status.setAttribute('role','status');
 add(note,'small',t('هەست و نووسینەکەت تەنها بەم دوگمەیە پاشەکەوت دەبن. کەسانی تر کە ئەم وێبگەڕە بەکاردەهێنن دەتوانن بیانخوێننەوە.|لا يُحفظ مزاجك ونصك إلا بهذا الزر. يمكن لمن يستخدم هذا المتصفح قراءتهما.|Your mood and note are saved only with this button. Others using this browser can read them.'));
 const saved=()=>{write.disabled=area.disabled=true;status.textContent=t('✓ پاشەکەوت کرا|✓ تم الحفظ|✓ Saved')};
 if(noted)saved();
 write.onclick=()=>{
 const text=area.value.trim();
 if(!text&&mood===null){status.textContent=t('سەرەتا دێڕێک بنووسە.|اكتب سطراً أولاً.|Write a line first.');area.focus();return}
 try{
 const all=JSON.parse(localStorage.getItem(journalKey)||'[]');if(!Array.isArray(all))throw Error();
 let id=Date.now();while(all.some(e=>e?.id===id))id++;
 all.unshift({id,mood,note:text,sleep:null,stress:null});localStorage.setItem(journalKey,JSON.stringify(all));noted=true;saved()
 }catch{status.textContent=t('پاشەکەوت نەکرا.|لم يتم الحفظ.|Could not save.')}
 };
 const tomorrow=add(box,'div','','tomorrow');add(tomorrow,'small',t('چیرۆکی سبەی|قصة الغد|Tomorrow’s story'));add(tomorrow,'b',t(at(stories,day+1)[1]));
 window.agaiiRemind?.(add(box,'div'),{lang:langs[i],days:30});
 const links=add(box,'div','','more');
 add(links,'a',t('پرسیارێک بۆ خێزان یان هاوڕێ|سؤال للعائلة أو صديق|A question for family or a friend')).href=page('question');
 add(links,'a',t('بەرنامەی کورت|برامج قصيرة|Short programmes')).href=page('program');
 for(const [p,s] of [['#myday','پلانی ڕۆژەکەم|خطة يومي|Plan my day'],['arena','یاریگەی ٣ ڕەهەندی|ألعاب ثلاثية الأبعاد|3D Mind Arena'],['weekly','هەفتەکەم|أسبوعي|My week']])add(links,'a',t(s)).href=p[0]==='#'?p:page(p);
 if(navigator.share)add(links,'button',t('بۆ هاوڕێیەک بینێرە|أرسلها لصديق|Send to a friend'),'plain',()=>navigator.share({title:t('ئەمڕۆ · ئاگایی|اليوم · Agaii|Today · Agaii'),url:new URL(page('daily'),location.href).href}).catch(()=>{}));
 add(links,'button',t('دووبارە بیبینە|شاهدها مجدداً|Go through it again'),'plain',()=>{answer=null;mood=null;turn=0;noted=false;draft='';go(0)})
}];
// Browsers often lack Sorani dates, so the names are written here
const week='یەکشەممە دووشەممە سێشەممە چوارشەممە پێنجشەممە هەینی شەممە'.split(' '),months='کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|');
const digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function dateText(){
 const d=new Date();
 return i?d.toLocaleDateString(i===1?'ar-IQ':'en-GB',{weekday:'long',day:'numeric',month:'long'}):week[d.getDay()]+'، '+digits(d.getDate())+'ی '+months[d.getMonth()]
}
function draw(){
 const lang=langs[i],box=$('card');root.lang=lang;root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);draw();document.dispatchEvent(new Event('agaii:lang'))}});
 $('home').href=['./','ar.html','en.html'][i];
 $('title').textContent=t('ئەمڕۆ|اليوم|Today');document.title=$('title').textContent+' · Agaii';
 $('intro').textContent=dateText()+' · '+t('نزیکەی ٥ خولەک|نحو ٥ دقائق|About 5 minutes');
 const names=['هەست|المزاج|Mood','هەنگاو|خطوة|Step','چیرۆک|قصة|Story','پرسیار|سؤال|Question','تەواو|تم|Done'];
 $('steps').replaceChildren();names.forEach((s,j)=>{const li=add($('steps'),'li',t(s),j<step?'past':'');if(j===step)li.setAttribute('aria-current','step')});
 box.replaceChildren();views[step](box);
 const safe=$('safe');safe.replaceChildren(t('ئەگەر هەست دەکەیت ناتوانیت خۆت بپارێزیت، بە تەنها مەمێنەوە. |إن شعرت أنك لا تستطيع الحفاظ على سلامتك، فلا تبقَ وحدك. |If you feel you can’t keep yourself safe, don’t stay alone. '));
 add(safe,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i]
}
function tick(){
 const n=num(new Date());if(n===day)return;
 day=n;ask=0;step=0;mood=answer=null;turn=0;noted=false;draft='';done=days.includes(day);if(!save)days=[];draw()
}
if(done)step=LAST;
draw();window.addEventListener('pageshow',tick);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
})();
