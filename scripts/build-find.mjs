// Builds data/find.js, the small offline index behind "Ask Agaii" (ask.js).
// Run: node scripts/build-find.mjs     Test: node tests/find.mjs
// NEEDS: what people say -> what Agaii offers. Words are Kurdish, Arabic (Iraqi) and English, separated by commas. Spelling is folded, so ێ/ی, ە/ه, ك/ک are the same.
//   plan: n = something to do now, r = something to read, c = a longer course, h = help from people
//   u:1 = needs a doctor soon, so help comes first.  u:2 = a physical emergency, first aid comes first.
import fs from 'node:fs';
const root = new URL('../', import.meta.url), read = f => fs.readFileSync(new URL(f, root), 'utf8');
const N = (id, name, words, plan, u = 0) => ({ id, name, words, plan, u });
export const NEEDS = [
N('sleep', 'خەوت نایەت|ما يجيك نوم|Trouble sleeping', 'خەوم نایەت,ناتوانم بخەوم,ناخەوم,بێخەوی,خەوم نەما,خەوم نییە,خەوم تێکچوو,خەو,نوستن,بێ خەو,ما انام,ما اگدر انام,ما اقدر انام,ما يجيني نوم,ارق,قلة نوم,نوم,سهران,لا استطيع النوم,cant sleep,cannot sleep,insomnia,sleepless,awake all night,sleep', 'n:night r:insomnia c:sleep-course'),
N('nightmare', 'خەونی ناخۆش|كوابيس|Nightmares', 'خەونی ناخۆش,خەونی ترسناک,کابووس,مۆتەکە,كابوس,كوابيس,احلام مزعجة,nightmare,bad dream', 'n:night r:nightmares c:sleep-course'),
N('paralysis', 'فەلەجی خەو|شلل النوم|Sleep paralysis', 'فەلەجی خەو,ناتوانم بجووڵێم کاتی خەو,جاثوم,شلل النوم,ما اتحرك بالنوم,sleep paralysis,cant move when i wake', 'n:night r:paralysis'),
N('overthink', 'مێشکت ناوەستێت|تفكيرك ما يوگف|Overthinking', 'مێشکم ناوەستێت,زۆر بیر دەکەمەوە,بیرکردنەوەم ناوەستێت,بیرکردنەوەی زۆر,سەرم ناوەستێت,مێشکم,بیرکردنەوە,افكر هواي,تفكيري ما يوگف,تفكير زايد,راسي ما يوگف,كثرة التفكير,عقلي ما يوگف,تفكير,overthink,cant stop thinking,mind wont stop,racing thoughts', 'n:reset@worry r:feelings#mind c:anxiety-course'),
N('worry', 'نیگەرانیت|قلقان|Worry and anxiety', 'نیگەرانم,نیگەرانی,دڵەڕاوکێ,دلەراوکێ,دەترسم شتێک ڕووبدات,ئەی ئەگەر,قلقان,قلق,متوتر,خايف يصير شي,توتر,anxious,anxiety,worry,worried,nervous', 'n:reset@worry r:anxiety c:anxiety-course h:check'),
N('panic', 'هێرشی پانیک|نوبة هلع|A panic attack', 'هێرشی پانیک,پانیک,دڵم خێرا لێ دەدات,لەناکاو دەترسم,هەناسەم تەنگ دەبێت,وا هەست دەکەم دەخنکێم,نوبة هلع,هلع,گلبي يدگ سريع,خفقان,اختنگ فجأة,panic,heart racing,heart is racing,sudden fear', 'n:now r:panic c:panic-course h:first-visit'),
N('low', 'دڵتەنگیت|حزين أو ضايج|Feeling low', 'دڵم تەنگە,دڵتەنگم,دڵتەنگ,خەمبارم,خەمۆکی,خەمۆکم,دەگریم,گریان,هیچ حەزم نییە,بێ هیوا,بێهیوا,حزين,حزن,ضايج,اكتئاب,مكتئب,ابچي,ابكي,ما الي خلگ,يائس,sad,depressed,depression,hopeless,crying,feel down,low mood', 'n:reset@low r:depression c:story h:check'),
N('energy', 'وزەت نەماوە|ما عندك طاقة|No energy', 'تاقەتم نییە,وزەم نییە,وزەم نەما,ماندووم,زۆر ماندوو,بێتاقەت,تەمبەڵم,ما عندي طاقة,تعبان,ماكو طاقة,ما الي حيل,مرهق,كسلان,no energy,tired,exhausted,no motivation,lazy', 'n:feelings#notaqat r:depression c:story h:check'),
N('numb', 'هیچ هەست ناکەیت|ما تحس بشي|Feeling numb or empty', 'هیچ هەست ناکەم,بێهەستم,بەتاڵم,هیچ شتێک دڵخۆشم ناکات,ما احس بشي,خدران,فارغ من جوه,ما يفرحني شي,numb,empty inside,feel empty,feel nothing,nothing makes me happy', 'n:feelings#numb r:voice#empty c:story h:check'),
N('anger', 'تووڕەیی|العصبية|Anger', 'زوو تووڕە دەبم,تووڕەم,تووڕەیی,تووڕە,هاوار دەکەم,عەسەبی,عصبي,غضب,اعصب,عصبية,اصيح,angry,anger,temper,i shout,rage', 'n:now r:anger c:program#anger'),
N('stress', 'فشار|ضغط|Stress', 'فشارم لەسەرە,فشار,سترێس,وەڕسم,بێزارم,زەحمەتە بۆم,مضغوط,ضغط,زهگت,ملیت من الشغل,stress,stressed,pressure,overwhelmed', 'n:now r:stress c:program#anxiety'),
N('lonely', 'تەنیایی|الوحدة|Loneliness', 'تەنیام,تەنیایی,بێ هاوڕێ,هاوڕێم نییە,کەسم نییە,وحيد,وحدي,الوحدة,ما عندي اصدقاء,ما عندي ربع,ماكو احد,lonely,alone,no friends,nobody', 'n:question r:loneliness h:say'),
N('shy', 'شەرم و ترس لە خەڵک|الخجل والخوف من الناس|Shyness and fear of people', 'شەرم دەکەم,شەرمنم,شەرم,لە خەڵک دەترسم,ترس لە خەڵک,ناتوانم لەگەڵ خەڵک قسە بکەم,ڕووم نایەت,استحي,خجول,خجل,اخاف من الناس,اخاف احچي گدام,رهاب اجتماعي,shy,social anxiety,afraid of people,fear of people,talking to people', 'n:brave r:social c:social-course'),
N('present', 'قسەکردن لەبەردەم خەڵک|الحچي گدام الناس|Speaking in front of people', 'پێشکەشکردن,سیمینار,لەبەردەم پۆل,لەبەردەم خەڵک قسە,العرض,سمنار,گدام الصف,امام الجمهور,presentation,public speaking,seminar,speak in front', 'n:brave r:students#present c:social-course'),
N('judged', 'خەڵک چی دەڵێن؟|شيگولون الناس؟|What people say', 'خەڵک چی دەڵێن,قسەی خەڵک,قسەی خەلک,ڕای خەڵک,حچي الناس,كلام الناس,شيگولون,نظرة الناس,what people think,what people say,what will people,being judged', 'n:hard r:voice#people c:social-course'),
N('sayno', 'ناتوانیت بڵێیت نا|ما تگدر تگول لا|Hard to say no', 'ناتوانم بڵێم نا,وتنی نا,بڵێم نا,ما اگدر اگول لا,اگول لا,اقول لا,say no,saying no,people pleas', 'n:say r:voice#no'),
N('esteem', 'خۆت بە کەم دەزانیت|تشوف نفسك قليل|Low self-esteem', 'متمانەم بە خۆم نییە,باوەڕم بە خۆم نییە,ڕقم لە خۆمە,من بێ نرخم,متمانە بە خۆ,ثقة بالنفس,ما عندي ثقة,ما اثق بنفسي,اكره نفسي,confidence,self esteem,self-esteem,hate myself,not good enough,worthless', 'n:thought r:esteem'),
N('exam', 'تاقیکردنەوە و خوێندن|الامتحانات والدراسة|Exams and studying', 'تاقیکردنەوە,تاقیکردنەوەی وەزاری,وەزاری,خوێندن,ناتوانم بخوێنم,پۆلی دوانزە,پۆلی ١٢,نمرە,امتحان,وزاري,سادس,دراسة,ما اگدر ادرس,درجات,exam,study,studying,grades,test tomorrow', 'n:study r:students#exam-pressure c:program#study'),
N('focus', 'سەرنج|التركيز|Focus and attention', 'سەرنجم نییە,ناتوانم سەرنج بدەم,سەرنج,تەرکیز,ما اگدر اركز,تركيز,adhd,فرط الحركة,cant focus,cant concentrate,concentrate,focus,attention', 'n:gym r:adhd'),
N('memory', 'بیرەوەری|الذاكرة|Memory', 'لەبیرم دەچێت,لەبیر,بیرەوەری,انسى,نسيان,ذاكرة,ذاكرتي,forget,memory,memorize,memorise', 'n:palace r:memory c:gym'),
N('phone', 'زۆر لەسەر مۆبایل|هواي على الموبايل|Too much phone', 'مۆبایل,زۆر سکرۆڵ,ئینستاگرام,تیکتۆک,مدمن موبايل,موبايل,تصفح,سوشيال,phone addiction,too much phone,scrolling,social media', 'n:brave r:media c:program'),
N('ocd', 'وەسواس|الوسواس|OCD', 'وەسواس,وەسواسم هەیە,دەست شووشتن,دەستم دەشۆم,زۆر دەشۆم,دووبارە دەپشکنم,وسواس,اغسل ايدي,غسل اليدين,اتأكد هواي,اعيد هواي,ocd,washing my hands,wash my hands,checking again,compulsion,obsess', 'n:ocd-course r:ocd h:first-visit'),
N('waswas', 'وەسواسی دەستنوێژ و نوێژ|وسواس الوضوء والصلاة|OCD about ablution and prayer', 'دەستنوێژ,دەستنوێژ دووبارە,نوێژ دووبارە,وەسواسی نوێژ,وضوء,اعيد الوضوء,اعيد الصلاة,وسواس الصلاة,ablution,wudu,repeat my prayer,repeat prayers', 'n:faith#waswas c:ocd-course h:first-visit'),
N('intrusive', 'بیری ناخوازراو|أفكار غير مرغوبة|Unwanted thoughts', 'بیری ناخوازراو,بیری خراپ,بیری پیس,کفر,بیری ئایینی,افكار غريبة,افكار مزعجة,افكار سيئة,افكار دينية,كفر,intrusive,unwanted thought,bad thoughts,blasphem', 'n:hard#intrusive r:ocd c:ocd-course h:first-visit'),
N('faith', 'باوەڕ و دەروون|الإيمان والنفس|Faith and mental health', 'ئیمانم کەمە,کەمیی ئیمان,نوێژ دەکەم,ئیمان,گوناهبارم,ايماني ضعيف,ضعف ايمان,اصلي وبعدني,ذنب ديني,weak faith,my faith,pray,sin', 'r:faith#weak n:faith#prayer h:first-visit'),
N('jinn', 'چاوەزار یان جن؟|حسد أو جن؟|Evil eye or jinn?', 'جن,جنۆکە,چاوەزار,سیحر,جادوو,مەلا,حسد,سحر,عين,مسحور,جني,jinn,evil eye,magic,possessed', 'r:faith#evil-eye h:directory', 1),
N('grief', 'لەدەستدانی ئازیزێک|فقدان شخص عزيز|Losing someone', 'کۆچی دوایی,لەدەستم دا,لەدەستدان,دایکم مرد,باوکم مرد,شین,پرسە,توفى,توفت,فقدت,عزاء,فراق,died,passed away,lost my,grief,mourning', 'r:grief n:faith#grief h:say'),
N('breakup', 'جیابوونەوە|الانفصال|A breakup', 'جێی هێشتم,جیابوومەوە,جیابوونەوە,خۆشەویستم,عیشق,دڵم شکا,تركني,تركتني,انفصلت,انفصال,حبيبي,حبيبتي,كسر گلبي,breakup,broke up,left me,heartbroken,my ex', 'n:reset@low r:relations h:say'),
N('marriage', 'هاوسەرگیری|الزواج|Marriage', 'هاوسەرگیری,زەواج,دەمەوێت زەواج بکەم,خوازبێنی,دەستگیران,زواج,خطوبة,خطيبي,خطيبتي,اتزوج,marriage,get married,engaged,fiance,wedding', 'n:bonds r:hard#marriage h:say'),
N('spouse', 'کێشە لەگەڵ هاوسەر|مشاكل ويا الشريك|Trouble with a partner', 'مێردم,ژنم,هاوسەرم,مێردەکەم,ژنەکەم,شەڕ لەگەڵ مێردم,شەڕ لەگەڵ ژنم,زوجي,زوجتي,رجلي,مرتي,اتعارك ويا,husband,wife,my partner,we argue,we fight', 'n:say r:relations c:bonds'),
N('divorce', 'تەڵاق|الطلاق|Divorce', 'تەڵاق,جیابوونەوە لە مێرد,جیابوونەوە لە ژن,طلاق,اطلگ,مطلقة,divorce', 'r:relations n:say h:directory'),
N('inlaws', 'خەزووران|أهل الزوج|In-laws', 'خەسوو,خەزوور,خەزووران,خەسووم,حماتي,حماة,بيت عمي,اهل زوجي,mother in law,mother-in-law,in-laws,in laws', 'n:family#inlaws r:family h:say'),
N('parents', 'دایک و باوک|الأهل|Parents', 'باوکم,دایکم,ماڵەوەمان,بەراوردم دەکەن,دایک و باوکم,ابويه,ابوي,امي,اهلي,يقارنوني,my father,my mother,my parents,my family,compare me', 'n:say r:hard#compare c:family'),
N('kids', 'منداڵەکەم|طفلي|My child', 'منداڵەکەم,منداڵم,کوڕەکەم,کچەکەم,منداڵ گوێ ناگرێت,پەروەردە,طفلي,ابني,بنتي,ما يسمع الكلام,تربية,اطفالي,my child,my son,my daughter,my kid,parenting,wont listen', 'r:parenting n:say h:directory'),
N('autism', 'ئۆتیزم|التوحّد|Autism', 'ئۆتیزم,منداڵەکەم قسە ناکات,توحد,طفلي ما يحچي,autism,autistic,not talking yet', 'r:autism h:directory'),
N('money', 'پارە و قەرز|الفلوس والديون|Money and debt', 'پارەم نییە,پارە,قەرز,قەرزارم,مووچە,فلوس,ديون,دين,مديون,راتب,ما عندي فلوس,money,debt,salary,broke', 'r:money n:hard#money'),
N('job', 'کار و بێکاری|الشغل والبطالة|Work and unemployment', 'بێکارم,بێکاری,کارم نییە,دامەزراندن,چاوپێکەوتنی کار,بطالة,عاطل,ما عندي شغل,ما الگي شغل,تعيين,مقابلة عمل,unemployed,no job,find a job,job interview,find work', 'n:interview r:students#jobs c:money'),
N('burnout', 'سووتان لە کار یان خوێندن|الاحتراق|Burnout', 'سووتان,لە کار ماندووم,لە کارەکەم بێزارم,احتراق,تعبت من الشغل,كرهت الشغل,burnout,burned out,burnt out,hate my job', 'n:reset@low r:students#burnout c:program'),
N('medstudent', 'خوێندکاری پزیشکی|طالب طب|Medical student', 'خوێندکاری پزیشکی,پزیشکی دەخوێنم,ئۆسکی,طالب طب,كلية الطب,اوسكي,medical student,med student,osce,clinical rotation', 'r:students#osce n:patients c:hospital'),
N('phobia', 'ترسێکی دیاریکراو|خوف محدد|A specific fear', 'فۆبیا,ترس لە بەرزی,ترس لە سەگ,ترس لە خوێن,ترس لە دەرزی,فوبيا,اخاف من الكلاب,اخاف من المرتفعات,اخاف من الابرة,phobia,afraid of heights,afraid of dogs,fear of needles,fear of flying', 'n:brave r:phobias c:panic-course'),
N('illness', 'ترس لە نەخۆشی|الخوف من المرض|Fear of illness', 'دەترسم نەخۆش بم,ترس لە نەخۆشی,وا دەزانم شێرپەنجەم هەیە,اخاف من المرض,اخاف عندي سرطان,وسواس المرض,health anxiety,afraid i have cancer,afraid i am sick,think i am sick', 'n:thought r:health-anxiety c:anxiety-course'),
N('trauma', 'ڕووداوێکی ترسناک|حادث صعب|After something terrible', 'ڕووداوی ترسناک,ڕووداوەکە دێتەوە بیرم,جەنگ,تەقینەوە,ئەنفال,کیمیاباران,صدمة,حرب,انفجار,يرجعلي الموقف,الحادث,trauma,ptsd,flashback,war,explosion,accident keeps', 'n:now r:trauma h:first-visit'),
N('psychosis', 'بیستنی دەنگ یان باوەڕی سەیر|سماع أصوات أو أفكار غريبة|Hearing or believing unusual things', 'دەنگ دەبیستم,دەنگ دەبیستێت,گوێی لە دەنگە,شتی سەیر دەبینێت,دەڵێت خەڵک بەدوایەوەن,شیزۆفرینیا,سایکۆز,اسمع اصوات,يسمع اصوات,يشوف اشياء,يراقبوه,فصام,ذهان,hearing voices,hear voices,hears voices,hallucinat,schizophrenia,paranoid,psychosis', 'h:directory r:psychosis n:first-visit', 1),
N('bipolar', 'دووجەمسەری|ثنائي القطب|Bipolar disorder', 'دووجەمسەری,دوو جەمسەری,مانیا,زۆر دڵخۆش و پاشان دڵتەنگ,ثنائي القطب,هوس,bipolar,manic,mania', 'h:directory r:bipolar n:treat#stop', 1),
N('postnatal', 'دوای منداڵبوون|بعد الولادة|After having a baby', 'دوای منداڵبوون,منداڵم بووە,تازە منداڵم,بعد الولادة,ولدت,بعد ما جبت طفل,after birth,after having a baby,postnatal,postpartum,new mother,new baby', 'r:postnatal h:first-visit n:reset@low'),
N('pregnant', 'دووگیانی|الحمل|Pregnancy', 'دووگیانم,دووگیانی,حامل,الحمل,pregnant,pregnancy', 'r:treat#pregnancy h:first-visit'),
N('period', 'پێش سووڕی مانگانە|قبل الدورة|Before a period', 'سووڕی مانگانە,عادەی مانگانە,پێش عادە,الدورة,قبل الدورة,period,pms,menstrual', 'r:pms n:now'),
N('eating', 'خواردن و کێش|الأكل والوزن|Food and body worries', 'زۆر دەخۆم,ناتوانم بخۆم,ڕقم لە لەشمە,قەڵەوم,خۆم دەڕشێنمەوە,اكل هواي,ما اكل,اكره جسمي,فقدان الشهية العصبي,فقدان الشهية,القهم,الشره العصبي,الشره المرضي,شره,النهام العصبي,النهام,بوليميا,استفرغ,سمينة,binge,eating disorder,anorexia,bulimia,make myself sick,hate my body,cant stop eating', 'r:binge h:directory n:feelings'),
N('smoking', 'وازهێنان لە جگەرە|ترك التدخين|Quitting smoking', 'جگەرە,نێرگەلە,ڤەیپ,وازهێنان لە جگەرە,تدخين,جگاير,اركيلة,نرگيلة,فيب,smoking,quit smoking,cigarette,vape,vaping,shisha', 'r:smoking n:brave'),
N('addiction', 'ئەلکهول، مادە یان قومار|الكحول أو المواد أو القمار|Alcohol, drugs or gambling', 'ئالوودەم,ئالوودەبوون,مادەی هۆشبەر,کریستاڵ,عەرەق,خواردنەوە,قومار,ادمان,مدمن,مخدرات,كرستال,كحول,مشروب,قمار,addicted,addiction,drugs,crystal,alcohol,drinking,gambling', 'h:directory r:alcohol n:first-visit'),
N('meds', 'دەرمانی دەروونی|الأدوية النفسية|Psychiatric medicine', 'دەرمان,دەرمانی خەمۆکی,دەرمانی دەروونی,حەبی ئارامکەرەوە,ئالوودەم دەکات,دوا,دواء,ادوية نفسية,حبوب,مهدئ,medicine,medication,antidepressant,pills,side effect,tablets', 'r:treat n:treat#time h:first-visit'),
N('stopmeds', 'وەستاندنی دەرمان|إيقاف الدوا|Stopping medicine', 'دەرمانەکەم بوەستێنم,دەرمان بوەستێنم,وەستاندنی دەرمان,ژەمم لەبیر چوو,اوگف الدوا,اترك الدوا,ايقاف الدواء,نسيت الحبة,stop my medicine,stop taking,stop my medication,missed a dose,come off', 'r:treat#stop h:directory'),
N('ramadan', 'ڕەمەزان و دەرمان|رمضان والدوا|Ramadan and medicine', 'ڕەمەزان,بەڕۆژوو,ڕۆژوو,رمضان,صيام,صايم,ramadan,fasting', 'r:treat#ramadan h:first-visit'),
N('doctor', 'پزیشک یان دەروونناس|طبيب أو أخصائي|A doctor or psychologist', 'پزیشکی دەروونی,دەروونناس,پزیشک,دکتۆر,پسپۆڕ,کلینیک,نەخۆشخانە,طبيب نفسي,دكتور نفسي,دكتور,معالج,مختص,عيادة,مستشفى,psychiatrist,psychologist,therapist,doctor,clinic,hospital', 'h:directory r:first-visit n:check'),
N('secret', 'بە نهێنی سەردانی پزیشک|زيارة الطبيب بالسر|Keeping a visit private', 'کەس نەزانێت,بە نهێنی,ماڵەوە نەزانن,نهێنی,بالسر,محد يعرف,سرية,ما اريد اهلي يعرفون,in secret,nobody knows,confidential,keep it private,without my family knowing', 'r:hard#secret n:first-visit#private h:directory'),
N('fees', 'نرخ|الأجور|Fees', 'نرخی پزیشک,نرخ,چەند پارەیە,بێ بەرامبەر پزیشک,اجور,سعر الكشف,شگد الكشفية,how much does,fee,cost of', 'r:first-visit#booking h:directory'),
N('helpother', 'یارمەتیدانی کەسێکی نزیک|مساعدة شخص قريب|Helping someone close', 'هاوڕێکەم,براکەم,خوشکەکەم,چۆن یارمەتی بدەم,یارمەتی کەسێک,صديقي,صديقتي,اخوي,اختي,شلون اساعد,اساعد,my friend,my brother,my sister,help someone,how can i help', 'n:teach#listen r:say h:help'),
N('tellfamily', 'بە خێزانەکەم بڵێم|أحچي لأهلي|Telling my family', 'چۆن بە خێزانەکەم بڵێم,بە ماڵەوە بڵێم,تێم ناگەن,خێزانم تێناگات,شلون احچي لاهلي,اهلي ما يفهموني,ما يفهموني,tell my family,tell my parents,dont understand me,explain to my', 'n:teach r:say c:family'),
N('emptygoal', 'بەتاڵی دوای ئامانج|فراغ بعد الهدف|Empty after success', 'دەرچووم و هیچ,دوای دەرچوون,بعد التخرج,تخرجت,after graduation,after i graduated,reached my goal', 'r:voice#empty n:daily'),
N('game', 'یاری|ألعاب|Games', 'یاری,یاریم دەوێت,کاتم بەسەر بەرم,لعبة,العاب,العب,game,play,bored', 'n:arena c:bazaar r:detective'),
N('calm', 'ئارامبوونەوە|التهدئة|Calming down', 'ئارامم بکەرەوە,ئارامی,هەناسە,تەنفس,هديني,اهدا,تنفس,استرخاء,calm,relax,breathing,breathe slowly', 'n:now r:mindfulness c:media'),
N('unwell', 'باش نیت|مو زين|Not feeling well', 'باش نیم,هەستم خۆش نییە,حاڵم خراپە,نازانم چیمە,مو زين,تعبان نفسيا,نفسيتي تعبانة,ما اعرف شبيه,حالتي,not ok,not okay,feel bad,dont feel well,dont know what is wrong,mental health,help me', 'n:feelings r:reset h:help'),
N('choke', 'کەسێک دەخنکێت|أحد يختنگ|Someone is choking', 'منداڵەکەم دەخنکێت,دەخنکێت,خنکا,شتێکی لە قوڕگی گیراوە,طفلي يختنگ,يختنگ,اختنگ الطفل,choking,something stuck in throat', 'n:firstaid', 2),
N('bleed', 'خوێنبەربوون|نزيف|Heavy bleeding', 'خوێنی لێ دەڕوات,خوێنبەربوون,برینی قووڵ,نزيف,ينزف,جرح عميق,bleeding,deep cut', 'n:firstaid', 2),
N('burn', 'سووتان بە ئاگر یان ئاوی گەرم|حرق|A burn', 'سووتا,سووتاوی,ئاوی گەرم ڕژا,حرق,احترگ,مي حار,burned my,burnt my,a burn,hot water on,scald', 'n:firstaid', 2),
N('poison', 'دەرمان یان مادەیەکی زیانبەخشی خواردووە|تناول حبوب هواي أو مادة ضارة|Swallowed too much medicine or a harmful substance', 'حەبی زۆرم خوارد,زۆر حەبم خواردووە,پاکەتێک حەبم خوارد,حەبی خواردووە,حەبی قووت دا,پاتری قووت دا,پاککەرەوەی خواردەوە,ژەهراوی,بلع حبوب,شرب حبوب,بلع بطارية,شرب منظف,اخذت حبوب هواي,علبة حبوب,تسمم,overdose,swallowed tablets,swallowed pills,swallowed a battery,too many pills,too many tablets,whole pack of tablets,drank bleach,poison', 'n:firstaid#poison', 2),
N('collapse', 'لەهۆشچوون، فێ یان جەڵتە|إغماء أو تشنج أو جلطة|Collapse, seizure or stroke', 'لەهۆش چوو,بێهۆش,فێی لێهات,فێ,جەڵتە,سنگم ئازاری,ئازاری سنگ,اغمى,تشنج,صرع,جلطة,الم بالصدر,faint,unconscious,seizure,stroke,chest pain,collapsed,heart attack', 'n:firstaid', 2)
];
const guide = {}, mods = {}, topics = {};
const load = f => { const window = {}; new Function('window', read(f))(window); return window; };
Object.assign(guide, load('data/guide.js').GUIDE.t);
for (const f of ['feelings', 'hard', 'teach', 'first-visit', 'treat', 'faith', 'students', 'voice']) mods[f] = load('data/' + f + '.js').MOD.items.map(x => [x.id, x.n, x.s || '']);
{ const F = load('data/family.js').FAMILY; mods.family = Object.values(F.scenes || F.items || F).map(x => [x.id, x.n, x.k || '']); }
{ const s = read('explore.js'), a = s.indexOf('const topicNames={') + 17; Object.assign(topics, new Function('return ' + s.slice(a, s.indexOf('\n}', a) + 2))()); }
Object.assign(topics, { family: 'کێشەی خێزان و خەزووران|مشاكل العائلة وأهل الزوج|Family and in-law problems', money: 'نیگەرانیی پارە|القلق بسبب المال|Money worries', interview: 'چاوپێکەوتنی کار|مقابلة العمل|Job interviews', parenting: 'پەروەردەی منداڵ|تربية الأطفال|Parenting', media: 'مۆبایل و سۆشیال میدیا|الموبايل ووسائل التواصل|Phones and social media' });
export function page(ref, slot) { // -> [kind, address, title]. kind a = article (needs the language in its name), p = tool page
  const [id, hash] = ref.split(/[#@]/), forr = ref.includes('@');
  const article = (slot === 'r' || !guide[id]) && fs.existsSync(new URL('en-' + id + '.html', root)) && !(hash && mods[id]);
  if (article) { if (!topics[id]) throw Error('no title for ' + ref); return ['a', id, topics[id]]; }
  if (!guide[id] || !fs.existsSync(new URL(id + '.html', root))) throw Error('no page ' + ref);
  if (hash && mods[id]) { const c = mods[id].find(x => x[0] === hash); if (!c) throw Error('no card ' + ref); return ['p', id + '#' + hash, c[1]]; }
  if (forr) return ['p', id + '@' + hash, guide[id][1]];
  return ['p', id + (hash ? '#' + hash : ''), guide[id][1]];
}
export function build() {
  const need = NEEDS.map(x => [x.id, x.name, x.words, x.plan.split(' ').map(p => [p[0], ...page(p.slice(2), p[0])]), x.u]);
  const rows = [];
  for (const k in guide) rows.push(['p', k, guide[k][1], guide[k][2]]);
  for (const m in mods) for (const [id, n, s] of mods[m]) rows.push(['p', m + '#' + id, n, s]);
  for (const k in topics) if (fs.existsSync(new URL('en-' + k + '.html', root))) rows.push(['a', k, topics[k], '']);
  return '// Made by scripts/build-find.mjs. Do not edit here: change NEEDS there and run it again.\nwindow.FIND={need:[\n' + need.map(x => JSON.stringify(x)).join(',\n') + '\n],rows:[\n' + rows.map(x => JSON.stringify(x)).join(',\n') + '\n]};\n';
}
if (process.argv[1]?.endsWith('build-find.mjs')) { const s = build(); fs.writeFileSync(new URL('data/find.js', root), s); console.log('data/find.js', Math.round(s.length / 1024) + ' KB', NEEDS.length, 'needs'); }
