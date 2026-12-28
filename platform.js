(()=>{
const lang=document.documentElement.lang,n=['ckb','ar','en'].indexOf(lang),t=(k,a,e)=>[k,a,e][n],get=id=>document.getElementById(id);
const home=t('','./','./'),paths=['./','ar.html','en.html'],key='agaii.saved.v1';
const topics=[...document.querySelectorAll(n?'#briefs article':'details[data-group]')];
const title=a=>a.querySelector(n?'h3':'strong').textContent;
const hubTitle=t('پەڕەی من','صفحتي','My dashboard'),special=t('ڕێبەری پسپۆڕان و نەخۆشخانەکانی کوردستان','دليل المختصين ومستشفيات كوردستان','Kurdistan Mental Health Directory');
const bar=document.createElement('div');bar.className='utility wrap';
bar.innerHTML='<div class="locales">'+paths.map((path,i)=>'<a href="'+path+'" hreflang="'+['ckb','ar','en'][i]+'" '+(i===n?'aria-current="page"':'')+'>'+['کوردی','العربية','English'][i]+'</a>').join('')+'</div><button id="openHub"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4Q5 2 7 2H17Q19 2 19 4V22L12 17L5 22Z"/></svg>'+hubTitle+'</button>';
document.querySelector('main').prepend(bar);
function locales(){
 const id=location.hash.slice(1);
 [...bar.querySelectorAll('a')].forEach((a,i)=>{
  const shared=topics.some(x=>x.id===id)||['doctors','topics','playroom'].includes(id);
  const help=['support','help'].includes(id);
  const target=help?(i?'support':'help'):shared?id:'';
  a.href=paths[i]+(target?'#'+target:'');
 });
}
locales();window.addEventListener('hashchange',locales);document.addEventListener('click',()=>queueMicrotask(locales));
const directory=get('doctors');
const cities=[
 ['all',t('هەموو کوردستان','كل كوردستان','All Kurdistan')],
 ['erbil',t('هەولێر','أربيل','Erbil')],
 ['suli',t('سلێمانی','السليمانية','Sulaymaniyah')],
 ['duhok',t('دهۆک','دهوك','Duhok')],
 ['other',t('هەڵەبجە و کەرکووک','حلبجة وكركوك','Halabja & Kirkuk')]
];
const dirEntries=[
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. ئەسماء غانم حوسێن","د. أسماء غانم حسين","Dr. Asmaa Ghanim Hussein"),role:t("ڕاوێژکاری دەروونپزیشکی","استشارية الطب النفسي","Consultant psychiatrist")+'<br>'+t("کلینیک: کۆمەڵگەی پزیشکیی نۆما","العيادة: مجمع نوما الطبي","Clinic: Noma Medical Complex"),url:"https://hmu.edu.krd/profile/?lecturer_id=2006915",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. بەناز عەدنان سەعید","د. بناز عدنان سعيد","Dr. Banaz Adnan Saeed"),role:t("دەروونپزیشکیی منداڵ، هەرزەکار و گەورەساڵان","الطب النفسي للأطفال والمراهقين والبالغين","Child, adolescent and adult psychiatry")+'<br>'+t("کلینیک: شەقامی ٤٠ مەتری، برایەتی، کۆمەڵگەی فارمیدێنت","العيادة: شارع ٤٠، برايتي، مجمع فارميدينت","Clinic: 40m Street, Brayati, Pharmadent Complex"),url:"https://hmu.edu.krd/profile/?lecturer_id=2008907",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. دیار حوسێن تاهیر","د. ديار حسين طاهر","Dr. Diyar Hussein Taher"),role:t("ڕاوێژکاری دەروونپزیشکی","استشاري الطب النفسي","Consultant psychiatrist")+'<br>'+t("نەخۆشخانەی فێرکاریی هەولێر","مستشفى أربيل التعليمي","Erbil Teaching Hospital"),url:"https://hmu.edu.krd/profile/?lecturer_id=2000901",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. فاتح فائز ئەلخالیدی","د. فاتح فائز الخالدي","Dr. Fateh Faez Al-Khalidi"),role:t("دەروونپزیشکیی گەورەساڵان و بەساڵاچووان","الطب النفسي للبالغين وكبار السن","Adult and geriatric psychiatry"),url:"https://hmu.edu.krd/profile/?lecturer_id=2007905",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. نەسرەو مستەفا مەحموود","د. نسرو مصطفى محمود","Dr. Nasraw Mustafa Mahmud"),role:t("پسپۆڕی دەروونپزیشکی","اختصاصي الطب النفسي","Psychiatrist"),url:"https://hmu.edu.krd/profile/?lecturer_id=2008913",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("پ. د. سیروان کامیل عەلی","أ. د. سيروان كامل علي","Prof. Dr. Sirwan Kamil Ali"),role:t("ڕاوێژکاری دەروونپزیشکی و سەرۆکی بەشی دەروونپزیشکی","استشاري الطب النفسي ورئيس القسم","Consultant psychiatrist, head of department"),url:"https://hmu.edu.krd/profile/?lecturer_id=2006901",linkLabel:t("پڕۆفایلی زانکۆ","الملف الجامعي","University profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("زانکۆی پزیشکیی هەولێر","جامعة هولير الطبية","Hawler Medical University"),name:t("د. توانا عەبدولڕەحمان ڕەحیم","د. توانا عبد الرحمن رحيم","Dr. Twana Abdulrahman Rahim"),role:t("ڕاوێژکاری دەروونپزیشکی","استشاري الطب النفسي","Consultant psychiatrist"),url:"https://www.researchgate.net/profile/Twana-Rahim",linkLabel:t("پڕۆفایلی توێژینەوە","الملف البحثي","Research profile")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("نەخۆشخانەی Alliance Med","مستشفى Alliance Med","Alliance Med Hospital"),name:t("د. ڕۆشە ڕەئوف عەزیز","د. روشه رؤوف عزيز","Dr. Roshe Rauf Aziz"),role:t("ڕاوێژکاری دەروونپزیشکی","استشارية الطب النفسي","Consultant psychiatrist")+'<br>'+t("گەڕەکی سەربەستی ٣٢، بەرامبەر ئیمپایەر سکوێر · نۆرەگرتن: <a href=\"tel:+9647502009185\" dir=\"ltr\">0750 200 9185</a>","حي سربستي ٣٢، مقابل إمباير سكوير · الحجز: <a href=\"tel:+9647502009185\" dir=\"ltr\">0750 200 9185</a>","Sarbasti District 32, opposite Empire Square · Bookings: <a href=\"tel:+9647502009185\" dir=\"ltr\">0750 200 9185</a>"),url:"https://alliancemediq.com/doctors.php",linkLabel:t("ماڵپەڕی نەخۆشخانە","موقع المستشفى","Hospital website")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("نەخۆشخانەی نێودەوڵەتیی هەولێر","مستشفى أربيل الدولي","Erbil International Hospital"),name:t("د. عەبدولحەلیم عەبدولقادر حەسەن","د. عبد الحليم عبد القادر حسن","Dr. Abdulhalim Abdulqadir Hassan"),role:t("پسپۆڕی دەروونپزیشکی","اختصاصي الطب النفسي","Psychiatrist")+'<br>'+t("شەقامی ١٠٠ مەتری","شارع ١٠٠ متري","100m Street"),url:"https://www.tabibkurdistan.com/ar/doctors/%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1-%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%AD%D9%84%D9%8A%D9%85-%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D9%82%D8%A7%D8%AF%D8%B1-%D8%AD%D8%B3%D9%86",linkLabel:t("ڕێبەری پزیشکان","دليل الأطباء","Doctors’ guide")},
 {city:'erbil',doc:true,tag:t("هەولێر · پزیشک","أربيل · طبيب نفسي","Erbil · Psychiatrist"),org:t("کلینیکی تایبەت","عيادة خاصة","Private clinic"),name:t("د. ویسام زەنون","د. وسام الذنون","Dr. Wisam Al-Thanoon"),role:t("پسپۆڕی دەروونپزیشکی","اختصاصي الطب النفسي","Psychiatrist")+'<br>'+t("شەقامی ٤٠ مەتری، برایەتی، کۆمەڵگەی پزیشکیی مێدیسینا","شارع ٤٠، برايتي، مجمع ميديسينا الطبي","40m Street, Brayati, Medicina Medical Complex"),url:"https://www.tabibkurdistan.com/ar/content/%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1-%D9%88%D8%B3%D8%A7%D9%85-%D8%A7%D9%84%D8%B0%D9%86%D9%88%D9%86",linkLabel:t("ڕێبەری پزیشکان","دليل الأطباء","Doctors’ guide")},
 {city:'erbil',tag:t("هەولێر · کەرتی گشتی","أربيل · قطاع عام","Erbil · Public hospital"),org:t("بەڕێوەبەرایەتیی تەندروستیی هەولێر","صحة أربيل","Erbil Health Directorate"),name:t("نەخۆشخانەی دەروونیی هەولێر","مستشفى أربيل للأمراض النفسية","Erbil Psychiatric Hospital"),role:t("نەخۆشخانەی گشتیی تایبەت بە تەندروستیی دەروونی. کلینیکی منداڵ و هەرزەکاری خوار ١٨ ساڵیشی هەبووە. پێش سەردان پشتڕاستی بکەرەوە.","المستشفى الحكومي الرئيسي للأمراض النفسية. كانت فيه أيضاً عيادة للأطفال والمراهقين دون ١٨ سنة. تأكّد قبل الزيارة.","The main public psychiatric hospital. It has also run a clinic for children and teenagers under 18. Confirm before you go."),url:'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0209418',linkLabel:t("سەرچاوە · PLOS ONE","المصدر · PLOS ONE","Source · PLOS ONE")},
 {city:'erbil',tag:t('هەولێر · کەرتی گشتی','أربيل · قطاع عام','Erbil · Public hospital'),org:t('بەڕێوەبەرایەتیی تەندروستیی هەولێر','صحة أربيل','Erbil Health Directorate'),name:t('بەشی دەروونپزیشکی — نەخۆشخانەی فێرکاریی هەولێر','قسم الطب النفسي — مستشفى هولير التعليمي','Psychiatry Dept. — Hawler Teaching Hospital'),ltr:false,role:t('کلینیکی ڕاوێژکاریی دەروونی و فریاکەوتنی گشتی. پێش سەردان کاتی دەوامی کلینیک بپشکنە.','عيادة استشارية نفسية وطوارئ عامة. يُنصح بالتأكد من أوقات الدوام محلياً.','Public outpatient psychiatric consultations and referrals. Confirm clinic hours locally.')},
 {city:'suli',tag:t('سلێمانی · کەرتی گشتی','السليمانية · قطاع عام','Sulaymaniyah · Public hospital'),org:t('تەندروستیی سلێمانی','صحة السليمانية','Sulaymaniyah Health Directorate'),name:t('نەخۆشخانەی سۆز بۆ نەخۆشییە دەروونییەکان و بەشی دەروونی','مستشفى سوز للأمراض النفسية وقسم الطب النفسي','Soz Psychiatric Hospital & University Psychiatry'),ltr:false,role:t('خزمەتگوزاریی ڕاوێژکاری و چاودێریی دەروونی لە شاری سلێمانی.','خدمات استشارية ورعاية نفسية متخصصة في مدينة السليمانية.','Specialized psychiatric inpatient and outpatient mental health care in Sulaymaniyah.')},
 {city:'duhok',tag:t('دهۆک · کەرتی گشتی','دهوك · قطاع عام','Duhok · Public hospital'),org:t('زانکۆی دهۆک / تەندروستیی دهۆک','جامعة دهوك / صحة دهوك','Duhok Health Directorate'),name:t('بەشی تەندروستیی دەروونی — نەخۆشخانەی فێرکاریی ئازادی','قسم الصحة النفسية — مستشفى آزادي التعليمي','Mental Health Unit — Azadi Teaching Hospital'),ltr:false,role:t('ڕاوێژکاریی دەروونپزیشکی و چارەسەری دەروونی بۆ دانیشتووانی دهۆک و زاخۆ.','استشارات الطب النفسي والعلاج النفسي لسكان دهوك وزاخو.','Psychiatric consultations and mental health services for Duhok and Zakho.')},
 {city:'other',tag:t('هەڵەبجە · کەرتی گشتی','حلبجة · قطاع عام','Halabja · Public care'),org:t('تەندروستیی هەڵەبجە','صحة حلبجة','Halabja Health Directorate'),name:t('بەشی دەروونی — نەخۆشخانەی گشتیی هەڵەبجە','وحدة الصحة النفسية — مستشفى حلبجة العام','Mental Health Clinic — Halabja General Hospital'),ltr:false,role:t('ڕاوێژکاریی تەندروستیی دەروونی و ئاراستەکردن بۆ پسپۆڕان.','استشارات الصحة النفسية والإحالة للمختصين.','Public mental health consultations and specialist referrals in Halabja.')},
 {city:'other',tag:t('کەرکووک · کەرتی گشتی','كركوك · قطاع عام','Kirkuk · Public hospital'),org:t('تەندروستیی کەرکووک','صحة كركوك','Kirkuk Health Directorate'),name:t('کلینیکی دەروونپزیشکی — نەخۆشخانەی فێرکاریی ئازادی (کەرکووک)','عيادة الطب النفسي — مستشفى آزادي التعليمي (كركوك)','Psychiatry Clinic — Azadi Teaching Hospital (Kirkuk)'),ltr:false,role:t('ڕاوێژکاریی دەروونپزیشکی و پشکنینی پسپۆڕانە لە شاری کەرکووک.','استشارات الطب النفسي والتقييم المختص في مدينة كركوك.','Outpatient psychiatric assessment and follow-up care in Kirkuk.')}
];
// Doctors come first, in alphabetical order: no one is ranked or advertised
dirEntries.sort((x,y)=>(y.doc?1:0)-(x.doc?1:0)||(x.doc?x.name.replace(/^(پ\. د\.|أ\. د\.|Prof\. Dr\.|د\.|Dr\.)\s*/,'').localeCompare(y.name.replace(/^(پ\. د\.|أ\. د\.|Prof\. Dr\.|د\.|Dr\.)\s*/,''),['ckb','ar','en'][t(0,1,2)]):0));
let curCity='all';
directory.innerHTML=
 '<h2>'+special+'</h2>'+
 '<p>'+t("ئەمە لیستێکی تەواو نییە. ناوەکان لە سەرچاوەی گشتییەوە هاتوون و بەپێی پیت ڕیزکراون، نەک بەپێی باشی. ڕیکلام نییە. پێش سەردان ناونیشان و کاتی دەوام پشتڕاست بکەرەوە.","هذه ليست قائمة كاملة. الأسماء من مصادر عامة ومرتبة أبجدياً لا حسب الأفضلية، وليست إعلاناً. تأكّد من العنوان وأوقات الدوام قبل الزيارة.","This is not a complete list. Names come from public sources and are in alphabetical order, not ranked. It is not advertising. Confirm the address and hours before you go.")+'</p>'+
 '<p style="margin:12px 0"><a class="fv-btn" style="display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:12px;background:var(--button);color:#fff;font-weight:700;text-decoration:none" href="visit.html?lang='+lang+'">🩺 '+t('ئامادەکاریی ٢ خولەک بۆ دیداری پزیشک (پەڕەی کوردی ↔ ئینگلیزی)','تحضير دقيقتين لزيارة الطبيب (عربي ↔ إنجليزي)','2-Minute Bilingual Doctor Visit Prep (Kurdish ↔ English)')+'</a></p>'+
 '<div class="doc-filters" id="docFilters"></div>'+
 '<div id="docList"></div>'+
 '<details class="first-visit"><summary>'+t('یەکەم سەردانت لای پزیشک یان دەروونناس چۆنە؟ (بۆ لابردنی ترس)','ماذا يحدث في زيارتك الأولى للطبيب أو المعالج النفسي؟','What happens at your first mental health appointment?')+'</summary>'+
 '<ul>'+
  '<li>'+t('نهێنیپارێزیی تەواو: ئەوەی لە ژووری پزیشک یان دەروونناس باسی دەکەیت تایبەت و پارێزراوە (تەنها لە مەترسیی دەستبەجێی ژیان نەبێت).','السرية التامة: حديثك مع الطبيب أو المعالج خاص ومحفوظ بالكامل.','Confidentiality: What you share is private (except in rare immediate life-safety emergencies).')+'</li>'+
  '<li>'+t('مەرج نییە دەرمانت بۆ بنووسرێت: زۆر دۆخ تەنها بە گفتوگۆی زانستی (CBT)، ڕێکخستنی خەو یان ڕاهێنان باش دەبن.','ليس بالضرورة وصف دواء: كثير من الحالات تتحسن بالعلاج بالكلام وتنظيم النوم والمهارات اليومية.','Medication is not automatic: Many people start with talk therapy (CBT), sleep care, or coping skills.')+'</li>'+
  '<li>'+t('ئاساییە تێبینییەکانت لەگەڵ خۆت ببەیت: پێویست ناکات هەموو شتێکت لەبیر بێت — بنووسە نیشانەکان کەی دەستیان پێکردووە.','من الرائع إحضار ملاحظاتك: لا تحتاج لتذكّر كل شيء؛ اكتب متى بدأت الأعراض وكيف تؤثر في يومك.','Bring notes with you: You do not need to memorize everything — jot down when symptoms started and how they affect daily life.')+'</li>'+
  '<li>'+t('سێ پرسیاری باش بۆ یەکەم دیدار: «تێگەیشتنت چییە لە دۆخەکەم؟»، «بژاردەکانی چارەسەر چین؟»، «چەند کات دەخایەنێت تا هەست بە گۆڕان بکەم؟»','ثلاثة أسئلة ممتازة: «ما تقييمك لحالتي؟»، «ما خيارات العلاج المتاحة؟»، «متى أتوقع بداية التحسن؟»','Three helpful questions to ask: “What do you think is going on?”, “What are my options?”, and “When should we review progress?”')+'</li>'+
 '</ul>'+
 '<div style="display:flex;flex-wrap:wrap;gap:10px"><a class="fv-btn" href="visit.html?lang='+lang+'">🩺 '+t('پەڕەی دووزمانەی نیشانەکانم ئامادە بکە','جهّز ورقة الأعراض ثنائية اللغة','Build Bilingual Symptom Handout')+'</a><a class="fv-btn" href="weekly.html?lang='+lang+'">🖨 '+t('پوختەی ٢٨ ڕۆژی ڕۆژنامچە','ملخص ٢٨ يوماً','28-Day Log Summary')+'</a></div>'+
 '</details>'+
 '<p style="margin-top:12px">'+t('پشکنینی سەرچاوە','مراجعة المصادر','Sources checked')+' · 2026-12-27</p><p><a href="'+lang+'-about.html#report">'+t("پزیشکیت و دەتەوێت زانیارییەکەت زیاد بکرێت، ڕاست بکرێتەوە یان لاببرێت؟","هل أنت طبيب وتريد إضافة بياناتك أو تصحيحها أو حذفها؟","Are you a doctor? Ask to be added, corrected or removed.")+'</a></p>';
function renderDocs(){
 const fBox=get('docFilters'),lBox=get('docList');
 fBox.replaceChildren();
 cities.forEach(([id,lbl])=>{
  const b=document.createElement('button');b.type='button';b.className='doc-chip';
  b.setAttribute('aria-pressed',String(curCity===id));b.textContent=lbl;
  b.onclick=()=>{curCity=id;renderDocs()};
  fBox.append(b);
 });
 const shown=curCity==='all'?dirEntries:dirEntries.filter(d=>d.city===curCity);
 lBox.innerHTML=shown.map(d=>'<article><span class="doc-tag">'+d.tag+'</span><small>'+d.org+'</small><h3'+(d.ltr?' dir="ltr"':'')+'>'+d.name+'</h3><p>'+d.role+'</p>'+(d.url?'<a href="'+d.url+'" target="_blank" rel="noreferrer">'+d.linkLabel+' ↗</a>':'')+'</article>').join('');
}
renderDocs();
const hub=document.createElement('dialog');hub.id='hub';hub.setAttribute('aria-labelledby','hubTitle');
hub.innerHTML='<div class="utility"><h2 id="hubTitle">'+hubTitle+'</h2><button id="hubClose" class="soft" aria-label="'+t('داخستن','إغلاق','Close')+'">×</button></div><b id="progressText"></b><progress id="weekBar" max="7" aria-labelledby="progressText"></progress><div class="hubLinks"><a href="'+home+'#challenge">'+t('٧ ڕۆژ بۆ خۆم','تحدّي الأسبوع (كردي)','7-day challenge (Kurdish)')+'</a><a href="'+home+'#journal">'+t('ڕۆژنامچەکەم','يومياتي (كردي)','Journal (Kurdish)')+'</a><a href="#doctors">'+special+'</a></div><h3>'+t('بابەتە پاشەکەوتکراوەکان','مواضيعي المحفوظة','Saved topics')+'</h3><p class="privacy">'+t('لە هەمان وێبگەڕدا دەبینرێن. لە ئامێری هاوبەشدا ئاگاداربە.','تظهر المحفوظات لمستخدمي هذا المتصفح. انتبه على الأجهزة المشتركة.','Anyone using this browser can see saved topics. Take care on shared devices.')+'</p><div id="saved"></div><p id="stateMsg" role="status"></p><h3>'+t('دامەزراندنی ئاگایی','تثبيت التطبيق','Install Agaii')+'</h3><p id="offline" role="status"></p><button id="install" class="solid" hidden>'+t('دامەزراندن','تثبيت','Install')+'</button><p class="privacy">'+t('لە سافاریی ئایفۆن، Share و پاشان Add to Home Screen هەڵبژێرە. لە ئەندرۆید لە لیستی وێبگەڕەکە Install app هەڵبژێرە. بەستەرە دەرەکییەکان ئینتەرنێتیان دەوێت.','في سفاري على آيفون اختر مشاركة ثم إضافة إلى الشاشة الرئيسية. على أندرويد اختر تثبيت التطبيق من قائمة المتصفح. تحتاج الروابط الخارجية إلى الإنترنت.','In Safari on iPhone, tap Share, then Add to Home Screen. On Android, look for Install app in the browser menu. External links need internet.')+'</p>';
document.body.append(hub);
get('hubClose').onclick=()=>hub.close();
hub.addEventListener('click',e=>{if(e.target.closest('a'))hub.close()});
const wellness=document.createElement('a');wellness.href=['wellness.html','wellness.html?lang=ar','wellness.html?lang=en'][n];wellness.textContent=t('کاتێک بۆ خۆم','وقت لنفسي','My wellness');hub.querySelector('.hubLinks').prepend(wellness);
const learning=document.createElement('a');learning.href='paths.html?lang='+lang;learning.textContent=t('ڕێگای فێربوونم','مسارات التعلّم','My learning paths');hub.querySelector('.hubLinks').prepend(learning);
const simLink=document.getElementById('simLink')||document.createElement('a');simLink.id='simLink';simLink.className='source';simLink.style.cssText='display:inline-flex;margin-inline-end:16px;min-height:44px;align-items:center';simLink.href='conversations.html?lang='+lang;simLink.textContent=['ڕاهێنانی گفتوگۆ','تدريب على الحوار','Conversation practice'][['ckb','ar','en'].indexOf(lang)];hub.querySelector('.hubLinks').prepend(simLink);
const academy=document.createElement('a');academy.href='academy.html?lang='+lang;academy.textContent=t('ئەکادیمیا','الأكاديمية','Academy');hub.querySelector('.hubLinks').prepend(academy);
const vaultBtn=document.createElement('button');vaultBtn.type='button';vaultBtn.className='vlt-trigger';vaultBtn.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'+t('قوفڵی PIN و پاشەکەوت','قفل PIN والنسخ الاحتياطي','Privacy PIN & Backup');vaultBtn.onclick=()=>{hub.close();window.agaiiVault?.open()};hub.querySelector('.hubLinks').append(vaultBtn);
const buttons=new Map(),saved=new Set();
const issue=t('پاشەکەوتکردن لەم وێبگەڕەدا بەردەست نییە.','الحفظ غير متاح في هذا المتصفح.','Storage is unavailable in this browser.');
function read(){
 try{const ids=JSON.parse(localStorage.getItem(key)||'[]');saved.clear();topics.forEach(a=>{if(Array.isArray(ids)&&ids.includes(a.id))saved.add(a.id)})}catch{get('stateMsg').textContent=issue}
}
function change(id){
 const next=new Set(saved);next.has(id)?next.delete(id):next.add(id);
 try{localStorage.setItem(key,JSON.stringify([...next]));read();draw()}catch{get('stateMsg').textContent=issue;if(!hub.open)hub.showModal()}
}
for(const a of topics){
 const b=document.createElement('button');b.className='soft saveTopic';
 b.onclick=()=>change(a.id);buttons.set(a,b);a.querySelector(n?'.hubLinks':'.article').append(b)
}
function draw(){
 const list=get('saved');list.replaceChildren();
 let count=0;
 try{count=n?new Set(JSON.parse(localStorage.getItem('agaii.week.v1')||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<7)).size:window.weekCount()}catch{}
 get('progressText').textContent=t('پێشکەوتنی هەفتە','تقدّم الأسبوع المحفوظ','Saved week progress')+' · '+ String.fromCharCode(8294)+count+' / 7'+String.fromCharCode(8297);get('weekBar').value=count;
 buttons.forEach((b,a)=>{
 const active=saved.has(a.id);
 b.setAttribute('aria-pressed',active);b.textContent=active?t('✓ پاشەکەوت کرا','✓ محفوظ','✓ Saved'):t('پاشەکەوتکردن','حفظ','Save');
 b.setAttribute('aria-label',b.textContent+' · '+title(a));
 if(!active)return;
 const row=document.createElement('div');row.className='saveRow';
 const link=document.createElement('a');link.href='#'+a.id;link.textContent=title(a);
 const remove=document.createElement('button');remove.textContent=t('لابردن','إزالة','Remove');remove.setAttribute('aria-label',remove.textContent+' · '+title(a));remove.onclick=()=>{change(a.id);get('hubClose').focus()};
 row.append(link,remove);list.append(row)
 });
 if(!list.children.length)list.textContent=t('بابەتێک بکەرەوە و «پاشەکەوتکردن» هەڵبژێرە.','اختر حفظ في أي موضوع ليظهر هنا.','Select Save on a topic to find it here.')
}
read();draw();get('openHub').onclick=()=>{const open=()=>{read();draw();hub.showModal();hub.scrollTop=0};if(window.agaiiVault?.isLocked())window.agaiiVault.unlock(ok=>{if(ok)open()});else open()};
window.addEventListener('storage',()=>{read();draw()});
window.addEventListener('pageshow',()=>{read();draw()});
if(n){
 const q=get('findTopics');
 function filter(){let total=0;const term=q.value.trim().toLowerCase().replace(/[ً-ْ]/g,'');for(const a of topics){a.hidden=!a.textContent.toLowerCase().replace(/[ً-ْ]/g,'').includes(term);if(!a.hidden)total++}get('total').textContent=total+' / '+topics.length}
 q.oninput=filter;filter();
 document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')){q.value='';filter()}});
 window.addEventListener('hashchange',()=>{q.value='';filter();get(location.hash.slice(1))?.scrollIntoView()})
}
let prompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;get('install').hidden=false});
get('install').onclick=async()=>{if(prompt){await prompt.prompt();prompt=null;get('install').hidden=true}};
const off=get('offline'),unavailable=()=>off.textContent=t('بەردەستبوون بەبێ ئینتەرنێت پشتڕاست نەکراوەتەوە.','لم يتم تأكيد التوفر دون اتصال.','Offline access could not be confirmed.');
unavailable();
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(async r=>{
 const ch=new MessageChannel();ch.port1.onmessage=e=>{if(e.data===true)off.textContent=t('ئامادەیە بۆ بەکارهێنان بەبێ ئینتەرنێت','جاهز للاستخدام دون اتصال','Ready for offline use');else unavailable()};
 r.active.postMessage('check',[ch.port2])
 }).catch(unavailable)
}
})();
