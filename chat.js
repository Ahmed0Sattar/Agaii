(()=>{
'use strict';
const langs=['ckb','ar','en'];
const i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const lang=langs[i],home=['./','ar.html','en.html'][i],urgent=home+(i?'#support':'#help');
const t=s=>s.split('|')[i],q=s=>document.querySelector(s);
const input=q('input'),send=q('#send'),log=q('section'),choices=q('#choices');
document.documentElement.lang=lang;
document.documentElement.dir=i===2?'ltr':'rtl';
q('#home').href=home;
q('nav a[lang="'+lang+'"]').remove();
document.title=q('h1').textContent=t('چاتی ئاگایی|دردشة ئاگایی|Agaii Chat');
log.setAttribute('aria-label',document.title);
q('#privacy').textContent=t('ڕێبەری خۆکارم، پزیشک نیم و هەموو ڕستەیەک تێناگەم. چاتەکە نانێردرێت و پاشەکەوت ناکرێت. زانیاریی تایبەت مەنووسە.|آني دليل آلي، مو طبيب، وما أفهم كل جملة. الدردشة ما تنرسل ولا تنحفظ. لا تكتب معلومات شخصية.|I’m an automated site guide, not a doctor, and I don’t understand every sentence. Messages stay on this page and aren’t saved. Leave out personal details.');
q('#urgent').href=urgent;
q('#urgent').textContent=t('هەموو ژمارەکانی یارمەتی|كل أرقام المساعدة|All help numbers');
const call=document.createElement('a');
call.href='tel:122';call.className='call';call.textContent=t('لە مەترسیدایت؟ پەیوەندی بە ١٢٢ بکە|بخطر؟ اتصل بـ١٢٢|In danger? Call 122');
q('#urgent').before(call);
q('#clear').textContent=t('سڕینەوە|مسح|Clear');
send.textContent=t('بنێرە|إرسال|Send');
input.placeholder=t('یەک وشە بنووسە، وەک: خەو|اكتب كلمة وحدة، مثل: نوم|Type one word, like: sleep');
input.setAttribute('aria-label',input.placeholder);
const page=id=>id+'.html?lang='+lang;
const menu=['sleep','worry','support','games'];
const topics={
 hello:['سڵاو|هلا|Hello','سڵاو! دەتوانم یارمەتیت بدەم ئامرازێک بدۆزیتەوە. بابەتێک بنووسە یان هەڵبژێرە.|هلا بيك! أگدر أساعدك تلگى أداة بالموقع. اكتب موضوع أو اختار من جوّه.|Hi! I can help you find a tool on Agaii. Type a topic or choose one below.'],
 sleep:['خەو|النوم|Sleep','کۆرسی خەو وانەی کورتی تێدایە. دەتەوێت دەستی پێ بکەیت؟|كورس النوم بيه دروس قصيرة. تحب تبدي؟|The sleep course has short lessons you can work through at your own pace.',page('sleep-course'),'کۆرسی خەو|كورس النوم|Open sleep course'],
 worry:['نیگەرانی|القلق|Anxiety','دەتەوێت ئێستا ڕاهێنانێک بکەیت یان زیاتر لەبارەی نیگەرانی فێر بیت؟|تريد تمرين هسّه لو تحب تتعلّم أكثر عن القلق؟|Would you like a quick exercise or a course about worry?',null,null,['calm','course','support','more']],
 calm:['ڕاهێنانی خێرا|تمرين سريع|Quick exercise','بەشی «ئێستا چی بکەم؟» بکەرەوە بۆ هەڵبژاردنی هەنگاوێکی بچووک.|افتح «شنو أسوي هسّه؟» واختار خطوة صغيرة.|Open the next-step guide to choose a short activity.',page('now'),'ئێستا چی بکەم؟|شنو أسوي هسّه؟|What can I do now?'],
 course:['کۆرسی نیگەرانی|كورس القلق|Worry course','لێرەوە دەتوانیت بە وانەیەکی کورت دەست پێ بکەیت.|تگدر تبدي بدرس قصير من هنا.|Start with a short lesson about worry.',page('anxiety-course'),'دەست پێ بکە|ابدأ الكورس|Start course'],
 support:['یارمەتی|مساعدة|Find help','دەتوانیت ڕێنمایی وەربگریت یان ڕاستەوخۆ بگەڕێیت بۆ پسپۆڕێک.|تگدر تشوف دليل المساعدة أو تدوّر على مختص مباشرة.|You can explore support options, look for a specialist or prepare for a visit.',page('help'),'یارمەتیی گونجاو بدۆزەرەوە|دليل المساعدة|Find the Right Help',['doctor','visit','more']],
 doctor:['پسپۆڕ|مختص|Specialist','ئەم ڕێبەرە پسپۆڕ و نەخۆشخانەکانی کوردستان پیشان دەدات.|هذا الدليل يعرض مختصين ومستشفيات بكوردستان.|Browse specialists and hospitals in Kurdistan. Confirm availability directly.',home+'#doctors','ڕێبەری پسپۆڕان|دليل المختصين|Open directory'],
 visit:['وادە|موعد|Appointment','دەتوانیت پرسیارەکانت پێش سەردان ڕێک بخەیت. لێرە وادە وەرناگیرێت.|تگدر ترتّب أسئلتك قبل الزيارة. الحجز مو متوفر هنا.|Use the visit planner to prepare questions. I can’t book appointments.',page('visit'),'ئامادەکاری بۆ سەردان|حضّر للزيارة|Prepare for a visit'],
 games:['یاری|ألعاب|Games','یارییەکان لە یاریگەدان. بۆ مەتەڵێک «لێکۆڵەری مێشک» تاقی بکەرەوە.|الألعاب موجودة بقاعة الألعاب. جرّب محقّق العقل إذا تحب الألغاز.|Try Mind Detective for a mystery, or explore the other games.',home+'#playroom','یاریگە|قاعة الألعاب|Browse games'],
 safety:['مەترسی هەیە؟ ١٢٢|أكو خطر؟ ١٢٢|In danger? 122','ئەوەی نووسیوتە گرنگە. من تەنها ڕێبەرێکی خۆکارم، بەڵام مرۆڤێک دەتوانێت ئێستا یارمەتیت بدات.\n\nئەگەر تۆ یان کەسێکی تر لە مەترسیدایە، یان بیر لە مردن یان زیانگەیاندن بە خۆت دەکەیتەوە، بەتەنها مەمێنەوە. بە کەسێکی نزیک بڵێ و ئێستا پەیوەندی بە ١٢٢ بکە یان بچۆ بۆ نزیکترین نەخۆشخانە.|اللي كتبته مهم. آني بس دليل آلي، لكن أكو ناس يگدرون يساعدوك هسّه.\n\nإذا إنت أو شخص ثاني بخطر، أو تفكر بالموت أو تأذي نفسك، لا تبقى وحدك. گول لشخص قريب منك واتصل بـ١٢٢ هسّه أو روح لأقرب مستشفى.|What you wrote matters. I’m only an automated guide, but a person can help you now.\n\nIf you or someone else is in danger, or you’re thinking about death or hurting yourself, don’t stay alone. Tell someone near you, and call 122 or go to the nearest hospital now.','tel:122','پەیوەندی بە ١٢٢ بکە|اتصل بـ١٢٢|Call 122',['numbers','violence','support']],
 numbers:['ژمارەکانی تر|أرقام ثانية|Other numbers','لێرە هەموو ژمارەکانی یارمەتی هەن.|هنا كل أرقام المساعدة.|All the help numbers are here.',urgent,'ژمارەکانی فریاکەوتن|أرقام الطوارئ|Emergency contacts',['support','more']],
 violence:['توندوتیژی|عنف|Violence','ئەگەر کەسێک لێت دەدات یان هەڕەشەت لێ دەکات، ئەوە هەڵەی تۆ نییە.\n\nئەگەر ئێستا لە مەترسیدایت: پۆلیس ١٠٤ یان فریاکەوتن ١٢٢. هێڵی پاراستنی خێزان لە کوردستان ١١٩. ئەگەر کەسێک مۆبایلەکەت دەپشکنێت، دوای خوێندنەوە ئەم پەڕەیە دابخە.|إذا أكو أحد يضربك أو يهددك، هذا مو ذنبك.\n\nإذا إنت بخطر هسّه: الشرطة ١٠٤ أو الطوارئ ١٢٢. خط حماية الأسرة بكوردستان ١١٩. إذا أكو أحد يفتش موبايلك، سد هاي الصفحة بعد ما تقرأ.|If someone hits or threatens you, it’s not your fault.\n\nIf you’re in danger now, call the police on 104 or an ambulance on 122. The family helpline in Kurdistan is 119. If someone checks your phone, close this page after reading.','tel:119','پەیوەندی بە ١١٩ بکە|اتصل بـ١١٩|Call 119',['safety','support']],
 low:['خەمۆکی|اكتئاب|Low mood','ئەگەر چەند هەفتەیەکە خەمباریت، پێویست ناکات بەتەنها هەڵی بگریت. ئەم پەڕەیە باسی نیشانە و یارمەتی دەکات.|إذا إنت حزين من أسابيع، ما لازم تتحملها وحدك. هاي الصفحة تحچي عن العلامات والمساعدة.|If you’ve felt low for weeks, you don’t have to carry it alone. This page covers the signs and what helps.',lang+'-depression.html','دەربارەی خەمۆکی بخوێنەرەوە|اقرأ عن الاكتئاب|Read about depression',['support','safety','more']],
 grief:['لەدەستدان|فقدان|Loss','بەداخەوەم بۆ لەدەستدانت. ئەم پەڕەیە باسی شین و ئەو شتانە دەکات کە یارمەتیدەرن.|آسف على فقدانك. هاي الصفحة تحچي عن الحزن وشنو يساعد.|I’m sorry for your loss. This page is about grief and what can help.',lang+'-grief.html','دەربارەی شین بخوێنەرەوە|اقرأ عن الحزن|Read about grief',['support','safety','more']],
 more:['بابەتەکان|المواضيع|Topics','بابەتێک هەڵبژێرە.|اختار موضوع.|Choose a topic.'],
};
topics.unknown=[null,'ببورە، تێنەگەیشتم. من تەنها چەند وشەیەک دەناسم.\n\nئەگەر باسی مەترسی، مردن، زیانگەیاندن یان توندوتیژی دەکەیت، چاوەڕێی من مەکە: پەیوەندی بە ١٢٢ بکە یان بە کەسێکی نزیک بڵێ.\n\nئەگەر نا، وشەیەک وەک «خەو» بنووسە یان لە خوارەوە هەڵبژێرە.|العفو، ما فهمت. آني أعرف بس كم كلمة.\n\nإذا تحچي عن خطر أو موت أو أذى أو عنف، لا تنتظرني: اتصل بـ١٢٢ أو گول لشخص قريب منك.\n\nإذا لا، اكتب كلمة مثل «نوم» أو اختار من جوّه.|Sorry, I didn’t understand. I only know a few keywords.\n\nIf this is about danger, death, harm or violence, don’t wait for me. Call 122 or tell someone near you.\n\nIf not, type a word like “sleep” or choose below.',urgent,'ژمارەکانی فریاکەوتن|أرقام الطوارئ|Emergency contacts',['safety','violence','support','more']];
// Everyday topics that have a full article
const articles=[
 ['ocd',/\bocd\b|obsess|وسواس|وەسواس/],['autism',/autis|توحد|ئۆتیزم/],['adhd',/adhd|(cant|hard to) (focus|concentrat)|فرط|تركيز|سەرنج/],['bipolar',/bipolar|mania|ثنا[ئي]ي القطب|دوو ?جەمسەر/],['psychosis',/psychos|schizo|hearing things|ذهان|فصام|سایکۆز|شیزۆ/],
 ['smoking',/smok|cigar|vap(e|ing)|shisha|تدخين|دخان|اركيل|نركيل|جگەرە|نێرگەلە/],['alcohol',/alcohol|drinking|كحول|مشروب|ئەلکهول|عەرەق/],['gambling',/gambl|betting|قمار|مراهن|قومار|گرەو/],
 ['stress',/exam|burnout|امتحان|تاقیکردنەوە|بێزار|زهگ|زهق/],['money',/money|debt|فلوس|ديون|پارە|قەرز/],['interview',/interview|مقابل|چاوپێکەوتن/],['memory',/memory|forget|ذاكر|انسى|بیرەوەری|لەبیر/],['loneliness',/lonel|alone|وحيد|وحد[يه]|تەنیا/],['anger',/angry|anger|عصبي|غضب|تووڕە/],['social',/shy|social|خجل|اخاف من الناس|شەرم|ترسم? لە خەڵک/],['bulimia',/bulimi|throw(ing)? up|make myself (sick|vomit)|نهام|اتقي|بولیمی|خۆم.{0,6}ڕشێن/],['anorexia',/anorex|afraid of (food|eating)|starv|قهم|ئەنۆرێکس/],['health-anxiety',/health anxiety|have cancer|قلق المرض|سرطان|شێرپەنج/],['antidepressants',/antidepress|sertraline|fluoxetine|escitalopram|ssri|مضاد(ات)? اكتئاب|دژەخەمۆک|(دەرمان|حەب).{0,8}خەمۆک/],['phobias',/phobia|needles?\b|فوبيا|رهاب|ابر[ةه]|فۆبیا|دەرزی/],['trauma',/trauma|ptsd|صدم|زەبر/]
];
for(const [id] of articles)topics['a:'+id]=[null,'ئەم وتارە لەوانەیە یارمەتیت بدات.|هاي المقالة ممكن تفيدك.|This article may help.',lang+'-'+id+'.html','وتارەکە بخوێنەرەوە|اقرأ المقالة|Read the article',['support','safety','more']];
// Keep emergency routing ahead of all other matches. A false alarm is better than a missed one.
// Text and patterns are folded the same way, so ي/ی, ك/ک, ە/ه and similar spellings all match.
const fold=s=>s.replace(/[\u064b-\u065fـ\u200b-\u200f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[يىێې]/g,'ی').replace(/ك/g,'ک').replace(/[ەةہھ]/g,'ه').replace(/[ۆ]/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/گ/g,'ک');
const danger=[
 // English (apostrophes are removed first)
 /suicid|\bkill|\bdie\b|\bdying\b|\bdead\b|\bdeath\b|end (it|my life|everything)|no (reason|point|meaning)[a-z ]{0,8}(live|living|life|on)|(live|living|alive|exist|be here) any ?more|(tired|sick|hate|hating) (of |my )*(living|life|being alive)|(dont|do not|didnt) (want to|wanna) (live|be here|be alive|exist|wake)|(cant|cannot|can not) (go on|take (it|this)|cope any|keep (myself|going)|stay safe|breathe)|never (been )?born|better off without me|disappear forever|self ?-?harm|cut(ting)? (myself|my (arm|wrist|skin|leg))|(hurt|harm)(ing)? (myself|someone|somebody|him|her|them)|overdos|too many (pill|tablet|medic)|(took|swallowed) (all|lots|a lot|many)|poison|chest (pain|hurts)|(hard|trouble|difficult[a-z]*|struggling) (to )?breath|seizure|unconscious|passed out|emergency|danger|unsafe|not safe|hopeless|faint(ed|ing)|collaps|bleeding|not breathing|heart (attack|stopped)|stroke|jump(ing)? (off|from|out|in front)|going to jump|hang(ing)? myself|(everyone|they|world|family).{0,20}better (off )?(if|without)|(if|when) i (was|were|am|m) (gone|not here|dead)|want to (disappear|vanish|be gone|not exist|leave this world)|cant do this|give up on (life|everything)|giving up|goodbye (everyone|all|world|forever)|(see|there is|theres) (no|not the|the) (point|future)|the point any|\bno (hope|future)\b|voice[a-z]* (tell|say|order)|(hurt|harm)(ing)? (my|a|the|people|other|them)|gun|nobody (needs|wants|would miss)|no ?one (needs|wants|would miss|cares)|burden|(everything|it all|all of this|the pain) to (stop|end)|point of (living|life)|life is (over|pointless|meaningless|not worth)|not worth living|no way out|never wak(e|ing)|not (wak|respond|answer)|(wont|doesnt|isnt) (wak|respond|breath)|wake up again|ending (it|things|my)|knife|bleach|(bought|have|got|saving) .{0,12}pills|(cant|cannot) (bear|stand) (it|this|life)/,
 // Kurdish
 /خۆم ?(دە|ئە|ب|بـ)?کوژم|خۆکوژ|خۆکوشت|خۆ ?کوشتن|خۆم ?(ل[ەێ] ?ناو|بفەوتێن|هەڵواس|فڕێ)|نامەوێت?.{0,14}(بژ|ژیان|بمێن)|ناتوانم.{0,10}(بژیم|بەردەوام)|(بژیم|ژیان).{0,14}(نامەوێ|بێزار|تەواو|سوودی نی|هیچ|بێ ?مانا|بێ ?واتا|مانا|واتا)|(بێزار|ماندوو|وەڕس)[^.]{0,10}ژیان|کۆتایی.{0,14}(ژیان|خۆم)|ژیان.{0,8}کۆتایی|بمرم|بمریم|بمردم|مردبا|مردن|مەرگ|دەمرم|ئەمرم|لە ?دایک نەب|خۆم.{0,8}(دە|ئە)?بڕم|خۆم.{0,6}بریندار|(ئازار|زیان|ئەزیەت).{0,8}خۆم|خۆم.{0,10}(ئازار|بسوتێن|دەسوتێن)|(حەب|دەرمان|قورس).{0,14}(زۆر|هەموو|پێکەوە)|(زۆر|هەموو).{0,8}(حەب|دەرمان).{0,8}خوارد|ژەهر|سنگ.{0,10}(ئێش|دێش|ژان|ئازار|گوشار)|(ئێش|ژان|ئازار).{0,6}سنگ|هەناسە.{0,14}(نا|تەنگ|پێ نا)|(ناتوانم|پێم نا).{0,8}هەناسە|لە ?هۆش|بورا|بکوژم|دەکوژم|ئەکوژم|مەترسی|فریاکەوت|بێ ?هیوا|بێ ?ئومێد|(کەس|هیچ ?کەس).{0,20}(پێویست|خۆش|گرنگ).{0,12}(نا|نی)|بارم|بار ?قورس|نەمێنم|نامێنم|بفەوت|هەڵ(دە|ئە|ب)?واس|ناتوانم ?$|ئیتر.{0,8}(نا|بەس|تەواو)|(بڕۆم|دەڕۆم).{0,12}نە?گەڕێ|(زیان|ئازار).{0,14}(منداڵ|دایک|باوک|خێزان|کەس|خەڵک|خوشک|برا|هاوسەر)|دڵ.{0,8}(وەستا|ناوەست)|خوێن.{0,14}(دەڕوا|ناوەست|بەر ?بوو|لێ دێ)|دەنگ.{0,14}(پێم|فەرمان|دەڵێ)|خۆم ?(هەڵ|فڕ)|جەڵتە|فێی? ?لێ|چەک|دەمانچە|ماڵ ?ئاوا|ئومێدم? نە|خۆی ?(بکوژ|دەکوژ|کوشت)|خۆی? .{0,6}لەناو|لەناوبردن|هیچ .{0,8}(ڕێگە|چارە|هیوا).{0,8}نە|(هەموو شت|ژیان|هەمووی).{0,14}(کۆتایی|تەواو)|هەستم? نە|بە ?ئاگا.{0,4}نا|هەڵناست|چەقۆ|تێزاب|کاش.{0,10}(نەبوو|مرد)|بەرگە.{0,6}نا/,
 // Arabic
 /نتح|اموت|موت|ميت|اقتل|يقتل|اذبح|انه[يى].{0,4}(حيات|كلش|كل ش)|اخلص من (حيات|هال|الدنيا|نفس)|(حيات[يى]|الحيا[ةه]|الدنيا|عيشت[يى]).{0,14}(معن|قيم|فايد|خلص|انته|تعب|ما تسو)|(معن[يى]|فايد[ةه]).{0,8}(حيا|عيش)|(تعبت|مليت|زهق|كره|اكره|ضجت|ضايج|طفرت).{0,10}(حيا|عيش|دنيا|عمر)|(ما|لا|مو).{0,3}(اريد|ابي|ابغ|اگدر|اقدر|بد[يى]|استطيع|راغب).{0,10}(اعيش|عيش|اكمل|ابق|استمر)|(ما|لم).{0,3}(ا?نولد|اولد|انخلق)|(اجرح|جرحت|اوذ[يى]|اذ[يى]|ااذ[يى]|ائذ[يى]|اضرب|احرق).{0,4}(نفس|روح|ايد|يد)|(حبوب|دوا|حباي|اقراص).{0,14}(هواي|كثير|كل|زايد|زائد|واجد)|بلعت|(هواي|كثير).{0,6}حبوب|جرع[ةه] زا|تسمم|صدر[يى]?.{0,8}(وجع|يوجع|الم|يالم|ضغط)|(وجع|الم).{0,5}صدر|(ما|لا|مو).{0,12}(اتنفس|نفس[يى]? )|اختنگ|اختنق|ضيق.{0,3}(نفس|تنفس)|تشنج|اغم[يى]|فقد.{0,4}وع|طوارئ|خطر|ياس|يائس|ماكو ?ا?مل|\bمتت|(ما|لا|مو).{0,3}(ا?ريد|ابي).{0,10}(اعيش|عيش|ابق)|(سبب|داع[يى]).{0,6}(اعيش|عيش|حيا)|(اعيش|عيش).{0,4}(ليش|شنو)|(الكل|اهل[يى]|الناس|هم[ةه]).{0,10}(يرتاح|احسن|ارتاح).{0,8}(اذا|بدون|لو)|(اأذ[يى]|أأذ[يى]|يتأذ[يى]|ااذي).{0,14}|(شربت|اخذت|اكلت).{0,6}(كل|هواي|كثير|علب[ةه]).{0,8}|اختف[يى]|وداعا|سامحون[يى]|عب[ءئ]|محد.{0,6}(يحتاج|يحب|يريد|يهتم)|صوت.{0,10}(يگل|يقول|يامر)|اصوات|نزيف|ينزف|دم.{0,8}(هواي|كثير|ما يوگف)|جلط[ةه]|قلب[يى]?.{0,4}(وگف|وقف)|سلاح|مسدس|اشنق|اطفر من|(كلش[يى]|كل ش[يى]ء?|حيات[يى]).{0,6}(انته|خلص)|ماكو.{0,4}(حل|فايد|امل|داع)|(ما|لا).{0,3}(اگعد|اصحى|اتحمل|يصحى|تصحى|يگعد|تگعد|يتنفس|تتنفس|يستجيب)|سچين|سكين|كلور|(ارتاح|اخلص) من|تمنيت|ما خلقت|ما انخلق/
];
const violence=[
 /(hits?|hitting|beats?|beating|slaps?|punch(es)?|chok(es|ed|ing)|kicks?|rap(e|ed)|assault(s|ed)?|touch(es|ed)) me|abus|threat|violen|\brape|assault|harass|blackmail|forced (me|to)|punch|slap|hit me|lock(s|ed)? me|wont let me (out|leave)|follow(s|ing) me|stalk|marry me off|forces? me|locked (the|me)|took my phone|forced marriage|scared of (my|him|her)/,
 /لێم.{0,3}(دە|ئە)?(دەدات|دەدا|ئەدات|ئەدا|دەدەن|ئەدەن)|لێ(ی|یان) ?دا(م|وم)|لێم ?دا|لێدان|هەڕەش|توندوتیژ|دەستدرێژ|لاقە|ئەتک|گێچەڵ|قوفڵ|زیندان|دەستم ?لێ ?دە|دەمدەن بە|بەندم|ناهێڵ(ێت|ن) بچم|بەزۆر|بە زۆر.{0,10}شوو|ئیبتیزاز/,
 /يضرب|ضربن|ضربون|تضرب|يهدد|تهدد|هددن|هددون|عنف|اغتصب|تحرش|يتحرش|ابتز|يبتز|غصب|يحبس|حابس|حبسن|يقفل علي|زواج.{0,6}(اجبار|غصب)|يلاحقن|يجبر|جبرون|يلمسن|اخاف من (زوج|اب|اخ|رجل|اهل)/
];
const patterns=[
 ['safety',danger],['violence',violence],
 ...articles.map(([id,p])=>['a:'+id,p]),
 ['grief',[/(my|our) [a-z ]{1,20}(died|passed away)|lost my (mother|father|mum|mom|dad|wife|husband|son|daughter|brother|sister|friend|child|baby)|grie(f|ving)|bereave/,/کۆچی دوای|لەدەست ?دان|لە ?دەست ?دا|شین|(باوک|دایک|برا|خوشک|هاوسەر|هاوڕێ|کوڕ|کچ|منداڵ)[^ ]{0,4} مرد/,/(توف[يى]|مات).{0,14}|فقدت|فقدان|عزاء/]],
 ['visit',/appointment|visit|موعد|زيارة|وادە|سەردان/],
 ['doctor',/doctor|psychiatr|psycholog|therapist|specialist|طبيب|دكتور|مختص|پزیشک|پسپۆڕ|دەروونناس/],
 ['sleep',/sleep|insomnia|nightmare|نوم|انام|ارق|خەو/],
 ['games',/game|play|detective|لعب|العاب|یاری/],
 ['calm',/calm|exercise|breath|تمرين|اهدا|تنفس|ڕاهێنان|ئارام/],
 ['course',/course|كورس|کۆرس/],
 ['worry',/anxi|worr|stress|panic|قلق|توتر|خوف|نیگەران|دڵەڕاوکێ|ترس/],
['low',/depress|\bsad\b|low mood|cry|حزين|حزن|اكتئاب|مكتئب|كئيب|ابچي|ابكي|خەم|دڵتەنگ|دەگریم|گریان/],
 ['support',/help|support|medicin|medication|diagnos|مساعد|دعم|دواء|یارمەت|دەرمان/],
 ['hello',/\b(hello|hi|hey)\b|مرحبا|هلا|سلام|سڵاو/]
];
const rules=patterns.map(([id,list])=>[id,[list].flat().map(p=>new RegExp(fold(p.source)))]);
function classify(value){
 const text=fold(value.normalize('NFKC').toLowerCase()).replace(/['’‘`´]/g,'').replace(/[.,!?؟،؛…]+/g,' ').replace(/\s+/g,' ').trim();
 return rules.find(([,list])=>list.some(p=>p.test(text)))?.[0]||'unknown';
}
function bubble(value,mine=false,url,label,alert=false){
 const el=document.createElement('div');
 el.className='bubble'+(mine?' mine':'')+(alert?' alert':'');
 const msg=document.createElement('div');
 msg.dir=mine?'auto':document.documentElement.dir;
 msg.textContent=value;
 el.append(msg);
 if(url){
  const link=document.createElement('a');
  link.href=url;
  link.textContent=t(label);
  el.append(link);
 }
 log.append(el);
 while(log.childElementCount>41)log.firstElementChild.remove();
 log.scrollTop=log.scrollHeight;
}
function reply(key){
 const [,answer,url,label,items=menu]=topics[key];
 bubble(t(answer),false,url,label,key==='safety'||key==='violence');
 choices.replaceChildren();
 for(const id of key==='safety'?items:['safety',...items.filter(x=>x!=='safety')]){
  const button=document.createElement('button');
  button.textContent=t(topics[id][0]);
  button.onclick=()=>{
   bubble(button.textContent,true);
   reply(id);
   log.focus({preventScroll:true});
  };
  if(id==='safety')button.className='sos';
  choices.append(button);
 }
 // Show a long answer from its first line
 const last=log.lastElementChild;
 log.scrollTop=Math.min(log.scrollHeight,last.offsetTop-log.offsetTop-4);
}
function clear(){
 log.replaceChildren();
 choices.replaceChildren();
 input.value='';
 send.disabled=true;
}
function submit(){
 const value=input.value.trim();
 if(!value)return;
 input.value='';
 send.disabled=true;
 bubble(value,true);
 reply(classify(value));
 input.focus();
}
input.oninput=()=>send.disabled=!input.value.trim();
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submit()};
send.onclick=submit;
q('#clear').onclick=()=>{clear();reply('hello');input.focus()};
window.addEventListener('pagehide',clear);
window.addEventListener('pageshow',()=>{clear();reply('hello')});
})();
