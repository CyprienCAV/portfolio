/**
 * ============================================================================
 * FOND ANIMÉ SIGNATURE — « Faisceau Ambre & Cuivre » (Inspiration Synchrotron)
 * ============================================================================
 * Dessine des anneaux orbitaux subtils, des arcs lumineux ambre/cuivre en
 * révolution et des micro-particules réagissant doucement au curseur.
 * Respecte `prefers-reduced-motion`, s'adapte au thème Clair/Sombre et se met
 * en pause lorsque l'onglet est masqué.
 */

export function initBeamCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let paused = false;

  const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
  let rings = [];
  let particles = [];

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          ring: 'rgba(180, 83, 9, 0.085)',
          arcStart: 'rgba(180, 83, 9, 0)',
          arcMid: 'rgba(217, 119, 6, 0.28)',
          arcTip: 'rgba(180, 83, 9, 0.55)',
          particle: 'rgba(180, 83, 9, 0.32)',
          copper: 'rgba(194, 65, 12, 0.24)',
        }
      : {
          ring: 'rgba(245, 158, 11, 0.065)',
          arcStart: 'rgba(245, 158, 11, 0)',
          arcMid: 'rgba(251, 146, 60, 0.24)',
          arcTip: 'rgba(251, 191, 36, 0.72)',
          particle: 'rgba(251, 191, 36, 0.36)',
          copper: 'rgba(251, 146, 60, 0.28)',
        };
  }

  function buildScene() {
    const maxDim = Math.max(width, height);
    rings = [
      { radius: maxDim * 0.22, speed: 0.0024, angle: 0.4, span: 0.85, tilt: 0.46, copper: false },
      { radius: maxDim * 0.34, speed: -0.0017, angle: 2.3, span: 0.72, tilt: 0.42, copper: true },
      { radius: maxDim * 0.48, speed: 0.0011, angle: 4.1, span: 0.65, tilt: 0.39, copper: false },
      { radius: maxDim * 0.62, speed: -0.0008, angle: 1.2, span: 0.55, tilt: 0.36, copper: true },
    ];

    const count = Math.max(18, Math.min(42, Math.floor((width * height) / 36000)));
    particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.22,
      r: idx % 4 === 0 ? 2.1 : 1.35,
      copper: idx % 3 === 0,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildScene();
    if (reducedMotion) {
      renderFrame(false);
    }
  }

  function renderFrame(animate = true) {
    const pal = getPalette();
    ctx.clearRect(0, 0, width, height);

    // Smooth parallax easing
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    const cx = width * 0.56 + (pointer.x - 0.5) * 34;
    const cy = height * 0.36 + (pointer.y - 0.5) * 26;

    // Draw synchrotron-inspired elliptical storage rings & luminous beam arcs
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.18);

    for (const ring of rings) {
      if (animate) ring.angle += ring.speed;

      const rx = ring.radius;
      const ry = ring.radius * ring.tilt;

      // Subtle guide ring
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = pal.ring;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Luminous traveling beam arc
      const steps = 26;
      for (let i = 0; i < steps; i += 1) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const a0 = ring.angle - ring.span * (1 - t0);
        const a1 = ring.angle - ring.span * (1 - t1);

        const x0 = Math.cos(a0) * rx;
        const y0 = Math.sin(a0) * ry;
        const x1 = Math.cos(a1) * rx;
        const y1 = Math.sin(a1) * ry;

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = ring.copper ? pal.copper : pal.arcTip;
        ctx.globalAlpha = Math.pow(t1, 2.2) * 0.72;
        ctx.lineWidth = 1.1 + t1 * 1.3;
        ctx.stroke();
      }

      // Leading beam photon head
      const hx = Math.cos(ring.angle) * rx;
      const hy = Math.sin(ring.angle) * ry;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = pal.arcTip;
      ctx.beginPath();
      ctx.arc(hx, hy, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.globalAlpha = 1;

    // Ambient warm amber/copper particles with subtle mouse drift
    const px = pointer.x * width;
    const py = pointer.y * height;

    for (const p of particles) {
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.018;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const dx = px - p.x;
        const dy = py - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 36000 && distSq > 400) {
          p.x += dx * 0.0009;
          p.y += dy * 0.0009;
        }
      }

      const twinkle = 0.55 + Math.sin(p.phase) * 0.35;
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = p.copper ? pal.copper : pal.particle;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    if (paused || reducedMotion) return;
    renderFrame(true);
    rafId = window.requestAnimationFrame(loop);
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (width > 0 && height > 0) {
        pointer.tx = e.clientX / width;
        pointer.ty = e.clientY / height;
      }
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused && !reducedMotion && !rafId) {
      loop();
    } else if (paused && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 150);
  });

  resize();
  if (!reducedMotion) {
    loop();
  }

  return {
    redraw: () => renderFrame(!reducedMotion),
  };
}
