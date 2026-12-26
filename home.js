(()=>{
 const root=document.documentElement,lang=root.lang,idx=['ckb','ar','en'].indexOf(lang),t=(...v)=>v[idx],q=s=>document.querySelector(s);
 const ui=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
 const icons={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',topics:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',checkin:'M12 21C-8 7 7-2 12 7C17-2 32 7 12 21Z',games:'M7 6H17Q21 6 22 18Q21 22 16 16H8Q3 22 2 18Q3 6 7 6ZM6 11H10M8 9V13M16 12H16.1M18 10H18.1',hub:'M5 3H19V22L12 17L5 22Z',settings:'M3 7H8M12 7H21M3 17H13M17 17H21M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',doctors:'M4 4H20V20H4ZM7 12H17M12 7V17',support:'M12 21C-8 7 7-2 12 7C17-2 32 7 12 21Z'};
 const icon=id=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[id]+'"/></svg>';
 const entries=[...document.querySelectorAll(idx?'#briefs article':'details[data-group]')];
 entries.forEach(a=>{
  if(idx){a.prepend(topicArt(a.id));return}
  a.querySelector('summary').firstElementChild.replaceWith(topicArt(a.id));
 });
 const settings=t('ڕێکخستن','التخصيص','Customize'),close=t('داخستن','إغلاق','Close');
 const themes=[['ocean',t('دەریا','المحيط','Ocean')],['forest',t('دارستان','الغابة','Forest')],['midnight',t('نیوەشەو','منتصف الليل','Midnight')]];
 const groups=[
 [t('خەو','النوم','Sleep'),'sleep','insomnia','nightmares'],
 [t('ئارامی','الهدوء','Calm'),'stress','mindfulness','reframe'],
 [t('پەیوەندی','العلاقات','Relationships'),'relations','anger','loneliness'],
 [t('خوێندن','التعلّم','Learning'),'problem-solving','memory','dyslexia'],
 [t('خۆناسین','فهم الذات','Self-awareness'),'esteem','personality','daily']
 ];
 const pref=ui('dialog','preferences','<div class="prefTop"><h2 id="prefLabel">'+settings+'</h2><button class="soft" aria-label="'+close+'">×</button></div><h3>'+t('ڕەنگی ماڵپەڕ','المظهر','Appearance')+'</h3><div class="palette"></div><h3>'+t('چی سەرنجت ڕادەکێشێت؟','ما الذي يهمّك؟','What interests you?')+'</h3><p>'+t('بابەتە هەڵبژێردراوەکان لە سەرەوەی پەڕەکە دەردەکەون.','تظهر اقتراحاتك في أعلى الصفحة.','Your suggested topics will appear at the top of the page.')+'</p><div class="interests"></div><label><input type="checkbox" id="keepInterests">'+t('حەزەکانم لەم وێبگەڕەدا بپارێزە. بەکارهێنەرانی تریش دەیانبینن.','احفظ اهتماماتي في هذا المتصفح. يمكن لمن يستخدمه رؤيتها.','Remember interests in this browser. Other people using it can see them.')+'</label><p class="prefError" role="status"></p><div class="prefTop"><button class="soft resetPrefs">'+t('پاککردنەوە','مسح الاهتمامات','Clear interests')+'</button><button class="solid applyPrefs">'+t('جێبەجێکردن','تطبيق','Apply')+'</button></div>');
 pref.setAttribute('aria-labelledby','prefLabel');document.body.append(pref);
 const key='agaii.interests.v1',valid=arr=>Array.isArray(arr)?[...new Set(arr.filter(i=>Number.isInteger(i)&&groups[i]))]:[];
 let selected=[],draft=[],themeName='ocean',draftTheme;
 try{const v=localStorage.getItem('agaii-theme');themeName=v==='dark'?'midnight':themes.some(([k])=>k===v)?v:'ocean';selected=valid(JSON.parse(localStorage.getItem(key)))}catch{}
 function paint(v){root.dataset.palette=v;root.classList.toggle('dark',v==='midnight');q('meta[name="theme-color"]').content=({forest:'#e7f3e6',ocean:'#e6f7fc',midnight:'#12213d'})[v]}
 paint(themeName);
 const panel=ui('section','personal wrap','<div class="prefTop"><h2>'+t('بۆ تۆ','لك','For you')+'</h2><button>'+settings+'</button></div><div class="picks"></div>');
 q('.intro').after(panel);
 function showPicks(){
  panel.hidden=!selected.length;const list=q('.picks');list.replaceChildren();
  for(let j=1;j<=3;j++)for(const i of selected){
   if(list.children.length>=6)break;
   const id=groups[i][j],a=document.getElementById(id);
   const link=ui('a','pick','<b>'+a.querySelector(idx?'h3':'strong').textContent+'</b>');link.href='#'+id;
   link.prepend(topicArt(id));list.append(link)
  }
 }
 showPicks();
 const opener=ui('button','customize',icon('settings')+'<span>'+settings+'</span>');
 q('.locales').after(opener);
 function highlight(){
  [...q('.palette').children].forEach((b,i)=>b.setAttribute('aria-pressed',themes[i][0]===draftTheme));
  [...q('.interests').children].forEach((b,i)=>b.setAttribute('aria-pressed',draft.includes(i)))
 }
 themes.forEach(([v,label])=>{
 const b=ui('button',v,'<i></i>'+label);b.onclick=()=>{draftTheme=v;paint(v);highlight()};q('.palette').append(b)
 });
 groups.forEach(([label],i)=>{
 const b=ui('button','',label);b.onclick=()=>{draft=draft.includes(i)?draft.filter(x=>x!==i):[...draft,i];highlight()};q('.interests').append(b)
 });
 const keep=q('#keepInterests');
 function open(){draft=[...selected];draftTheme=themeName;keep.checked=true;try{if(localStorage.getItem('agaii.interests.off')==='1'&&!localStorage.getItem(key))keep.checked=false}catch{}q('.prefError').textContent='';highlight();pref.showModal()}
 opener.onclick=q('.personal button').onclick=open;
 if(!idx){q('#theme').onclick=open;q('#theme').setAttribute('aria-label',settings);q('#theme').removeAttribute('aria-pressed')}
 q('.preferences .prefTop button').onclick=()=>pref.close();
 pref.onclose=()=>paint(themeName);
 q('.resetPrefs').onclick=()=>{draft=[];keep.checked=false;highlight()};
 q('.applyPrefs').onclick=()=>{
  selected=[...draft];themeName=draftTheme;paint(themeName);showPicks();
  try{
   if(keep.checked&&selected.length){localStorage.removeItem('agaii.interests.off');localStorage.setItem(key,JSON.stringify(selected))}else{localStorage.removeItem(key);if(!keep.checked)localStorage.setItem('agaii.interests.off','1')}
   localStorage.setItem('agaii-theme',themeName)
  }catch{q('.prefError').textContent=t('گۆڕانکارییەکان تەنها لەم پەڕەیەدا بەردەستن.','التغييرات متاحة لهذه الصفحة فقط.','Changes apply to this page only.');return}
  pref.close();if(selected.length)panel.scrollIntoView({block:'nearest'})
 };
 const media=['media.html','ar-media.html','en-media.html'][idx];
 const tabs=[['#top','home',t('سەرەکی','الرئيسية','Home')],['#topics','topics',t('فێربوون','تعلّم','Learn')],[media+'#games','games',t('یاری','العب','Play')],[media+'#podcast','listen',t('گوێگرتن','استمع','Listen')]];
 icons.listen='M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z';
 const dock=ui('div','dock',tabs.map(([url,k,title])=>'<a href="'+url+'">'+icon(k)+title+'</a>').join('')+'<button>'+icon('hub')+t('پەڕەکەم','صفحتي','Saved')+'</button>');
 dock.setAttribute('role','navigation');dock.setAttribute('aria-label',t('دەستگەیشتنی خێرا','تنقّل سريع','Quick navigation'));
 dock.querySelector('button').onclick=()=>q('#openHub').click();document.body.append(dock);
 const sections=[...document.querySelectorAll('main .section, #support')];
 function current(){
 const id=sections.filter(s=>s.getBoundingClientRect().top<150).pop()?.id||'top';
 for(const a of dock.querySelectorAll('a'))if(a.pathname===location.pathname&&a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
 window.addEventListener('scroll',current,{passive:true});current();
 if(location.hash&&!idx)requestAnimationFrame(()=>{if(entries.some(a=>'#'+a.id===location.hash)){const block=matchMedia('(min-width:761px)').matches?q('.cards'):document.getElementById(location.hash.slice(1));block.scrollIntoView({block:'start'})}});
})();
