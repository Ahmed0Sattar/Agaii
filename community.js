(()=>{
const episodes=[
["پێش ئەوەی بڵێیت بەڵێ","relations","A friend asks for help tonight. You say yes before you’ve thought about your own plans. Next time, give yourself a moment. Try “Let me check my schedule. I’ll get back to you by six.” If tonight won’t work, you could say “I can’t tonight, but I have half an hour tomorrow.” If tomorrow is full too, you can leave out that offer.","هاوڕێیەکت پێت دەڵێت، ئەمشەو دەتوانیت یارمەتیم بدەیت؟ هێشتا بیرت لە کارەکانی خۆت نەکردووەتەوە، کە دەڵێیت بەڵێ. جارێکی تر، کەمێک کات بە خۆت بدە. بڵێ، با سەیری بەرنامەکەم بکەم، تا کاتژمێر شەش وەڵامت دەدەمەوە. ئەگەر ئەمشەو نەتتوانی، دەتوانیت بڵێیت، ئەمشەو کاتم نییە، بەڵام سبەی نیو کاتژمێرم هەیە. ئەگەر سبەیش کاتت نییە، پێویست ناکات بەڵێن بدەیت."],
["سوپاس بۆ چی؟","daily","Who did something small for you today? Maybe a friend saved you a seat in class. You could simply say thanks. This time, add two details. What did they do? How did it help? “Thanks for saving me a seat. I arrived late and could sit down straight away and follow the lecture.” Your turn. Who would you like to thank?","ئەمڕۆ کێ کارێکی بچووکی بۆ کردی؟ ڕەنگە هاوڕێیەکت لە وانەدا شوێنێکی بۆ گرتبیت. دەتوانیت تەنها بڵێیت سوپاس. بەڵام ئەم جارە دوو شت زیاد بکە. چی کرد؟ چ سوودێکی بۆ تۆ هەبوو؟ بۆ نموونە، سوپاس کە شوێنت بۆ گرتم. کاتێک درەنگ گەیشتم، زوو دانیشتم و توانیم گوێ لە وانەکە بگرم. ئێستا نۆرەی تۆیە. دەتەوێت سوپاسی کێ بکەیت؟"],
["تەنها یەک دێڕ","problem-solving","You want to write a report, but you keep staring at a blank page. Let’s make the task smaller. If a friend asked what your report was about, what would you say? Write that answer down. “I want to know what students do during breaks.” Now you have one line. You can edit it later. If you’re ready, add another question underneath.","دەتەوێت ڕاپۆرتێک بنووسیت، بەڵام هەر سەیری پەڕە سپییەکە دەکەیت. با کارەکە بچووک بکەینەوە. ئەگەر هاوڕێیەکت بپرسێت، ڕاپۆرتەکەت لەسەر چییە، چی پێ دەڵێیت؟ هەمان وەڵام بنووسە. بۆ نموونە، دەمەوێت بزانم قوتابیان لە کاتی پشوودا چی دەکەن. ئێستا یەک دێڕت هەیە. دەتوانیت دواتر بیگۆڕیت. ئەگەر ئامادەیت، پرسیارێکی تر لە ژێری بنووسە."]
]
const el=id=>document.getElementById(id),audio=el('listenAudio'),ku=el('speakKU'),speech=window.speechSynthesis;
let voice,playing,current=-1;
function stopKu(){
 if(playing){playing=null;speech.cancel()}
 ku.textContent='گوێگرتن بە سۆرانی'
}
window.stopEpisode=()=>{audio.pause(); stopKu()};
function voices(){
 voice=speech?.getVoices().find(v=>v.localService&&/^ckb\b/i.test(v.lang));
 ku.hidden=!voice
}
voices();speech?.addEventListener('voiceschanged',voices);
ku.onclick=()=>{
 if(playing)return stopKu();
 audio.pause();
 const u=new SpeechSynthesisUtterance(episodes[current][3]);
 u.voice=voice;u.lang=voice.lang;playing=u;ku.textContent='وەستان';
 u.onend=u.onerror=()=>{if(playing===u)stopKu()};
 speech.speak(u)
};
audio.onplay=stopKu;
window.addEventListener('pagehide',window.stopEpisode);
function pick(i){
 if(i===current)return;
 window.stopEpisode();current=i;
 const [title,id,en,ckb]=episodes[i];
 el('epTitle').textContent=title;
 el('episode').textContent='ئەڵقەی '+ '١٢٣'[i];
 el('epMore').href='#'+id;
 el('sorani').textContent=ckb;el('english').textContent=en;
 audio.src='sorani'+i+'.mp3';
 [...el('tracks').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
episodes.forEach(([title],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span aria-hidden="true">▷</span>'+title+'<small dir="ltr">'+['0:35','0:32','0:30'][i]+'</small>';
 b.onclick=()=>{pick(i);audio.play().catch(()=>{})};el('tracks').append(b)
});
pick(0);
el('toggleText').onclick=e=>{
 const t=el('transcript');t.hidden=!t.hidden;
 e.currentTarget.setAttribute('aria-expanded',!t.hidden);
 e.currentTarget.textContent=t.hidden?'دەقی ئەڵقە':'داخستنی دەق'
};
const faq=[
 ['چۆن گوێ لە هاوڕێکەم بگرم؟','هاوڕێ گوێ یارمەتی friend listen relations','پێش ئامۆژگاری، بپرسە «دەتەوێت گوێت لێ بگرم یان پێکەوە بیر بکەینەوە؟» ئەوەی بیستووتە بە زمانی خۆت بڵێرەوە و بپرسە ئایا ڕاست تێگەیشتوویت.','relations'],
 ['لە کوێوە دەست بە خوێندن بکەم؟','خوێندن تاقیکردنەوە وانە study exam','یەک بڕگە بخوێنەوە، کتێبەکە دابخە و یەک بیرۆکەی بە زمانی خۆت بڵێرەوە. دواتر بگەڕێوە و ببینە چیت لەبیر چووە.','problem-solving'],
 ['چۆن سنوور دابنێم؟','سنوور ڕەتکردنەوە boundaries','ئەوەی دەتوانیت بیکەیت بە ڕوونی بڵێ. بۆ نموونە «ئەمشەو کاتم نییە، بەڵام سبەی دەتوانم دە خولەک قسە بکەم.»','relations'],
 ['چۆن لێکدانەوە بناسمەوە؟','لێکدانەوە ڕووداو reframe','«نامەکەم بێ وەڵامە» ڕووداوەکەیە. «لێم تووڕەیە» یەک لێکدانەوەیە. یەک هۆکاری تریش بنووسە کە بۆچی وەڵام نەهاتووە.','reframe'],
 ['چۆن کاتی خۆم ڕێک بخەم؟','پلان کاتم planning schedule','لە لیستی کارەکانت یەک کار هەڵبژێرە. یەکەم هەنگاو و کات و شوێنی دەستپێکردنی بنووسە.','daily']
];
const input=el('askText'),reply=el('reply');
const add=(tag,txt,id)=>{
 const n=document.createElement(tag);n.textContent=txt;if(id)n.href='#'+id;reply.append(n)
};
function answer(){
 reply.replaceChildren();
 const q=normalize(input.value).trim();if(!q)return;
 const tokens=q.split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>=3&&!['چون','بکەم','چییە','دەتوانم','ئەوە','بوچی','هەیە','لەگەل','what','how','can','the'].includes(w));
 const rank=str=>tokens.reduce((n,t)=>n+(normalize(str).includes(t)?t.length:0),0);
 const hit=faq.find(r=>normalize(r[0])===q)||faq.find(r=>r[1].split(' ').some(k=>q.includes(normalize(k))));
 if(hit){add('b',hit[0]);add('p',hit[2]);add('a','زیاتر بخوێنەوە',hit[3]);return}
 const links=entries.filter(e=>document.getElementById(e.id)?.matches('details')||['care','basics','help'].includes(e.id)).map(e=>[rank(e.key)*3+rank(e.body),e]).filter(a=>a[0]).sort((a,b)=>b[0]-a[0]).slice(0,3);
 add('p',links.length?'بابەتە نزیکەکان':'وەڵامێکی گونجاو نەدۆزرایەوە. وشەیەکی تر تاقی بکەرەوە.');
 links.forEach(([,e])=>add('a',e.title,e.id));
 if(!links.length)add('a','هەموو بابەتەکان','topics')
}
faq.forEach(([q])=>{const b=document.createElement('button');b.className='soft';b.textContent=q;b.onclick=()=>{input.value=q;answer()};el('samples').append(b)});
input.oninput=()=>reply.replaceChildren();
el('askLocal').onsubmit=e=>{e.preventDefault();answer()};
window.clearQuestion=()=>{input.value='';reply.replaceChildren()};window.addEventListener('pagehide',window.clearQuestion);
const dialog=el('storyCard'),canvas=el('poster'),c=canvas.getContext('2d'),save=el('saveCard'),share=el('shareCard');
let file;
el('makeCard').onclick=async()=>{
 const idea=el('idea').textContent;
 await document.fonts.load('700 72px Agaii',idea);
 const bg=c.createLinearGradient(0,0,0,1920);bg.addColorStop(0,'#d5f2f4');bg.addColorStop(.7,'#fff3d7');bg.addColorStop(1,'#f3bd95');
 c.fillStyle=bg;c.fillRect(0,0,1080,1920);
 c.fillStyle='#ffbc77';c.beginPath();c.arc(746,1350,170,0,Math.PI*2);c.fill();
 ['#82c2bf','#35898c','#105463','#10394a'].forEach((color,i)=>{
 c.fillStyle=color;c.beginPath();c.moveTo(0,1920);
 for(let x=0;x<=1080;x+=3)c.lineTo(x,1370+i*75+Math.sin(x/177+i*2)*72+Math.sin(x/82+i)*13);
 c.lineTo(1080,1920);c.fill()
 });
 c.textAlign='center';c.direction='rtl';c.fillStyle='#006f79';c.font='700 58px Agaii';c.fillText('ئاگایی   /   بیرۆکەی ئەمڕۆ',540,355);
 c.fillRect(486,419,108,6);
 c.font='700 72px Agaii';c.fillStyle='#10394a';
 const lines=[''];for(const word of idea.split(' ')){
 const next=(lines.at(-1)+' '+word).trim();
 if(c.measureText(next).width>876)lines.push(word);else lines[lines.length-1]=next
 }
 lines.forEach((l,i)=>c.fillText(l,540,830+(i-(lines.length-1)/2)*127,894));
 c.fillStyle='white';c.direction='ltr';c.font='bold 45px sans-serif';c.fillText('@ahmed__starr',540,1660);
 canvas.setAttribute('aria-label',idea);
 el('hint').textContent='وێنەکە دابگرە و لە ستۆریی ئینستاگرام هەڵیبژێرە.';
 const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'));
 if(!blob){save.href=canvas.toDataURL()}else{
 save.href=URL.createObjectURL(blob);
 file=new File([blob],'Agaii-story.png',{type:'image/png'});
 share.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
 }
 dialog.showModal()
};
share.onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')el('hint').textContent='تکایە وێنەکە دابگرە و لە ئینستاگرام بیکەرەوە.'}};
el('closeCard').onclick=()=>dialog.close();
dialog.onclose=()=>{URL.revokeObjectURL(save.href);save.removeAttribute('href');share.hidden=true};
})();
