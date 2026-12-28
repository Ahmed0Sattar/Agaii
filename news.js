// Agaii Everyday Psychology & Psychiatry Newsroom
// Features:
// 1. Rotating daily Lead Brief + 18 trilingual clinical briefings (Sorani Kurdish, Arabic, English)
// 2. Live Peer-Reviewed Research Wire (offline news-feed.json + 1-tap real-time Europe PMC / PubMed sync)
// 3. Evidence Strength Meter (Tiers 1–4) + Strong Evidence Only filter + Evidence Pyramid Decoder
// 4. Built-in Audio News Briefing (Web Speech API + soft Web Audio news chime)
// 5. Native <details> Headline vs. Reality Myth-Checks (searchable via Ctrl+F)
// 6. 1-Tap 1080x1920 Vertical Story PNG Export + WhatsApp Share + Opt-in Reading List
(()=>{
'use strict';

const $=id=>document.getElementById(id);
const root=document.documentElement;
const LANGS=['ckb','ar','en'];
const STORE_KEY='agaii.news.v1';
const BRIEFS=Array.isArray(window.AGAII_NEWS_BRIEFS)?window.AGAII_NEWS_BRIEFS:[];

const params=new URLSearchParams(location.search);
let langIdx=Math.max(0,LANGS.indexOf((params.get('lang')||'ckb').toLowerCase()));
const curLang=()=>LANGS[langIdx];
const t=s=>String(s||'').split('|')[langIdx]||String(s||'').split('|')[0]||'';
const pickObj=o=>typeof o==='string'?t(o):(o?.[curLang()]||o?.en||o?.ckb||o?.ar||'');
const digits=n=>langIdx===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const dayNum=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const editionNum=()=>Math.max(1,dayNum()-Math.floor(Date.UTC(2026,0,1)/864e5)+1);

try{
  const p=localStorage.getItem('agaii-theme');
  if(p&&['midnight','dark','ocean','forest'].includes(p))root.dataset.palette=p;
  else if(matchMedia('(prefers-color-scheme:dark)').matches)root.dataset.palette='dark';
}catch{}

// Strict opt-in reading list state (zero auto-writes to localStorage)
let keep=false;
let savedIds=new Set();
try{
  const raw=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
  if(raw&&typeof raw==='object'&&Array.isArray(raw.saved)){
    keep=true;
    savedIds=new Set(raw.saved.filter(x=>typeof x==='string'));
  }
}catch{}
function persistSaved(){
  try{
    if(keep)localStorage.setItem(STORE_KEY,JSON.stringify({saved:[...savedIds]}));
    else localStorage.removeItem(STORE_KEY);
  }catch{}
}

const CATS=[
  {id:'all',lbl:'هەموو|الكل|All'},
  {id:'psychiatry',lbl:'💊 دەروونپزیشکی و دەرمان|💊 الطب النفسي والأدوية|💊 Psychiatry & Meds'},
  {id:'therapy',lbl:'🧠 چارەسەری CBT|🧠 العلاج النفسي وCBT|🧠 CBT & Therapy'},
  {id:'sleep',lbl:'🌙 خەو و کاتژمێری بایۆلۆژی|🌙 النوم والساعة البيولوجية|🌙 Sleep & Circadian'},
  {id:'anxiety',lbl:'🌊 نیگەرانی و فشار|🌊 القلق والتوتر|🌊 Anxiety & Stress'},
  {id:'brain',lbl:'⚡ مێشک و زانستی دەمار|⚡ الدماغ والأعصاب|⚡ Neuroscience'},
  {id:'youth',lbl:'💬 خێزان، پەیوەندی و خوێندن|💬 الأسرة والعلاقات والدراسة|💬 Youth & Relationships'},
  {id:'saved',lbl:'🔖 پاشەکەوتکراوەکان|🔖 المحفوظات|🔖 Saved'}
];

const TIER_META={
  1:{cls:'tier1',lbl:'🟢 ئاستی ١ · مێتا-ئەنالیسیز / ڕێنمایی|🟢 مستوى ١ · تحليل شمولي / إرشاد|🟢 Tier 1 · Meta-Analysis / Guideline'},
  2:{cls:'tier2',lbl:'🔵 ئاستی ٢ · تاقیکردنەوەی کۆنترۆڵکراو|🔵 مستوى ٢ · تجربة عشوائية محكومة|🔵 Tier 2 · Randomized Trial'},
  3:{cls:'tier3',lbl:'🟠 ئاستی ٣ · لێکۆڵینەوەی کلینیکی / مێشک|🟠 مستوى ٣ · دراسة سريرية / دماغية|🟠 Tier 3 · Clinical / Neuro Study'},
  4:{cls:'tier4',lbl:'🟡 ئاستی ٤ · ڕاپۆرتی زانستیی سەرەتایی|🟡 مستوى ٤ · تقرير علمي أولي|🟡 Tier 4 · Emerging Report'}
};

let activeCat='all';
let strongOnly=false;
let searchQuery='';
let wireData={updatedAt:'',sources:[],items:[]};
let liveSyncing=false;

// Deterministic daily ordering so today's Lead Brief and top picks rotate every midnight
function orderedBriefs(){
  if(!BRIEFS.length)return [];
  const shift=dayNum()%BRIEFS.length;
  return [...BRIEFS.slice(shift),...BRIEFS.slice(0,shift)];
}

function toolHref(page){
  if(!page)return './';
  const [base,hash]=page.split('#');
  let target=base;
  if(base.startsWith('ckb-')||base.startsWith('ar-')||base.startsWith('en-')){
    target=curLang()+'-'+base.replace(/^(ckb|ar|en)-/,'');
  }else if(base==='media.html'){
    target=['media.html','ar-media.html','en-media.html'][langIdx];
  }
  const hasLang=target.startsWith(curLang()+'-')||target.endsWith('media.html');
  return target+(hasLang?'':'?lang='+curLang())+(hash?'#'+hash:'');
}

function formatDate(iso){
  try{
    const d=iso?new Date(iso+(iso.length===10?'T12:00:00Z':'')):new Date();
    const loc=langIdx===2?'en-GB':langIdx===1?'ar-IQ':'ckb-IQ';
    return new Intl.DateTimeFormat(loc,{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(d);
  }catch{
    return new Date().toISOString().slice(0,10);
  }
}

function setStatus(msg){
  const el=$('nwStatus');
  if(el)el.textContent=msg;
}

// Soft Web Audio chime for audio briefing transitions
let audioCtx=null;
function playChime(){
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!audioCtx)audioCtx=new Ctx();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const now=audioCtx.currentTime,osc=audioCtx.createOscillator(),g=audioCtx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(528,now);osc.frequency.exponentialRampToValueAtTime(660,now+.22);
    g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.07,now+.03);g.gain.exponentialRampToValueAtTime(.001,now+.35);
    osc.connect(g);g.connect(audioCtx.destination);
    osc.start(now);osc.stop(now+.38);
  }catch{}
}

// Built-in Audio News Briefing Engine (Web Speech API)
const RATES=[0.85,1,1.25];
let rateIdx=1,audioQueue=[],audioIdx=0,audioPlaying=false,audioPaused=false;

function stopAudio(){
  audioPlaying=false;audioPaused=false;
  try{window.speechSynthesis?.cancel()}catch{}
  $('nwAudioBar').hidden=true;
  $('nwAudioBar').classList.remove('paused');
}
function speakCurrent(){
  if(!audioPlaying||audioIdx>=audioQueue.length){stopAudio();return}
  const item=audioQueue[audioIdx];
  $('nwAudioBar').hidden=false;
  $('nwAudioBar').classList.toggle('paused',audioPaused);
  $('nwAudioTitle').textContent=t(item.title);
  $('nwAudioMeta').textContent=t('هەواڵی |خبر |Story ')+digits(audioIdx+1)+' / '+digits(audioQueue.length)+' · '+item.source;
  $('nwAudioPlay').textContent=audioPaused?t('▶ بەردەوامبوون|▶ متابعة|▶ Resume'):t('⏸ وەستان|⏸ إيقاف مؤقت|⏸ Pause');
  $('nwAudioNext').textContent=t('⏭ هەواڵی دواتر|⏭ الخبر التالي|⏭ Next');
  $('nwAudioRate').textContent=RATES[rateIdx]+'×';

  if(!('speechSynthesis' in window)){
    setStatus(t('ئەم وێبگەڕە خوێندنەوەی دەنگی نییە — دەتوانیت کورتەی ٦٠ چرکەیی بخوێنیتەوە.|هذا المتصفح لا يدعم القراءة الصوتية.|Speech synthesis is not available in this browser.'));
    return;
  }
  try{window.speechSynthesis.cancel()}catch{}
  playChime();
  const text=t(item.title)+'. '+t(item.found)+' '+t(item.apply);
  const u=new SpeechSynthesisUtterance(text);
  u.lang=langIdx===2?'en-US':langIdx===1?'ar-SA':'ckb';
  u.rate=RATES[rateIdx];
  u.onend=()=>{
    if(audioPlaying&&!audioPaused){
      audioIdx++;
      if(audioIdx<audioQueue.length)speakCurrent();
      else stopAudio();
    }
  };
  u.onerror=()=>{};
  try{window.speechSynthesis.speak(u)}catch{}
}

function startAudioBriefing(){
  audioQueue=orderedBriefs().slice(0,5);
  audioIdx=0;audioPlaying=true;audioPaused=false;
  speakCurrent();
}

// 1-Tap 1080x1920 Vertical News Story PNG Exporter
function wrapCanvasText(ctx,text,maxW,maxLines){
  const words=String(text||'').split(/\s+/);
  const lines=[];let cur='';
  for(const w of words){
    const test=cur?cur+' '+w:w;
    if(ctx.measureText(test).width>maxW&&cur){
      lines.push(cur);cur=w;
      if(lines.length>=maxLines)break;
    }else cur=test;
  }
  if(cur&&lines.length<maxLines)lines.push(cur);
  return lines;
}

async function exportStoryPng(item){
  try{
    const c=document.createElement('canvas');c.width=1080;c.height=1920;
    const ctx=c.getContext('2d');
    const isRtl=langIdx!==2;
    const g=ctx.createLinearGradient(0,0,1080,1920);
    g.addColorStop(0,'#062c31');g.addColorStop(.55,'#0b4c54');g.addColorStop(1,'#14212a');
    ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);

    // Subtle geometric accent circles
    ctx.fillStyle='rgba(78,200,212,0.12)';
    ctx.beginPath();ctx.arc(920,240,260,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(242,180,99,0.10)';
    ctx.beginPath();ctx.arc(160,1640,300,0,Math.PI*2);ctx.fill();

    // Card frame
    ctx.fillStyle='rgba(255,255,255,0.08)';
    ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(76,170,928,1540,48);ctx.fill();ctx.stroke();

    ctx.direction=isRtl?'rtl':'ltr';
    ctx.textAlign=isRtl?'right':'left';
    const x=isRtl?930:150,maxW=780;

    // Header badge
    ctx.fillStyle='#f2b463';
    ctx.font='700 32px Agaii,system-ui,sans-serif';
    ctx.fillText('📰 '+t('هەواڵی ڕۆژانەی دەروونناسی · ئاگایی|أخبار علم النفس اليومية · ئاگایی|DAILY PSYCHOLOGY BRIEF · AGAII'),x,275);

    // Evidence tier pill
    const tier=TIER_META[item.tier||2]||TIER_META[2];
    ctx.fillStyle='#8ef0d0';
    ctx.font='700 28px Agaii,system-ui,sans-serif';
    ctx.fillText(t(tier.lbl),x,335);

    // Headline
    ctx.fillStyle='#ffffff';
    ctx.font='700 54px Agaii,system-ui,sans-serif';
    const hLines=wrapCanvasText(ctx,t(item.title),maxW,4);
    let y=445;
    hLines.forEach(ln=>{ctx.fillText(ln,x,y);y+=76});

    // Divider
    y+=24;
    ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(150,y,780,3);
    y+=68;

    // Finding block
    ctx.fillStyle='#7ce2ec';
    ctx.font='700 30px Agaii,system-ui,sans-serif';
    ctx.fillText('🔬 '+t('توێژینەوەکە چی دۆزییەوە؟|ماذا وجد الباحثون؟|WHAT RESEARCHERS FOUND'),x,y);
    y+=54;
    ctx.fillStyle='#eaf6f8';
    ctx.font='400 34px Agaii,system-ui,sans-serif';
    wrapCanvasText(ctx,t(item.found),maxW,5).forEach(ln=>{ctx.fillText(ln,x,y);y+=50});

    y+=44;
    // Daily takeaway block
    ctx.fillStyle='#f2b463';
    ctx.font='700 30px Agaii,system-ui,sans-serif';
    ctx.fillText('✨ '+t('چۆن ئەمڕۆ بەکاری بهێنیت؟|كيف تطبّقه اليوم؟|EVERYDAY TAKEAWAY'),x,y);
    y+=54;
    ctx.fillStyle='#ffffff';
    ctx.font='400 34px Agaii,system-ui,sans-serif';
    wrapCanvasText(ctx,t(item.apply),maxW,4).forEach(ln=>{ctx.fillText(ln,x,y);y+=50});

    // Source & Footer
    ctx.fillStyle='rgba(255,255,255,0.75)';
    ctx.font='400 26px Agaii,system-ui,sans-serif';
    ctx.fillText(t('سەرچاوە: |المصدر: |Source: ')+item.source,x,1625);

    ctx.textAlign='center';
    ctx.fillStyle='#ffffff';
    ctx.font='700 32px Agaii,system-ui,sans-serif';
    ctx.fillText('ئاگایی · Agaii  |  ahmed0sattar.github.io/Agaii',540,1800);

    const blob=await new Promise(res=>c.toBlob(res,'image/png'));
    const file=new File([blob],'agaii-news-'+item.id+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{
        await navigator.share({files:[file],title:t(item.title)});
        setStatus(t('✓ ستۆریی هەواڵەکە هاوبەش کرا.|✓ تمت مشاركة بطاقة الخبر.|✓ News Story card shared.'));
        return;
      }catch{}
    }
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),4000);
    setStatus(t('✓ وێنەی ستۆریی هەواڵ (1080×1920) داگیرا!|✓ تم تحميل صورة ستوري الخبر (1080×1920)!|✓ News Story PNG (1080×1920) downloaded!'));
  }catch{
    setStatus(t('نەتوانرا وێنەکە دروست بکرێت.|تعذّر إنشاء الصورة.|Could not generate Story PNG.'));
  }
}

async function shareWhatsAppText(item){
  const u=new URL(location.pathname,location.href);
  u.searchParams.set('lang',curLang());
  u.hash=item.id;
  const msg=[
    '📰 '+t(item.title),
    '',
    '🔬 '+t(item.found),
    '✨ '+t(item.apply),
    '',
    t('سەرچاوە: |المصدر: |Source: ')+item.source,
    u.href
  ].join('\n');
  try{
    if(navigator.clipboard?.writeText){
      await navigator.clipboard.writeText(msg);
      setStatus(t('✓ دەقی هەواڵەکە کۆپی کرا بۆ واتساپ!|✓ تم نسخ الخبر لواتساب!|✓ News brief copied for WhatsApp!'));
      return;
    }
  }catch{}
  setStatus(t('دەقەکە ئامادەیە.|النص جاهز.|Ready to share.'));
}

function toggleSave(id){
  if(savedIds.has(id))savedIds.delete(id);
  else savedIds.add(id);
  if(keep)persistSaved();
  renderAll();
  setStatus(savedIds.has(id)
    ?t('🔖 هەواڵەکە لە لیستی خوێندنەوەدا هەڵگیرا.|🔖 تم حفظ الخبر في قائمة القراءة.|🔖 Saved to your reading list.')
    :t('لە لیستی خوێندنەوە لابرا.|تمت الإزالة من قائمة القراءة.|Removed from reading list.'));
}

function catLabel(catId){
  const found=CATS.find(c=>c.id===catId);
  return found?t(found.lbl):catId;
}

function buildLead(lead){
  const wrap=$('nwLeadWrap');
  wrap.replaceChildren();
  if(!lead)return;
  const tier=TIER_META[lead.tier||2]||TIER_META[2];
  const isSaved=savedIds.has(lead.id);

  const art=document.createElement('article');
  art.className='nw-lead';art.id=lead.id;
  art.innerHTML=`
    <div class="nw-badges">
      <span class="nw-badge leadTag">⭐ ${t('هەواڵی سەرەکیی ئەمڕۆ|خبر اليوم الرئيسي|Today’s Lead Brief')}</span>
      <span class="nw-badge">${catLabel(lead.cat)}</span>
      <span class="nw-badge ${tier.cls}">${t(tier.lbl)}</span>
      <span class="nw-badge">⏱ ${digits(lead.readMin||2)} ${t('خولەک|دقائق|min')}</span>
    </div>
    <h2 id="nwLeadHeading">${t(lead.title)}</h2>
    <p class="nw-deck">${t(lead.deck)}</p>
    <div class="nw-summary">
      <div class="nw-sum-box">
        <b>🔬 ${t('١ · توێژینەوەکە چی دۆزییەوە؟|١ · ماذا وجد الباحثون؟|1 · What they found')}</b>
        <p>${t(lead.found)}</p>
      </div>
      <div class="nw-sum-box">
        <b>✨ ${t('٢ · بۆ ژیانی ڕۆژانەت چی دەگەیەنێت؟|٢ · ماذا يعني ليومك؟|2 · Everyday takeaway')}</b>
        <p>${t(lead.apply)}</p>
      </div>
      <div class="nw-sum-box caveat">
        <b>⚠️ ${t('٣ · سنوور و تێبینیی زانستی|٣ · ملاحظة سريرية وحدود الدراسة|3 · Clinical caveat')}</b>
        <p>${t(lead.limit)}</p>
      </div>
    </div>
    <details class="nw-myth">
      <summary>⚖️ ${t('سەردێڕی سۆشیاڵ میدیا vs ڕاستیی زانستی|ما يُقال في السوشيال ميديا مقابل العلم|Headline vs. Reality (Myth-Check)')}</summary>
      <div class="nw-myth-grid">
        <div class="nw-myth-col claim"><b>❌ ${t('قسەی باو|الشائع|Common claim')}</b>${t(lead.myth)}</div>
        <div class="nw-myth-col reality"><b>✓ ${t('بەڵگەی زانستی|الواقع العلمي|What science shows')}</b>${t(lead.fact)}</div>
      </div>
    </details>
  `;

  const row=document.createElement('div');row.className='nw-act-row';
  const left=document.createElement('div');left.className='nw-act-left';
  const toolA=document.createElement('a');toolA.className='nw-act-btn tool';toolA.href=toolHref(lead.tool);
  toolA.textContent='🧭 '+t(lead.toolLabel)+(langIdx===2?' →':' ←');
  const srcA=document.createElement('a');srcA.className='nw-source-link';srcA.href=lead.sourceUrl;srcA.target='_blank';srcA.rel='noopener noreferrer';
  srcA.textContent='↗ '+lead.source;
  left.append(toolA,srcA);

  const right=document.createElement('div');right.className='nw-act-right';
  const saveBtn=document.createElement('button');saveBtn.type='button';saveBtn.className='nw-act-btn';
  saveBtn.setAttribute('aria-pressed',String(isSaved));
  saveBtn.textContent=isSaved?t('🔖 پاشەکەوتکراوە|🔖 محفوظ|🔖 Saved'):t('🔖 پاشەکەوت|🔖 حفظ|🔖 Save');
  saveBtn.onclick=()=>toggleSave(lead.id);

  const copyBtn=document.createElement('button');copyBtn.type='button';copyBtn.className='nw-act-btn';
  copyBtn.textContent='💬 '+t('واتساپ|واتساب|WhatsApp');
  copyBtn.onclick=()=>shareWhatsAppText(lead);

  const pngBtn=document.createElement('button');pngBtn.type='button';pngBtn.className='nw-act-btn';
  pngBtn.textContent='📸 '+t('ستۆری PNG|ستوري PNG|Story PNG');
  pngBtn.onclick=()=>exportStoryPng(lead);

  right.append(saveBtn,copyBtn,pngBtn);
  row.append(left,right);
  art.append(row);
  wrap.append(art);
}

function matchesFilters(item,isWire){
  if(activeCat==='saved'){
    if(!savedIds.has(item.id))return false;
  }else if(activeCat!=='all'&&item.cat!==activeCat){
    return false;
  }
  if(strongOnly&&(item.tier||3)>2)return false;
  if(searchQuery){
    const q=searchQuery.toLowerCase();
    const hay=isWire
      ?[pickObj(item.title),pickObj(item.summary),item.source,item.studyType].join(' ').toLowerCase()
      :[item.title,item.deck,item.found,item.apply,item.source].join(' ').toLowerCase();
    if(!hay.includes(q))return false;
  }
  return true;
}

function renderDesk(){
  const list=orderedBriefs();
  const lead=list[0];
  buildLead(lead);

  const rest=list.slice(1).filter(it=>matchesFilters(it,false));
  const includeLeadInFiltered=(activeCat!=='all'||strongOnly||!!searchQuery)&&lead&&matchesFilters(lead,false);
  const shown=includeLeadInFiltered?[lead,...rest]:rest;

  $('nwDeskTitle').textContent=t('کورتە هەواڵە زانستییەکان|موجزات علم النفس والطب النفسي|Everyday Clinical Briefings');
  $('nwDeskCount').textContent=digits(shown.length)+' '+t('بابەت|مقال|briefings');

  const grid=$('nwGrid');
  grid.replaceChildren();
  if(!shown.length){
    const emp=document.createElement('div');emp.className='nw-empty';
    emp.textContent=activeCat==='saved'
      ?t('هێشتا هیچ هەواڵێکت پاشەکەوت نەکردووە — دوگمەی 🔖 لەسەر هەر هەواڵێک دابگرە.|لم تحفظ أي خبر بعد — اضغط 🔖 على أي خبر لحفظه هنا.|No saved stories yet — tap 🔖 on any briefing to build your reading list.')
      :t('هیچ هەواڵێک بەپێی گەڕانەکەت نەدۆزرایەوە.|لا توجد نتائج مطابقة للبحث.|No briefings matched your filter.');
    grid.append(emp);
    return;
  }

  shown.forEach(item=>{
    const tier=TIER_META[item.tier||2]||TIER_META[2];
    const isSaved=savedIds.has(item.id);
    const card=document.createElement('article');
    card.className='nw-card';card.id='card-'+item.id;
    card.innerHTML=`
      <div class="nw-badges">
        <span class="nw-badge">${catLabel(item.cat)}</span>
        <span class="nw-badge ${tier.cls}">${t(tier.lbl)}</span>
      </div>
      <h3>${t(item.title)}</h3>
      <div class="nw-body"><p>${t(item.deck)}</p></div>
      <div class="nw-card-points">
        <div><b>🔬 ${t('دۆزینەوە:|النتيجة:|Finding:')}</b> ${t(item.found)}</div>
        <div><b>✨ ${t('بۆ ئەمڕۆ:|ليومك:|Today:')}</b> ${t(item.apply)}</div>
      </div>
      <details class="nw-myth">
        <summary>⚖️ ${t('ڕاستکردنەوەی باوەڕی هەڵە|توضيح المعلومة الشائعة|Myth vs. Science')}</summary>
        <div class="nw-myth-grid">
          <div class="nw-myth-col claim"><b>❌ ${t('قسەی باو|الشائع|Claim')}</b>${t(item.myth)}</div>
          <div class="nw-myth-col reality"><b>✓ ${t('زانست|العلم|Science')}</b>${t(item.fact)}</div>
        </div>
      </details>
    `;

    const row=document.createElement('div');row.className='nw-act-row';
    const left=document.createElement('div');left.className='nw-act-left';
    const toolA=document.createElement('a');toolA.className='nw-act-btn tool';toolA.href=toolHref(item.tool);
    toolA.textContent=t(item.toolLabel);
    const srcA=document.createElement('a');srcA.className='nw-source-link';srcA.href=item.sourceUrl;srcA.target='_blank';srcA.rel='noopener noreferrer';
    srcA.textContent='↗ '+item.source;
    left.append(toolA,srcA);

    const right=document.createElement('div');right.className='nw-act-right';
    const saveBtn=document.createElement('button');saveBtn.type='button';saveBtn.className='nw-act-btn';
    saveBtn.setAttribute('aria-pressed',String(isSaved));
    saveBtn.setAttribute('aria-label',t('پاشەکەوتکردن|حفظ|Save'));
    saveBtn.textContent=isSaved?'🔖✓':'🔖';
    saveBtn.onclick=()=>toggleSave(item.id);

    const pngBtn=document.createElement('button');pngBtn.type='button';pngBtn.className='nw-act-btn';
    pngBtn.textContent='📸 PNG';
    pngBtn.onclick=()=>exportStoryPng(item);

    right.append(saveBtn,pngBtn);
    row.append(left,right);
    card.append(row);
    grid.append(card);
  });
}

// Headlines come from other sites, so they are shown as plain text only
const plain=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function renderWire(){
  $('nwWireTitle').textContent='🧬 '+t('تۆڕی توێژینەوە جیهانییەکانی دەروونپزیشکی (Live Wire)|شبكة أبحاث الطب النفسي العالمية (مباشر)|Global Psychiatry & Psychology Research Wire');
  $('nwWireSub').textContent=t('ڕۆژانە نوێ دەکرێتەوە لە گۆڤارە باوەڕپێکراوەکانەوە (Lancet Psychiatry · JAMA Psychiatry · WHO · NIMH · Europe PMC).|تُحدّث يومياً من أرقى الدوريات المحكّمة (Lancet Psychiatry · JAMA Psychiatry · WHO · NIMH · Europe PMC).|Updated daily from peer-reviewed psychiatry & psychology journals (Lancet Psychiatry · JAMA Psychiatry · WHO · NIMH · Europe PMC).');
  $('nwSyncBtn').textContent=liveSyncing
    ?t('⏳ لە نوێکردنەوەدایە…|⏳ جارٍ التحديث…|⏳ Syncing live studies…')
    :t('🔄 هێنانی نوێترین توێژینەوەی ئەمڕۆ|🔄 جلب أحدث الأبحاث الآن|🔄 Fetch Live Studies (Europe PMC)');
  $('nwSyncBtn').disabled=liveSyncing;

  const items=(wireData.items||[]).filter(it=>matchesFilters(it,true));
  $('nwWireMeta').textContent=(wireData.updatedAt
    ?t('دوایین نوێکردنەوە: |آخر تحديث: |Last updated: ')+formatDate(wireData.updatedAt)+' · '
    :'')+digits(items.length)+' '+t('توێژینەوەی هەڵبژێردراو|دراسة محكّمة|research records');

  const list=$('nwWireList');
  list.replaceChildren();
  if(!items.length){
    const emp=document.createElement('div');emp.className='nw-empty';
    emp.textContent=t('هیچ توێژینەوەیەک بەپێی ئەم فلتەرە نییە.|لا توجد دراسات مطابقة لهذا الفلتر.|No wire records matched this filter.');
    list.append(emp);
    return;
  }

  items.slice(0,24).forEach(it=>{
    const tier=TIER_META[it.tier||3]||TIER_META[3];
    const isSaved=savedIds.has(it.id);
    const el=document.createElement('article');
    el.className='nw-wire-item';
    const isEnOnly=!it.title?.[curLang()]&&langIdx!==2;
    el.innerHTML=`
      <div class="nw-wire-top">
        <div class="nw-badges">
          <span class="nw-badge">${catLabel(it.cat)}</span>
          <span class="nw-badge ${tier.cls}">${t(tier.lbl)}</span>
          ${isEnOnly?`<span class="nw-badge">${t('ئینگلیزیی ڕەسەن|النص الأصلي بالإنجليزية|Original EN')}</span>`:''}
        </div>
        <span class="nw-wire-date" dir="ltr">${it.date?plain(it.date)+' · ':''}${plain(it.source)}</span>
      </div>
      <h3 dir="${isEnOnly?'ltr':'auto'}">${plain(pickObj(it.title))}</h3>
      <p dir="${isEnOnly?'ltr':'auto'}">${plain(pickObj(it.summary))}</p>
    `;

    const row=document.createElement('div');row.className='nw-act-row';
    const left=document.createElement('div');left.className='nw-act-left';
    if(/^https:\/\//.test(it.url||'')){
      const ext=document.createElement('a');ext.className='nw-act-btn';ext.href=it.url;ext.target='_blank';ext.rel='noopener noreferrer';
      ext.textContent='↗ '+t('خوێندنەوەی سەرچاوە|قراءة المصدر الأصلي|Read paper / source');
      left.append(ext);
    }
    if(it.tool){
      const tl=document.createElement('a');tl.className='nw-act-btn tool';tl.href=toolHref(it.tool);
      tl.textContent='🧭 '+t('ئامرازی پەیوەندیدار لە ئاگایی|أداة ئاگایی المرتبطة|Open related Agaii tool');
      left.append(tl);
    }
    const saveBtn=document.createElement('button');saveBtn.type='button';saveBtn.className='nw-act-btn';
    saveBtn.setAttribute('aria-pressed',String(isSaved));
    saveBtn.textContent=isSaved?'🔖✓':'🔖';
    saveBtn.onclick=()=>toggleSave(it.id);
    row.append(left,saveBtn);
    el.append(row);
    list.append(el);
  });
}

function renderDecoder(){
  $('nwDecoderTitle').textContent='🔬 '+t('چۆن هەواڵی دەروونناسی بخوێنینەوە و نەکەوینە تەڵەی هەواڵی چەواشەکارانەوە؟ (پێوەری بەڵگە)|كيف تقرأ أخبار الطب النفسي وتميّز العلم الحقيقي عن العناوين المضللة؟|How to Read Psychiatry News Without Falling for Clickbait (Evidence Pyramid)');
  const tiers=[
    ['🟢 '+t('ئاستی ١ · بەهێزترین بەڵگە|مستوى ١ · أقوى دليل|Tier 1 · Strongest Evidence'),t('مێتا-ئەنالیسیز، پێداچوونەوەی سیستەماتیک و ڕێنماییەکانی WHO و NICE کە دەیان تاقیکردنەوە کۆدەکەنەوە.|تحليلات شمولية وإرشادات سريرية كبرى (WHO / NICE) تجمع نتائج عشرات الدراسات.|Meta-analyses, systematic reviews, and WHO/NICE guidelines synthesizing dozens of studies.')],
    ['🔵 '+t('ئاستی ٢ · تاقیکردنەوەی کۆنترۆڵکراو (RCT)|مستوى ٢ · تجربة عشوائية محكومة|Tier 2 · Randomized Trial (RCT)'),t('بەشداربووان بە هەڕەمەکی دابەش دەکرێن بۆ تاقیکردنەوەی کاریگەریی ڕاستەقینەی چارەسەر یان دەرمان.|توزيع عشوائي للمشاركين لقياس أثر العلاج أو الدواء بدقة وموضوعية.|Random assignment tests whether an intervention truly causes improvement.')],
    ['🟠 '+t('ئاستی ٣ · لێکۆڵینەوەی چاودێری و مێشک|مستوى ٣ · دراسة رصدية / دماغية|Tier 3 · Observational / Brain Study'),t('پەیوەندی نیشان دەدات (بۆ نموونە خەو و بیرەوەری)، بەڵام بە تەنها هەموو هۆکارەکان ناسەلمێنێت.|تكشف ارتباطات مهمة لكنها وحدها لا تثبت دائماً علاقة سبب ونتيجة مطلقة.|Reveals real-world patterns and brain correlations, though correlation alone doesn’t prove causation.')],
    ['🟡 '+t('ئاستی ٤ · توێژینەوەی سەرەتایی|مستوى ٤ · تقرير أولي|Tier 4 · Early / Single Report'),t('بیرۆکەیەکی نوێی سەرنجڕاکێشە کە هێشتا پێویستی بە دووبارەکردنەوە و تاقیکردنەوەی گەورەتر هەیە.|نتائج أولية مشوّقة لكنها تحتاج تكراراً وتجارب أكبر قبل اعتمادها طبياً.|Interesting early findings that need larger replication before changing clinical care.')]
  ];
  const body=$('nwDecoderBody');
  body.replaceChildren();
  tiers.forEach(([h,p])=>{
    const d=document.createElement('div');d.className='nw-tier-card';
    d.innerHTML=`<b>${h}</b><p>${p}</p>`;
    body.append(d);
  });
}

function renderChrome(){
  const l=curLang();
  root.lang=l;root.dir=l==='en'?'ltr':'rtl';
  document.title=t('هەواڵی ڕۆژانەی دەروونناسی و دەروونپزیشکی · Agaii|أخبار علم النفس والطب النفسي اليومية · Agaii|Daily Psychology & Psychiatry News · Agaii');
  $('nwHome').href=['./','ar.html','en.html'][langIdx];
  $('nwBrandText').textContent=t('ئاگایی · Agaii|ئاگایی · Agaii|Agaii · Daily Psych News');
  $('nwEditionPill').textContent='📰 '+t('ژمارەی ڕۆژانە #|العدد اليومي #|Daily Edition #')+digits(editionNum());
  $('nwDate').textContent=formatDate();
  $('nwTitle').textContent=t('هەواڵی ڕۆژانەی دەروونناسی و دەروونپزیشکی|أخبار علم النفس والطب النفسي اليومية|Everyday Psychology & Psychiatry News');
  $('nwSub').textContent=t('کورتەی زانستیی ٦٠ چرکەیی، پێوەری بەڵگەی پزیشکی، ڕاستکردنەوەی باوەڕی هەڵە و تۆڕی توێژینەوە جیهانییەکان — هەموو ڕۆژێک بێ ئاڵۆزی.|موجزات علمية في ٦٠ ثانية، مقياس قوة الدليل، تصحيح الشائعات، وشبكة أبحاث الطب النفسي المحكّمة — كل يوم بوضوح.|60-second clinical summaries, evidence-strength ratings, myth-checks, and a live peer-reviewed psychiatry research wire — updated daily.');
  $('nwAudioBtn').textContent='🎧 '+t('گوێ لە کورتەی ئەمڕۆ بگرە (٥ هەواڵ)|استمع لموجز اليوم (٥ أخبار)|Listen to Today’s Briefing (5 stories)');
  $('nwRemindBtn').textContent='🔔 '+t('ئاگادارکردنەوەی هەواڵی بەیانیان|تذكير بأخبار الصباح|Daily Morning News Alert');

  $('nwSearchLbl').textContent=t('گەڕان لە هەواڵ و توێژینەوەکاندا|ابحث في الأخبار والأبحاث|Search news and research');
  $('nwSearch').placeholder=t('گەڕان (خەو، دەرمان، CBT، ADHD، پانیک…)|ابحث (نوم، دواء، قلق، ADHD، اكتئاب…)|Search (sleep, SSRI, CBT, ADHD, panic…)');
  $('nwStrongOnly').textContent='🔬 '+t('تەنها بەڵگەی بەهێز (ئاستی ١–٢)|أقوى الأدلة فقط (مستوى ١–٢)|Strong Evidence Only (Tier 1–2)');
  $('nwStrongOnly').setAttribute('aria-pressed',String(strongOnly));
  $('nwKeep').checked=keep;
  $('nwKeepText').textContent=t('لیستی هەواڵە پاشەکەوتکراوەکانم لەم وێبگەڕەدا هەڵبگرە|احفظ قائمة أخباري المحفوظة في هذا المتصفح|Save my reading list in this browser');
  $('nwDisclaimer').textContent=t('تێبینیی پزیشکی: ئەم هەواڵانە بۆ هۆشیاریی زانستین و جێگرەوەی دەستنیشانکردنی پزیشکی نین. هەرگیز دەرمانی پزیشکی بەبێ ڕاوێژی پزیشکەکەت مەگۆڕە.|تنبيه طبي: هذه الأخبار للتوعية العلمية ولا تغني عن التشخيص أو استشارة طبيبك النفسي. لا تعدّل دواءك دون استشارة طبية.|Clinical note: Summaries are for evidence-based education and do not replace medical diagnosis. Never change prescribed psychiatric medication without consulting your doctor.');

  document.querySelectorAll('.nw-langs button').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.lang===l));
  });

  const cats=$('nwCats');
  cats.replaceChildren();
  CATS.forEach(c=>{
    const b=document.createElement('button');b.type='button';
    const extra=c.id==='saved'&&savedIds.size?' ('+digits(savedIds.size)+')':'';
    b.textContent=t(c.lbl)+extra;
    b.setAttribute('aria-pressed',String(activeCat===c.id));
    b.onclick=()=>{activeCat=c.id;renderAll()};
    cats.append(b);
  });
}

function renderAll(){
  renderChrome();
  renderDesk();
  renderWire();
  renderDecoder();
  $('nwCare').innerHTML=t('ئەمانە زانیاریی گشتین، نەک چارەسەر. هێشتا پزیشک پێداچوونەوەی بۆ نەکردووە. لەبەر هەواڵێک دەرمانەکەت مەگۆڕە و ڕایمەگرە. ئەگەر بیر لە مردن یان زیانگەیاندن بە خۆت دەکەیتەوە، ئێستا پەیوەندی بکە: کوردستان <a href="tel:122">١٢٢</a>، شوێنەکانی تری عێراق <a href="tel:911">٩١١</a>.|هذه معلومات عامة وليست علاجاً، ولم يراجعها طبيب بعد. لا تغيّر دواءك ولا توقفه بسبب خبر. إن كنت تفكر في الموت أو إيذاء نفسك فاتصل الآن: كوردستان <a href="tel:122">١٢٢</a>، باقي العراق <a href="tel:911">٩١١</a>.|This is general information, not treatment, and no doctor has reviewed it yet. Don’t change or stop a medicine because of a news story. If you’re thinking about death or hurting yourself, call now: Kurdistan <a href="tel:122">122</a>, rest of Iraq <a href="tel:911">911</a>.');
}

// Load bundled/daily-updated news-feed.json
async function loadBundledFeed(){
  try{
    const res=await fetch('./news-feed.json',{cache:'no-cache'});
    if(res.ok){
      const data=await res.json();
      if(data&&Array.isArray(data.items)){
        wireData=data;
        renderWire();
      }
    }
  }catch{}
}

// 1-Tap Browser Live Sync against Europe PMC CORS API (zero backend needed!)
async function syncLiveEuropePMC(){
  if(liveSyncing)return;
  liveSyncing=true;renderWire();
  try{
    const q='(JOURNAL:"Lancet Psychiatry" OR JOURNAL:"JAMA Psychiatry" OR JOURNAL:"World Psychiatry" OR JOURNAL:"Nat Ment Health" OR JOURNAL:"Am J Psychiatry" OR JOURNAL:"Sleep") AND SRC:MED';
    // Same rule as scripts/fetch-news.mjs
    const SKIP=/^(correction|corrigendum|erratum|retraction|expression of concern|reply|editorial|comment|authors?['’] reply|in memoriam|obituary|issue information|table of contents)|[-–—:]\s*(authors?['’] )?reply$|\b(suicid\w*|self-?harm\w*|self-?injur\w*|overdos\w*|euthanasia|assisted dying|paraquat|pesticide\w*|poison\w*|lethal\w*|hanging|firearm\w*|abortion\w*|homicid\w*|rape|sexual (abuse|assault|violence)|anorexi\w*|bulimi\w*)\b/i;
    const url='https://www.ebi.ac.uk/europepmc/webservices/rest/search?query='+encodeURIComponent(q)+'&resultType=lite&sort=P_PDATE_D%20desc&pageSize=40&format=json';
    const res=await fetch(url,{signal:AbortSignal.timeout(9000)});
    if(!res.ok)throw new Error('HTTP '+res.status);
    const json=await res.json();
    const list=json?.resultList?.result||[];
    const fresh=list.filter(r=>r?.title&&!SKIP.test(r.title)).slice(0,12).map(r=>{
      const title=String(r.title).replace(/<[^>]+>/g,'').replace(/\.$/,'').trim();
      const j=r.journalTitle||'Peer-Reviewed Journal';
      const hay=(title+' '+j).toLowerCase();
      const cat=/sleep|insomnia|circadian/.test(hay)?'sleep':/anxiety|panic|ocd|ptsd|trauma/.test(hay)?'anxiety':/cbt|therap|mindful/.test(hay)?'therapy':/adolesc|child|youth|parent/.test(hay)?'youth':/brain|neuro|adhd|autism|memory/.test(hay)?'brain':'psychiatry';
      const tool=cat==='sleep'?'night.html':cat==='anxiety'?'thought.html':cat==='therapy'?'course.html':cat==='youth'?'study.html':cat==='brain'?'lab.html':'visit.html';
      const tier=/meta-analysis|systematic review|guideline/.test(hay)?1:/randomized|randomised|trial/.test(hay)?2:3;
      return {
        id:'live-'+(r.pmid||r.id),
        date:String(r.firstPublicationDate||r.pubYear||'').slice(0,10),
        cat,tier,
        studyType:tier===1?'Meta-Analysis / Guideline':tier===2?'Randomized Trial':'Peer-Reviewed Study',
        source:j,
        url:r.doi?'https://doi.org/'+encodeURIComponent(r.doi):'https://europepmc.org/article/'+(r.source||'MED')+'/'+r.id,
        tool,
        title:{en:title},
        summary:{en:'Live peer-reviewed publication from '+j+(r.authorString?' ('+String(r.authorString).split(',')[0]+' et al.)':'')+'.'},
        live:true
      };
    });
    if(fresh.length){
      const existing=wireData.items||[];
      const seen=new Set();
      const merged=[];
      for(const it of [...fresh,...existing]){
        const k=(pickObj(it.title)||it.id).toLowerCase().slice(0,56);
        if(seen.has(k))continue;seen.add(k);merged.push(it);
      }
      wireData={updatedAt:new Date().toISOString(),sources:['Europe PMC Live'],items:merged.slice(0,30)};
      setStatus(t('✓ نوێترین توێژینەوەکانی ئەمڕۆ لە Europe PMC هێنران!|✓ تم جلب أحدث الأبحاث المحكّمة اليوم من Europe PMC!|✓ Synced fresh peer-reviewed studies from Europe PMC!'));
    }
  }catch{
    setStatus(t('بۆ نوێکردنەوەی ڕاستەوخۆ ئینتەرنێت پێویستە — تۆڕی پاشەکەوتکراوی ئاگایی بەردەستە.|التحديث المباشر يحتاج إنترنت — الأبحاث المحفوظة متاحة الآن بلا إنترنت.|Offline or network blocked — showing cached daily research wire.'));
  }finally{
    liveSyncing=false;renderWire();
  }
}

// Event Wiring
document.querySelectorAll('.nw-langs button').forEach(b=>{
  b.onclick=()=>{
    stopAudio();
    langIdx=LANGS.indexOf(b.dataset.lang);
    const u=new URL(location.href);u.searchParams.set('lang',curLang());
    history.replaceState(null,'',u.pathname+u.search+u.hash);
    renderAll();
  };
});
$('nwSearch').oninput=e=>{searchQuery=e.target.value.trim();renderDesk();renderWire()};
$('nwStrongOnly').onclick=()=>{strongOnly=!strongOnly;renderAll()};
$('nwKeep').onchange=e=>{keep=e.target.checked;persistSaved()};
$('nwSyncBtn').onclick=syncLiveEuropePMC;
$('nwAudioBtn').onclick=startAudioBriefing;
$('nwRemindBtn').onclick=()=>window.agaiiRemindCenter?.open({lang:curLang()});
$('nwAudioPlay').onclick=()=>{
  if(!audioPlaying)return;
  audioPaused=!audioPaused;
  try{if(audioPaused)window.speechSynthesis?.pause();else window.speechSynthesis?.resume()}catch{}
  $('nwAudioBar').classList.toggle('paused',audioPaused);
  $('nwAudioPlay').textContent=audioPaused?t('▶ بەردەوامبوون|▶ متابعة|▶ Resume'):t('⏸ وەستان|⏸ إيقاف مؤقت|⏸ Pause');
};
$('nwAudioNext').onclick=()=>{audioIdx=(audioIdx+1)%Math.max(1,audioQueue.length);audioPaused=false;speakCurrent()};
$('nwAudioRate').onclick=()=>{rateIdx=(rateIdx+1)%RATES.length;if(audioPlaying&&!audioPaused)speakCurrent();else $('nwAudioRate').textContent=RATES[rateIdx]+'×'};
$('nwAudioStop').onclick=stopAudio;
window.addEventListener('beforeunload',stopAudio);

renderAll();
loadBundledFeed();
})();
