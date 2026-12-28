/* Small brave steps: a tiny social experiment, a prediction, then what really happened. What you fear is never stored. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],KEY='agaii.brave.v1',stage=$('stage'),root=document.documentElement;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),keep=false,done=[],now=null,view='pick',level=0,k=0,move=false,last=null;
const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),pc=n=>num(n)+(i===2?'%':'٪');
const S=[
['لە دوکانێک نرخی دوو شت بپرسە، بڵێ «سوپاس» و بڕۆ بەبێ کڕین.|اسأل في متجر عن سعر شيئين، قل «شكراً» وغادر دون شراء.|Ask a shop the price of two things, say thanks and leave without buying.',
'سڵاو لە سێ کەس بکە کە بەلایاندا تێدەپەڕیت و دەیانناسیت.|سلّم على ثلاثة أشخاص تعرفهم حين تمرّ بهم.|Greet three people you know as you pass them.',
'لە فرۆشیارێک بپرسە: «ئەمەیان باشترە یان ئەوەیان؟»|اسأل بائعاً: «هذا أفضل أم ذاك؟»|Ask a seller, “Is this one better, or that one?”',
'کاتژمێر یان ڕێگا لە کەسێک بپرسە لە شوێنێکی گشتی.|اسأل شخصاً عن الوقت أو الطريق في مكان عام.|Ask someone the time or the way in a public place.',
'نامەیەکی دەنگیی ٢٠ چرکەیی بۆ هاوڕێیەک بنێرە بەبێ دووبارە تۆمارکردن.|أرسل لصديق رسالة صوتية من ٢٠ ثانية دون إعادة التسجيل.|Send a friend a 20-second voice message without re-recording it.',
'بە شۆفێری تەکسی یان پاسەکە بڵێ: «ئەمڕۆ قەرەباڵغە؟»|قل لسائق التاكسي أو الحافلة: «هل اليوم مزدحم؟»|Ask the taxi or bus driver, “Is it busy today?”',
'لە نانی خێزانیدا باسی یەک شتی ڕۆژەکەت بکە.|احكِ في وجبة العائلة شيئاً واحداً من يومك.|At a family meal, tell them one thing about your day.',
'سوپاسی کەسێک بکە بە چاوتێکردنەوە: «سوپاس، زۆر یارمەتیت دام.»|اشكر شخصاً وانظر إليه: «شكراً، ساعدتني كثيراً».|Look at someone and thank them: “Thank you, that really helped.”'],
['پەیوەندی بە نۆرینگە یان دوکانێک بکە و یەک پرسیار بکە.|اتصل بعيادة أو متجر واسأل سؤالاً واحداً.|Phone a clinic or a shop and ask one question.',
'١٠ خولەک لەگەڵ میوان دابنیشە و یەک پرسیاریان لێ بکە.|اجلس مع الضيوف ١٠ دقائق واسألهم سؤالاً واحداً.|Sit with guests for 10 minutes and ask them one question.',
'لە هاوپۆل یان هاوکارێک بپرسە: «پشووەکەت چۆن بوو؟» و گوێ بگرە.|اسأل زميلاً: «كيف كانت عطلتك؟» واستمع.|Ask a classmate or colleague, “How was your weekend?” and listen.',
'ڕای جیاوازت بە نەرمی بڵێ: «من کەمێک جیاواز بیر دەکەمەوە.»|قل رأياً مختلفاً بلطف: «أنا أفكر بشكل مختلف قليلاً».|Gently disagree: “I see it a little differently.”',
'لە چێشتخانە یان چایخانە شتێک بخۆ یان بخۆرەوە بەبێ مۆبایل.|كُل أو اشرب في مطعم أو مقهى دون هاتف.|Eat or drink something in a café without your phone.',
'لە کۆبوونەوەیەکدا یەک ڕستە بڵێ لە ١٠ خولەکی یەکەمدا.|قل جملة واحدة في أول ١٠ دقائق من لقاء.|Say one sentence in the first 10 minutes of a gathering.',
'داوای یارمەتییەکی بچووک بکە: «دەتوانیت ئەمەم بۆ ڕوون بکەیتەوە؟»|اطلب مساعدة صغيرة: «هل يمكنك أن تشرح لي هذا؟»|Ask for a small favour: “Could you explain this to me?”',
'شتێک کە هەڵەیە یان کێشەی هەیە بە ڕێزەوە بگەڕێنەرەوە بۆ دوکان.|أعد إلى المتجر، باحترام، شيئاً فيه خطأ أو عيب.|Politely return something faulty to a shop.'],
['لە پۆل یان کۆبوونەوەدا یەک پرسیار بە دەنگی بەرز بکە.|اسأل سؤالاً بصوت مسموع في الصف أو الاجتماع.|Ask one question out loud in class or a meeting.',
'٢ خولەک لەسەر بابەتێک کە خۆشت دەوێت بۆ دوو یان سێ کەس قسە بکە.|تحدّث دقيقتين عن موضوع تحبه أمام شخصين أو ثلاثة.|Talk for 2 minutes about something you love to two or three people.',
'هاوڕێیەک بانگهێشت بکە بۆ چا، ئەگەر «نەخێر»یش بڵێت.|ادعُ صديقاً إلى الشاي، حتى لو قال «لا».|Invite a friend for tea, even if they might say no.',
'بچۆ بۆ پرسە یان ئاهەنگێک، سڵاو بکە و ١٥ خولەک بمێنەرەوە.|اذهب إلى عزاء أو عرس، سلّم وابقَ ١٥ دقيقة.|Go to a condolence or a wedding, greet people and stay 15 minutes.',
'هەڵەیەکی بچووکی بێزیان بە ئەنقەست بکە، وەک وشەیەک بە هەڵە بڵێ و پێبکەنە.|تعمّد خطأً صغيراً غير مؤذٍ، ككلمة خاطئة، واضحك.|Make a small, harmless mistake on purpose, like a wrong word, and laugh.',
'بڵێ «نەخێر، ئەم جارە ناتوانم» بەبێ پاساوی درێژ.|قل «لا، لا أستطيع هذه المرة» دون تبرير طويل.|Say “No, I can’t this time” without a long excuse.',
'لەبەردەم کۆمەڵێک بخوێنەرەوە یان پێشکەشکردنێکی کورت بکە.|اقرأ أو قدّم عرضاً قصيراً أمام مجموعة.|Read aloud or give a short talk to a group.',
'خۆت بە کەسێکی نوێ بناسێنە لە خول، کار یان دیوەخان.|عرّف بنفسك لشخص جديد في دورة أو عمل أو مجلس.|Introduce yourself to someone new at a course, at work or at a gathering.']];
const levels=['🌱 ئاسان|🌱 سهل|🌱 Easy','🌿 مامناوەند|🌿 متوسط|🌿 Medium','🌳 بوێر|🌳 جريء|🌳 Bold'];
const habits=['سەیرنەکردنی چاو|تجنّب النظر|Avoiding eye contact','مۆبایل|الهاتف|My phone','ئامادەکردنی هەموو ڕستەیەک|تحضير كل جملة|Rehearsing every sentence','خێرا ڕۆیشتن|المغادرة بسرعة|Leaving fast'];
const iso=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const okId=x=>Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&Number.isInteger(x[1])&&!!S[x[0]]?.[x[1]],pct=n=>Number.isInteger(n)&&n>=0&&n<=100;
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.done)){keep=true;done=d.done.filter(x=>x&&okId(x.id)&&/^\d{4}-\d\d-\d\d$/.test(x.day)&&['no','part','yes'].includes(x.out));const m=d.now;if(m&&okId(m.id)&&pct(m.like)&&(m.habit===null||habits[m.habit])){now={id:m.id,like:m.like,habit:m.habit,fear:''};level=m.id[0];k=m.id[1];view='go'}}else if(keep){keep=false;done=[];now=null;view='pick'}}catch{}}
function store(){try{if(keep)localStorage.setItem(KEY,JSON.stringify({done:done.slice(-200),now:view==='go'&&now?{id:now.id,like:now.like,habit:now.habit}:null}));else localStorage.removeItem(KEY);return true}catch{return false}}
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
const go=v=>{view=v;move=true;store();draw()};
const card=p=>{const c=add(p,'div','','mission');add(c,'small',t(levels[level]));add(c,'p',t(S[level][k]))};
const other=()=>{k=(k+1)%S[level].length;now=null;draw()};
function pick(){
 add(stage,'p',t('ئاستێک هەڵبژێرە، پێشبینی بکە، بیکە، پاشان ببینە چی ڕوویدا.|اختر مستوى، توقّع، نفّذ، ثم انظر ما حدث.|Pick a level, predict, do it, then see what happened.'),'lead');
 const l=add(stage,'div','','lv');levels.forEach((x,n)=>add(l,'button',t(x),'',()=>{level=n;k=0;now=null;draw()}).setAttribute('aria-pressed',String(level===n)));
 now??={id:[level,k],like:50,habit:null,fear:''};now.id=[level,k];card(stage);
 add(stage,'button',t('هەنگاوێکی تر|خطوة أخرى|Another step'),'ghost',other);
 const f=add(stage,'form');f.style.marginTop='18px';f.onsubmit=e=>{e.preventDefault();go('go')};
 const a=add(f,'label');add(a,'span',t('دەترسم چی ڕوو بدات؟|ماذا أخشى أن يحدث؟|What am I afraid will happen?'));add(a,'small',t('شتێک کە بە چاو ببینرێت. پاشەکەوت ناکرێت.|شيء يمكن رؤيته بالعين. لا يُحفظ.|Something you could see. This is never saved.'));
 const x=add(a,'textarea');x.id='b-fear';x.rows=2;x.maxLength=200;x.dir='auto';x.value=now.fear;x.oninput=()=>{now.fear=x.value};
 const b=add(f,'label'),o=add(b,'span',t('چەند باوەڕت پێیەتی؟ |كم تصدّق ذلك؟ |How likely does it feel? ')),n=add(o,'span',pc(now.like)),r=add(b,'input');r.id='b-like';r.type='range';r.min=0;r.max=100;r.step=5;r.value=now.like;r.oninput=()=>{now.like=+r.value;n.textContent=pc(now.like)};
 const q=add(f,'fieldset');add(q,'legend',t('کام خووی خۆپاراستن بەجێ دەهێڵم؟|أي سلوك أمان سأترك؟|Which safety habit will I drop?'));const h=add(q,'div','','two habits');
 habits.forEach((y,j)=>{const z=add(h,'button',t(y),'ghost',()=>{now.habit=now.habit===j?null:j;[...h.children].forEach((w,m)=>{const on=now.habit===m;w.setAttribute('aria-pressed',String(on))})});z.setAttribute('aria-pressed',String(now.habit===j))});
 add(f,'button',t('دەچم بیکەم|سأفعلها|I’m going to do it'),'main1').type='submit';
}
function going(){
 card(stage);const u=add(stage,'ul','','tips');
 [['👀','سەرنجت بدە بە دەنگ و ڕووی ئەوان، نەک بە خۆت.|انتبه لأصواتهم ووجوههم لا إلى نفسك.|Put your attention on their voices and faces, not yourself.'],
 ['🌊','ترس دێت و دەڕوات. پێویست ناکات سەرەتا نەمێنێت.|الخوف يأتي ويذهب. لا يلزم أن يزول أولاً.|Fear comes and goes. It doesn’t have to leave first.'],
 ['🚪','تەنها شوێنی گشتی و سەلامەت. ئەگەر کەسێک هەڕەشەت لێ بکات، بڕۆ.|في مكان عام وآمن فقط. إن هددك أحد فغادر.|Only in a safe, public place. If someone threatens you, leave.']].forEach(([e,x])=>{const l=add(u,'li');add(l,'span',e).setAttribute('aria-hidden','true');add(l,'div',t(x))});
 if(now.habit!==null){const l=add(u,'li');add(l,'span','🛡️').setAttribute('aria-hidden','true');add(l,'div',t('ئەم جارە بەبێ: |هذه المرة دون: |This time without: ')+t(habits[now.habit]))}
 add(stage,'button',t('گەڕامەوە. چی ڕوویدا؟|عدت. ماذا حدث؟|I’m back. What happened?'),'main1',()=>go('back'));
 if(!keep)add(stage,'p',t('ئەگەر دەتەوێت دواتر بگەڕێیتەوە، لە خوارەوە «بیپارێزە» داگرە، چونکە مۆبایلەکەت لەوانەیە پەڕەکە دابخات.|إن أردت العودة لاحقاً فاضغط «احفظ» في الأسفل، فقد يغلق هاتفك الصفحة.|If you’ll come back later, tap “Save” below, because your phone may close this page.'),'review');
 add(stage,'button',t('هەنگاوێکی تر هەڵدەبژێرم|سأختار خطوة أخرى|Choose a different step'),'ghost',()=>go('pick'))
}
function back(){
 card(stage);if(now.fear){const b=add(stage,'div','','box');add(b,'b',t('دەترسایت لەوەی …|كنت تخشى أن …|You were afraid that …'));const s=add(b,'span',now.fear);s.dir='auto'}
 add(stage,'h2',t('ئایا ئەوەی لێی دەترسایت ڕوویدا؟|هل حدث ما كنت تخشاه؟|Did what you feared happen?'));const o=add(stage,'div','','when');
 [['no','نەخێر|لا|No'],['part','کەمێک|قليلاً|Partly'],['yes','بەڵێ|نعم|Yes']].forEach(([v,l])=>add(o,'button',t(l),'',()=>{done.push({day:iso(),id:now.id,out:v});last={out:v,like:now.like};now=null;go('end')}));
 const n=add(stage,'button',t('نەمکرد|لم أفعلها|I didn’t do it'),'ghost',()=>{last={out:'skip'};now=null;go('end')});n.style.marginTop='14px'
}
function end(){
 const r={no:['ترسەکە هەڵەی کرد|أخطأ الخوف|The fear got it wrong','ئەمە زانیاریی نوێیە. هەمان هەنگاو جارێکی تر بکە، با مێشکت دڵنیا بێت کە تەنها بەخت نەبوو.|هذه معلومة جديدة. كرّر الخطوة نفسها ليعرف عقلك أنها لم تكن حظاً.|That’s new information. Do the same step again, so your mind learns it wasn’t just luck.'],
 part:['ڕوویدا، بەڵام ژیان بەردەوامە|حدث شيء، والحياة مستمرة|A little of it happened, and life goes on','لە خۆت بپرسە: چەند خراپ بوو لەچاو ئەوەی چاوەڕێم دەکرد؟ کەسی تر دوای کاتژمێرێک هێشتا بیری لێ دەکاتەوە؟|اسأل نفسك: كم كان سيئاً مقارنة بما توقعت؟ وهل سيفكر فيه أحد بعد ساعة؟|Ask yourself: how bad was it compared with what I expected? Will anyone still think about it in an hour?'],
 yes:['قورس بوو، و تۆ کردت|كان صعباً، وقد فعلتها|It was hard, and you did it','هەموو تاقیکردنەوەیەک باش ناڕوات. ئەمە حوکم نییە لەسەرت. بنووسە چۆن بەرەنگاری بوویتەوە، و جاری داهاتوو هەنگاوێکی بچووکتر هەڵبژێرە.|لا تسير كل التجارب جيداً. هذا ليس حكماً عليك. اكتب كيف تعاملت معه، واختر في المرة القادمة خطوة أصغر.|Not every experiment goes well. It isn’t a verdict on you. Note how you coped, and choose a smaller step next time.'],
 skip:['باشە، هیچ نەفەوتاوە|لا بأس، لم يضع شيء|That’s all right, nothing is lost','هەنگاوەکە لەوانەیە زۆر گەورە بووبێت. بچووکتری بکەرەوە یان ئاستی ئاسانتر هەڵبژێرە.|ربما كانت الخطوة كبيرة. صغّرها أو اختر مستوى أسهل.|The step may have been too big. Make it smaller or pick an easier level.']}[last?.out||'skip'];
 add(stage,'h2',t(r[0]));add(stage,'p',t(r[1]));
 const tail=done.slice(-3);if(tail.length===3&&tail.every(x=>x.out==='yes')){const b=add(stage,'div','','box care');add(b,'b',t('بەتەنها بەردەوام مەبە|لا تكمل وحدك|Don’t carry on alone'));b.append(t('سێ جار لەسەر یەک قورس بوو. ئەگەر کەسێک ئازارت دەدات، ئەوە هەڵەی تۆ نییە. لەگەڵ کەسێکی جێی متمانە یان پسپۆڕێک قسە بکە.|كان صعباً ثلاث مرات متتالية. إن كان أحد يؤذيك فليس ذنبك. تحدّث مع شخص تثق به أو مختص.|That’s three hard ones in a row. If someone is hurting you, it isn’t your fault. Talk to someone you trust or a specialist.'))}
 const g=add(stage,'div','','two');if(last&&last.out!=='skip')add(g,'button',t('هەمان هەنگاو|الخطوة نفسها|Same step'),'',()=>go('pick'));add(g,'button',t('هەنگاوێکی تر|خطوة أخرى|Another step'),'',()=>{k=(k+1)%8;if(['yes','skip'].includes(last?.out)&&level){level--;k=0}go('pick')})
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('header nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);draw()}});
 $('home').href=['./','ar.html','en.html'][i];document.title=t('هەنگاوی بوێری: ڕاهێنانی بچووک بۆ شەرم|خطوات شجاعة صغيرة للخجل|Small brave steps for social anxiety')+' | '+(i===2?'Agaii':'ئاگایی');
 stage.replaceChildren();stage.className='diary';const h=add(stage,'h1','🌱 '+t('هەنگاوی بوێری|خطوات شجاعة صغيرة|Small brave steps'));h.id='heading';h.tabIndex=-1;
 ({pick,go:going,back,end})[view]();
 if(done.length){const s=add(stage,'section');add(s,'h2',t('باخچەکەم|حديقتي|My garden'));const p=add(s,'div','','pots');p.setAttribute('role','img');p.setAttribute('aria-label',num(done.length));p.textContent=done.slice(-40).map(x=>['🌱','🌿','🌳'][x.id[0]]).join(' ');
  const no=done.filter(x=>x.out==='no').length;const N=num(done.length),M=num(no);add(s,'p',[N+' هەنگاو. لە '+M+' هەنگاودا ترسەکە ڕووی نەدا.','عدد الخطوات: '+N+'. لم يحدث ما خشيته في: '+M+'.',N+(done.length===1?' step':' steps')+'. The fear didn’t come true in '+M+'.'][i])}
 const b=add(stage,'div',keep?t('هەنگاوەکانت تەنها لەم وێبگەڕەدا پارێزراون.|خطواتك محفوظة في هذا المتصفح فقط.|Your steps are saved in this browser only.'):t('هێشتا هیچ پاشەکەوت نەکراوە. ئەگەر پاشەکەوتی بکەیت، ئەوانەی ئەم وێبگەڕە بەکاردەهێنن دەیبینن.|لم يُحفظ شيء بعد. إن حفظته فسيراه من يستخدم هذا المتصفح.|Nothing is saved yet. If you save, anyone using this browser can see it.'),'keep');add(b,'br');
 add(b,'button',keep?t('سڕینەوەی هەموو|حذف الكل|Delete everything'):t('هەنگاوەکانم بپارێزە|احفظ خطواتي|Save my steps'),'',()=>{if(keep){if(!confirm(t('هەموو هەنگاوەکان بسڕیتەوە؟|حذف كل الخطوات؟|Delete all steps?')))return;keep=false;done=[];now=null;view='pick';store()}else{keep=true;if(!store()){keep=false;alert(t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.'))}}draw()});
 const a=add(add(stage,'p'),'a',t('کۆرسی ترس لە خەڵک|دورة القلق الاجتماعي|Social anxiety course')+(i===2?' →':' ←'));a.href='social-course.html?lang='+langs[i];
 $('safe').textContent=t('ئەمە ڕاهێنانە، نەک چارەسەر. ئەگەر ترسەکە ژیانت دەوەستێنێت، لەگەڵ پسپۆڕێک بیکە.|هذا تدريب لا علاج. إن كان الخوف يوقف حياتك فافعله مع مختص.|This is practice, not treatment. If fear is stopping your life, do it with a specialist.');
 if(move){move=false;scrollTo(0,0);h.focus({preventScroll:true})}
}
load();draw();
addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});
})();
