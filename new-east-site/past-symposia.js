(function(){
  const archive = document.getElementById('past-page');
  if(!archive || archive.dataset.archiveReady) return;
  archive.dataset.archiveReady='true';
  const search=archive.querySelector('#pr-search');
  const cards=[...archive.querySelectorAll('.pr-card')];
  const grid=archive.querySelector('#pr-grid');
  const count=archive.querySelector('#pr-result-count');
  const empty=archive.querySelector('#pr-empty');
  const filters=[...archive.querySelectorAll('.pr-filter')];
  const sort=archive.querySelector('#pr-sort');
  let decade='all', oldest=false;
  function render(){
    const query=search.value.trim().toLowerCase();
    let shown=0;
    cards.forEach(card=>{
      const matchesDecade=decade==='all'||card.dataset.decade===decade;
      const matchesQuery=!query||card.dataset.search.toLowerCase().includes(query);
      card.hidden=!(matchesDecade&&matchesQuery);
      if(!card.hidden)shown++;
    });
    count.textContent=`SHOWING ${shown} OF ${cards.length} EDITIONS`;
    empty.hidden=shown!==0;
    filters.forEach(button=>{
      const active=button.dataset.filter===decade;
      button.classList.toggle('is-selected',active);
      button.setAttribute('aria-pressed',String(active));
    });
    [...cards].sort((a,b)=>oldest?Number(a.dataset.year)-Number(b.dataset.year):Number(b.dataset.year)-Number(a.dataset.year)).forEach(card=>grid.appendChild(card));
    sort.innerHTML=oldest?'OLDEST FIRST <span aria-hidden="true">↑</span>':'NEWEST FIRST <span aria-hidden="true">↓</span>';
  }
  search.addEventListener('input',render);
  filters.forEach(button=>button.addEventListener('click',()=>{decade=button.dataset.filter;render();}));
  sort.addEventListener('click',()=>{oldest=!oldest;render();});
  archive.querySelector('#pr-reset').addEventListener('click',()=>{search.value='';decade='all';render();search.focus();});
  archive.querySelectorAll('[data-pr-scroll]').forEach(link=>link.addEventListener('click',ev=>{
    const target=archive.querySelector(link.getAttribute('href'));
    if(!target)return;
    ev.preventDefault();target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }));
  render();
})();