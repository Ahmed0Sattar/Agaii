// A Day in the Qaysari: remember a list, do errands at the right place, learn names, keep your focus.
(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],KEY='agaii.bazaar.v1',VERSION=1;
const params=new URLSearchParams(location.search);let i=Math.max(0,langs.indexOf(params.get('lang')));
const t=s=>s.split('|')[i],digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const mulberry=a=>()=>{let x=a+=0x6D2B79F5;x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);return ((x^(x>>>14))>>>0)/4294967296};

/* ---------- The world ---------- */
const SHOPS={
 spice:['دوکانی بەهارات|محل البهارات|Spice shop',['🍵','چا|شاي|Tea'],['🌼','زەعفەران|زعفران|Saffron'],['🌶️','بیبەری سوور|فلفل أحمر|Red pepper'],['🧂','خوێ|ملح|Salt']],
 sweet:['دوکانی شیرینی|محل الحلويات|Sweet shop',['🍯','هەنگوین|عسل|Honey'],['🌴','خورما|تمر|Dates'],['🥜','فستەق|فستق|Nuts'],['🍬','شەکرۆکە|سكاكر|Candy']],
 cloth:['دوکانی قوماش|محل الأقمشة|Cloth shop',['🧣','شاڵ|شال|Shawl'],['🧶','بەن|خيوط صوف|Wool'],['👗','کراس|فستان|Dress'],['🧤','دەستکێش|قفازات|Gloves']],
 copper:['دوکانی مسگەر|محل النحاس|Coppersmith',['🫖','قۆری|إبريق الشاي|Teapot'],['🔔','زەنگ|جرس|Bell'],['🥄','کەوچک|ملعقة|Spoon'],['🏺','گۆزە|جرة|Jug']],
 fruit:['دوکانی میوە|محل الفواكه|Fruit shop',['🍎','سێو|تفاح|Apples'],['🍇','ترێ|عنب|Grapes'],['🍋','لیمۆ|ليمون|Lemons'],['🍊','پرتەقاڵ|برتقال|Oranges']],
 bread:['نانەواخانە|المخبز|Bakery',['🫓','نان|خبز|Bread'],['🥖','سەموون|صمون|Samoon'],['🍪','کولیچە|كليجة|Kulicha'],['🍰','کێک|كيك|Cake']],
 soap:['دوکانی سابوون|محل الصابون|Soap shop',['🧼','سابوون|صابون|Soap'],['🕯️','مۆم|شمعة|Candle'],['🧴','شامپۆ|شامبو|Shampoo'],['🧽','ئیسفەنج|إسفنجة|Sponge']],
 book:['کتێبفرۆش|المكتبة|Bookshop',['📓','دەفتەر|دفتر|Notebook'],['✏️','پێنووس|قلم|Pencil'],['🗺️','نەخشە|خريطة|Map'],['📖','کتێبی چیرۆک|كتاب قصص|Storybook']],
 shoe:['دوکانی پێڵاو و جانتا|محل الأحذية والحقائب|Shoes and bags',['👞','پێڵاو|حذاء|Shoes'],['👜','جانتا|حقيبة|Bag'],['🧦','گۆرەوی|جوارب|Socks'],['👡','نەعل|نعال|Sandals']],
 toy:['دوکانی یاری|محل الألعاب|Toy shop',['⚽','تۆپ|كرة|Ball'],['🪁','کۆلارە|طائرة ورقية|Kite'],['🚗','ئۆتۆمبێلی یاری|سيارة لعبة|Toy car'],['🪆','بووکەڵە|دمية|Doll']]
};
const item=(s,k)=>({e:SHOPS[s][k][0],w:SHOPS[s][k][1]});
// [place, "when you reach …"]
const MARKS={
 clock:['🕰️','کاتژمێرە گەورەکە|الساعة الكبيرة|the big clock'],fountain:['⛲','فوارەکە|النافورة|the fountain'],door:['🚪','دەرگا سەوزەکە|الباب الأخضر|the green door'],
 tree:['🍊','داری پرتەقاڵەکە|شجرة البرتقال|the orange tree'],tea:['🫖','چایخانەکە|المقهى الشعبي|the tea stall'],cage:['🐦','قەفەسی باڵندەکان|قفص الطيور|the bird cage'],cat:['🐈','پشیلەکە|القطة|the cat']
};
const TASKS=[['📞','تەلەفۆن بۆ براکەت بکە|اتصل بأخيك|call your brother'],['📷','وێنەیەک بگرە بۆ خوشکت|التقط صورة لأختك|take a photo for your sister'],['🔑','دڵنیا بە کلیلەکەت پێیە|تأكد من أن مفتاحك معك|check that you have your key'],['✉️','نامەکە بدە بە پۆستەچی|سلّم الرسالة لساعي البريد|give the letter to the postman'],['💧','ئاو بخۆرەوە|اشرب ماءً|drink some water'],['⌚','کاتژمێری دەستت ڕێک بخە|اضبط ساعة يدك|set your watch']];
const SKIN=[[.9,.72,.57],[.86,.66,.5],[.74,.53,.38]];
const PEOPLE=[
 ['ڕێبوار|ريبوار|Rebwar','بەرگدروو|خياط|tailor',{skin:SKIN[1],cloth:[.28,.36,.5],sash:[.8,.3,.2],hair:[.12,.1,.09],beard:1,head:'jamana'}],
 ['شیلان|شيلان|Shilan','مامۆستا|معلمة|teacher',{f:1,skin:SKIN[0],cloth:[.12,.5,.5],vest:[.4,.12,.3],hair:[.2,.12,.08],head:'long',flower:[1,.4,.5]}],
 ['کاروان|كاروان|Karwan','شۆفێر|سائق|driver',{skin:SKIN[2],cloth:[.5,.42,.3],sash:[.2,.45,.35],hair:[.1,.08,.07],beard:0,head:'hair',glasses:1}],
 ['نازدار|نازدار|Nazdar','پەرستار|ممرضة|nurse',{f:1,skin:SKIN[1],cloth:[.75,.45,.15],vest:[.2,.28,.45],hair:[.3,.2,.15],head:'scarf',scarf:[.2,.45,.65]}],
 ['سەردار|سردار|Sardar','دارتاش|نجار|carpenter',{skin:SKIN[1],cloth:[.32,.4,.3],sash:[.85,.65,.25],hair:[.72,.7,.68],beard:2,head:'cap'}],
 ['بێریڤان|بيريفان|Berivan','جوتیار|مزارعة|farmer',{f:1,skin:SKIN[2],cloth:[.62,.16,.25],vest:[.12,.3,.25],hair:[.08,.07,.08],head:'long',flower:[1,.8,.2]}],
 ['هۆشەنگ|هوشنك|Hoshang','نانەوا|خباز|baker',{skin:SKIN[0],cloth:[.75,.72,.65],sash:[.55,.2,.4],hair:[.55,.3,.15],beard:2,head:'hair'}],
 ['ئاڤان|آفان|Avan','وێنەگر|مصورة|photographer',{f:1,skin:SKIN[0],cloth:[.45,.28,.6],vest:[.8,.6,.2],hair:[.1,.08,.08],head:'scarf',scarf:[.95,.92,.88],glasses:1}]
];
const CALLS=['باشترین {} لای منە!|أفضل {} عندي!|The best {} is here!','وەرە {} ببینە!|تعال شاهد {}!|Come and see the {}!'];
const PLAN={1:{items:3,errands:1,people:1,count:1,extra:1,spare:1,price:0},2:{items:5,errands:2,people:2,count:1,extra:2,spare:1,price:1},3:{items:7,errands:3,people:3,count:2,extra:3,spare:1,price:2}};

// The same number always makes the same day, so a friend can play it too
function makeDay(seed,level){
 const rng=mulberry(seed*31+level),R=n=>rng()*n|0,mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=R(k+1);[a[k],a[j]]=[a[j],a[k]]}return a},p=PLAN[level];
 const kinds=mix(Object.keys(SHOPS)),marks=mix(Object.keys(MARKS)),tasks=mix(TASKS.map((_,k)=>k)),folk=mix(PEOPLE.map((_,k)=>k)),side=()=>rng()<.5?-1:1,stops=[];
 for(let k=0;k<p.items+p.extra;k++){const s=kinds[k],g=mix([1,2,3,4]).slice(0,3);stops.push({kind:'shop',shop:s,side:side(),goods:g,want:k<p.items?g[R(3)]:0,price:1+R(12),ask:false})}
 for(let k=0;k<p.price;k++)stops[k].ask=true;
 for(let k=0;k<p.errands+p.spare;k++)stops.push({kind:'mark',mark:marks[k],side:side(),task:k<p.errands?tasks[k]:-1});
 for(let k=0;k<p.people;k++)stops.push({kind:'person',who:folk[k]});
 for(let k=0;k<p.count;k++){const n=8+level*2,red=3+R(level+3);stops.push({kind:'count',list:mix(Array.from({length:n},(_,j)=>j<red?1:0)),red})}
 let order,tries=0;const quiet=k=>k==='count'||k==='person';
 do order=mix(stops);while(++tries<300&&(order[0].kind!=='shop'||order.at(-1).kind!=='shop'||order.some((s,k)=>k&&(s.kind==='mark'&&order[k-1].kind==='mark'||quiet(s.kind)&&quiet(order[k-1].kind)))));
 order.forEach((s,k)=>{if(s.kind==='person')s.look={...PEOPLE[s.who][2],id:s.who};s.id=k});
 const list=mix(order.filter(s=>s.want)).map(s=>s.id),errands=order.filter(s=>s.task>=0).map(s=>s.id),others=folk.slice(p.people);
 return {seed,level,stops:order,list,errands,people:order.filter(s=>s.kind==='person').map(s=>s.id),others,options:mix(tasks).slice(0)}
}

/* ---------- State ---------- */
let mode='home',level=1,calm=false,day=null,at=-1,step='',log=null,quiz=[],qn=0,picked=null,ringing=false,timer=0,saved=null,review=false,note='';
const seedParam=parseInt(params.get('day')||'',10),shared=Number.isInteger(seedParam)&&seedParam>0&&seedParam<1e6?seedParam:0;
if([1,2,3].includes(+params.get('level')))level=+params.get('level');
try{const a=JSON.parse(localStorage.getItem(KEY));if(a&&a.v===VERSION&&Number.isInteger(a.seed)&&PLAN[a.level]&&Number.isInteger(a.due))saved=a}catch{}
const WAIT=[1,3,7,21];
const store=x=>{try{if(x)localStorage.setItem(KEY,JSON.stringify(x));else localStorage.removeItem(KEY);saved=x;return true}catch{return false}};
const world=window.Bazaar3D?.($('scene'))||{ok:false};
const stop=()=>day?.stops[at];

function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
function heading(p,text){const h=add(p,'h2',text);h.id='heading';h.tabIndex=-1;return h}
function bar(p,done,total){const b=add(p,'progress');b.max=total;b.value=done;b.setAttribute('aria-label',digits(done)+' / '+digits(total));return b}
function focus(){$('heading')?.focus({preventScroll:true});const b=$('view').getBoundingClientRect();if(!$('game').classList.contains('big')&&Math.abs(b.top-66)>8)window.scrollTo({top:window.scrollY+b.top-66})}
const mark=(b,right,chosen)=>{b.disabled=true;if(right)b.className='right';else if(chosen)b.className='wrong'};
function choices(p,list,cls=''){const g=add(p,'div','','answers '+cls);return list.map(([e,w,fn])=>{const b=add(g,'button','','',fn);if(e)add(b,'span',e).setAttribute('aria-hidden','true');add(b,'b',w);return b})}
function result(p,ok,text){const r=add(p,'p',(ok?t('ڕاستە! |صحيح! |Correct! '):'')+text,ok?'yes':'no');r.setAttribute('role','status')}
const next=(p,label,fn)=>{const b=add(add(p,'div','','row'),'button',label||t('بەردەوام بە|تابع|Keep walking'),'go',fn);b.id='next';return b};
const again=()=>{draw();$('next')?.focus({preventScroll:true})};
const price=n=>digits(n)+t(' هەزار دینار| آلاف دينار| thousand dinars').replace(' آلاف دينار',n<3||n>10?' ألف دينار':' آلاف دينار');

function begin(seed){
 clearTimeout(timer);review=false;day=makeDay(seed||1+Math.floor(Math.random()*999998),level);world.ok&&world.set(day);at=-1;note='';
 log={buy:{},errand:{},face:{},price:{},count:{},false:0};mode='list';world.ok&&world.gate();draw();focus()
}
function walk(){
 clearTimeout(timer);$('call').hidden=true;
 // An errand is missed only once its place is behind you
 const s=stop();if(s?.kind==='mark'&&s.task>=0&&log.errand[at]===undefined)log.errand[at]=false;
 if(at+1>=day.stops.length){home();return}
 at++;step='walk';picked=null;ringing=false;mode='walk';draw();
 const arrive=()=>{if(mode!=='walk'||step!=='walk')return;step='here';if(stop().kind==='count'){if(world.ok)release();else{step='skip'}}draw();focus()};
 if(day.level>1&&at&&world.ok)call();
 if(world.ok)world.go(at,false,arrive);else timer=setTimeout(arrive,350);
}
function call(){ // sellers shout about things you were not sent to buy
 const have=new Set(day.list.map(k=>day.stops[k].shop+day.stops[k].want)),all=[];for(const s in SHOPS)for(let k=1;k<5;k++)if(!have.has(s+k))all.push(item(s,k));
 const x=all[(day.seed+at*13)%all.length],c=$('call');if((day.seed+at)%2)return;c.textContent='📣 '+t(CALLS[(at+day.seed)%4<2?0:1]).replace('{}',i===2?t(x.w).toLowerCase():t(x.w));c.hidden=false;setTimeout(()=>{c.hidden=true},2600)
}
function release(){step='count';const ms=world.release(stop().list,calm)*1000;clearTimeout(timer);timer=setTimeout(()=>{if(mode==='walk'&&step==='count'){step='ask';draw();focus()}},ms)}
function home(){
 mode='retell';quiz=[];qn=0;picked=null;const rng=mulberry(day.seed+99),mix=a=>a.map(x=>[rng(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 for(const k of mix(day.people)){const w=day.stops[k].who,met=day.people.map(x=>day.stops[x].who).filter(x=>x!==w),pool=[...met,...day.others].slice(0,3);quiz.push({kind:'face',k,w,options:mix([w,...pool])})}
 if(!review)day.stops.forEach((s,k)=>{if(s.ask&&s.want){const o=[s.price];let d=2;while(o.length<3){for(const v of [s.price+d,s.price-d])if(v>0&&o.length<3&&!o.includes(v))o.push(v);d+=1}quiz.push({kind:'price',k,options:o.sort((a,b)=>a-b)})}});
 if(review)quiz.push({kind:'list',options:mix([...day.list.map(k=>({s:day.stops[k].shop,g:day.stops[k].want,ok:true})),...day.stops.filter(s=>s.kind==='shop').map(s=>({s:s.shop,g:s.goods.find(g=>g!==s.want),ok:false})).slice(0,day.list.length+1)]),chosen:new Set(),done:false});
 question()
}
function question(){picked=null;const x=quiz[qn];if(!x){mode='result';world.ok&&world.gate()}else if(world.ok){if(x.kind==='face')world.portrait({...PEOPLE[x.w][2],id:x.w});else world.gate()}draw();focus()}
function startReview(){level=saved.level;review=true;day=makeDay(saved.seed,saved.level);world.ok&&world.set(day);log={buy:{},errand:{},face:{},price:{},count:{},list:0,false:0};home()}
const quit=()=>{clearTimeout(timer);mode='home';day=null;at=-1;review=false;$('call').hidden=true;if(world.ok){world.set(null);world.gate()}draw();focus()};

/* ---------- The bell: the player has to remember it without a reminder ---------- */
function bell(p){if(log.errand[at]!==undefined)return;add(p,'button','🔔 '+t('لێرە کارێکم هەبوو|كان لدي شيء أفعله هنا|I had something to do here'),'bell',()=>{ringing=true;note='';draw();focus()})}
function errandView(p){
 const s=stop();heading(p,t('چی بوو؟|ماذا كان؟|What was it?'));
 choices(p,day.options.slice(0,6).filter((x,k)=>k<4||day.errands.some(e=>day.stops[e].task===x)).map(x=>[TASKS[x][0],cap(t(TASKS[x][1])),()=>{
  ringing=false;if(s.kind==='mark'&&s.task>=0){log.errand[at]=x===s.task;note=x===s.task?'✓ '+t('لە شوێنی خۆیدا لەبیرت بوو!|تذكّرتها في مكانها!|You remembered it in the right place!'):t('شوێنەکە ڕاست بوو. کارەکە ئەمە بوو: |المكان صحيح. المهمة كانت: |Right place. The errand was: ')+t(TASKS[s.task][1])}
  else{log.false++;note=t('لێرە هیچ کارێکت نەبوو. بەردەوام بە.|لا شيء عليك هنا. تابع.|There’s nothing to do here. Keep going.')}
  draw();focus()
 }]));
 add(p,'button',t('نا، هیچ|لا، لا شيء|No, nothing'),'quiet',()=>{ringing=false;draw();focus()})
}
const cap=s=>i===2?s[0].toUpperCase()+s.slice(1):s;

const LEVELS=['ئاسان|سهل|Easy','مامناوەند|متوسط|Medium','سەخت|صعب|Hard'];
const views={
 home(p){
  heading(p,t('ئەمڕۆ دەچیتە قەیسەری|اليوم تذهب إلى القيصرية|Today you’re going to the Qaysari'));
  if(saved){
   const b=add(p,'div','','saved'),d=saved.due-today();add(b,'b',t('ڕۆژی پێشووت|يومك السابق|Your earlier day'));
   add(b,'small',d<=0?t('ئایا ناوی ئەو کەسانە و لیستەکەت لەبیر ماوە؟|هل ما زلت تتذكر الأشخاص والقائمة؟|Do you still remember the people and the list?'):t('پێداچوونەوە دوای {} ڕۆژ.|المراجعة بعد {} يوم.|Review in {} days.').replace('{}',digits(d)));
   const r=add(b,'div','','row');if(d<=0)add(r,'button',t('تاقیم بکەرەوە|اختبرني|Test me'),'go',startReview);add(r,'button',t('سڕینەوە|حذف|Delete'),'',()=>{store(null);draw()})
  }
  if(shared)add(p,'p','🤝 '+t('هاوڕێیەک هەمان ڕۆژی بۆ ناردوویت.|أرسل لك صديق اليوم نفسه.|A friend has sent you the same day to play.'),'say');
  add(p,'p',t('دایکت لیستێکت پێ دەدات و دەچیتە ناو قەیسەری. شتەکان بکڕە، کارەکانت لە شوێنی خۆیاندا بکە، و ناوی ئەو کەسانەی دەیانبینیت لەبیر بگرە.|تعطيك أمك قائمة وتدخل السوق. اشترِ الأشياء، وأنجز المهام في مكانها، واحفظ أسماء من تقابلهم.|Your mother gives you a list and you walk into the bazaar. Buy the things, do your errands in the right place, and remember the people you meet.'));
  const g=add(p,'div','','levels');g.setAttribute('role','group');g.setAttribute('aria-label',t('ئاست|المستوى|Level'));
  LEVELS.forEach((x,k)=>{const b=add(g,'button','','',()=>{level=k+1;draw()}),q=PLAN[k+1];add(b,'b',t(x));add(b,'small',digits(q.items)+t(' شت · | أشياء · | items · ')+digits(q.errands)+t(' کار| مهام|'+(q.errands>1?' errands':' errand')));b.setAttribute('aria-pressed',String(level===k+1))});
  const l=add(p,'label','','check'),c=add(l,'input');c.type='checkbox';c.checked=calm;c.onchange=()=>{calm=c.checked};add(l,'span','🌿 '+t('دۆخی هێمن: باڵۆنەکان خاوتر دەڕۆن|الوضع الهادئ: البالونات أبطأ|Calm mode: slower balloons'));
  next(p,t('با بڕۆین|هيا بنا|Let’s go'),()=>begin(shared&&level===(+params.get('level')||level)?shared:0))
 },
 list(p){
  heading(p,t('دایکت دەڵێت:|تقول أمك:|Your mother says:'));add(p,'p',t('«ئەم شتانەم بۆ بکڕە:»|«اشترِ لي هذه الأشياء:»|“Please buy me these:”'),'say');
  const u=add(p,'ul','','list');for(const k of day.list){const s=day.stops[k],x=item(s.shop,s.want),li=add(u,'li');add(li,'span',x.e).setAttribute('aria-hidden','true');add(li,'b',t(x.w))}
  add(p,'p',t('«و لەبیرت نەچێت:»|«ولا تنسَ:»|“And don’t forget:”'),'say');
  for(const k of day.errands){const s=day.stops[k];add(p,'p',MARKS[s.mark][0]+' '+t('کە گەیشتیتە لای {a}، {b}.|عندما تصل إلى {a}، {b}.|When you reach {a}, {b}.').replace('{a}',t(MARKS[s.mark][1])).replace('{b}',t(TASKS[s.task][1])),'errand')}
  const d=add(p,'div','','trick');add(d,'b','💡 '+t('فێڵێکی بیرەوەری|حيلة للذاكرة|A memory trick'));
  const w=day.list.slice(0,2).map(k=>t(item(day.stops[k].shop,day.stops[k].want).w));
  add(d,'p',t('شتەکان بە چیرۆکێکی سەیر ببەستەوە. وێنەیەک دروست بکە کە «{a}» و «{b}»ی تێدا بێت. بۆ کارەکان، خۆت لەو شوێنەدا ببینە کە کارەکە دەکەیت.|اربط الأشياء بقصة غريبة. تخيّل صورة تجمع «{a}» و«{b}». وللمهام، تخيّل نفسك في ذلك المكان وأنت تنفذها.|Link the things in a strange story. Picture “{a}” and “{b}” together. For errands, imagine yourself in that place, doing it.').replace('{a}',w[0]).replace('{b}',w[1]));
  add(p,'p',t('کاتی خۆت وەربگرە. لەناو بازاڕدا لیستەکە نابینیتەوە.|خذ وقتك. لن ترى القائمة داخل السوق.|Take your time. You won’t see the list again in the bazaar.'),'soft');
  next(p,t('لەبیرمە، با بڕۆم|حفظتها، سأذهب|I’ve got it, let me go'),walk);add(p,'button',t('وازهێنان|خروج|Quit'),'quiet',quit)
 },
 walk(p){
  const s=stop();bar(p,at,day.stops.length);
  if(step==='walk'){heading(p,t('بەناو بازاڕدا دەڕۆیت…|تمشي في السوق…|You walk through the bazaar…'));return}
  if(ringing)return errandView(p);
  if(note){const ok=note[0]==='✓';add(p,'p',note,ok?'yes':'note').setAttribute('role','status')}
  if(s.kind==='shop'){
   heading(p,t(SHOPS[s.shop][0]));const done=picked!==null,x=s.want&&item(s.shop,s.want);
   add(p,'p',t('«فەرموو، چیت دەوێت؟»|«تفضل، ماذا تريد؟»|“Welcome! What would you like?”'),'say');
   const opts=[...s.goods.map(g=>{const y=item(s.shop,g);return [y.e,t(y.w),g]}),['👋',t('هیچ، سوپاس|لا شيء، شكراً|Nothing, thanks'),0]];
   choices(p,opts.map(([e,w,g])=>[e,w,()=>{picked=g;log.buy[at]=g===s.want;again()}])).forEach((b,k)=>{if(done)mark(b,opts[k][2]===s.want,opts[k][2]===picked)});
   if(done){
    const ok=picked===s.want;result(p,ok,s.want?t(x.w)+(ok?'':t(' لە لیستەکەدا بوو.| كان في القائمة.| was on the list.')):ok?t('هیچت لێرە نەدەویست.|لم تكن تحتاج شيئاً من هنا.|You needed nothing here.'):t('هیچ شتێکی ئەم دوکانە لە لیستەکەدا نەبوو.|لا شيء من هذا المحل في القائمة.|Nothing from this shop was on the list.'));
    if(s.want)add(p,'p',t('«نرخی {a}ە.»|«السعر {a}.»|“That’s {a}.”').replace('{a}ە',price(s.price)).replace('{a}',price(s.price)),'say');next(p,'',()=>{note='';walk()})
   }
  }else if(s.kind==='mark'){
   heading(p,MARKS[s.mark][0]+' '+cap(t(MARKS[s.mark][1])));add(p,'p',t('بەلایدا تێدەپەڕیت.|تمر بجانبه في طريقك.|You pass by on your way.').replace('بجانبه',['fountain','tree','clock','cat'].includes(s.mark)?'بجانبها':'بجانبه'),'soft');next(p,'',()=>{note='';walk()})
  }else if(s.kind==='person'){
   const w=PEOPLE[s.who];heading(p,t('«سڵاو! ناوم {}.»|«مرحباً! اسمي {}.»|“Hello! My name is {}.”').replace('{}',t(w[0])));
   add(p,'p',t('کار: {}|المهنة: {}|Job: {}').replace('{}',t(w[1])),'say');
   add(p,'p','💡 '+t('ناوەکەی بە دەنگ دووبارە بکەرەوە، و شتێکی ڕووخساری ببەستە بە ناوەکەیەوە.|كرّر الاسم بصوت عالٍ، واربطه بشيء في وجهه.|Say the name aloud, and link it to something about the face.'),'soft');next(p,'',()=>{note='';walk()})
  }else if(step==='count'){heading(p,'🎈 '+t('باڵۆنە سوورەکان بژمێرە|عُدّ البالونات الحمراء|Count the red balloons'));add(p,'p',t('تەنها سوورەکان.|الحمراء فقط.|Only the red ones.'),'soft');return}
  else if(step==='skip'){heading(p,t('پشوویەکی کورت|استراحة قصيرة|A short pause'));next(p,'',walk);return}
  else{
   const done=picked!==null,low=Math.max(1,s.red-(day.seed+at*3)%4),o=[0,1,2,3].map(k=>low+k);heading(p,t('چەند باڵۆنی سوور بوو؟|كم بالوناً أحمر رأيت؟|How many red balloons were there?'));
   choices(p,o.map(v=>['',digits(v),()=>{picked=v;log.count[at]=v===s.red;again()}])).forEach((b,k)=>{if(done)mark(b,o[k]===s.red,o[k]===picked)});
   if(done){result(p,picked===s.red,digits(s.red));next(p,'',()=>{note='';walk()})}
  }
  if(step!=='count'&&step!=='ask')bell(p);
  add(p,'button',t('وازهێنان|خروج|Quit'),'quiet',quit)
 },
 retell(p){
  const x=quiz[qn],done=picked!==null;bar(p,qn+(done?1:0),quiz.length);if(!qn&&!done)add(p,'small',review?t('پێداچوونەوە|مراجعة|Review'):t('گەڕایتەوە ماڵەوە. دایکت دەپرسێت:|عدت إلى البيت. تسألك أمك:|You’re home. Your mother asks:'));
  const last=qn+1>=quiz.length,go=()=>{qn++;question()},label=last?t('ئەنجامەکەم|نتيجتي|My result'):t('دواتر|التالي|Next');
  if(x.kind==='face'){
   heading(p,t('ناوی ئەم کەسە چی بوو؟|ما اسم هذا الشخص؟|What was this person’s name?'));if(!world.ok)add(p,'p',t('کار: {}|المهنة: {}|Job: {}').replace('{}',t(PEOPLE[x.w][1])),'say');
   choices(p,x.options.map(w=>['',t(PEOPLE[w][0]),()=>{picked=w;log.face[x.k]=w===x.w;again()}])).forEach((b,k)=>{if(done)mark(b,x.options[k]===x.w,x.options[k]===picked)});
   if(done){result(p,picked===x.w,t(PEOPLE[x.w][0])+' · '+t(PEOPLE[x.w][1]));next(p,label,go)}
  }else if(x.kind==='price'){
   const s=day.stops[x.k],y=item(s.shop,s.want);heading(p,t('نرخی «{}» چەند بوو؟|كم كان سعر «{}»؟|What did the {} cost?').replace('{}',i===2?t(y.w).toLowerCase():t(y.w)));
   choices(p,x.options.map(v=>['',price(v),()=>{picked=v;log.price[x.k]=v===s.price;again()}])).forEach((b,k)=>{if(done)mark(b,x.options[k]===s.price,x.options[k]===picked)});
   if(done){result(p,picked===s.price,price(s.price));next(p,label,go)}
  }else{
   heading(p,t('کامانە لە لیستەکەدا بوون؟|ما الذي كان في القائمة؟|Which things were on the list?'));add(p,'p',t('{} شت هەڵبژێرە.|اختر {} أشياء.|Choose {} things.').replace('{}',digits(day.list.length)),'soft');
   choices(p,x.options.map((o,k)=>{const y=item(o.s,o.g);return [y.e,t(y.w),()=>{if(x.chosen.has(k))x.chosen.delete(k);else if(x.chosen.size<day.list.length)x.chosen.add(k);const top=p.scrollTop;draw();p.scrollTop=top;p.querySelectorAll('.answers button')[k].focus({preventScroll:true})}]}),'many').forEach((b,k)=>{if(done)mark(b,x.options[k].ok,x.chosen.has(k));else b.setAttribute('aria-pressed',String(x.chosen.has(k)))});
   if(done){result(p,log.list===day.list.length,digits(log.list)+' / '+digits(day.list.length));next(p,label,go)}
   else{const b=next(p,t('پشکنین|تحقق|Check'),()=>{picked=1;log.list=[...x.chosen].filter(k=>x.options[k].ok).length;again()});b.disabled=x.chosen.size!==day.list.length}
  }
  add(p,'button',t('وازهێنان|خروج|Quit'),'quiet',quit)
 },
 result(p){
  const val=o=>Object.values(o),sum=o=>val(o).filter(Boolean).length,parts=[];
  if(review)parts.push(['🛍️',t('لیستەکە|القائمة|The list'),log.list,day.list.length,0]);
  else{const shop=val(log.buy);parts.push(['🛍️',t('کڕین|الشراء|Shopping'),sum(log.buy),shop.length,0],['🔔',t('کارەکان لە شوێنی خۆیان|المهام في مكانها|Errands in the right place'),sum(log.errand),day.errands.length,1])}
  parts.push(['🙂',t('ناو و ڕووخسار|الأسماء والوجوه|Names and faces'),sum(log.face),day.people.length,2]);
  if(val(log.price).length)parts.push(['💵',t('نرخەکان|الأسعار|Prices'),sum(log.price),val(log.price).length,3]);
  if(val(log.count).length)parts.push(['🎈',t('سەرنج|التركيز|Focus'),sum(log.count),val(log.count).length,4]);
  const miss=parts.filter(x=>x[2]<x[3]);heading(p,miss.length?t('ڕۆژێکی باش بوو|كان يوماً جيداً|A good day out'):t('هەمووت لەبیر بوو!|تذكّرت كل شيء!|You remembered everything!'));
  const g=add(p,'div','','scores');for(const [e,n,a,b] of parts){const d=add(g,'div'),h=add(d,'b');add(h,'span',e+' '+n);add(h,'span',digits(a)+' / '+digits(b));bar(d,a,b)}
  if(!review)for(const k of day.errands)if(!log.errand[k]){const s=day.stops[k];add(p,'p',t('لەبیرت چوو: |نسيت: |You missed: ')+t('کە گەیشتیتە لای {a}، {b}.|عندما تصل إلى {a}، {b}.|When you reach {a}, {b}.').replace('{a}',t(MARKS[s.mark][1])).replace('{b}',t(TASKS[s.task][1])),'errand')}
  const TR=['شتەکان لە چیرۆکێکی کورتدا کۆ بکەرەوە، یان بە پێی دوکان دابەشیان بکە.|اجمع الأشياء في قصة قصيرة، أو قسّمها حسب المحل.|Put the things into one short story, or group them by shop.','پێش ڕۆیشتن بڵێ: «کە ئەو شوێنەم بینی، ئەو کارە دەکەم.» ئەم پلانە لە ژیانی ڕۆژانەشدا یارمەتی دەدات.|قل قبل الذهاب: «عندما أرى ذلك المكان، سأفعل هذا.» هذه الخطة تفيد في الحياة اليومية أيضاً.|Before leaving, say: “When I see that place, I’ll do this.” That kind of plan helps in daily life too.','ناوەکە یەکسەر دووبارە بکەرەوە، و ببەستە بە شتێکی دیاری ڕووخسارەکە.|كرّر الاسم فوراً، واربطه بشيء بارز في الوجه.|Repeat the name at once, and tie it to one clear thing about the face.','ژمارەکە ببەستە بە شتێکی ناسراو، وەک تەمەنی کەسێک.|اربط الرقم بشيء تعرفه، مثل عمر شخص.|Tie the number to something you know, such as someone’s age.','بە ئەسپایی لەگەڵ هەر باڵۆنێکی سوور ژمارەکە بڵێ.|قل العدد بهدوء مع كل بالون أحمر.|Say the number quietly with each red balloon.'];
  if(miss.length){const w=miss.sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0],d=add(p,'div','','trick');add(d,'b','💡 '+t('بۆ جاری داهاتوو|للمرة القادمة|For next time')+' · '+w[1]);add(d,'p',t(TR[w[4]]))}
  if(review){
   const good=!miss.length,st=good?Math.min(3,(saved?.step||0)+1):0,due=today()+WAIT[st];if(saved)store({...saved,step:st,due});
   add(p,'p',t('جاری داهاتوو دوای {} ڕۆژ.|المراجعة القادمة بعد {} يوم.|Next review in {} days.').replace('{}',digits(WAIT[st])).replace('1 days','1 day'),'say')
  }else{
   const b=add(p,'div','','saved');add(b,'b',t('سبەی چەندت لەبیر دەمێنێت؟|كم ستتذكر غداً؟|How much will you remember tomorrow?'));add(b,'small',t('ئەم ڕۆژە لەم وێبگەڕەدا پاشەکەوت بکە. سبەی خۆت تاقی دەکەیتەوە، پاشان دوای ٣ و ٧ ڕۆژ.|احفظ هذا اليوم في هذا المتصفح. تختبر نفسك غداً، ثم بعد ٣ و٧ أيام.|Save this day in this browser. Test yourself tomorrow, then after 3 and 7 days.'));
   const c=add(b,'button',t('بۆ سبەی پاشەکەوتی بکە|احفظه للغد|Save for tomorrow'),'',()=>{const ok=store({v:VERSION,seed:day.seed,level:day.level,step:0,due:today()+1});c.disabled=ok;c.textContent=ok?t('✓ پاشەکەوت کرا|✓ تم الحفظ|✓ Saved'):t('پاشەکەوت نەکرا|تعذّر الحفظ|Could not save')})
  }
  const row=add(p,'div','','row'),lv=day.level,sd=day.seed;
  if(!review){const up=!miss.length&&lv<3;add(row,'button',up?t('ئاستی دواتر|المستوى التالي|Next level'):t('ڕۆژێکی نوێ|يوم جديد|A new day'),'go',()=>{if(up)level=lv+1;begin()});
   const s=add(row,'button','🤝 '+t('هەمان ڕۆژ بۆ هاوڕێیەک|نفس اليوم لصديق|Same day for a friend'),'',async()=>{const u=new URL(location.pathname,location.href);u.search='?lang='+langs[i]+'&day='+sd+'&level='+lv;const text=t('دەتوانیت لیستی قەیسەری لەبیر بکەیت؟|هل تستطيع حفظ قائمة القيصرية؟|Can you remember the Qaysari list?');
    try{if(navigator.share)await navigator.share({text,url:u.href});else{await navigator.clipboard.writeText(text+'\n'+u.href);s.textContent=t('✓ لینکەکە کۆپی کرا|✓ تم نسخ الرابط|✓ Link copied')}}catch{}})}
  if(review){const a=add(row,'a',t('هەموو پێداچوونەوەکان|كل المراجعات|All reviews'));a.href='gym.html?lang='+langs[i]+'#review'}
  add(row,'button',t('سەرەتا|البداية|Start page'),review?'go':'',quit)
 }
};
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;const u=new URL(location.href);u.searchParams.set('lang',langs[i]);history.replaceState(null,'',u);$('call').hidden=true;draw()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=t('ڕۆژێک لە قەیسەری|يوم في القيصرية|A Day in the Qaysari');document.title=$('title').textContent+' · Agaii';
 $('intro').textContent=t('یارییەک بۆ ئەو شتانەی ڕۆژانە لەبیرمان دەچن: لیست، کار، ناو و سەرنج.|لعبة عن الأشياء التي ننساها كل يوم: القوائم والمهام والأسماء والتركيز.|A game about what we forget every day: lists, errands, names and focus.');
 $('tip').textContent=t('ئەمە یارییە، نەک تاقیکردنەوەی بیرەوەری. ئەگەر لەبیرچوونەوە نیگەرانت دەکات یان زیاد دەبێت، قسە لەگەڵ پزیشک بکە. |هذه لعبة وليست اختباراً للذاكرة. إذا كان النسيان يقلقك أو يزداد، فتحدث مع طبيب. |This is a game, not a memory test. If forgetting worries you or is getting worse, talk to a doctor. ');
 const a=add($('tip'),'a',t('زیاتر دەربارەی بیرەوەری|المزيد عن الذاكرة|More about memory'));a.href=langs[i]+'-memory.html';
 const s=mode==='walk'&&step!=='walk'?stop():null;$('where').textContent=mode==='walk'?digits(at+1)+' / '+digits(day.stops.length):t('قەیسەری|القيصرية|Qaysari');
 $('scene').setAttribute('role','img');$('scene').setAttribute('aria-label',s?.kind==='shop'?t(SHOPS[s.shop][0]):s?.kind==='mark'?t(MARKS[s.mark][1]):$('title').textContent);
 const big=$('game').classList.contains('big');$('full').textContent=big?'✕':'⛶';$('full').setAttribute('aria-label',big?t('داخستنی شاشەی تەواو|إغلاق ملء الشاشة|Close full screen'):t('شاشەی تەواو|ملء الشاشة|Full screen'));
 if(!world.ok){$('nogl').hidden=false;$('scene').hidden=true;$('nogl').textContent=s?.kind==='mark'?MARKS[s.mark][0]:s?.kind==='shop'?item(s.shop,1).e:s?.kind==='person'?'👋':'🕌'.replace('🕌','🧺')}
 const p=$('panel');p.replaceChildren();views[mode](p);p.scrollTop=0
}
function big(on){$('game').classList.toggle('big',on);root.classList.toggle('locked',on);draw()}
$('full').onclick=()=>big(!$('game').classList.contains('big'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('game').classList.contains('big'))big(false)});
window.agaiiBazaar={makeDay,get day(){return day},get at(){return at},get step(){return step},get mode(){return mode},get quiz(){return quiz[qn]},people:PEOPLE,tasks:TASKS};
if(world.ok)world.gate();if(location.hash==='#review'&&saved&&saved.due<=today())startReview();else draw()
})();
