(() => {
  const cover = document.querySelector('.subject-cover');
  const canvas = cover.querySelector('canvas');
  const scene = window.SubjectArt[document.body.dataset.subject];
  if (!scene || !canvas.getContext('2d')) return;

  const [illustrate, caption, description, duration] = scene;
  const context = canvas.getContext('2d');
  const button = document.querySelector('#motion-control');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const clock = { phase: 0 };
  const coverColor = getComputedStyle(cover).backgroundColor;
  let paused = preference.matches;
  let onScreen = true;
  let width, height;

  document.querySelector('#scene-caption').textContent = caption;
  canvas.setAttribute('aria-label', description);
  button.setAttribute('aria-label', 'Jeda animasi');

  function paint() {
    if (!width || !height) return;
    context.save();
    context.scale(canvas.width / width, canvas.height / height);
    // Extend the edge colours across wide plates while keeping lettering and geometry in proportion.
    const scale = Math.min(width / 560, height / 312);
    context.fillStyle = coverColor;
    context.fillRect(0, 0, width, height);
    context.translate((width - 560 * scale) / 2, (height - 312 * scale) / 2);
    context.scale(scale, scale);
    context.beginPath();
    context.rect(0, 0, 560, 312);
    context.clip();
    illustrate(context, clock.phase);
    context.restore();
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    paint();
  }

  const timeline = gsap.timeline({paused: true, repeat: -1});
  timeline.to(clock, {phase: 1, duration, ease: 'none', onUpdate: paint});

  function syncPlayback() {
    timeline.paused(paused || !onScreen || document.hidden);
    button.dataset.paused = String(paused);
    button.textContent = paused ? 'Mainkan' : 'Jeda';
    button.setAttribute('aria-label', paused ? 'Mainkan animasi' : 'Jeda animasi');
  }

  button.addEventListener('click', () => { paused = !paused; syncPlayback(); });
  preference.addEventListener('change', () => { paused = preference.matches; syncPlayback(); });
  document.addEventListener('visibilitychange', syncPlayback);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; syncPlayback(); }).observe(cover);
  resize();
  syncPlayback();
})();
