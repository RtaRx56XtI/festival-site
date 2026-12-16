document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>document.getElementById('buy').showModal());
// Desktop and mobile have separate blocks: scroll to the visible one
function go(){const n=location.hash.slice(1);if(!n)return;
const el=[...document.querySelectorAll('[data-a="'+n+'"]')].find(e=>e.offsetParent!==null);
if(el)el.scrollIntoView();}
addEventListener('hashchange',go);addEventListener('load',go);
document.querySelectorAll('a[href*="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)setTimeout(go)}));