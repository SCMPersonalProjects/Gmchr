(()=>{
 document.querySelectorAll('[aria-disabled=true]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation()}));
 const menu=document.querySelector('.site-menu');
 if(menu){menu.addEventListener('click',e=>{if(e.target.closest('nav a'))menu.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})}
 const search=document.querySelector('#insight-search'),grid=document.querySelector('#article-grid');
 if(search&&grid){
 const cards=[...grid.querySelectorAll('.article-card')],chips=[...document.querySelectorAll('.chip')],more=document.querySelector('#more'),count=document.querySelector('#result-count');
 const params=new URLSearchParams(location.search);let category=params.get('category')||'All',limit=9;if(params.get('tag'))search.value=params.get('tag');
 if(!chips.some(c=>c.dataset.category===category))category='All';
 function update(reset){if(reset)limit=9;const term=search.value.trim().toLowerCase();const matches=cards.filter(c=>(category==='All'||JSON.parse(c.dataset.categories).includes(category))&&c.dataset.search.toLowerCase().includes(term));cards.forEach(c=>c.hidden=true);matches.slice(0,limit).forEach(c=>c.hidden=false);chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.category===category)));count.textContent=matches.length+' '+(matches.length===1?'article':'articles');more.hidden=matches.length<=limit;document.querySelector('#no-results').hidden=matches.length!==0}
 chips.forEach(c=>c.addEventListener('click',()=>{category=c.dataset.category;update(true)}));search.addEventListener('input',()=>update(true));more.addEventListener('click',()=>{limit+=9;update(false)});update(false)
 }
 document.querySelectorAll('[data-video]').forEach(btn=>btn.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(btn.dataset.video)+'?autoplay=0';f.title=btn.dataset.title;f.loading='lazy';f.referrerPolicy='strict-origin-when-cross-origin';f.allow='encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;btn.closest('.video-stage').replaceChildren(f)}));
 document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Link copied'}catch(e){window.prompt('Copy article link',b.dataset.copy)}}))
})();
