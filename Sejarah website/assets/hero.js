(() => {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TEXT = 'Sejarah';
  const FONT = '800 %spx "HYPMokGak-Bold", "HYPMokGak B", "Segoe UI", system-ui, sans-serif';
  const POINTER_RADIUS = 130;
  const AUTO_SMASH_MS = 6500;
  const colors = () => {
    const styles = getComputedStyle(document.documentElement);
    const read = name => styles.getPropertyValue(name).trim();
    return [read('--lime') || '#86ece7', read('--sand') || '#bcefeb', read('--orange') || '#ff9a9c', '#fbffff'];
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let particles = [];
  let jellySprites = [];
  let textBox = { x: 0, y: 0, w: 0, h: 0 };
  let start = 0;
  let lastAuto = 0;
  let played = false;
  let frame = 0;
  let previous = 0;
  const pointer = { x: -9999, y: -9999 };

  function makeJellySprite(color) {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 96;
    const gel = sprite.getContext('2d');
    const shine = gel.createRadialGradient(27, 21, 2, 48, 48, 47);
    shine.addColorStop(0, '#ffffff');
    shine.addColorStop(0.12, '#f1ffff');
    shine.addColorStop(0.3, color);
    shine.addColorStop(0.72, color);
    shine.addColorStop(1, '#075267');
    gel.fillStyle = shine;
    gel.beginPath(); gel.ellipse(48, 48, 45, 42, 0, 0, Math.PI * 2); gel.fill();
    gel.fillStyle = 'rgba(255,255,255,.78)';
    gel.beginPath(); gel.ellipse(34, 29, 16, 6, -0.42, 0, Math.PI * 2); gel.fill();
    gel.fillStyle = 'rgba(255,255,255,.96)';
    gel.beginPath(); gel.ellipse(27, 23, 3.5, 2, -0.42, 0, Math.PI * 2); gel.fill();
    return sprite;
  }

  function build(skipIntro) {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    if (!W || !H) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = colors();
    jellySprites = palette.map(makeJellySprite);
    const offscreen = document.createElement('canvas');
    offscreen.width = W;
    offscreen.height = H;
    const paint = offscreen.getContext('2d', { willReadFrequently: true });
    if (!paint) return;

    const narrow = W < 700;
    let size = Math.min(W * 0.34, H * 0.36, 320);
    paint.font = FONT.replace('%s', size);
    let textWidth = paint.measureText(TEXT).width;
    if (textWidth > W * 0.88) {
      size *= (W * 0.88) / textWidth;
      paint.font = FONT.replace('%s', size);
      textWidth = paint.measureText(TEXT).width;
    }

    paint.textAlign = 'center';
    paint.textBaseline = 'middle';
    paint.fillStyle = '#000';
    const centerY = H * (narrow ? 0.27 : 0.3);
    paint.fillText(TEXT, W / 2, centerY);
    textBox = { x: W / 2 - textWidth / 2, y: centerY - size / 2, w: textWidth, h: size };

    const step = Math.max(5, Math.round(size / 24));
    const data = paint.getImageData(0, 0, W, H).data;
    particles = [];
    const maxRadius = Math.max(W, H);
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        const jx = x + (Math.random() - 0.5) * step;
        const jy = y + (Math.random() - 0.5) * step;
        const ix = Math.min(W - 1, Math.max(0, jx | 0));
        const iy = Math.min(H - 1, Math.max(0, jy | 0));
        if (data[(iy * W + ix) * 4 + 3] < 128) continue;
        const angle = Math.random() * 6.283;
        const radius = maxRadius * (0.55 + Math.random() * 0.7);
        const colorIndex = (Math.random() * 4) | 0;
        const particle = {
          homeX: jx,
          homeY: jy,
          colorIndex,
          color: palette[colorIndex],
          size: step * (0.85 + Math.random() * 0.9),
          homeRotation: Math.random() * 6.283,
          rotation: Math.random() * 6.283,
          spin: (Math.random() - 0.5) * 8,
          energy: 0,
          delay: Math.random() * 1.1 + (jx / W) * 0.7
        };
        if (skipIntro || reduce) {
          particle.x = jx;
          particle.y = jy;
          particle.vx = 0;
          particle.vy = 0;
          particle.rotation = particle.homeRotation;
          particle.spin = 0;
          particle.delay = 0;
        } else {
          particle.x = W / 2 + Math.cos(angle) * radius;
          particle.y = H / 2 + Math.sin(angle) * radius;
          const speed = 120 + Math.random() * 220;
          particle.vx = -Math.sin(angle) * speed;
          particle.vy = Math.cos(angle) * speed;
        }
        particles.push(particle);
      }
    }
    particles.sort((a, b) => a.colorIndex - b.colorIndex);

    start = performance.now() / 1000;
    lastAuto = start + 3.4;
    if (skipIntro) played = true;
    if (reduce) draw();
  }

  function jiggle(cx, cy, power) {
    for (const particle of particles) {
      const dx = particle.x - cx;
      const dy = particle.y - cy;
      const distance = Math.sqrt(dx * dx + dy * dy) + 24;
      const falloff = Math.max(0.25, 1.15 - distance / (Math.max(W, H) * 0.7));
      const force = power * (0.35 + Math.random() * 0.9) * falloff;
      particle.vx += (dx / distance) * force + (Math.random() - 0.5) * power * 0.25;
      particle.vy += (dy / distance) * force + (Math.random() - 0.5) * power * 0.25 - power * 0.05;
      particle.energy = 1;
      particle.spin = (Math.random() - 0.5) * 38;
    }
  }

  function update(dt, now) {
    const spring = 28;
    const damping = Math.exp(-dt * 4.6);
    const energyDecay = Math.exp(-dt * 1.7);
    const spinDecay = Math.exp(-dt * 2.6);
    const rotationEase = 1 - Math.exp(-dt * 3.5);

    for (const particle of particles) {
      if (now - start < particle.delay) {
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.rotation += particle.spin * dt;
        continue;
      }
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distanceSquared = dx * dx + dy * dy;
      if (distanceSquared < POINTER_RADIUS * POINTER_RADIUS) {
        const distance = Math.sqrt(distanceSquared) + 0.001;
        const force = 1 - distance / POINTER_RADIUS;
        particle.vx += (dx / distance) * force * force * 2300 * dt;
        particle.vy += (dy / distance) * force * force * 2300 * dt;
        if (force > particle.energy) particle.energy = force;
        particle.spin += (Math.random() - 0.5) * 60 * force;
      }
      particle.vx += (particle.homeX - particle.x) * spring * dt;
      particle.vy += (particle.homeY - particle.y) * spring * dt;
      particle.vx *= damping;
      particle.vy *= damping;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      if (particle.energy > 0.02) {
        particle.x += (Math.random() - 0.5) * particle.energy * 7;
        particle.y += (Math.random() - 0.5) * particle.energy * 7;
      }
      particle.energy *= energyDecay;
      particle.spin *= spinDecay;
      particle.rotation += particle.spin * dt;
      if (particle.energy < 0.15) particle.rotation += (particle.homeRotation - particle.rotation) * rotationEase;
    }

    if (!played && now - start > 3) played = true;
    if (played && now > lastAuto) {
      lastAuto = now + AUTO_SMASH_MS / 1000;
      jiggle(textBox.x + Math.random() * textBox.w, textBox.y + textBox.h * (0.25 + Math.random() * 0.5), 500);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const particle of particles) {
      const stretch = Math.min(0.32, (Math.abs(particle.vx) + Math.abs(particle.vy)) / 2200);
      const radius = particle.size * 0.92;
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(Math.atan2(particle.vy, particle.vx));
      ctx.scale(1 + stretch, 1 - stretch * 0.58);
      ctx.drawImage(jellySprites[particle.colorIndex], -radius, -radius, radius * 2, radius * 2);
      ctx.restore();
    }
  }

  function loop(time) {
    const now = time / 1000;
    const dt = Math.min(0.033, previous ? now - previous : 0.016);
    previous = now;
    update(dt, now);
    draw();
    frame = requestAnimationFrame(loop);
  }

  function setPointer(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
  }

  window.addEventListener('pointermove', setPointer, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (reduce || event.target.closest('a')) return;
    const bounds = canvas.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
    setPointer(event);
    jiggle(pointer.x, pointer.y, 700);
  });
  window.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') pointer.x = pointer.y = -9999;
  });
  document.addEventListener('pointerleave', () => {
    pointer.x = pointer.y = -9999;
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(frame);
      build(true);
      if (!reduce) {
        previous = 0;
        frame = requestAnimationFrame(loop);
      }
    }, 180);
  });

  function startHero() {
    build(false);
    if (!reduce) frame = requestAnimationFrame(loop);
  }

  if (document.readyState === 'complete') startHero();
  else window.addEventListener('load', startHero, { once: true });
})();

