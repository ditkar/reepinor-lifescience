(() => {
  'use strict';
  const hero = document.getElementById('home');
  const gallery = document.getElementById('hero-gallery');
  const toggle = document.getElementById('hero-motion-toggle');
  const name = document.getElementById('hero-scene-name');
  const message = document.getElementById('hero-scene-message');
  const progress = document.getElementById('hero-progress-fill');
  const scenes = Array.from(hero.querySelectorAll('[data-hero-scene]'));
  const buttons = Array.from(gallery.querySelectorAll('[data-scene-button]'));
  const stories = [
    ['Patient-centred care', 'Every kidney health journey deserves compassion, dignity and understanding.'],
    ['The dialysis journey', 'Recognising the resilience of patients, families and care teams through every treatment day.'],
    ['Informed care', 'Encouraging awareness, education and meaningful conversations with healthcare professionals.'],
    ['Science with purpose', 'A focus on nephrology guided by curiosity, learning and a commitment to better kidney health.'],
    ['Integrity in practice', 'Accountability, transparency and respect underpin our commitment to responsible business.']
  ];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 7500;
  let selected = 0, playing = !reduce.matches, elapsed = 0;
  let frameStart = 0, timer = null, cleanup = null, visible = true;

  function renderProgress() {
    progress.style.transform = 'scaleX(' + Math.min(1, elapsed / duration) + ')';
  }
  function renderScene(previous = -1) {
    if (cleanup !== null) clearTimeout(cleanup);
    scenes.forEach((scene,index) => {
      scene.classList.toggle('is-current', index === selected);
      scene.classList.toggle('is-outgoing', index === previous && previous !== selected && playing && !reduce.matches);
    });
    if (previous !== -1 && previous !== selected) {
      hero.classList.remove('is-transitioning');
      // Restart the cinematic glass sweep without changing layout.
      void hero.offsetWidth;
      hero.classList.add('is-transitioning');
      cleanup = setTimeout(() => {
        scenes.forEach(scene => scene.classList.remove('is-outgoing'));
        hero.classList.remove('is-transitioning');
        cleanup=null;
      }, 1350);
    }
    buttons.forEach((button,index) => button.setAttribute('aria-pressed', String(index === selected)));
    name.textContent = stories[selected][0];
    message.textContent = stories[selected][1];
  }
  function selectScene(index) {
    const previous=selected;
    selected=(index+scenes.length)%scenes.length;
    elapsed=0;
    frameStart=performance.now();
    renderScene(previous);
    renderProgress();
  }
  function tick() {
    const now=performance.now();
    elapsed+=now-frameStart;
    frameStart=now;
    if(elapsed>=duration)selectScene(selected+1);
    else renderProgress();
  }
  function syncPlayback() {
    const run=playing && !document.hidden && visible;
    if(timer !== null){clearInterval(timer);timer=null;}
    hero.classList.toggle('is-running',run);
    hero.classList.toggle('is-paused',!run);
    const label=playing?'Pause animation':'Play animation';
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    toggle.dataset.playing=String(playing);
    if(run){frameStart=performance.now();timer=setInterval(tick,55);}
  }
  toggle.addEventListener('click',()=>{playing=!playing;syncPlayback();});
  buttons.forEach((button,index)=>button.addEventListener('click',()=>selectScene(index)));
  document.addEventListener('visibilitychange',syncPlayback);
  const onPreferenceChange=event=>{if(event.matches){playing=false;syncPlayback();}};
  if(reduce.addEventListener)reduce.addEventListener('change',onPreferenceChange);
  else if(reduce.addListener)reduce.addListener(onPreferenceChange);
  // The reel stops working in the background when the visitor leaves the hero.
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncPlayback();},{threshold:0.08}).observe(hero);
  }
  renderScene();
  renderProgress();
  gallery.hidden=false;
  syncPlayback();
})();
