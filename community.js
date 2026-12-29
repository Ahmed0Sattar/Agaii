(()=>{
const episodes=[
[1,"نامەیەکی بێ وەڵام","reframe","2:00","Separate what a neutral camera could record from the anxious story your brain writes.","بەیانی نامەیەکت نارد و شەش کاتژمێرە وەڵام نەهاتووە. چیرۆکەکە بە چاوی کامێرایەک بڵێرەوە: تەنها ئەوەی دەبینرێت، نەک ئەوەی مێشکی نیگەران خەیاڵی دەکات."],
[2,"لە ناو هێرشی پانیکدا","panic","2:30","Understand why an adrenaline panic wave always peaks and falls — and how slow 4-6 exhales calm your nervous system.","دڵت خێرا لێ دەدات و هەست دەکەیت هەوات کەمە؛ ئەمە زەنگی ئاگادارکردنەوەی هەڵەی جەستەیە و سیستەمی پاراسیمپاتیک بە شێوەیەکی خۆکار دایدەبەزێنێت."],
[5,"کردار پێش هاندەر دێت (خەمۆکی)","depression","2:30","Why waiting to feel motivated keeps low mood stuck — and how one gentle 2-minute step restarts momentum.","لە خەمۆکیدا چاوەڕوانی حەزکردن کار ناکات؛ سەرەتا هەنگاوێکی بچووکی ٢ خولەکی دەنێیت و وزە دواتر دێت."],
[7,"بیرکردنەوەی زۆر لە نیوەشەودا","insomnia","3:00","Why 2 AM magnifies problems 10x and how parking thoughts for 10 AM restores deep sleep.","لە نیوەشەودا بەشی لۆژیکیی مێشک ماندووە؛ بیرەکەت بە سێ وشە بنووسە و بیسپێرە بە بەیانی کاتژمێر ١٠."],
[12,"پێش ئەوەی بڵێیت بەڵێ","relations","2:00","Buy a calm pause before agreeing and set respectful boundaries without guilt.","پێش بەڵێن‌دان کەمێک کات بۆ خۆت بکڕە: «با سەیری بەرنامەکەم بکەم، تا شەش وەڵامت دەدەمەوە.»"],
[18,"یەکەم سەردانی پزیشک و دەرمان","antidepressants","2:30","What really happens at a first psychiatry appointment and clear facts about antidepressant medication.","یەکەم سەردانی پزیشکی دەروونی گفتوگۆیەکی هێمن و نهێنییە؛ دەرمانەکان ئالوودەکەر نین و بە پلان لەگەڵ پزیشک بەکاردێن."]
];
const el=id=>document.getElementById(id);
let current=-1;
window.stopEpisode=()=>{};
function pick(i){
 if(i===current)return;
 current=i;
 const [epNum,title,id,dur,en,ckb]=episodes[i];
 el('epTitle').textContent=title;
 el('episode').textContent='🎬 ڤیدیۆی ئەڵقەی '+String(epNum).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' · '+dur;
 if(el('epWatch'))el('epWatch').href='media.html#episode-'+epNum;
 el('epMore').href='#'+id;
 el('sorani').textContent=ckb;el('english').textContent=en;
 [...el('tracks').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
}
episodes.forEach(([,title,,dur],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span aria-hidden="true">🎬</span>'+title+'<small dir="ltr">'+dur+'</small>';
 b.onclick=()=>pick(i);el('tracks').append(b);
});
pick(0);
el('toggleText').onclick=e=>{
 const t=el('transcript');t.hidden=!t.hidden;
 e.currentTarget.setAttribute('aria-expanded',!t.hidden);
 e.currentTarget.textContent=t.hidden?'دەقی ئەڵقە':'داخستنی دەق';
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
