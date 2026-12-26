(()=>{
'use strict';
const $=id=>document.getElementById(id);
const digit=n=>String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const moods=[
 ['دڵخۆشم','#ffdb72','M16 28q4-8 9 0M39 28q4-8 9 0M20 38q12 18 24 0','ئەمڕۆ چی دڵخۆشی کردیت؟ ساتێکی خۆش بنووسە یان لەگەڵ هاوڕێیەک باسی بکە.','daily','چاودێریی خۆت'],
 ['دڵتەنگم','#accfff','M15 26l9-4m16 0 9 4M20 32v2m24-2v2M23 46q9-10 18 0','دڵتەنگی هەمیشە خەمۆکی نییە. ئەگەر دەتەوێت، لەگەڵ کەسێکی متمانەپێکراو باسی هەستەکەت بکە.','depression','دەربارەی خەمۆکی'],
 ['نیگەرانم','#d4c3fb','M14 22q7 1 10-5m16 0q3 6 10 5M20 29v4m24-4v4M23 44q4-6 9-1t9-1','بۆ ساتێک سەرنج بدە شتەکانی دەوروبەرت. دەتوانیت بە ڕاهێنانی پێنج هەست دەست پێ بکەیت.','ground','پێنج هەست','anxiety','نیگەرانی'],
 ['تووڕەم','#ffa793','M13 22l12 5m14 0 12-5M20 32v2m24-2v2M24 45q8-8 16 0','پێش وەڵامدانەوە کەمێک بوەستە. بە هێواشی تا دە بژمێرە و کاتێک ئارام بوویتەوە قسە بکە.','breathe','هەناسەدان','relations','گفتوگۆ'],
 ['ماندووم','#a5e3d4','M13 28q6 7 13 0m12 0q6 7 13 0M29 43a3 4 0 1 0 6 0 3 4 0 1 0-6 0','کەمێک پشوو بدە و لە خۆت بپرسە دوێنێ شەو چۆن خەوتیت.','sleep','خەو و پشوودان'],
 ['تەنیام','#f5bfd7','M16 23l7-3m18 0 7 3M19 30v3m26-3v3M25 43q6-4 14-1','ئەگەر ئامادەیت، نامەیەکی کورت بۆ کەسێکی نزیک بنێرە. «کاتت هەیە کەمێک قسە بکەین؟»','relations','پەیوەندییەکان'],
 ['پڕبیرم','#ffd3a1','M14 23q4-5 11-4m13 4 11 2M22 28v3m24-1v3M26 44l13-3','ئەو بیرەی دووبارە دەبێتەوە بنووسە. چ بەڵگەیەک پشتگیری دەکات و چ ڕوونکردنەوەیەکی تر هەیە؟','ground','پێنج هەست']
];
const tasks=[
 ['هەست','ناوێک بۆ هەستەکەت هەڵبژێرە','بۆ ساتێک بوەستە. چ هەستێکت هەیە؟ لە کوێی جەستەت هەستی پێ دەکەیت؟','checkin','هەڵبژاردنی هەست'],
 ['بیر','بیرێک لە ڕوانگەیەکی ترەوە ببینە','بیرێکی ناخۆش هەڵبژێرە. ئەگەر هاوڕێیەکت هەمان بیری هەبووایە، چیت پێ دەگوت؟','journal','نووسین'],
 ['هەناسە','یەک خولەک بۆ هەناسەدان','بە ئاسوودەیی دابنیشە و ڕاهێنانی هەناسەدان تاقی بکەرەوە. ئەگەر نارەحەت بوویت، بوەستە.','breathe','دەستپێکردنی ڕاهێنان'],
 ['خەو','ئامادەکاری بۆ خەو','ئەمشەو پێش خەوتن نیو کاتژمێر مۆبایلەکەت دابنێ و بۆ سبەی کاتی هەستان دیاری بکە.','sleep','دەربارەی خەو'],
 ['سوپاس','ساتێکی خۆش بەبیر بهێنەوە','شتێکی بچووک بنووسە کە ئەمڕۆ سوپاسگوزاریت بۆی هەبوو. بۆچی بۆت گرنگ بوو؟','journal','نووسین'],
 ['پەیوەندی','کاتێک بۆ کەسێکی نزیک','پەیوەندی بە هاوڕێیەکی متمانەپێکراوەوە بکە و بپرسە ڕۆژەکەی چۆن بوو.','relations','گوێگرتن'],
 ['پێداچوونەوە','چیت لە خۆت فێر بوویت؟','بیر لە هەفتەکەت بکەرەوە. کام ڕاهێنانت پێ خۆش بوو؟ یەکێکیان بۆ هەفتەی داهاتوو هەڵبژێرە.','journal','ڕۆژنامچەکەم']
];
function face(i){
 const [,fill,path]=moods[i];
 return '<svg class="face" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="'+fill+'"/><path d="M11 36h4m34 0h4" stroke="#ba5150" stroke-opacity=".28" stroke-linecap="round" stroke-width="5"/><path d="'+path+'" stroke="#23384b" fill="none" stroke-width="3.2" stroke-linecap="round"/></svg>';
}
const link=(id,label)=>'<a href="#'+id+'">'+label+'</a>';
function button(label,action,style='soft'){
 const b=document.createElement('button'); b.className=style;b.textContent=label;b.onclick=action;return b;
}
let mood=null,editing=null,day=0,done=new Set(),page='checkin';
const noteKey='agaii.journal.v1',weekKey='agaii.week.v1';
const warn='نەتوانرا داتاکان لەم وێبگەڕەدا بخوێنرێنەوە یان بگۆڕدرێن. ڕێکخستن و بۆشایی ئامێرەکەت بپشکنە.';
const labels={checkin:'ئەمڕۆ هەستت چۆنە؟',journal:'ڕۆژنامچەکەم',challenge:'٧ ڕۆژ بۆ خۆم'};
function select(i){
 mood=i;
 Array.from($('faces').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 $('suggestion').hidden=i===null;
 if(i!==null){
  const [,,,tip,id,label,other,otherLabel]=moods[i];
  $('suggestion').innerHTML='<p>'+tip+'</p><div>'+link(id,label)+(other?link(other,otherLabel):'')+link('journal','تۆمارکردن')+'</div>';
 }
 $('picked').innerHTML=(i===null?'':face(i)+'<b>'+moods[i][0]+'</b>')+link('checkin',i===null?'هەستێک زیاد بکە':'گۆڕینی هەست');
 if(i!==null)$('picked').append(button('لابردن',()=>select(null)));
}
moods.forEach(([label],i)=>{
 const b=button(label,()=>{select(mood===i?null:i);$('noteMsg').textContent=''},'');
 b.insertAdjacentHTML('afterbegin',face(i));$('faces').append(b);
});
select(null);
function confirmDelete(message,fn){
 $('verifyText').textContent=message;
 $('remove').onclick=()=>{$('verify').close();fn()};
 $('keep').onclick=()=>$('verify').close();
 $('verify').showModal();
}
function readLog(){
 const entries=JSON.parse(localStorage.getItem(noteKey)||'[]');
 if(!Array.isArray(entries)||entries.some(e=>!e||!Number.isSafeInteger(e.id)||!Number.isFinite(new Date(e.id).getTime())||typeof e.note!=='string'||!(e.mood===null||Number.isInteger(e.mood)&&!!moods[e.mood])))throw Error();
 return entries;
}
function reset(){
 editing=null;select(null);$('writing').value='';$('entryTitle').textContent='تێبینیی ئەمڕۆ';$('noteMsg').textContent='';
}
function storeEntries(entries){
 if(entries.length)localStorage.setItem(noteKey,JSON.stringify(entries));
 else localStorage.removeItem(noteKey);
}
$('saveNote').onclick=()=>{
 const note=$('writing').value.trim();
 if(!note&&mood===null&&!Number.isFinite(editing?.sleep)&&!Number.isFinite(editing?.stress)){$('noteMsg').textContent='هەستێک هەڵبژێرە یان تێبینییەک بنووسە.';return}
 try{
  const entries=readLog();
  if(editing){
   const old=entries.find(e=>e.id===editing.id);
   if(!old||old.note!==editing.note||old.mood!==editing.mood){$('noteMsg').textContent='تۆمارەکە گۆڕاوە. تکایە تۆمارەکانت دووبارە بکەرەوە.';return}
   Object.assign(old,{mood,note});
  }else entries.unshift({id:Date.now(),mood,note});
  storeEntries(entries);reset();$('noteMsg').textContent='لەم وێبگەڕەدا پاشەکەوت کرا.';renderLog();
 }catch{$('noteMsg').textContent=warn}
};
$('writing').oninput=()=>{$('noteMsg').textContent=''};
$('cancelNote').onclick=()=>{if($('writing').value)confirmDelete('دەقە پاشەکەوتنەکراوەکە بسڕیتەوە؟',reset);else reset()};
function logOpen(open){
 $('historyPanel').hidden=!open;
 $('toggleLog').textContent=open?'شاردنەوەی تۆمارەکان':'پیشاندانی تۆمارەکان';
 $('toggleLog').setAttribute('aria-expanded',String(open));renderLog();
}
$('toggleLog').onclick=()=>logOpen($('historyPanel').hidden);
function renderLog(){
 const list=$('logList');list.replaceChildren();$('week').replaceChildren();
 if($('historyPanel').hidden)return;
 let entries;
 try{entries=readLog()}catch{list.textContent=warn;return}
 $('eraseNotes').hidden=!entries.length;
 if(!entries.length){list.textContent='هێشتا هیچ تۆمارێکت نییە.';return}
 for(let n=6;n>=0;n--){
  const d=new Date();d.setDate(d.getDate()-n);
  const e=entries.find(x=>x.mood!==null&&new Date(x.id).toDateString()===d.toDateString());
  const cell=document.createElement('div');
  cell.innerHTML=(e?face(e.mood):'–')+'<small dir="ltr">'+digit(d.getDate()+'/'+(d.getMonth()+1))+'</small>';
  cell.setAttribute('role','img');cell.setAttribute('aria-label',d.toLocaleDateString('ar-IQ')+' '+(e?moods[e.mood][0]:'بێ تۆمار'));
  $('week').append(cell);
 }
 for(const entry of entries){
  const item=document.createElement('article'),time=document.createElement('time'),p=document.createElement('p'),actions=document.createElement('div');
  actions.className='wellActions';
  time.textContent=new Date(entry.id).toLocaleString('ar-IQ',{dateStyle:'short',timeStyle:entry.dateOnly?undefined:'short'});
  if(entry.mood!==null)item.textContent=moods[entry.mood][0];
  if(Number.isFinite(entry.sleep))item.append(' · خەو '+entry.sleep+' کاتژمێر');
  if(Number.isFinite(entry.stress))item.append(' · فشار '+entry.stress+'/10');
  p.dir='auto';p.textContent=entry.note;
  actions.append(button('دەستکاری',()=>{
    if($('writing').value||mood!==null){$('noteMsg').textContent='سەرەتا تێبینیی ئێستات پاشەکەوت بکە یان پاکی بکەرەوە.';$('writing').focus();return}
    editing=entry;select(entry.mood);$('writing').value=entry.note;$('entryTitle').textContent='دەستکاری · '+time.textContent;$('noteMsg').textContent='';$('writing').focus();
  }),button('سڕینەوە',()=>confirmDelete('ئەم تۆمارە بسڕیتەوە؟',()=>erase(entry.id)),'soft danger'));
  item.append(time,p,actions);list.append(item);
 }
}
function erase(id){
 try{
  if(id)storeEntries(readLog().filter(e=>e.id!==id));else localStorage.removeItem(noteKey);
  if(editing&&(!id||editing.id===id))reset();
  $('noteMsg').textContent='سڕایەوە.';renderLog();
 }catch{$('noteMsg').textContent=warn}
}
$('eraseNotes').onclick=()=>confirmDelete('هەموو تێبینی و هەست و خەو و فشاری تۆمارکراو بسڕیتەوە؟ ناتوانیت بیانگەڕێنیتەوە.',()=>erase());
function loadWeek(){
 try{
 const data=localStorage.getItem(weekKey);
 const optedOut=localStorage.getItem('agaii.week.off')==='1';
 $('rememberWeek').checked=data!==null||!optedOut;
 done=new Set((JSON.parse(data)||[]).filter(n=>Number.isInteger(n)&&n>=0&&n<7));
 day=tasks.findIndex((_,i)=>!done.has(i));if(day===-1)day=6;
 }catch{$('weekMsg').textContent=warn}
}
function persistWeek(){
 try{
 if($('rememberWeek').checked){localStorage.removeItem('agaii.week.off');localStorage.setItem(weekKey,JSON.stringify([...done]))}
 else{localStorage.removeItem(weekKey);localStorage.setItem('agaii.week.off','1')}
 $('weekMsg').textContent='';
 }catch{$('weekMsg').textContent=warn;$('rememberWeek').checked=false}
}
function drawWeek(){
 $('days').replaceChildren();
 tasks.forEach(([label],i)=>{
  const b=button(label,()=>{day=i;drawWeek();$('days').children[i].focus({preventScroll:true})},done.has(i)?'done':'');
  b.setAttribute('aria-pressed',String(day===i));
  b.setAttribute('aria-label','ڕۆژی '+digit(i+1)+' '+label+(done.has(i)?' تەواو کراوە':''));
  b.insertAdjacentHTML('afterbegin','<span>'+(done.has(i)?'✓':digit(i+1))+'</span>');$('days').append(b);
 });
 const [,title,desc,id,label]=tasks[day];
 $('task').innerHTML='<b role="status">'+(done.size===7?'هەر حەوت ڕۆژەکەت تەواو کرد!':digit(done.size)+' لە ٧ تەواو کراوە')+'</b><h3>ڕۆژی '+digit(day+1)+' · '+title+'</h3><p>'+desc+'</p><div class="links">'+link(id,label)+'</div><div class="wellActions"></div>';
 const actions=$('task').lastElementChild;
 actions.append(button(done.has(day)?'لابردنی نیشانە': 'ئەم ڕۆژەم تەواو کرد',()=>{
   if(done.has(day))done.delete(day);else done.add(day);
   if($('rememberWeek').checked)persistWeek();
   drawWeek();$('task').lastElementChild.firstElementChild.focus({preventScroll:true});
 },'solid'));
 if(done.has(day)&&done.size<7)actions.append(button('ڕۆژی دواتر',()=>{do{day=(day+1)%7}while(done.has(day));drawWeek();$('days').children[day].focus()}));
}
$('rememberWeek').onchange=persistWeek;
$('restartWeek').onclick=()=>confirmDelete('پێشکەوتنی حەوت ڕۆژەکە بسڕیتەوە؟',()=>{done.clear();day=0;if($('rememberWeek').checked)persistWeek();drawWeek()});
loadWeek();drawWeek();window.weekCount=()=>done.size;
window.agaiiWell=id=>{
 const chosen=Object.hasOwn(labels,id);
 if(page==='journal'&&id!=='journal')logOpen(false);
 if(!chosen)return id;
 page=id;
 $('checkTitle').textContent=labels[page];
 $('feelPage').hidden=page!=='checkin';$('journalPage').hidden=page!=='journal';$('challengePage').hidden=page!=='challenge';
 document.querySelectorAll('.wellNav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 return 'checkin';
};
window.addEventListener('storage',e=>{if(!e.key||e.key===noteKey)logOpen(false);if(!e.key||e.key===weekKey){loadWeek();drawWeek()}});
window.addEventListener('pagehide',()=>{reset();logOpen(false)});
window.agaiiWell('checkin');$('checkin').hidden=false;
})();
