// Makes a QR code on the phone itself, so health details never go to a QR website.
// agaiiQR(text) -> array of rows of true/false. Byte mode, medium error correction.
window.agaiiQR=text=>{
 'use strict';
 const EC=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],NB=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
 const data=[...new TextEncoder().encode(text)],raw=v=>{let r=(16*v+128)*v+64;if(v>1){const a=(v/7|0)+2;r-=(25*a-10)*a-55;if(v>6)r-=36}return r},cap=v=>(raw(v)>>3)-EC[v]*NB[v];
 let v=1;while(v<=40&&4+(v<10?8:16)+data.length*8>cap(v)*8)v++;if(v>40)throw Error('too long');
 const bits=[],push=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>>i&1)};push(4,4);push(data.length,v<10?8:16);data.forEach(b=>push(b,8));
 const total=cap(v)*8;push(0,Math.min(4,total-bits.length));push(0,(8-bits.length%8)%8);for(let p=0xEC;bits.length<total;p^=0xEC^0x11)push(p,8);
 const words=[];for(let i=0;i<bits.length;i+=8)words.push(parseInt(bits.slice(i,i+8).join(''),2));
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=z<<1^(z>>>7)*0x11D;z^=(y>>>i&1)*x}return z};
 const n=EC[v],gen=Array(n).fill(0);gen[n-1]=1;for(let i=0,r=1;i<n;i++,r=mul(r,2))for(let j=0;j<n;j++){gen[j]=mul(gen[j],r);if(j+1<n)gen[j]^=gen[j+1]}
 const blocks=[],rawW=raw(v)>>3,short=NB[v]-rawW%NB[v],len=rawW/NB[v]|0;
 for(let i=0,k=0;i<NB[v];i++){const d=words.slice(k,k+len-n+(i<short?0:1));k+=d.length;const e=Array(n).fill(0);for(const b of d){const f=b^e.shift();e.push(0);gen.forEach((g,j)=>e[j]^=mul(g,f))}if(i<short)d.push(-1);blocks.push(d.concat(e))}
 const out=[];for(let i=0;i<blocks[0].length;i++)for(const b of blocks)if(b[i]>=0)out.push(b[i]);
 const S=v*4+17,M=Array.from({length:S},()=>Array(S).fill(false)),F=Array.from({length:S},()=>Array(S).fill(false)),set=(x,y,d)=>{M[y][x]=!!d;F[y][x]=true};
 for(let i=0;i<S;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [cx,cy] of [[3,3],[S-4,3],[3,S-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const a=cx+x,b=cy+y,d=Math.max(Math.abs(x),Math.abs(y));if(a>=0&&a<S&&b>=0&&b<S)set(a,b,d!==2&&d!==4)}
 const al=[];if(v>1){const a=(v/7|0)+2,step=v===32?26:Math.ceil((v*4+4)/(a*2-2))*2;al.push(6);for(let p=S-7;al.length<a;p-=step)al.splice(1,0,p)}
 al.forEach((x,i)=>al.forEach((y,j)=>{const L=al.length-1;if(i===0&&j===0||i===0&&j===L||i===L&&j===0)return;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)set(x+a,y+b,Math.max(Math.abs(a),Math.abs(b))!==1)}));
 const format=m=>{let r=m;for(let i=0;i<10;i++)r=r<<1^(r>>>9)*0x537;const b=(m<<10|r)^0x5412,g=i=>b>>>i&1;for(let i=0;i<6;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));for(let i=0;i<8;i++)set(S-1-i,8,g(i));for(let i=8;i<15;i++)set(8,S-15+i,g(i));set(8,S-8,1)};format(0);
 if(v>6){let r=v;for(let i=0;i<12;i++)r=r<<1^(r>>>11)*0x1F25;const b=v<<12|r;for(let i=0;i<18;i++){const a=S-11+i%3,c=i/3|0;set(a,c,b>>>i&1);set(c,a,b>>>i&1)}}
 for(let i=0,right=S-1;right>=1;right-=2){if(right===6)right=5;for(let k=0;k<S;k++)for(let j=0;j<2;j++){const x=right-j,y=(right+1&2)===0?S-1-k:k;if(!F[y][x]&&i<out.length*8){M[y][x]=!!(out[i>>3]>>>7-(i&7)&1);i++}}}
 const mask=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>((x/3|0)+(y/2|0))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2],flip=m=>{for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(!F[y][x]&&mask[m](x,y)===0)M[y][x]=!M[y][x]};
 const score=()=>{let p=0,dark=0;const line=g=>{let run=0,last=null,s='';for(let k=0;k<S;k++){const c=g(k);s+=c?1:0;if(c===last){run++;if(run===5)p+=3;else if(run>5)p++}else{last=c;run=1}}for(let k=0;(k=s.indexOf('1011101',k))>=0;k++)if(s.slice(Math.max(0,k-4),k)==='0000'||s.slice(k+7,k+11)==='0000')p+=40};
  for(let y=0;y<S;y++){line(k=>M[y][k]);line(k=>M[k][y]);for(let x=0;x<S;x++){if(M[y][x])dark++;if(x&&y&&M[y][x]===M[y-1][x]&&M[y][x]===M[y][x-1]&&M[y][x]===M[y-1][x-1])p+=3}}return p+Math.floor(Math.abs(dark*20-S*S*10)/(S*S))*10};
 let best=0,low=1e9;for(let m=0;m<8;m++){flip(m);format(m);const s=score();if(s<low){low=s;best=m}flip(m)}flip(best);format(best);return M;
};
window.agaiiQR.svg=text=>{const m=window.agaiiQR(text),n=m.length,ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),r=document.createElementNS(ns,'rect'),p=document.createElementNS(ns,'path');s.setAttribute('viewBox',`-4 -4 ${n+8} ${n+8}`);s.setAttribute('shape-rendering','crispEdges');r.setAttribute('x',-4);r.setAttribute('y',-4);r.setAttribute('width',n+8);r.setAttribute('height',n+8);r.setAttribute('fill','#fff');let d='';m.forEach((row,y)=>row.forEach((c,x)=>{if(c)d+=`M${x} ${y}h1v1h-1z`}));p.setAttribute('d',d);p.setAttribute('fill','#000');s.append(r,p);s.dataset.size=n;return s};
