(()=>{
const bank=`کاتێک ڕۆژێکی ناخۆشم هەیە، چی دەمەوێت؟|بعد يوم صعب، ماذا أحتاج؟|After a hard day, what would I like?
کەسێک گوێم لێ بگرێت|شخص يسمعني|Someone to listen
کەمێک تەنها بم|وقت بمفردي|Some time alone
پێکەوە چارەسەر بدۆزینەوە|نفكر بحل معاً|Help finding a solution
چۆن بپرسم پێویستت بە چییە؟|كيف أسألك عمّا تحتاجه؟|How could I check what you need?

چی وام لێ دەکات هەست بکەم ڕێزم لێ دەگیرێت؟|ما الذي يجعلني أشعر بالتقدير؟|What makes me feel appreciated?
وشەیەکی خۆش|كلمة طيبة|A kind word
یارمەتی لە کارێکدا|مساعدة في مهمة|Help with a task
کاتێک پێکەوە بەبێ مۆبایل|وقت معاً بلا هواتف|Time together without phones
کەی دوا جار هەستت بەوە کرد؟|متى شعرت بذلك آخر مرة؟|When did you last feel that way?

دوای ناکۆکییەک، چی یارمەتیم دەدات؟|بعد خلاف، ما الذي يساعدني؟|What helps me after a disagreement?
زوو قسە بکەین|نتحدث قريباً|Talking soon
کات بۆ ئارامبوونەوە|وقت للهدوء|Time to cool down
سەرەتا نامەیەکی کورت|رسالة قصيرة أولاً|A short message first
چۆن کاتێک بۆ گەڕانەوە بۆ گفتوگۆ دیاری بکەین؟|كيف نتفق على وقت للعودة للحوار؟|How could we agree on a time to talk again?

ئێوارەیەکی بەتاڵمان هەیە. چی هەڵدەبژێرم؟|عندنا مساء فارغ. ماذا أختار؟|We have a free evening. What would I pick?
چای و قسەکردن|شاي وحديث|Tea and a chat
پیاسەیەک|نتمشى سويّة|A walk together
یاری لەگەڵ هاوڕێکان|لعبة مع الأصدقاء|A game with friends
بۆ جارێکی تر چی پلان دابنێین؟|ماذا نخطط للمرّة القادمة؟|What should we plan for next time?

کاتێک هەواڵێکی خۆشم هەیە، چۆن باسی دەکەم؟|كيف أشارك خبراً سعيداً؟|How do I share good news?
تەلەفۆن دەکەم|أتصل فوراً|I call straight away
نامەی دەنگی دەنێرم|أرسل رسالة صوتية|I send a voice note
چاوەڕێ دەکەم تا یەکتر ببینین|أنتظر حتى نلتقي|I wait until we meet
کام هەواڵی خۆشمان هێشتا لەبیرتە؟|أي خبر سعيد ما زلت تتذكره؟|Which bit of good news do you still remember?

چ جۆرە سەرسوڕمانێکم پێ خۆشە؟|أي مفاجأة أحب؟|What kind of surprise would I enjoy?
تێبینییەکی دەستنووس|رسالة بخط اليد|A handwritten note
خواردنی دڵخوازم|أكلتي المفضلة|My favourite meal
گەشتێکی بچووک|مشوار قصير|A little outing
کام شتی بچووک ڕۆژت خۆش دەکات؟|ما التفصيل الصغير الذي يفرحك؟|What small gesture brightens your day?

کاتێک هەردووکمان سەرقاڵین، چی پێ باشە؟|عندما ننشغل معاً، ماذا أفضّل؟|When we’re both busy, what do I prefer?
نامەیەکی بەیانی|رسالة صباحية|A morning text
پەیوەندییەکی کورتی ئێوارە|مكالمة مسائية قصيرة|A short evening call
کاتێکی دیاریکراو بۆ یەکتر|موعد نخصصه لبعضنا|Time set aside together
ئەم هەفتەیە چی بۆ هەردووکمان دەگونجێت؟|ماذا يناسبنا هذا الأسبوع؟|What works for both of us this week?

لە کۆبوونەوەی خێزاندا چی پێ خۆشە؟|ماذا أحب في لمّة العائلة؟|What do I enjoy at a family gathering?
چیرۆکە کۆنەکان|الحكايات القديمة|Old stories
پێکەوە چێشت لێنان|الطبخ معاً|Cooking together
گفتوگۆ لەگەڵ یەک کەس|حديث هادئ مع شخص واحد|A quiet chat with one person
کام یادەوەریت دەتەوێت بگێڕیتەوە؟|أي ذكرى تحب أن ترويها؟|Which memory would you like to share?

بۆ بڕیارێکی گرنگ چ یارمەتییەکم دەوێت؟|عند قرار مهم، أي دعم أريد؟|What support do I want for a big decision?
گوێگرتن بەبێ ئامۆژگاری|الاستماع دون نصيحة|Listening without advice
بیستنی ئەزموونێکی هاوشێوە|سماع تجربة مشابهة|Hearing a similar experience
پێکەوە بەراوردکردنی بژاردەکان|مقارنة الخيارات معاً|Comparing options together
پێش ئامۆژگاری چی بپرسین؟|ماذا نسأل قبل تقديم النصيحة؟|What could we ask before giving advice?`.split('\n\n').map(x=>x.split('\n'));
const decks=[[0,3,1,4,2],[0,5,1,6,2],[0,7,1,8,2]],slugs=['friends','couple','family'],langs=['ckb','ar','en'];
const titles=['هاوڕێیان|أصدقاء|Friends','دوو دڵدار|شريكان|Couples','خێزان|عائلة|Family'];
const $=id=>document.getElementById(id),root=document.documentElement,p=$('panel'),query=new URLSearchParams(location.search);
let i=Math.max(0,langs.indexOf(query.get('lang'))),deck=slugs.indexOf(query.get('set')),screen=deck<0?'home':'invite',remote=deck>=0,person=0,index=0,answers=[[],[]],revealed=false;
const t=s=>s.split('|')[i],question=k=>bank[decks[deck][k]];
function el(parent,tag,text,cls){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;parent.append(e);return e}
function btn(parent,label,fn,cls){const b=el(parent,'button',label,cls);b.onclick=fn;return b}
function go(to){screen=to;draw();p.focus()}
function reset(){deck=-1;person=index=0;answers=[[],[]];remote=revealed=false;history.replaceState(null,'','?lang='+langs[i]);go('home')}
const code=()=>answers[0].map(a=>a[0]).join('');
function invite(a){
 const link=new URL('together.html',location.href);link.search='?lang='+langs[i]+'&set='+slugs[deck];
 el(a,'p',t('لینکەکە تەنها زمان و کۆمەڵە پرسیارەکان دەگرێتەوە. هەردووکتان لەسەر مۆبایلی خۆتان وەڵام بدەنەوە و پاشان کۆدەکان بگۆڕنەوە.|الرابط يحمل اللغة ومجموعة الأسئلة فقط. أجيبا كلّ على هاتفه ثم تبادلا الرمزين.|The link includes only the language and question set. Each of you answers on your own phone, then you exchange codes.'));
 const row=el(a,'div','','row'),status=el(a,'p','','note');status.hidden=true;status.setAttribute('role','status');
 if(navigator.share)btn(row,t('بانگهێشت|دعوة|Invite'),async()=>{try{await navigator.share({title:document.title,url:link.href})}catch(err){if(err.name!=='AbortError')fallback()}});
 function fallback(){status.hidden=false;status.replaceChildren();const input=el(status,'input');input.readOnly=true;input.dir='ltr';input.value=link.href;input.setAttribute('aria-label',t('لینک|الرابط|Link'));input.select()}
 btn(row,t('کۆپی لینکی بانگهێشت|نسخ رابط الدعوة|Copy invitation link'),async()=>{try{await navigator.clipboard.writeText(link.href);status.hidden=false;status.textContent=t('کۆپی کرا|تم النسخ|Link copied')}catch{fallback()}});
 btn(a,t('دەست پێ بکە|ابدأ|Start answering'),()=>go('quiz'),'go')
}
function quiz(a){
 const q=question(index),pair=answers[person][index]??=[null,null];
 const label=(remote?'':t('کەسی |الشخص |Player ')+(person+1)+' · ')+(index+1)+' / 5';
 el(a,'small',label);const bar=el(a,'progress');bar.max=5;bar.value=index+1;bar.setAttribute('aria-label',label);
 el(a,'h2',t(q[0]));
 const groups=[];
 for(let side=0;side<2;side++){
 const title=t(side?'پێت وایە ئەوی تر چی هەڵدەبژێرێت؟|ماذا تتوقع أن يختار الآخر؟|What would the other person pick?':'وەڵامی خۆم|إجابتي|My answer');
 const group=el(a,'div','','choices');group.setAttribute('role','group');group.setAttribute('aria-label',title);el(group,'b',title);groups.push([]);
 for(let k=1;k<=3;k++)groups[side].push(btn(group,t(q[k]),()=>{pair[side]=k;sync()}))
 }
 const row=el(a,'div','','row');
 if(index)btn(row,t('پێشوو|السابق|Back'),()=>{index--;go('quiz')});
 btn(row,t('تێپەڕاندن|تخطّي|Skip'),()=>{answers[person][index]=[0,0];advance()});
 const next=btn(row,index===4?t('تەواو|إنهاء|Finish'):t('دواتر|التالي|Next'),advance,'go');
 function sync(){groups.forEach((g,j)=>g.forEach((b,k)=>b.setAttribute('aria-pressed',String(pair[j]===k+1))));next.disabled=!pair[0]||!pair[1]}
 sync()
}
function advance(){
 if(index<4){index++;go('quiz');return}
 index=0;
 if(remote){go('exchange');return}
 if(person===0){person=1;go('pass')}else go('ready')
}
const prefixes=['F','C','H'];
function exchange(a){
 el(a,'h2',t('گۆڕینەوەی کۆد|تبادل الرموز|Exchange codes'));
 el(a,'p',t('کۆدەکە وەڵامەکانت ئاشکرا دەکات، پێشبینییەکانت تێدا نییە. سفر واتە تێپەڕاندن. تەنها ئەگەر ڕازیت لەگەڵ کەسەکەی تر هاوبەشی بکە.|الرمز يكشف إجاباتك دون تخميناتك. الصفر يعني تخطّي السؤال. شاركه فقط مع الطرف الآخر إذا رغبت.|The code reveals your answers, without your guesses. Zero means skipped. Only give it to the other person if you’re comfortable.'),'note');
 if(!revealed)btn(a,t('وەڵام و کۆدەکەم ببینم|عرض إجاباتي ورمزي|Review my answers and code'),()=>{revealed=true;go('exchange')});
 else{
 answers[0].forEach(([v],k)=>{el(a,'small',t(question(k)[0]));el(a,'b',v?t(question(k)[v]):t('تێپەڕێنرا|تم التخطي|Skipped'))});
 const str=prefixes[deck]+code();el(a,'div',str,'code').dir='ltr';
 const r=el(a,'div','','row');
 btn(r,t('کۆپی کۆد|نسخ الرمز|Copy code'),async()=>{try{await navigator.clipboard.writeText(str);msg.textContent=t('کۆپی کرا|تم النسخ|Code copied')}catch{msg.textContent=t('کۆدەکە بە دەست بنووسە.|اكتب الرمز يدوياً.|Copy the code by hand.')}});
 btn(r,t('شاردنەوە|إخفاء|Hide'),()=>{revealed=false;go('exchange')})
 }
 const label=el(a,'label',t('کۆدی کەسی دووەم|رمز الشخص الآخر|Other person’s code'));label.htmlFor='other';
 const input=el(a,'input','','code');input.dir='ltr';input.id='other';input.placeholder=prefixes[deck]+'•••••';input.autocomplete='off';input.spellcheck=false;
 const msg=el(a,'p');msg.setAttribute('role','status');
 btn(a,t('بەراوردکردن|مقارنة|Compare'),()=>{
 const raw=input.value.toUpperCase().replace(/[\s-]/g,'').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15));
 if(!/^[FCH][0-3]{5}$/.test(raw)||raw[0]!==prefixes[deck]){msg.textContent=t('کۆدی هەمان گرووپ بنووسە. پیتێک و پێنج ژمارە لە ٠ تا ٣.|اكتب رمز المجموعة نفسها. حرف وخمسة أرقام من ٠ إلى ٣.|Use the same question set. Enter its letter and five digits from 0 to 3.');return}
 answers[1]=[...raw.slice(1)].map(n=>[Number(n),0]);go('results')
 },'go')
}
function results(a){
 el(a,'h2',t('با قسە بکەین|لنتحدث|Let’s talk'));
 el(a,'p',t('جیاوازی دەرفەتێکە بۆ گفتوگۆ. ئەمە پێوانەی گونجان نییە.|الاختلاف فرصة للحوار. هذه ليست درجة توافق.|Different preferences are conversation starters. This isn’t a compatibility score.'));
 let count=0;
 answers[0].forEach(([x,g],k)=>{
 const [y,h]=answers[1][k];if(!x||!y)return;
 count++;
 const q=question(k),card=el(p,'article');
 el(card,'div',t(x===y?'هەمان هەڵبژاردن|نفس الاختيار|Same preference':'دوو هەڵبژاردنی جیاواز|اختياران مختلفان|Different preferences'),'tag');
 el(card,'h2',t(q[0]));
 const first=t(remote?'من|أنا|Me':'کەسی یەکەم|الأول|Player 1'),second=t(remote?'ئەوی تر|الآخر|Them':'کەسی دووەم|الثاني|Player 2');
 el(card,'p',first+' · '+t(q[x]));el(card,'p',second+' · '+t(q[y]));
 el(card,'small',t('پێشبینی|التخمين|Guess')+' · '+first+' — '+t(q[g])+(g===y?' ✓':''));
 if(!remote)el(card,'small',t('پێشبینی|التخمين|Guess')+' · '+second+' — '+t(q[h])+(h===x?' ✓':''));
 el(card,'p',t(q[4]),'note');
 });
 if(!count)el(a,'p',t('هیچ پرسیارێکتان بە هاوبەشی وەڵام نەداوەتەوە.|لا توجد أسئلة أجاب عنها كلاكما.|No questions were answered by both of you.'));
 else{
 const end=el(p,'article');el(end,'h2',t('ئەم هەفتەیە|هذا الأسبوع|This week'));
 el(end,'p',t('هەر یەکەتان شتێکی بچووک بۆ ئەوی تر بکات بە پێی وەڵامەکانی. دواتر بپرسن چۆن بوو.|ليجرّب كل منكما لفتة صغيرة تناسب إجابة الآخر، ثم اسألا عن أثرها.|Each try one small gesture based on the other person’s answer. Later, ask how it felt.'))
 }
 if(remote)btn(p,t('گەڕانەوە بۆ کۆد|العودة للرمز|Back to codes'),()=>{revealed=false;go('exchange')})
}
function draw(){
 p.replaceChildren();root.lang=langs[i];root.dir=i===2?'ltr':'rtl';$('home').href=['./','ar.html','en.html'][i];
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+(remote?'&set='+slugs[deck]:''));draw()}});
 document.title=$('title').textContent=t('چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?');
 $('intro').textContent=deck<0?t('پێنج پرسیار. وەڵامی خۆت هەڵبژێرە و وەڵامی ئەوی تر پێشبینی بکە.|خمسة أسئلة. اختر إجابتك وخمّن إجابة الآخر.|Five questions. Pick your own answer and guess theirs.'):t(titles[deck]);
 $('privacy').textContent=t('وەڵامەکان پاشەکەوت ناکرێن. پەڕەکە نوێ بکەرەوە بۆ سڕینەوەیان. کۆدی کۆپیکراو لە کلیپبۆرد دەمێنێتەوە.|لا نحفظ الإجابات. إعادة التحميل تمسحها من الصفحة. قد يبقى الرمز المنسوخ في الحافظة.|Answers stay on this page until reload. Copied codes may remain on your clipboard.');
 if(screen==='home'){
 titles.forEach((s,j)=>{const b=btn(p,'',()=>{deck=j;go('mode')},'pick');b.append(window.topicArt(['relations','esteem','daily'][j]),t(s))});return
 }
 const a=el(p,'article');
 if(screen==='mode'){
 el(a,'h2',t('چۆن یاری دەکەن؟|كيف تلعبان؟|How will you play?'));
 el(a,'p',t('لە یەک مۆبایلدا، لە کۆتاییدا هەردووکتان وەڵام و پێشبینییەکان دەبینن. هەر پرسیارێک دەتوانن تێپەڕێنن.|على هاتف واحد ستظهر إجاباتكما وتخميناتكما معاً في النهاية. يمكن تخطي أي سؤال.|On one phone, both answers and guesses appear together at the end. Skip any question.'));
 btn(a,t('یەک مۆبایل|هاتف واحد|One phone'),()=>go('quiz'),'pick');
 btn(a,t('دوو مۆبایل · بانگهێشت|هاتفان · دعوة|Two phones · Invite'),()=>{remote=true;go('invite')},'pick')
 }else if(screen==='invite')invite(a);
 else if(screen==='quiz')quiz(a);
 else if(screen==='exchange')exchange(a);
 else if(screen==='pass'||screen==='ready'){
 const pass=screen==='pass';
 el(a,'h2',t(pass?'مۆبایلەکە بدە بە کەسی دووەم|أعطِ الهاتف للشخص الثاني|Pass the phone to Player 2':'هەردووکتان ئامادەن؟|هل أنتما مستعدان؟|Ready to reveal together?'));
 el(a,'p',t('لە کۆتاییدا تەنها ئەو پرسیارانە دەردەکەون کە هەردووکتان وەڵامتان داوەتەوە، لەگەڵ پێشبینییەکان.|تظهر الإجابات والتخمينات فقط للأسئلة التي أجاب عنها كلاكما.|You’ll see both answers and guesses only for questions you both answered.'));
 btn(a,t(pass?'دەست پێ دەکەم|أبدأ الآن|Start my turn':'وەڵامەکان پیشان بدە|أظهر الإجابات|Reveal together'),()=>go(pass?'quiz':'results'),'go')
 }else results(a);
 const row=el(p,'div','','row');btn(row,t('سڕینەوە و دەستپێکردنەوە|مسح والبدء من جديد|Clear and start over'),reset)
}
draw()
})();
