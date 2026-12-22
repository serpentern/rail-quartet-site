(() => {
  const preview = document.querySelector('.street-scene video');
  const toggle = document.querySelector('.motion');
  const street = document.querySelector('#view-street');
  const film = document.querySelector('#film video');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection?.saveData;
  let requested = !motion.matches && !saveData;
  let inView = false;

  function setButton() {
    toggle.setAttribute('aria-label', preview.paused ? '街角を再生' : '街角を一時停止');
    toggle.firstElementChild.textContent = preview.paused ? '▶' : 'Ⅱ';
  }

  function syncPreview() {
    if (requested && street.checked && inView && !document.hidden && film.paused) {
      preview.play().catch(setButton);
    } else {
      preview.pause();
    }
  }

  toggle.hidden = false;
  preview.addEventListener('play', setButton);
  preview.addEventListener('pause', setButton);
  toggle.addEventListener('click', () => {
    requested = preview.paused;
    if (requested) film.pause();
    syncPreview();
  });
  document.querySelector('.scene-switch').addEventListener('change', syncPreview);
  document.addEventListener('visibilitychange', syncPreview);
  motion.addEventListener('change', () => {
    if (motion.matches) requested = false;
    syncPreview();
  });
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    syncPreview();
  }).observe(document.querySelector('.scene-views'));

  const chapters = document.querySelector('.chapters');
  const stops = Array.from(chapters.querySelectorAll('button'));
  function highlight() {
    const current = stops.filter(stop => Number(stop.dataset.time) <= film.currentTime).pop();
    stops.forEach(stop => {
      if (stop === current && !film.ended) stop.setAttribute('aria-current', 'true');
      else stop.removeAttribute('aria-current');
    });
  }
  function playAt(time) {
    film.currentTime = time;
    film.play().catch(() => film.focus());
  }
  film.addEventListener('play', syncPreview);
  film.addEventListener('pause', syncPreview);
  film.addEventListener('timeupdate', highlight);
  film.addEventListener('ended', highlight);
  document.querySelector('.film-button').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    playAt(0);
  });
  stops.forEach(stop => stop.addEventListener('click', () => playAt(Number(stop.dataset.time))));
  chapters.hidden = false;
})();
