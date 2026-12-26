(()=>{
const key='agaii.summary.v1';
const dates=()=>Array.from({length:7},(_,j)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+j-6);return d});
const read=k=>JSON.parse(localStorage.getItem(k)||'null');
function collect(enabled=false){
 const history=read(key),days=dates(),rows={};
 const p=read('agaii.day.v1')?.plan,h=read('agaii.habits.v1');
 for(const d of days){
 const k=d.toDateString(),prev=history?.[k],a=p?.[k];
 const tasks=Array.isArray(a)?a.filter(x=>x?.text?.trim()):[];
 const counts=Array.isArray(a)?(tasks.length?[tasks.filter(x=>x.done).length,tasks.length]:null):p?prev?.counts:null;
 const marks=h?.date===k?h.marks:h?prev?.marks:null;
 rows[k]={counts:Array.isArray(counts)&&counts.length===2&&counts.every(Number.isInteger)&&counts[0]>=0&&counts[0]<=counts[1]&&counts[1]<=3?counts:null,marks:Array.isArray(marks)&&marks.length===4&&marks.every(x=>typeof x==='boolean')?marks:null}
 }
 if(enabled||history){
 const raw=JSON.stringify(rows);if(raw!==JSON.stringify(history))localStorage.setItem(key,raw)
 }
 return {days,rows,enabled:enabled||!!history}
}
window.summary28={collect,remove:()=>localStorage.removeItem(key),refresh:()=>{if(localStorage.getItem(key))collect()}}
})();
