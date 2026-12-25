// Keep demo clips silent and looping. Phones often block autoplay, so also start on tap.
for (const video of document.querySelectorAll('video.demo')) {
  const keepSilent = () => {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.controls = false;
    video.playsInline = true;
  };

  const tryPlay = () => {
    keepSilent();
    return video.play().catch(() => {});
  };

  keepSilent();
  video.addEventListener('volumechange', keepSilent);
  video.addEventListener('loadeddata', tryPlay);
  video.addEventListener('click', tryPlay);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) tryPlay();
  });
  tryPlay();
}

// Collapsible lists (used for News + Other News): show N most recent items, expand on click.
for (const list of document.querySelectorAll('ul[data-collapsible-list]')) {
  const showCountAttr = list.getAttribute('data-show-count') || '3';
  const showCount = Math.max(1, Number.parseInt(showCountAttr, 10) || 3);
  const items = Array.from(list.children).filter((el) => el instanceof HTMLLIElement);
  if (items.length <= showCount) continue;

  // Ensure list has an id for aria-controls.
  if (!list.id) {
    const parentSection = list.closest('section');
    const base = parentSection?.id ? `${parentSection.id}-list` : 'collapsible-list';
    let candidate = base;
    let i = 2;
    while (document.getElementById(candidate)) candidate = `${base}-${i++}`;
    list.id = candidate;
  }

  let expanded = false;

  const applyState = () => {
    items.forEach((li, idx) => {
      li.hidden = !expanded && idx >= showCount;
    });
  };

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'news-toggle';
  button.setAttribute('aria-controls', list.id);
  button.setAttribute('aria-expanded', 'false');
  button.textContent = 'Show more ↓';

  button.addEventListener('click', () => {
    expanded = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Show less ↑' : 'Show more ↓';
    applyState();
  });

  list.insertAdjacentElement('afterend', button);
  applyState();
}
