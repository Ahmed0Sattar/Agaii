// Agaii Visual Video & Studio Acoustic Podcast Platform
// 18 All-Topic Trilingual Visual Episodes · 5-Layer Studio Soundscape Mixer · 6 Animated Visual Psychology Guides
// Zero robotic TTS — studio-mastered Web Audio acoustics + 60fps 16:9 HD Canvas Visual Video + WebM Export
(()=>{
'use strict';

const root=document.documentElement;
const LANGS=['ckb','ar','en'];
const n=Math.max(0,LANGS.indexOf(root.lang));
const curLang=LANGS[n];
const t=s=>String(s||'').split('|')[n]||String(s||'').split('|')[0]||'';
const digits=v=>n===2?String(v):String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $=id=>document.getElementById(id);
const studio=$('studio'),home=['./','ar.html','en.html'][n];
const data=window.agaiiPodcasts;
const audioEng=window.AgaiiStudioAudio;
const videoEng=window.AgaiiVisualVideo;

try{
  const v=localStorage.getItem('agaii-theme');
  if(v){root.dataset.palette=v;root.classList.toggle('dark',v==='midnight'||v==='dark')}
}catch{}

$('heading').textContent=t('ستۆدیۆی ڤیدیۆ-پۆدکاستی کوردی و دەنگی سروشتی|استوديو البودكاست الكردي المرئي والأصوات الهادئة|Agaii Kurdish Visual Video & Podcast Studio');
$('notice').textContent=t('١٨ ئەڵقەی ڤیدیۆی بینراو بە دەنگی ستۆدیۆیی کوردیی سۆرانی بۆ هەموو بابەتەکانی دەروونناسی و دەروونپزیشکی — بێ هیچ دەنگێکی ڕۆبۆتی، بە مۆسیقای نەرمی پاشبنەما و ژێرنووسی زیندوو.|١٨ حلقة بودكاست مرئي بتعليق صوتي كردي سوراني بجودة استوديو — بلا أي صوت روبوتي، مع موسيقى خلفية ناعمة وترجمة حية.|18 visual video psychology & psychiatry episodes with studio Sorani Kurdish voiceovers — zero robotic voice, auto-ducked ambient acoustics & synced captions.');
$('return').href=$('back').href=home;
$('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');

const keys=['podcast','relax','explain'];
const labels=['🎬 ڤیدیۆ-پۆدکاست (١٨)|🎬 البودكاست المرئي (١٨)|🎬 Visual Podcasts (18)','🌧 تێکەڵکەری ستۆدیۆ|🌧 مازج الاستوديو|🌧 Studio Sound Mixer','🎞 ڕوونکردنەوەی ڤیدیۆیی (٦)|🎞 شروحات مرئية (٦)|🎞 Visual Guides (6)'];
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
function clearPodStorage(){try{localStorage.removeItem(POD_KEY)}catch{}}

let timer=null,rafId=0,sleepTimer=null,activeObs=null,halt=()=>{};
let activeFilter='all',searchTerm='',autoNext=true,captionsOn=true,voiceOn=true,soundChoice='auto',soundVol=42,speedIdx=1;
const SPEEDS=[0.85,1,1.25];

function stopAll(){
  clearInterval(timer);timer=null;
  clearTimeout(sleepTimer);sleepTimer=null;
  cancelAnimationFrame(rafId);rafId=0;
  if(activeObs){try{activeObs.disconnect()}catch{}activeObs=null}
  audioEng?.setDucking?.(false);
  audioEng?.stopSoundscape?.();
  audioEng?.stopMixer?.();
  halt();halt=()=>{};
}

function layout(){
  studio.innerHTML='<div class="spread"><div><div id="coverBox"></div><div id="under"></div></div><div id="side"></div></div>';
}

function mkBtn(label,fn,cls=''){
  const b=document.createElement('button');
  b.type='button';b.className='pod-pill'+(cls?' '+cls:'');
  b.textContent=label;b.onclick=fn;
  return b;
}

function fmtClock(sec){
  const s=Math.max(0,Math.floor(sec));
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}

function resolveActionHref(raw){
  if(!raw)return home;
  const [base,hash]=raw.split('#');
  let target=base;
  if(/^(ckb|ar|en)-/.test(base))target=curLang+'-'+base.replace(/^(ckb|ar|en)-/,'');
  else if(base==='media.html')target=['media.html','ar-media.html','en-media.html'][n];
  const hasLang=target.startsWith(curLang+'-')||target.endsWith('media.html');
  return target+(hasLang?'':'?lang='+curLang)+(hash?'#'+hash:'');
}

function exportEpisodeStoryPng(ep){
  try{
    const c=document.createElement('canvas');c.width=1080;c.height=1920;
    const ctx=c.getContext('2d');
    const [c1,c2,accent]=ep.palette||['#072636','#0e4d5e','#5be3d4'];
    const g=ctx.createLinearGradient(0,0,1080,1920);
    g.addColorStop(0,c1);g.addColorStop(.55,c2);g.addColorStop(1,'#08131d');
    ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);
    ctx.fillStyle=accent+'22';ctx.beginPath();ctx.arc(880,300,280,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.08)';ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(76,180,928,1500,48);ctx.fill();ctx.stroke();

    const isRtl=n!==2;
    ctx.direction=isRtl?'rtl':'ltr';ctx.textAlign=isRtl?'right':'left';
    const x=isRtl?930:150,maxW=780;
    const wrap=(txt,lim)=>{
      const words=String(txt).split(/\s+/),lines=[];let cur='';
      for(const w of words){const nx=cur?cur+' '+w:w;if(ctx.measureText(nx).width>maxW&&cur){lines.push(cur);cur=w;if(lines.length>=lim)break}else cur=nx}
      if(cur&&lines.length<lim)lines.push(cur);return lines;
    };

    ctx.fillStyle=accent;ctx.font='700 32px Agaii,system-ui,sans-serif';
    ctx.fillText('🎬 '+t('ستۆدیۆی ڤیدیۆ-پۆدکاستی ئاگایی|استوديو بودكاست ئاگایی المرئي|AGAII VISUAL PODCAST STUDIO'),x,285);

    ctx.fillStyle='#ffffff';ctx.font='700 54px Agaii,system-ui,sans-serif';
    let y=400;wrap(t(ep.title),4).forEach(ln=>{ctx.fillText(ln,x,y);y+=76});

    y+=24;ctx.fillStyle='rgba(255,255,255,0.24)';ctx.fillRect(150,y,780,3);y+=74;
    ctx.fillStyle=accent;ctx.font='700 36px Agaii,system-ui,sans-serif';
    wrap(t(ep.quote),4).forEach(ln=>{ctx.fillText(ln,x,y);y+=56});

    y+=44;ctx.fillStyle='#eaf6f8';ctx.font='400 32px Agaii,system-ui,sans-serif';
    ep.takeaways.forEach(pt=>{
      wrap('• '+t(pt),2).forEach(ln=>{ctx.fillText(ln,x,y);y+=48});
      y+=18;
    });

    ctx.textAlign='center';ctx.fillStyle='#ffffff';ctx.font='700 34px Agaii,system-ui,sans-serif';
    ctx.fillText('ئاگایی · Agaii  |  ahmed0sattar.github.io/Agaii',540,1780);

    c.toBlob(blob=>{
      if(!blob)return;
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download='agaii-podcast-'+ep.id+'.png';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),4000);
    },'image/png');
    return true;
  }catch{return false}
}

/* ==================== TAB 1: VISUAL VIDEO PODCAST STUDIO (18 EPISODES) ==================== */
function renderPodcast(idx=0){
  stopAll();layout();
  const eps=data.episodes;
  idx=Math.max(0,Math.min(eps.length-1,idx));
  const ep=eps[idx];
  const seriesObj=data.series.find(s=>s.id===ep.series);
  let dur=ep.durationSec||65;
  let elapsed=Number.isFinite(podState.pos[idx])&&podState.pos[idx]<dur-4?podState.pos[idx]:0;
  let playing=false,lastTs=0,visTime=0,lastSceneIdx=0,canvasVisible=true,exporting=false,voiceFailed=false;

  // Real studio Sorani Kurdish voiceover audio track (loaded as local Blob for instant, sample-accurate seeking & offline reliability)
  let voiceEl=null,voiceBlobUrl='',voiceAc=null,pendingSeek=null,voiceReady=false;
  if(ep.audio){
    voiceEl=new Audio();
    voiceEl.preload='auto';
    voiceEl.preservesPitch=true;
    voiceEl.playbackRate=SPEEDS[speedIdx];
    const applyLoaded=()=>{
      if(!voiceEl)return;
      voiceReady=true;
      if(Number.isFinite(voiceEl.duration)&&voiceEl.duration>5){
        dur=voiceEl.duration;
        scrub.max=String(dur);
        const totEl=$('podDur');
        if(totEl)totEl.textContent=fmtClock(dur);
      }
      if(pendingSeek!==null){
        const target=Math.max(0,Math.min(dur-0.2,pendingSeek));
        pendingSeek=null;
        try{voiceEl.currentTime=target}catch{}
      }
      if(playing&&voiceOn&&voiceEl.paused&&!voiceFailed){
        syncVoicePlayback();
      }
    };
    voiceEl.addEventListener('loadedmetadata',applyLoaded);
    voiceEl.addEventListener('canplay',applyLoaded);
    voiceEl.addEventListener('error',()=>{
      voiceFailed=true;
      audioEng?.setDucking?.(false);
    });
    voiceEl.addEventListener('ended',()=>{
      if(!playing)return;
      finishEpisode();
    });
    voiceAc=new AbortController();
    fetch(ep.audio,{signal:voiceAc.signal})
      .then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()})
      .then(blob=>{
        if(!voiceEl)return;
        voiceBlobUrl=URL.createObjectURL(blob);
        voiceEl.src=voiceBlobUrl;
        voiceEl.load();
      })
      .catch(err=>{
        if(err&&err.name==='AbortError')return;
        if(voiceEl&&!voiceEl.src){voiceEl.src=ep.audio;voiceEl.load()}
      });
    halt=()=>{
      try{voiceAc?.abort()}catch{}
      try{voiceEl?.pause();voiceEl?.removeAttribute('src');voiceEl?.load()}catch{}
      if(voiceBlobUrl){try{URL.revokeObjectURL(voiceBlobUrl)}catch{}voiceBlobUrl=''}
      voiceEl=null;voiceAc=null;
    };
  }

  $('coverBox').innerHTML=
    '<div class="pod-cinema" id="podCinema">'+
      '<canvas id="podCanvas" width="1280" height="720" aria-label="'+t(ep.title)+'"></canvas>'+
      '<button type="button" class="pod-big-play" id="podBigPlay" aria-label="'+t('لێدانی ڤیدیۆ|تشغيل الفيديو|Play visual episode')+'">▶</button>'+
      '<div class="pod-scrub-bar">'+
        '<span class="pod-time" id="podCur" dir="ltr">'+fmtClock(elapsed)+'</span>'+
        '<input type="range" id="podScrub" min="0" max="'+dur+'" step="0.25" value="'+elapsed+'" aria-label="'+t('کاتی ڤیدیۆ|شريط التقدم|Video timeline')+'">'+
        '<span class="pod-time" id="podDur" dir="ltr">'+ep.duration+'</span>'+
      '</div>'+
    '</div>';

  $('under').innerHTML=
    '<div id="playerBox"></div>'+
    '<div class="pod-search-wrap"><input type="search" id="podSearch" value="'+searchTerm.replace(/"/g,'&quot;')+'" placeholder="'+t('گەڕان لە هەموو ١٨ بابەتەکاندا (خەمۆکی، پانیک، خەو، ADHD، وەسواس…)|ابحث في كل ١٨ موضوعاً (اكتئاب، هلع، نوم، ADHD، وسواس…)|Search all 18 topics (depression, panic, sleep, ADHD, OCD…)')+'" aria-label="'+t('گەڕان لە پۆدکاستەکاندا|بحث في البودكاست|Search podcasts')+'"></div>'+
    '<div class="pod-filters" id="podFilters" role="group" aria-label="Topic series filters"></div>'+
    '<div class="pod-queue" id="podQueue"></div>'+
    '<label class="pod-keep"><input type="checkbox" id="podKeep" '+(keepProgress?'checked':'')+'><span>'+t('پێشکەوتنی بینینم لەم وێبگەڕەدا بپارێزە|احفظ تقدّم مشاهدتي في هذا المتصفح|Remember my viewing progress in this browser')+'</span></label>';

  const fullScript=ep.scenes.map(s=>t(s[2])+' '+t(s[3])).join(' ');
  const soraniScript=ep.scenes.map(s=>s[2].split('|')[0]+' '+s[3].split('|')[0]).join(' ');
  const actionHref=resolveActionHref(ep.action.href);

  $('side').innerHTML=
    '<div class="pod-badge-row">'+
      '<span class="pod-chip live">🎙 '+t(ep.voiceLabel||'دەنگی کوردی|صوت كردي|Kurdish Voice')+'</span>'+
      '<span class="pod-chip">🎬 '+t('ڤیدیۆی HD|فيديو HD|HD Video')+'</span>'+
      '<span class="pod-chip">'+t(seriesObj?.name||'')+'</span>'+
      '<span class="pod-chip" dir="ltr">'+ep.duration+'</span>'+
      '<span class="pod-chip" dir="ltr">'+digits(podState.done.length)+' / '+digits(eps.length)+' ✓</span>'+
    '</div>'+
    '<h2 id="epTitle" tabindex="-1">'+t(ep.title)+'</h2>'+
    '<p>'+t(ep.summary)+'</p>'+
    '<h3>'+t('دیمەن و بەشەکانی ڤیدیۆ (کرتە بکە بۆ بازدان)|مشاهد وفصول الفيديو (اضغط للانتقال)|Visual Video Scenes (Tap to Jump)')+'</h3>'+
    '<div class="pod-chapters" id="podChs">'+ep.scenes.map((sc,k)=>
      '<button type="button" class="pod-ch" data-ch="'+k+'"><div class="pod-ch-head"><span class="pod-ch-time">'+sc[0]+'</span><b>'+t(sc[1])+'</b></div><p>'+t(sc[2])+'</p></button>'
    ).join('')+'</div>'+
    '<h3>'+t('سێ خاڵی گرنگ|ثلاث نقاط عملية|Key Takeaways')+'</h3>'+
    '<ul class="pod-points">'+ep.takeaways.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul>'+
    '<blockquote class="pod-quote" id="podQuote">'+t(ep.quote)+'</blockquote>'+
    '<div class="row">'+
      '<button type="button" class="pod-pill" id="btnCopyQuote">📋 '+t('کۆپیکردنی وتە|نسخ الاقتباس|Copy quote')+'</button>'+
      '<button type="button" class="pod-pill" id="btnStoryPng">📸 '+t('کارتی ستۆری PNG|بطاقة ستوري PNG|Story PNG')+'</button>'+
      '<a class="pod-cta" href="'+actionHref+'">'+t(ep.action.label)+'</a>'+
    '</div>'+
    '<p role="status" id="quoteStatus"></p>'+
    '<details class="recall17"><summary>'+t('دەقی تەواوی ئەڵقە|النص الكامل للحلقة|Full episode transcript')+'</summary><p class="script17">'+fullScript+'</p>'+
      (n?'<hr><p class="script17" lang="ckb" dir="rtl">'+soraniScript+'</p>':'')+
    '</details>'+
    '<aside class="recall17"><b>'+t(ep.recall[0])+'</b><details><summary>'+t('وەڵام ببینە|اعرض الإجابة|Reveal answer')+'</summary><p>'+t(ep.recall[1])+'</p></details></aside>';

  const canvas=$('podCanvas');
  const scrub=$('podScrub');
  const bigPlay=$('podBigPlay');
  const statusEl=document.createElement('small');statusEl.setAttribute('role','status');

  const markDone=()=>{
    if(!podState.done.includes(idx)){podState.done.push(idx);persistPod()}
    renderQueue();
  };

  function sceneStartSec(k){
    if(Array.isArray(ep.sceneStarts)&&Number.isFinite(ep.sceneStarts[k]))return ep.sceneStarts[k];
    return (k/ep.scenes.length)*dur;
  }

  function currentSceneIndex(){
    if(Array.isArray(ep.sceneStarts)&&ep.sceneStarts.length===ep.scenes.length){
      let found=0;
      for(let k=0;k<ep.sceneStarts.length;k++){
        if(elapsed>=ep.sceneStarts[k]-0.2)found=k;
      }
      return found;
    }
    const pct=Math.min(0.999,Math.max(0,elapsed/dur));
    return Math.min(ep.scenes.length-1,Math.floor(pct*ep.scenes.length));
  }

  function highlightScene(scIdx){
    $('podChs').querySelectorAll('.pod-ch').forEach((el,k)=>el.classList.toggle('active',k===scIdx));
  }

  function activeSoundPreset(){
    return soundChoice==='auto'?(ep.soundPreset||'warmPad'):soundChoice;
  }

  function seekTo(sec){
    elapsed=Math.max(0,Math.min(dur-0.2,sec));
    scrub.value=elapsed;
    $('podCur').textContent=fmtClock(elapsed);
    if(voiceEl&&!voiceFailed){
      if(voiceReady&&voiceEl.readyState>=1){
        pendingSeek=null;
        try{voiceEl.currentTime=elapsed}catch{}
      }else{
        pendingSeek=elapsed;
      }
    }
    const sc=currentSceneIndex();
    lastSceneIdx=sc;highlightScene(sc);
  }

  function finishEpisode(){
    elapsed=dur;
    setPlaying(false);
    podState.pos[idx]=0;markDone();
    scrub.value=dur;
    $('podCur').textContent=fmtClock(dur);
    statusEl.textContent=t('✓ ئەڵقەکە تەواو بوو!|✓ اكتملت الحلقة!|✓ Episode completed!');
    if(autoNext&&idx+1<eps.length){setTimeout(()=>{location.hash='episode-'+(idx+2)},1200)}
  }

  function syncVoicePlayback(){
    if(!voiceEl||voiceFailed){
      audioEng?.setDucking?.(false);
      return;
    }
    if(playing&&voiceOn){
      audioEng?.connectVoice?.(voiceEl);
      audioEng?.setVoiceVolume?.(1.0);
      audioEng?.setDucking?.(true);
      voiceEl.playbackRate=SPEEDS[speedIdx];
      if(!voiceReady||!voiceEl.src){
        pendingSeek=elapsed;
        return;
      }
      if(Math.abs((voiceEl.currentTime||0)-elapsed)>0.8){
        try{voiceEl.currentTime=Math.min(elapsed,Math.max(0,(voiceEl.duration||dur)-0.25))}catch{}
      }
      voiceEl.play().catch(err=>{
        if(err&&err.name==='AbortError')return;
        if(err&&err.name==='NotAllowedError'){audioEng?.setDucking?.(false);return}
        voiceFailed=true;
        audioEng?.setDucking?.(false);
        statusEl.textContent=t('دەنگی کوردی ئامادە نەبوو (ئۆفلاین) — ڤیدیۆ و مۆسیقای ستۆدیۆ بەردەوامە.|الصوت الكردي غير متوفر حالياً — يستمر الفيديو والموسيقى.|Kurdish voice unavailable offline — playing visual video & studio sound.');
      });
    }else{
      try{voiceEl.pause()}catch{}
      audioEng?.setDucking?.(false);
    }
  }

  function setPlaying(next){
    playing=next;
    bigPlay.hidden=playing;
    playBtn.textContent=playing?('⏸ '+t('ڕاگرتن|إيقاف|Pause')):('▶ '+t('لێدان|تشغيل|Play'));
    if(playing){
      if(elapsed>=dur-0.5)seekTo(0);
      const preset=activeSoundPreset();
      if(preset!=='off')audioEng?.startSoundscape(preset,soundVol/100);
      syncVoicePlayback();
      if(!voiceOn||voiceFailed)audioEng?.playChime(528);
      lastTs=performance.now();
    }else{
      if(voiceEl){try{voiceEl.pause()}catch{}}
      audioEng?.setDucking?.(false);
      audioEng?.stopSoundscape();
    }
  }

  // Click chapters to jump directly to spoken scene timestamp
  $('podChs').querySelectorAll('.pod-ch').forEach((btn,k)=>{
    btn.onclick=()=>{
      seekTo(sceneStartSec(k));
      if(!playing)setPlaying(true);
      else if(!voiceOn||voiceFailed)audioEng?.playChime(528+k*33);
    };
  });

  bigPlay.onclick=()=>setPlaying(!playing);
  canvas.onclick=()=>setPlaying(!playing);
  scrub.oninput=()=>{seekTo(Number(scrub.value))};

  // Studio Control Toolbar (Kurdish Voiceover + Ambient Acoustics)
  const bar=document.createElement('div');bar.className='pod-bar';
  bar.setAttribute('role','toolbar');bar.setAttribute('aria-label',t('کۆنترۆڵی ڤیدیۆ-پۆدکاست|أدوات البودكاست المرئي|Visual podcast controls'));

  const back10=mkBtn('-10s',()=>seekTo(elapsed-10));
  const playBtn=mkBtn('▶ '+t('لێدان|تشغيل|Play'),()=>setPlaying(!playing),'go');
  const fwd10=mkBtn('+10s',()=>seekTo(elapsed+10));
  const spBtn=mkBtn(SPEEDS[speedIdx]+'×',()=>{
    speedIdx=(speedIdx+1)%SPEEDS.length;
    spBtn.textContent=SPEEDS[speedIdx]+'×';
    if(voiceEl)voiceEl.playbackRate=SPEEDS[speedIdx];
  });

  const voiceBtn=mkBtn('🎙 '+t('دەنگی کوردی|صوت كردي|Kurdish Voice'),()=>{
    voiceOn=!voiceOn;
    voiceBtn.setAttribute('aria-pressed',String(voiceOn));
    syncVoicePlayback();
    statusEl.textContent=voiceOn
      ?t('🎙 دەنگی ستۆدیۆیی کوردی چالاکە (مۆسیقا خۆکارانە نزم دەبێتەوە).|🎙 التعليق الصوتي الكردي مفعّل (تهدأ الموسيقى تلقائياً).|🎙 Studio Sorani Kurdish voiceover ON (background music auto-ducks).')
      :t('🎹 تەنها مۆسیقای ستۆدیۆ و ڤیدیۆی بینراو.|🎹 موسيقى الاستوديو والفيديو المرئي فقط.|🎹 Studio soundscape & visuals only (voice muted).');
  });
  voiceBtn.setAttribute('aria-pressed',String(voiceOn));

  const ccBtn=mkBtn('CC',()=>{captionsOn=!captionsOn;ccBtn.setAttribute('aria-pressed',String(captionsOn))});
  ccBtn.setAttribute('aria-pressed',String(captionsOn));
  ccBtn.setAttribute('aria-label',t('ژێرنووسی زیندوو|الترجمة الحية|Toggle live captions'));

  const fsBtn=mkBtn('⛶',()=>{
    const box=$('podCinema');
    if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
    else box.requestFullscreen?.().catch(()=>{});
  });
  fsBtn.setAttribute('aria-label',t('شاشەی پڕ|ملء الشاشة|Fullscreen theatre mode'));

  const clipBtn=mkBtn('🎬 '+t('تۆمارکردنی کلیپ|حفظ فيديو WebM|Save Video Clip'),async()=>{
    if(exporting)return;
    exporting=true;
    const wasPlaying=playing;
    if(!playing)setPlaying(true);
    clipBtn.disabled=true;
    statusEl.textContent=t('🎬 لە تۆمارکردنی کلیپی ٨ چرکەیی HD بە دەنگی کوردییەوە دایە…|🎬 جارٍ تسجيل مقطع فيديو HD (٨ ثوانٍ) بالصوت الكردي…|🎬 Recording 8-second HD WebM clip with Kurdish voiceover…');
    const ok=await videoEng.exportClipWebm(canvas,'agaii-visual-'+ep.id+'.webm',8000);
    clipBtn.disabled=false;exporting=false;
    if(!wasPlaying)setPlaying(false);
    if(ok){
      statusEl.textContent=t('✓ کلیپی ڤیدیۆی HD (WebM) داگیرا!|✓ تم تحميل مقطع الفيديو (WebM)!|✓ HD Visual Video clip (WebM) downloaded!');
    }else{
      exportEpisodeStoryPng(ep);
      statusEl.textContent=t('وێنەی ستۆریی ١٠٨٠×١٩٢٠ داگیرا (ئەم وێبگەڕە تۆمارکردنی WebMی نییە).|تم حفظ بطاقة ستوري PNG كبديل.|Saved 1080×1920 Story PNG (WebM recorder unavailable in this browser).');
    }
  });

  const slOpts=[0,5,10,20,30];let slI=0;
  const slBtn=mkBtn('',()=>{
    clearTimeout(sleepTimer);slI=(slI+1)%slOpts.length;syncSl();
    if(slOpts[slI])sleepTimer=setTimeout(()=>{
      setPlaying(false);
      statusEl.textContent=t('🌙 تایمەری خەو ڤیدیۆکەی وەستاند.|🌙 أوقف مؤقّت النوم العرض.|🌙 Sleep timer paused playback.');
    },slOpts[slI]*60000);
  });
  const syncSl=()=>slBtn.textContent=slOpts[slI]?('🌙 '+digits(slOpts[slI])+t(' خ| د|m')):t('🌙 تایمەر|🌙 مؤقّت|🌙 Timer');
  syncSl();

  const qBtn=mkBtn('⏭ '+t('بەردەوام|تلقائي|Auto-next'),()=>{autoNext=!autoNext;qBtn.setAttribute('aria-pressed',String(autoNext))});
  qBtn.setAttribute('aria-pressed',String(autoNext));

  const rss=document.createElement('a');rss.className='pod-pill';rss.href='podcast.xml';rss.target='_blank';rss.rel='noopener noreferrer';rss.textContent='RSS';
  bar.append(back10,playBtn,fwd10,spBtn,voiceBtn,ccBtn,fsBtn,clipBtn,slBtn,qBtn,rss);

  const bedRow=document.createElement('div');bedRow.className='pod-bed-row';
  bedRow.innerHTML=
    '<label for="bedSel">🎹 '+t('مۆسیقای پاشبنەما:|موسيقى الخلفية:|Background music:')+'</label>'+
    '<select id="bedSel">'+
      '<option value="auto">'+t('گونجاو لەگەڵ بابەت|تلقائي حسب الموضوع|Auto match topic')+'</option>'+
      '<option value="warmPad">'+t('پیانۆی گەرمی ستۆدیۆ|بيانو استوديو دافئ|Warm Felt Piano')+'</option>'+
      '<option value="rainChords">'+t('بارانی شەو و پیانۆ|مطر ليلي وبيانو|Night Rain & Chords')+'</option>'+
      '<option value="oceanLullaby">'+t('شەپۆلی دەریا و ئارامی|أمواج البحر الهادئة|Ocean Lullaby')+'</option>'+
      '<option value="forestDrift">'+t('شنەی دارستان|نسيم الغابة|Forest Breeze')+'</option>'+
      '<option value="focusPulse">'+t('ڕیتمی سەرنج|إيقاع التركيز|Focus Pulse')+'</option>'+
      '<option value="off">'+t('تەنها دەنگی کوردی بێ مۆسیقا|الصوت الكردي فقط بلا موسيقى|Kurdish voice only (no music)')+'</option>'+
    '</select>'+
    '<input type="range" id="bedVol" min="0" max="80" value="'+soundVol+'" aria-label="'+t('بەرزیی مۆسیقای پاشبنەما|مستوى موسيقى الخلفية|Background music volume')+'">';

  $('playerBox').append(bar,bedRow,statusEl);
  $('bedSel').value=soundChoice;
  $('bedSel').onchange=e=>{
    soundChoice=e.target.value;
    if(playing){
      const p=activeSoundPreset();
      if(p==='off')audioEng?.stopSoundscape();
      else audioEng?.startSoundscape(p,soundVol/100);
    }
  };
  $('bedVol').oninput=e=>{soundVol=Number(e.target.value);audioEng?.setVolume(soundVol/100)};

  $('btnCopyQuote').onclick=async()=>{
    const txt=t(ep.quote)+' — Agaii Visual Podcast';
    try{await navigator.clipboard.writeText(txt);$('quoteStatus').textContent=t('✓ کۆپی کرا.|✓ تم النسخ.|✓ Copied.')}
    catch{$('quoteStatus').textContent=t('نەتوانرا کۆپی بکرێت.|تعذّر النسخ.|Copy unavailable.')}
  };
  $('btnStoryPng').onclick=()=>{
    if(exportEpisodeStoryPng(ep))$('quoteStatus').textContent=t('✓ کارتی ستۆری (1080×1920) داگیرا!|✓ تم تحميل بطاقة الستوري (1080×1920)!|✓ 1080×1920 Story PNG downloaded!');
  };
  $('podKeep').onchange=e=>{
    keepProgress=e.target.checked;
    if(keepProgress)persistPod();else clearPodStorage();
  };

  // Efficient background processing: pause canvas rendering when offscreen or hidden
  if('IntersectionObserver' in window){
    activeObs=new IntersectionObserver(entries=>{canvasVisible=entries[0]?.isIntersecting!==false},{rootMargin:'120px'});
    activeObs.observe(canvas);
  }

  // 60fps Visual Video Animation Loop (locked to real Kurdish voiceover clock when active)
  let lastPersistSec=-1;
  function tick(now){
    rafId=requestAnimationFrame(tick);
    if(document.hidden||!canvasVisible)return;
    const dt=lastTs?Math.min(0.1,(now-lastTs)/1000):0.016;
    lastTs=now;
    visTime+=dt*(playing?1:0.25);

    if(playing){
      if(voiceOn&&voiceEl&&!voiceFailed&&voiceReady&&pendingSeek===null&&!voiceEl.seeking&&voiceEl.readyState>=2&&!voiceEl.paused&&Number.isFinite(voiceEl.currentTime)){
        elapsed=voiceEl.currentTime;
      }else{
        elapsed+=dt*SPEEDS[speedIdx];
      }
      if(elapsed>=dur){
        finishEpisode();
      }else if(keepProgress&&Math.floor(elapsed)-lastPersistSec>=3){
        lastPersistSec=Math.floor(elapsed);
        podState.pos[idx]=lastPersistSec;persistPod();
      }
      scrub.value=elapsed;
      $('podCur').textContent=fmtClock(elapsed);
    }

    const scIdx=currentSceneIndex();
    if(scIdx!==lastSceneIdx){
      lastSceneIdx=scIdx;highlightScene(scIdx);
      if(playing&&(!voiceOn||voiceFailed))audioEng?.playChime(528+scIdx*33);
    }
    const sc=ep.scenes[scIdx];
    videoEng.renderFrame(canvas,{
      theme:ep.visual,
      palette:ep.palette,
      time:visTime,
      progress:Math.min(1,elapsed/Math.max(1,dur)),
      playing,
      captionsOn,
      isRtl:n!==2,
      badge:(voiceOn&&!voiceFailed?'🎙 ':'🎬 ')+t('دیمەنی |مشهد |Scene ')+digits(scIdx+1)+' / '+digits(ep.scenes.length)+' · '+t(seriesObj?.name||''),
      title:t(ep.title),
      sceneTitle:sc[0]+' · '+t(sc[1]),
      caption1:t(sc[2]),
      caption2:t(sc[3]),
      reduced:reducedMotion
    });
  }
  highlightScene(currentSceneIndex());
  rafId=requestAnimationFrame(tick);

  // Filters, Search & Episode Queue (All 18 Topics)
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
  $('podSearch').oninput=e=>{searchTerm=e.target.value.trim();renderQueue()};

  function renderQueue(){
    const q=$('podQueue');q.replaceChildren();
    const qLow=searchTerm.toLowerCase();
    let count=0;
    eps.forEach((row,m)=>{
      if(activeFilter!=='all'&&row.series!==activeFilter)return;
      if(qLow){
        const hay=(row.title+' '+row.summary+' '+(row.topics||'')).toLowerCase();
        if(!hay.includes(qLow))return;
      }
      count++;
      const b=document.createElement('button');b.type='button';b.className='pod-ep-btn';
      b.setAttribute('aria-pressed',String(m===idx));
      const done=podState.done.includes(m)?' ✓':'';
      b.innerHTML='<span class="ep-ico" aria-hidden="true">🎬</span><div><b>'+String(m+1).padStart(2,'0')+' · '+t(row.title)+done+'</b><small>'+t(row.summary).slice(0,78)+'…</small></div><span class="ep-dur">'+row.duration+'</span>';
      b.onclick=()=>{if(m!==idx){location.hash='episode-'+(m+1);setTimeout(()=>{$('epTitle')?.focus({preventScroll:true})},50)}};
      q.append(b);
    });
    if(!count){
      const p=document.createElement('p');p.className='pod-empty';
      p.textContent=t('هیچ ئەڵقەیەک بەپێی گەڕانەکەت نەدۆزرایەوە.|لا توجد حلقات مطابقة لبحثك.|No visual episodes matched your search.');
      q.append(p);
    }
  }
  renderQueue();
  halt=()=>{playing=false;audioEng?.stopSoundscape()};
}

/* ==================== TAB 2: 5-LAYER STUDIO ACOUSTIC SOUND MIXER ==================== */
function renderRelax(){
  stopAll();layout();
  let duration=180,remaining=180,running=false,deadline=0,levels=[40,0,0,25,35],visTime=0;
  const layers=['بارانی گەرم|مطر دافئ|Warm Rain','شەپۆلی دەریا|أمواج البحر|Ocean Waves','شنەی دارستان|نسيم الغابة|Forest Breeze','دەنگی قاوەیی نەرم|ضوضاء بنية ناعمة|Velvet Brown Noise','پیانۆی ستۆدیۆ|بيانو استوديو دافئ|Soft Felt Piano'];
  const presets=[['خەو|نوم|Sleep',[45,25,0,20,30]],['خوێندن و ADHD|دراسة وتركيز|Study & ADHD',[15,0,0,55,15]],['ئارامیی قووڵ|هدوء عميق|Deep Calm',[25,35,30,10,40]],['بێدەنگ|صمت|Silence',[0,0,0,0,0]]];
  const cues=['دانیشە و شوێنی پێکانت هەست پێ بکە.|اجلس براحة ولاحظ موضع قدميك.|Settle comfortably and notice where your feet rest.','بە ئاسایی هەناسە بدە، بەبێ فشار.|تنفّس بطبيعتك دون إجبار.|Let your breath move naturally, without forcing it.','شان و شەویلگەت شل بکە.|أرخِ كتفيك وفكّك.|Let your jaw and shoulders soften.','گوێ لە چینە دەنگە گەرمەکانی ستۆدیۆ بگرە.|استمع لطبقات الصوت الدافئة.|Rest in the warm stereo soundscape.'];

  $('coverBox').innerHTML='<div class="pod-cinema"><canvas id="mixCanvas" width="1280" height="720" aria-hidden="true"></canvas></div>';
  $('under').innerHTML='<div class="read"><b dir="ltr" class="big" id="clock">3:00</b><p role="status" id="cueText"></p></div>';
  $('side').innerHTML='<h2>'+t('تێکەڵکەری دەنگی ستۆدیۆ (٥ چین)|مازج الاستوديو الصوتي (٥ طبقات)|5-Layer Studio Soundscape Mixer')+'</h2><small>'+t('ماستەرکراو بە دەنگی ستێریۆ و ریڤێربی گەرم — ١٠٠٪ بێ ئینتەرنێت و بێ هیچ دەنگێکی ڕۆبۆتی.|صوت استوديو دافئ بصدى طبيعي — ١٠٠٪ بلا إنترنت وبلا أي صوت روبوتي.|Mastered with stereo convolution reverb & warm acoustic filtering — 100% offline.')+'</small><div class="mix-presets" id="presets"></div><div class="mix-grid" id="mixGrid"></div><div class="row" id="lengths"></div><div class="row" id="actions"></div>';

  const canvas=$('mixCanvas');
  function tick(){
    rafId=requestAnimationFrame(tick);
    if(document.hidden)return;
    visTime+=running?0.016:0.004;
    const cue=remaining?t(cues[Math.floor((duration-remaining)/12)%cues.length]):t('تەواو بوو|انتهت الجلسة|Session complete');
    videoEng.renderFrame(canvas,{
      theme:'night',palette:['#0a1d2b','#153c4c','#7ce2ec'],time:visTime,
      progress:1-(remaining/Math.max(1,duration)),playing:running&&levels.some(v=>v>0),
      captionsOn:true,isRtl:n!==2,
      badge:'🌧 '+t('تێکەڵکەری ستۆدیۆی ئاگایی|مازج ئاگایی الصوتي|AGAII STUDIO SOUND MIXER'),
      title:fmtClock(remaining)+' · '+t('دەنگی گەرمی سروشت|أصوات طبيعية دافئة|Warm Acoustic Soundscape'),
      sceneTitle:running?t('لە کاردایە|قيد التشغيل|Playing'):t('ئامادەیە|جاهز|Ready'),
      caption1:cue,caption2:'',reduced:reducedMotion
    });
  }
  rafId=requestAnimationFrame(tick);

  const syncAudio=()=>{if(running&&levels.some(v=>v>0))audioEng.setMixerLevels(levels);else audioEng.stopMixer()};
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
    $('clock').textContent=fmtClock(remaining);
    $('cueText').textContent=remaining?t(cues[Math.floor((duration-remaining)/12)%cues.length]):t('تەواو بوو|انتهت الجلسة|Session complete');
    toggle.textContent=running?('⏸ '+t('ڕاگرتن|إيقاف|Pause')):('▶ '+t('دەستپێکردن|ابدأ|Start'));
  };
  const freeze=()=>{running=false;clearInterval(timer);syncAudio();draw()};
  presets.forEach(([lbl,vals])=>$('presets').append(mkBtn(t(lbl),()=>{levels=vals.slice();drawSliders();if(running)syncAudio()})));
  [3,5,15,25,45].forEach(min=>$('lengths').append(mkBtn(digits(min)+' '+t('خ|د|min'),()=>{duration=remaining=min*60;freeze()})));
  const toggle=mkBtn('',()=>{
    if(running)return freeze();
    if(!remaining)remaining=duration;
    deadline=performance.now()+remaining*1000;running=true;syncAudio();draw();
    timer=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-performance.now())/1000));if(!remaining)freeze();else draw()},250);
  },'go');
  $('actions').append(toggle,mkBtn(t('سەرلەنوێ|إعادة|Reset'),()=>{remaining=duration;freeze()}));
  drawSliders();draw();
  halt=()=>{audioEng.stopMixer()};
}

/* ==================== TAB 3: 6 ANIMATED VISUAL PSYCHOLOGY EXPLAINERS ==================== */
const GUIDES=[
  {id:'social',visual:'lanterns',palette:['#112536','#21485e','#f5c27b'],name:'نیگەرانیی کۆمەڵایەتی|القلق الاجتماعي|Social Anxiety',steps:[
    'پێش دیدار، سارا نیگەرانە لەوەی هەمووان حوکمی لەسەر بدەن.|قبل اللقاء تقلق سارة من حكم الناس عليها.|Before meeting friends, Sara fears everyone will judge her.',
    'لە کاتی دیداردا لە ترسی هەڵەکردن بێدەنگ دەمێنێتەوە — بەڵام خەڵک سەرقاڵی خۆیانن.|تتجنّب الحديث خوفاً من الخطأ — لكن معظم الناس مشغولون بأنفسهم.|She holds back — unaware that others are mostly focused on themselves.',
    'سەرنج گواستنەوە بۆ پرسیارێکی سادە لە بەرامبەر، شڵەژانەکە بە خێرایی دەشکێنێت.|تحويل الانتباه لسؤال لطيف عن الآخر يكسر التوتر بسرعة.|Shifting attention outward with one curious question breaks the cycle.'
  ]},
  {id:'ocd',visual:'ripples',palette:['#0f2035','#214563','#80d8ff'],name:'بازنەی وەسواس (OCD)|دورة الوسواس القهري|The OCD Cycle',steps:[
    'بیرێکی ناخوازراو دێت: «دەرگاکەم بە تەواوی داخست؟»|تتكرر فكرة مزعجة: «هل أغلقت الباب فعلاً؟»|An intrusive doubt pops up: “Did I really lock the door?”',
    'پشکنینی دووبارە بۆ ٥ خولەک ئارامیی کاتی دەدات، بەڵام مێشک فێری گومانی زیاتر دەکات.|الفحص المتكرر يمنح راحة لحظية فقط، ثم يضاعف الشك لاحقاً.|Re-checking brings 5 minutes of relief, yet trains louder doubts next time.',
    'دواخستنی پشکنین بۆ ٥ خولەک (ERP) ڕێگە دەدات دڵەڕاوکێکە خۆی دابەزێت.|تأجيل الطقس لـ ٥ دقائق (ERP) يسمح للقلق أن ينخفض تلقائياً.|Delaying the ritual by 5 minutes (ERP) lets anxiety fall on its own.'
  ]},
  {id:'insomnia',visual:'night',palette:['#0c1222','#1d2742','#f0a85b'],name:'بێخەوی و کاتژمێری خەو|الأرق والساعة البيولوجية|Insomnia & Sleep Clock',steps:[
    'مانەوەی درێژ بە بێداری و مۆبایل لە جێگادا مێشک فێر دەکات جێگا شوێنی نیگەرانییە.|البقاء مستيقظاً بالهاتف يربط السرير بالقلق لا بالنوم.|Scrolling awake in bed teaches your brain that bed equals alertness.',
    '١٠ خولەک تیشکی خۆری بەیانی + کاتی هەستانی جێگیر کاتژمێری مێلاتۆنین ڕێک دەخاتەوە.|١٠ دقائق ضوء صباحي وتثبيت وقت الاستيقاظ يضبطان الميلاتونين.|10 minutes of morning daylight + a steady wake time reset melatonin.',
    'لە شەودا ڕووناکیی گەرم و پارککردنی بیرەکان لە پەناگەی شەودا خەوت ئارام دەکات.|ليلاً، الضوء الدافئ وإيداع الأفكار في ملاذ الليل يسهّلان النوم.|At night, warm dim light and parking worries restore calm sleep.'
  ]},
  {id:'panic',visual:'horizon',palette:['#0a2538','#154d63','#7de2d1'],name:'شەپۆلی پانیک|موجة الهلع|The Panic Wave',steps:[
    'ئەدرینالین بە هەڵە دەڕێژرێت: دڵەکوتە، سەرسووڕان و هەناسەبڕکێی کتوپڕ.|ينطلق الأدرينالين بالخطأ: خفقان سريع ودوخة وضيق نفس.|Adrenaline misfires like a smoke alarm: fast pulse and tight chest.',
    'شەڕکردن لەگەڵ ترسەکە ئەدرینالینی زیاتر دەڕێژێت — بەڵام شەپۆلەکە ناتوانێت بەردەوام بەرز بێتەوە.|مقاومة الأعراض تزيد التوتر — لكن الموجة لا تستطيع الصعود للأبد.|Fighting it adds fuel — yet adrenaline always peaks and starts falling.',
    'قاچ جێگیرکردن + هەناسەدانەوەی درێژی ٦ چرکەیی سیستەمی هێورکەرەوە چالاک دەکات.|تثبيت القدمين وزفير لـ ٦ ثوانٍ يفعّلان مكابح التهدئة الطبيعية.|Planting your feet and exhaling for 6 seconds activates your natural brake.'
  ]},
  {id:'depression',visual:'sunrise',palette:['#162635','#2a5163','#f4c078'],name:'بازنەی خەمۆکی و جووڵە|دورة الاكتئاب والتفعيل|Depression & Action',steps:[
    'لە خەمۆکیدا وزە دادەبەزێت و حەزی دەرچوون نامێنێت، ئەمەش گۆشەگیری زیاد دەکات.|في الاكتئاب تقل الطاقة فتتوقف الأنشطة، مما يزيد الإحباط.|Low energy leads to pulling back, which deepens low mood further.',
    'چاوەڕوانی «کەی حەزم لێ بێت» بازنەکە درێژ دەکاتەوە.|انتظار «الشعور بالرغبة أولاً» يُبقي الدائرة مغلقة.|Waiting to feel motivated first keeps the loop locked.',
    'یەک هەنگاوی ٢ خولەکیی نەرم (کردار پێش هاندەر) وزە بە هێواشی دەگەڕێنێتەوە.|خطوة صغيرة من دقيقتين (الفعل قبل الحافز) تعيد شرارة الطاقة تدريجياً.|One tiny 2-minute action restarts dopamine and momentum afterward.'
  ]},
  {id:'adhd',visual:'neural',palette:['#0c1b33','#1c3b63','#6ce5e8'],name:'ADHD و کوێریی کات|ADHD وعمى الوقت|ADHD & Time Blindness',steps:[
    'مێشکی ADHD کات بە دوو شت دەبینێت: «ئێستا» و «دواتر» — نەک تەمبەڵی.|يرى دماغ ADHD الوقت كخانتين فقط: «الآن» أو «لاحقاً» — وليس كسلاً.|ADHD brains experience time as “Now” vs. “Not Now” — never laziness.',
    'کارە گەورەکان بێ سنوور مێشک قوفڵ دەکەن.|المهام الكبيرة غير المقسّمة تسبب شللاً في البدء.|Unstructured big tasks trigger starting paralysis.',
    'تایمەری بینراوی ١٠ خولەکی + تەنها ٣ کاری سەرەکی سەرنج و دەستپێک ئازاد دەکات.|مؤقت مرئي لـ ١٠ دقائق مع ٣ أولويات فقط يفتح باب الإنجاز.|A visible 10-minute timer + 3 daily priorities unlocks calm focus.'
  ]}
];

function renderExplain(j=0){
  stopAll();layout();
  const guide=GUIDES[j]||GUIDES[0];
  let k=0,visTime=0;
  $('coverBox').innerHTML='<div class="pod-cinema"><canvas id="exCanvas" width="1280" height="720" aria-hidden="true"></canvas></div>';
  $('side').innerHTML='<div class="pod-filters" id="exTabs"></div><div class="read"><small id="exPg"></small><p id="exCap" role="status"></p></div><div class="row" id="exActs"></div><a class="source" href="'+resolveActionHref('ckb-'+guide.id+'.html')+'">'+t('خوێندنەوەی ڕێبەری تەواو ←|اقرأ الدليل الكامل ←|Read full topic guide →')+'</a>';
  GUIDES.forEach((g,h)=>{const b=mkBtn(t(g.name),()=>renderExplain(h));b.setAttribute('aria-pressed',String(j===h));$('exTabs').append(b)});

  const draw=()=>{
    $('exPg').textContent=digits(k+1)+' / '+digits(guide.steps.length);
    $('exCap').textContent=t(guide.steps[k]);
  };
  $('exActs').append(
    mkBtn(t('پێشوو|السابق|Previous'),()=>{k=(k+guide.steps.length-1)%guide.steps.length;audioEng.playChime(440);draw()}),
    mkBtn(t('دواتر|التالي|Next'),()=>{k=(k+1)%guide.steps.length;audioEng.playChime(528+k*44);draw()},'go')
  );
  draw();

  const canvas=$('exCanvas');
  function tick(){
    rafId=requestAnimationFrame(tick);
    if(document.hidden)return;
    visTime+=0.016;
    videoEng.renderFrame(canvas,{
      theme:guide.visual,palette:guide.palette,time:visTime,
      progress:(k+1)/guide.steps.length,playing:true,captionsOn:true,isRtl:n!==2,
      badge:'🎞 '+t('ڕوونکردنەوەی ڤیدیۆیی · هەنگاوی |شرح مرئي · خطوة |Visual Guide · Step ')+digits(k+1)+' / '+digits(guide.steps.length),
      title:t(guide.name),sceneTitle:t('تێگەیشتن بە چاو|فهم بصري|Visual Breakdown'),
      caption1:t(guide.steps[k]),caption2:'',reduced:reducedMotion
    });
  }
  rafId=requestAnimationFrame(tick);
}

/* ==================== Legacy Game Hash Redirect ==================== */
function renderMoved(){
  stopAll();
  studio.innerHTML='<div class="arc-banner"><h2>🎮 '+t('یارییە سادە کۆنەکان گۆڕدران بە یاریگەی ٣ ڕەهەندی|تم استبدال الألعاب البسيطة بألعاب العقل ثلاثية الأبعاد|Simple games have been upgraded to the 3D Arena')+'</h2><p>'+t('ئێستا هەشت یاریی 3D بۆ سەرنج و بیرەوەری هەیە، لەگەڵ کۆشکی بیرەوەری.|ثماني ألعاب ثلاثية الأبعاد للتركيز والذاكرة، إضافة إلى قصر الذاكرة.|Eight 3D games for focus and memory, plus the Memory Palace. They work offline.')+'</p><a href="arena.html?lang='+curLang+'#daily">'+t('کردنەوەی یاریگەی ٣ ڕەهەندی ←|افتح ألعاب 3D ←|Open 3D Mind Arena →')+'</a></div>';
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
  else if(h==='storiesAudio'){tabKey='podcast';epIdx=0}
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
