(()=>{
const qr=[["1111111011111101101000100110001111111","1000001001010011101010101100101000001","1011101011100011010011010100101011101","1011101000111111011101110110101011101","1011101000110100010000101100001011101","1000001011100100110010101100001000001","1111111010101010101010101010101111111","0000000001011100100000000010000000000","1010001100100110111110101001000100101","0110000011011000110110111101101100011","0010111000111100111100011111001000101","1000100110110001101100101010000001000","0011101010100100100110010000001100001","1010110000110011011111111101101101001","0100001111101001000110010001010001101","1101010100100000010100111010110111000","0000101100100011010110010000101000010","1010110011010010000110011011111101011","1000111110010111001101011011101101101","0010000010100010001010100010110111000","1100001110110111000000001001101101010","0101010010001101001111011001011000001","0101101111100001111111010001101001101","0000100100011111001110011001100111011","1001001101110011111000001000101100011","0110110100111110101101011101101001001","1101011110110110110101111111011110001","0000010001111101100110111001101101010","1101101010001010000110001000111110000","0000000010011001110100011000100010001","1111111010010011100101111100101010001","1000001001000011010010101011100010001","1011101001001101010110001001111110000","1011101000100010000110010111010010000","1011101010000101011111011000100111101","1000001000100110001110010010110011000","1111111011010011000010011001101100001"],["1111111010000100011000010000101111111","1000001011111100111010111110101000001","1011101000011001101000001111101011101","1011101010110011010000111111101011101","1011101001011111001101000001101011101","1000001001001000111110001000101000001","1111111010101010101010101010101111111","0000000011001001100010010000000000000","1011011100011100001111110010001001011","1000000011001101011111110100100101010","1011011010100000110001110010100101000","1101100110100110101100001110100101100","1101101011101001010000100110111010111","0011100100100011011101101111111111011","1000101011010110000101001010001010110","1001100100111111000101110011111110001","1111101000111010010011111101000101111","1111100010111010001010111111011001111","0101011000110100011011101101011011011","1100010100001011111000110000100101010","0111101010010011011011010010110110001","1011100011111010010110010000010001000","1100001010100000001010111100000100000","1001000110010101110010111101000011111","0010101011111001100110111110011010101","0111100001101110010111001111111011011","0100001010011110001110100100000101010","1010000110011101001111110000100100001","0011111000000000101011100101111111101","0000000010101111000000111100100010101","1111111010110001001011001010101010111","1000001011100101011000111001100010011","1011101000101010100101010010111111011","1011101010001011100111011110011011001","1011101010111001010010110101001010000","1000001000101101001010110110010111100","1111111010101000110100101111011010111"],["1111111010110110111000010000101111111","1000001011100100011010111110101000001","1011101000001001001010001111101011101","1011101010110011010100111111101011101","1011101001011011001101000001101011101","1000001000001100111110001000101000001","1111111010101010101010101010101111111","0000000010001001100010010000000000000","1011011101111010001101110010001001011","1100010101001101011111110100100101010","1000011110100000110001110010100101000","1101100010101110101110001110100101100","1101101011111001010000100110111010111","0011000100100111011101101111111111011","1000111011110000000101001010001010110","1101100100011111000101110011111110001","1111101001010100010011111101000101111","1010110000110010001010111111011001111","0110011110101100011011101101011011011","1110010000000011111000110000100101010","0101101110010011011011010010110110001","0011000010111010010110010000010001000","1100111011000010001010111100000100000","0001100111010111110010111101000011111","1111001001110101100110111110011010101","0111100001111110010111001111111011011","0100001000010110001110100100000101010","1010000110001101001111110000100100001","0001111000010000101011100101111111101","0000000011101011000000111100100010101","1111111011010011001011001010101010111","1000001011000111011000111001100010011","1011101001001110100101010010111111011","1011101010100011100111011110011011001","1011101010110001010010110101001010000","1000001000110101001010110110010111100","1111111010101000110100101111011010111"]];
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
 const logo=new Image();logo.src='logo.webp';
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
