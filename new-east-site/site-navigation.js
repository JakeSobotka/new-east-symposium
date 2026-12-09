// One source of truth for the dropdown, including hover, click and keyboard.
document.querySelectorAll('.rs-dropdown').forEach(drop => {
  const toggle = drop.querySelector('.rs-dropdown-toggle');
  if (!toggle) return;
  let hovering = false, pinned = false, dismissed = false;
  const open = () => pinned || (hovering && !dismissed);
  function render() {
    drop.classList.toggle('rs-is-open', open());
    toggle.setAttribute('aria-expanded', String(open()));
  }
  function close() { pinned = false; dismissed = true; render(); }
  drop.classList.add('rs-enhanced');
  drop.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) {
      hovering = true; dismissed = false; render();
    }
  });
  drop.addEventListener('pointerleave', () => {
    const wasOpen = open();
    hovering = false; dismissed = false;
    if (wasOpen && drop.contains(document.activeElement) && document.activeElement !== toggle) pinned = true;
    render();
  });
  toggle.addEventListener('click', () => {
    if (pinned) close();
    else { pinned = true; dismissed = false; render(); }
  });
  document.addEventListener('pointerdown', e => { if (!drop.contains(e.target)) close(); });
  document.addEventListener('focusin', e => { if (!drop.contains(e.target)) close(); });
  drop.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); close(); toggle.focus(); }
  });
  render();
});
