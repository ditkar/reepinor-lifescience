(() => {
  'use strict';
  const hero = document.getElementById('home');
  const gallery = document.getElementById('hero-gallery');
  const toggle = document.getElementById('hero-motion-toggle');
  const label = document.getElementById('hero-motion-label');
  const name = document.getElementById('hero-scene-name');
  const progress = document.getElementById('hero-progress-fill');
  const scenes = Array.from(hero.querySelectorAll('[data-hero-scene]'));
  const buttons = Array.from(gallery.querySelectorAll('[data-scene-button]'));
  const titles = ['Clinical care', 'Research'];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4600;
  let selected = 0;
  let playing = !reduce.matches;
  let elapsed = 0;
  let frameStart = 0;
  let timer = null;

  function renderScene() {
    scenes.forEach((scene, index) => scene.classList.toggle('is-current', index === selected));
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
    name.textContent = titles[selected];
  }

  function renderProgress() {
    progress.style.transform = 'scaleX(' + Math.min(1, elapsed / duration) + ')';
  }

  function selectScene(index) {
    selected = (index + scenes.length) % scenes.length;
    elapsed = 0;
    frameStart = performance.now();
    renderScene();
    renderProgress();
  }

  function tick() {
    const now = performance.now();
    elapsed += now - frameStart;
    frameStart = now;
    if (elapsed >= duration) selectScene(selected + 1);
    else renderProgress();
  }

  function syncPlayback() {
    const run = playing && !document.hidden;
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    hero.classList.toggle('is-running', run);
    hero.classList.toggle('is-paused', !run);
    label.textContent = playing ? 'Pause animation' : 'Play animation';
    toggle.setAttribute('aria-label', label.textContent);
    if (run) {
      frameStart = performance.now();
      timer = setInterval(tick, 55);
    }
  }

  toggle.addEventListener('click', () => {
    playing = !playing;
    syncPlayback();
  });
  buttons.forEach((button, index) => button.addEventListener('click', () => selectScene(index)));
  document.addEventListener('visibilitychange', syncPlayback);
  const onPreferenceChange = event => { if (event.matches) {playing = false; syncPlayback();} };
  if (reduce.addEventListener) reduce.addEventListener('change', onPreferenceChange);
  else if (reduce.addListener) reduce.addListener(onPreferenceChange);
  renderScene();
  renderProgress();
  gallery.hidden = false;
  syncPlayback();
})();
