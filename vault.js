(()=>{
'use strict';
if(window.agaiiVault)return;

const PIN_KEY='agaii.vault.pin.v1';
const UNLOCK_KEY='agaii.vault.unlocked';
const PRIVATE_PAGES=['daily.html','wellness.html','weekly.html','program.html','course.html','panic-course.html','depression-course.html','sleep-course.html','anxiety-course.html','social-course.html','brave.html','worry-journal.html','sleep-diary.html','ocd-course.html','visit.html','night.html','check.html','story.html','thought.html'];
const BACKUP_ALLOW=/^(agaii\.[a-z0-9._-]+|agaii-theme)$/i;
const SKIP_EXPORT=new Set([PIN_KEY]);

const langIdx=()=>{
  const l=(document.documentElement.lang||'ckb').toLowerCase();
  const i=['ckb','ar','en'].indexOf(l);
  return i<0?0:i;
};
const t=s=>s.split('|')[langIdx()];

const lockSvg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const shieldSvg='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 5 3.2 8.2 7 9.5 3.8-1.3 7-4.5 7-9.5V6Z"/><path d="m9.5 12 1.8 1.8 3.5-3.6"/></svg>';

function getPinRecord(){
  try{
    const raw=JSON.parse(localStorage.getItem(PIN_KEY)||'null');
    if(raw&&typeof raw.hash==='string'&&typeof raw.salt==='string')return raw;
  }catch{}
  return null;
}
function isUnlocked(){
  try{return sessionStorage.getItem(UNLOCK_KEY)==='1'}catch{return false}
}
function setUnlocked(v){
  try{if(v)sessionStorage.setItem(UNLOCK_KEY,'1');else sessionStorage.removeItem(UNLOCK_KEY)}catch{}
}

async function hashPin(pin,salt){
  const text=salt+':'+pin+':agaii.v1';
  if(window.crypto&&crypto.subtle){
    const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  // Fallback for non-secure http:// testing contexts
  let h1=0xdeadbeef^text.length,h2=0x41c6ce57^text.length;
  for(let i=0;i<text.length;i++){
    const ch=text.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761);
    h2=Math.imul(h2^ch,1597334677);
  }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return 'fb-'+(h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');
}

function makeSalt(){
  if(window.crypto&&crypto.getRandomValues){
    const a=new Uint8Array(12);crypto.getRandomValues(a);
    return [...a].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  return String(Date.now())+Math.random().toString(16).slice(2);
}

function collectData(){
  const data={};
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(k&&BACKUP_ALLOW.test(k)&&!SKIP_EXPORT.has(k)){
      data[k]=localStorage.getItem(k);
    }
  }
  return data;
}

function summarizeData(data){
  let notes=0,saved=0,week=0,keys=Object.keys(data).length;
  try{notes=(JSON.parse(data['agaii.journal.v1']||'[]')||[]).length}catch{}
  try{saved=(JSON.parse(data['agaii.saved.v1']||'[]')||[]).length}catch{}
  try{week=(JSON.parse(data['agaii.week.v1']||'[]')||[]).length}catch{}
  return {notes,saved,week,keys};
}

function clearPrivateData(includePin=false){
  const toRemove=[];
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(!k)continue;
    if(k==='agaii-theme')continue;
    if(!includePin&&k===PIN_KEY)continue;
    if(BACKUP_ALLOW.test(k))toRemove.push(k);
  }
  toRemove.forEach(k=>localStorage.removeItem(k));
  if(includePin){localStorage.removeItem(PIN_KEY);setUnlocked(false)}
}

/* ---------- Fullscreen PIN Gate (for unlock or setup) ---------- */
function showPinModal({mode='unlock',onDone}){
  const existing=document.getElementById('agaiiPinGate');
  if(existing)existing.remove();

  const gate=document.createElement('div');
  gate.id='agaiiPinGate';
  gate.className='vlt-gate';
  gate.setAttribute('role','dialog');
  gate.setAttribute('aria-modal','true');

  let pin='',firstPin='',step=mode==='setup'?1:0;

  const box=document.createElement('div');
  box.className='vlt-gate-box';
  gate.append(box);

  function render(){
    const title=mode==='unlock'
      ? t('قوفڵی تایبەتمەندیی ئاگایی|قفل خصوصية ئاگایی|Agaii Privacy Lock')
      : step===1
        ? t('کۆدێکی ٤ ژمارەیی دابنێ|اختر رمزاً من ٤ أرقام|Create a 4-digit PIN')
        : t('کۆدەکە دووبارە بنووسەوە|أعد إدخال الرمز للتأكيد|Confirm your 4-digit PIN');
    const sub=mode==='unlock'
      ? t('بۆ کردنەوەی تۆمار و پلانە تایبەتەکانت کۆدە ٤ ژمارەییەکەت بنووسە.|أدخل رمزك المكوّن من ٤ أرقام لفتح يومياتك وخططك الخاصة.|Enter your 4-digit PIN to open your private notes and plans.')
      : step===1
        ? t('ئەم کۆدە پەڕە تایبەتەکانت لەسەر ئەم ئامێرە دەشارێتەوە.|يخفي هذا الرمز صفحاتك الخاصة على هذا الجهاز.|This PIN hides your private pages on this device.'):
          t('هەمان ٤ ژمارە دووبارە دابگرە.|أدخل الأرقام الأربعة نفسها مرة أخرى.|Enter the same 4 digits again.');

    box.innerHTML=
      '<div class="vlt-gate-icon">'+lockSvg+'</div>'+
      '<h2>'+title+'</h2>'+
      '<p>'+sub+'</p>'+
      '<div class="vlt-dots" aria-live="polite">'+[0,1,2,3].map(i=>'<span class="'+(i<pin.length?'on':'')+'"></span>').join('')+'</div>'+
      '<div class="vlt-pad"></div>'+
      '<div class="vlt-status" id="vltGateMsg" role="status"></div>'+
      '<div class="vlt-gate-foot"></div>';

    const pad=box.querySelector('.vlt-pad');
    const keys=['1','2','3','4','5','6','7','8','9','C','0','⌫'];
    keys.forEach(k=>{
      const b=document.createElement('button');
      b.type='button';
      b.className='vlt-key'+(k==='C'||k==='⌫'?' muted':'');
      b.textContent=k==='C'?t('پاک|مسح|Clear'):k;
      b.onclick=()=>press(k);
      pad.append(b);
    });

    const foot=box.querySelector('.vlt-gate-foot');
    if(mode==='setup'){
      const cancel=document.createElement('button');
      cancel.type='button';cancel.className='vlt-link';
      cancel.textContent=t('پاشگەزبوونەوە|إلغاء|Cancel');
      cancel.onclick=()=>{cleanup();onDone?.(false)};
      foot.append(cancel);
    }else{
      const home=document.createElement('button');
      home.type='button';home.className='vlt-link';
      home.textContent=t('بڕۆ بۆ سەرەکی|الصفحة الرئيسية|Go to Home');
      home.onclick=()=>{
        const p=location.pathname.split('/').pop()||'';
        if(PRIVATE_PAGES.includes(p))location.href=['./','ar.html','en.html'][langIdx()];
        else{cleanup();onDone?.(false)}
      };
      const sos=document.createElement('button');
      sos.type='button';sos.className='vlt-link sos';
      sos.textContent=t('ئێستا باش نیم · SOS|لست بخير الآن · SOS|Need calm now · SOS');
      sos.onclick=()=>{if(window.agaiiSOS)window.agaiiSOS.open()};

      const forgot=document.createElement('button');
      forgot.type='button';forgot.className='vlt-link';
      forgot.textContent=t('کۆدەکەم لەبیر چوو|نسيت الرمز|Forgot PIN');
      forgot.onclick=()=>{
        const msg=t(
          'بۆ لابردنی قوفڵەکە، هەموو تۆمار و پلانە تایبەتە پاشەکەوتکراوەکان دەسڕێنەوە تا کەس نەتوانێت بیانخوێنێتەوە. دڵنیایت؟|لإزالة القفل سيتم مسح جميع اليوميات والخطط الخاصة المحفوظة لحماية خصوصيتك. هل أنت متأكد؟|To remove the lock, all saved private notes and plans on this browser will be erased so nobody can read them. Continue?'
        );
        if(confirm(msg)){
          clearPrivateData(true);
          cleanup();
          location.reload();
        }
      };
      foot.append(home,sos,forgot);
    }
  }

  function shake(msg){
    pin='';
    render();
    const dots=box.querySelector('.vlt-dots');
    dots.classList.add('shake');
    const el=box.querySelector('#vltGateMsg');
    el.className='vlt-status err';
    el.textContent=msg;
  }

  async function submit(){
    if(mode==='setup'){
      if(step===1){
        firstPin=pin;pin='';step=2;render();return;
      }
      if(pin!==firstPin){
        firstPin='';step=1;
        shake(t('کۆدەکان وەک یەک نەبوون. دووبارە هەوڵ بدە.|الرمزان غير متطابقين. حاول مجدداً.|PINs did not match. Try again.'));
        return;
      }
      const salt=makeSalt();
      const hash=await hashPin(pin,salt);
      try{
        localStorage.setItem(PIN_KEY,JSON.stringify({salt,hash,created:Date.now()}));
        setUnlocked(true);
      }catch{}
      cleanup();
      onDone?.(true);
      return;
    }

    const rec=getPinRecord();
    if(!rec){cleanup();onDone?.(true);return}
    const h=await hashPin(pin,rec.salt);
    if(h===rec.hash){
      setUnlocked(true);
      cleanup();
      onDone?.(true);
    }else{
      shake(t('کۆدەکە هەڵەیە. دووبارە هەوڵ بدە.|الرمز غير صحيح. حاول مجدداً.|Incorrect PIN. Try again.'));
    }
  }

  function press(k){
    if(k==='C'){pin='';render();return}
    if(k==='⌫'){pin=pin.slice(0,-1);render();return}
    if(!/^\d$/.test(k)||pin.length>=4)return;
    pin+=k;
    render();
    if(pin.length===4)setTimeout(submit,110);
  }

  function onKey(e){
    if(e.key>='0'&&e.key<='9'){e.preventDefault();press(e.key)}
    else if(e.key==='Backspace'){e.preventDefault();press('⌫')}
    else if(e.key==='Escape'&&mode==='setup'){e.preventDefault();cleanup();onDone?.(false)}
  }

  function cleanup(){
    document.removeEventListener('keydown',onKey);
    gate.remove();
  }

  document.addEventListener('keydown',onKey);
  render();
  document.body.append(gate);
}

/* ---------- Vault Settings Dialog (PIN + Backup/Restore) ---------- */
let dialog=null;

function openVault(){
  if(getPinRecord()&&!isUnlocked()){
    showPinModal({mode:'unlock',onDone:ok=>{if(ok)openVault()}});
    return;
  }
  if(!dialog){
    dialog=document.createElement('dialog');
    dialog.className='vlt-dialog';
    dialog.id='agaiiVaultDialog';
    dialog.setAttribute('aria-labelledby','vltTitle');
    document.body.append(dialog);
  }
  renderDialog();
  if(!dialog.open)dialog.showModal();
}

function renderDialog(statusText='',isErr=false){
  const hasPin=!!getPinRecord();
  const data=collectData();
  const stats=summarizeData(data);

  dialog.innerHTML=
    '<div class="vlt-head">'+
      '<h2 id="vltTitle">'+shieldSvg+' '+t('تایبەتمەندی و پاشەکەوت|الخصوصية والنسخ الاحتياطي|Privacy Lock & Backup')+'</h2>'+
      '<button type="button" class="vlt-close" id="vltClose" aria-label="'+t('داخستن|إغلاق|Close')+'">×</button>'+
    '</div>'+
    '<p style="margin:0;font-size:.93rem;color:var(--text,#405d70);line-height:1.75">'+
      t('ئەوەی هەڵدەبژێریت بۆ پاشەکەوتکردن، تەنها لەم ئامێرەدا دەمێنێتەوە و بۆ هیچ سێرڤەرێک نانێردرێت.|ما تختار حفظه يبقى على هذا الجهاز فقط ولا يُرسل إلى أي خادم.|What you choose to save stays on this device and is never sent to a server.')+
    '</p>'+

    '<div class="vlt-card">'+
      '<h3>'+lockSvg+' '+t('قوفڵی ٤ ژمارەیی (PIN)|قفل برمز من ٤ أرقام (PIN)|4-Digit Privacy PIN')+' '+
      '<span class="vlt-badge'+(hasPin?'':' off')+'">'+(hasPin?t('چالاکە|مفعّل|Active'):t('ناچالاکە|غير مفعّل|Off'))+'</span></h3>'+
      '<p>'+t('پەڕە تایبەتەکانت لە کەسانی تری سەر ئەم ئامێرە دەشارێتەوە.|يخفي صفحاتك الخاصة عمن يستخدم هذا الجهاز معك.|Hides your private pages from others who use this device.')+'</p>'+
      '<p><b>'+t('ئاگاداری:|تنبيه:|Please note:')+'</b> '+t('نووسینەکانت شفرە ناکرێن. کەسێکی شارەزا یان خاوەنی فایلی پاشەکەوت هێشتا دەتوانێت بیانخوێنێتەوە.|لا تُشفَّر كتاباتك. قد يتمكن شخص خبير، أو من لديه ملف النسخة الاحتياطية، من قراءتها.|Your notes are not encrypted. Someone with technical skills, or anyone holding your backup file, could still read them.')+'</p>'+
      '<div class="vlt-row" id="vltPinActions"></div>'+
    '</div>'+

    '<div class="vlt-card" id="vltSeal"></div>'+

    '<div class="vlt-card">'+
      '<h3>'+t('پاشەکەوت و گەڕاندنەوە (JSON)|النسخ الاحتياطي والاستعادة|1-Tap Backup & Restore')+'</h3>'+
      '<div class="vlt-stats">'+
        t('ئامار لەم ئامێرەدا|البيانات المحفوظة هنا|Saved on this device')+': '+
        stats.notes+' '+t('تۆمار|يوميات|journal entries')+' · '+
        stats.saved+' '+t('بابەتی پاشەکەوتکراو|مواضيع محفوظة|saved topics')+' · '+
        stats.keys+' '+t('بەش|عناصر|items')+
      '</div>'+
      '<p>'+t('پێش گۆڕینی مۆبایل یان پاککردنەوەی وێبگەڕ، فایلێکی پاشەکەوت دابگرە تا هیچ تۆمارێکت ون نەبێت.|نزّل ملف نسخة احتياطية قبل تغيير هاتفك أو مسح بيانات المتصفح حتى لا تفقد أي سجل.|Download a backup file before switching phones or clearing browser data so you never lose your progress.')+'</p>'+
      '<div class="vlt-row">'+
        '<button type="button" class="vlt-btn primary" id="vltExport">'+t('داگرتنی پاشەکەوت|تنزيل نسخة احتياطية|Download backup')+'</button>'+
        '<button type="button" class="vlt-btn" id="vltImportBtn">'+t('گەڕاندنەوەی فایل|استعادة من ملف|Restore backup')+'</button>'+
        '<input type="file" id="vltFile" accept="application/json,.json" hidden>'+
      '</div>'+
    '</div>'+

    '<div class="vlt-card">'+
      '<h3>'+t('سڕینەوەی داتاکان|مسح البيانات|Clear device data')+'</h3>'+
      '<p>'+t('هەموو تۆمار، پلان و عادەتەکان لەم وێبگەڕەدا دەسڕێتەوە.|يحذف جميع اليوميات والخطط والعادات من هذا المتصفح.|Erases all private notes, plans, and progress stored in this browser.')+'</p>'+
      '<button type="button" class="vlt-btn danger" id="vltWipe">'+t('سڕینەوەی هەموو داتای تایبەت|مسح جميع بياناتي الخاصة|Erase all private data')+'</button>'+
    '</div>'+
    '<div class="vlt-status'+(isErr?' err':'')+'" id="vltMsg" role="status">'+statusText+'</div>';

  dialog.querySelector('#vltClose').onclick=()=>dialog.close();

  {const S=window.agaiiSeal,box=dialog.querySelector('#vltSeal');if(!S?.supported)box.remove();else{
    const mk=(tag,text,cls,fn)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(fn){e.type='button';e.onclick=fn}box.append(e);return e};
    mk('h3',t('قوفڵی بەهێز (شفرەکردن)|القفل القوي (تشفير)|Strong lock (encryption)'));
    mk('p',t('ڕۆژنامچە، نیگەرانی، خەو، خۆپشکنین و پەڕەی پزیشک بە وشەیەکی نهێنی دەشارێتەوە. لەکاتی «ئێستا قوفڵی بکە»، دەرچوونی خێرا یان کردنەوەی داهاتووی ئاگایی قوفڵ دەبن. هەتا ئەو کاتە دەخوێنرێنەوە. تەندروستیی خێزان ناگرێتەوە.|يخفي اليوميات والقلق والنوم والفحص الذاتي وورقة الطبيب بكلمة مرور. تُقفل عند «اقفل الآن» أو الخروج السريع أو عند فتح ئاگایی المرة القادمة. وحتى ذلك الحين تبقى مقروءة. لا يشمل صحة العائلة.|Hides your journal, worries, sleep, self-check and doctor’s page behind a password. They lock when you tap “Lock now”, use quick exit, or next open Agaii. Until then they can be read. Family Health isn’t included.'));
    const row=document.createElement('div');row.className='vlt-row';const add=(text,cls,fn)=>row.append(mk('button',text,'vlt-btn '+cls,fn));
    if(!S.on())add(t('وشەی نهێنی دابنێ|ضع كلمة مرور|Set a password'),'primary',()=>{dialog.close();S.setup()});
    else if(S.isOpen()){add(t('ئێستا قوفڵی بکە|اقفل الآن|Lock now'),'primary',()=>S.lock());add(t('قوفڵەکە لاببە|أزل القفل|Turn off'),'danger',()=>{S.remove();renderDialog(t('قوفڵی بەهێز لابرا.|أُزيل القفل القوي.|Strong lock turned off.'))})}
    else add(t('بیکەرەوە|افتح|Unlock'),'primary',()=>{dialog.close();S.unlock()});
    box.append(row);mk('p',t('دەرچوونی خێرا پەڕەکە دەگۆڕێت، بەڵام مێژووی وێبگەڕ ناسڕێتەوە.|الخروج السريع يغيّر الصفحة لكنه لا يمحو سجل المتصفح.|Quick exit changes the page but doesn’t clear the browser history.'));
  }}

  const pinActions=dialog.querySelector('#vltPinActions');
  if(!hasPin){
    const setBtn=document.createElement('button');
    setBtn.type='button';setBtn.className='vlt-btn primary';
    setBtn.textContent=t('دانانی قوفڵی PIN|تعيين رمز PIN|Set 4-digit PIN');
    setBtn.onclick=()=>{
      dialog.close();
      showPinModal({mode:'setup',onDone:ok=>{
        openVault();
        if(ok)renderDialog(t('قوفڵی تایبەتمەندی چالاک کرا!|تم تفعيل قفل الخصوصية!|Privacy PIN enabled!'));
      }});
    };
    pinActions.append(setBtn);
  }else{
    const lockNow=document.createElement('button');
    lockNow.type='button';lockNow.className='vlt-btn primary';
    lockNow.textContent=t('ئێستا قوفڵی بکە|اقفل الآن|Lock now');
    lockNow.onclick=()=>{
      setUnlocked(false);
      dialog.close();
      showPinModal({mode:'unlock'});
    };
    const changeBtn=document.createElement('button');
    changeBtn.type='button';changeBtn.className='vlt-btn';
    changeBtn.textContent=t('گۆڕینی PIN|تغيير الرمز|Change PIN');
    changeBtn.onclick=()=>{
      dialog.close();
      showPinModal({mode:'setup',onDone:ok=>{
        openVault();
        if(ok)renderDialog(t('کۆدی PIN نوێ کرایەوە.|تم تحديث رمز PIN.|PIN updated.'));
      }});
    };
    const removeBtn=document.createElement('button');
    removeBtn.type='button';removeBtn.className='vlt-btn danger';
    removeBtn.textContent=t('لابردنی قوفڵ|إزالة القفل|Remove PIN');
    removeBtn.onclick=()=>{
      localStorage.removeItem(PIN_KEY);
      setUnlocked(false);
      renderDialog(t('قوفڵی PIN لابرا.|تمت إزالة قفل PIN.|Privacy PIN removed.'));
    };
    pinActions.append(lockNow,changeBtn,removeBtn);
  }

  dialog.querySelector('#vltExport').onclick=()=>{
    try{
      const payload={
        app:'Agaii',
        version:1,
        exportedAt:new Date().toISOString(),
        data:collectData()
      };
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url;
      a.download='agaii-backup-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
      renderDialog(t('فایلی پاشەکەوت دابەزێنرا.|تم تنزيل ملف النسخة الاحتياطية.|Backup file downloaded.'));
    }catch{
      renderDialog(t('داگرتنی فایل سەرکەوتوو نەبوو.|تعذّر تنزيل الملف.|Could not export backup.'),true);
    }
  };

  const fileInput=dialog.querySelector('#vltFile');
  dialog.querySelector('#vltImportBtn').onclick=()=>fileInput.click();
  fileInput.onchange=async()=>{
    const file=fileInput.files?.[0];
    fileInput.value='';
    if(!file)return;
    try{
      const text=await file.text();
      const parsed=JSON.parse(text);
      if(!parsed||parsed.app!=='Agaii'||typeof parsed.data!=='object'||!parsed.data){
        throw new Error('invalid');
      }
      const entries=Object.entries(parsed.data).filter(([k,v])=>BACKUP_ALLOW.test(k)&&!SKIP_EXPORT.has(k)&&typeof v==='string');
      if(!entries.length)throw new Error('empty');
      const ok=confirm(
        t('ئەم فایلە |يحتوي هذا الملف على |This backup contains ')+entries.length+
        t(' بەش لە داتاکانت لەخۆ دەگرێت. بیگەڕێنینەوە بۆ ئەم وێبگەڕە؟| عنصراً من بياناتك. هل تريد استعادتها الآن؟| saved items. Restore them into this browser now?')
      );
      if(!ok)return;
      entries.forEach(([k,v])=>localStorage.setItem(k,v));
      renderDialog(t('داتاکان بە سەرکەوتوویی گەڕێنرانەوە! پەڕەکە نوێ دەکرێتەوە…|تمت استعادة بياناتك بنجاح! جارٍ التحديث…|Backup restored! Refreshing…'));
      setTimeout(()=>location.reload(),900);
    }catch{
      renderDialog(t('ئەم فایلە فایلی پاشەکەوتی دروستی ئاگایی نییە.|هذا الملف ليس نسخة احتياطية صالحة من ئاگایی.|Invalid Agaii backup file.'),true);
    }
  };

  dialog.querySelector('#vltWipe').onclick=()=>{
    const ok=confirm(t(
      'دڵنیایت لە سڕینەوەی هەموو تۆمار، پلان و عادەتە پاشەکەوتکراوەکان؟ ناتوانیت بیانگەڕێنیتەوە مەگەر فایلی پاشەکەوتت هەبێت.|هل أنت متأكد من مسح جميع اليوميات والخطط والعادات المحفوظة؟ لا يمكن التراجع دون نسخة احتياطية.|Are you sure you want to erase all saved notes, plans, and habits? This cannot be undone without a backup file.'
    ));
    if(!ok)return;
    clearPrivateData(false);
    renderDialog(t('هەموو داتا تایبەتەکان سڕانەوە.|تم مسح جميع البيانات الخاصة.|All private data erased.'));
    setTimeout(()=>location.reload(),800);
  };
}

/* ---------- Auto-guard private pages & journal hash ---------- */
function checkGuard(){
  if(!getPinRecord()||isUnlocked())return;
  const page=(location.pathname.split('/').pop()||'').toLowerCase();
  const hash=(location.hash||'').toLowerCase();
  if(PRIVATE_PAGES.includes(page)||hash==='#journal'){
    showPinModal({mode:'unlock'});
  }
}

window.addEventListener('hashchange',checkGuard);
checkGuard();

window.agaiiVault={
  open:openVault,
  hasPin:()=>!!getPinRecord(),
  isLocked:()=>!!getPinRecord()&&!isUnlocked(),
  lock:()=>{if(getPinRecord()){setUnlocked(false);showPinModal({mode:'unlock'})}},
  unlock:cb=>showPinModal({mode:'unlock',onDone:cb})
};
})();
