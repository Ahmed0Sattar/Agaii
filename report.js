(()=>{
const box=document.querySelector('.reportBox'),lang=document.documentElement.lang,i=['ckb','ar','en'].indexOf(lang),t=s=>s.split('|')[i];
if(!box)return;
function add(tag,msg){const el=document.createElement(tag);el.textContent=t(msg);box.append(el);return el}
add('p','تەنها دەقی گشتی بنێرە. ناو و زانیاریی تەندروستی مەنووسە. هەژماری ئینستاگرامت دەردەکەوێت. ئەمە بۆ فریاکەوتن نییە.|أرسل نصاً عاماً فقط دون أسماء أو معلومات صحية. يظهر حسابك عند المراسلة على إنستغرام. هذه القناة ليست للطوارئ.|Quote public text only. Leave out names and health details. Instagram messages show your account. This channel is not for emergencies.');
const label=add('label','جۆری هەڵە|نوع المشكلة|Issue type');label.htmlFor='kind';
const kind=add('select','||');kind.id='kind';
for(const k of ['زانیاریی پزیشکی|معلومة طبية|Medical accuracy','وەرگێڕان|ترجمة|Translation','بەستەری شکاو|رابط معطّل|Broken link','هی تر|أخرى|Other'])kind.add(new Option(t(k)));
add('label','دەقی بابەت و پێشنیاری چاککردنەوە|النص والتصحيح المقترح|Wording and suggested correction').htmlFor='note15';
const note=add('textarea','||');note.id='note15';note.maxLength=700;note.rows=3;note.autocomplete='off';note.spellcheck=false;
const preview=add('p','||');preview.className='takeaway';preview.style.whiteSpace='pre-wrap';
const copy=add('button','کۆپیکردنی ڕاپۆرت|نسخ البلاغ|Copy report'),status=add('span','||');status.setAttribute('role','status');
function update(){preview.textContent=[kind.value,document.title,location.origin+location.pathname,note.value.trim()].join('\n');status.textContent=''}
note.oninput=kind.onchange=update;update();
copy.onclick=async()=>{try{await navigator.clipboard.writeText(preview.textContent);status.textContent=t(' ✓ کۆپی کرا| ✓ تم النسخ| ✓ Copied')}catch{const r=document.createRange();r.selectNodeContents(preview);getSelection().removeAllRanges();getSelection().addRange(r);status.textContent=t(' دەقەکە کۆپی بکە| انسخ النص| Copy selected text')}};
add('p','لە ئینستاگرام دەقەکە بلکێنە و بینێرە. هیچ شتێک خۆکارانە نانێردرێت.|الصق البلاغ وأرسله في إنستغرام. لا يُرسل شيء تلقائياً.|Paste and send the report on Instagram. Nothing is sent automatically.');
const a=add('a','کردنەوەی ئینستاگرام ↗|فتح إنستغرام ↗|Open Instagram ↗');a.target='_blank';a.rel='noreferrer';a.href='https://ig.me/m/ahmed__starr';
const profile=add('a','@ahmed__starr|@ahmed__starr|@ahmed__starr');profile.dir='ltr';profile.href='https://www.instagram.com/ahmed__starr/';profile.rel='noreferrer';profile.target='_blank';
})();
