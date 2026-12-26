(()=>{
const episodes=[
["نامەیەکی بێ وەڵام","reframe","You sent a message this morning. Six hours later, the screen is still blank. You think, my friend is angry with me. Try telling the story twice. First, say only what a camera could record. I sent a message. I have no reply yet. Now add what you imagined. My friend is angry. Can you hear the difference? Maybe your friend is busy. Maybe something is wrong. You can leave that part open until you ask. What would your camera have seen today?","بەیانی نامەیەکت نارد. شەش کاتژمێر تێپەڕی و هێشتا وەڵامێک نەهاتووە. لە دڵی خۆتدا دەڵێیت «هاوڕێکەم لێم تووڕەیە». دوو جار چیرۆکەکە بگێڕەوە. جارێکیان تەنها ئەوە بڵێ کە کامێرایەک دەیتوانی تۆماری بکات. «نامەم نارد. هێشتا وەڵامم نەهاتووەتەوە.» ئێستا ئەوەی خەیاڵت کردووە زیادی بکە. «هاوڕێکەم لێم تووڕەیە.» جیاوازییەکە دەبیستیت؟ لەوانەیە سەرقاڵ بێت. لەوانەشە کێشەیەک هەبێت. دەتوانیت تا دەپرسی، بڕیار نەدەیت. ئەمڕۆ کامێراکەت چی دەبینی؟"],
["گوێ بگرم یان یارمەتیت بدەم؟","relations","A friend says, I had a terrible day. You already have three ideas for fixing it. Before you offer the first one, try a question. Would you like me to listen, or shall we think of a solution together? If your friend says, just listen, put the phone aside. Give them time. Then try saying back one thing you heard. It sounds like you felt left out. Did I get that right? Give your friend the last word.","هاوڕێیەکت دەڵێت «ئەمڕۆ ڕۆژێکی زۆر ناخۆشم هەبوو». تۆش هەر ئێستا سێ چارەسەرت لە مێشکدایە. پێش ئەوەی یەکەمیان پێشنیار بکەیت، بپرسە «حەز دەکەیت گوێت لێ بگرم یان پێکەوە بیر لە چارەسەرێک بکەینەوە؟» ئەگەر وتی «تەنها گوێم لێ بگرە»، مۆبایلەکەت دابنێ و کاتی پێ بدە. دواتر یەکێک لەو شتانەی بیستووتە بە زمانی خۆت بڵێرەوە. «وا تێگەیشتم هەستت کردووە پشتگوێ خراویت. ڕاست تێگەیشتووم؟» با دوا قسە هی هاوڕێکەت بێت."],
["یەکەم هەنگاوی خوێندن","problem-solving","You sit down to study. The page is open, but your mind is already at the exam. What if I fail? Take a piece of paper. Write a question you can answer in the next five minutes. What is the first idea on this page? Read one paragraph. Close the book and explain it in your own words. Open the book again. What did you miss? Now you have a specific place to start.","دادەنیشیت بۆ خوێندن. پەڕەکە کراوەتەوە، بەڵام بیرت لە هۆڵی تاقیکردنەوەیە. «ئەگەر دەرنەچم چی؟» کاغەزێک بهێنە و پرسیارێک بنووسە کە بتوانیت لە پێنج خولەکی داهاتوودا وەڵامی بدەیتەوە. «یەکەم بیرۆکەی ئەم پەڕەیە چییە؟» بڕگەیەک بخوێنەوە. کتێبەکە دابخە و بە زمانی خۆت ڕوونی بکەرەوە. کتێبەکە دووبارە بکەرەوە. چیت لەبیر چوو؟ ئێستا دەزانیت لە کوێوە دەست پێ بکەیت."]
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
 audio.src='listen'+i+'.mp3';
 [...el('tracks').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
episodes.forEach(([title],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span aria-hidden="true">▷</span>'+title+'<small dir="ltr">'+['0:29','0:25','0:23'][i]+'</small>';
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
