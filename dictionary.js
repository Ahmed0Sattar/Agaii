(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'];
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
let cat='all',query='',limit=12,quiz=null;
const t=s=>s.split('|')[i];
const homeUrl=()=>['./','ar.html','en.html'][i];

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

const CATS=[
  ['all','هەموو|الكل|All'],
  ['emo','هەست و مەزاج|المشاعر والمزاج|Emotions & Mood'],
  ['cbt','بیرکردنەوە و مێشک|التفكير والدماغ|Thinking & CBT'],
  ['rel','پەیوەندی و سنوور|العلاقات والحدود|Relationships'],
  ['stress','فشار و تراوما|التوتر والصدمة|Stress & Trauma'],
  ['care','چارەسەر و پزیشکی|العلاج والرعاية|Therapy & Care'],
  ['habit','خەو و خوو|النوم والعادات|Sleep & Habits']
];

// [en, ckb, ar, cat, def (ckb|ar|en), example (ckb|ar|en), optional topicSlug]
const TERMS=[
  ['Anxiety','نیگەرانی','القلق','emo','کاردانەوەیەکی سروشتیی جەستە و مێشکە بەرامبەر مەترسیی ئەگەری؛ کاتێک بەردەوام و توند دەبێت ژیانی ڕۆژانە قورس دەکات.|استجابة طبيعية للخطر المتوقع؛ عندما يصبح مزمناً وشديداً يعيق الحياة اليومية.|The brain and body’s alarm for future threats; becomes a disorder when persistent and disruptive.','دڵەکوتە و بیرکردنەوەی بێوەستان پێش تاقیکردنەوە یان کۆبوونەوە.|تسارع النبض وكثرة القلق قبل امتحان أو لقاء.|Racing heart and nonstop worry before an exam or meeting.','anxiety'],
  ['Depression','خەمۆکی','الاكتئاب','emo','دڵتەنگیی قووڵ یان نەمانی چێژ بۆ لانیکەم دوو هەفتە، زۆرجار لەگەڵ گۆڕانی خەو و وزەدا.|حزن عميق أو فقدان المتعة لأسبوعين على الأقل مع تغيّر النوم والطاقة.|Persistent low mood or loss of pleasure for at least two weeks, often affecting sleep and energy.','چێژ وەرنەگرتن لەو چالاکییانەی جاران دڵخۆشت دەکرد.|عدم الاستمتاع بالأنشطة التي كانت تسعدك سابقاً.|No longer enjoying hobbies or friends that used to lift you up.','depression'],
  ['Burnout','ماندووێتی دەروونی / سووتانەوە','الاحتراق النفسي','stress','شەکەتیی قووڵی دەروونی و جەستەیی بەهۆی فشاری درێژخایەنی کار یان خوێندن بێ پشوودان.|إرهاق نفسي وجسدي عميق ناتج عن ضغط مزمن في العمل أو الدراسة دون راحة.|Deep physical and mental exhaustion from prolonged work or study strain without recovery.','هەستکردن بە بێهێزیی تەواو تەنانەت دوای کۆتایی هەفتە.|الشعور بنفاد الطاقة تماماً حتى بعد عطلة نهاية الأسبوع.|Feeling completely drained even after a weekend off.','stress'],
  ['Emotional Granularity','وردبینیی هەست','دقة تمييز المشاعر','emo','توانای جیاکردنەوە و ناونانی وردی هەستەکان لەبری تەنها وتنی «باشم» یان «ناخۆشم».|القدرة على تسمية المشاعر بدقة بدلاً من الاكتفاء بـ«أشعر بالسوء».|The skill of naming exact feelings instead of just saying “I feel bad”.','زانینی ئەوەی ئێستا «ماندوویت» نەک «تووڕە».|إدراك أنك «مرهق» الآن ولست «غاضباً».|Realizing you feel “overwhelmed” rather than “angry”.','daily'],
  ['Shame vs. Guilt','شەرم بەرامبەر هەستی تاوان','الخزي مقابل الذنب','emo','هەستی تاوان دەڵێت «کارێکی هەڵەم کرد»؛ شەرم دەڵێت «من خۆم کەسێکی خراپم».|الذنب يقول «أخطأتُ في فعل»، أما الخزي فيقول «أنا شخص سيئ».|Guilt says “I made a mistake”; shame says “I am a bad person.”','چاککردنەوەی هەڵەیەک (تاوان) بەرامبەر خۆشاردنەوە لە خەڵک (شەرم).|الاعتذار والإصلاح (ذنب) مقابل الانعزال والشعور بالدونية (خزي).|Apologizing and repairing (guilt) vs. hiding away in self-hatred (shame).','esteem'],
  ['Anhedonia','نەمانی چێژ','فقدان المتعة','emo','کەمبوونەوە یان نەمانی هەستی خۆشی لەو شتانەی پێشتر چێژیان پێ دەبەخشیت.|تراجع أو انعدام الشعور بالمتعة في الأنشطة المعتادة.|Reduced or lost ability to feel pleasure from things you normally enjoy.','گوێگرتن لە گۆرانیی دڵخوازت بێ ئەوەی هیچ هەستێکت بجووڵێت.|سماع أغنيتك المفضلة دون أي شعور بالبهجة.|Listening to your favorite music and feeling completely flat.','depression'],
  ['Mood Swings','گۆڕانی خێرای مەزاج','تقلبات المزاج','emo','گۆڕانی دیار و خێرای هەست لە دڵخۆشییەوە بۆ دڵتەنگی یان تووڕەیی.|تحوّلات ملحوظة وسريعة بين الفرح والحزن أو الغضب.|Noticeable, rapid shifts between emotional highs and lows.','گۆڕانی مەزاج بەهۆی کەمخەوی، فشار، یان تێکچوونی دووجەمسەری.|تغيّر المزاج بسبب قلة النوم أو الضغط أو الاضطراب ثنائي القطب.|Shifts triggered by sleep loss, stress, or bipolar episodes.','bipolar'],
  ['Empathy','هاوسۆزی','التعاطف','rel','توانای تێگەیشتن و هەستکردن بە بارودۆخی کەسێکی تر لە گۆشەنیگای ئەوەوە.|القدرة على فهم مشاعر الآخر والنظر إلى الموقف من زاويته.|Understanding and sensing another person’s experience from their point of view.','وتنی «دەزانم ئەم هەفتەیە زۆر قورس بوو بۆت» پێش پێدانی ئامۆژگاری.|قول «أفهم كم كان هذا الأسبوع صعباً عليك» قبل تقديم النصيحة.|Saying “That sounds really heavy” before offering advice.','relations'],
  ['Resilience','خۆڕاگریی دەروونی','المرونة النفسية','emo','توانای خۆگونجاندن و هەستانەوە دوای ناخۆشی و قەیرانەکان.|القدرة على التكيّف والنهوض مجدداً بعد الصعوبات والأزمات.|The ability to adapt and recover after hardship or loss.','داواکردنی پشتگیری و فێربوون لە ئەزموونێکی سەخت.|طلب الدعم وبناء روتين صحي بعد فترة صعبة.|Asking for support and rebuilding routines after a hard season.','daily'],
  ['Self-Compassion','بەزەیی بە خۆدا','التعاطف مع الذات','emo','مامەڵەکردن لەگەڵ خۆت بە هەمان نەرمی کە لەگەڵ هاوڕێیەکی نزیکت دەیکەیت کاتێک هەڵە دەکات.|معاملة نفسك بنفس اللطف الذي تمنحه لصديق مقرب عند الخطأ.|Treating yourself with the same kindness you would offer a close friend.','لەبری سەرزەنشتکردنی توند، بڵێیت «هەڵەم کرد، مرۆڤم و لێی فێر دەبم».|بدلاً من جلد الذات، قول «أخطأتُ وأنا إنسان وسأتعلّم».|Saying “I stumbled, I’m human, what can I learn?” instead of self-attack.','esteem'],
  ['CBT (Cognitive Behavioral Therapy)','چارەسەریی هزری و ڕەفتاری','العلاج المعرفي السلوكي','care','شێوازێکی زانستیی دەروونچارەسەرییە کە پەیوەندیی نێوان بیر، هەست و ڕەفتار ڕوون دەکاتەوە.|أسلوب علاجي علمي يركز على العلاقة بين الأفكار والمشاعر والسلوك.|An evidence-based therapy exploring how thoughts, feelings, and actions shape each other.','تۆمارکردنی بیرێکی نیگەرانکەر و پشکنینی بەڵگەکانی لەگەڵ چارەسەرکار.|مراجعة فكرة مقلقة وفحص الأدلة المؤيدة والمعارضة لها.|Testing an anxious thought against real evidence and trying a new behavior.','cbt'],
  ['Cognitive Distortion','شێواندنی بیرکردنەوە / تەڵەی بیر','التشوه المعرفي','cbt','شێوازێکی خۆکاری بیرکردنەوەیە کە واقیع لە قەبارەی خۆی نەرێنیتر پیشان دەدات.|نمط تفكير تلقائي يضخّم الجانب السلبي ويشوّه الواقع.|An automatic thinking habit that skews reality toward the negative.','وامزانی چونکە وەڵامی نەداوەتەوە، ئیتر ڕقی لێمە.|الظن بأن تأخر الرد يعني أن الشخص يكرهك.|Assuming a late text means someone hates you.','reframe'],
  ['Catastrophizing','گەورەکردنی کارەسات','التهويل الكارثي','cbt','پێشبینیکردنی خراپترین ئەنجامی ممکن لە هەموو بارودۆخێکی بچووکدا.|توقّع أسوأ سيناريو ممكن من أي حدث صغير.|Jumping straight to the worst-case scenario from a small setback.','«ئەگەر ئەم تاقیکردنەوەیە دەرنەچم، هەموو ژیانم تێکدەچێت.»|«إذا رسبت في هذا الاختبار فسيدمر مستقبلي بالكامل.»|“If I fail this quiz, my whole life is over.”','reframe'],
  ['Mind Reading','خوێندنەوەی مێشک','قراءة الأفكار','cbt','باوەڕکردن بەوەی دەزانیت خەڵک بیر لە چی دەکەنەوە بێ ئەوەی بەڵگەت هەبێت.|الاعتقاد بأنك تعرف ما يفكر به الآخرون عنك دون دليل.|Assuming you know what others think of you without asking or evidence.','«بێدەنگ بوو، دڵنیام لە من بێزارە.»|«صمت فجأة، لا بد أنه منزعج مني.»|“They went quiet, so they must be annoyed with me.”','reframe'],
  ['All-or-Nothing Thinking','بیرکردنەوەی ڕەش و سپی','التفكير بالكل أو لا شيء','cbt','بینینی شتەکان تەنها وەک سەرکەوتنی تەواو یان شکستی تەواو بێ هیچ پلەیەکی ناوەڕاست.|رؤية الأمور إما نجاحاً مثالياً أو فشلاً تاماً دون وسط.|Viewing outcomes as either 100% perfect or a total failure.','«یەک ڕۆژ وەرزشم نەکرد، کەواتە هەموو پلانەکەم شکا.»|«فوّتُ يوماً من الرياضة، إذاً فشلت خطتي بالكامل.»|“I missed one workout, so my whole routine is ruined.”','reframe'],
  ['Spotlight Effect','کاریگەریی تیشکی سەرنج','تأثير الأضواء','cbt','هەستی ئەوەی هەموو خەڵک سەرنجی هەڵە و وردەکارییەکانی تۆ دەدەن، لە کاتێکدا خەڵک سەرقاڵی خۆیانن.|المبالغة في اعتقاد أن الجميع يراقبون مظهرك وأخطاءك.|Overestimating how much other people notice your appearance or small mistakes.','هەستکردن بە شەرم لە لەکەیەکی بچووکی کراسەکەت کە کەس نەیبینیوە.|القلق من بقعة صغيرة على قميصك لم يلاحظها أحد.|Worrying everyone noticed a tiny stumble that nobody remembered.','social'],
  ['Confirmation Bias','لایەنگریی پشتڕاستکردنەوە','الانحياز التأكيدي','cbt','گەڕان و باوەڕکردن بە تەنها ئەو زانیارییانەی باوەڕەکانی پێشووت پشتڕاست دەکەنەوە.|البحث عن المعلومات التي تؤكد قناعاتك المسبقة وتجاهل غيرها.|Favoring information that confirms existing beliefs while ignoring counter-evidence.','تەنها بیرهێنانەوەی ئەو کاتانەی شکستت هێناوە و فەرامۆشکردنی سەرکەوتنەکان.|تذكّر الإخفاقات فقط وتجاهل النجاحات السابقة.|Remembering only moments you struggled while ignoring every success.','reframe'],
  ['Rumination','جووینەوەی بیر / بیرکردنەوەی دووبارە','الاجترار الذهني','cbt','دووبارەکردنەوەی بێوەستانی بیر و ڕووداوە ناخۆشەکان لە مێشکدا بێ گەیشتن بە چارەسەر.|تكرار الأفكار السلبية والأحداث المؤلمة في الذهن بلا حل.|Replaying painful memories or worries on a loop without solving them.','بیرکردنەوەی دوو کاتژمێری لە قسەیەک کە هەفتەی ڕابردوو کردت.|إعادة مشهد محادثة قديمة لعشرات المرات ليلاً.|Replaying an awkward remark from last week at 2 AM.','gad'],
  ['Cognitive Reframing','داڕشتنەوەی بیر','إعادة التأطير المعرفي','cbt','سەیرکردنی بارودۆخێک لە گۆشەنیگایەکی واقعیتر و هاوسەنگترەوە.|النظر إلى الموقف من زاوية أكثر واقعية وتوازناً.|Shifting an unhelpful interpretation to a more balanced, realistic perspective.','گۆڕینی «من هیچم پێ ناکرێت» بۆ «ئەم بەشە قورسە و پێویستم بە کاتە».|تحويل «لا أستطيع» إلى «هذا الجزء صعب ويحتاج تدريباً».|Turning “I can’t do this” into “This part is new and takes practice.”','reframe'],
  ['Cognitive Dissonance','ناکۆکیی هزری','التنافر المعرفي','cbt','ناڕەحەتیی ناوەکی کاتێک کردارەکانت لەگەڵ بەها و باوەڕەکانت یەک ناگرنەوە.|انزعاج داخلي عند تعارض أفعالك مع قيمك ومعتقداتك.|Mental discomfort when your actions conflict with your values or beliefs.','باوەڕبوون بە گرنگیی تەندروستی لەگەڵ بەردەوامبوون لە جگەرەکێشان.|الإيمان بأهمية الصحة مع الاستمرار في التدخين.|Valuing health while continuing a habit you know hurts you.','smoking'],
  ['Impostor Syndrome','هەستی ساختەبوون','متلازمة المحتال','cbt','ترسی بەردەوام لەوەی سەرکەوتنەکانت بە شانس بوون و خەڵک دەزانن تۆ شایستە نیت.|شعور مستمر بأن نجاحك مجرد حظ وأن الآخرين سيكتشفون عدم كفاءتك.|Persistent doubt that your achievements are deserved despite clear evidence.','دەرچوون بە نمرەی بەرز و وتنی «تەنها بە ڕێکەوت پرسیارەکان ئاسان بوون».|النجاح بتفوق ثم قول «الأسئلة كانت سهلة بالصدفة فقط».|Earning a promotion and thinking “They made a mistake hiring me.”','esteem'],
  ['Executive Function','ئەرکە جێبەجێکارەکانی مێشک','الوظائف التنفيذية','cbt','کۆمەڵە توانایەکی مێشک وەک پلاندانان، دەستپێکردنی کار، سەرنجدان و کۆنترۆڵی کات.|مهارات الدماغ في التخطيط، البدء بالمهام، التركيز وإدارة الوقت.|Brain skills that handle planning, starting tasks, focus, and working memory.','قورسیی دەستپێکردنی خوێندن تەنانەت کاتێک دەزانیت گرنگە (وەک لە ADHD).|صعوبة البدء بالمذاكرة رغم إدراك أهميتها (كما في ADHD).|Struggling to start an important task even when you care about it.','adhd'],
  ['Dopamine','دۆپامین','الدوبامين','cbt','ماددەیەکی کیمیایی مێشکە کە ڕۆڵی هەیە لە هاندان، فێربوون و چاوەڕوانیی پاداشت.|ناقل عصبي في الدماغ يرتبط بالتحفيز والتعلّم وتوقّع المكافأة.|A brain chemical key to motivation, learning, and reward anticipation.','حەزی بەردەوامی سەیرکردنی ئاگادارکردنەوەی مۆبایل و سکرۆڵکردن.|الرغبة المتكررة في فحص إشعارات الهاتف والتمرير.|Reaching automatically for social media notifications.','adhd'],
  ['Boundaries','سنوورە کەسییەکان','الحدود الشخصية','rel','هێڵی ڕوون و ڕێزدارانە بۆ پاراستنی کات، وزە، هەست و کەرامەتی خۆت.|خطوط واضحة ومحترمة تحمي وقتك وطاقتك ومشاعرك.|Clear, respectful limits that protect your time, energy, and wellbeing.','«ئەمشەو زۆر ماندووم، سبەی بە خۆشحاڵییەوە قسە دەکەین.»|«أنا متعب الليلة، يسعدني أن نتحدث غداً.»|“I’m exhausted tonight — let’s catch up tomorrow afternoon.”','relations'],
  ['Gaslighting','گۆڕینی واقیع / گاسلایتینگ','التلاعب بالواقع (غاسلايتنغ)','rel','شێوازێکی فێڵی دەروونییە کە کەسێک وات لێ دەکات گومان لە یادەوەری و هەستی خۆت بکەیت.|أسلوب تلاعب نفسي يجعلك تشك في ذاكرتك وإدراكك للواقع.|Psychological manipulation that makes someone doubt their own memory or perception.','وتنی «من هەرگیز وام نەوتووە، تۆ خەیاڵ دەکەیت» لەسەر شتێکی ڕوون.|قول «لم أقل ذلك أبداً، أنت تتخيّل» لإنكار حقيقة واضحة.|Denying something plainly said and insisting “You’re imagining things.”','relations'],
  ['Attachment Style','شێوازی دڵبەستن','نمط التعلّق','rel','چۆنیەتی دروستکردنی نزیکی، متمانە و مامەڵەکردن لەگەڵ ترسی لەدەستدان لە پەیوەندییەکاندا.|الطريقة التي نبني بها القرب والثقة ونتعامل مع الخوف من الهجر.|How we form closeness, trust, and respond to distance in relationships.','دڵبەستنی ئارام (Secure)، نیگەران (Anxious)، یان خۆبەدوورگر (Avoidant).|التعلّق الآمن أو القلق أو التجنّبي في العلاقات.|Secure, anxious, or avoidant patterns with partners and close friends.','relations'],
  ['People-Pleasing','دڵڕازیکردنی زیادەڕۆ','إرضاء الآخرين على حساب النفس','rel','وتنی «بەڵێ» بە هەمووان لە ترسی تووڕەبوون یان ڕەتکردنەوە، تەنانەت بە زیانی خۆت.|قول «نعم» دائماً خوفاً من غضب الآخرين حتى لو أرهقك ذلك.|Habitually saying yes to avoid conflict or rejection at your own expense.','ڕازیبوون بە کارێکی زیادە لە کاتێکدا خۆت کاتت نییە.|الموافقة على طلب إضافي رغم أنك لا تملك وقتاً.|Agreeing to favors when you’re already overwhelmed.','relations'],
  ['Active Listening','گوێگرتنی چالاک','الإصغاء الفعّال','rel','گوێگرتن بە سەرنجی تەواو بۆ تێگەیشتن، نەک تەنها چاوەڕێکردنی نۆرەی قسەکردن.|الاستماع بانتباه كامل للفهم الحقيقي لا لمجرد انتظار دورك في الكلام.|Listening with full presence to understand rather than just waiting to reply.','دانانی مۆبایل و وتنەوەی پوختەی قسەی هاوڕێکەت بە وشەی خۆت.|وضع الهاتف جانباً وتلخيص ما سمعته بكلماتك للتأكد من الفهم.|Putting your phone away and reflecting back what your friend felt.','relations'],
  ['Emotional Validation','داننان بە هەست','تقبّل المشاعر والاعتراف بها','rel','گەیاندنی ئەوەی هەستەکەی بەرامبەرەکەت دەبینیت و تێدەگەیت، تەنانەت ئەگەر ڕات جیاواز بێت.|إشعار الآخر بأن مشاعره مفهومة ومقبولة حتى لو اختلف رأيك.|Letting someone know their feelings make sense without immediately fixing or dismissing them.','«ئاساییە لەم بارودۆخەدا هەست بە نیگەرانی بکەیت.»|«من الطبيعي أن تشعر بالقلق في هذا الموقف.»|“It makes total sense you’re stressed about that.”','relations'],
  ['Codependency','پشتبەستنی دەروونیی ناتەندروست','الاعتمادية العاطفية','rel','پەیوەندییەک کە تێیدا هەستی بەهای خۆت بە تەواوی بە خزمەتکردن یان ڕازیکردنی کەسێکی ترەوە دەبەستیت.|علاقة يربط فيها الشخص قيمته بالكامل بإرضاء الطرف الآخر أو إنقاذه.|Relying heavily on another person’s approval or rescue for your sense of worth.','فەرامۆشکردنی هەموو پێویستییەکانی خۆت بۆ ڕێکخستنی مەزاجی کەسێکی تر.|تجاهل احتياجاتك بالكامل لإبقاء الطرف الآخر راضياً.|Neglecting your own needs just to manage someone else’s mood.','relations'],
  ['Stonewalling','دیواردروستکردن / بێدەنگیی تەواو','التجاهل التام أثناء الخلاف','rel','داخستنی گفتوگۆ و وەڵامنەدانەوەی تەواو لە کاتی ناکۆکیدا بەبێ دیاریکردنی کاتی گەڕانەوە.|إغلاق الحوار والانسحاب الصامت أثناء الخلاف دون تحديد وقت للعودة.|Shutting down completely during conflict without saying when you’ll return.','لەبری ڕۆیشتنی بێدەنگ، بڵێ: «٢٠ خولەک پشووم دەوێت، پاشان قسە دەکەین».|بدلاً من الصمت العقابي، قل: «أحتاج ٢٠ دقيقة لأهدأ ثم نكمل».|Better alternative: “I need 20 minutes to cool down, then let’s talk.”','anger'],
  ['Trauma','تراوما / زەبری دەروونی','الصدمة النفسية','stress','کاریگەریی قووڵی دەروونی دوای ڕووداوێکی زۆر ترسناک، مەترسیدار یان دڵتەزێن.|أثر نفسي عميق ينتج عن تجربة شديدة الخوف أو الأذى أو الفقد.|Lasting emotional impact from a deeply distressing or frightening event.','بیرەوەریی ناخوازیار یان هەستی بەردەوامی مەترسی دوای ڕووداوێکی قورس.|ذكريات متكررة أو شعور دائم بالخطر بعد حادث صعب.|Intrusive memories or staying constantly on alert after a crisis.','trauma'],
  ['Trigger','ورووژێنەر / تریگەر','المُحفّز النفسي','stress','دەنگ، بۆن، شوێن یان وشەیەک کە لەناکاو هەست یان بیرەوەرییەکی ناخۆش دەگەڕێنێتەوە.|صوت أو رائحة أو كلمة تستدعي فجأة مشاعر أو ذكريات مؤلمة.|A sight, sound, word, or cue that suddenly sparks intense distress or memories.','دەنگێکی بەرز کە هەستی ترسی ڕووداوێکی کۆن دەورووژێنێت.|صوت مرتفع يعيد فجأة شعور الخوف من حادث سابق.|A loud noise or tone of voice that abruptly activates panic.','trauma'],
  ['Fight-or-Flight','شەڕ یان هەڵاتن','الكرّ أو الفرّ','stress','سیستەمی بەرگریی خۆکاری جەستە کە لە کاتی ترسدا ئەدریناڵین دەردەدات بۆ پاراستنت.|استجابة الجهاز العصبي التلقائية للخطر بإفراز الأدرينالين.|The nervous system’s automatic survival response releasing adrenaline under threat.','خێرابوونی دڵ، ئارەقکردن و گرژبوونی ماسولکە لە کاتی هێرشی پانیکدا.|تسارع القلب والتعرق وتشنّج العضلات أثناء نوبة الهلع.|Pounding heart, sweating, and tense muscles during panic.','panic'],
  ['Panic Attack','هێرشی پانیک','نوبة الهلع','stress','شەپۆلێکی لەناکاوی ترسی توند کە لە چەند خولەکێکدا دەگاتە لووتکە لەگەڵ نیشانەی جەستەیی.|موجة مفاجئة من الخوف الشديد تصل ذروتها خلال دقائق مع أعراض جسدية.|A sudden surge of intense fear peaking in minutes with racing heart or breathlessness.','هەستی هەناسەتەنگی و لێدانی خێرای دڵ کە بێ مەترسیی ڕاستەقینە دێت.|ضيق نفس وخفقان مفاجئ رغم عدم وجود خطر حقيقي.|Sudden breathlessness and pounding heart that peaks and passes.','panic'],
  ['Dissociation','دابڕانی دەروونی','الانفصال النفسي','stress','هەستی دوورکەوتنەوە لە جەستە، هەستەکان یان دەوروبەر وەک ئەوەی لە خەودا بیت.|شعور مؤقت بالانفصال عن الجسد أو الواقع كأنك تشاهد نفسك من بعيد.|Feeling detached from your body, feelings, or surroundings, as if in a fog.','سڕبوون و هەستکردن بەوەی دەوروبەر ڕاستەقینە نییە لە کاتی فشاری زۆردا.|خدر عاطفي وشعور بأن المشهد حولك غير حقيقي وقت الضغط الشديد.|Feeling numb or foggy during overwhelming stress; grounding helps.','trauma'],
  ['Grounding','زەمینگیری / گەڕانەوە بۆ ئێستا','التأريض (العودة للحاضر)','stress','تەکنیکێکی خێرایە بە بەکارهێنانی ٥ هەست بۆ هێنانەوەی مێشک بۆ ساتی ئێستا.|تقنية سريعة باستخدام الحواس الخمس لإعادة الذهن إلى اللحظة الحالية.|A fast technique using your 5 senses to anchor your mind in the present moment.','ناوهێنانی ٥ شت کە دەیبینیت و ٤ شت کە دەستیان لێ دەدەیت.|تسمية ٥ أشياء تراها و٤ أشياء تلمسها الآن.|Naming 5 things you see and 4 textures you feel right now.','mindfulness'],
  ['Hypervigilance','وریابوونی زیادەڕۆ','فرط اليقظة','stress','مانەوەی مێشک لە دۆخی ئامادەباشیی بەردەوامدا بۆ دۆزینەوەی هەر مەترسییەک.|بقاء الدماغ في حالة تأهّب دائمة تحسباً لأي خطر محتمل.|Staying constantly on high alert scanning for danger, exhausting the nervous system.','پشکنینی بەردەوامی دەرگا و دەنگەکان و نەتوانینی پشوودان.|فحص الأصوات والمحيط باستمرار وصعوبة الاسترخاء.|Constantly scanning people’s expressions or exits and never feeling relaxed.','trauma'],
  ['Somatic Symptoms','نیشانە جەستەییەکانی فشار','الأعراض الجسدية للضغط','stress','ئازار یان ناڕەحەتیی ڕاستەقینەی جەستە (وەک گەدەئێشە و ژانەسەر) کە لە فشاری دەروونییەوە دێت.|أعراض جسدية حقيقية كآلام المعدة والصداع ناتجة عن الضغط النفسي.|Real physical symptoms (stomachache, tight jaw, headaches) driven by stress.','گەدەئێشە لە بەیانیی ڕۆژی تاقیکردنەوەدا.|ألم المعدة في صباح يوم الامتحان.|Stomach knots or tension headaches on exam morning.','stress'],
  ['Intrusive Thoughts','بیرە ناخوازیارەکان','الأفكار الاقتحامية','cbt','بیر یان وێنەی لەناکاو و بێزارکەر کە بێ ویستی تۆ دێنە مێشک و مانای ویستی تۆ نین.|أفكار أو صور مفاجئة ومزعجة تخطر بالبال دون رغبتك ولا تعبّر عن نيتك.|Sudden, unwanted thoughts that pop into mind and do not reflect your values or intent.','بوونی بیرێکی سەیر کە دەتترسێنێت — گرنگە بزانیت هەبوونی بیر واتە کردنی نییە.|خطور فكرة مزعجة ترفضها تماماً — وجود الفكرة لا يعني الرغبة بها.|A scary “what if” thought popping up; having a thought does not mean you want it.','ocd'],
  ['Compulsion','کرداری ناچاری','السلوك القهري','stress','کردارێکی دووبارە (وەک پشکنین یان شوشتن) بۆ کەمکردنەوەی کاتیی نیگەرانیی وەسواس.|فعل متكرر كالفحص أو الغسل لتخفيف القلق الناتج عن الوسواس مؤقتاً.|A repetitive act (checking, washing, mental counting) done to briefly quiet obsessive anxiety.','پشکنینی قوفڵی دەرگا دە جار پێش خەوتن.|فحص قفل الباب عشر مرات قبل النوم.|Checking the stove or door lock ten times to feel temporary relief.','ocd'],
  ['ERP Therapy','چارەسەریی ڕووبەڕووبوونەوە و ڕێگری','العلاج بالتعرض ومنع الاستجابة','care','کاریگەرترین شێوازی چارەسەر بۆ OCD: ڕووبەڕووبوونەوەی هێواش بێ ئەنجامدانی کرداری ناچاری.|العلاج الأنجح للوسواس القهري: التعرض التدريجي للقلق دون تنفيذ الطقس القهري.|Gold-standard OCD therapy: gradually facing triggers while resisting compulsive rituals.','داخستنی دەرگا تەنها یەک جار و بەرگەگرتنی نیگەرانییەکە تا خۆی دادەبەزێت.|إغلاق الباب مرة واحدة فقط والسماح للقلق بالانخفاض تدريجياً.|Locking the door once and letting the urge to recheck fade naturally.','ocd'],
  ['Mindfulness','ئاگامەندی / هۆشیاریی ئێستا','اليقظة الذهنية','care','سەرنجدانی ئەنقەست لە ساتی ئێستا بێ حوکمدان و بێ پەلەکردن.|توجيه الانتباه بلطف إلى اللحظة الحالية دون إصدار أحكام.|Paying gentle, non-judgmental attention to the present moment.','هەستکردن بە گەرمیی پیاڵە چاکەت و هەناسەکانت بۆ دوو خولەک.|ملاحظة دفء كوب الشاي وحركة تنفّسك لدقيقتين.|Noticing the warmth of your tea and your breath for two quiet minutes.','mindfulness'],
  ['Psychiatrist','پزیشکی دەروونی','الطبيب النفسي','care','پزیشکێکە کۆلێژی پزیشکیی تەواو کردووە؛ دەتوانێت دەستنیشان بکات، دەرمان بنووسێت و چارەسەر دابنێت.|طبيب تخرج في كلية الطب؛ يشخّص الاضطرابات النفسية ويمكنه وصف الأدوية.|A medical doctor (MD) who diagnoses mental health conditions and can prescribe medication.','سەردانیکردن بۆ هەڵسەنگاندنی پزیشکی و ڕێکخستنی پلانی دەرمان.|استشارة طبية لتشخيص الحالة وتحديد خطة الدواء عند الحاجة.|Visiting for diagnostic evaluation and medication management.','antidepressants'],
  ['Psychologist / Therapist','دەروونناس / دەروونچارەسەرکار','الأخصائي النفسي / المعالج','care','پسپۆڕی دەروونناسی کە بە گفتوگۆی زانستی (وەک CBT) یارمەتیی گۆڕینی بیر و ڕەفتار دەدات.|متخصص في علم النفس يقدم العلاج بالكلام (مثل CBT) وتطوير مهارات التكيّف.|A trained specialist providing evidence-based talk therapy and coping strategies.','دانیشتنی هەفتانە بۆ فێربوونی مامەڵەکردن لەگەڵ نیگەرانی و پەیوەندییەکان.|جلسات أسبوعية لبناء مهارات التعامل مع القلق والعلاقات.|Weekly therapy sessions focused on coping skills and emotional healing.','cbt'],
  ['Stigma','شەرمەزارکردن / تێڕوانینی هەڵە','الوصمة الاجتماعية','care','بۆچوونی نەرێنی و نادروستی کۆمەڵگا کە وا دەکات خەڵک لە داواکردنی یارمەتیی دەروونی بترسن.|الأحكام الاجتماعية الخاطئة التي تجعل الناس يخجلون من طلب المساعدة النفسية.|Unfair social shame that discourages people from seeking mental health care.','وتنی «پزیشکی دەروونی تەنها بۆ شێتە» — کە بە تەواوی هەڵەیە.|قول «الطبيب النفسي للمجانين فقط» — وهي فكرة خاطئة تماماً.|Believing therapy is only for “crazy” people — a harmful myth.','daily'],
  ['Psychoeducation','هۆشیاریی دەروونی','التثقيف النفسي','care','فێربوونی زانیاریی زانستی و سادە دەربارەی چۆنیەتی کارکردنی مێشک و نەخۆشییە دەروونییەکان.|تعلّم معلومات علمية واضحة عن كيفية عمل الدماغ والصحة النفسية.|Learning clear, evidence-based facts about how mental health conditions work.','خوێندنەوەی بابەتەکانی ئاگایی بۆ تێگەیشتن لە هێرشی پانیک.|قراءة أدلة Agaii لفهم نوبات الهلع وكيفية التعامل معها.|Reading trusted guides like Agaii to understand why panic happens.','daily'],
  ['Self-Efficacy','بڕوا بە توانای خۆت','الكفاءة الذاتية','cbt','متمانە بەوەی دەتوانیت بە هەنگاوی بچووک بەسەر ئاستەنگێکدا زاڵ ببیت.|الثقة بقدرتك على تجاوز التحديات بخطوات عملية متدرجة.|Belief in your ability to take effective action toward a goal.','بەبیرخستنەوەی کاتێکی پێشوو کە کێشەیەکی قورست تێپەڕاند.|تذكّر موقف صعب سابق استطعت تجاوزه بنجاح.|Recalling past hard things you handled before starting a new challenge.','problem-solving'],
  ['Procrastination','دواخستن','التسويف','habit','دواخستنی کارێکی گرنگ؛ زۆرجار هۆکارەکەی ترس لە شکست یان قورسیی هەستە، نەک تەمبەڵی.|تأجيل مهمة مهمة؛ وسببه غالباً القلق من الفشل أو الإرهاق وليس الكسل.|Delaying a task — usually driven by overwhelm or fear of failure, not laziness.','سەیرکردنی مۆبایل لەبری دەستپێکردنی خوێندن؛ چارەسەر: تەنها ٥ خولەک دەست پێ بکە.|تصفح الهاتف بدلاً من الدراسة؛ الحل: ابدأ بخمس دقائق فقط.|Scrolling instead of studying; fix: commit to just 5 tiny minutes.','problem-solving'],
  ['Sleep Hygiene','تەندروستیی خەو','نظافة النوم','habit','کۆمەڵە خوویەکی ڕۆژانە کە کوالێتیی خەو باشتر دەکەن.|مجموعة عادات يومية تحسّن جودة النوم وانتظامه.|Daily habits and bedroom routines that support deep, steady sleep.','کاتی هەستانی جێگیر، کەمکردنەوەی کافایین دوای نیوەڕۆ و ژووری تاریک.|وقت استيقاظ ثابت، تقليل الكافيين مساءً وغرفة هادئة مظلمة.|Consistent wake time, no late caffeine, and a cool dark room.','sleep'],
  ['Circadian Rhythm','کاتژمێری بایۆلۆجی','الساعة البيولوجية','habit','سیستەمی ناوەکیی ٢٤ کاتژمێری جەستە کە کاتی خەو، بێداری و وزە ڕێک دەخات.|النظام الداخلي للجسد (٢٤ ساعة) الذي ينظم النوم واليقظة والطاقة.|The body’s internal 24-hour clock regulating sleep, alertness, and hormones.','بەرکەوتنی تیشکی خۆری بەیانی بۆ ڕێکخستنەوەی کاتی خەوتن.|التعرض لضوء الشمس صباحاً لضبط موعد النوم ليلاً.|Getting 10 minutes of morning sunlight to anchor sleep at night.','insomnia'],
  ['Sleep Paralysis','ئیفلیجیی خەو / بەختەک','شلل النوم (الجاثوم)','habit','بێداربوونەوەی مێشک پێش ئەوەی ماسولکەکان بجووڵێن بۆ چەند چرکەیەک؛ ترسناکە بەڵام زیانبەخش نییە.|استيقاظ الوعي قبل حركة العضلات لثوانٍ؛ تجربة مخيفة لكنها غير خطيرة طبياً.|Briefly waking while muscles remain in sleep mode; scary but medically harmless.','ڕێکخستنی کاتی خەو و دوورکەوتنەوە لە خەوتن لەسەر پشت کەمی دەکاتەوە.|انتظام النوم وتجنّب الإرهاق الشديد يقللان تكرارها.|Regular sleep schedules and lowering exhaustion reduce episodes.','paralysis'],
  ['Active Recall','بیرهێنانەوەی چالاک','الاسترجاع النشط','habit','داخستنی کتێب و پرسیارکردن لە خۆت لەبری خوێندنەوەی بێکۆتای هەمان لاپەڕە.|إغلاق الكتاب واختبار ذاكرتك بدلاً من إعادة القراءة السلبية.|Testing yourself from memory instead of passively re-reading notes.','خوێندنەوەی بڕگەیەک، داخستنی کتێب و ڕوونکردنەوەی بە وشەی خۆت.|قراءة فقرة ثم إغلاق الكتاب وشرحها بكلماتك الخاصة.|Reading one page, closing the book, and explaining the key idea aloud.','memory'],
  ['Spaced Repetition','دووبارەکردنەوەی بەماوە','التكرار المتباعد','habit','پێداچوونەوەی زانیاری بە مەودای زیادبوو (ڕۆژی ١، ٣، ٧) بۆ چەسپاندنی لە یادەوەریی درێژخایەن.|مراجعة المعلومات على فترات متباعدة (يوم ١، ٣، ٧) لتثبيتها في الذاكرة.|Reviewing material at growing intervals (day 1, 3, 7) to lock in long-term memory.','بەکارهێنانی کارتەکانی ناوەندی خوێندکارانی ئاگایی بۆ پۆلی ١٢.|استخدام بطاقات مركز الطلبة في Agaii قبل الامتحانات.|Using Agaii’s Student Centre review cards before exams.','memory'],
  ['Habit Loop','سووڕی خوو','حلقة العادة','habit','چۆنیەتی دروستبوونی هەر خوویەک لە سێ هەنگاودا: ئاماژە (Cue) ← کردار (Routine) ← پاداشت (Reward).|كيف تتشكّل العادة من ٣ خطوات: الإشارة ← السلوك ← المكافأة.|How habits form: Cue → Routine → Reward.','دانانی پەرداخێک ئاو لەسەر مێزەکەت شەو بۆ ئەوەی بەیانی یەکسەر بیخۆیتەوە.|وضع كوب ماء بجانب السرير لتشربه فور الاستيقاظ.|Leaving your walking shoes by the door to make a morning walk effortless.','daily'],
  ['ADHD','کەم‌سەرنجی و زۆرجووڵەیی','فرط الحركة وتشتت الانتباه','care','جیاوازییەکی گەشەکردنی دەمار کە کار دەکاتە سەر سەرنج، ڕێکخستنی کات و پەلەکردن.|حالة نمائية عصبية تؤثر في التركيز وتنظيم الوقت والاندفاع.|A neurodevelopmental condition affecting attention regulation, planning, and impulse control.','سەرنجدانی زۆر لەسەر شتێکی سەرنجڕاکێش بەڵام قورسیی تەواوکردنی کاری ڕۆتینی.|تركيز عميق في ما تحب وصعوبة في المهام الروتينية.|Hyperfocusing on interesting projects while forgetting routine errands.','adhd'],
  ['Social Anxiety','نیگەرانیی کۆمەڵایەتی','القلق الاجتماعي','emo','ترسی توند و بەردەوام لە حوکمدان یان شەرمەزاربوون لەبەردەم خەڵکدا.|خوف شديد ومستمر من حكم الآخرين أو الإحراج في المواقف الاجتماعية.|Intense fear of being judged or embarrassed in everyday social settings.','خۆبواردن لە قسەکردن لە پۆل یان چوونە دانیشتنی خێزانی.|تجنّب التحدث في الصف أو حضور التجمعات العائلية.|Avoiding speaking in class or answering phone calls out of fear of judgment.','social'],
  ['Grief','شین و خەمی لەدەستدان','الحزن على الفقد','emo','کاردانەوەی سروشتی و تاکەکەسی بەرامبەر لەدەستدانی ئازیزێک یان گۆڕانێکی گەورەی ژیان.|الاستجابة الطبيعية والفردية لفقدان شخص عزيز أو تغيير كبير.|The natural, deeply personal response to losing someone or something loved.','هاتن و چوونی شەپۆلی گریان، بیرەوەری، تووڕەیی یان سڕبوون.|موجات متقلبة من البكاء والذكريات أو الخدر العاطفي.|Waves of tears, memories, numbness, and quiet moments — with no fixed timeline.','grief'],
  ['Emotional Regulation','ڕێکخستنی هەست','تنظيم المشاعر','care','توانای هەستپێکردنی هەستە توندەکان و هێورکردنەوەیان بێ ئەوەی زیان بە خۆت یان کەسانی تر بگەیەنیت.|القدرة على احتواء المشاعر القوية وتهدئتها دون إيذاء النفس أو الآخرين.|Managing intense emotions smoothly without bottling them up or exploding.','وەستان بۆ ٦٠ چرکە و هەناسەدانی قووڵ پێش وەڵامدانەوە لە کاتی تووڕەییدا.|التوقف لدقيقة والتنفّس العميق قبل الرد وقت الغضب.|Pausing for 60 seconds of slow breathing before replying in anger.','anger'],
  ['Self-Esteem','بەهای خود / متمانە بە خۆ','تقدير الذات','emo','چۆنیەتی هەڵسەنگاندن و ڕێزگرتنت لە بەهای خۆت وەک مرۆڤێک.|نظرتك لقيمتك الذاتية واحترامك لنفسك كإنسان.|Your overall sense of personal worth and self-respect.','باوەڕبوون بەوەی شایستەی ڕێزیت تەنانەت کاتێک هەڵە دەکەیت.|الإيمان بأنك تستحق الاحترام حتى عندما تخطئ.|Knowing you deserve respect even on days you fall short.','esteem']
];

function norm(s){
  return s.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065fـ\u200c\u200d]/g,'').replace(/[يىێ]/g,'ی').replace(/ك/g,'ک').replace(/[إآأ]/g,'ا').replace(/[ةە]/g,'ه').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ۆ/g,'و').trim();
}
const nameOf=item=>item[[1,2,0][i]];
const midnight=new Date();
const today=Math.floor(Date.UTC(midnight.getFullYear(),midnight.getMonth(),midnight.getDate())/864e5);
const digits=v=>i===2?String(v):String(v).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]);

// Word of the day: a fixed walk through all terms, one per calendar day.
function wordOfDay(){
  const box=$('dicDay'),item=TERMS[(today*7)%TERMS.length];
  box.replaceChildren();
  const h=document.createElement('small');h.textContent=t('وشەی ئەمڕۆ|كلمة اليوم|Word of the day');
  const w=document.createElement('h2');w.textContent=nameOf(item);
  const p=document.createElement('p');p.textContent=t(item[4]);
  const e=document.createElement('p');e.className='dic-ex';e.textContent=t(item[5]);
  const go=document.createElement('button');go.type='button';go.className='dic-start';
  go.textContent=t('٥ وشە تاقی بکەرەوە|اختبر ٥ كلمات|Try 5 words');go.onclick=startQuiz;
  box.append(h,w,p,e,go);
}

function mix(a){for(let k=a.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[a[k],a[r]]=[a[r],a[k]]}return a}
// A definition that contains its own term would give the answer away.
const fair=item=>!norm(t(item[4])).includes(norm(nameOf(item)));
function startQuiz(){
  quiz={at:0,score:0,rows:mix(TERMS.filter(fair)).slice(0,5).map(item=>{
    const near=mix(TERMS.filter(x=>x!==item&&x[3]===item[3])),far=mix(TERMS.filter(x=>x[3]!==item[3]));
    return [item,mix([item,...near.concat(far).slice(0,2)])];
  })};
  drawQuiz();
}
function drawQuiz(){
  const box=$('dicDay');box.replaceChildren();
  const make=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;box.append(e);return e};
  const button=(text,cls,fn)=>{const b=make('button',text,cls);b.type='button';b.onclick=fn;return b};
  if(quiz.at===5){
    const h=make('h2',t('تەواو بوو!|انتهيت!|Done!'));h.tabIndex=-1;
    make('p',digits(quiz.score)+' / '+digits(5)+' · '+(quiz.score>3?t('زۆر باشە.|ممتاز.|Well done.'):t('هەر جارێک دەیکەیت زیاتر لەبیرت دەمێنێت.|كل محاولة تثبّت المعنى أكثر.|Each try helps the meanings stick.')));
    button(t('٥ وشەی تر|٥ كلمات أخرى|Another 5'),'dic-start',startQuiz);
    button(t('داخستن|إغلاق|Close'),'dic-btn',()=>{quiz=null;wordOfDay();$('dicDay').scrollIntoView({block:'nearest'})});
    h.focus({preventScroll:true});return;
  }
  const [item,choices]=quiz.rows[quiz.at];
  make('small',digits(quiz.at+1)+' / '+digits(5));
  const h=make('h2',t('ئەمە کام وشەیە؟|ما هذه الكلمة؟|Which word is this?'));h.tabIndex=-1;
  make('p',t(item[4]));
  const opts=[];
  choices.forEach(c=>{
    const b=button(nameOf(c),'dic-opt',()=>{
      opts.forEach(([x,o])=>{x.disabled=true;if(o===item)x.classList.add('right')});
      if(c===item)quiz.score++;else b.classList.add('wrong');
      const say=make('p',(c===item?t('✓ دروستە. |✓ صحيح. |✓ Correct. '):t('وەڵامەکە: |الإجابة: |The answer: ')+nameOf(item)+'. ')+t(item[5]),'dic-ex');say.setAttribute('role','status');
      button(t('دواتر|التالي|Next'),'dic-start',()=>{quiz.at++;drawQuiz()}).focus({preventScroll:true});
    });
    opts.push([b,c]);
  });
  h.focus({preventScroll:true});
}

function render(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;quiz=null;history.replaceState(null,'','?lang='+langs[i]);render()};
  });
  $('dicTitle').textContent=t('فەرهەنگی دەروونناسی کوردی|قاموس علم النفس الكردي والعربي|Kurdish Psychology Dictionary');
  document.title=$('dicTitle').textContent+' · Agaii';
  $('dicSub').textContent=t(
    '٦٠ زاراوەی گرنگی دەروونناسی بە کوردیی سۆرانی، ئینگلیزی و عەرەبی — بە زمانی سادە و نموونەی ڕۆژانە بگەڕێ و هاوبەشی بکە.|٦٠ مصطلحاً أساسياً في علم النفس بالكردية والعربية والإنجليزية مع شرح بسيط ومثال يومي.|60 essential psychology terms in Sorani Kurdish, Arabic, and English with plain explanations and everyday examples.'
  );
  if(!quiz)wordOfDay();
  const qInput=$('dicQuery');
  qInput.placeholder=t('گەڕان: سنوور، قلق، Burnout|ابحث: حدود، قلق، Burnout|Search: burnout, سنوور');

  const catsBox=$('dicCats');catsBox.replaceChildren();
  CATS.forEach(([id,lbl])=>{
    const b=document.createElement('button');b.type='button';b.className='dic-cat';
    b.setAttribute('role','tab');b.setAttribute('aria-selected',String(cat===id));
    b.textContent=t(lbl);
    b.onclick=()=>{cat=id;limit=12;render()};
    catsBox.append(b);
  });

  const nq=norm(query.trim());
  const filtered=TERMS.filter(item=>{
    if(cat!=='all'&&item[3]!==cat)return false;
    if(!nq)return true;
    return norm(item[0]+' '+item[1]+' '+item[2]+' '+item[4]+' '+item[5]).includes(nq);
  });

  $('dicCount').textContent=digits(filtered.length)+' / '+digits(TERMS.length);
  const list=$('dicList');list.replaceChildren();
  if(!filtered.length){
    const emp=document.createElement('div');emp.className='dic-empty';
    emp.textContent=t('هیچ زاراوەیەک نەدۆزرایەوە. وشەیەکی تر تاقی بکەرەوە.|لم يُعثر على مصطلح مطابق. جرّب كلمة أخرى.|No matching terms found. Try another keyword.');
    list.append(emp);return;
  }

  const catName=id=>t((CATS.find(c=>c[0]===id)||CATS[0])[1]);
  filtered.slice(0,limit).forEach(item=>{
    const [en,ckb,ar,cId,def,ex,slug]=item;
    const card=document.createElement('article');card.className='dic-card';
    const mainHeading=i===0?ckb:i===1?ar:en;
    const secondary=i===0
      ? '<span class="dic-en">'+en+'</span><span class="dic-ar">· '+ar+'</span>'
      : i===1
        ? '<span class="dic-en">'+en+'</span><span class="dic-ar">· '+ckb+'</span>'
        : '<span class="dic-ar" dir="rtl" lang="ckb">'+ckb+' · '+ar+'</span>';
    card.innerHTML=
      '<div class="dic-top">'+
        '<div class="dic-terms"><h2>'+mainHeading+'</h2><div>'+secondary+'</div></div>'+
        '<span class="dic-tag">'+catName(cId)+'</span>'+
      '</div>'+
      '<p class="dic-def">'+t(def)+'</p>'+
      '<p class="dic-ex"><b>'+t('نموونە|مثال|Example')+':</b> '+t(ex)+'</p>'+
      '<div class="dic-actions"></div>';

    const act=card.querySelector('.dic-actions');
    const copy=document.createElement('button');copy.type='button';copy.className='dic-btn';
    copy.textContent='📋 '+t('کۆپیکردن بۆ هاوبەشکردن|نسخ للمشاركة|Copy card');
    copy.onclick=async()=>{
      const txt=ckb+' ('+en+' · '+ar+')\n'+t(def)+'\n'+t('نموونە|مثال|Example')+': '+t(ex)+'\n— Agaii: https://ahmed0sattar.github.io/Agaii/dictionary.html';
      try{await navigator.clipboard.writeText(txt);copy.textContent='✓ '+t('کۆپی کرا|تم النسخ|Copied!')}
      catch{copy.textContent=t('کۆپی نەکرا|تعذّر النسخ|Copy failed')}
      setTimeout(()=>{copy.textContent='📋 '+t('کۆپیکردن بۆ هاوبەشکردن|نسخ للمشاركة|Copy card')},1800);
    };
    act.append(copy);
    if(slug){
      const link=document.createElement('a');link.className='dic-btn';
      link.href=langs[i]+'-'+slug+'.html';
      link.textContent=t('زیاتر بخوێنەوە ←|اقرأ المزيد ←|Read full guide →');
      act.append(link);
    }
    list.append(card);
  });
  if(filtered.length>limit){
    const more=document.createElement('button');more.type='button';more.className='dic-more';
    more.textContent=t('وشەی زیاتر|كلمات أكثر|More words')+' ('+digits(filtered.length-limit)+')';
    more.onclick=()=>{const from=limit;limit+=12;render();const next=list.children[from].querySelector('h2');next.tabIndex=-1;next.focus()};
    list.append(more);
  }
}

$('dicQuery').addEventListener('input',e=>{query=e.target.value;limit=12;render()});
render();
})();
