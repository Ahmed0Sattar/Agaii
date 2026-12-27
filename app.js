'use strict';
const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const menu = $('#menu'), nav = $('#nav'), theme = $('#theme');
const finder = $('.finder'), search = $('#search'), results = $('#results');
const statusLine = $('.finder [role=status]');
root.classList.add('ready');
menu.hidden = theme.hidden = finder.hidden = false;

function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => {
  const open = !nav.classList.contains('open');
  showMenu(open);
  if (open) nav.querySelector('a').focus();
};
// Accept Arabic keyboard variants and ignore marks, stretching and zero-width spaces.
function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0640\u200b-\u200f]/g,'')
    .replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[ۀة]/g,'ە')
    .replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ێ/g,'ی').replace(/ۆ/g,'و')
    .replace(/\s+/g,' ').trim();
}
const words = {
  checkin:'feelings mood emotions هەست هەستم', journal:'journal diary mood tracker ڕۆژنامچە تێبینی', challenge:'challenge week 7 days حەوت ڕۆژ',
  adhd:'ADHD attention hyperactivity کەم سەرنجی زۆر جوڵەیی',ocd:'OCD وسواس وەسواس',relations:'relationships boundaries پەیوەندی',sleep:'sleep خەو',personality:'personality کەسایەتی',
  breathe:'breathing relaxation ئارامی هەناسە ڕاهێنان', ground:'grounding 54321 پێنج هەست',screen:'screening GAD-2 PHQ-2 GAD2 PHQ2 anxiety depression پشکنین',quiz:'quiz myth fact یاری',
  depression:'depression depressive mood دڵتەنگی خه‌موکی خەم',
  anxiety:'anxiety panic worry نیگه‌رانی ترس دڵەڕاوکێ سترێس',
  bipolar:'bipolar mania hypomania دوو جەمسەری',
  trauma:'trauma PTSD post traumatic stress تروما تراوما',
  psychosis:'psychosis schizophrenia شیزۆفرینیا',
  daily:'daily sleep self care selfcare چاودێری خۆت خەوتن',
  basics:'psychology psychiatry psychiatrist psychologist دەروونناس پزیشک',
  care:'therapy treatment CBT medication دەرمان چارەسەر دەروون چارەسەری',
  help:'support help urgent emergency قەیران فریاکەوتن یارمەتی',
  doctors:'پزیشکانی هەولێر پسپۆڕ psychiatrist doctors Erbil',
  listen:'پۆدکاست دەنگ podcast listen audio',
  questions:'questions contact instagram پەیوەندی ئینستاگرام'
};
document.querySelectorAll('details[data-en]').forEach(el=>words[el.id]=el.dataset.en);
words.screen+=' K6 Kessler PHQ4 PHQ-4 distress فشاری دەروونی';
for(const [id,g] of Object.entries(window.gameGuide?.items||{}))words[id]=g.title+' '+g.key;
const entries = Object.entries(words).map(([id, extra]) => {
  if(window.gameGuide?.items[id])return {id,title:window.gameGuide.items[id].title,key:normalize(extra),body:''};
  if (['checkin','journal','challenge'].includes(id)) return {id,title:document.querySelector('.wellNav [href="#'+id+'"]').textContent,key:normalize(extra),body:''};
  const el = document.getElementById(id);
  if (!el) {
    const title = document.querySelector('.picker a[href="#'+id+'"]').textContent;
    return {id,title,key:normalize(title+' '+extra),body:''};
  }
  const title = el.querySelector('strong,h2').textContent;
  const body = Array.from(el.querySelectorAll('p,li,h3,.preview')).map(e=>e.textContent).join(' ');
  return {id,title,key:normalize(title+' '+extra),body:normalize(body)};
});
function hideResults() {
  results.hidden = true;
  statusLine.textContent = '';
}
function suggest() {
  const query = normalize(search.value);
  if (!query) { hideResults(); return []; }
  const terms = query.split(' ');
  const matches = entries.filter(e=>terms.every(t=>e.key.includes(t)||e.body.includes(t)))
    .sort((a,b)=>Number(b.key.includes(query))-Number(a.key.includes(query)));
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.textContent = 'هیچ ئەنجامێک نەدۆزرایەوە. وشەیەکی تر تاقی بکەرەوە.';
    results.append(empty);
    statusLine.textContent = empty.textContent;
  } else {
    statusLine.textContent = 'ژمارەی ئەنجامەکان ' + matches.length;
  }
  for (const e of matches.length ? matches : [{id:'topics',title:'هەموو بابەتەکان'}]) {
    const a = document.createElement('a');
    a.href = '#' + e.id;
    a.textContent = e.title;
    results.append(a);
  }
  results.hidden = false;
  return matches;
}
search.oninput = search.onfocus = suggest;
$('form').onsubmit = e => {
  e.preventDefault();
  if (!normalize(search.value)) { go('topics'); return; }
  const matches = suggest();
  if (matches.length === 1 || (matches.length && normalize(matches[0].title) === normalize(search.value))) { search.value = ''; go(matches[0].id); }
  else if (matches.length) results.querySelector('a').focus();
  else search.focus();
};
finder.onkeydown = e => {
  if (results.hidden || !['ArrowDown','ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  const options = [search,...results.querySelectorAll('a')];
  const i = options.indexOf(document.activeElement);
  options[(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length].focus();
};
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (nav.classList.contains('open')) { showMenu(false); menu.focus(); }
  if (!results.hidden) { e.preventDefault(); search.focus(); hideResults(); }
});
function dismissOutside(e) {
  if (!finder.contains(e.target)) hideResults();
  if (!nav.contains(e.target) && !menu.contains(e.target)) showMenu(false);
}
document.addEventListener('focusin', dismissOutside);
document.addEventListener('click', dismissOutside);

function reveal(id) {
  if(id!=="listen")window.stopEpisode?.();
  if(id!=="questions")window.clearQuestion?.();
  if(window.gameGuide)id=window.gameGuide.visit(id);
  if(window.agaiiWell) id=window.agaiiWell(id);
  if (['ground','breathe','screen','quiz','tools'].includes(id)) {
    openTool(id==='tools'?'breathe':id);
    id='tools';
  } else stopActivity();
  const el = document.getElementById(id);
  if (!el) return;
  showMenu(false);
  hideResults();
  if (el.matches('details')) selectArticle(el);
  else if (el === $('#topics')) {
    cards.querySelectorAll('details[open]').forEach(item=>item.open=false);
    layoutArticle();
  }
  const focusEl = el.querySelector(':scope > summary') || el;
  if (!focusEl.matches('summary')) focusEl.tabIndex = -1;
  focusEl.focus({preventScroll:true});
  (el.matches('details') && wide.matches ? cards : el).scrollIntoView({block:'start'});
}
function go(id) {
  if (location.hash !== '#'+id) history.pushState(null,'','#'+id);
  reveal(id);
}
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
  e.preventDefault();
  if (results.contains(link)) search.value = '';
  go(link.hash.slice(1));
});
window.addEventListener('hashchange',()=>reveal(location.hash.slice(1)||'top'));


const sections = Array.from(document.querySelectorAll('main .section'));
function markCurrent() {
  const id = sections.filter(el=>el.offsetParent&&el.getBoundingClientRect().top < 190).pop()?.id || 'top';
  for (const a of document.querySelectorAll('header a[href^="#"]:not(.brand)')) {
    if (a.hash === '#'+id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',markCurrent,{passive:true});
markCurrent();

for (const topic of document.querySelectorAll('details')) {
  const button = document.createElement('button');
  button.className = 'copy-url';
  button.setAttribute('aria-live','polite');
  const label = 'کۆپیکردنی بەستەری بابەت';
  button.textContent = label;
  button.onclick = async () => {
    const url = location.origin + location.pathname + '#' + topic.id;
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = 'بەستەرەکە کۆپی کرا';
      setTimeout(()=>button.textContent=label,2200);
    } catch {
      let field = button.parentElement.querySelector('.copy-field');
      if (!field) {
        field = document.createElement('input');
        field.readOnly = true;
        field.className = 'copy-field';
        field.setAttribute('aria-label','بەستەری بابەت');
        field.value = url;
        button.after(field);
      }
      field.focus();
      field.select();
    }
  };
  topic.querySelector('.article').append(button);
}
// Keep a single copy of each article. Move it beside the list on wide screens.
const cards = $('.cards'), wide = matchMedia('(min-width:761px)');
const reader = document.createElement('div');
reader.id = 'reader';
reader.className = 'reader';
reader.innerHTML = '<div class="reader-title"><h3 id="reading-title"></h3><button type="button" aria-label="داخستنی بابەت">×</button></div>';
reader.setAttribute('role','region');
reader.setAttribute('aria-labelledby','reading-title');
cards.append(reader);
let current;
function layoutArticle() {
  if (current) {
    current.querySelector('summary').removeAttribute('aria-controls');
    current.append(reader.querySelector('.article'));
    current = null;
  }
  cards.classList.remove('reading');
  const topic = cards.querySelector('details[open]');
  if (!wide.matches || !topic) return;
  current = topic;
  cards.classList.add('reading');
  topic.querySelector('summary').setAttribute('aria-controls',reader.id);
  $('#reading-title').textContent = topic.querySelector('strong').textContent;
  reader.append(topic.querySelector('.article'));
}
function selectArticle(topic) {
  catalogue(topic);
  for (const item of cards.querySelectorAll('details[open]')) {
    if (item !== topic) item.open = false;
  }
  topic.open = true;
  layoutArticle();
}
for (const topic of cards.querySelectorAll('details')) {
  topic.querySelector('summary').addEventListener('click',e=>{
    e.preventDefault();
    if (!topic.open) go(topic.id);
    else go('topics');
  });
}
reader.querySelector('button').onclick = () => go('topics');
wide.addEventListener('change',layoutArticle);


const ideas = [
 ['sleep','بۆ خەوێکی باشتر، لە کاتی هەستانەوە دەست پێ بکە. سبەی هەمان کاتی ئەمڕۆ هەستە.'],
 ['relations','پێش ئەوەی ئامۆژگاری بکەیت، بپرسە «دەتەوێت تەنها گوێت لێ بگرم؟»'],
 ['daily','کارێکی گەورە هەڵبژێرە و تەنها یەکەم هەنگاوی بچووکی بنووسە.'],
 ['adhd','ئەگەر سەرنجدان بۆت سەختە، تێبینی بکە کەی و لە کوێ ئەمە ڕوودەدات.'],
 ['ocd','هەندێک کرداری ناچاری لە مێشکدا ڕوودەدەن و کەسانی تر نایانبینن.'],
 ['personality','یەک ناکۆکی بۆ ناسینی کەسایەتیی مرۆڤێک بەس نییە.'],
 ['anxiety','کاتێک نیگەرانیت، سەرنج بدە کە چۆن کاریگەری لەسەر ژیانی ڕۆژانەت هەیە.'],
 ['depression','کەمبوونەوەی چێژ لەو شتانەی پێشتر حەزت لێیان بوو، شایانی سەرنجە.'],
 ['daily','ئەمڕۆ پەیوەندی بە کەسێکەوە بکە کە متمانەت پێیەتی.'],
 ['sleep','ئەگەر بە ماندوویی هەڵدەستیت، سەرنج بدە چەند جار بە شەو بەئاگا دێیتەوە.'],
 ['relations','دەتوانیت بە ڕێزەوە بڵێیت «ئێستا ماندووم، سبەی قسە بکەین؟»'],
 ['care','لە دیداری داهاتووتدا لە پسپۆڕ بپرسە چۆن پێکەوە پێشکەوتنت هەڵدەسەنگێنن.'],
 ['daily','جووڵەیەکی بچووک هەڵبژێرە کە لەگەڵ توانای جەستەت بگونجێت.'],
 ['basics','دەروونناس و پزیشکی دەروونی چی دەکەن؟ ناسینی جیاوازییەکەیان یارمەتیت دەدات بژاردەکانت بناسیت.']
];
function dailyIdea(){
 const d=new Date();
 const [id,tip]=ideas[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%ideas.length];
 $('#idea').textContent=tip;
 $('#more').href='#'+id;
}
dailyIdea();
const panel=$('#activity');
const num=n=>String(n).replace(/[0-9]/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const btn=(id,text,secondary=false)=>'<button id="'+id+'" class="'+(secondary?'soft':'solid')+'">'+text+'</button>';
const ref=(href,label)=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+'</a>';
const row=html=>'<div class="choices">'+html+'</div>';
let timer,activeTool;
function stopActivity(){
 clearInterval(timer);
 if(activeTool==='screen') screening();
 if(activeTool==='breathe') breathing();
}
function openTool(id){
 clearInterval(timer);
 activeTool=id;
 document.querySelectorAll('.picker a').forEach(a=>{
   if(a.hash==='#'+id)a.setAttribute('aria-current','true');
   else a.removeAttribute('aria-current');
 });
 ({breathe:breathing,ground:grounding,screen:screening,quiz:myths})[id]();
}
function breathing(){
 panel.innerHTML='<h3>یەک خولەک هەناسەدانی هێواش</h3><p>بە ئاسوودەیی دابنیشە. بە لووت هەناسە هەڵمژە و بە دەم دەری بدە. بە زۆر هەناسە مەکێشە. ئەگەر سەرت گێژ بوو یان نارەحەت بوویت، بوەستە و بە ئاسایی هەناسە بدە.</p><div class="orb"><b id="phase" aria-live="polite">ئامادەیت؟</b><span id="time">٦٠ چرکە</span></div>'+row(btn('play','دەستپێکردن')+btn('reset','لە سەرەتاوە',true))+ref('https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/','NHS · ڕێنمایی هەناسەدان');
 let elapsed=0,start,running=false;
 const play=$('#play');
 function draw(){
   const t=elapsed+(running?performance.now()-start:0);
   const done=t>=60000, inhale=t%10000<5000;
   $('.orb').classList.toggle('expand',!done&&inhale);
   const phase=done?'تەواو بوو':inhale?'هەڵمژە':'دەری بدە';
   if($('#phase').textContent!==phase) $('#phase').textContent=phase;
   $('#time').textContent=num(Math.max(0,60-Math.floor(t/1000)))+' چرکە';
   if(done){clearInterval(timer);running=false;elapsed=0;play.textContent='دووبارەکردنەوە';}
 }
 play.onclick=()=>{
  if(running){
    elapsed+=performance.now()-start;running=false;clearInterval(timer);
    play.textContent='بەردەوامبوون';$('#phase').textContent='وەستاوە';$('.orb').classList.remove('expand');
  }else{
    running=true;start=performance.now();play.textContent='وەستان';draw();timer=setInterval(draw,150);
  }
 };
 $('#reset').onclick=()=>openTool('breathe');
}
function grounding(){
 const prompts=['٥ شت بدۆزەرەوە کە دەیانبینیت. سەرنج بدە ڕەنگ و شێوەیان.','٤ شت هەست پێ بکە، وەک پێت لەسەر زەوی یان نەرمیی جلەکەت.','گوێ بۆ ٣ دەنگ بگرە، لە نزیک یان دوورەوە.','سەرنج بدە ٢ بۆن لە دەوروبەرت، یان دوو بۆنی خۆش بەبیر بهێنەوە.','سەرنج بدە ١ تام لە دەمتدا، یان تامێکی دڵخوازت بەبیر بهێنەوە.'];
 let i=0;
 function render(){
 panel.innerHTML='<h3>گەڕانەوە بۆ ئێستا بە پێنج هەست</h3><p>بە هێواشی سەرنج بدە دەوروبەرت. هەر هەنگاوێک بۆت گونجاو نەبوو، تێی بپەڕێنە.</p>'+step(i,5,i===5?'تەواو بوو. ئێستا هەستت چۆنە؟':prompts[i])+row(btn('next',i===5?'دووبارەکردنەوە':i===4?'تەواوکردن':'هەنگاوی دواتر')+(i?btn('prev','پێشوو',true):''))+ref('https://www.sfh-tr.nhs.uk/media/db3dzflt/clinical-psycology-grounding-exercises.pdf','NHS · ٥، ٤، ٣، ٢، ١');
 $('#next').onclick=()=>{i=(i+1)%6;render();focusStep()};
 if(i)$('#prev').onclick=()=>{i--;render();focusStep()};
 }
 render();
}
function step(i,n,text){
 return '<progress max="'+n+'" value="'+Math.min(n,i+1)+'" aria-label="پێشکەوتن"></progress><h3 class="prompt" tabindex="-1">'+(i<n?num(i+1)+' لە '+num(n)+' · ':'')+text+'</h3>';
}
function focusStep(){ $('.prompt').focus({preventScroll:true}); if($('.prompt').getBoundingClientRect().top>innerHeight*.65) $('.prompt').scrollIntoView(); }
function screening(){
 const scales={
  'GAD-2': ['نیگەرانی',['هەستکردن بە دڵەڕاوکێ، نیگەرانی یان پەشۆکاوی','Feeling nervous, anxious or on edge'],['نەتوانینی وەستاندن یان کۆنترۆڵکردنی نیگەرانی','Not being able to stop or control worrying']],
  'PHQ-2': ['خەمۆکی',['کەمبوونی حەز یان چێژ لە ئەنجامدانی کارەکان','Little interest or pleasure in doing things'],['هەستکردن بە دڵتەنگی، خەمۆکی یان بێهیوایی','Feeling down, depressed, or hopeless']]
 };
 const footer='<p class="small">تەنها بۆ گەورەساڵان. ئەمە پشکنینێکی سەرەتاییە و نەخۆشی دەستنیشان ناکات. دەقی سۆرانی بۆ ڕوونکردنەوەیە و دروستیی ئەم وەرگێڕانە بە توێژینەوە پشتڕاست نەکراوەتەوە.</p><a href="#help" class="source">یارمەتی و فریاکەوتن</a>';
 scales['PHQ-4']=['نیگەرانی و خەمۆکی',...scales['GAD-2'].slice(1),...scales['PHQ-2'].slice(1)];
 scales.K6=['فشاری دەروونی',['دڵەڕاوکێ','Nervous'],['بێهیوایی','Hopeless'],['بێئارامی یان نەتوانینی ئارام دانیشتن','Restless or fidgety'],['ئەوەندە دڵتەنگ بوویت کە هیچ شتێک دڵخۆشی نەدەکردیت','So depressed that nothing could cheer you up'],['هەستت دەکرد هەموو کارێک هەوڵێکی زۆری دەوێت','Everything was an effort'],['هەستت دەکرد بێبەهایت','Worthless']];
 const sources=ref('https://www.utahmed.org/Common/Uploaded%20files/Docs/CS_Resources/PHQ-4%20Patient%20Health%20Questionnaire.pdf','Kroenke et al. · PHQ-4 · 2009')+'<br>'+ref('https://www.hcp.med.harvard.edu/ncs/k6_scales.php','Kessler et al. (2003) · K6 · Copyright © Ronald C. Kessler, PhD. All rights reserved.')+'<br>'+ref('https://www.cdc.gov/nchs/products/databriefs/db203.htm','CDC · K6');
 panel.innerHTML='<h3>پشکنینێک هەڵبژێرە</h3><p>سێ پشکنینی یەکەم بۆ دوو هەفتەی ڕابردوون. K6 بۆ ٣٠ ڕۆژی ڕابردووە. PHQ-4 هەمان پرسیارەکانی دوو پشکنینە کورتەکە کۆدەکاتەوە.</p><p>وەڵامەکانت پاشەکەوت ناکرێن و نانێردرێن.</p>'+row(btn('gad','نیگەرانی · GAD-2')+btn('phq','خەمۆکی · PHQ-2')+btn('combined','نیگەرانی و خەمۆکی · PHQ-4')+btn('distress','فشاری دەروونی · K6'))+footer+'<br>'+sources;
 for(const [id,key] of Object.entries({gad:'GAD-2',phq:'PHQ-2',combined:'PHQ-4',distress:'K6'}))$('#'+id).onclick=()=>begin(key);
 function begin(key){
  const scale=scales[key],answers=[],n=scale.length-1,k=key==='K6';
  const options=k?['هیچ کات','کەمێک لە کات','هەندێک لە کات','زۆربەی کات','هەموو کات']:['هەرگیز','چەند ڕۆژێک','زیاتر لە نیوەی ڕۆژەکان','نزیکەی هەموو ڕۆژێک'];
  const question=k?'لە ٣٠ ڕۆژی ڕابردوودا، چەند جار ئەم هەستەت هەبووە؟':'لە دوو هەفتەی ڕابردوودا، چەند جار ئەم کێشەیە بێزاری کردوویت؟';
  function ask(){
   const i=answers.length;
   let content;
   if(i<n){
    const [ku,en]=scale[i+1];
    content='<p>'+question+'</p>'+step(i,n,ku)+'<p lang="en" dir="ltr">'+en+'</p>'+row(options.map((v,j)=>btn('opt'+j,v,true)).join(''));
   }else{
    const total=answers.reduce((a,b)=>a+b,0),a=answers[0]+answers[1],d=total-a;
    const high=k?total>=13:a>=3||d>=3;
    const extra=n===4?'<p>ئاستی فشاری دەروونی · '+['هیچ یان زۆر کەم','سووک','مامناوەند','توند'][Math.min(3,Math.floor(total/3))]+'</p><p>نیگەرانی '+num(a)+' لە ٦ · خەمۆکی '+num(d)+' لە ٦</p><p>سنووری پشکنین بۆ هەر بەشێک بە جیا ٣ خاڵە.</p>':'';
    content='<h3 class="prompt" tabindex="-1">کۆی خاڵەکانت '+num(total)+' لە '+num(n*(options.length-1))+'</h3>'+extra+'<p class="takeaway">'+(high?(k?'نمرەی ١٣ یان زیاتر ئاماژەیە بۆ فشاری دەروونیی توند. ':'گەیشتوویتە سنووری پشکنین لە لانیکەم یەک بەشدا (٣ لە ٦ یان زیاتر). ')+'بۆ هەڵسەنگاندنی وردتر لەگەڵ پزیشک یان پسپۆڕ قسە بکە.':'نمرەکەت لە خوار سنووری پشکنینە. ئەمە بوونی کێشە ڕەت ناکاتەوە. ئەگەر نیشانەکان بێزارت دەکەن یان ژیانت تێک دەدەن، ڕاوێژ بە پسپۆڕ بکە.')+'</p>';
   }
   panel.innerHTML='<b>'+scale[0]+' · '+key+'</b>'+content+row((i?btn('prev','گەڕانەوە',true):'')+btn('clear','سڕینەوە و دەرچوون'))+footer;
   if(i<n)options.forEach((_,j)=>$('#opt'+j).onclick=()=>{answers.push(j);ask()});
   if(i)$('#prev').onclick=()=>{answers.pop();ask()};
   $('#clear').onclick=()=>{answers.length=0;screening();$('#gad').focus()};
   focusStep();
  }
  ask();
 }
}
function myths(){
 const questions=[
 ['هەر کەسێک حەزی لە ڕێکوپێکی بێت، وەسواسی هەیە.',false,'حەزکردن بە ڕێکوپێکی بەس نییە. بیرە نەخوازراوەکان یان کردارە ناچارییەکان دەتوانن کاتێکی زۆر بگرن یان ئازار بدەن.','ocd'],
 ['کەمبوونەوەی چێژ دەتوانێت نیشانەی خەمۆکی بێت.',true,'هەندێک کەس سەرەتا تێبینی دەکەن کە چێژ لە کارە دڵخوازەکانیان نابینن.','depression'],
 ['ADHD تەنها لە منداڵاندا هەیە.',false,'نیشانەکان لە منداڵییەوە دەست پێ دەکەن و دەتوانن لە گەورەساڵیشدا بەردەوام بن.','adhd'],
 ['ژمارەی کاتژمێرەکانی خەو بە تەنها کوالێتیی خەو دیاری دەکات.',false,'بەئاگاهاتنەوەی دووبارەش دەتوانێت کاریگەری لەسەر پشوودان هەبێت.','sleep'],
 ['هەندێک نیگەرانی بەشێکی ئاسایی ژیانە.',true,'توندی، بەردەوامی و کاریگەری لەسەر ژیانی ڕۆژانە گرنگن.','anxiety'],
 ['گوێگرتن بەبێ پێشنیارکردنی چارەسەر دەتوانێت یارمەتیدەر بێت.',true,'بپرسە بەرامبەرەکەت چ جۆرە پشتگیرییەکی دەوێت.','relations']
 ];
 let i=0,score=0;
 function draw(){
 if(i===questions.length){
   panel.innerHTML='<h3 class="prompt" tabindex="-1">'+num(score)+' وەڵامی دروست لە '+num(i)+'</h3>'+btn('retry','دووبارەکردنەوە');
   $('#retry').onclick=myths;return;
 }
 const [claim,truth,reason,id]=questions[i];
 panel.innerHTML=step(i,questions.length,claim)+row(btn('yes','ڕاستە')+btn('no','هەڵەیە',true))+'<div id="answer" role="status"></div>';
 function answer(choice){
   if(choice===truth)score++;
   $('#yes').disabled=$('#no').disabled=true;
   $('#answer').innerHTML='<p class="takeaway"><b>'+(choice===truth?'وەڵامەکەت دروستە. ':'وەڵامەکەت هەڵەیە. ')+(truth?'ئەم وتەیە ڕاستە. ':'ئەم وتەیە هەڵەیە. ')+'</b>'+reason+'</p>'+row(btn('next',i===questions.length-1?'بینینی ئەنجام':'پرسیاری دواتر')+'<a class="source" href="#'+id+'">بابەت و سەرچاوە</a>');
   $('#next').onclick=()=>{i++;draw();focusStep()};
   $('#next').focus({preventScroll:true});
 }
 $('#yes').onclick=()=>answer(true);$('#no').onclick=()=>answer(false);
 }
 draw();
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden && activeTool==='breathe')stopActivity();
 if(!document.hidden)dailyIdea();
});
window.addEventListener('pagehide',stopActivity);
const shelves=['ترس و نیگەرانی','دایکایەتی و سووڕ','هەست و پەیوەندی','خەو','منداڵی و فێربوون','خواردن','وابەستەیی','مێشک و بیرەوەری','چارەسەر'];
const library=[...cards.querySelectorAll('details')];
const filterInput=$('#lookup');
let shelf=-1,pageNo=0;
const pageSize=9;
function artwork(n){
 const art=document.createElement('span');
 art.className='spot art'+n;
 art.setAttribute('aria-hidden','true');
 return art;
}
for(const el of library) el.querySelector('.article').prepend(topicArt(el.id));
function matched(){
 const terms=normalize(filterInput.value).split(' ');
 return library.filter(el=>(shelf<0||+el.dataset.group===shelf)&&terms.every(t=>{
 const e=entries.find(item=>item.id===el.id);return e.key.includes(t)||e.body.includes(t);
 }));
}
function catalogue(target){
 let list=matched();
 if(target){
  if(!list.includes(target)){shelf=-1;filterInput.value='';list=library}
  pageNo=Math.floor(list.indexOf(target)/pageSize);
 }
 const visible=list.slice(pageNo*pageSize,(pageNo+1)*pageSize);
 for(const el of library)el.hidden=!visible.includes(el);
 cards.style.setProperty('--rows',Math.max(1,visible.length));
 $('#libTotal').textContent=list.length?num(list.length)+' بابەت':'هیچ بابەتێک نەدۆزرایەوە';
 [...$('#shelves').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i-1===shelf)));
 const pages=$('#pages');pages.replaceChildren();
 if(list.length>pageSize)for(let i=0;i<Math.ceil(list.length/pageSize);i++){
  const b=document.createElement('button');b.textContent=num(i+1);b.setAttribute('aria-label','پەڕەی '+num(i+1));
  if(pageNo===i)b.setAttribute('aria-current','page');
  b.onclick=()=>{pageNo=i;closeReading();catalogue();filterInput.parentElement.scrollIntoView();visibleFocus()};
  pages.append(b);
 }
}
function visibleFocus(){cards.querySelector('details:not([hidden]) summary')?.focus({preventScroll:true})}
function closeReading(){
 for(const el of library)el.open=false;
 layoutArticle();
 if(library.some(el=>location.hash==='#'+el.id))history.replaceState(null,'','#topics');
}
['هەموو بابەتەکان',...shelves].forEach((title,i)=>{
 const b=document.createElement('button');b.textContent=title;
 if(i)b.prepend(artwork(i-1));
 b.onclick=()=>{closeReading();shelf=i-1;pageNo=0;filterInput.value='';catalogue()};
 $('#shelves').append(b);
});
filterInput.oninput=()=>{closeReading();pageNo=0;catalogue()};
filterInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const list=matched();if(list.length===1)go(list[0].id);else visibleFocus()}};
catalogue();
openTool('breathe');
if (location.hash) reveal(location.hash.slice(1));
setInterval(dailyIdea,60000);
