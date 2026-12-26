(()=>{
 const q=s=>document.querySelector(s),share=q('#share'),copy=q('#copy'),status=q('[role=status]'),input=q('input'),url=input.value;
 q('.actions').hidden=false;
 share.hidden=!navigator.share;
 const fallback=()=>{input.hidden=false;input.focus();input.select()};
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);status.textContent=status.dataset.done;input.hidden=true}catch{fallback()}};
 share.onclick=async()=>{try{await navigator.share({title:document.title,url})}catch(e){if(e.name!=='AbortError')fallback()}};
 if(window.topicArt)q('.heading').prepend(window.topicArt(q('article').dataset.topic));
})();
