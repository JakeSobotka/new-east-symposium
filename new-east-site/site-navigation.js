// Progressive enhancement: Cinema at Pitt menu is also usable with hover, keyboard, and touch.
document.querySelectorAll('.rs-dropdown').forEach(drop=>{
 const toggle=drop.querySelector('.rs-dropdown-toggle');if(!toggle)return;
 const setOpen=open=>{drop.classList.toggle('rs-is-open',open);toggle.setAttribute('aria-expanded',String(open));};
 toggle.addEventListener('click',()=>setOpen(!drop.classList.contains('rs-is-open')));
 drop.addEventListener('mouseenter',()=>{if(window.matchMedia('(hover: hover)').matches)setOpen(true)});
 drop.addEventListener('mouseleave',()=>{if(!drop.contains(document.activeElement))setOpen(false)});
 document.addEventListener('pointerdown',e=>{if(!drop.contains(e.target))setOpen(false)});
 drop.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);toggle.focus()}});
 document.addEventListener('focusin',e=>{if(!drop.contains(e.target))setOpen(false)});
});
