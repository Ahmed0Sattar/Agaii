// What one round of an arena game shows, and one technique to try next. Text: Kurdish|Arabic|English.
// It describes this round only. It is not a test of the player and makes no claim about everyday memory.
(()=>{
'use strict';
const SKILL={memory:['matrix3d','nback3d'],focus:['birds3d','garden3d','tunnel3d'],flex:['sort3d','twist3d']};
const T={
 clean:['خولێکی پاک بوو. تەنها چەند هەڵەیەکی کەمت هەبوو.|جولة نظيفة. أخطاؤك كانت قليلة جداً.|A clean round, with very few mistakes.','ئێستا کاتی ئاستێکی بەرزترە. هێواش بە و پەلە مەکە.|حان وقت مستوى أعلى. تمهّل ولا تستعجل.|You’re ready for a higher level. Go steadily, don’t rush.'],
 few:['ئەم خولە کورت بوو، بۆیە ناتوانم شێوازی هەڵەکانت ببینم.|كانت الجولة قصيرة، فلا أستطيع رؤية نمط أخطائك.|That round was too short to see a pattern in your mistakes.','خولێکی تر بکە و لە ئاستێکی ئاسانترەوە دەست پێ بکە.|العب جولة أخرى وابدأ من مستوى أسهل.|Play another round, starting from an easier level.'],
 late:['زۆربەی هەڵەکانت لەبەر تەواوبوونی کات بوون، نەک وەڵامی هەڵە.|أغلب أخطائك كانت بسبب انتهاء الوقت، لا بسبب إجابة خاطئة.|Most of your misses were running out of time, not wrong answers.','لە دۆخی هێمندا یەک خول بکە، پاشان بگەڕێوە بۆ کات.|العب جولة في الوضع الهادئ ثم عد إلى المؤقّت.|Play one round in calm mode, then come back to the timer.'],
 order:['کوبەکانت لەبیر بوون، بەڵام ڕیزەکەیان تێکەڵ بوو.|تذكّرت المكعبات، لكن ترتيبها اختلط.|You remembered the cubes, but their order got mixed up.','لەگەڵ هەر ڕووناکییەک لە دڵەوە بژمێرە: یەک، دوو، سێ.|مع كل ضوء عُدّ في سرّك: واحد، اثنان، ثلاثة.|Count silently with each light: one, two, three.'],
 place:['شوێنی کوبەکان گرانتر بوو لە ڕیزەکەیان.|كان مكان المكعبات أصعب عليك من ترتيبها.|The places were harder for you than the order.','کوبەکان بە هێڵێک پێکەوە ببەستە، وەک ڕێگایەک یان پیتێک.|اربط المكعبات بخط واحد، كطريق أو حرف.|Join the cubes with one line, like a path or a letter.'],
 back:['ئاستە پێچەوانەکان گرانترین بوون بۆت.|كانت المستويات العكسية هي الأصعب عليك.|The backwards levels were your hardest.','سەرەتا ڕیزەکە لە پێشەوە بڵێرەوە، پاشان دوو دوو لە کۆتاییەوە بیگێڕەرەوە.|كرّر الترتيب من البداية أولاً، ثم ارجع به من النهاية اثنين اثنين.|Run through it forwards once, then hand it back from the end two at a time.'],
 shift:['دوای گۆڕینی یاساکە زیاتر هەڵەت کرد یان خاوتر بوویت.|بعد تغيّر القاعدة أخطأت أكثر أو أبطأت.|You slipped or slowed most just after the rule changed.','کە یاساکە گۆڕا، ناوی یاسا نوێیەکە بە یەک وشە بڵێ.|حين تتغيّر القاعدة قل اسمها الجديد بكلمة واحدة.|When the rule changes, say the new one out loud in a single word.'],
 not:['یاسای «جگە لە…» گرانترین بوو بۆت.|كانت قاعدة «ما عدا…» هي الأصعب عليك.|The “anything but” rule was your hardest.','بیگۆڕە بۆ یاسایەکی ئەرێنی: «بۆ کام ڕەنگ بڕۆم؟»|حوّلها إلى قاعدة مباشرة: «إلى أي لون أذهب؟»|Turn it into a “go” rule: which colour do I want?'],
 clash:['کاتێک باڵندەکانی تر بەرەو لایەکی تر دەفڕین، سەرنجیان ڕادەکێشایت.|حين طارت الطيور الأخرى باتجاه آخر جذبت انتباهك.|When the other birds flew another way, they pulled you with them.','پێش دەرکەوتنیان چاوت لەسەر ناوەڕاستی شاشە جێگیر بکە.|ثبّت عينيك على وسط الشاشة قبل ظهورها.|Fix your eyes on the centre of the screen before they appear.'],
 anti:['باڵندەی زێڕینی ناوەڕاست گرانترین بوو: وەڵامی پێچەوانەی دەوێت.|كان الطائر الذهبي في الوسط هو الأصعب: يحتاج إلى الجواب المعاكس.|The gold middle bird was hardest, because it needs the opposite answer.','سەرەتا ڕەنگەکەی ببینە، پاشان ئاراستەکەی.|انظر إلى لونه أولاً ثم إلى اتجاهه.|Look at its colour first, then its direction.'],
 same:['زۆرجار گوتت «ئاوێنەیی» کاتێک هەمان شێوە بوون.|قلت «مرآة» كثيراً حين كان الشكل نفسه.|You often said “mirror” when the figures were the same.','یەک کۆتایی شێوەکە هەڵبژێرە و لە خەیاڵدا بەدوایدا بڕۆ.|اختر طرفاً واحداً من الشكل واتبعه في خيالك.|Choose one end of the figure and follow it in your mind.'],
 mirror:['زۆرجار گوتت «هەمان شێوە» کاتێک وێنەی ئاوێنە بوون.|قلت «نفس الشكل» كثيراً حين كانت صورة مرآة.|You often said “same” when it was a mirror image.','سەیری دوا چەمانەوە بکە: بۆ چەپ دەچێت یان ڕاست؟|انظر إلى آخر انحناءة: هل تتجه يساراً أم يميناً؟|Check the last bend: does it go left or right?'],
 flip:['یاسای پێچەوانە گرانترین بوو بۆت.|كانت القاعدة المعكوسة هي الأصعب عليك.|The “opposite” rule was your hardest.','سەرەتا وەڵامە ئاساییەکە بدۆزەرەوە، پاشان لایەکەی بگۆڕە.|جد الجواب العادي أولاً ثم اعكس الجهة.|Find the ordinary answer first, then swap sides.'],
 miss:['چەند جارێک هەمان ستوون بوو و لێت تێپەڕی.|مرّ عليك العمود نفسه عدة مرات دون أن تضغط.|Several matches went by without a press.','ژمارەیەک بدە بە هەر ستوونێک و دوا ژمارەکان لە دڵەوە دووبارە بکەرەوە.|أعطِ كل عمود رقماً وكرّر آخر الأرقام في سرّك.|Give each pillar a number and repeat the last few to yourself.'],
 fa:['زۆرجار دەستت لێ دا کاتێک هەمان ستوون نەبوو.|ضغطت كثيراً حين لم يكن العمود نفسه.|You often pressed when it wasn’t a match.','تەنها کاتێک دەست لێ بدە کە دڵنیایت. لێگەڕان لە گومان هەڵە نییە.|اضغط فقط حين تكون متأكداً. ترك المشكوك فيه ليس خطأ.|Press only when you’re sure. Letting a doubtful one go is fine.'],
 stop:['ڕاگرتنی دەستت گرانتر بوو لە دەستلێدان.|كان إيقاف يدك أصعب من الضغط.|Holding back was harder for you than tapping.','چاوەڕێ بکە تا باڵەکانی ببینیت، پاشان بڕیار بدە.|انتظر حتى ترى الجناحين ثم قرّر.|Wait until you see the wings, then decide.'],
 go:['چەند پەپوولەیەک ڕۆیشتن پێش ئەوەی دەستیان لێ بدەیت.|طارت بعض الفراشات قبل أن تلمسها.|Some butterflies left before you tapped.','سەیری گوڵی ناوەڕاست بکە، نەک لایەکان.|انظر إلى الزهرة الوسطى لا إلى الجانبين.|Rest your eyes on the middle flower, not the sides.'],
 fall:['تۆپەکە زۆر کەوت. زۆرجار هۆکارەکەی لارکردنەوەی زۆرە.|سقطت الكرة كثيراً، وغالباً بسبب الإمالة الزائدة.|The ball fell often. That usually comes from tilting too far.','کەمێک لاری بکەرەوە و پێش گۆشەکە بەری بدە.|أمِل قليلاً واترك اللوح قبل الزاوية.|Tilt a little, and let go before the corner.'],
 mixed:['هەڵەکانت لە چەند جۆرێک بوون. هیچیان زۆر زاڵ نەبوو.|كانت أخطاؤك متنوعة ولم يغلب نوع واحد.|Your mistakes were mixed, with no single kind standing out.','پشوویەکی کورت بدە، پاشان خولێکی تر بکە.|خذ استراحة قصيرة ثم العب جولة أخرى.|Take a short break, then play one more.']
};
const rate=(l,tag)=>{const x=l.filter(e=>e.tag===tag);return {n:x.length,bad:x.filter(e=>!e.ok).length,err:x.length?x.filter(e=>!e.ok).length/x.length:0,t:(y=>y.length?y.reduce((a,e)=>a+e.t,0)/y.length:0)(x.filter(e=>e.ok&&e.t))}};
// The kind of mistake that stood out in this round
function finding(id,st){
 const l=st.log||[],bad=l.filter(e=>!e.ok),R=k=>rate(l,k);
 if(id==='zen3d')return (st.falls||0)>=5?'fall':'clean';
 if(id==='matrix3d'){if(l.length<3)return 'few';const n=k=>bad.filter(e=>e.tag===k).length,m=Math.max(n('order'),n('place'),n('back'));return !bad.length?'clean':n('back')===m?'back':n('order')===m?'order':'place'}
 if(l.length<8)return 'few';
 if(bad.length<=Math.max(1,l.length*.08)&&id!=='sort3d'&&id!=='birds3d')return 'clean';
 if(bad.length>=4&&bad.filter(e=>e.late).length>bad.length*.6)return 'late';
 if(id==='tunnel3d'){const a=R('not'),b=R('shift');return a.bad&&a.bad>=b.bad?'not':b.bad&&b.bad>=bad.length/2?'shift':'mixed'}
 if(id==='birds3d'){const a=R('clash'),b=R('same'),c=R('anti');if(c.n>=3&&c.bad>=2&&c.err>a.err)return 'anti';if(a.n>=4&&b.n>=3&&(a.err>b.err+.1||a.t>b.t*1.12))return 'clash'}
 if(id==='twist3d'){const a=R('same'),b=R('mirror');if(Math.abs(a.bad-b.bad)>=2)return a.bad>b.bad?'same':'mirror'}
 if(id==='sort3d'){const a=R('shift'),b=R('stay'),c=R('flip');if(c.n>=3&&c.bad>=2&&c.err>a.err)return 'flip';if(a.n>=3&&b.n>=4&&(a.err>b.err+.1||a.t>b.t*1.12))return 'shift'}
 if(id==='nback3d'){const a=R('hit').bad,b=R('fa').bad;if(Math.abs(a-b)>=2)return a>b?'miss':'fa'}
 if(id==='garden3d'){const a=R('stop').bad,b=R('go').bad;if(Math.abs(a-b)>=2)return a>b?'stop':'go'}
 return bad.length<=Math.max(1,l.length*.08)?'clean':'mixed';
}
// Two times that can be compared, when both kinds came up often enough
function compare(id,st){
 if(st.calm)return null;const k={birds3d:['same','clash'],sort3d:['stay','shift']}[id];if(!k)return null;
 const a=rate(st.log||[],k[0]),b=rate(st.log||[],k[1]);if(a.n<4||b.n<3||!a.t||!b.t||Math.abs(a.t-b.t)<.08*a.t)return null; // a tiny gap is only chance
 return {a:a.t,b:b.t,label:id==='birds3d'?['هەموو یەک ئاراستە|الكل باتجاه واحد|All one way','ئاراستەی جیاواز|اتجاهات مختلفة|Different ways']:['هەمان یاسا|القاعدة نفسها|Same rule','یاسای نوێ|قاعدة جديدة|New rule']};
}
// Where the next round starts: a little below what the player just managed
function nextLevel(id,st){
 if(id==='zen3d')return st.phase==='won'?1:st.level;
 if(id==='nback3d')return Math.max(1,st.level||1);
 if(id==='matrix3d'||id==='tunnel3d')return Math.max(1,(st.level||1)-2);
 return Math.max(1,Math.floor(((st.level||1)+(st.top||1))/2)-1);
}
// One game of each kind: the one played longest ago
function plan(hist,day){
 return Object.values(SKILL).map((ids,k)=>{const last=id=>hist[id]?.length?hist[id].at(-1)[0]:0;return ids.slice().sort((a,b)=>last(a)-last(b)||((ids.indexOf(a)+day)%ids.length)-((ids.indexOf(b)+day)%ids.length))[0]});
}
window.ArenaCoach={T,finding,compare,nextLevel,plan,SKILL};
})();
