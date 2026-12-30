// Answers stay in memory. Only a general practice counter can be saved with consent.
(()=>{
'use strict';
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],stage=$('stage'),root=document.documentElement;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),path=['safe'],heavy=false,move=false;
const t=s=>s.split('|')[i],arrow=()=>i===2?' →':' ←';
const course=(p,h='')=>()=>p+'.html?lang='+langs[i]+(h?'#'+h:''),topic=p=>()=>langs[i]+'-'+p+'.html',home=h=>()=>['./','ar.html','en.html'][i]+h;
const DOC=[()=>home('#doctors')(),'پسپۆڕێک بدۆزەرەوە|ابحث عن مختص|Find a specialist'],VISIT=[course('visit'),'ئامادەکاری بۆ پزیشک|التحضير لزيارة الطبيب|Prepare for a doctor visit'],NOW=[course('now'),'ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?'],CBT=[course('course'),'کۆرسی CBT|دورة CBT|CBT course'];
const C={
 dep:[course('depression-course'),'🌧️ کۆرسی خەمۆکی|🌧️ دورة الاكتئاب|🌧️ Depression course'],
 anx:[course('anxiety-course'),'🌀 کۆرسی نیگەرانی|🌀 دورة القلق|🌀 Worry and anxiety course'],
 pan:[course('panic-course'),'💓 کۆرسی پانیک|💓 دورة الهلع|💓 Panic course'],
 ocd:[course('ocd-course'),'🔁 کۆرسی وەسواس|🔁 دورة الوسواس|🔁 OCD course'],
 soc:[course('social-course'),'👥 کۆرسی ترس لە خەڵک|👥 دورة القلق الاجتماعي|👥 Social anxiety course'],
 slp:[course('sleep-course'),'🌙 کۆرسی خەو|🌙 دورة النوم|🌙 Sleep course']
};
/* Questions: o = [icon, answer, next step] */
const Q={
 safe:{h:'سەرەتا سەلامەتیت|سلامتك أولاً|Your safety first',p:'ئایا یەکێک لەمانە ئێستا ڕاستە؟|هل ينطبق شيء من هذا الآن؟|Is any of this true right now?',red:1,o:[
  ['🆘','بیر لە کۆتاییهێنان بە ژیانم یان زیانگەیاندن دەکەمەوە|أفكر في إنهاء حياتي أو في الأذى|I’m thinking of ending my life, or of hurting myself or someone','rLife'],
  ['🚑','ئازاری سنگی نوێ، هەناسەتەنگیی قورس یان لەهۆشچوون|ألم صدر جديد أو ضيق نفس شديد أو إغماء|New chest pain, severe breathlessness or fainting','rBody'],
  ['🏠','کەسێک لێم دەدات یان هەڕەشەم لێ دەکات|شخص يضربني أو يهددني|Someone is hitting or threatening me','rDanger'],
  ['👁️','شتێک دەبیستم یان دەبینم کە خەڵکی تر نایبینن، یان چەند شەوە زۆر کەم دەخەوم و وزەم زۆر زۆرە|أسمع أو أرى ما لا يراه الآخرون، أو أنام قليلاً جداً منذ ليالٍ وطاقتي عالية جداً|I hear or see things others don’t, or I’ve barely slept for nights but I’m full of energy','rMind'],
  ['','هیچیان. بەردەوام بە|لا شيء منها. أكمل|None of these. Continue','who']]},
 who:{h:'ئەمە بۆ کێیە؟|لمن هذا؟|Who is this for?',o:[['🙋','بۆ خۆم|لي|For me','main'],['🤝','بۆ کەسێک کە خۆشم دەوێت|لشخص أحبه|For someone I care about','other']]},
 main:{h:'چی زیاتر ژیانت قورس دەکات؟|ما الذي يثقل حياتك أكثر؟|What makes life hardest right now?',p:'ئەگەر چەند شتێکن، ئەوەیان هەڵبژێرە کە زیاتر ڕێگریت لێ دەکات.|إن كانت أموراً عدة فاختر أكثرها إعاقة لك.|If it’s several things, choose the one that holds you back most.',o:[
  ['🌧️','دڵتەنگم یان چێژ لە هیچ نابینم|حزين أو لا أستمتع بشيء|I feel low or enjoy nothing','low'],
  ['🌀','هەمیشە نیگەرانم و زۆر بیر دەکەمەوە|قلق دائماً وأفكر كثيراً|I’m always worrying and overthinking','worry'],
  ['💓','لەناکاو ترسێکی زۆر دێت و دڵم خێرا لێ دەدات|يأتيني خوف شديد مفاجئ ويخفق قلبي|Sudden, intense fear with a racing heart','attack'],
  ['🔁','بیرێک نایەڵێت، و کارێک دووبارە دەکەمەوە|فكرة لا تتركني وأكرر فعلاً|A thought won’t leave me and I repeat an action','repeat'],
  ['🌙','ناتوانم باش بخەوم|لا أستطيع النوم جيداً|I can’t sleep well','sleep'],
  ['🧩','ڕووداوێکی قورس هەر دەگەڕێتەوە بۆ مێشکم|حدث صعب يعود إلى ذهني|A terrible event keeps coming back to me','rTrauma'],
  ['💬','شتێکی ترە یان نازانم|شيء آخر أو لا أعرف|Something else, or I’m not sure','unsure']]},
 low:{h:'کامەیان لە تۆ نزیکترە؟|أيها أقرب إليك؟|Which is closest to you?',o:[
  ['📅','زۆربەی ڕۆژەکان، دوو هەفتە یان زیاتر|معظم الأيام، أسبوعين أو أكثر|Most days, for two weeks or more','life:rLow'],
  ['🌤️','چەند ڕۆژێکە|منذ بضعة أيام|Only for a few days','rFew'],
  ['🕯️','دوای مردنی کەسێک|بعد وفاة شخص|Since someone died','rGrief'],
  ['🎢','جاری وا هەیە بەپێچەوانەوە زۆر بەرزم: کەم دەخەوم، زۆر بەوزەم، زۆر خەرج دەکەم|أحياناً العكس: نوم قليل وطاقة عالية وإنفاق كثير|Sometimes the opposite: little sleep, high energy, wild spending','rUpDown'],
  ['👶','دوای منداڵبوون|بعد الولادة|Since having a baby','rBaby']]},
 worry:{h:'زیاتر لەسەر چی؟|عن ماذا غالباً؟|What is it mostly about?',o:[
  ['🗂️','زۆر شتی ژیانی ڕۆژانە|أمور يومية كثيرة|Many everyday things','life:rWorry'],
  ['👥','خەڵک چیم لەبارەوە دەڵێن|ما يقوله الناس عني|What people think of me','life:rSocial'],
  ['🩺','ترسی نەخۆشیی قورس|الخوف من مرض خطير|Having a serious illness','life:rHealth'],
  ['🔁','یەک بیر، و دەبێت بپشکنم، بشۆم یان بپرسم تا ئارام بم|فكرة واحدة، ويجب أن أتحقق أو أغسل أو أسأل لأرتاح|One thought, and I must check, wash or ask to feel calm','life:rOcd']]},
 attack:{h:'ترسەکە زیاتر کەی دێت؟|متى يأتي الخوف غالباً؟|When does the fear usually come?',o:[
  ['⚡','لەناکاو، و دەترسم دووبارە بێتەوە|فجأة، وأخاف أن يعود|Out of the blue, and I dread the next one','life:rPanic'],
  ['👥','تەنها لەبەردەم خەڵک|فقط أمام الناس|Only in front of people','life:rSocial'],
  ['🕷️','لە یەک شت یان شوێن، وەک سەگ یان بەرزی|من شيء أو مكان محدد، ككلب أو ارتفاع|With one thing or place, like dogs or heights','life:rPhobia'],
  ['🧩','کاتێک ڕووداوێکی قورسم بیر دێتەوە|حين أتذكر حدثاً صعباً|When I’m reminded of a terrible event','rTrauma']]},
 repeat:{h:'بیرەکە چۆنە؟|كيف هي الفكرة؟|What is the thought like?',o:[
  ['🧼','نامەوێت، و بە شۆردن، پشکنین، ژماردن یان دووبارەکردنەوەی دەستنوێژ ئارام دەبمەوە|لا أريدها، وأهدأ بالغسل أو التحقق أو العدّ أو إعادة الوضوء|Unwanted, and I calm it by washing, checking, counting or repeating ablution','life:rOcd'],
  ['🗂️','نیگەرانییە لەسەر کێشەی ڕۆژانە|قلق من مشكلات يومية|Worry about everyday problems','life:rWorry'],
  ['🌧️','بیر لە هەڵە و ڕابردووم دەکەمەوە|أفكر في أخطائي وماضيّ|Going over my mistakes and my past','life:rLow']]},
 sleep:{h:'چی خەوت لێ دەگرێت؟|ما الذي يمنع نومك؟|What keeps you from sleeping?',o:[
  ['🛏️','ڕادەکشێم و خەوم نایەت، یان بە شەو بە خەبەر دێم|أستلقي ولا أنام، أو أستيقظ ليلاً|I lie awake, or wake in the night','life:rSleep'],
  ['🌀','نیگەرانی، بە ڕۆژیش|القلق، نهاراً أيضاً|Worry, which I have by day too','life:rWorry'],
  ['🌧️','دڵتەنگی، بە ڕۆژیش|الحزن، نهاراً أيضاً|Low mood, which I have by day too','life:rLow'],
  ['😮‍💨','زۆر پرخە دەکەم یان هەناسەم دەوەستێت|أشخر كثيراً أو يتوقف نفسي|I snore heavily or stop breathing','rApnoea'],
  ['😱','خەونی ناخۆش|كوابيس|Nightmares','rNight']]},
 unsure:{h:'کامەیان نزیکترە؟|أيها أقرب؟|Which is closest?',o:[
  ['🔥','تووڕەیی|الغضب|Anger','rAnger'],['👥','شەرم یان ترس لە خەڵک|خجل أو خوف من الناس|Shyness or fear of people','life:rSocial'],['💍','هاوسەر یان خێزان|الزواج أو العائلة|Marriage or family','rFamily'],['🧠','سەرنج و لەبیرچوون|التركيز والنسيان|Focus and forgetting','rFocus'],['🚬','گیرۆدەبوون|الإدمان|Addiction','rAddict'],['🌱','تەنها دەمەوێت خۆم باشتر بناسم|أريد فقط أن أفهم نفسي|I just want to understand myself','rLearn']]},
 other:{h:'چی لەو کەسەدا دەبینیت؟|ماذا تلاحظ عليه؟|What do you see in them?',o:[
  ['🌧️','دڵتەنگ و دوورەپەرێزە|حزين ومنعزل|Low and withdrawn','oLow'],['🔁','زۆر دەپشکنێت، دەشوات یان دەپرسێت|يتحقق أو يغسل أو يسأل كثيراً|Checks, washes or asks a lot','oOcd'],['🌀','هەمیشە نیگەرانە|قلق دائماً|Always worried','oWorry'],['👁️','شتی سەیر دەڵێت، یان خەڵک بە دوژمن دەبینێت|يقول أشياء غريبة أو يرى الناس أعداء|Says strange things, or believes people are against them','oMind'],['💬','نازانم چۆن قسەی لەگەڵ بکەم|لا أعرف كيف أكلّمه|I don’t know how to talk to them','oTalk']]},
 life:{h:'چەند ژیانت تێک دەدات؟|كم يعطّل حياتك؟|How much does it disrupt your life?',o:[
  ['🌿','ناخۆشە، بەڵام ڕۆژەکەم بەڕێوە دەچێت|مزعج، لكنني أدير يومي|It’s hard, but I get through my day',''],
  ['🧱','زۆر: کار، خوێندن، خواردن یان خۆپاکڕاگرتنم پێ ناکرێت|كثيراً: لا أستطيع العمل أو الدراسة أو الأكل أو الاعتناء بنفسي|A lot: I can’t work, study, eat or look after myself','!']]}
};
const calls=(...n)=>n.map(k=>({122:['122','فریاکەوتن (کوردستان)|الطوارئ (كوردستان)|Emergency (Kurdistan)'],911:['911','عێراق، دەرەوەی کوردستان|العراق خارج كوردستان|Iraq outside Kurdistan'],104:['104','پۆلیس|الشرطة|Police'],119:['119','پاراستنی خێزان (کوردستان)|حماية الأسرة (كوردستان)|Family helpline (Kurdistan)']})[k]);
/* Results: m = the one main step, a = also useful, d = see a doctor when */
const R={
 rLife:{h:'ئێستا بەتەنها مەمێنەوە|لا تبقَ وحدك الآن|Don’t stay alone right now',w:'سوپاس کە گوتت. ئێستا پەیوەندی بکە یان بچۆ بۆ نزیکترین فریاکەوتن. بە کەسێکی نزیک بڵێ لەگەڵت بمێنێتەوە و هەر شتێک کە دەتوانێت زیان بگەیەنێت دوور بخاتەوە.|شكراً لأنك قلتها. اتصل الآن أو اذهب إلى أقرب طوارئ. اطلب من شخص قريب أن يبقى معك ويُبعد كل ما قد يؤذي.|Thank you for saying it. Call now or go to the nearest emergency department. Ask someone close to stay with you and move anything harmful out of reach.',c:calls(122,911),a:[[()=>['./#help','ar.html#support','en.html#support'][i],'یارمەتیی زیاتر|مساعدة أكثر|More help']]},
 rBody:{h:'سەرەتا پزیشک، ئێستا|الطبيب أولاً، الآن|See a doctor first, now',w:'لەوانەیە پانیک بێت، بەڵام ئەمە بە خۆت بڕیار مەدە. سەرەتا دەبێت دڵ و سییەکان بپشکنرێن.|قد يكون هلعاً، لكن لا تقرر ذلك بنفسك. يجب فحص القلب والرئتين أولاً.|It may be panic, but don’t decide that yourself. Your heart and lungs need checking first.',c:calls(122,911),a:[[C.pan[0],'دوای پشکنین: کۆرسی پانیک|بعد الفحص: دورة الهلع|After the check-up: panic course']]},
 rDanger:{h:'ئەمە هەڵەی تۆ نییە|هذا ليس ذنبك|This is not your fault',w:'سەلامەتیت لە هەموو کۆرسێک گرنگترە. ئەگەر ئێستا لە مەترسیدایت، بچۆ شوێنێکی سەلامەت و پەیوەندی بکە. ئەگەر مۆبایلەکەت دەپشکنرێت، مێژووی وێبگەڕەکەت بسڕەوە یان لە مۆبایلێکی ترەوە پەیوەندی بکە.|سلامتك أهم من أي دورة. إن كنت في خطر الآن فاذهب إلى مكان آمن واتصل. إن كان هاتفك مراقباً فامسح سجل المتصفح أو اتصل من هاتف آخر.|Your safety matters more than any course. If you’re in danger now, get somewhere safe and call. If someone checks your phone, clear your browser history or call from another phone.',c:calls(104,119,911)},
 rMind:{h:'هەر ئەمڕۆ پزیشک ببینە|راجع طبيباً اليوم|See a doctor today',w:'ئەمە چارەسەری هەیە، و هەرچەندە زووتر باشترە. کۆرس لێرەدا بەس نییە. لەگەڵ کەسێکی جێی متمانە بچۆ، شۆفێری مەکە و بڕیاری گەورە مەدە. ئەگەر تازە منداڵت بووە، ئەمە حاڵەتی فریاکەوتنە: ئێستا بچۆ بۆ نەخۆشخانە.|لهذا علاج، وكلما كان أبكر كان أفضل. الدورة لا تكفي هنا. اذهب مع شخص تثق به، ولا تقُد ولا تتخذ قرارات كبيرة. وإن كنتِ قد ولدتِ حديثاً فهذه حالة طارئة: اذهبي إلى المستشفى الآن.|This can be treated, and sooner is better. A course isn’t enough here. Go with someone you trust, don’t drive and don’t make big decisions. If you’ve recently had a baby, this is an emergency: go to hospital now.',c:calls(122,911),a:[DOC,[topic('psychosis'),'سایکۆز|الذهان|About psychosis'],[topic('bipolar'),'دووجەمسەری|ثنائي القطب|About bipolar disorder']]},
 rLow:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'هەنگاوی زۆر بچووکی تێدایە. ئەگەر ماندوویت، ڕۆژی یەک پەرەگراف بەسە.|فيها خطوات صغيرة جداً. إن كنت متعباً ففقرة في اليوم تكفي.|It uses very small steps. If you’re tired, one paragraph a day is enough.',m:C.dep,a:[C.slp,[course('depression-course','family'),'وانەیەک بۆ خێزانەکەت|درس لعائلتك|A lesson for your family']]},
 rFew:{h:'با نەرم دەست پێ بکەین|لنبدأ بلطف|Let’s start gently',w:'چەند ڕۆژێکی ناخۆش بەشێکە لە ژیان. هەنگاوێکی بچووک بەسە. ئەگەر دوو هەفتەی خایاند، بگەڕێوە و کۆرسی خەمۆکی ببینە.|بضعة أيام سيئة جزء من الحياة. تكفي خطوة صغيرة. إن استمر أسبوعين فعُد إلى دورة الاكتئاب.|A few bad days are part of life. One small step is enough. If it lasts two weeks, come back and see the depression course.',m:NOW,a:[C.dep]},
 rGrief:{h:'خەمەکەت سروشتییە|حزنك طبيعي|Your grief is natural',w:'پێویست ناکات خێرا «باش» ببیت. ئەگەر دوای چەند مانگێک هێشتا ژیانت وەستاوە، یان دەتەوێت لەگەڵ ئەو کەسە بیت، لەگەڵ پزیشک قسە بکە.|لا يلزم أن «تتحسن» بسرعة. إن بقيت حياتك متوقفة بعد أشهر، أو تمنيت اللحاق بمن فقدت، فتحدث مع طبيب.|You don’t have to be “fine” quickly. If life is still on hold after many months, or you wish you could join the person who died, talk to a doctor.',m:[topic('grief'),'🕯️ خەم و لەدەستدان|🕯️ الحزن والفقد|🕯️ Grief and loss'],a:[C.dep,DOC]},
 rUpDown:{h:'سەرەتا دەروونپزیشک ببینە|راجع طبيباً نفسياً أولاً|See a psychiatrist first',w:'کەوتن و بەرزبوونەوەی مەزاج پێویستی بە هەڵسەنگاندنە پێش هەر کۆرسێک یان دەرمانێک، چونکە هەندێک دەرمانی خەمۆکی بەتەنها دەکرێت حاڵەتەکە خراپتر بکات.|تقلّب المزاج صعوداً وهبوطاً يحتاج تقييماً قبل أي دورة أو دواء، لأن بعض أدوية الاكتئاب وحدها قد تزيد الحالة سوءاً.|Mood that swings low and high needs an assessment before any course or medicine, because some antidepressants on their own can make it worse.',m:DOC,a:[[topic('bipolar'),'دووجەمسەری بخوێنەرەوە|اقرأ عن ثنائي القطب|Read about bipolar disorder'],VISIT]},
 rBaby:{h:'تۆ دایکێکی خراپ نیت|لستِ أماً سيئة|You are not a bad mother',w:'خەمۆکیی دوای منداڵبوون باوە و چارەسەری هەیە. ئەم هەفتەیە بە پزیشک بڵێ، بەتایبەت ئەگەر شیر دەدەیت، چونکە پلانی دەرمان جیاوازە.|اكتئاب ما بعد الولادة شائع وله علاج. أخبري طبيباً هذا الأسبوع، خاصة إن كنتِ ترضعين، فخطة الدواء تختلف.|Depression after birth is common and treatable. Tell a doctor this week, especially if you’re breastfeeding, because the medicine plan is different.',m:[topic('postnatal'),'👶 دوای منداڵبوون|👶 ما بعد الولادة|👶 After having a baby'],a:[C.dep,DOC],d:'ئەگەر چەند شەوێک ناخەویت و زۆر بەوزەیت، شێواویت، یان بیری زیانگەیاندن بە خۆت یان منداڵەکەت هەیە، ئێستا بچۆ بۆ نەخۆشخانە یان پەیوەندی بە ١٢٢ بکە.|إن لم تنامي ليالي مع طاقة عالية، أو كنتِ مشوشة، أو فكرتِ في إيذاء نفسك أو طفلك، فاذهبي إلى المستشفى الآن أو اتصلي بـ١٢٢.|If you don’t sleep for nights yet feel full of energy, feel confused, or think of harming yourself or your baby, go to hospital now or call 122.'},
 rWorry:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'فێرت دەکات نیگەرانیی کرداری لە گریمانەیی جیا بکەیتەوە و کاتێکی بۆ دابنێیت.|تعلّمك فصل القلق العملي عن الافتراضي وتخصيص وقت له.|It teaches you to separate practical from hypothetical worry and give worry its own time.',m:C.anx,a:[[course('worry-journal'),'دەفتەری نیگەرانی|دفتر القلق|Worry journal'],C.slp]},
 rSocial:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'شەرم کێشە نییە. کۆرسەکە یارمەتیت دەدات کاتێک ترس لە حوکمی خەڵک ڕێگریت لێ دەکات لەوەی دەتەوێت.|الخجل ليس مشكلة. تساعدك الدورة حين يمنعك الخوف من حكم الناس مما تريد.|Shyness isn’t the problem. The course helps when fear of being judged keeps you from what you want.',m:C.soc,a:[[course('brave'),'🌱 هەنگاوی بوێری|🌱 خطوات شجاعة صغيرة|🌱 Small brave steps'],[topic('social'),'زیاتر لەسەر ترسی کۆمەڵایەتی|المزيد عن القلق الاجتماعي|More on social anxiety']],d:'ئەگەر خەڵک بەڕاستی ئازارت دەدەن یان هەڕەشەت لێ دەکەن، ئەوە شەرم نییە. داوای یارمەتی لە کەسێکی جێی متمانە بکە.|إن كان الناس يؤذونك أو يهددونك فعلاً فهذا ليس خجلاً. اطلب مساعدة شخص تثق به.|If people really are hurting or threatening you, that isn’t shyness. Ask someone you trust for help.'},
 rHealth:{h:'لەم وانەیەوە دەست پێ بکە|ابدأ بهذا الدرس|Start with this lesson',w:'یەک جار پشکنینی گونجاو بکە، پاشان لەم وانەیەدا فێر ببە چۆن لە گەڕان و پشکنینی بێکۆتا ڕزگارت بێت.|أجرِ الفحص المناسب مرة، ثم تعلّم هنا كيف تخرج من البحث والفحص بلا نهاية.|Have a proper check-up once, then learn here how to step out of endless searching and checking.',m:[course('course','health'),'🩺 وانەی ترس لە نەخۆشی|🩺 درس الخوف من المرض|🩺 Lesson: fear of illness'],a:[[topic('health-anxiety'),'نیگەرانیی تەندروستی|القلق الصحي|About health anxiety'],C.anx]},
 rOcd:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'بیری ناخوازراو مانای ئەوە نییە تۆ کەسێکی خراپیت. کۆرسەکە وانەیەکی تایبەتی لەسەر دەستنوێژ و نوێژیش هەیە.|الفكرة غير المرغوبة لا تعني أنك سيئ. وفي الدورة درس خاص عن الوضوء والصلاة.|An unwanted thought doesn’t make you a bad person. The course also has a lesson on ablution and prayer.',m:C.ocd,a:[[course('ocd-course','family'),'وانەیەک بۆ خێزانەکەت|درس لعائلتك|A lesson for your family']]},
 rPanic:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'ئەگەر هێشتا هیچ پزیشکێک نەیبینیویت، یەک جار پشکنین بکە، چونکە تایرۆید و دڵ دەکرێت هەمان هەست دروست بکەن.|إن لم يفحصك طبيب بعد فافعل ذلك مرة، فالغدة الدرقية والقلب قد يسببان الإحساس نفسه.|If no doctor has seen you yet, get checked once, because thyroid and heart problems can feel the same.',m:C.pan,a:[NOW,C.anx]},
 rPhobia:{h:'لەمەوە دەست پێ بکە|ابدأ من هنا|Start here',w:'ترسی دیاریکراو یەکێکە لەو کێشانەی باش وەڵامی چارەسەر دەدەنەوە: نزیکبوونەوەی هێواش، پلە بە پلە.|الخوف المحدد من أكثر المشكلات استجابة للعلاج: اقتراب بطيء، درجة درجة.|A specific fear is among the problems that respond best to treatment: approaching it slowly, step by step.',m:[topic('phobias'),'🕷️ فۆبیا|🕷️ الرهاب|🕷️ Phobias'],a:[[topic('agoraphobia'),'ترس لە شوێنی قەرەباڵغ یان دوور|الخوف من الأماكن المزدحمة أو البعيدة|Fear of crowds or being far from home'],CBT]},
 rSleep:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'لە سبەی بەیانییەوە ڕۆژانەی خەو پڕ بکەرەوە، و لە هەمان کاتدا وانەکان بخوێنەرەوە.|املأ يوميات النوم من صباح الغد واقرأ الدروس في الوقت نفسه.|Fill in the sleep diary from tomorrow morning and read the lessons alongside it.',m:C.slp,a:[[course('sleep-diary'),'ڕۆژانەی خەو|يوميات النوم|Sleep diary']]},
 rApnoea:{h:'سەرەتا پزیشک ببینە|راجع طبيباً أولاً|See a doctor first',w:'لەوانەیە وەستانی هەناسە بێت لە خەودا. ئەمە پشکنین و چارەسەری تایبەتی دەوێت. تا ئەو کاتە بە خەواڵوویی شۆفێری مەکە و حەبی خەو مەخۆ.|قد يكون انقطاع النفس أثناء النوم. يحتاج فحصاً وعلاجاً خاصاً. حتى ذلك الحين لا تقُد وأنت ناعس ولا تأخذ حبوب نوم.|It may be sleep apnoea, which needs its own test and treatment. Until then, don’t drive when sleepy and don’t take sleeping pills.',m:DOC,a:[[topic('apnoea'),'وەستانی هەناسە لە خەودا|انقطاع النفس النومي|About sleep apnoea'],VISIT]},
 rNight:{h:'لەمەوە دەست پێ بکە|ابدأ من هنا|Start here',w:'خەونی ناخۆش هەندێک جار باوە. ئەگەر زۆرجار دەگەڕێتەوە یان پەیوەندی بە ڕووداوێکی قورسەوە هەیە، چارەسەری تایبەتی هەیە.|الكوابيس أحياناً شائعة. إن تكررت كثيراً أو ارتبطت بحدث صعب فلها علاج خاص.|An occasional nightmare is common. If they keep coming or are linked to a terrible event, there is specific treatment.',m:[topic('nightmares'),'😱 خەونی ناخۆش|😱 الكوابيس|😱 Nightmares'],a:[[topic('trauma'),'دوای ڕووداوێکی قورس|بعد حدث صعب|After a terrible event'],C.slp]},
 rTrauma:{h:'ئەمە بەتەنها مەکە|لا تفعل هذا وحدك|Don’t do this one alone',w:'یادەوەریی قورس چارەسەری باشی هەیە، بەڵام باشترە لەگەڵ پسپۆڕێکی ڕاهێنراودا. لێرەدا تەنها ڕێگەی هێوربوونەوە و زانیاری دەدەین. پێویست ناکات وردەکارییەکان بە کەس بڵێیت تا ئامادە نەبیت.|للذكريات الصعبة علاج جيد، لكن الأفضل مع مختص مدرّب. هنا نقدّم معلومات وطرق تهدئة فقط. لا يلزم أن تروي التفاصيل لأحد حتى تكون مستعداً.|Painful memories can be treated well, but best with a trained specialist. Here we offer only information and ways to steady yourself. You don’t have to tell anyone the details until you’re ready.',m:[topic('trauma'),'🧩 دوای ڕووداوێکی قورس|🧩 بعد حدث صعب|🧩 After a terrible event'],a:[DOC,NOW]},
 rAnger:{h:'لەمەوە دەست پێ بکە|ابدأ من هنا|Start here',w:'ڕۆژانە یەک هەنگاوی کورت، بۆ ئەوەی پێش تەقینەوە بوەستیت.|خطوة قصيرة كل يوم لتتوقف قبل الانفجار.|One short step a day, so you can stop before you explode.',m:[course('program','anger'),'🔥 بەرنامەی تووڕەیی|🔥 برنامج الغضب|🔥 Anger programme'],a:[[course('course','anger'),'وانەی تووڕەیی لە CBT|درس الغضب في CBT|CBT lesson on anger']],d:'ئەگەر دەترسیت زیان بە کەسێک بگەیەنیت، ئێستا لەو شوێنە دوور بکەوەرەوە و یارمەتی وەربگرە.|إن خشيت أن تؤذي أحداً فابتعد عن المكان الآن واطلب المساعدة.|If you fear you might hurt someone, leave the place now and get help.'},
 rFamily:{h:'لەمەوە دەست پێ بکە|ابدأ من هنا|Start here',w:'چەند ڕستەیەکی ئامادە بۆ گفتوگۆی قورس. ئەگەر لێدان یان هەڕەشە هەیە، ئەمە کێشەی گفتوگۆ نییە: پەیوەندی بە ١١٩ یان ١٠٤ بکە.|جمل جاهزة للحوارات الصعبة. إن كان هناك ضرب أو تهديد فليست مشكلة حوار: اتصل بـ١١٩ أو ١٠٤.|Ready sentences for hard conversations. If there’s violence or threats, it isn’t a communication problem: call 119 or 104.',m:[course('say'),'💬 چی بڵێم؟|💬 ماذا أقول؟|💬 What should I say?'],a:[[topic('family'),'خێزان|العائلة|Family'],[course('together'),'چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?']]},
 rFocus:{h:'لەمەوە دەست پێ بکە|ابدأ من هنا|Start here',w:'خەوی کەم، خەمۆکی و نیگەرانیش سەرنج تێک دەدەن. ئەگەر لە منداڵییەوە هەتە، بابەتی ADHD بخوێنەرەوە.|قلة النوم والاكتئاب والقلق تضعف التركيز أيضاً. إن كان معك منذ الطفولة فاقرأ عن ADHD.|Poor sleep, depression and anxiety also harm focus. If you’ve had this since childhood, read about ADHD.',m:[topic('memory'),'🧠 بیرەوەری|🧠 الذاكرة|🧠 Memory'],a:[[topic('adhd'),'ADHD|ADHD|ADHD'],[course('gym'),'ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym']],d:'ئەگەر لەبیرچوونەوەکە نوێیە و خراپتر دەبێت، یان لەناکاو قسەکردنت تێک چووە یان لایەکی جەستەت لاواز بووە، ئێستا پزیشک ببینە.|إن كان النسيان جديداً ويزداد، أو اضطرب كلامك فجأة أو ضعف جانب من جسمك، فراجع طبيباً الآن.|If forgetting is new and getting worse, or your speech suddenly changes or one side of your body is weak, see a doctor now.'},
 rAddict:{h:'داواکردنی یارمەتی بەهێزییە|طلب المساعدة قوة|Asking for help is strength',w:'گیرۆدەبوون نەخۆشییە، نەک لاوازیی ئیرادە. ئەلکهول یان حەبی ئارامکەرەوە کتوپڕ مەوەستێنە، چونکە دەکرێت مەترسیدار بێت. لەگەڵ پزیشک پلان دابنێ.|الإدمان مرض لا ضعف إرادة. لا توقف الكحول أو المهدئات فجأة، فقد يكون ذلك خطيراً. ضع خطة مع طبيب.|Addiction is an illness, not weak will. Don’t stop alcohol or sedatives suddenly, because that can be dangerous. Make a plan with a doctor.',m:DOC,a:[[topic('alcohol'),'ئەلکهول|الكحول|Alcohol'],[topic('smoking'),'جگەرە|التدخين|Smoking'],[topic('gambling'),'قومار|القمار|Gambling']]},
 rLearn:{h:'لەم کۆرسەوە دەست پێ بکە|ابدأ بهذه الدورة|Start with this course',w:'٢٤ وانەی کورت لەسەر ئەوەی بیر، هەست و کردار چۆن بەیەکەوە گرێ دراون.|٢٤ درساً قصيراً عن ترابط الفكر والشعور والفعل.|24 short lessons on how thoughts, feelings and actions connect.',m:['x','🌱 کۆرسی CBT|🌱 دورة CBT|🌱 CBT course'],a:[[course('academy'),'ئەکادیمیا|الأكاديمية|Academy'],[course('discover'),'خۆت بناسە|اكتشف نفسك|Discover yourself']]},
 oLow:{h:'وانەیەک بۆ تۆ|درس لك|A lesson for you',w:'فێرت دەکات چی بڵێیت و چی نەڵێیت. ئەگەر باسی مردن دەکات، ڕاستەوخۆ لێی بپرسە و بەتەنها جێی مەهێڵە.|يعلّمك ما تقول وما لا تقول. إن تحدث عن الموت فاسأله مباشرة ولا تتركه وحده.|It shows you what to say and what not to. If they talk about death, ask directly and don’t leave them alone.',m:[course('depression-course','family'),'🏠 بۆ خێزان و هاوڕێ|🏠 للعائلة والأصدقاء|🏠 For family and friends'],a:[[course('depression-course','safe'),'ئەگەر ژیان زۆر قورس بوو|إذا صارت الحياة ثقيلة جداً|If life feels too heavy'],DOC]},
 oOcd:{h:'وانەیەک بۆ تۆ|درس لك|A lesson for you',w:'دڵنیاکردنەوەی دووبارە بە نیازی باش دەکرێت وەسواس بەهێزتر بکات. لێرە ڕێگەیەکی نەرم هەیە.|تكرار الطمأنة بحسن نية قد يقوّي الوسواس. هنا طريقة لطيفة.|Repeated reassurance, though kind, can strengthen OCD. Here’s a gentler way.',m:[course('ocd-course','family'),'🏠 وەسواس و خێزان|🏠 الوسواس والعائلة|🏠 OCD and family'],a:[C.ocd,DOC]},
 oWorry:{h:'وانەیەک بۆ تۆ|درس لك|A lesson for you',w:'چۆن وەڵامی «دڵنیایت؟»ی دووبارە بدەیتەوە، بەبێ تووڕەیی و بەبێ بەڵێنی بێسوود.|كيف تجيب عن «متأكد؟» المتكررة دون غضب ودون وعود لا تفيد.|How to answer the repeated “Are you sure?” without anger or empty promises.',m:[course('anxiety-course','ask'),'📞 دڵنیاکردنەوە و خێزان|📞 الاطمئنان والعائلة|📞 Reassurance and family'],a:[C.anx,DOC]},
 oMind:{h:'یارمەتیی بدە پزیشک ببینێت|ساعده ليرى طبيباً|Help them see a doctor',w:'لەگەڵی مشتومڕ مەکە و گاڵتەی پێ مەکە. بڵێ: «دەبینم ئەمە زۆر ناڕەحەتت دەکات. با پێکەوە بچینە لای پزیشک.» لەم ڕۆژانەدا بچن، نەک لە مانگێکی تردا.|لا تجادله ولا تسخر منه. قل: «أرى أن هذا يزعجك كثيراً. لنذهب معاً إلى الطبيب». اذهبوا خلال أيام لا بعد شهر.|Don’t argue or tease. Say, “I can see this really upsets you. Let’s see a doctor together.” Go within days, not in a month.',m:DOC,a:[[topic('psychosis'),'سایکۆز|الذهان|About psychosis'],VISIT],d:'ئەگەر دەنگەکان فەرمانی زیانگەیاندنی پێ دەدەن، ناخوات و ناخواتەوە، یان هەڕەشە دەکات، پەیوەندی بە ١٢٢ یان ١٠٤ بکە.|إن كانت الأصوات تأمره بالأذى، أو لا يأكل ولا يشرب، أو يهدد، فاتصل بـ١٢٢ أو ١٠٤.|If voices tell them to cause harm, they won’t eat or drink, or they make threats, call 122 or 104.'},
 oTalk:{h:'چەند ڕستەیەکی ئامادە|جمل جاهزة|Ready sentences',w:'یەک ڕستەی نەرم هەڵبژێرە. پێویست ناکات چارەسەرت هەبێت، گوێگرتن بەسە بۆ دەستپێک.|اختر جملة لطيفة واحدة. لا يلزم أن يكون لديك الحل، فالاستماع يكفي للبداية.|Pick one gentle sentence. You don’t need the solution. Listening is enough to begin with.',m:[course('say'),'💬 چی بڵێم؟|💬 ماذا أقول؟|💬 What should I say?'],a:[[course('conversations'),'چیرۆکی گفتوگۆ|قصص الحوار|Conversation stories'],DOC]}
};
R.rLearn.m=[course('course'),R.rLearn.m[1]];
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
/* Back button of the phone returns to the previous question; answers never enter the address */
function step(next){path.push(next);history.pushState({n:path.length},'');move=true;draw()}
function choose(next){
 const last=path.at(-1);
 if(last.startsWith('life:')){path.push((next?'!':'')+last.slice(5));history.pushState({n:path.length},'');move=true;draw()}
 else step(next)
}
function restart(){path=['safe'];history.pushState({n:1},'');move=true;draw()}
// Only everyday routes have a practice plan. Urgent and high-impact routes bypass it.
const practices={
 rWorry:[
 'نیگەرانییەک هەڵبژێرە. ئەمڕۆ دەتوانیت شتێکی بچووک بۆی بکەیت؟|اختار شي واحد يشغل بالك. تگدر تسوي له خطوة صغيرة اليوم؟|Pick one worry. Is there a small part you can act on today?',
 'ئەگەر دەتوانیت کارێک بۆ نیگەرانییەکەت بکەیت، کاتێکی بۆ دابنێ. ئەگەر نا، سەرنج بدەرەوە بە کاری ئێستات.|إذا تگدر تسوي شي بخصوص قلقك، حدّد وقت إله. إذا ما تگدر، رجّع انتباهك للي تسويه هسه.|If you can act on a worry, choose a time for the first step. Otherwise, return your attention to what you’re doing.',
 'لەنێوان ئەوەی دەیزانیت و ئەوەی پێشبینی دەکەیت جیاوازی بکە.|فرّق بين الشي اللي تعرفه والشي اللي تتوقعه.|Name one fact and one prediction. Which one is shaping your next step?'],
 rLow:[
 'کارێکی بچووک هەڵبژێرە کە پێشتر حەزت لێبوو. بۆ دوو خولەک تاقی بکەرەوە.|اختار شي بسيط كنت تحبه وجرّبه لدقيقتين.|Pick something small you used to enjoy. Try it for two minutes.',
 'ئەگەر پێت خۆشە، سڵاوێک بۆ کەسێکی جێی متمانە بنێرە.|إذا تحب، ابعث سلام لشخص تثق بيه.|If you feel comfortable, send a short hello to someone you trust.',
 'کارێکی ڕۆژانە ئاسانتر بکە. تەنها یەک بەشی بچووکی بکە.|بسّط شغلة يومية وسوّي جزء صغير منها.|Make an everyday task easier. Do just one small part.'],
 rSleep:[
 'بۆ ئەمشەو کارێکی ئارام هەڵبژێرە، وەک خوێندنەوەی لاپەڕەیەک پێش خەو.|اختار شي هادئ لهالليلة، مثل قراءة صفحة قبل النوم.|Choose a quiet activity for tonight, like reading a page before bed.',
 'ببینە چ ڕووناکی یان دەنگێک دەتوانیت لە ژوورەکەت کەم بکەیتەوە.|شوف إذا تگدر تقلل ضوء أو صوت مزعج بغرفتك.|Notice one source of light or noise you could reduce in your room.',
 'کاتێکی گونجاو بۆ هەستان هەڵبژێرە کە بتوانیت زۆربەی ڕۆژان پەیڕەوی بکەیت.|اختار وقت للنهوض تگدر تلتزم بيه أغلب الأيام.|Choose a wake-up time that could work on most days.'],
 rLearn:[
 'ڕووداوێکی ئاسایی ئەمڕۆت بیربهێنەرەوە. کام بیر بە مێشکتدا هات؟|تذكّر موقف عادي اليوم. شنو الفكرة اللي خطرت ببالك؟|Recall an ordinary moment today. What thought came to mind?',
 'هەستێک ناو بنێ. دوای ئەو هەستە چیت کرد؟|سمّي شعور واحد. شنو سويت بعد ما حسّيت بيه؟|Name one feeling. What did you do next?',
 'چ ڕوونکردنەوەیەکی تری ئەو ڕووداوە هەیە؟|شنو تفسير ثاني ممكن للموقف؟|What’s another possible explanation for that moment?']
};
practices.rFew=practices.rLow;
const review42='کام هەنگاو سوودی هەبوو؟ یەکێک هەڵبژێرە بۆ دووبارەکردنەوە، یان بیگۆڕە.|أي خطوة فادتك؟ اختار وحدة تكررها أو تغيّرها.|Which step helped? Choose one to repeat or adapt.';
const progressKey='agaii.practice.count.v1';
let days=7,done=0,saving=false,storageError=false;
try{
 const value=localStorage.getItem(progressKey);
 if(value){
  const [length,count]=JSON.parse(value);
  if([7,30].includes(length)&&Number.isInteger(count)&&count>=0&&count<=length){
   days=length;done=count;saving=true;
  }
 }
}catch{/* Keep the guide usable when storage is blocked. */}
function saveCount(){
 try{
  if(saving)localStorage.setItem(progressKey,JSON.stringify([days,done]));
  else localStorage.removeItem(progressKey);
  storageError=false;
 }catch{storageError=true;saving=false}
}
function plan42(key){
 const actions=practices[key];
 const box=add(stage,'section','','plan42');
 const num=n=>n.toLocaleString(['ar','ar','en'][i]);
 add(box,'h2',t('پلانی ڕاهێنانت|خطة تمارينك|Your practice plan'));
 add(box,'p',t('ڕۆژانە یەک هەنگاو، بە پێی توانای خۆت. ئەمە بۆ فێربوونە.|خطوة باليوم حسب قدرتك. الخطة للتعلّم فقط.|One step a day, at your pace. This plan is for learning.'));
 const choices=add(box,'div','','period42');
 const buttons=[7,30].map(n=>add(choices,'button',num(n)+t(n===7?' ڕۆژ| أيام| days':' ڕۆژ| يوم| days'),'',
  ()=>{days=n;update()}));
 const status=add(box,'div','','status42');
 status.setAttribute('aria-live','polite');
 const meter=add(status,'progress');
 const count=add(status,'b');
 const focus=add(status,'small');
 const task=add(status,'p');
 const controls=add(box,'div','','controls42');
 const next=add(controls,'button',t('کردم|أنجزت الخطوة|Mark step done'),'finish42',()=>{done++;update();if(done===days)undo.focus()});
 const undo=add(controls,'button',t('گەڕانەوە|تراجع|Undo'),'backq',()=>{done--;update();if(!done)next.focus()});
 const reset=add(controls,'button',t('سفرکردنەوە|تصفير العدد|Reset count'),'backq',()=>{done=0;update();next.focus()});
 const label=add(box,'label');
 const opt=add(label,'input');opt.type='checkbox';
 opt.onchange=()=>{saving=opt.checked;saveCount();update(false)};
 add(label,'span',t('تەنها ماوە و ژمارەی هەنگاوەکان لەم وێبگەڕە هەڵبگرە.|احفظ فقط المدة وعدد الخطوات بهذا المتصفح.|Remember only the length and step count in this browser.'));
 add(box,'small',t('ژمێرەرەکە بۆ هەموو بابەتەکان یەکە. بۆ سڕینەوە نیشانەکە لابەرە. وەڵامەکان هەڵناگیرێن.|العدّاد مشترك لكل المواضيع. ألغِ التحديد لمسح المحفوظ. ما نحفظ إجاباتك.|One counter across topics. Uncheck to erase saved progress. Answers are never saved.'));
 const error=add(box,'small');error.setAttribute('role','alert');
 function update(persist=true){
  if(persist&&saving)saveCount();
  opt.checked=saving;
  error.textContent=storageError?t('هەڵگرتن یان سڕینەوە نەکرا. ڕێکخستنەکانی وێبگەڕ بپشکنە.|تعذّر الحفظ أو المسح. راجع إعدادات المتصفح.|Could not save or clear progress. Check your browser settings.'):'';
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',String(days===[7,30][j]));b.disabled=j===0&&done>7});
  meter.max=days;meter.value=done;
  count.textContent=num(done)+t(' لە | من | of ')+num(days)+t(' تەواوبوو| مكتمل| complete');
  meter.setAttribute('aria-label',count.textContent);
  const themes=[
   'یەکەم هەوڵت بدە|جرّب أول خطوة|Try a first step',
   'کاتێکی گونجاو بۆ ڕاهێنان بدۆزەرەوە|اختار وقت يناسبك للتمرين|Find a time that fits your day',
   'هەنگاوەکە ئاسانتر بکە|سهّل الخطوة على نفسك|Make the step easier',
   'بە شێوازی خۆت ڕاهێنان بکە|طبّق التمرين بطريقتك|Adapt the exercise to your routine',
   'بڕیار بدە کام هەنگاو بەردەوام دەکەیت|قرّر شنو تحب تستمر عليه|Decide what to keep'
  ];
  focus.textContent=days===30&&done<days?t(themes[Math.floor(done/7)]):'';
  // Repeat three skills twice, then reflect on day seven.
  const review=done%7===6||done===days-1;
  task.textContent=done===days?t('تەواوت کرد! کام هەنگاو بەردەوام دەکەیت؟|كملت! أي خطوة تحب تستمر عليها؟|Plan complete. Which step would you like to keep?'):
   t('ڕۆژ |يوم |Day ')+num(done+1)+' · '+t(review?review42:actions[(done%7)%3]);
  next.disabled=done===days;undo.disabled=reset.disabled=!done;
 }
 update(false);
 add(box,'a',t('یارمەتیی گونجاو بدۆزەرەوە|اعثر على المساعدة المناسبة|Find professional support')+arrow()).href=course('help')();
}

function result(key){
 const hard=key[0]==='!',r=R[hard?key.slice(1):key],h=add(stage,'h1',t(hard?'دوو هەنگاو بۆ تۆ|خطوتان لك|Two steps for you':r.h));h.id='heading';h.tabIndex=-1;
 if(r.c){const c=add(stage,'div','','calls');for(const [n,l] of r.c){const a=add(c,'a');a.href='tel:'+n;add(a,'b','☎ '+(i===2?n:n.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])));add(a,'span',t(l))}add(stage,'p',t(r.w))}
 else{
  if(hard){const b=add(stage,'div','','box care');add(b,'b',t('سەرەتا لەگەڵ پسپۆڕێک قسە بکە|تحدّث مع مختص أولاً|Talk to a specialist first'));b.append(t('کاتێک ژیانت بەم شێوەیە دەوەستێنێت، کۆرس بەتەنها بەس نییە. ئەم هەفتەیە پزیشک ببینە. دەتوانیت هاوکات کۆرسەکەش بخوێنیتەوە.|حين يعطّل حياتك إلى هذا الحد لا تكفي الدورة وحدها. راجع طبيباً هذا الأسبوع. ويمكنك قراءة الدورة أيضاً.|When it stops your life like this, a course alone isn’t enough. See a doctor this week. You can read the course alongside.'));add(b,'br');const k=add(b,'a',t(DOC[1])+arrow());k.href=DOC[0]()}
  if(r.m){const a=add(stage,'a','','next');a.href=r.m[0]();add(a,'small',t(hard?'هاوکات|وفي الوقت نفسه|Alongside that':'هەنگاوی یەکەمت|خطوتك الأولى|Your first step'));add(a,'b',t(r.m[1]))}
  add(stage,'p',t(r.w))
 }
 if(r.d){const b=add(stage,'div','','box care');add(b,'b',t('گرنگ|مهم|Important'));b.append(t(r.d))}
 if(Object.hasOwn(practices,key))plan42(key);
 const extra=[...(r.a||[])];if(hard&&!extra.includes(VISIT))extra.push(VISIT);
 if(extra.length){add(stage,'h2',t('ئەمانەش یارمەتیدەرن|قد يفيدك أيضاً|Also helpful'));const u=add(stage,'ul','','also');for(const [to,l] of extra){const a=add(add(u,'li'),'a',t(l));a.href=to()}}
 if(!r.c)add(stage,'p',t('ئەمە دەستنیشانکردنی نەخۆشی نییە، تەنها شوێنێکە بۆ دەستپێک. ئەگەر تەمەنت لە ١٨ کەمترە، لەگەڵ گەورەیەکی جێی متمانە بیخوێنەرەوە. ئەگەر دوای چەند هەفتەیەک باشتر نەبوویت، پزیشک ببینە.|هذا ليس تشخيصاً، بل مكان للبداية فقط. إن كان عمرك دون ١٨ فاقرأه مع شخص كبير تثق به. وإن لم تتحسن بعد أسابيع فراجع طبيباً.|This isn’t a diagnosis, only a place to start. If you’re under 18, read it with an adult you trust. If you’re no better after a few weeks, see a doctor.'),'review')
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('header nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(history.state,'','?lang='+langs[i]);draw()}});
 $('home').href=['./','ar.html','en.html'][i];document.title=t('ڕێنیشاندەری ئاگایی|دليل ئاگایی|Agaii Navigator')+' | '+(i===2?'Agaii':'ئاگایی');
 stage.replaceChildren();const last=path.at(-1),key=last.startsWith('life:')?'life':last,q=Q[key],n=path.length;
 if(q){
  const bar=add(stage,'div','','steps');bar.setAttribute('aria-hidden','true');for(let k=1;k<=5;k++)add(bar,'i','',k<=n?'on':'');
  if(n===1)add(stage,'b',t('ڕێنیشاندەری ئاگایی|دليل ئاگایی|Agaii Navigator'),'guide42');
  if(n===1)add(stage,'p',t('لە کوێوە دەست پێ بکەم؟ چەند پرسیارێکی کورت، یەک هەنگاوی گونجاو. هیچ وەڵامێک پاشەکەوت ناکرێت.|من أين أبدأ؟ أسئلة قصيرة وخطوة مناسبة واحدة. لا تُحفظ أي إجابة.|Where do I start? A few short questions, one fitting step. No answers are saved.'),'lead');
  const h=add(stage,'h1',t(q.h));h.id='heading';h.tabIndex=-1;if(q.p)add(stage,'p',t(q.p));
  const o=add(stage,'div','','opts');q.o.forEach(([ic,l,to])=>{const b=add(o,'button','',!ic?'none':q.red?'red':'',()=>choose(to));if(ic)add(b,'span',ic).setAttribute('aria-hidden','true');b.append(t(l))})
 }else result(last);
 if(n>1){add(stage,'button',t('پرسیاری پێشوو|السؤال السابق|Previous question'),'backq',()=>{path.pop();move=true;history.replaceState({n:path.length},'');draw()});if(!q){stage.append(' · ');add(stage,'button',t('لە سەرەتاوە|من البداية|Start over'),'backq',restart)}}
 const s=$('safe');s.replaceChildren(t('ئەگەر ناتوانیت خۆت بپارێزیت، بەتەنها مەمێنەوە. |إن كنت لا تستطيع الحفاظ على سلامتك فلا تبقَ وحدك. |If you can’t keep yourself safe, don’t stay alone. '));add(s,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i];
 if(move){move=false;scrollTo(0,0);$('heading').focus({preventScroll:true})}
}
history.replaceState({n:1},'');draw();
addEventListener('popstate',e=>{const n=e.state?.n||1;if(n<path.length)path=path.slice(0,n);move=true;draw()});
addEventListener('pageshow',e=>{if(e.persisted){path=['safe'];draw()}});
if(window.__startTest)window.__startTest(Q,R);
})();
