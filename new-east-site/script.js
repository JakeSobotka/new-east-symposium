const program = {
  9: { label: 'SUNDAY', events: [ ['11:00 AM','Opening conversations','Welcome and introductions for the week.','MEETUP'], ['2:00 PM','New East: A visual history','An informal introduction to the symposium archive.','TALK'] ] },
  10:{ label:'MONDAY', events:[ ['1:00 PM','Cinema across borders','A conversation about regional film cultures.','DISCUSSION'], ['6:00 PM','Short film program','A selection of contemporary short films.','SCREENING'] ] },
  11:{ label:'TUESDAY', events:[ ['12:30 PM','Archives and memory','Researchers discuss film preservation and access.','WORKSHOP'], ['7:00 PM','Feature screening','An evening screening followed by discussion.','SCREENING'] ] },
  12:{ label:'WEDNESDAY', events:[ ['10:00 AM','Graduate student roundtable','Emerging research on cinema of the New East.','ROUNDTABLE'], ['5:30 PM','Director conversation','A conversation about process, place, and image.','CONVERSATION'] ] },
  13:{ label:'THURSDAY', events:[ ['2:00 PM','Translation on screen','A workshop on subtitles, language, and access.','WORKSHOP'], ['6:30 PM','Special screening','A feature presentation and audience Q&A.','SCREENING'] ] },
  14:{ label:'FRIDAY', events:[ ['10:00 AM','Film scholars roundtable','New directions in regional film studies.','ROUNDTABLE'], ['2:00 PM','Private Chronicles: Monologue','A screening and conversation with invited guests.','SCREENING'], ['6:00 PM','Memory, Place & the Moving Image','Public screening followed by a group discussion.','FEATURED'] ] },
  15:{ label:'SATURDAY', events:[ ['11:00 AM','Closing conversation','Reflections on the week and what comes next.','DISCUSSION'], ['2:00 PM','Farewell screening','A final film selected by symposium guests.','SCREENING'] ] }
};
const tabs = [...document.querySelectorAll('.day-tab')];
let selectedDay = 14;
function renderDay(day){
  selectedDay = Math.min(15,Math.max(9,day));
  const data = program[selectedDay];
  tabs.forEach(tab=>{const active=Number(tab.dataset.day)===selectedDay;tab.classList.toggle('selected',active);tab.setAttribute('aria-selected',String(active));});
  document.getElementById('dayLabel').textContent=data.label;
  document.getElementById('dayNumber').textContent=`${selectedDay} MAY`;
  document.getElementById('eventCount').textContent=`${data.events.length} events`;
  document.getElementById('eventList').innerHTML=data.events.map(([time,title,description,type])=>`<article class="event-row"><div class="event-time">${time}</div><div><h4>${title}</h4><p>${description}</p></div><div class="event-type">${type}</div></article>`).join('');
}
tabs.forEach(tab=>tab.addEventListener('click',()=>renderDay(Number(tab.dataset.day))));
document.getElementById('prevDay').addEventListener('click',()=>renderDay(selectedDay-1));
document.getElementById('nextDay').addEventListener('click',()=>renderDay(selectedDay+1));
document.querySelectorAll('.card-toggle').forEach(button=>button.addEventListener('click',()=>{
  const details=button.nextElementSibling;const expanded=button.getAttribute('aria-expanded')==='true';
  button.setAttribute('aria-expanded',String(!expanded));details.hidden=expanded;button.querySelector('span').textContent=expanded?'＋':'−';
}));
renderDay(14);
