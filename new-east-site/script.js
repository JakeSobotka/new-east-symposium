const program = {
  9: { label: 'SUNDAY', events: [ ['11:00 AM','Opening conversations','Welcome and introductions for the week.','MEETUP'], ['2:00 PM','New East: A visual history','An informal introduction to the symposium archive.','TALK'] ] },
  10:{ label:'MONDAY', events:[ ['1:00 PM','Cinema across borders','A conversation about regional film cultures.','DISCUSSION'], ['6:00 PM','Short film program','A selection of contemporary short films.','SCREENING'] ] },
  11:{ label:'TUESDAY', events:[ ['12:30 PM','Archives and memory','Researchers discuss film preservation and access.','WORKSHOP'], ['7:00 PM','Feature screening','An evening screening followed by discussion.','SCREENING'] ] },
  12:{ label:'WEDNESDAY', events:[ ['10:00 AM','Graduate student roundtable','Emerging research on cinema of the New East.','ROUNDTABLE'], ['5:30 PM','Director conversation','A conversation about process, place, and image.','CONVERSATION'] ] },
  13:{ label:'THURSDAY', events:[ ['2:00 PM','Translation on screen','A workshop on subtitles, language, and access.','WORKSHOP'], ['6:30 PM','Special screening','A feature presentation and audience Q&A.','SCREENING'] ] },
  14:{ label:'FRIDAY', events:[ ['12:00 PM','Nikolina Gora. Epilogue','Proposed film screening (prototype content).','FILM'], ['1:40 PM','Discussion','Proposed accompanying conversation (prototype content).','DISCUSSION'] ] },
  15:{ label:'SATURDAY', events:[ ['1:00 PM','Private Chronicles. Monologue','Proposed programme highlight (prototype content).','FILM'] ] }
};
const tabs = [...document.querySelectorAll('.day-tab')];
let selectedDay = 14;
function renderDay(day){
  selectedDay = Math.min(15,Math.max(9,day));
  const data = program[selectedDay];
  tabs.forEach(tab=>{const active=Number(tab.dataset.day)===selectedDay;tab.classList.toggle('selected',active);tab.setAttribute('aria-selected',String(active));});
  document.getElementById('dayLabel').textContent=data.label;
  document.getElementById('dayNumber').textContent=`${selectedDay} MAY`;
  document.getElementById('prevDay').disabled = selectedDay === 9;
  document.getElementById('nextDay').disabled = selectedDay === 15;
  document.getElementById('eventCount').textContent=`${data.events.length} events`;
  document.getElementById('eventList').innerHTML=data.events.map(([time,title,description,type])=>`<article class="event-row"><div class="event-time">${time}</div><div><h4>${title}</h4><p>${description}</p></div><div class="event-type">${type}</div></article>`).join('');
}
tabs.forEach(tab=>tab.addEventListener('click',()=>renderDay(Number(tab.dataset.day))));
document.getElementById('prevDay').addEventListener('click',()=>renderDay(selectedDay-1));
document.getElementById('nextDay').addEventListener('click',()=>renderDay(selectedDay+1));
renderDay(14);
// Hover previews a card; clicking its button pins the details open.
// Clicking again closes it, including while the pointer is still hovering.
// This keeps mouse, touch, and keyboard behavior consistent.
document.querySelectorAll('.info-card').forEach(card => {
  const button = card.querySelector('.card-toggle');
  const details = card.querySelector('.card-details');
  if (!button || !details) return;

  let pinned = false;
  let hovering = false;
  let hoverDismissed = false;
  const canHover = window.matchMedia('(hover: hover)').matches;

  function renderCard() {
    const open = pinned || (hovering && !hoverDismissed);
    card.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    details.setAttribute('aria-hidden', String(!open));
  }

  card.addEventListener('pointerenter', event => {
    if (canHover && (event.pointerType === 'mouse' || event.pointerType === 'pen')) {
      hovering = true;
      renderCard();
    }
  });

  card.addEventListener('pointerleave', () => {
    hovering = false;
    hoverDismissed = false;
    renderCard();
  });

  button.addEventListener('click', () => {
    if (pinned) {
      pinned = false;
      hoverDismissed = true;
    } else {
      pinned = true;
      hoverDismissed = false;
    }
    renderCard();
  });

  button.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      pinned = false;
      hoverDismissed = true;
      renderCard();
    }
  });

  renderCard();
});

