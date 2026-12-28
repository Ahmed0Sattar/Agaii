(()=>{
'use strict';
const Q=window.dailyQuestions,$=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],sets=['couple','family','friends'],query=new URLSearchParams(location.search);
let i=Math.max(0,langs.indexOf(query.get('lang')));
const t=s=>s.split('|')[i],num=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
let set=sets.includes(query.get('set'))?query.get('set'):'family';
const N=Q.family.length,sent=/^\d{1,2}$/.test(query.get('q')||'')&&Number(query.get('q'))<N;
// A shared link carries only the language, the group and the question number, so both people see the same question
let at=sent?Number(query.get('q')):num()%N,received=sent,mine='';
const names={couple:'هاوسەران|للزوجين|Couples',family:'خێزان|العائلة|Family',friends:'هاوڕێیان|الأصدقاء|Friends'};
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
const link=()=>{const u=new URL('question.html',location.href);u.search='?lang='+langs[i]+'&set='+set+'&q='+at;u.hash='';return u.href};
const message=()=>'💬 '+t(Q[set][at])+(mine.trim()?'\n\n'+t('وەڵامی من: |إجابتي: |My answer: ')+mine.trim():'')+'\n\n'+t('تۆ چی دەڵێیت؟|وأنت، ماذا تقول؟|What about you?')+'\n'+link();
function wrap(x,text,width){const out=[];let line='';for(const w of text.split(' ')){const next=line?line+' '+w:w;if(line&&x.measureText(next).width>width){out.push(line);line=w}else line=next}out.push(line);return out}
async function picture(){
 // Drawn on the phone itself; nothing is uploaded
 const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1920;
 await Promise.all([document.fonts.load('700 80px Agaii','ئاگایی'),document.fonts.load('400 40px Agaii','ئاگایی')]).catch(()=>{});
 const g=x.createLinearGradient(0,0,1080,1920),tone={couple:['#4a2145','#a8506b'],family:['#0f3b50','#0a8078'],friends:['#2b2a63','#6b5fc0']}[set];g.addColorStop(0,tone[0]);g.addColorStop(1,tone[1]);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.fillStyle='#ffffff14';for(const [a,b,r] of [[960,250,300],[120,1560,380],[930,1500,150]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 x.direction=i===2?'ltr':'rtl';x.textAlign='center';x.fillStyle='#ffe2b8';x.font='700 46px Agaii,Arial';x.fillText(t('پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day')+' · '+t(names[set]),540,440);
 let size=92,lines;do{size-=4;x.font='700 '+size+'px Agaii,Arial';lines=wrap(x,t(Q[set][at]),880)}while(lines.length>6&&size>52);
 x.fillStyle='#fff';const h=size*1.55,y=930-(lines.length-1)*h/2;lines.forEach((l,k)=>x.fillText(l,540,y+k*h));
 x.fillStyle='#ffffffd9';x.font='400 44px Agaii,Arial';x.fillText(t('وەڵامەکەت بۆم بنێرە|أرسل لي إجابتك|Send me your answer'),540,1430);
 x.fillStyle='#fff';x.font='700 50px Agaii,Arial';x.fillText('ئاگایی · Agaii',540,1690);x.direction='ltr';x.font='400 34px Arial';x.fillText('ahmed0sattar.github.io/Agaii',540,1750);
 return new Promise(r=>c.toBlob(r,'image/png'))
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;url();draw()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=received?t('پرسیارێک بۆ تۆ|سؤال لك|A question for you'):t('پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day');document.title=$('title').textContent+' | '+(i===2?'Agaii':'ئاگایی');
 const who=$('who');who.hidden=received;who.setAttribute('aria-label',t('بۆ کێ؟|لمن؟|Who is it for?'));who.replaceChildren();
 for(const k of sets)add(who,'button',t(names[k]),'',()=>{set=k;url();draw()}).setAttribute('aria-pressed',String(k===set));
 $('card').className=set;$('tag').textContent=t(names[set]);$('question').textContent=t(Q[set][at]);
 const m=$('more');m.replaceChildren();
 const l=add(m,'label',t('وەڵامی خۆم (ئەگەر دەتەوێت)|إجابتي (اختياري)|My answer (optional)')),a=add(m,'textarea');a.id='mine';l.htmlFor='mine';a.rows=2;a.maxLength=400;a.dir='auto';a.autocomplete='off';a.value=mine;
 const wa=add(m,'a',received?t('بە واتساپ وەڵام بدەرەوە|أجب عبر واتساب|Reply on WhatsApp'):t('بە واتساپ بینێرە|أرسله عبر واتساب|Send on WhatsApp'),'wa');wa.target='_blank';wa.rel='noopener noreferrer';
 const set1=()=>{mine=a.value;wa.href='https://wa.me/?text='+encodeURIComponent(message())};a.oninput=set1;set1();
 const r=add(m,'div','','row'),say=add(m,'p','','say');say.setAttribute('role','status');
 add(r,'button',t('وێنە بۆ ستۆری|صورة للقصة|Picture for a story'),'',async e=>{
  const b=e.currentTarget;b.disabled=true;say.textContent='';
  try{const blob=await picture(),file=new File([blob],'agaii-question.png',{type:'image/png'});
   if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file]});
   else{const u=URL.createObjectURL(blob),d=document.createElement('a');d.href=u;d.download=file.name;document.body.append(d);d.click();d.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);say.textContent=t('وێنەکە داگیرا.|تم تنزيل الصورة.|Picture saved.')}
  }catch(err){if(err?.name!=='AbortError')say.textContent=t('وێنەکە دروست نەبوو.|تعذّر إنشاء الصورة.|The picture could not be made.')}
  b.disabled=false});
 add(r,'button',t('کۆپی بکە|نسخ|Copy'),'',async()=>{try{await navigator.clipboard.writeText(message());say.textContent=t('کۆپی کرا.|تم النسخ.|Copied.')}catch{say.textContent=message()}});
 add(r,'button',t('پرسیارێکی تر|سؤال آخر|Another question'),'',()=>{at=(at+1)%N;mine='';received=false;url();draw();$('card').scrollIntoView({block:'center'})});
 add(m,'p',t('وەڵامەکەت لێرە پاشەکەوت ناکرێت. تەنها دەچێتە ناو ئەو نامەیەی خۆت دەینێریت.|لا تُحفظ إجابتك هنا. تذهب فقط في الرسالة التي ترسلها أنت.|Your answer isn’t saved here. It only goes into the message you send.'),'note');
 if(received){const x=add(m,'button',t('پرسیاری ئەمڕۆ ببینە|شاهد سؤال اليوم|See today’s question'),'',()=>{received=false;at=num()%N;mine='';url();draw();scrollTo(0,0)});x.style.width='100%'}
 window.agaiiRemind?.(add(m,'div'),{lang:langs[i],days:30,page:'question'});
 const s=add(m,'p','','note');s.append(t('هیچ کەس ناچار نییە وەڵام بداتەوە. ئەگەر لە کەسێک دەترسیت، |لا أحد مجبر على الإجابة. وإن كنت تخاف من شخص ما، |Nobody has to answer. If you are afraid of someone, '));add(s,'a',t('لێرە یارمەتی ببینە|اطلع على المساعدة هنا|find help here')).href=['./#help','ar.html#support','en.html#support'][i];
 const g=add(m,'p');add(g,'a',t('یارییەکی ٥ پرسیاری بۆ دوو کەس|لعبة من ٥ أسئلة لشخصين|A 5-question game for two')).href='together.html?lang='+langs[i]
}
function url(){history.replaceState(null,'','?lang='+langs[i]+'&set='+set+(received?'&q='+at:''))}
draw();
let day=num();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&num()!==day){day=num();if(!received){at=day%N;mine='';draw()}}})
})();
