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
q('#privacy').textContent=t('ڕێبەری خۆکارم، پزیشک نیم. چاتەکە نانێردرێت و پاشەکەوت ناکرێت. زانیاریی تایبەت مەنووسە.|آني دليل آلي، مو طبيب. الدردشة ما تنرسل ولا تنحفظ. لا تكتب معلومات شخصية.|Automated site guide. No medical advice. Messages stay on this page and aren’t saved. Leave out personal details.');
q('#urgent').href=urgent;
q('#urgent').textContent=t('مەترسیی دەستبەجێ؟ ژمارەکانی فریاکەوتن|أكو خطر فوري؟ أرقام الطوارئ|Immediate danger? Emergency contacts');
q('#clear').textContent=t('سڕینەوە|مسح|Clear');
send.textContent=t('بنێرە|إرسال|Send');
input.placeholder=t('بەدوای چیدا دەگەڕێیت؟|شنو تدوّر عليه؟|What are you looking for?');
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
 safety:['فریاکەوتن|طوارئ|Emergency','ئەگەر تۆ یان کەسێکی تر لە مەترسیدایە، ئێستا پەیوەندی بە فریاکەوتن بکە یان بڕۆ بۆ نزیکترین بەشی فریاکەوتن. ناتوانم لە جیاتی تۆ پەیوەندی بکەم.|إذا إنت أو شخص ثاني بخطر، اتصل بالطوارئ هسّه أو روح لأقرب قسم طوارئ. ما أگدر أتصل بدالك.|If you or someone else is in danger, call local emergency services or go to the nearest emergency department now. I can’t contact anyone for you.',urgent,'ژمارەکانی فریاکەوتن|أرقام الطوارئ|Emergency contacts',['support','more']],
 more:['بابەتەکان|المواضيع|Topics','بابەتێک هەڵبژێرە.|اختار موضوع.|Choose a topic.'],
};
topics.unknown=[null,'تێنەگەیشتم. وشەیەک وەک خەو یان پزیشک بنووسە.|ما فهمت قصدك. جرّب كلمة مثل نوم أو طبيب.|I didn’t understand that. Try a keyword like “sleep” or “doctor”, or choose below.',page('help'),'ڕێبەری یارمەتی|دليل المساعدة|Support options'];
// Keep emergency routing ahead of all other matches, including follow-ups.
const patterns=[
 ['safety',/suicid|kill (myself|me|someone)|self[ -]?harm|hurt (myself|someone)|end my life|want to die|don.t want to live|overdos|unsafe|not safe|can.t stay safe|want to hurt|want to end it|don.t want to wake up|emergency|in danger|انتح|ما اريد اعيش|اقتل نفسي|اموت|اوذي نفسي|طوارئ|خطر|جرعة زائدة|خۆکوشتن|نامەوێت بژیم|خۆم بکوژم|بمرم|مەترسی|فریاکەوتن|ئازاری خۆم/],
 ['visit',/appointment|visit|موعد|زيارة|وادە|سەردان/],
 ['doctor',/doctor|psychiatr|psycholog|therapist|specialist|طبيب|دكتور|مختص|پزیشک|پسپۆڕ|دەروونناس/],
 ['sleep',/sleep|insomnia|nightmare|نوم|انام|ارق|خەو/],
 ['games',/game|play|detective|لعب|العاب|یاری/],
 ['calm',/calm|exercise|breath|تمرين|اهدا|تنفس|ڕاهێنان|ئارام/],
 ['course',/course|كورس|کۆرس/],
 ['worry',/anxi|worr|stress|panic|قلق|توتر|خوف|نیگەران|دڵەڕاوکێ|ترس/],
 ['support',/help|support|depress|sad|medicin|medication|diagnos|مساعد|دعم|حزين|اكتئاب|دواء|یارمەت|خەم|دەرمان/],
 ['hello',/\b(hello|hi|hey)\b|مرحبا|هلا|سلام|سڵاو/]
];
function classify(value){
 const text=value.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065fـ]/g,'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ');
 return patterns.find(([,pattern])=>pattern.test(text))?.[0]||'unknown';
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
 bubble(t(answer),false,url,label,key==='safety');
 choices.replaceChildren();
 for(const id of items){
  const button=document.createElement('button');
  button.textContent=t(topics[id][0]);
  button.onclick=()=>{
   bubble(button.textContent,true);
   reply(id);
   log.focus({preventScroll:true});
  };
  choices.append(button);
 }
 log.scrollTop=log.scrollHeight;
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
