// Clinician reviews. Add an entry ONLY after a real, named professional has read the page and agreed in writing to be named.
// Never add an invented, assumed or "pending" reviewer. Remove the entry whenever the page's health content changes.
// Example:  'insomnia':{name:'Dr …',role:'پزیشکی دەروونی|طبيب نفسي|Psychiatrist',date:'2027-02-01'}
(()=>{
const R={};
const file=(location.pathname.split('/').pop()||'').replace(/\.html$/,'').replace(/^(ckb|ar|en)-/,''),r=R[file];if(!r?.name||!r.date)return;
const i=Math.max(0,['ckb','ar','en'].indexOf(document.documentElement.lang)),t=s=>s.split('|')[i],p=document.querySelector('.term')||document.querySelector('main').appendChild(document.createElement('p'));
p.textContent='✓ '+t('پێداچوونەوەی پزیشکی: |مراجعة سريرية: |Clinically reviewed by: ')+r.name+'، '+t(r.role)+' · '+r.date;
})();
