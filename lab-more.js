/* Psychology lab: the experiments people do themselves. lab.js opens them and gives the helpers.
   Every explanation has its source under it. Nothing is saved, and one round never says anything about a person. */
window.LabMore=kit=>{
'use strict';
const {t,n,btn,view,source,again,next,el}=kit;
let timer=0;const stop=()=>clearTimeout(timer),wait=(ms,f)=>{stop();timer=setTimeout(f,ms)};
const num=x=>n===2?String(x):String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const say=(text,tag='p',cls='',box=el('feedback'))=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;box.append(e);return e};
const cite=(url,label)=>el('follow').insertAdjacentHTML('beforeend',source(url,label));
// A tab with several experiments shows small buttons above the experiment
function menu(list,open=0){
  const bar=document.createElement('div');bar.className='submenu';
  const go=k=>{stop();list[k][1]();show(k)},show=k=>{const old=el('room').querySelector('.submenu');if(old)old.remove();el('room').prepend(bar);[...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)))};
  list.forEach(([name],k)=>btn(t(name),()=>go(k),bar));go(open);
}

/* ---------- Illusions: one of them is not an illusion, so "equal" is never a safe guess ---------- */
const Q={size:['چەپ|اليسار|Left','ڕاست|اليمين|Right','یەکسانن|متساويان|Equal'],line:['سەرەوە|الأعلى|Top','خوارەوە|الأسفل|Bottom','یەکسانن|متساويان|Equal']};
const ring=(x,d,r)=>[...Array(6)].map((_,j)=>{const a=j*Math.PI/3;return '<circle stroke="none" fill="#34768b" cx="'+(x+d*Math.cos(a))+'" cy="'+(100+d*Math.sin(a))+'" r="'+r+'"/>'}).join('');
const dot=(x,r)=>'<circle fill="#f18436" stroke="none" cx="'+x+'" cy="100" r="'+r+'"/>';
const fins=(y,o)=>'<path d="M'+(85-o)+' '+(y-28)+'L85 '+y+'L'+(85-o)+' '+(y+28)+'M'+(315+o)+' '+(y-28)+'L315 '+y+'L'+(315+o)+' '+(y+28)+'"/>';
const wall=()=>{let s='';for(let r=0;r<6;r++){const y=14+r*29,x0=[0,14,24,14,0,14][r];for(let x=x0-58;x<400;x+=58)s+='<rect x="'+x+'" y="'+y+'" width="29" height="27" fill="#183957" stroke="none"/>'}return s};
const ILL=[
 {name:'بازنەکان|الدوائر|Ebbinghaus',q:'کام بازنەی پرتەقاڵی گەورەترە؟|أي دائرة برتقالية أكبر؟|Which orange circle is larger?',o:Q.size,ans:2,
  base:dot(100,23)+dot(300,23),trick:ring(100,65,29)+ring(300,37,8),proof:'<path d="M48 77H352 M48 123H352" stroke-width="2" stroke-dasharray="4 5"/>',
  why:'هەردوو بازنەکە یەک قەبارەیان هەیە. بازنەکانی دەوروبەر هەستمان بە قەبارە دەگۆڕن.|الدائرتان متساويتان. الدوائر المحيطة تغيّر إدراكنا للحجم.|Both centres are the same size. The circles around them change how large they look.',url:'ebbinghaus-illusion'},
 {name:'هێڵەکان|الخطوط|Müller-Lyer',q:'کام هێڵی ئاسۆیی درێژترە؟|أي خط أفقي أطول؟|Which horizontal line is longer?',o:Q.line,ans:2,
  base:'<path d="M85 55H315 M85 145H315"/>',trick:fins(55,-28)+fins(145,28),proof:'<path stroke="#da692f" stroke-width="2" stroke-dasharray="5 5" d="M85 25V175M315 25V175"/>',
  why:'هەردوو هێڵەکە یەک درێژییان هەیە. ئاراستەی تیرەکان هەڵمان دەخەڵەتێنێت.|الخطّان متساويان. اتجاه الأسهم يخدعنا.|Both lines are equal. The direction of the fins misleads us.',url:'mueller-lyer'},
 {name:'ڕێگای ئاسنین|سكة القطار|Ponzo',q:'کام هێڵی پرتەقاڵی درێژترە؟|أي خط برتقالي أطول؟|Which orange line is longer?',o:Q.line,ans:2,
  base:'<path stroke="#f18436" stroke-width="9" d="M145 62H255 M145 150H255"/>',trick:'<path d="M90 195L178 8M310 195L222 8"/><path stroke-width="2.5" d="M98 178H302M114 144H286M130 110H270M145 78H255M158 50H242M169 27H231"/>',proof:'<path stroke-width="2" stroke-dasharray="4 5" d="M145 40V172M255 40V172"/>',
  why:'هەردووکیان یەکسانن. هێڵە لێک نزیکبووەکان وەک دووری دەردەکەون، بۆیە مێشک هێڵی سەرەوە بە گەورەتر دادەنێت.|الخطّان متساويان. الخطوط المتقاربة توحي بالبعد، فيقدّر الدماغ الخط العلوي أكبر.|They are equal. The converging lines suggest distance, so the brain judges the upper line as larger.',url:'ponzo-illusion'},
 {name:'دوو ڕێز بازنە|صفّان من الدوائر|Two rings',q:'کام بازنەی پرتەقاڵی گەورەترە؟|أي دائرة برتقالية أكبر؟|Which orange circle is larger?',o:Q.size,ans:1,
  base:dot(100,22)+dot(300,27),trick:ring(100,54,16)+ring(300,54,16),proof:'<path d="M48 78H352 M48 122H352" stroke-width="2" stroke-dasharray="4 5"/>',
  why:'ئەمە هەڵەی بینین نییە: بازنەی ڕاست بەڕاستی گەورەترە. ئەگەر وتت «یەکسانن»، چاوەڕوانییەکەت وەڵامی دایەوە، نەک چاوت.|هذه ليست خدعة: الدائرة اليمنى أكبر فعلاً. إن قلت «متساويان» فقد أجاب توقّعك لا عينك.|This one is not an illusion: the right circle really is larger. If you said “equal”, your expectation answered, not your eyes.',url:''},
 {name:'ڕووناکی|الإضاءة|Lightness contrast',q:'کام چوارگۆشەی بچووک تاریکترە؟|أي مربّع صغير أغمق؟|Which small square is darker?',o:Q.size,ans:2,
  base:'<path stroke="none" fill="#8d979d" d="M75 75H125V125H75Z M275 75H325V125H275Z"/>',trick:'<path stroke="none" fill="#dfe6ea" d="M0 0H200V200H0Z"/><path stroke="none" fill="#26343c" d="M200 0H400V200H200Z"/>',under:1,proof:'<path stroke="none" fill="#8d979d" d="M125 92H275V108H125Z"/>',
  why:'هەردووکیان هەمان خۆڵەمێشین. مێشک ڕووناکی بە دەوروبەرەکەی دەپێوێت، نەک بە تەنیا.|كلاهما الرمادي نفسه. يقيس الدماغ الإضاءة بما حولها لا وحدها.|Both are the same grey. The brain judges lightness by what surrounds it, not on its own.',url:'adelson-s-checker-shadow-illusion'},
 {name:'دیواری کافێ|جدار المقهى|Café wall',q:'هێڵە ئاسۆییەکان لارن یان ڕاستن؟|الخطوط الأفقية مائلة أم متوازية؟|Are the horizontal lines tilted or parallel?',o:['لارن|مائلة|Tilted','ڕاست و هاوتەریبن|متوازية|Parallel'],ans:1,
  base:'<path stroke="#8d979d" stroke-width="2.5" d="M0 13H400M0 42H400M0 71H400M0 100H400M0 129H400M0 158H400M0 187H400"/>',trick:wall(),under:1,proof:'',
  why:'هێڵەکان بە تەواوی هاوتەریبن. خشتە لادراوەکان وا دەکەن لار دەربکەون. هۆکاری تەواوی ئەم هەڵەیە هێشتا بە تەواوی ڕوون نییە.|الخطوط متوازية تماماً. إزاحة المربعات تجعلها تبدو مائلة. السبب الدقيق لم يُفهم كلياً بعد.|The lines are perfectly parallel. The shifted tiles make them look tilted. The exact cause is still not fully understood.',url:'cafe-wall-illusion'}
];
let right=0;
function vision(k=0){
  if(!k)right=0;const x=ILL[k];view(x.name,x.q);
  const draw=shown=>el('demo').innerHTML='<svg aria-hidden="true" class="scene" viewBox="0 0 400 200" fill="none" stroke="#183957" stroke-width="4" stroke-linecap="round">'+(shown&&x.under?x.trick:'')+x.base+(shown?(x.under?'':x.trick):x.proof)+'</svg>';
  draw(true);say(num((k+1)+' / '+ILL.length),'p','count',el('demo'));
  x.o.forEach((label,j)=>btn(t(label),()=>{
    el('actions').replaceChildren();draw(false);const ok=j===x.ans;if(ok)right++;
    say((ok?t('✓ دروستە. |✓ صحيح. |✓ Correct. '):'')+t(x.why));
    let shown=false;const c=btn(t('بەراورد|مقارنة|Compare'),()=>{shown=!shown;draw(shown);c.setAttribute('aria-pressed',shown)},el('follow'));
    if(k+1<ILL.length)btn(next,()=>vision(k+1),el('follow'),'go');
    else{say(t('لە {n} دانەدا {r} دانەت دروست وەڵام دایەوە. زانینی هەڵەکە ناهێڵێت نەیبینیت: مێشک بەردەوام لێکی دەداتەوە.|أجبت صحيحاً عن {r} من {n}. معرفة الخدعة لا تمنع رؤيتها: الدماغ يواصل التفسير.|You got {r} of {n} right. Knowing about an illusion doesn’t stop you seeing it: the brain keeps interpreting.').replace('{n}',num(ILL.length)).replace('{r}',num(right)));btn(again,()=>vision(),el('follow'),'go')}
    if(x.url)cite('https://www.illusionsindex.org/i/'+x.url,'Illusions Index');
  },el('actions')));
}

/* ---------- Memory 1: a word that was never there (Deese, Roediger and McDermott) ---------- */
const LISTS=[
 {lure:'خەو|نوم|Sleep',words:['جێگا|سرير|Bed','شەو|ليل|Night','ماندوو|تعبان|Tired','سەرین|وسادة|Pillow','بەتانی|بطانية|Blanket','پرخە|شخير|Snore','باوێشک|تثاؤب|Yawn','تاریکی|ظلام|Dark','پشوو|راحة|Rest','زەنگی بەیانی|منبّه|Alarm','بێدەنگی|هدوء|Quiet','لایەلایە|تهويدة|Lullaby']},
 {lure:'پزیشک|طبيب|Doctor',words:['پەرستار|ممرضة|Nurse','نەخۆشخانە|مستشفى|Hospital','نەخۆش|مريض|Patient','دەرمان|دواء|Medicine','کلینیک|عيادة|Clinic','ئازار|ألم|Pain','نۆرە|موعد|Appointment','سەماعە|سمّاعة|Stethoscope','دەرمانخانە|صيدلية|Pharmacy','ڕۆپۆشی سپی|صدرية بيضاء|White coat','دەرزی|إبرة|Needle','پشکنین|فحص|Check-up']}
];
const OTHER=['پایسکل|دراجة|Bicycle','پەپوولە|فراشة|Butterfly','چەتر|مظلة|Umbrella','گیتار|غيتار|Guitar','پردە|ستارة|Curtain','هەنار|رمان|Pomegranate'];
let listAt=Math.floor(Math.random()*LISTS.length);
function falseMemory(){
  view('وشەی ونبوو|الكلمة الضائعة|The missing word','دوازدە وشە یەک بە یەک دەبینیت. لەبەریان بکە. پاشان دەڵێیت کامەیان لە لیستەکەدا بوون.|سترى اثنتي عشرة كلمة واحدة تلو الأخرى. احفظها، ثم قل أيّها كان في القائمة.|You’ll see twelve words, one at a time. Remember them. Then say which ones were on the list.');
  btn(t('دەست پێ بکە|ابدأ|Start'),()=>{
    const L=LISTS[listAt];listAt=(listAt+1)%LISTS.length;el('actions').replaceChildren();
    const card=say('','div','flash',el('demo'));card.setAttribute('role','status');let k=0;
    const step=()=>{if(k<L.words.length){card.textContent=t(L.words[k++]);wait(1300,step)}else test(L)};step();
  },el('actions'),'go');
}
function test(L){
  const items=mix([...mix(L.words).slice(0,5).map(w=>[w,1]),[L.lure,2],...mix(OTHER).slice(0,3).map(w=>[w,0])]),got=[];let k=0;
  const ask=()=>{
    el('demo').replaceChildren();el('actions').replaceChildren();
    if(k===items.length)return done();
    say(num((k+1)+' / '+items.length),'p','count',el('demo'));say(t(items[k][0]),'div','flash',el('demo')).setAttribute('role','status');
    [['بەڵێ، لەوێ بوو|نعم، كانت هناك|Yes, it was there',true],['نەخێر|لا|No',false]].forEach(([label,v])=>btn(t(label),()=>{got.push([items[k][1],v]);k++;ask()},el('actions')));
  };
  const done=()=>{
    const fooled=got.some(([kind,v])=>kind===2&&v),hit=got.filter(([kind,v])=>kind===1&&v).length;
    say(fooled?t('وتت «{w}» لە لیستەکەدا بوو. بەڵام هەرگیز لەوێ نەبوو!|قلت إن «{w}» كانت في القائمة. لم تكن هناك أبداً!|You said “{w}” was on the list. It never was!').replace('{w}',t(L.lure)):t('باش سەرنجت دا: «{w}» هەرگیز لە لیستەکەدا نەبوو. زۆر کەس دەڵێن بووە.|انتبهت جيداً: «{w}» لم تكن في القائمة. كثيرون يقولون إنها كانت.|Well spotted: “{w}” was never on the list. Many people say it was.').replace('{w}',t(L.lure)),'h3');
    say(t('لە پێنج وشەی ڕاستەقینە، {n}ت ناسییەوە.|من خمس كلمات حقيقية تعرّفت على {n}.|Of five real words, you recognised {n}.').replace('{n}',num(hit)));
    say(t('هەموو وشەکان پەیوەندییان بە یەک بیرۆکەوە هەبوو، بۆیە مێشک خۆی وشە ونبووەکەی زیاد دەکات. بیرەوەری وێنەیەکی تۆمارکراو نییە؛ هەر جارێک دووبارە دروست دەکرێتەوە. بۆیە دوو کەسی ڕاستگۆ دەتوانن هەمان ڕووداو بە دوو شێوە بگێڕنەوە.|كل الكلمات مرتبطة بفكرة واحدة، فيضيف الدماغ الكلمة الناقصة. الذاكرة ليست تسجيلاً، بل تُبنى من جديد كل مرة. لذلك قد يروي شخصان صادقان الحدث نفسه بطريقتين.|All the words pointed to one idea, so the brain adds the missing one. Memory is not a recording; it is rebuilt each time. That is why two honest people can tell the same event differently.'));
    btn(t('لیستی تر|قائمة أخرى|Another list'),falseMemory,el('follow'),'go');cite('https://pmc.ncbi.nlm.nih.gov/articles/PMC8200635/','Review of the DRM method · 2021');
  };ask();
}

/* ---------- Memory 2: looks or meaning (Craik and Tulving) ---------- */
const THINGS=['کلیل|مفتاح|Key','پەنجەرە|شباك|Window','سێو|تفاحة|Apple','چەکوش|مطرقة|Hammer','کراس|قميص|Shirt','ماسی|سمكة|Fish','پرد|جسر|Bridge','مۆم|شمعة|Candle','فڕۆکە|طائرة|Airplane','گوڵ|وردة|Flower','ساعەت|ساعة|Watch','هەنگوین|عسل|Honey','پێڵاو|حذاء|Shoes','ئاوێنە|مرآة|Mirror','پشیلە|قطة|Cat','ڕۆژنامە|جريدة|Newspaper','تەپڵ|طبل|Drum','بەفر|ثلج|Snow','کورسی|كرسي|Chair','پیاز|بصل|Onion','نەخشە|خريطة|Map','گۆچان|عصا|Walking stick','سندوق|صندوق|Box','باران|مطر|Rain'];
let known=false;
function depth(){
  view('بینین یان مانا؟|الشكل أم المعنى؟|Looks or meaning?',known?'ئێستا دەزانیت دواتر پرسیار دەکرێت، بۆیە ئەم جارە وەک جاری یەکەم نییە.|تعرف الآن أن هناك اختباراً، فلن تكون هذه المرة كالأولى.|You now know a test is coming, so this round isn’t like the first.':'وەڵامی دوازدە پرسیاری زۆر کورت بدەرەوە. بە خێرایی.|أجب عن اثني عشر سؤالاً قصيراً جداً، بسرعة.|Answer twelve very short questions, quickly.');
  btn(t('دەست پێ بکە|ابدأ|Start'),()=>{
    const all=mix([...THINGS.keys()]),seen=all.slice(0,12),jobs=mix(seen.map((w,k)=>({w,deep:k<6})));let k=0;
    const ask=()=>{
      el('demo').replaceChildren();el('actions').replaceChildren();if(k===12)return recall(all,jobs);
      say(num((k+1)+' / 12'),'p','count',el('demo'));
      say(jobs[k].deep?t('لە گەشتێکدا سوودت پێ دەگەیەنێت؟|هل ينفعك في رحلة؟|Would it be useful on a trip?'):t('لە چوار پیت زیاترە؟|أكثر من أربعة أحرف؟|Is it longer than four letters?'),'p','',el('demo'));
      say(t(THINGS[jobs[k].w]),'div','flash',el('demo')).setAttribute('role','status');
      ['بەڵێ|نعم|Yes','نەخێر|لا|No'].forEach(x=>btn(t(x),()=>{k++;ask()},el('actions')));
    };ask();
  },el('actions'),'go');
}
function recall(all,jobs){
  const first=!known;known=true;el('demo').replaceChildren();
  say(first?t('سوپرایز! کام وشانەت بینی؟ هەموو ئەوانە هەڵبژێرە کە دڵنیایت.|مفاجأة! أي كلمات رأيت؟ اختر كل ما أنت متأكد منه.|Surprise! Which words did you see? Choose all you’re sure of.'):t('کام وشانەت بینی؟|أي كلمات رأيت؟|Which words did you see?'),'h3','',el('demo'));
  const grid=say('','div','words',el('demo')),picked=new Set();
  mix(all).forEach(w=>{const b=btn(t(THINGS[w]),()=>{picked.has(w)?picked.delete(w):picked.add(w);b.setAttribute('aria-pressed',picked.has(w))},grid);b.setAttribute('aria-pressed','false')});
  btn(t('تەواو|انتهيت|Done'),()=>{
    el('demo').replaceChildren();el('actions').replaceChildren();
    const score=d=>jobs.filter(j=>j.deep===d&&picked.has(j.w)).length,deep=score(true),flat=score(false);
    const bars=say('','div','bars');for(const [name,v] of [['پرسیاری مانا|سؤال المعنى|Meaning question',deep],['پرسیاری پیت|سؤال الأحرف|Letter question',flat]]){const r=say('','div','',bars);say(t(name)+': '+num(v+' / 6'),'b','',r);say('','i','',r).style.width=Math.max(3,v/6*100)+'%'}
    say(deep>flat?t('وشەکانی پرسیاری مانات باشتر لەبیر مابوون. لە توێژینەوەکانیشدا بە گشتی وایە.|تذكّرت كلمات سؤال المعنى أفضل. وهذا ما تجده الدراسات عموماً.|You kept the meaning words better. Studies generally find the same.'):t('ئەم جارە مانا نەیبردەوە. لە خولێکی کورتدا ئەمە ئاساییە؛ جیاوازییەکە لە گرووپی گەورەدا دەردەکەوێت.|لم يتفوّق المعنى هذه المرة. هذا عادي في جولة قصيرة، فالفرق يظهر في المجموعات الكبيرة.|Meaning didn’t win this time. That’s normal in one short round; the difference shows up across many people.'));
    say(t('بۆ خوێندن: هێڵ بەژێر ڕستەدا مەهێنە و بڕۆ. بپرسە: ئەمە مانای چییە، و نموونەیەکی لە ژیانی خۆم چییە؟|للدراسة: لا تكتفِ بالتخطيط تحت السطر. اسأل: ماذا يعني هذا، وما مثاله في حياتي؟|For studying: don’t just underline and move on. Ask: what does this mean, and what’s an example from my life?'));
    btn(again,depth,el('follow'),'go');cite('https://link.springer.com/article/10.3758/s13421-024-01599-4','Memory & Cognition · 2024');
  },el('actions'),'go');
}

/* ---------- Attention: what keeps changing? (Rensink and others) ---------- */
// Each thing in the shop has two states; one of them switches behind a short blank
const SHOP={
 awning:['سایەوان|المظلة|Awning',v=>'<path fill="'+(v?'#8e5bb5':'#c9473f')+'" d="M20 40H380L362 74H38Z"/><path fill="#fff6" d="M80 40H130L124 74H78ZM190 40H240L236 74H186ZM300 40H350L336 74H292Z"/>'],
 lamp:['چرا|المصباح|Lamp',v=>'<path stroke="#3b2a1c" stroke-width="3" d="M70 74V'+(v?118:94)+'"/><circle cx="70" cy="'+(v?126:102)+'" r="11" fill="#ffd873"/>'],
 cat:['پشیلە|القطة|Cat',v=>'<g transform="translate('+(v?62:0)+' 0)"><path fill="#4b4a52" d="M42 232q-2-34 20-34t20 34ZM48 190l4-12 8 8h6l8-8 4 12q0 14-15 14t-15-14Z"/></g>'],
 teapot:['قۆری|إبريق الشاي|Teapot',v=>'<path fill="'+(v?'#2f7fb8':'#d9dde0')+'" d="M172 158q0-26 26-26t26 26q0 12-10 12h-32q-10 0-10-12ZM192 130h12v-8h-12ZM223 146l16-12 3 5-15 18ZM172 142q-16 0-14 12t15 10v-5q-9 1-9-6t9-6Z"/>'],
 rug:['قاڵی|السجادة|Rug',v=>'<path fill="'+(v?'#1f6b58':'#8c2f39')+'" d="M282 92H352V176H282Z"/><path fill="#f0cf8d" d="M290 100H344V168H290Z"/><path fill="'+(v?'#1f6b58':'#8c2f39')+'" d="M317 108L338 134 317 160 296 134Z"/>'],
 clock:['کاتژمێر|الساعة|Clock',v=>'<circle cx="138" cy="102" r="18" fill="#fdfaf2" stroke="#3b2a1c" stroke-width="3"/><path stroke="#3b2a1c" stroke-width="3" d="M138 102V90M138 102'+(v?'H127':'H149')+'"/>'],
 basket:['هەنارەکان|الرمان|Pomegranates',v=>(v?[0,1]:[0,1,2,3]).map(k=>'<circle fill="#c8323c" cx="'+(252+k*13)+'" cy="'+(k%2?196:202)+'" r="9"/>').join('')+'<path fill="#b98546" d="M238 204H306L298 232H246Z"/>'],
 cup:['پیاڵەی چا|استكان الشاي|Tea glass',v=>v?'':'<path fill="#b5501f" stroke="#fff" stroke-width="2" d="M248 146H266L262 170H252Z"/>']
};
const shop=change=>'<svg viewBox="0 0 400 240" class="scene shop" aria-hidden="true"><path fill="#f3e3c4" d="M0 0H400V240H0Z"/><path fill="#d9b98a" d="M0 226H400V240H0Z"/><path fill="#e9d2a4" d="M38 74H362V226H38Z"/><path fill="#9b6b3c" d="M150 170H278V180H150ZM158 180H166V226H158ZM262 180H270V226H262Z"/>'+Object.entries(SHOP).map(([k,x])=>x[1](k===change?1:0)).join('')+'</svg>';
let turn=[];
function attention(){
  view('چی دەگۆڕێت؟|ما الذي يتغيّر؟|What keeps changing?','دوکانێک دەبینیت. یەک شت بەردەوام دەگۆڕێت و دەگەڕێتەوە. بیدۆزەرەوە! وێنەکە نزیکەی چرکەی جارێک بە نەرمی دەگۆڕدرێت.|سترى دكاناً. شيء واحد يتغيّر ويعود باستمرار. جِده! تتبدّل الصورة بهدوء مرة كل ثانية تقريباً.|You’ll see a shop. One thing keeps changing and changing back. Find it! The picture switches gently about once a second.');
  btn(t('دەست پێ بکە|ابدأ|Start'),()=>{
    if(!turn.length)turn=mix(Object.keys(SHOP));const key=turn.pop(),from=performance.now();let k=0;
    el('actions').replaceChildren();const box=say('','div','blink',el('demo'));
    // With the blank the change is hard to see; without it, it jumps out
    const loop=blank=>{const phase=k++%(blank?4:2);if(blank&&phase%2)box.classList.add('blank');else{box.classList.remove('blank');box.innerHTML=shop((blank?phase===2:phase===1)?key:'')}wait(blank&&phase%2?180:750,()=>loop(blank))};loop(true);
    const end=found=>{
      const secs=Math.round((performance.now()-from)/1000);el('actions').replaceChildren();k=0;loop(false);
      say((found?t('دۆزیتەوە: |وجدته: |You found it: '):'')+t(SHOP[key][0])+(found?' ('+num(secs)+' '+t('چرکە|ثانية|s')+')':''),'h3');
      say(t('ئێستا بەبێ پەردەی سپی سەیری بکە: یەکسەر دیارە. چاوت هەموو کات دەیبینی، بەڵام سەرنجت لەسەری نەبوو.|انظر إليها الآن بلا الفاصل الأبيض: تظهر فوراً. كانت عينك تراها طوال الوقت، لكن انتباهك كان في مكان آخر.|Watch it now without the blank: it jumps out. Your eyes saw it all along, but your attention was elsewhere.'));
      say(t('لە ژیاندا: شۆفێرێک کە بیر لە نامەیەک دەکاتەوە، دەتوانێت ڕاستەوخۆ سەیری منداڵێک بکات و نەیبینێت. مۆبایل لە کاتی لێخوڕیندا دابنێ.|في الحياة: سائق يفكر برسالة قد ينظر إلى طفل مباشرة ولا يراه. اترك الهاتف أثناء القيادة.|In life: a driver thinking about a message can look straight at a child and not see them. Put the phone away when driving.'));
      btn(t('دوکانی تر|مرة أخرى|Another one'),attention,el('follow'),'go');cite('https://www.cs.ubc.ca/~rensink/flicker/abs.97.3a.html','Rensink, O’Regan & Clark · 1997');
    };
    mix(Object.keys(SHOP)).forEach(id=>{const b=btn(t(SHOP[id][0]),()=>{if(id===key)end(true);else b.disabled=true},el('actions'))});
    btn(t('پیشانم بدە|أرني|Show me'),()=>end(false),el('actions'),'quiet');
  },el('actions'),'go');
}

/* ---------- Thinking: the 2-4-6 rule (Wason) ---------- */
const RULES=['ژمارەی جووت کە ٢ زیاد دەکەن|أعداد زوجية تزيد ٢|Even numbers going up by 2','هەر جارێک بە هەمان ئەندازە زیاد دەکات|تزيد بالمقدار نفسه|Going up by the same amount','هەر سێ ژمارەیەک کە زیاد بکەن|أي ثلاثة أعداد تصاعدية|Any three numbers that go up','سێیەم، کۆی دوانەکەی پێشووە|الثالث مجموع الأولين|The third is the sum of the first two','تەنها ژمارەی جووت|أعداد زوجية فقط|Only even numbers'];
function rule(){
  view('یاسا نهێنییەکە|القاعدة السرية|The secret rule','«٢، ٤، ٦» لەگەڵ یاسایەکی نهێنی دەگونجێت. سێ ژمارەی خۆت تاقی بکەرەوە، من دەڵێم «بەڵێ» یان «نەخێر». کاتێک دڵنیا بوویت، یاساکە هەڵبژێرە.|«٢، ٤، ٦» تناسب قاعدة سرية. جرّب ثلاثة أعداد من عندك وسأقول «نعم» أو «لا». عندما تتأكد، اختر القاعدة.|“2, 4, 6” fits a secret rule. Try three numbers of your own and I’ll say “yes” or “no”. When you’re sure, choose the rule.');
  const form=document.createElement('form');form.className='triple';form.noValidate=true;el('demo').append(form);
  const box=[0,1,2].map(k=>{const x=document.createElement('input');x.inputMode='numeric';x.autocomplete='off';x.maxLength=6;x.setAttribute('aria-label',t('ژمارەی |العدد |Number ')+num(k+1));form.append(x);return x});
  const go=btn(t('تاقی بکەرەوە|اختبر|Test'),null,form,'go');go.type='submit';
  const log=say('','ul','tries',el('demo'));log.setAttribute('aria-live','polite');const add=(a,ok)=>{const li=document.createElement('li');li.className=ok?'':'no';li.textContent=num(a.join(n===2?', ':'، '))+'  '+(ok?t('✓ بەڵێ|✓ نعم|✓ Yes'):t('✗ نەخێر|✗ لا|✗ No'));log.prepend(li)};add([2,4,6],true);
  let tests=0,no=0,hint=null;
  form.onsubmit=e=>{e.preventDefault();
    const a=box.map(x=>x.value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[−–]/,'-').replace(/[٫,]/,'.'));
    const bad=a.findIndex(x=>x===''||!Number.isFinite(Number(x)));if(bad>=0){box[bad].focus();return}
    const v=a.map(Number),ok=v[0]<v[1]&&v[1]<v[2];tests++;if(!ok)no++;add(v,ok);box.forEach(x=>x.value='');box[0].focus();know.disabled=false};
  const know=btn(t('یاساکە دەزانم|أعرف القاعدة|I know the rule'),()=>{
    el('actions').replaceChildren();const list=say('','div','options',el('actions'));
    mix([...RULES.keys()]).forEach(k=>{const b=btn(t(RULES[k]),()=>{
      if(k!==2){b.disabled=true;if(!hint)hint=say('','p','hintline',el('actions'));hint.textContent=t('ئەوە نییە. سێ ژمارەیەک تاقی بکەرەوە کە پێت وایە «نەخێر» وەربگرێت.|ليست هذه. جرّب ثلاثة أعداد تتوقع أن يكون جوابها «لا».|Not that one. Try three numbers you expect to get a “no”.');return}
      el('demo').replaceChildren();el('actions').replaceChildren();
      say(t('دروستە: هەر سێ ژمارەیەک کە زیاد بکەن!|صحيح: أي ثلاثة أعداد تصاعدية!|Right: any three numbers that go up!'),'h3');
      say(t('{n} جار تاقیت کردەوە، {k} جاریان وەڵامەکە «نەخێر» بوو.|جرّبت {n} مرة، وكان الجواب «لا» في {k} منها.|You ran {n} tests, and {k} of them got a “no”.').replace('{n}',num(tests)).replace('{k}',num(no))+' '+(no?t('هەر «نەخێر»ێک شتێکی فێر کردیت.|كل «لا» علّمتك شيئاً.|Every “no” taught you something.'):t('هیچ «نەخێر»ێکت وەرنەگرت، کەواتە بیرەکەت هەرگیز بە قورسی تاقی نەکرایەوە.|لم تحصل على أي «لا»، أي أن فكرتك لم تُختبر بصعوبة.|You never got a “no”, so your idea was never really put to the test.')));
      say(t('لە توێژینەوەی یەکەمدا، تەنها نزیکەی یەک لە پێنج کەس لە یەکەم وەڵامدا ڕاستیان کرد. زۆربەمان تەنها ئەو شتانە تاقی دەکەینەوە کە بیرەکەمان پشتڕاست دەکەنەوە.|في الدراسة الأولى أصاب نحو واحد من كل خمسة فقط من أول جواب. أغلبنا يختبر فقط ما يؤكد فكرته.|In the first study, only about one person in five was right on their first answer. Most of us only test what confirms our idea.'));
      say(t('بۆ پزیشک و خوێندکار: پێش بڕیاری کۆتایی بپرسە «چ پشکنینێک یان پرسیارێک دەتوانێت بیرەکەم ڕەت بکاتەوە؟»|للأطباء والطلاب: قبل القرار النهائي اسأل «أي فحص أو سؤال قد ينفي فكرتي؟»|For doctors and students: before settling, ask “which test or question could prove me wrong?”'));
      btn(again,rule,el('follow'),'go');cite('https://escholarship.org/content/qt2p36c3wj/qt2p36c3wj_noSplash_a229c4c36ea94849ad4239aaf032444a.pdf','About Wason’s 2-4-6 task (1960)');
    },list)})
  },el('actions'));know.disabled=true;
}

/* ---------- Decisions: the same choice asked twice ---------- */
function twice(title,ask,asks,explain,url,label,redo){
  const got=[];const stage=k=>{
    if(k===asks.length){view(title,ask);el('demo').replaceChildren();explain(got);btn(again,redo,el('follow'),'go');cite(url,label);return}
    view(title,ask);const q=asks[k];if(q.q)say(t(q.q),'p','scenario',el('demo'));const box=say('','div','options',el('demo'));
    q.o.forEach(([text,v])=>btn(t(text),()=>{got.push(v);stage(k+1)},box));el('actions').textContent=num((k+1)+' / '+asks.length);
  };stage(0);
}
function framing(){
  const a='٩٠ لە ١٠٠ سەرکەوتوون|ينجح ٩٠ من ١٠٠|90 out of 100 succeed',b='١٠ لە ١٠٠ سەرناکەون|يفشل ١٠ من ١٠٠|10 out of 100 fail',flip=Math.random()<.5;
  const q=[[a,b],[b,a]];if(flip)q.reverse();
  twice('شێوازی خستنەڕوو|أثر التأطير|Framing','دوو خول هەمان نرخ و ماوەیان هەیە. کامیان هەڵدەبژێریت؟|دورتان بالسعر والمدة نفسيهما. أيهما تختار؟|Two courses cost the same and take the same time. Which would you choose?',
   q.map(p=>({o:[...p.map(x=>[x,x===a?'good':'bad']),['جیاوازی نییە|لا فرق|No difference','same']]})),
   got=>{say(got.every(x=>x==='same')?t('ڕاستت کرد: هیچ جیاوازییەک نییە.|أصبت: لا فرق بينهما.|You saw it: there is no difference.'):t('هەردوو خولەکە یەکسانن: ٩٠ سەرکەوتوو واتە ١٠ سەرنەکەوتوو.|الدورتان متساويتان: نجاح ٩٠ يعني فشل ١٠.|The courses are identical: 90 succeeding means 10 failing.'),'h3');
    say(t('تەنها وشەکان گۆڕان. کاتێک پزیشکێک دەڵێت «٩٠ لە ١٠٠ باش دەبن»، باشترە «١٠ لە ١٠٠ باش نابن»یش بڵێت، بۆ ئەوەی نەخۆش بە ئاگاییەوە هەڵبژێرێت.|تغيّرت الكلمات فقط. حين يقول الطبيب «يتحسّن ٩٠ من ١٠٠»، الأفضل أن يذكر أيضاً «لا يتحسّن ١٠»، ليختار المريض بوعي.|Only the words changed. When a doctor says “90 in 100 improve”, it’s fairer to add “10 in 100 don’t”, so the patient can choose with open eyes.'))},
   'https://pubmed.ncbi.nlm.nih.gov/7455683/','Tversky & Kahneman · 1981',framing);
}
function present(){
  twice('ئێستا یان دواتر|الآن أم لاحقاً|Now or later','دوو پرسیار. ئەوەی هەست پێ دەکەیت هەڵیبژێرە.|سؤالان. اختر ما تميل إليه.|Two questions. Choose what you’d really go for.',
   [{q:'کامیان هەڵدەبژێریت؟|أيهما تختار؟|Which do you choose?',o:[['٥٠ هەزار دینار ئەمڕۆ|٥٠ ألف دينار اليوم|50,000 dinars today','soon'],['٦٠ هەزار دینار دوای مانگێک|٦٠ ألف دينار بعد شهر|60,000 dinars in a month','late']]},
    {q:'ئێستا کامیان؟|والآن أيهما؟|And now?',o:[['٥٠ هەزار دینار دوای ١٢ مانگ|٥٠ ألف دينار بعد ١٢ شهراً|50,000 dinars in 12 months','soon'],['٦٠ هەزار دینار دوای ١٣ مانگ|٦٠ ألف دينار بعد ١٣ شهراً|60,000 dinars in 13 months','late']]}],
   got=>{const flip=got[0]==='soon'&&got[1]==='late';
    say(flip?t('بیرت گۆڕا، بەڵام جیاوازییەکە هەمان شت بوو: یەک مانگ چاوەڕوانی بۆ ١٠ هەزار.|غيّرت رأيك، والفرق هو نفسه: شهر انتظار مقابل ١٠ آلاف.|You switched, yet the deal was the same: one month’s wait for 10,000.'):got[0]===got[1]?t('لە هەردوو جاردا هەمان شتت هەڵبژارد. بڕیارەکەت نەگۆڕ بوو.|اخترت الشيء نفسه في المرتين. قرارك ثابت.|You chose the same both times. Your decision was steady.'):t('بڕیارەکەت گۆڕی، بەڵام بە پێچەوانەی ئەوەی زۆربە دەیکەن.|غيّرت قرارك، لكن بعكس ما يفعله أغلب الناس.|You switched, but the opposite way from most people.'),'h3');
    say(t('زۆر کەس کاتێک خەڵاتەکە «ئێستا»یە بێ ئۆقرە دەبن، بەڵام بۆ داهاتووی دوور بە ئارامی دەتوانن چاوەڕێ بکەن. هەڵبژاردنی پارەی ئێستا هەمیشە هەڵە نییە: ئەگەر پێویستت پێیەتی یان باوەڕت بە بەڵێنەکە نییە، ژیرانەیە.|كثيرون يقلّ صبرهم حين تكون المكافأة «الآن»، بينما ينتظرون بهدوء في المستقبل البعيد. اختيار المال الآن ليس خطأً دائماً: قد يكون حكيماً إن كنت تحتاجه أو لا تثق بالوعد.|Many people grow impatient when the reward is “now”, yet wait calmly for the distant future. Taking the money now isn’t always a mistake: it’s sensible if you need it or don’t trust the promise.'));
    say(t('فێڵێکی بەسوود: بڕیاری قورس پێشوەختە بدە، کاتێک هێشتا دوورە. بۆ نموونە، مۆبایلەکەت پێش خەو لە ژوورێکی تر دابنێ.|حيلة مفيدة: اتخذ القرار الصعب مسبقاً وهو بعيد. مثلاً ضع هاتفك في غرفة أخرى قبل النوم.|A useful trick: make hard decisions early, while they’re far away. For example, put your phone in another room before bedtime.'))},
   'https://epub.ub.uni-muenchen.de/69188/1/168.pdf','Present bias, 220 estimates · 2019',present);
}
function sunk(){
  const o=[['دەمێنمەوە|أبقى|I stay','stay'],['دەڕۆم|أغادر|I leave','go']],q=[{k:'paid',q:'١٥ هەزارت داوە بۆ بلیتی فیلمێک. دوای نیو کاتژمێر زۆر بێزارکەرە. چی دەکەیت؟|دفعت ١٥ ألفاً لتذكرة فيلم. بعد نصف ساعة تجده مملاً جداً. ماذا تفعل؟|You paid 15,000 for a film. After half an hour it’s very boring. What do you do?',o},{k:'free',q:'هاوڕێیەک بلیتی فیلمێکی بە خۆڕایی پێ دایت. دوای نیو کاتژمێر زۆر بێزارکەرە. چی دەکەیت؟|أعطاك صديق تذكرة مجانية. بعد نصف ساعة تجد الفيلم مملاً جداً. ماذا تفعل؟|A friend gave you a free film ticket. After half an hour it’s very boring. What do you do?',o}];if(Math.random()<.5)q.reverse();
  twice('پارەی ڕۆیشتوو|التكلفة الغارقة|Sunk cost','دوو بارودۆخی نزیک لە یەک.|موقفان متشابهان.|Two very similar situations.',q,
   got=>{const paid=got[q.findIndex(x=>x.k==='paid')],free=got[q.findIndex(x=>x.k==='free')];
    say(paid==='stay'&&free==='go'?t('بۆ فیلمە پارەدارەکە مایتەوە، بەڵام لە خۆڕاییەکە ڕۆیشتیت.|بقيت للفيلم المدفوع وغادرت المجاني.|You stayed for the paid film but left the free one.'):paid===free?t('پارەکە بڕیارەکەتی نەگۆڕی.|المال لم يغيّر قرارك.|The money didn’t change your decision.'):t('لە فیلمە پارەدارەکە ڕۆیشتیت، بەڵام بۆ خۆڕاییەکە مایتەوە. ئەمە پێچەوانەی باوە.|غادرت الفيلم المدفوع وبقيت للمجاني، عكس المألوف.|You left the paid film but stayed for the free one, the opposite of the usual pattern.'),'h3');
    say(t('پارەکە ڕۆیشتووە، چ بمێنیتەوە و چ بڕۆیت. ئەوەی ماوە کاتەکەتە. هەمان هەڵە لە پڕۆژە، بەشی خوێندن و پەیوەندیشدا ڕوودەدات: «ئەوەندەم خەرج کردووە، ناتوانم بوەستم.»|المال ذهب سواء بقيت أو غادرت. ما بقي هو وقتك. الخطأ نفسه يحدث في المشاريع والدراسة والعلاقات: «صرفت الكثير، لا أستطيع التوقف.»|The money is gone whether you stay or leave. What’s left is your time. The same error shows up in projects, studies and relationships: “I’ve put in so much, I can’t stop.”'));
    say(t('پرسیاری یارمەتیدەر: «ئەگەر ئەمڕۆ لە سفرەوە دەستم پێ بکردایە، هەمان شتم هەڵدەبژارد؟»|سؤال مساعد: «لو بدأت اليوم من الصفر، هل كنت سأختار الشيء نفسه؟»|A helpful question: “If I were starting fresh today, would I choose this again?”'))},
   'https://pmc.ncbi.nlm.nih.gov/articles/PMC12372683/','Sunk cost replication · 2025',sunk);
}
return {stop,vision:()=>vision(),attention,rule,
 memory:()=>menu([['وشەی ونبوو|الكلمة الضائعة|The missing word',falseMemory],['بینین یان مانا؟|الشكل أم المعنى؟|Looks or meaning?',depth]]),
 choice:()=>menu([['شێوازی خستنەڕوو|التأطير|Framing',framing],['ئێستا یان دواتر|الآن أم لاحقاً|Now or later',present],['پارەی ڕۆیشتوو|التكلفة الغارقة|Sunk cost',sunk]])};
};
