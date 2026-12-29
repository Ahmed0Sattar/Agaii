(()=>{
const qr=[["111111101100100010111111101111111","100000101011101011001101001000001","101110100101011010101010101011101","101110101101000001010000001011101","101110100110110011010000101011101","100000100110101111110010101000001","111111101010101010101010101111111","000000001001100111100001100000000","101101110111000111100100001001011","010110001001110011110011001101101","100001100000110000101111100111011","110001000101000100000010100101001","111100110110001001000010110111010","011101011010111000010000110101010","010110110110010010011110001011000","001111000111101000011111011001100","111011111111101000110111011011100","110011011000010110101111111011011","000010101000011101001100000110110","010100000110000101101001110010011","010101111111000011011101100001110","110011010011000010010111001000001","000000100110100011101001101110011","011101010110100110011001100101001","101110100111100001010011111110001","000000001110011110010011100011001","111111101101011000110001101010000","100000101101010110001101100011111","101110100111010000101111111110110","101110101001000101001010000100101","101110101110011110101110001101100","100000100111111101000001101111001","111111101111011001101101001010100"],["111111100100101001100100101111111","100000101010011010100100101000001","101110101001110100011100001011101","101110101011100101011110001011101","101110100101110100111101001011101","100000100011111011000000001000001","111111101010101010101010101111111","000000001000001000001000000000000","100000101110110101010010111001110","110001001110101101111101000011100","000110110110000101000010001010110","000101011011001110110000010111111","000110110001111010011001101100001","111011001101001011111001011100111","001010101011011000101000111101110","110110000000100100010001010111101","101001100111001001011010110110001","100100011011101100011101001001101","100100101000100110010111011101101","010011010100100100000000011011110","011100100101001101101011010111000","101111000111000010011001000110000","100000101001101100000100000011110","101101011101000100101011010111101","111011110000011110001000111111010","000000001101011111111010100010100","111111100110010110000111101010110","100000100001010000000011100011110","101110100101000111000010111111011","101110100101000111111000110110011","101110100011001101110101010110111","100000100001011000101000000110100","111111101001110111011011111100010"],["111111100000101001100100101111111","100000101000011010100100101000001","101110101011110100011100001011101","101110101001100101011110001011101","101110100110110100111101001011101","100000100011111011000000001000001","111111101010101010101010101111111","000000001001001000001000000000000","100000101111110101010010111001110","110011001010101101111101000011100","010111110100000101000010001010110","100110011111001110110000010111111","010000110111111010011001101100001","110010001101101011111001011100111","001010111010011000101000111101110","111110001000100100010001010111101","100001100110001001011010110110001","000100011011111100011101001001101","000110101100110110010111011101101","110000010100101100000000011011110","001111100011001101101011010111000","100110011111101010011001000110000","101100101000101100000100000011110","100101000101100110101011010111101","110011100001011010001000111111010","000000001001011111111010100010100","111111100110000110000111101010110","100000100101011000000011100011110","101110100111010101000010111111011","101110100110001111111000110110011","101110100011001101110101010110111","100000100000111010101000000110100","111111101000110111011011111100010"]];
const palettes=[
 ['#132e48','#146967','#ffcd84','#fff5dc','#316f75','#153e50'],
 ['#481d4f','#a64056','#ffd075','#fff5ea','#943d50','#552245'],
 ['#101538','#404785','#c1edff','#f4f5ff','#3a407b','#191e46']
];
function paint(c,i,topic,names,caption,invite,theme,logo){
 const [dark,mid,sun,light,far,near]=palettes[theme];
 const grad=c.createLinearGradient(0,0,120,1920);
 grad.addColorStop(0,dark);grad.addColorStop(.57,mid);grad.addColorStop(.84,sun);grad.addColorStop(1,near);
 c.fillStyle=grad;c.fillRect(0,0,1080,1920);
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
 function line(str,y,size,color,width=900,latin=false){
 c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.direction=i===2||latin?'ltr':'rtl';
 do{c.font='bold '+size+'px '+(latin||i===2?'Arial, sans-serif':'Agaii, Arial, sans-serif');size--}while(c.measureText(str).width>width&&size>25);
 c.fillText(str,540,y,width)
 }
 for(let j=1;j<=70;j++)dot((j*179)%1060+10,(j*j*31)%350,1+j%3,light+'55');
 if(logo){c.save();c.beginPath();c.arc(540,255,56,0,Math.PI*2);c.clip();c.drawImage(logo,484,199,112,112);c.restore()}
 line('Agaii',365,54,light,880,true);
 line(topic,490,51,sun);
 line(caption,628,39,light);
 names.forEach((s,j)=>line(s,names.length===2?751+j*127:805,90,light));
 dot(540,1230,178,sun);
 c.strokeStyle=light+'66';c.lineWidth=2;
 for(let r of [199,224,260]){c.beginPath();c.arc(540,1230,r,Math.PI,Math.PI*2);c.stroke()}
 function ridge(points,color){c.beginPath();c.moveTo(0,1920);for(const [x,y] of points)c.lineTo(x,y);c.lineTo(1080,1920);c.closePath();c.fillStyle=color;c.fill()}
 ridge([[0,1100],[112,1188],[222,1120],[405,1260],[575,1190],[682,1220],[858,1060],[965,1155],[1080,1090]],far);
 ridge([[0,1210],[130,1148],[360,1306],[520,1346],[715,1250],[800,1297],[1080,1130]],near);
 c.fillStyle=dark;c.beginPath();c.moveTo(0,1300);c.bezierCurveTo(370,1220,670,1520,1080,1260);c.lineTo(1080,1920);c.lineTo(0,1920);c.fill();
 const rows=qr[i],unit=Math.floor(305/(rows.length+8)),w=unit*rows.length,x=(1080-w)/2,y=1510-w/2;
 c.fillStyle='white';c.fillRect(x-4*unit,y-4*unit,w+8*unit,w+8*unit);
 c.fillStyle='#10182a';rows.forEach((row,r)=>[...row].forEach((b,k)=>{if(b==='1')c.fillRect(x+k*unit,y+r*unit,unit,unit)}));
 line(invite,1710,41,light);
}
window.storyCard=(box,i,topic,names)=>{
 const t=s=>s.split('|')[i];
 let theme=0,version=0,file=null,url='';
 const elem=(tag,parent,label)=>{const e=document.createElement(tag);if(label)e.textContent=label;parent.append(e);return e};
 const holder=elem('div',box);holder.className='story23';
 const view=elem('img',holder);view.alt='';
 const controls=elem('div',holder),label=elem('label',controls),show=elem('input',label);show.type='checkbox';show.checked=true;
 label.append(t('ئەنجامەکەم پیشان بدە|إظهار نتيجتي|Show my result'));
 const note=elem('small',controls,t('وەڵام و خاڵەکانت لە وێنەکەدا نین. کۆدەکە ڕاهێنانەکە دەکاتەوە.|لا تتضمن الصورة إجاباتك أو درجاتك. يفتح الرمز التمرين.|The image leaves out answers and scores. The code opens the activity.'));
 const choices=elem('div',controls);choices.className='themes23';
 const buttons=['چیا|جبال|Mountain','ئێوارە|غروب|Sunset','شەو|ليل|Night'].map((s,j)=>{
 const b=elem('button',choices,t(s));b.style.setProperty('--swatch',palettes[j][1]);b.onclick=()=>{theme=j;build()};return b
 });
 const save=elem('a',controls,t('داگرتنی وێنە|تنزيل الصورة|Download PNG'));save.download='Agaii-story.png';
 const share=elem('button',controls,t('هاوبەشکردن|مشاركة|Share image'));
 const status=elem('small',controls);status.setAttribute('role','status');
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const logo=new Image();logo.src='bloom.svg';
 const ready=Promise.all([document.fonts.load('bold 54px Agaii').catch(()=>null),logo.decode().catch(()=>null)]);
 function clear(){if(url)URL.revokeObjectURL(url);url='';file=null;save.hidden=share.hidden=true;view.hidden=true;view.removeAttribute('src');save.removeAttribute('href')}
 const observer=new MutationObserver(()=>{if(!box.isConnected){version++;clear();observer.disconnect()}});
 observer.observe(document.getElementById('panel'),{childList:true,subtree:true});
 async function build(){
 const v=++version;clear();status.textContent='';
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===theme)));
 try{
 await ready;if(v!==version)return;
 const title=show.checked?t('ئەنجامەکەم|نتيجتي|My result'):t('چوار بارودۆخ|أربعة مواقف|Four everyday situations');
 const lines=show.checked?names:[t('خۆت بناسە|اكتشف نفسك|Discover Yourself')];
 const invite=t('کۆدەکە بسکێنە و تاقی بکەرەوە|امسح الرمز وجرّب بنفسك|Scan to try it yourself');
 paint(canvas.getContext('2d'),i,topic,lines,title,invite,theme,logo.naturalWidth?logo:null);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(v!==version)return;
 view.alt=[topic,title,...lines,invite].join(' · ');url=URL.createObjectURL(blob);
 view.src=save.href=url;view.hidden=save.hidden=false;
 if(navigator.share&&navigator.canShare&&typeof File==='function'){
 file=new File([blob],save.download,{type:'image/png'});
 try{share.hidden=!navigator.canShare({files:[file]})}catch{share.hidden=true}
 }
 status.textContent=t('ئەگەر پێویست بوو پەنجە لەسەر وێنەکە بگرە بۆ پاشەکەوتکردن.|يمكنك الضغط مطولاً على الصورة لحفظها.|You can also press and hold the image to save it.')
 }catch{status.textContent=t('وێنەکە دروست نەبوو. ڕەنگێکی تر تاقی بکەرەوە.|تعذّر إنشاء الصورة. جرّب لوناً آخر.|Image unavailable. Try another theme.')}
 }
 share.onclick=async()=>{if(!file)return;try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')status.textContent=t('تکایە وێنەکە دابگرە.|نزّل الصورة أولاً.|Download the image to share it instead.')}};
 show.onchange=build;build()
};
})();
