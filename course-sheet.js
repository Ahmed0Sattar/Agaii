/* Worksheets inside the courses. Nothing typed here is stored or sent; it lives until the page is closed. */
(()=>{
'use strict';
const typed={},P='percent',R=x=>x==='rung'||x==='mood';
const sheets={
 circle:['بازنەی من|حلقتي|My circle',['دەستپێکەر|المُثير|Trigger','هەستی جەستە|إحساس الجسم|Body sensation','بیری ترسناک|الفكرة المخيفة|Frightening thought','ترس|الخوف|Fear','چی دەکەم|ما أفعله|What I do']],
 ocdcircle:['بازنەی من|حلقتي|My circle',['دەستپێکەر|المُثير|Trigger','بیر|الفكرة|Thought','مانایەک کە پێی دەدەم|المعنى الذي أعطيه لها|The meaning I give it','نیگەرانی|القلق|Anxiety','کرداری دووبارە|الفعل المتكرر|Repeated act']],
 ocdplan:['پلانی داهاتووم|خطتي للمستقبل|My plan',['نیشانە زووەکانم|علاماتي المبكرة|My early signs','یەکەم هەنگاوم|خطوتي الأولى|My first step','کام کردار ناکەم|أي فعل لن أقوم به|Which act I won’t do','کێ یارمەتیم دەدات و چی دەڵێت|من يساعدني وماذا يقول|Who helps me, and what they’ll say','کەی پسپۆڕ دەبینم|متى أراجع مختصاً|When I’ll see a specialist']],
 dcircle:['بازنەی من|حلقتي|My circle',['هەستم|شعوري|How I feel','کەمتر چی دەکەم|ما الذي أفعله أقل|What I do less of','چی لەدەست دەدەم|ماذا أخسر|What I miss out on','چی بە خۆم دەڵێم|ماذا أقول لنفسي|What I tell myself','جەستە و خەوم|جسمي ونومي|My body and sleep']],
 week:['هەفتەی نەرمی من|أسبوعي اللطيف|My gentle week',['شەممە|السبت|Saturday','یەکشەممە|الأحد|Sunday','دووشەممە|الاثنين|Monday','سێشەممە|الثلاثاء|Tuesday','چوارشەممە|الأربعاء|Wednesday','پێنجشەممە|الخميس|Thursday','هەینی|الجمعة|Friday'].map(d=>[d+'','mood'])],
 balance:['بیری هاوسەنگ|الفكرة المتوازنة|A balanced thought',['بیرەکە|الفكرة|The thought','ڕاستییەک کە چاویلکەکە نایبینێت|حقيقة لا تراها النظارة|A fact the glasses hide','بە هاوڕێیەک چیم دەگوت|ماذا أقول لصديق|What I’d tell a friend','ڕستەی هاوسەنگ|الجملة المتوازنة|A balanced sentence']],
 dplan:['پلانەکەم|خطتي|My plan',['نیشانە زووەکانم|علاماتي المبكرة|My early signs','سێ هەنگاوی بچووک کە یارمەتیم دەدەن|ثلاث خطوات صغيرة تساعدني|Three small steps that help me','دوو کەس کە پەیوەندییان پێوە دەکەم|شخصان أتصل بهما|Two people I’ll call','پزیشک یان چارەسەرکارم|طبيبي أو معالجي|My doctor or therapist','ئەگەر زۆر قورس بوو، ئێستا: ١٢٢ (دەرەوەی کوردستان ٩١١) و …|إن اشتد الأمر، الآن: ١٢٢ (خارج كوردستان: ٩١١) و…|If it gets too heavy, right away: 122 (911 outside Kurdistan) and …']],
 scircle:['بازنەی من|حلقتي|My circle',['دۆخەکە|الموقف|The situation','پێشبینییەکەم|توقّعي|My prediction','سەرنجم لەسەر چی بوو؟|أين كان انتباهي؟|Where was my attention?','خووی خۆپاراستنم|سلوك الأمان|My safety habit','دوای ئەوە چیم بە خۆم گوت|ماذا قلت لنفسي بعدها|What I told myself afterwards']],
 twoways:['دوو شێوە|طريقتان|Two ways',['بابەتی گفتوگۆ|موضوع الحديث|What we talked about',['١. بە خووەکان: نیگەرانی|١. مع السلوكيات: القلق|1. With habits: anxiety',P],['٢. بەبێ خووەکان: نیگەرانی|٢. من دونها: القلق|2. Without habits: anxiety',P],'کەسی بەرامبەر چی گوت؟|ماذا قال الشخص الآخر؟|What did the other person say?','چی فێر بووم؟|ماذا تعلّمت؟|What did I learn?']],
 video:['ڤیدیۆکەم|الفيديو|My video',['پێشبینییەکەم: چۆن دەردەکەوم؟|توقّعي: كيف سأبدو؟|My prediction: how will I look?',['چەند باوەڕم پێیەتی|كم أصدّق ذلك|How much I believe it',P],'چیم بینی (وەک نەناسێک)|ماذا رأيت (كغريب)|What I saw (as a stranger would)','جیاوازییەکە چی بوو؟|ما الفرق؟|What was different?']],
 facts:['تەنها ڕاستییەکان|الوقائع فقط|Just the facts',['چیم کرد|ماذا فعلت|What I did','خەڵک چییان کرد|ماذا فعل الناس|What people did','چی فێر بووم|ماذا تعلّمت|What I learned']],
 socplan:['پلانی من|خطتي|My plan',['چی گرنگە بۆم کە ترس لێی سەندووم|شيء مهم سلبه مني الخوف|Something that matters that fear took from me','خووی خۆپاراستن کە بەجێی دەهێڵم|سلوك الأمان الذي سأتركه|The safety habit I’ll drop','هەنگاوی ئەم هەفتەیە: چی، کەی|خطوة هذا الأسبوع: ماذا ومتى|This week’s step: what and when','نیشانە زووەکانم|علاماتي المبكرة|My early signs','کێ دەزانێت و پاڵپشتیم دەکات|من يعرف ويدعمني|Who knows and supports me']],
 wcircle:['بازنەی من|حلقتي|My circle',['ئەی ئەگەر …؟|ماذا لو …؟|What if …?','هەستی لەش|إحساس الجسم|Body feeling','چی دەکەم بۆ دڵنیابوون|ما أفعله لأتأكد|What I do to feel sure','ئارامیی کورت (چەند خولەک؟)|راحة قصيرة (كم دقيقة؟)|Brief relief (how many minutes?)','گومانی نوێ|شك جديد|A new doubt']],
 solve:['پلان بۆ کێشە|خطة للمشكلة|A plan for the problem',['کێشەکە بە یەک ڕستە|المشكلة في جملة|The problem in one sentence','ڕێگەی ١|الحل ١|Option 1','ڕێگەی ٢|الحل ٢|Option 2','ڕێگەی ٣|الحل ٣|Option 3','ئەوەی هەڵیدەبژێرم|ما أختاره|The one I choose','یەکەم هەنگاو: چی، کەی|الخطوة الأولى: ماذا ومتى|First step: what and when']],
 wplan:['پلانی من|خطتي|My plan',['نیشانە زووەکانم|علاماتي المبكرة|My early signs','کاتی نیگەرانیم|وقت قلقي|My worry time','ئەو پشکنین یان پرسیارەی کەمی دەکەمەوە|التحقق أو السؤال الذي سأقلّله|The checking or question I’ll cut down','چی ژیانم خۆشتر دەکات و نیگەرانی لێی سەندووم|ما أحبه وسلبه مني القلق|Something I love that worry took from me','کێ یارمەتیم دەدات|من يساعدني|Who helps me']],
 swindow:['پەنجەرەی خەوم|نافذة نومي|My sleep window',['تێکڕای خەوم لە ٧ شەودا|متوسط نومي في ٧ ليالٍ|My average sleep over 7 nights','+ ٣٠ خولەک = پەنجەرەکەم (هەرگیز لە ٦ کاتژمێر کەمتر نا)|+ ٣٠ دقيقة = نافذتي (لا تقل أبداً عن ٦ ساعات)|+ 30 minutes = my window (never under 6 hours)','کاتی هەستانی جێگیرم|وقت استيقاظي الثابت|My fixed wake time','پێش ئەم کاتە ناچمە جێگا|لا أذهب إلى السرير قبل|I won’t go to bed before','چی دەکەم تا ئەو کاتە بە خەبەر بمێنم|ماذا أفعل لأبقى مستيقظاً حتى ذلك الوقت|What I’ll do to stay awake until then']],
 worrylist:['لیستی نیگەرانی|قائمة الهموم|My worry list',[1,2,3].flatMap(n=>['نیگەرانیی |الهمّ |Worry '.split('|').map((s,k)=>s+(k<2?'٠١٢٣'[n]:n)).join('|'),'یەک هەنگاوی بچووک بۆ سبەی|خطوة صغيرة للغد|One small step for tomorrow'])],
 splan:['پلانی خەوم|خطة نومي|My sleep plan',['کاتی هەستانم، ٧ ڕۆژی هەفتە|وقت استيقاظي، ٧ أيام|My wake time, 7 days a week','شوێنی بێداریم و کارێکی هێمن|ركن اليقظة وفعل هادئ|My awake corner and a quiet activity','ئەو خووەی دەیگۆڕم|العادة التي سأغيّرها|The habit I’ll change','دوای شەوێکی خراپ بە خۆم دەڵێم|أقول لنفسي بعد ليلة سيئة|What I’ll tell myself after a bad night','کەی پزیشک دەبینم|متى أراجع الطبيب|When I’ll see a doctor']],
 test:['تاقیکردنەوەکەم|اختباري|My experiment',['پێشبینییەکەم: ئەگەر … ئەوا …|توقّعي: إذا … فإن …|My prediction: if … then …',['باوەڕم پێش تاقیکردنەوە|تصديقي قبل الاختبار|Belief before',P],'چی دەکەم، کەی و لە کوێ|ماذا أفعل، متى وأين|What I’ll do, when and where','چ خۆپاراستنێک بەجێ دەهێڵم|أي سلوك أمان أتركه|Which safety behaviour I’ll drop','بەڕاستی چی ڕوویدا|ماذا حدث فعلاً|What really happened',['باوەڕم دوای تاقیکردنەوە|تصديقي بعد الاختبار|Belief after',P],'چی فێر بووم|ماذا تعلّمت|What I learned']],
 ladder:['پلیکانەکەم|سلّمي|My ladder',[1,2,3,4,5].map(n=>['هەنگاوی |الخطوة |Step '.split('|').map((s,k)=>s+(k<2?'٠١٢٣٤٥'[n]:n)).join('|'),'rung'])],
 plan:['پلانی دوای کۆرس|خطة ما بعد الدورة|My plan',['بە یەک ڕستە: چی پانیکەکەمی بەردەوام دەکرد؟|في جملة: ما الذي كان يبقي الهلع؟|In one sentence: what kept my panic going?','ئەو تاقیکردنەوەیەی زۆرترین شتی فێر کردم|الاختبار الذي علّمني أكثر|The experiment that taught me most','نیشانە زووەکانم|علاماتي المبكرة|My early signs','لە هەفتەی یەکەمی گەڕانەوەدا چی دەکەم|ماذا أفعل في أول أسبوع إن عادت|What I’ll do in the first week if it returns','پەیوەندی بە کێوە دەکەم|بمن أتصل|Who I’ll contact']]
};
const e=(p,tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;p.append(n);return n};
/* The circle is drawn as five numbered stations joined by arrows */
function picture(labels){
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 320 250');svg.setAttribute('role','img');svg.setAttribute('aria-label',labels.join(' → '));
 const pt=k=>{const a=(-90+72*k)*Math.PI/180;return [160+92*Math.cos(a),125+92*Math.sin(a)]};
 const mk=(n,o)=>{const x=document.createElementNS(NS,n);for(const k in o)x.setAttribute(k,o[k]);svg.append(x);return x};
 mk('circle',{cx:160,cy:125,r:92,fill:'none',stroke:'#08817a','stroke-width':3,'stroke-dasharray':'5 6'});
 for(let k=0;k<5;k++){const m=(-90+72*k+36)*Math.PI/180,x=160+92*Math.cos(m),y=125+92*Math.sin(m),g=mk('path',{d:'M-6 -7L7 0L-6 7Z',fill:'#08817a'});g.setAttribute('transform','translate('+x+' '+y+') rotate('+(-90+72*k+36+90)+')')}
 for(let k=0;k<5;k++){const [x,y]=pt(k);mk('circle',{cx:x,cy:y,r:24,fill:k===(labels.hot??2)?'#d9782f':'#0b5563'});const n=mk('text',{x,y:y+7,'text-anchor':'middle',fill:'#fff','font-size':20,'font-weight':700});n.textContent=labels.num[k]}
 return svg
}
window.courseSheet=(parent,id,i)=>{
 const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),[title,fields]=sheets[id],v=typed[id]??={};
 const box=e(parent,'section','','sheet');e(box,'h2','📝 '+t(title));
 e(box,'p',t('ئەوەی لێرە دەینووسیت پاشەکەوت ناکرێت و بۆ کەس نانێردرێت. ئەگەر دەتەوێت بیهێڵیتەوە، چاپی بکە یان کۆپی بکە.|ما تكتبه هنا لا يُحفظ ولا يُرسل. إن أردت الاحتفاظ به فاطبعه أو انسخه.|What you write here isn’t saved or sent anywhere. To keep it, print or copy it.'),'review');
 if(id==='week')e(box,'p',t('خانەی گەورە: چی دەکەم و کەی. خانەی بچووک: هەستم دوای کارەکە (٠ تا ١٠).|الخانة الكبيرة: ماذا أفعل ومتى. الصغيرة: شعوري بعده (٠ إلى ١٠).|Large box: what I’ll do and when. Small box: my mood afterwards (0 to 10).'),'review');
 if(/circle/.test(id)){const l=fields.map(t);l.num=[1,2,3,4,5].map(num);if(id==='ocdcircle')l.hot=4;if(id==='dcircle')l.hot=1;if(id==='wcircle'||id==='scircle')l.hot=2;box.append(picture(l))}
 fields.forEach((f,k)=>{
  const [name,type]=Array.isArray(f)?f:[f],row=e(box,'label','',R(type)?'rung':'');
  if(type===P){const o=e(row,'span',t(name)+': '),b=e(o,'b',num(v[k]??50)),r=e(row,'input');r.type='range';r.min=0;r.max=100;r.step=5;r.value=v[k]??50;r.oninput=()=>{v[k]=+r.value;b.textContent=num(r.value)};return}
  e(row,'span',(/circle/.test(id)?num(k+1)+'. ':'')+t(name));
  const a=e(row,'textarea');a.rows=R(type)?1:2;a.maxLength=400;a.dir='auto';a.value=v[k]||'';a.oninput=()=>{v[k]=a.value};
  if(R(type)){const s=e(row,'input');s.type='number';s.min=0;s.max=type==='mood'?10:100;s.step=type==='mood'?1:5;s.placeholder=(type==='mood'?'٠–١٠|٠–١٠|0–10':'٠–١٠٠|٠–١٠٠|0–100').split('|')[i];s.setAttribute('aria-label',t(type==='mood'?'هەستم دوای کارەکە، ٠ تا ١٠|شعوري بعد الفعل، ٠ إلى ١٠|Mood afterwards, 0 to 10':'ترس لە ٠ تا ١٠٠|الخوف من ٠ إلى ١٠٠|Fear from 0 to 100'));s.value=v['n'+k]??'';s.oninput=()=>{if(s.value!==''){const c=Math.min(+s.max,Math.max(0,+s.value));if(c!==+s.value)s.value=c}v['n'+k]=s.value}}
 });
 const row=e(box,'div','','go2');
 const pr=e(row,'button',t('چاپکردن|طباعة|Print'));pr.type='button';pr.onclick=()=>{document.body.classList.add('onlySheet');print();document.body.classList.remove('onlySheet')};
 const cp=e(row,'button',t('کۆپیکردن|نسخ|Copy'));cp.type='button';cp.onclick=async()=>{
  const text=t(title)+'\n'+fields.map((f,k)=>{const [n,type]=Array.isArray(f)?f:[f];return t(n)+': '+(type===P?num(v[k]??50):(v[k]||'—')+(R(type)&&v['n'+k]?' ('+num(v['n'+k])+')':''))}).join('\n');
  try{await navigator.clipboard.writeText(text);cp.textContent='✓ '+t('کۆپی کرا|تم النسخ|Copied')}catch{cp.textContent=t('کۆپی نەکرا|تعذّر النسخ|Could not copy')}};
};
})();
