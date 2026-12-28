(()=>{
'use strict';
const root=document.documentElement,n=['ckb','ar','en'].indexOf(root.lang),t=s=>s.split('|')[n],$=id=>document.getElementById(id),studio=$('studio'),home=['./','ar.html','en.html'][n];
const data=window.agaiiPodcasts;
try{const v=localStorage.getItem('agaii-theme');if(v){root.dataset.palette=v;root.classList.toggle('dark',v==='midnight'||v==='dark')}}catch{}

$('heading').textContent=t('ستۆدیۆی پۆدکاست و دەنگی ئارام|استوديو البودكاست والأصوات الهادئة|Agaii Podcast & Calm Audio Studio');
$('notice').textContent=t('١٠ ئەڵقە و دانیشتنی دەنگیی ئارام بە سۆرانی، عەرەبی و ئینگلیزی لەگەڵ تێکەڵکەری دەنگی سروشت.|١٠ حلقات بودكاست وجلسات إرشادية هادئة بالكردية والعربية والإنجليزية مع مازج أصوات.|10 psychology episodes & guided audio sessions plus an offline 4-layer ambient sound mixer.');
$('return').href=$('back').href=home;
$('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');

const keys=['podcast','relax','explain'];
const labels=['🎙 پۆدکاست (١٠)|🎙 البودكاست (١٠)|🎙 Podcasts (10)','🌧 دەنگی ئارام|🌧 أصوات هادئة|🌧 Sound Mixer','🎞 ڕوونکردنەوە|🎞 شروحات|🎞 Visual Guides'];
$('tabs').innerHTML=keys.map((k,j)=>'<a href="#'+k+'">'+t(labels[j])+'</a>').join('');

const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
const POD_KEY='agaii.podcast.v1';
let keepProgress=false,podState={done:[],pos:{},days:[]};
try{
  const raw=JSON.parse(localStorage.getItem(POD_KEY)||'null');
  if(raw&&typeof raw==='object'){
    keepProgress=true;
    podState={
      done:Array.isArray(raw.done)?raw.done:[],
      pos:raw.pos&&typeof raw.pos==='object'?raw.pos:{},
      days:Array.isArray(raw.days)?raw.days:[]
    };
  }
}catch{}
function persistPod(){
  if(!keepProgress)return;
  const td=Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000);
  if(!podState.days.includes(td))podState.days.push(td);
  podState.days=podState.days.filter(x=>x>td-90);
  try{localStorage.setItem(POD_KEY,JSON.stringify(podState))}catch{}
}
function clearPodStorage(){
  try{localStorage.removeItem(POD_KEY)}catch{}
}

let timer=null,vizRaf=0,player=null,halt=()=>{},mixerNodes=null,bedNodes=null,sleepTimer=null,activeFilter='all',autoNext=true,bedKind='off',bedVol=22;
let utter=null;const speech=window.speechSynthesis;

function stopBed(){
  if(bedNodes){try{bedNodes.ctx.close()}catch{}bedNodes=null}
}
function stopMixer(){
  if(mixerNodes){try{mixerNodes.ctx.close()}catch{}mixerNodes=null}
}
function stopAll(){
  clearInterval(timer);timer=null;
  clearTimeout(sleepTimer);sleepTimer=null;
  cancelAnimationFrame(vizRaf);vizRaf=0;
  if(player){player.pause();player=null}
  if(utter){utter=null;try{speech?.cancel()}catch{}}
  stopBed();stopMixer();
  halt();halt=()=>{};
}

function makeNoiseBuf(ctx,kind){
  const rate=ctx.sampleRate,len=rate*8,buf=ctx.createBuffer(2,len,rate);
  for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch);let low=0,slow=0,brown=0;
    for(let a=0;a<len;a++){
      const x=Math.random()*2-1,s=a/rate;
      low+=.16*(x-low);slow+=.02*(x-slow);brown=(brown+.02*x)/1.02;
      if(kind==='rain')d[a]=.22*x+.34*low;
      else if(kind==='ocean')d[a]=(low+1.2*slow)*(.57+.3*Math.sin(s*Math.PI/3)+.1*Math.cos(s*Math.PI/1.5));
      else if(kind==='forest')d[a]=slow*1.35;
      else if(kind==='brown')d[a]=Math.max(-1,Math.min(1,brown*3.4));
      else d[a]=.14*(Math.sin(2*Math.PI*174*s)+.6*Math.sin(2*Math.PI*261.6*s)+.4*Math.sin(2*Math.PI*329.6*s))*(.65+.25*Math.sin(s*Math.PI/4));
    }
  }
  return buf;
}

function ensureBed(kind,vol){
  if(kind==='off'||vol<=0){stopBed();return}
  if(bedNodes&&bedNodes.kind===kind){
    bedNodes.gain.gain.setTargetAtTime(vol/100,bedNodes.ctx.currentTime,.08);
    return;
  }
  stopBed();
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    const ctx=new Ctx();ctx.resume();
    const g=ctx.createGain();g.gain.value=vol/100;g.connect(ctx.destination);
    const src=ctx.createBufferSource();src.buffer=makeNoiseBuf(ctx,kind);src.loop=true;src.connect(g);src.start();
    bedNodes={ctx,gain:g,kind};
  }catch{}
}
function playChime(){
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    const ctx=bedNodes?.ctx||new Ctx();
    if(ctx.state==='suspended')ctx.resume();
    const now=ctx.currentTime,osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(528,now);
    g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.11,now+.04);g.gain.exponentialRampToValueAtTime(.001,now+1.4);
    osc.connect(g);g.connect(ctx.destination);osc.start(now);osc.stop(now+1.45);
    if(!bedNodes)setTimeout(()=>{try{ctx.close()}catch{}},1600);
  }catch{}
}

function layout(){
  studio.innerHTML='<div class="spread"><div><div id="coverBox"></div><div id="under"></div></div><div id="side"></div></div>';
}
function sceneSvg(k,phase=0){
  const night=k===2||k===5||k===6,c=night?'#182743':k===1?'#a5d9cb':'#a9dcec',base=night?'#41597c':'#ffdda9';
  const dots=Array.from({length:24},(_,j)=>'<circle cx="'+(j*89%600)+'" cy="'+(j*47%130)+'" r="'+(1+j%2)+'" fill="white"/>').join('');
  const house='<path fill="#ffecbd" d="M222 148H378V275H222Z"/><path fill="#954f46" d="M190 156L299 74L410 156Z"/><path d="M284 210H318V275H284Z" fill="#224359"/><path d="M242 174h26v28h-26zM334 174h26v28h-26z" fill="#ffad4d"/>';
  const symbols=[
    '<rect x="244" y="72" width="112" height="202" rx="21" fill="#14364f"/><rect x="251" y="83" width="98" height="173" rx="14" fill="#fff3db"/><path fill="#188986" d="M263 115h72v48h-13v14l-17-14h-42Z"/><path stroke="#fff" stroke-width="4" d="M275 131h48m-48 12h35"/>',
    '<path fill="#0d4d59" d="M166 269Q177 120 273 211L289 270Z"/><circle cx="229" cy="155" r="36" fill="#874e39"/><path fill="#ed9a51" d="M307 270Q354 123 430 238L439 270Z"/><circle cx="377" cy="162" r="34" fill="#bf7251"/><path fill="#fff" d="M249 52h103v55h-70l-18 16v-16h-15Z"/>',
    '<path fill="#fff5d9" stroke="#185570" stroke-width="6" d="M300 151Q237 109 153 132V255Q232 236 300 275Q366 236 447 255V132Q373 109 300 151V275Z"/><path d="M180 167l88 10m-88 18 88 10m64-28 88-10m-88 38 88-10" stroke="#78b4af" stroke-width="8"/>',
    '<g fill="#225672"><circle cx="185" cy="151" r="26"/><path d="M141 237Q142 175 185 185Q228 175 229 237Z"/><circle cx="409" cy="151" r="26"/><path d="M365 237Q366 175 409 185Q452 175 453 237Z"/></g><g transform="translate('+(phase===1?65:0)+' 0)"><circle cx="300" cy="142" r="26" fill="#bc6247"/><path fill="#bc6247" d="M256 237Q257 171 300 178Q343 171 344 237Z"/></g>',
    '<circle cx="300" cy="173" r="88" fill="#fff5dc"/><path d="M233 162a68 68 0 0 1 123-28l-29-4m29 4 2-32M366 183a68 68 0 0 1-123 28l29 4m-29-4-2 32" fill="none" stroke="#106874" stroke-width="11" stroke-linecap="round"/>',
    '<circle cx="300" cy="167" r="90" fill="#fff4ce" stroke="#304963" stroke-width="8"/><path d="M300 161V98" stroke="#20475e" stroke-width="10" transform="rotate('+(phase*95)+' 300 167)"/><path d="M300 167L342 187" stroke="#d47746" stroke-width="10"/>',
    house
  ];
  return '<svg class="art" viewBox="0 0 600 320" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+base+'"/></linearGradient></defs><rect fill="url(#sky)" width="600" height="320"/>'+(night?dots:'')+'<circle cx="480" cy="78" r="42" fill="'+(night?'#fff3c7':'#ffba6b')+'"/><path d="M0 185L132 82L284 190L414 112L600 198V320H0" fill="#648b98"/><path d="M0 226Q132 132 322 220T600 175V320H0" fill="#346f77"/><path d="M0 278Q282 186 600 256V320H0Z" fill="#153f53"/><g>'+symbols[k%symbols.length]+'</g><path d="M0 292Q122 246 341 284T600 262V320H0Z" fill="#0c3448"/></svg>';
}

function drawViz(canvas,isActiveFn){
  const g=canvas.getContext('2d'),W=canvas.width,H=canvas.height,bars=36;
  let phase=0;
  function tick(){
    vizRaf=requestAnimationFrame(tick);
    g.clearRect(0,0,W,H);
    const active=isActiveFn();
    if(active&&!reducedMotion)phase+=.11;
    const gap=W/bars;
    for(let k=0;k<bars;k++){
      const base=active?(reducedMotion?.45:(.22+.68*Math.abs(Math.sin(phase+k*.42)*Math.cos(phase*.55-k*.19)))):.14;
      const bh=Math.max(4,base*(H-14));
      g.fillStyle=active?'#5be3d4':'#6e98a8';
      g.fillRect(k*gap+3,(H-bh)/2,Math.max(3,gap-6),bh);
    }
  }
  tick();
}

/* ==================== TAB 1: PODCAST STUDIO ==================== */
function renderPodcast(idx=0){
  stopAll();layout();
  const eps=data.episodes;
  idx=Math.max(0,Math.min(eps.length-1,idx));
  const ep=eps[idx];

  const badgeCls=ep.audioLang==='ckb'?'live':ep.audioLang==='en'?'en':'guided';
  const badgeTxt=ep.audioLang==='ckb'?t('🎧 دەنگی سۆرانی|🎧 صوت سوراني|🎧 Sorani MP3'):ep.audioLang==='en'?t('🎧 دەنگی ئینگلیزی|🎧 صوت إنجليزي|🎧 English MP3'):t('✨ دانیشتنی ڕێنماییکراو|✨ جلسة صوتية إرشادية|✨ Guided Audio Session');
  const seriesObj=data.series.find(s=>s.id===ep.series);

  $('coverBox').innerHTML='<div class="pod-cover-wrap">'+sceneSvg(ep.art)+'<canvas class="pod-viz" id="podViz" width="540" height="58" aria-hidden="true"></canvas></div>';

  $('under').innerHTML=
    '<div id="playerBox"></div>'+
    '<div class="pod-filters" id="podFilters" role="group" aria-label="Series filters"></div>'+
    '<div class="pod-queue" id="podQueue"></div>'+
    '<label class="pod-keep"><input type="checkbox" id="podKeep" '+(keepProgress?'checked':'')+'><span>'+t('پێشکەوتنی گوێگرتنم لەم وێبگەڕەدا بپارێزە|احفظ تقدّم استماعي في هذا المتصفح|Remember my listening progress in this browser')+'</span></label>';

  const langSuffix='?lang='+root.lang;
  const actionHref=ep.action.href.includes('#')?ep.action.href:ep.action.href+langSuffix;

  $('side').innerHTML=
    '<div class="pod-badge-row">'+
      '<span class="pod-chip '+badgeCls+'">'+badgeTxt+'</span>'+
      '<span class="pod-chip">'+t(seriesObj?.name||'')+'</span>'+
      '<span class="pod-chip" dir="ltr">'+ep.duration+'</span>'+
      '<span class="pod-chip" dir="ltr">'+podState.done.length+' / '+eps.length+' ✓</span>'+
    '</div>'+
    '<h2 id="epTitle" tabindex="-1">'+t(ep.title)+'</h2>'+
    '<p>'+t(ep.summary)+'</p>'+
    '<h3>'+t('بەشەکانی ئەڵقە|فصول الحلقة|Episode Chapters')+'</h3>'+
    '<div class="pod-chapters" id="podChs">'+ep.segments.map((seg,k)=>
      '<div class="pod-ch" data-ch="'+k+'"><div class="pod-ch-head"><span class="pod-ch-time">'+seg[0]+'</span><b>'+t(seg[1])+'</b></div><p>'+t(seg[2])+'</p></div>'
    ).join('')+'</div>'+
    '<h3>'+t('سێ خاڵی گرنگ|ثلاث نقاط عملية|Key Takeaways')+'</h3>'+
    '<ul class="pod-points">'+ep.takeaways.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul>'+
    '<blockquote class="pod-quote" id="podQuote">'+t(ep.quote)+'</blockquote>'+
    '<div class="row">'+
      '<button type="button" class="pod-pill" id="btnCopyQuote">📋 '+t('کۆپیکردنی وتە|نسخ الاقتباس|Copy quote')+'</button>'+
      '<a class="pod-cta" href="'+actionHref+'">'+t(ep.action.label)+'</a>'+
    '</div>'+
    '<p role="status" id="quoteStatus"></p>'+
    '<details class="recall17"><summary>'+t('دەقی تەواوی ئەڵقە|النص الكامل للحلقة|Full transcript')+'</summary><p class="script17">'+ep.script[n]+'</p>'+
      (n?'<hr><p class="script17" lang="ckb" dir="rtl">'+ep.script[0]+'</p>':'')+
    '</details>'+
    '<aside class="recall17"><b>'+t(ep.recall[0])+'</b><details><summary>'+t('وەڵام ببینە|اعرض الإجابة|Reveal answer')+'</summary><p>'+t(ep.recall[1])+'</p></details></aside>';

  $('btnCopyQuote').onclick=async()=>{
    const txt=t(ep.quote)+' — Agaii Podcast';
    try{await navigator.clipboard.writeText(txt);$('quoteStatus').textContent=t('✓ کۆپی کرا.|✓ تم النسخ.|✓ Copied.')}
    catch{$('quoteStatus').textContent=t('نەتوانرا کۆپی بکرێت.|تعذّر النسخ.|Copy unavailable.')}
  };
  $('podKeep').onchange=e=>{
    keepProgress=e.target.checked;
    if(keepProgress)persistPod();else clearPodStorage();
  };

  // Player controls (MP3 vs Interactive Guided Session)
  let guidedPlaying=false,guidedSec=0,guidedDur=ep.audio?30:180;
  const isPlaying=()=>ep.audio?(player&&!player.paused):guidedPlaying;
  drawViz($('podViz'),isPlaying);

  const pBox=$('playerBox');
  const markDone=()=>{
    if(!podState.done.includes(idx)){podState.done.push(idx);persistPod()}
    renderQueue();
  };
  const statusEl=document.createElement('small');statusEl.setAttribute('role','status');

  const bar=document.createElement('div');bar.className='pod-bar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label',t('کۆنترۆڵی پۆدکاست|أدوات تشغيل البودكاست|Podcast controls'));
  const bedRow=document.createElement('div');bedRow.className='pod-bed-row';
  bedRow.innerHTML='<label for="bedSel">🌧 '+t('دەنگی پاشبنەما:|خلفية هادئة:|Ambient bed:')+'</label><select id="bedSel"><option value="off">'+t('بێدەنگ|إيقاف|Off')+'</option><option value="rain">'+t('باران|مطر|Rain')+'</option><option value="pad">'+t('نۆتی گەرم|نغمة دافئة|Warm Pad')+'</option><option value="brown">'+t('دەنگی قاوەیی|ضوضاء بنية|Brown Noise')+'</option></select><input type="range" id="bedVol" min="0" max="60" value="'+bedVol+'" aria-label="Ambient volume">';

  if(ep.audio){
    pBox.innerHTML='<audio id="podAudio" controls preload="metadata" dir="ltr" src="'+ep.audio+'"></audio>';
    player=$('podAudio');player.setAttribute('aria-label',t(ep.title));
    if(Number.isFinite(podState.pos[idx])&&podState.pos[idx]>2){
      player.addEventListener('loadedmetadata',()=>{if(podState.pos[idx]<player.duration-2)player.currentTime=podState.pos[idx]},{once:true});
    }
    player.addEventListener('play',()=>{if(bedKind!=='off')ensureBed(bedKind,bedVol)});
    player.addEventListener('pause',()=>stopBed());
    player.addEventListener('timeupdate',()=>{
      if(player.currentTime>1&&keepProgress){podState.pos[idx]=Math.floor(player.currentTime);persistPod()}
      if(player.duration>0){
        const chIdx=Math.min(2,Math.floor((player.currentTime/player.duration)*3));
        $('podChs').querySelectorAll('.pod-ch').forEach((el,k)=>el.classList.toggle('active',k===chIdx));
      }
    });
    player.addEventListener('ended',()=>{
      podState.pos[idx]=0;markDone();stopBed();
      statusEl.textContent=t('✓ گوێت لەم ئەڵقەیە گرت.|✓ أكملت هذه الحلقة.|✓ Episode completed.');
      if(autoNext&&idx+1<eps.length){setTimeout(()=>{location.hash='episode-'+(idx+2)},1000)}
    });
    const back15=mkBtn('-15s',()=>{player.currentTime=Math.max(0,player.currentTime-15)});
    const playBtn=mkBtn('▶ / ⏸',()=>{if(player.paused)player.play().catch(()=>{});else player.pause()},'go');
    const fwd15=mkBtn('+15s',()=>{player.currentTime=Math.min(player.duration||player.currentTime+15,player.currentTime+15)});
    const speeds=[0.8,1,1.25,1.5];let spI=1;
    const spBtn=mkBtn('1×',()=>{spI=(spI+1)%speeds.length;player.playbackRate=speeds[spI];spBtn.textContent=speeds[spI]+'×'});
    bar.append(back15,playBtn,fwd15,spBtn);
  }else{
    // Interactive Guided Audio Session (uses ambient sound + warm bell chimes + live chapter highlight)
    guidedDur=ep.duration==='5:00'?300:ep.duration==='3:30'?210:180;
    const wrap=document.createElement('div');wrap.className='read';
    wrap.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b>✨ '+t('دانیشتنی دەنگیی ڕێنماییکراو|جلسة صوتية إرشادية|Guided Audio Session')+'</b><span id="gClock" dir="ltr">0:00 / '+ep.duration+'</span></div><progress id="gProg" max="'+guidedDur+'" value="0"></progress><small>'+t('لەگەڵ هەر بەشێکدا زەنگێکی ئارام لێدەدات و دەنگی باران/گەرم بەردەوام دەبێت.|يدق جرس هادئ مع انتقال كل فصل مع خلفية صوتية مريحة.|Plays a soft bell chime at each chapter over your chosen calm soundbed.')+'</small>';
    pBox.append(wrap);
    const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    const playBtn=mkBtn('▶ '+t('دەستپێکردن|ابدأ|Start Session'),()=>{
      guidedPlaying=!guidedPlaying;
      playBtn.textContent=guidedPlaying?('⏸ '+t('ڕاگرتن|إيقاف|Pause')):('▶ '+t('بەردەوامبوون|متابعة|Resume'));
      if(guidedPlaying){
        if(bedKind==='off')bedKind='rain';
        $('bedSel').value=bedKind;
        ensureBed(bedKind,bedVol);
        playChime();
        timer=setInterval(()=>{
          if(!guidedPlaying)return;
          guidedSec++;
          $('gProg').value=guidedSec;
          $('gClock').textContent=fmt(guidedSec)+' / '+fmt(guidedDur);
          const ch=Math.min(2,Math.floor((guidedSec/guidedDur)*3));
          const prev=+$('podChs').dataset.ch||0;
          if(ch!==prev){$('podChs').dataset.ch=ch;playChime()}
          $('podChs').querySelectorAll('.pod-ch').forEach((el,k)=>el.classList.toggle('active',k===ch));
          if(guidedSec>=guidedDur){
            clearInterval(timer);guidedPlaying=false;playChime();stopBed();markDone();
            playBtn.textContent='↺ '+t('دووبارە|إعادة|Replay');guidedSec=0;
            statusEl.textContent=t('✓ دانیشتنەکە تەواو بوو.|✓ اكتملت الجلسة.|✓ Session completed.');
          }
        },1000);
      }else{
        clearInterval(timer);stopBed();
      }
    },'go');
    bar.append(playBtn);
    const v=speech?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().split(/[-_]/)[0]===root.lang);
    if(v){
      const spk=mkBtn('🗣 '+t('خوێندنەوە|قراءة|Read aloud'),()=>{
        if(utter){utter=null;speech.cancel();spk.textContent='🗣 '+t('خوێندنەوە|قراءة|Read aloud');return}
        const u=new SpeechSynthesisUtterance(ep.script[n]);u.voice=v;u.lang=v.lang;utter=u;
        u.onend=u.onerror=()=>{if(utter===u){utter=null;spk.textContent='🗣 '+t('خوێندنەوە|قراءة|Read aloud')}};
        spk.textContent='■ '+t('وەستان|إيقاف|Stop');speech.speak(u);
      });
      bar.append(spk);
    }
  }

  // Sleep timer + Auto-Next + RSS
  const slOpts=[0,5,10,20];let slI=0;
  const slBtn=mkBtn('',()=>{
    clearTimeout(sleepTimer);slI=(slI+1)%slOpts.length;syncSl();
    if(slOpts[slI])sleepTimer=setTimeout(()=>{
      player?.pause();guidedPlaying=false;clearInterval(timer);stopBed();
      statusEl.textContent=t('🌙 تایمەری خەو دەنگەکەی وەستاند.|🌙 أوقف مؤقّت النوم التشغيل.|🌙 Sleep timer paused playback.');
    },slOpts[slI]*60000);
  });
  const syncSl=()=>slBtn.textContent=slOpts[slI]?('🌙 '+slOpts[slI]+t(' خ| د|m')):t('🌙 تایمەر|🌙 مؤقّت|🌙 Timer');
  syncSl();

  const qBtn=mkBtn('⏭ '+t('بەردەوام|تلقائي|Auto-next'),()=>{autoNext=!autoNext;qBtn.setAttribute('aria-pressed',String(autoNext))});
  qBtn.setAttribute('aria-pressed',String(autoNext));

  const rss=document.createElement('a');rss.className='pod-pill';rss.href='podcast.xml';rss.target='_blank';rss.rel='noopener noreferrer';rss.textContent='RSS';
  bar.append(slBtn,qBtn,rss);

  pBox.append(bar,bedRow,statusEl);
  $('bedSel').value=bedKind;
  $('bedSel').onchange=e=>{bedKind=e.target.value;if(isPlaying())ensureBed(bedKind,bedVol);else if(bedKind==='off')stopBed()};
  $('bedVol').oninput=e=>{bedVol=Number(e.target.value);if(bedNodes)bedNodes.gain.gain.setTargetAtTime(bedVol/100,bedNodes.ctx.currentTime,.08)};

  // Filters & Queue
  const fBox=$('podFilters');
  data.series.forEach(s=>{
    const b=document.createElement('button');b.type='button';b.className='pod-fbtn';
    b.textContent=t(s.name);b.setAttribute('aria-pressed',String(activeFilter===s.id));
    b.onclick=()=>{activeFilter=s.id;renderFilters();renderQueue()};
    fBox.append(b);
  });
  function renderFilters(){
    [...fBox.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(activeFilter===data.series[k].id)));
  }
  function renderQueue(){
    const q=$('podQueue');q.replaceChildren();
    eps.forEach((row,m)=>{
      if(activeFilter==='mp3'&&!row.audio)return;
      if(activeFilter!=='all'&&activeFilter!=='mp3'&&row.series!==activeFilter)return;
      const b=document.createElement('button');b.type='button';b.className='pod-ep-btn';
      b.setAttribute('aria-pressed',String(m===idx));
      const ico=row.audioLang==='ckb'?'🎧':row.audioLang==='en'?'🌐':'✨';
      const done=podState.done.includes(m)?' ✓':'';
      b.innerHTML='<span class="ep-ico" aria-hidden="true">'+ico+'</span><div><b>'+String(m+1).padStart(2,'0')+' · '+t(row.title)+done+'</b><small>'+t(row.summary).slice(0,72)+'…</small></div><span class="ep-dur">'+row.duration+'</span>';
      b.onclick=()=>{if(m!==idx){location.hash='episode-'+(m+1);setTimeout(()=>{$('epTitle')?.focus({preventScroll:true})},50)}};
      q.append(b);
    });
  }
  renderQueue();
  halt=()=>{guidedPlaying=false;stopBed()};
}

function mkBtn(label,fn,cls=''){
  const b=document.createElement('button');b.type='button';b.className='pod-pill'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;return b;
}

/* ==================== TAB 2: 4-LAYER AMBIENT SOUND MIXER ==================== */
function ensureMixer(levels){
  if(!mixerNodes){
    const Ctx=window.AudioContext||window.webkitAudioContext;
    const ctx=new Ctx();ctx.resume();
    const master=ctx.createGain();master.gain.value=.85;master.connect(ctx.destination);
    const kinds=['rain','ocean','forest','brown'];
    const gains=kinds.map(k=>{
      const g=ctx.createGain();g.gain.value=0;g.connect(master);
      const src=ctx.createBufferSource();src.buffer=makeNoiseBuf(ctx,k);src.loop=true;src.connect(g);src.start();
      return g;
    });
    mixerNodes={ctx,master,gains};
  }
  mixerNodes.gains.forEach((g,k)=>g.gain.setTargetAtTime((levels[k]||0)/100,mixerNodes.ctx.currentTime,.08));
}
function renderRelax(){
  stopAll();layout();
  let duration=180,remaining=180,running=false,deadline=0,levels=[35,0,0,20];
  const layers=['باران|مطر|Rain','شەپۆلی دەریا|أمواج البحر|Ocean waves','دارستان|غابة|Forest','دەنگی قاوەیی|ضوضاء بنية|Brown noise'];
  const presets=[['خەو|نوم|Sleep',[45,25,0,20]],['خوێندن|دراسة|Study & Focus',[15,0,0,55]],['ئارامیی قووڵ|هدوء عميق|Deep Calm',[25,35,30,10]],['بێدەنگ|صمت|Silence',[0,0,0,0]]];
  const cues=['دانیشە و شوێنی پێکانت هەست پێ بکە.|اجلس براحة ولاحظ موضع قدميك.|Settle comfortably and notice where your feet rest.','بە ئاسایی هەناسە بدە، بەبێ فشار.|تنفّس بطبيعتك دون إجبار.|Let your breath move naturally, without forcing it.','شانەکانت شل بکە.|أرخِ كتفيك.|Let your shoulders soften.','گوێ لە دەنگە ئارامەکان بگرە.|استمع للأصوات الهادئة.|Notice the calm layers of sound.'];

  $('coverBox').innerHTML='<div class="pod-cover-wrap">'+sceneSvg(6)+'<canvas class="pod-viz" id="mixViz" width="540" height="58" aria-hidden="true"></canvas></div>';
  $('under').innerHTML='<div class="read"><b dir="ltr" class="big" id="clock">3:00</b><p role="status" id="cueText"></p></div>';
  $('side').innerHTML='<h2>'+t('تێکەڵکەری دەنگی ئارام|مازج الأصوات الهادئة|Ambient Sound Mixer')+'</h2><small>'+t('١٠٠٪ بێ ئینتەرنێت کار دەکات.|يعمل ١٠٠٪ دون إنترنت.|100% offline procedural Web Audio soundscapes.')+'</small><div class="mix-presets" id="presets"></div><div class="mix-grid" id="mixGrid"></div><div class="row" id="lengths"></div><div class="row" id="actions"></div>';

  drawViz($('mixViz'),()=>running&&levels.some(v=>v>0));
  const syncAudio=()=>{if(running&&levels.some(v=>v>0))ensureMixer(levels);else stopMixer()};
  const drawSliders=()=>{
    const grid=$('mixGrid');grid.replaceChildren();
    layers.forEach((lbl,k)=>{
      const row=document.createElement('div');row.className='mix-row';
      row.innerHTML='<b>'+t(lbl)+'</b><input type="range" min="0" max="80" value="'+levels[k]+'" aria-label="'+t(lbl)+'"><span>'+levels[k]+'%</span>';
      const inp=row.querySelector('input'),val=row.querySelector('span');
      inp.oninput=()=>{levels[k]=Number(inp.value);val.textContent=levels[k]+'%';if(running)syncAudio()};
      grid.append(row);
    });
  };
  const draw=()=>{
    $('clock').textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
    $('cueText').textContent=remaining?t(cues[Math.floor((duration-remaining)/12)%cues.length]):t('تەواو بوو|انتهت الجلسة|Session complete');
    toggle.textContent=running?t('ڕاگرتن|إيقاف|Pause'):t('دەستپێکردن|ابدأ|Start');
  };
  const freeze=()=>{running=false;clearInterval(timer);syncAudio();draw()};
  presets.forEach(([lbl,vals])=>$('presets').append(mkBtn(t(lbl),()=>{levels=vals.slice();drawSliders();if(running)syncAudio()})));
  [1,3,5,15,25].forEach(min=>$('lengths').append(mkBtn(min+' '+t('خ|د|min'),()=>{duration=remaining=min*60;freeze()})));
  const toggle=mkBtn('',()=>{
    if(running)return freeze();
    if(!remaining)remaining=duration;
    deadline=performance.now()+remaining*1000;running=true;syncAudio();draw();
    timer=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-performance.now())/1000));if(!remaining)freeze();else draw()},250);
  },'go');
  $('actions').append(toggle,mkBtn(t('سەرلەنوێ|إعادة|Reset'),()=>{remaining=duration;freeze()}));
  drawSliders();draw();
  halt=()=>{stopMixer()};
}

/* ==================== TAB 3: VISUAL PSYCHOLOGY GUIDES ==================== */
const lessons=[
  ['social','نیگەرانیی کۆمەڵایەتی|القلق الاجتماعي|Social anxiety','پێش دیدار، سارا نیگەرانە لەوەی خەڵک چۆن حوکمی لەسەر دەدەن.|قبل اللقاء تقلق سارة من حكم الناس عليها.|Before meeting friends, Sara worries about being judged.','لە کاتی دیداردا لە ترسی هەڵەکردن بەشداری ناکات.|خلال اللقاء تتجنّب سارة الحديث خوفاً من الخطأ.|During the conversation she holds back, afraid of making a mistake.','دوای دیدارەکەش بیر لە قسەکانی دەکاتەوە. ئەگەر نیگەرانی ژیانت سنووردار دەکات داوای پشتگیری بکە.|بعد اللقاء تراجع ما قالته. اطلب الدعم إذا كان القلق يحدّ من حياتك.|Later she replays her words. If worry limits your daily life, consider seeking support.'],
  ['ocd','وەسواس و کرداری ناچاری|الوسواس القهري|The OCD cycle','بیرێکی ناخوازراو دووبارە دەبێتەوە. «دەرگاکەم داخست؟»|تتكرّر فكرة مزعجة. هل أغلقت الباب؟|An unwanted thought keeps returning. Did I lock the door?','کەسەکە هەست بە ناچاری دەکات چەند جارێک بپشکنێت.|يشعر الشخص بأنه مضطر لفحص القفل مراراً.|The person feels driven to check the lock repeatedly.','ئارامییەکە کاتییە و نیگەرانی دەگەڕێتەوە.|قد تكون الراحة مؤقتة ويعود القلق.|Relief can be temporary and doubt may return.'],
  ['insomnia','بێخەوی|الأرق|Insomnia','شەوە و ئارام بە زەحمەت خەوی لێ دەکەوێت.|حلّ الليل ويجد آرام صعوبة في النوم.|At night, Aram struggles to fall asleep.','هەندێک شەو چەند جار هەڵدەستێت و بە زەحمەت دەخەوێتەوە.|يستيقظ أحياناً مراراً ويصعب عليه العودة للنوم.|Some nights he wakes repeatedly and finds it hard to get back to sleep.','بە ڕۆژ ماندووە. ئەگەر کێشەکە بەردەوامە ڕاوێژ بە پزیشک بکە.|يشعر بالتعب نهاراً. استشر طبيباً إذا استمرّت المشكلة.|He feels tired during the day. If sleep problems persist, speak with a clinician.']
];
function renderExplain(j=0){
  stopAll();layout();const lesson=lessons[j];let k=0;
  $('coverBox').innerHTML=sceneSvg(j+3,0);
  $('side').innerHTML='<div class="pod-filters" id="exTabs"></div><div class="read"><small id="exPg"></small><p id="exCap" role="status"></p></div><div class="row" id="exActs"></div><a class="source" href="'+home+'#'+lesson[0]+'">'+t('زیاتر بخوێنەوە|اقرأ المزيد|Read more')+'</a>';
  lessons.forEach((r,h)=>{const b=mkBtn(t(r[1]),()=>renderExplain(h));b.setAttribute('aria-pressed',String(j===h));$('exTabs').append(b)});
  const draw=()=>{$('coverBox').innerHTML=sceneSvg(j+3,k);$('exPg').textContent=(k+1)+' / 3';$('exCap').textContent=t(lesson[k+2])};
  $('exActs').append(mkBtn(t('دواتر|التالي|Next'),()=>{k=(k+1)%3;draw()},'go'));
  draw();
}

/* ==================== Legacy Game Hash Redirect ==================== */
function renderMoved(){
  stopAll();
  studio.innerHTML='<div class="arc-banner"><h2>🎮 '+t('یارییە سادە کۆنەکان گۆڕدران بە یاریگەی ٣ ڕەهەندی|تم استبدال الألعاب البسيطة بألعاب العقل ثلاثية الأبعاد|Simple games have been upgraded to the 3D Arena')+'</h2><p>'+t('ئێستا سێ یاریی پێشکەوتووی 3D (کوبی بیرەوەری، تونێلی سەرنج و تۆپی هاوسەنگی) لەگەڵ کۆشکی بیرەوەری لە بەردەستدایە.|استمتع الآن بثلاث ألعاب 3D متقدّمة (مكعب الذاكرة، نفق التركيز، ومتاهة التوازن).|Play 3 zero-dependency offline WebGL games — 3D Cube Matrix, Focus Tunnel Runner, and Mind Labyrinth.')+'</p><a href="arena.html?lang='+root.lang+'">'+t('کردنەوەی یاریگەی ٣ ڕەهەندی ←|افتح ألعاب 3D ←|Open 3D Mind Arena →')+'</a></div>';
}

/* ==================== Router ==================== */
function route(){
  stopAll();
  const h=location.hash.slice(1);
  if(['games','pairs','pattern','ink','reflect','stories'].includes(h)){
    [...$('tabs').children].forEach(a=>a.removeAttribute('aria-current'));
    renderMoved();return;
  }
  const epMatch=/^episode-([1-9]\d*)$/.exec(h);
  let tabKey='podcast',epIdx=0;
  if(h==='relax'||h==='senses')tabKey='relax';
  else if(h==='explain'||h==='quiz')tabKey='explain';
  else if(h==='storiesAudio'){tabKey='podcast';epIdx=3}
  else if(epMatch){tabKey='podcast';epIdx=Math.max(0,Math.min(data.episodes.length-1,Number(epMatch[1])-1))}
  [...$('tabs').children].forEach(a=>{if(a.hash==='#'+tabKey)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  [...$('langs').children].forEach((a,j)=>{a.hash=epMatch?h:tabKey;if(n===j)a.setAttribute('aria-current','page')});
  if(tabKey==='relax')renderRelax();
  else if(tabKey==='explain')renderExplain(0);
  else renderPodcast(epIdx);
}
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',stopAll);
window.addEventListener('pageshow',e=>{if(e.persisted)route()});
route();
})();
