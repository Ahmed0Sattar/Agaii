/* Night of Lanterns: what happens in places 2 to 6. Texts are 'Kurdish|Arabic|English'.
   Clinical rules: no diagnosis, no blame, no wrong answer that is mocked, nobody is hurried. Both answers about the letter are right on purpose.
   `end` is what the closing panel says: one thing for real life, then where to turn if it isn't enough. */
(()=>{
'use strict';
const {tale,ease}=window.LanternTale,P=Object.fromEntries(window.LanternPlaces.list.map(p=>[p.id,p])),{GAPS,GAP}=window.LanternPlaces;
const LOOK={mother:{coat:[.3,.13,.16],scarf:[.55,.5,.42]},child:{coat:[.2,.33,.3],scarf:[.7,.42,.1],head:1.3},hemin:{coat:[.34,.27,.2],scarf:[.62,.6,.56]},karim:{coat:[.3,.3,.26],scarf:[.5,.16,.1]},rebin:{coat:[.16,.26,.36],scarf:[.6,.5,.2],head:1.08},gule:{coat:[.2,.16,.24],scarf:[.66,.62,.58]},shilan:{coat:[.34,.25,.34],scarf:[.48,.44,.36]}};
const lampAt=(W,id,at,reach,more={})=>({id,at:[at[0],2,at[1]],reach,...more});

/* 2. The bazaar: when thoughts race, name what the senses find */
const bazaar=({loop})=>{
 const W=P.bazaar,m=W.mid,z=b=>4.6-b*5.75-2.88,spots=[{id:'water',x:m(-6.6)-1.5,z:-6.6,kind:'drip'},{id:'tea',x:m(z(2))+1.3,z:z(2),kind:'kettle'},{id:'carpet',x:m(z(4))+1.2,z:z(4)}];
 const keys=s=>spots.filter(q=>q.id in s.answers).length;let still=0,beat=.5,i;
 return tale({W,loop,flame:.45,state:{keysShown:0,keys:0},
  lines:{open:'قەیسەری نووستووە. سێ کلیل لەم ڕێگایەدا ون بوون.|القيصرية نائمة. ضاعت هنا ثلاثة مفاتيح.|The bazaar is asleep. Three keys are lost along the way.',
   listen:'لەسەرخۆ بڕۆ. لای هەر شتێک کە دەیبیستیت یان دەیبینیت، بوەستە.|امشِ ببطء، وتوقّف عند ما تسمعه أو تراه.|Walk slowly. Stop beside anything you hear or see.',
   drip:'[دڵۆپ… دڵۆپ…]|[قطرة… قطرة…]|[Drip… drip…]',kettle:'[سەماوەر دەکوڵێت. بۆنی هێل دێت.]|[السماور يغلي. رائحة هيل.]|[A samovar is boiling. It smells of cardamom.]',
   key1:'کلیلی یەکەم. ناوت لێنا، کەواتە لێرەیت.|المفتاح الأول. سمّيته، إذن أنت هنا.|The first key. You named it, so you are here.',key2:'کلیلی دووەم.|المفتاح الثاني.|The second key.',key3:'کلیلی سێیەم. بیرەکان هێشتا دێن، بەڵام تۆ لێرەیت.|المفتاح الثالث. ما زالت الأفكار تأتي، لكنك هنا.|The third key. Thoughts still come, but you are here.',
   race:'«ئەگەر… چی؟ ئەگەر… چی؟» بیرەکان ڕادەکەن.|«ماذا لو…؟ ماذا لو…؟» الأفكار تتسارع.|“What if…? What if…?” The thoughts begin to race.',see:'شەڕیان لەگەڵ مەکە. بوەستە و سەیری شتێک بکە.|لا تصارعها. توقّف وانظر إلى شيء واحد.|Don’t fight them. Stop, and look at one thing.',
   again:'جارێکی تر سەرنج بدە. پەلە نییە.|انتبه مرة أخرى. لا عجلة.|Notice once more. There is no hurry.',locked:'زنجیری چرا گەورەکە بە سێ کلیل دەکرێتەوە.|سلسلة الفانوس الكبير تُفتح بثلاثة مفاتيح.|The great lamp’s chain opens with three keys.',
   karim:'مام کەریم: «هەموو شەوێک سەماوەرەکە دادەگیرسێنم. کەسێک هەر دێت.»|العم كريم: «أشعل السماور كل ليلة. لا بد أن يأتي أحد.»|Uncle Karim: “I light the samovar every night. Someone always comes.”',sit:'مام کەریم: «دانیشە. چاکەت گەرمە.»|العم كريم: «اجلس. شايك ساخن.»|Uncle Karim: “Sit. Your tea is hot.”',over:'قەیسەری هەناسەی دایەوە.|تنفّست القيصرية.|The bazaar can breathe again.'},
  asks:{water:{q:'چی دەبیستیت؟|ماذا تسمع؟|What do you hear?',o:['ئەسپێک|حصان|A horse','ئاو دڵۆپە دەکات|ماء يقطر|Water dripping','زەنگێک|جرس|A bell'],right:1,yes:'key1',no:'again'},
   tea:{q:'بۆنی چی دێت؟|ماذا تشمّ؟|What can you smell?',o:['چای بە هێل|شاي بالهيل|Tea with cardamom','ماسی|سمك|Fish','بەنزین|بنزين|Petrol'],right:0,yes:'key2',no:'again'},
   carpet:{q:'فەرشە گەورەکە چ ڕەنگێکە؟|ما لون السجادة الكبيرة؟|What colour is the large carpet?',o:['سەوز|خضراء|Green','سپی|بيضاء|White','شین|زرقاء|Blue'],right:2,yes:'key3',no:'again'}},
  lamps:[lampAt(W,'gate',[m(-1)+.1,-1.1],1.9,{tune:'first',then:'listen'}),lampAt(W,'water',[spots[0].x,spots[0].z],1,{by:'self',tune:'first'}),lampAt(W,'tea',[spots[1].x,spots[1].z],1,{by:'self',tune:'arch'}),lampAt(W,'carpet',[spots[2].x,spots[2].z],1,{by:'self',tune:'stairs'}),lampAt(W,'dome',[m(-34),-34],2.3,{tune:'great',need:s=>keys(s)===3,wait:'locked'})],
  people:[{id:'karim',x:m(-35.5)-1.7,z:-35.6,heading:.3,look:LOOK.karim}],
  goal:s=>{if(!s.lamps[0].lit)return {x:m(-1.1),z:-1.1,r:1.4};const q=spots.find(q=>!(q.id in s.answers));if(q)return {x:q.x,z:q.z,r:.9};return {x:m(-34),z:-34,r:1.9}},
  script(a,c,dt){const {s}=a;if(s.time>.8)a.say('open');s.keys=keys(s);s.keysShown+=(s.keys-s.keysShown)*(1-Math.exp(-dt*.9));
   const q=spots.find(q=>!(q.id in s.answers)&&Math.hypot(q.x-c.x,q.z-c.z)<2.1);still=q&&c.still&&s.lamps[0].lit?still+dt:0;if(still>.9)a.ask(q.id);if(s.ask&&!(q&&q.id===s.ask.id))s.ask=null;
   for(const k of spots)if(k.id in s.answers&&!a.lamp(k.id).lit){a.light(k.id);a.tell('sound',{kind:'key',x:k.x,z:k.z})}
   if((beat-=dt)<0){beat=1.7;for(const k of spots)if(k.kind&&!s.lamps[4].lit&&Math.hypot(k.x-c.x,k.z-c.z)<9){a.tell('sound',{kind:k.kind,x:k.x,z:k.z});if(Math.hypot(k.x-c.x,k.z-c.z)<4.5)a.say(k.kind)}}
   if(!s.raced&&s.keys===2&&c.z<-15.2){s.raced=true;a.gust();a.say('race');a.say('see')}
   const k=a.person('karim');if(c.dist(k)<7){a.stand(k,a.toward(k,c.x,c.z));a.say(s.lamps[4].lit?'sit':'karim')}else a.stand(k,0);if(s.lamps[4].lit)a.say('sit')}});
};

/* 3. The long stairs: come closer step by step, and stay */
const stairs=({loop})=>{
 const W=P.stairs,m=W.mid;
 return tale({W,loop,flame:.45,state:{view:0},banks:[{z:-6.4,y:1.2+1,size:.75,say:'fog1',clear:'less1'},{z:-15.6,y:3.2,size:1,say:'fog2',clear:'less2'},{z:-26.6,y:5.6,size:1.3,say:'fog3',clear:'less3'}],
  lines:{open:'چراکەی سەرەوە لە پشتی ئەم تەمەوەیە.|الفانوس الأعلى خلف هذا الضباب.|The highest lamp is somewhere behind this fog.',
   fog1:'پێویست ناکات هەمووی بڕیت. تەنها لێی نزیک ببەرەوە و بمێنەرەوە.|لست مضطراً لعبوره كله. اقترب منه فقط وابقَ.|You don’t have to cross all of it. Just come close, and stay.',less1:'تۆ نەڕۆیشتیت، تەمەکە ڕۆیشت.|لم تذهب أنت، بل ذهب الضباب.|You didn’t leave. The fog did.',
   rebin:'ڕێبین: «لە ئێوارەوە لێرەم. کاتێک سەیری سەرەوە دەکەم، ئەژنۆم دەلەرزێت.»|ريبين: «أنا هنا منذ المساء. حين أنظر إلى الأعلى ترتجف ركبتاي.»|Rebin: “I’ve been here since evening. When I look up, my knees shake.”',come:'ڕێبین: «هێشتا دەترسم… بەڵام لەگەڵت دێم.»|ريبين: «ما زلت خائفاً… لكنني سآتي معك.»|Rebin: “I’m still afraid… but I’ll come with you.”',
   fog2:'هەمان تەم. ئەمجارە دەیناسیت.|الضباب نفسه. هذه المرة تعرفه.|The same fog. This time you know it.',less2:'دڵت خێرا لێدەدات و هێشتا وەستاویت. ئەمە ئازایەتییە.|قلبك يخفق بسرعة وما زلت واقفاً. هذه شجاعة.|Your heart is fast and you are still standing. That is courage.',
   fog3:'ئەمەیان ئەستوورترە.|هذا أكثف.|This one is thicker.',plan:'یەک هەنگاو، پاشان وەستان. هەر ئەوەندە.|خطوة واحدة ثم توقّف. هذا كل شيء.|One step, then stop. That is all.',ran:'ڕاکردن تەمەکە گەورەتر دەکات. جارێک تاقیت کردەوە.|الركض يكبّر الضباب. جرّب طريقة أبطأ.|Running makes the fog grow. Try something slower.',back:'پشوودان باشە. پاشان، کاتێک ئامادە بوویت، یەک هەنگاو.|الاستراحة جيدة. ثم خطوة واحدة حين تكون مستعداً.|Resting is fine. Then one step, when you are ready.',
   less3:'ئەستوورترین تەمیش تەنک بوو.|حتى أكثف ضباب خفّ.|Even the thickest fog has thinned.',top:'ڕێبین: «لێرەوە هەموو شارەکە دیارە!»|ريبين: «المدينة كلها تظهر من هنا!»|Rebin: “You can see the whole town from here!”',over:'ترسەکە هەموو نەڕۆیشت. بەڵام تۆ گەیشتیت.|لم يذهب الخوف كله. لكنك وصلت.|The fear didn’t all go. But you arrived.'},
  asks:{thick:{q:'ئێستا چی دەکەیت؟|ماذا تفعل الآن؟|What do you do now?',o:['بە ڕاکردن تێدەپەڕم|أعبر راكضاً|Run through it','یەک هەنگاو، پاشان وەستان|خطوة ثم توقّف|One step, then stop','دەگەڕێمەوە ماڵەوە|أعود إلى البيت|Go back home'],right:1,yes:'plan',no:['ran','','back']}},
  lamps:[lampAt(W,'foot',[m(1.2)+1.8,1.2],1.9,{tune:'first'}),lampAt(W,'one',[m(-10.6)+1.8,-10.6],1.9,{tune:'arch'}),lampAt(W,'two',[m(-20.6)+1.8,-20.6],1.9,{tune:'stairs'}),lampAt(W,'arch',[m(-31.6),-31.6],1.9,{tune:'great'})],after:10,
  people:[{id:'rebin',x:m(-9.6)-1.05,z:-9.5,heading:1.4,scale:.9,look:LOOK.rebin}],
  limit:s=>s.lamps[2].lit&&!('thick' in s.answers)?-22.6:-999,
  script(a,c,dt){const {s}=a,r=a.person('rebin');if(s.time>.8)a.say('open');s.lamps.forEach((l,k)=>{ease(s,k+1,l.age>1.2?1:0,dt)});ease(s,5,s.lamps[3].age>2?1:0,dt,.5);s.view+=((s.lamps[3].age>.5?1:0)-s.view)*(1-Math.exp(-dt*.45));
   if(s.lamps[2].lit&&c.z<-21.2&&c.z>-23.5)a.ask('thick');if(s.ask&&c.z>-20.5)s.ask=null;
   const one=s.lamps[1].lit,two=s.lamps[2].lit;if(c.dist(r)<3.6&&!one)a.say('rebin');
   // He follows one landing behind, never pulled, always by his own choice
   const to=s.rules.fog===0&&s.bank.i>2?(c.z<-31?[m(-33)-.9,-33.2]:[m(-29)-.5,-29]):two?[m(-21)-1,-21]:s.bank.i>=2&&c.z<-16?[m(-19.4)-1,-19.4]:null;if(one)a.say('come');
   if(to&&c.dist(r)>1.2&&!r.there?.[to[1]]){if(a.go(r,to[0],to[1],.5))(r.there||={})[to[1]]=true}else a.stand(r,s.lamps[3].lit?1.5:a.toward(r,c.x,c.z));if(s.lamps[3].lit)a.say('top')}});
};

/* 4. The bridge: a thought is not always a fact */
const bridge=({loop})=>{
 const W=P.bridge,m=W.mid,FG=['ڕاستی: دەکرێت ببینرێت|حقيقة: يمكن رؤيتها|Fact: it can be seen','مەزەندە: بیرم وا دەڵێت|تخمين: فكري يقول ذلك|Guess: my mind says so'],ids=['reply','hate','laugh','mistake'],wood=[0,0,0,0];
 return tale({W,loop,flame:.45,state:{planks:[0,0,0,0]},
  lines:{open:'پردەکە چوار تەختەی کەمە. لەسەر هەر کەلێنێک بیرێک نووسراوە.|ينقص الجسر أربعة ألواح. عند كل فجوة فكرة.|The bridge is missing four planks. A thought waits at each gap.',
   reply:'بەڵێ، ئەمە ڕاستییە: وەڵامێک نییە. هێشتا هۆکارەکەی نازانین.|نعم، هذه حقيقة: لا يوجد رد. لا نعرف السبب بعد.|Yes, that is a fact: there is no reply. We don’t know why yet.',replyNo:'سەیری مۆبایلەکە بکە: وەڵام هەیە یان نییە؟ ئەوە دەبینرێت.|انظر إلى الهاتف: هل يوجد رد أم لا؟ هذا يُرى.|Look at the phone: is there a reply or not? That can be seen.',
   hate:'مەزەندەیە. لەوانەیە سەرقاڵ بێت، یان نووستبێت.|تخمين. ربما هو مشغول أو نائم.|A guess. He may be busy, or asleep.',hateNo:'کەس ناتوانێت دڵی کەسێکی تر ببینێت. بەڵگەکەی چییە؟|لا أحد يرى ما في قلب غيره. ما الدليل؟|Nobody can see inside another heart. What is the evidence?',
   laugh:'مەزەندەیە: سبەینێ هێشتا نەهاتووە.|تخمين: الغد لم يأتِ بعد.|A guess: tomorrow hasn’t happened yet.',laughNo:'ئەمە هێشتا ڕووی نەداوە، کەواتە ناتوانرێت ببینرێت.|هذا لم يحدث بعد، فلا يمكن رؤيته.|It hasn’t happened yet, so it can’t be seen.',
   mistake:'بەڵێ، ڕاستییە، و ئازاری هەیە. پرسیاری دواتر: ئێستا یەک شت چییە کە دەتوانم بیکەم؟|نعم، حقيقة، وهي مؤلمة. السؤال التالي: ما الشيء الواحد الذي أستطيع فعله الآن؟|Yes, a fact, and it hurts. The next question: what one thing can I do now?',mistakeNo:'هەموو بیرێکی ناخۆش هەڵە نییە. ئەمەیان ڕووی داوە.|ليست كل فكرة مؤلمة خاطئة. هذه حدثت فعلاً.|Not every painful thought is wrong. This one did happen.',
   gule:'پوورە گوڵێ: «لە ئێوارەوە وا دەزانم پردەکە نەماوە.»|الخالة كولي: «منذ المساء أظن أن الجسر قد زال.»|Aunt Gule: “Since evening I’ve believed the bridge was gone.”',
   thanks:'پوورە گوڵێ: «نەمدەزانی. تەنها وام دەزانی.»|الخالة كولي: «لم أكن أعرف. كنت أظن فقط.»|Aunt Gule: “I didn’t know it. I only thought it.”',over:'ڕووبارەکە هەر ئەو ڕووبارەیە. پردەکە جیاوازە.|النهر هو النهر نفسه. الجسر هو الذي تغيّر.|The river is the same river. The bridge is different.'},
  asks:{reply:{q:'«ئازاد وەڵامی نامەکەمی نەداوەتەوە.»|«آزاد لم يردّ على رسالتي.»|“Azad hasn’t answered my message.”',o:FG,right:0,yes:'reply',no:'replyNo'},hate:{q:'«کەواتە ڕقی لێمە.»|«إذن هو يكرهني.»|“So he must hate me.”',o:FG,right:1,yes:'hate',no:'hateNo'},laugh:{q:'«سبەینێ ئەگەر قسە بکەم، هەموو پێم پێدەکەنن.»|«إن تكلّمت غداً فسيضحك الجميع عليّ.»|“If I speak tomorrow, everyone will laugh.”',o:FG,right:1,yes:'laugh',no:'laughNo'},mistake:{q:'«ئەمڕۆ لە کارەکەمدا هەڵەیەکم کرد.»|«ارتكبتُ اليوم خطأً في عملي.»|“I made a mistake at work today.”',o:FG,right:0,yes:'mistake',no:'mistakeNo'}},
  lamps:[lampAt(W,'bank',[m(1)-1.9,.9],1.9,{tune:'first'}),lampAt(W,'pier',[m(-8)+1.33,-8],1.8,{tune:'arch'}),lampAt(W,'middle',[m(-18.8)-1.33,-18.8],1.8,{tune:'stairs'}),lampAt(W,'willow',[m(-29)+1.55,-29.4],2.1,{tune:'great'})],
  people:[{id:'gule',x:m(-29)-.9,z:-28.4,heading:Math.PI,scale:.93,look:LOOK.gule}],
  limit:s=>{const i=s.planks.findIndex(k=>k<.98);return i<0?-999:GAPS[i]+GAP/2+.42},
  goal:s=>{const l=s.lamps.find(l=>!l.lit),i=s.planks.findIndex(k=>k<.98),g=i<0?-999:GAPS[i]+GAP/2+.5;return l&&l.at[2]>g?{x:l.at[0],z:l.at[2],r:l.reach*.8}:{x:m(g),z:g,r:.16}},
  script(a,c,dt){const {s}=a;if(s.time>.8)a.say('open');const i=s.planks.findIndex(k=>k<.98);
   if(i>=0){const near=Math.abs(c.z-GAPS[i])<GAP/2+1.25;if(ids[i] in s.answers){s.planks[i]=Math.min(1,s.planks[i]+dt*1.15);if(s.planks[i]>=.98&&!wood[i]){wood[i]=1;a.tell('sound',{kind:'wood',x:m(GAPS[i]),z:GAPS[i]})}}else if(near)a.ask(ids[i]);else if(s.ask)s.ask=null}
   s.lamps.forEach((l,k)=>ease(s,k+1,l.age>1.5?1:0,dt,.6));ease(s,5,s.lamps[3].age>3?1:0,dt,.6);if(!s.blew&&c.z<-12){s.blew=true;a.gust()}
   const g=a.person('gule');a.stand(g,a.toward(g,c.x,c.z));if(c.dist(g)<5.5)a.say(s.lamps[3].lit?'thanks':'gule');if(s.lamps[3].lit)a.say('thanks')}});
};

/* 5. The quiet house: when energy is low, one small act is enough to begin */
const house=({loop})=>{
 const W=P.house;let tick=2;
 return tale({W,loop,flame:.4,state:{curtain:0},after:8,
  lines:{open:'هیچ کەس دەرگاکەی نەکردەوە، بەڵام کراوەیە.|لم يفتح أحد الباب، لكنه مفتوح.|Nobody came to the door, but it is open.',hall:'ماڵەکە ساردە. هەموو شتێک چاوەڕێ دەکات.|البيت بارد. كل شيء ينتظر.|The house is cold. Everything is waiting.',
   big:'ئەمە بۆ ئەمشەو زۆر قورسە. شتێکی بچووکتر هەڵبژێرە.|هذا ثقيل جداً لهذه الليلة. اختر شيئاً أصغر.|That is too heavy for tonight. Choose something smaller.',wait:'زۆرجار ئارەزوو دوای کارە بچووکەکە دێت، نەک پێشی.|كثيراً ما تأتي الرغبة بعد العمل الصغير، لا قبله.|The wish often comes after the small act, not before it.',stove:'تەنها سۆپاکە. هیچی تر پێویست نییە.|المدفأة فقط. لا شيء آخر.|Only the stove. Nothing else is needed.',warm:'یەک ژوور گەرم بوو.|دفئت غرفة واحدة.|One room is warm.',first:'سەرەتا بڕیار بدە: کام کاری بچووک؟|قرّر أولاً: أي عمل صغير؟|First decide: which small act?',
   shilan:'شیلان: «ئەمڕۆ هێزی هیچم نییە.»|شيلان: «لا طاقة لي اليوم لأي شيء.»|Shilan: “I have no strength for anything today.”',near:'پێویست ناکات چارەسەری بکەیت. تەنها لەلای بە.|لست مضطراً لإصلاح الأمر. كن قربها فقط.|You don’t have to fix it. Just be near.',
   water:'ڕووەکەکە ئاوی خواردەوە. ئەمە بەسە.|شربت النبتة. هذا يكفي.|The plant has had its water. That is enough.',curtain:'پەردەکە کرایەوە. شەوەکە هاتە ژوورەوە.|انفتحت الستارة ودخل الليل.|The curtain is open. The night came in.',cup:'یەک کوپ شۆرا. ئەمە بەسە.|غُسل كوب واحد. هذا يكفي.|One cup is washed. That is enough.',
   write:'یەک دێڕ: «سوپاس. سبەینێ دێم.»|سطر واحد: «شكراً. سآتي غداً.»|One line: “Thank you. I’ll come tomorrow.”',leave:'نامەکە ون نابێت. سبەینێش کاتی هەیە.|لن تضيع الرسالة. غداً وقت أيضاً.|The letter won’t be lost. Tomorrow has time too.',
   rise:'شیلان: «ماڵەکە کەمێک گەرمتر بوو. منیش.»|شيلان: «صار البيت أدفأ قليلاً. وأنا أيضاً.»|Shilan: “The house is a little warmer. So am I.”',across:'لە بەرامبەرەوە پەنجەرەیەک وەڵامی دایەوە.|من الجهة المقابلة أجابت نافذة.|Across the street, a window answered.',over:'هەموو کارەکان تەواو نەبوون. بەڵام ماڵەکە چیتر تاریک نییە.|لم تنتهِ كل الأعمال. لكن البيت لم يعد مظلماً.|Not everything is done. But the house is no longer dark.'},
  asks:{stove:{q:'لە کوێوە دەست پێ دەکەیت؟|من أين تبدأ؟|Where do you begin?',o:['هەموو ماڵەکە پاک دەکەمەوە|أنظّف البيت كله|Clean the whole house','تەنها سۆپاکە دادەگیرسێنم|أشعل المدفأة فقط|Just light the stove','چاوەڕێ دەکەم تا ئارەزووم بێت|أنتظر حتى أرغب|Wait until I feel like it'],right:1,yes:'stove',no:['big','','wait']},
   small:{q:'یەک کاری بچووک هەڵبژێرە.|اختر عملاً صغيراً واحداً.|Choose one small act.',o:['ئاوی ڕووەکەکە بدە|اسقِ النبتة|Water the plant','پەردەکە بکەرەوە|افتح الستارة|Open the curtain','یەک کوپ بشۆ|اغسل كوباً واحداً|Wash one cup'],yes:['water','curtain','cup']},
   letter:{q:'نامەی هاوڕێیەک: «پێویست ناکات ڕوونی بکەیتەوە. وەرە چایەک بخۆینەوە.»|رسالة من صديقة: «لا داعي للشرح. تعالي نشرب الشاي.»|A friend’s letter: “You don’t have to explain. Come and drink tea.”',o:['یەک دێڕ دەنووسم|أكتب سطراً واحداً|Write one line back','بۆ سبەینێ دایدەنێم|أتركها للغد|Leave it for tomorrow'],yes:['write','leave']}},
  lamps:[lampAt(W,'hall',[-1.08,-.2],1.5,{tune:'first',then:'hall'}),lampAt(W,'stove',[-1.5,-5.4],1.7,{tune:'arch',need:s=>'stove' in s.answers,wait:'first',then:'warm'}),lampAt(W,'sitting',[.0,-12.4],1.7,{tune:'stairs',need:s=>'small' in s.answers,wait:null}),lampAt(W,'window',[0,-21.4],1.5,{tune:'great',need:s=>'letter' in s.answers,wait:null,then:'across'})],
  people:[{id:'shilan',x:-1.25,z:-12.6,heading:-1.5,look:LOOK.shilan}],
  goal:s=>{const l=s.lamps.find(l=>!l.lit);if(!l)return null;if(l.id==='stove'&&!('stove' in s.answers))return {x:-.4,z:-5,r:.5};if(l.id==='sitting'&&!('small' in s.answers))return {x:0,z:-11.3,r:.4};if(l.id==='window'&&!('letter' in s.answers))return {x:1,z:-18.5,r:.5};return {x:l.id==='stove'?-.9:0,z:l.id==='window'?-20.6:l.at[2],r:.5}},
  script(a,c,dt){const {s}=a,h=a.person('shilan'),L=s.lamps;if(s.time>.8)a.say('open');
   if(L[0].lit&&c.z<-3.6&&c.z>-7.6)a.ask('stove');if(L[1].lit&&c.z<-10.2&&c.z>-14)a.ask('small');if(L[2].lit&&c.z<-17.3&&Math.hypot(1.9-c.x,-18.6-c.z)<2)a.ask('letter');if(s.ask&&(s.ask.id==='stove'&&(c.z>-2.9||c.z<-8.4)||s.ask.id==='small'&&(c.z>-9.4||c.z<-15.6)||s.ask.id==='letter'&&c.z>-16.6))s.ask=null;
   if('small' in s.answers&&!s.did){s.did=true;a.tell('sound',{kind:['drip','page','drip'][s.answers.small],x:-1.5,z:-11.5})}if('letter' in s.answers&&!s.read){s.read=true;a.tell('sound',{kind:'page',x:1.9,z:-18.6})}if(L[1].lit&&(tick-=dt)<0){tick=3+2*Math.abs(Math.sin(s.time));a.tell('sound',{kind:'fire',x:-1.9,z:-5.4})}
   s.curtain+=((s.answers.small===1?1:0)-s.curtain)*(1-Math.exp(-dt));
   if(c.dist(h)<4&&c.z<-9.2){a.say('shilan');a.say('near')}
   // She turns when the room is warm, and comes to the table when she wants to. Nobody asks her to.
   if(L[3].lit){a.say('rise');if(!h.at&&a.go(h,.05,-14.4,.42))h.at=true;if(h.at)a.stand(h,Math.PI/2)}else a.stand(h,L[2].age>1.5?a.toward(h,c.x,c.z):-1.5+.08*Math.sin(s.time*.5));
   ease(s,0,L[0].lit?.5:.25,dt);for(let k=1;k<6;k++)ease(s,k,L[3].age>1.6+k*.75?1:0,dt,1.6)}});
};

/* 6. The tower: some lamps can't be lit alone */
const tower=({loop})=>{
 const W=P.tower,m=W.mid,cz=W.zT,ring=[[-2.3,.9],[2.35,.5],[-1.9,-1.6],[2.1,-1.5]],folk=[['hemin',0,1,1],['mother',1.6,.95,1],['child',2.6,.64,0],['karim',4.2,1,1],['rebin',5.6,.9,0]],seat=[...ring,[-.9,2.35]];
 return tale({W,loop,flame:.45,state:{tried:0,called:0,here:0},after:15,
  lines:{open:'دوا چرا. با بەهێزە و بەرەبەیان نزیکە.|الفانوس الأخير. الريح شديدة والفجر قريب.|The last lamp. The wind is strong, and dawn is near.',alone:'تا ئێرە بە تەنیا هاتوویت.|وصلت وحدك إلى هنا.|You have come this far on your own.',small:'گڕەکەت گەیشت، بەڵام ئەم چرایە بۆ یەک کەس زۆر گەورەیە.|وصلت شعلتك، لكن هذا الفانوس أكبر من شخص واحد.|Your flame reached it, but this lamp is too big for one person.',
   harder:'تۆ بەسی خۆتت کرد. ئەم چرایە بۆ چەند دەستێک دروست کراوە.|لقد فعلت ما يكفي. هذا الفانوس صُنع لأيدٍ كثيرة.|You have done enough alone. This lamp was made for many hands.',shame:'بانگکردن لاوازی نییە. ئەوان دەیانەوێت بێن.|النداء ليس ضعفاً. هم يريدون أن يأتوا.|Calling isn’t weakness. They would want to come.',call:'[دەنگت بەسەر چیاکەدا دەڕوات]|[يمضي صوتك فوق الجبل]|[Your voice goes out over the mountain]',
   lights:'لە خوارەوە چراکان دەجوڵێن. یەک… دوو… سێ…|في الأسفل تتحرك أضواء. واحد… اثنان… ثلاثة…|Lights are moving below. One… two… three…',mother:'دایک: «ڕووناکیت بینی بۆ ئێمە. ئێستا نۆرەی ئێمەیە.»|الأم: «أنرتَ لنا الطريق. الآن دورنا.»|Mother: “You lit the way for us. Now it’s our turn.”',hemin:'هێمن: «منیش هەرگیز بە تەنیا دامنەگیرساند.»|هيمن: «وأنا أيضاً لم أشعله وحدي قط.»|Hemin: “I never lit this one alone either.”',together:'هەموو پێکەوە.|كلنا معاً.|All of us, together.',yet:'هێشتا دێن. چاوەڕێیان بە.|ما زالوا قادمين. انتظرهم.|They are still coming. Wait for them.',
   dawn:'بەرەبەیان.|الفجر.|Dawn.',over:'شەو هەمیشە دێتەوە. ئێستا دەزانیت چراکان لە کوێن، و کێ لەگەڵتە.|سيعود الليل دائماً. الآن تعرف أين الفوانيس، ومن معك.|Night always comes again. Now you know where the lamps are, and who is with you.'},
  asks:{call:{q:'ئێستا چی؟|ماذا الآن؟|What now?',o:['بە تەنیا زیاتر هەوڵ دەدەم|أحاول أكثر وحدي|Try harder, alone','بانگیان دەکەم|أناديهم|Call out to them','نامەوێت بێزاریان بکەم|لا أريد أن أزعجهم|I don’t want to bother them'],right:1,yes:'call',no:['harder','','shame']}},
  lamps:[lampAt(W,'ridge',[m(1.2)-1.55,1.2],1.9,{tune:'first'}),lampAt(W,'half',[m(-12.3)+1.55,-12.3],1.9,{tune:'arch',then:'alone'}),lampAt(W,'great',[0,cz],2.7,{tune:'great',need:s=>s.here>=4,wait:null,say:'together'})],
  people:folk.map(([id,t,scale,carry],k)=>({id,x:m(-6)+(k%2?.7:-.7),z:-5.5+k*.9,heading:0,scale,carry:!!carry,hide:true,soft:true,leg:0,t,look:LOOK[id]})),
  goal:s=>({...(s.lamps[0].lit?s.lamps[1].lit?{x:.0,z:cz+2.1,r:.35}:{x:s.lamps[1].at[0],z:s.lamps[1].at[2],r:1.4}:{x:s.lamps[0].at[0],z:s.lamps[0].at[2],r:1.4})}),
  script(a,c,dt){const {s}=a;if(s.time>.8)a.say('open');s.calmWind=s.lamps[2].lit?.05:.18+.2*Math.min(1,Math.max(0,(-c.z-4)/18));
   if(!s.blew&&c.z<-15){s.blew=true;a.gust()}
   const at=Math.hypot(c.x,c.z-cz)<2.9;if(at&&!s.called){s.tried=Math.min(1,s.tried+dt*(s.flame>.4?.5:.2));if(s.tried>=1){a.say('small');a.ask('call')}}else if(!s.called)s.tried=Math.max(0,s.tried-dt);if(s.ask&&!at)s.ask=null;
   if('call' in s.answers&&!s.called){s.called=s.time;a.tell('sound',{kind:'horn',x:0,z:cz});a.say('lights')}
   if(s.called){s.tried=Math.max(0,s.tried-dt*.5);let here=0;a.people.forEach((p,k)=>{if(s.time-s.called<2+p.t*1.0)return;p.hide=false;
     // one after another along the middle of the stairs, then each to a place round the lamp
     const way=[[m(-14),-14],[m(-22.5),-22.5],[seat[k][0]*.9,-25.1],[seat[k][0],cz+seat[k][1]]];if(p.leg<way.length){const g=way[p.leg];if(a.go(p,g[0],g[1],p.scale<.7?.85:.72)||Math.abs(p.z-g[1])<.5&&p.leg<3)p.leg++}else{here++;a.stand(p,a.toward(p,0,cz))}});
    s.here=here;if(here>=1)a.say('hemin');if(here>=3)a.say('mother');if(here<4&&at&&c.still&&s.time-s.called>9)a.say('yet')}
   s.lamps.forEach((l,k)=>ease(s,k+1,l.age>1.5?1:0,dt));for(let k=4;k<7;k++)ease(s,k,s.lamps[2].age>2+k*.5?1:0,dt);
   if(s.lamps[2].lit){s.dawn=Math.min(1,s.dawn+dt/13);if(s.dawn>.35)a.say('dawn')}}});
};
const T=(...x)=>x;
/* What each place says before and after. `why` is the lesson in one plain sentence for real life. */
const WORDS={
 alley:{start:'کۆڵانەکە تاریکە.|الزقاق مظلم.|The alley is dark.',end:'کۆڵانەکە ڕووناکە.|أضاء الزقاق.|The alley is lit.',why:'لە ژیانیشدا: کاتێک دڵەڕاوکێ دێت، چەند جارێک بە هێواشی هەناسە بدەرەوە، یان تەنها بوەستە.|وفي الحياة أيضاً: حين يأتي القلق، أخرج نفَسك ببطء بضع مرات، أو توقّف قليلاً فقط.|In life too: when worry comes, breathe out slowly a few times, or simply stop for a moment.'},
 bazaar:{start:'قەیسەری نووستووە.|القيصرية نائمة.|The bazaar is asleep.',end:'قەیسەری ڕووناکە.|أضاءت القيصرية.|The bazaar is lit.',why:'لە ژیانیشدا: کاتێک بیرەکانت ڕادەکەن، ناوی پێنج شت بهێنە کە دەیانبینیت، پاشان ئەوەی دەیبیستیت.|وفي الحياة أيضاً: حين تتسارع أفكارك، سمِّ خمسة أشياء تراها، ثم ما تسمعه.|In life too: when thoughts race, name five things you can see, then what you can hear.'},
 stairs:{start:'پلیکانەکان لە تەمدا ون بوون.|اختفى الدرج في الضباب.|The stairs are lost in fog.',end:'شارەکە دیارە.|ظهرت المدينة.|The town can be seen.',why:'لە ژیانیشدا: لەو شتەی لێی دەترسیت و مەترسیدار نییە، هەنگاوێکی بچووک نزیک ببەرەوە و بمێنەرەوە.|وفي الحياة أيضاً: ما تخافه وهو ليس خطراً، اقترب منه خطوة صغيرة وابقَ.|In life too: with a fear that isn’t dangerous, take one small step closer, and stay.',more:'ئەگەر ترسەکە ژیانت دەوەستێنێت، لەگەڵ پسپۆڕێک ئەنجامی بدە.|إن كان الخوف يعطّل حياتك، فافعل ذلك مع مختص.|If fear is stopping your life, do this together with a professional.'},
 bridge:{start:'پردەکە شکاوە.|الجسر مكسور.|The bridge is broken.',end:'پردەکە دەتبات.|الجسر يحملك.|The bridge will carry you.',why:'لە ژیانیشدا: لە بیرێکی قورس بپرسە: دەیبینم، یان مەزەندەی دەکەم؟|وفي الحياة أيضاً: اسأل الفكرة الثقيلة: هل أراها أم أخمّنها؟|In life too: ask a heavy thought, “Do I see this, or am I guessing?”'},
 house:{start:'ماڵەکە بێدەنگە.|البيت صامت.|The house is quiet.',end:'پەنجەرەیەک ڕووناکە.|نافذة واحدة مضيئة.|One window is lit.',why:'لە ژیانیشدا: لە ڕۆژێکی قورسدا یەک کاری بچووک هەڵبژێرە و بە باش بیژمێرە.|وفي الحياة أيضاً: في يوم ثقيل، اختر عملاً صغيراً واحداً واعتبره كافياً.|In life too: on a heavy day, choose one small act and let it count.',more:'ئەگەر زۆربەی ڕۆژەکان بۆ دوو هەفتە یان زیاتر وا بوو، لەگەڵ پزیشکێک یان کەسێکی متمانەپێکراو قسە بکە.|إن كانت معظم الأيام هكذا لأسبوعين أو أكثر، فتحدّث مع طبيب أو شخص تثق به.|If most days are like this for two weeks or more, talk to a doctor or someone you trust.'},
 tower:{start:'دوا چرا لەسەر چیاکەیە.|الفانوس الأخير على الجبل.|The last lamp is on the mountain.',end:'بەرەبەیان هات.|طلع الفجر.|Dawn has come.',why:'لە ژیانیشدا: ئەمڕۆ ناوی یەک کەس بنووسە کە دەتوانیت بانگی بکەیت.|وفي الحياة أيضاً: اكتب اليوم اسم شخص واحد تستطيع أن تناديه.|In life too: write down today the name of one person you could call.',more:'ئەگەر ئێستا لە مەترسیدایت یان بیر لە ئازاردانی خۆت دەکەیتەوە، دوگمەی «یارمەتی خێرا» دابگرە.|إن كنت في خطر الآن أو تفكر في إيذاء نفسك، فاضغط «مساعدة عاجلة».|If you are in danger now, or thinking of harming yourself, press “Urgent help”.'}};
window.LanternStories={make:{bazaar,stairs,bridge,house,tower},WORDS,LOOK};
})();
