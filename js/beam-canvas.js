/**
 * ============================================================================
 * LIVING CANVAS V3 — Faisceau Synchrotron, Impulsions Fibre & Ondes au Clic
 * ============================================================================
 * - Anneaux orbitaux et arcs lumineux ambre/cuivre inspirés de l'ESRF
 * - Paquets lumineux circulant entre les nœuds comme dans une fibre optique
 * - Onde circulaire cuivrée déclenchée à chaque clic du visiteur
 * - Supporte Mode Éco/Perf (`setEco`) et Mode Boost Easter Egg (`setBoost`)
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
  let ecoMode = document.documentElement.getAttribute('data-eco') === 'true';
  let boostMode = false;

  const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
  let rings = [];
  let nodes = [];
  let packets = [];
  const ripples = [];

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          ring: 'rgba(180, 83, 9, 0.085)',
          arcTip: 'rgba(180, 83, 9, 0.52)',
          copper: 'rgba(194, 65, 12, 0.28)',
          node: 'rgba(180, 83, 9, 0.30)',
          link: 'rgba(180, 83, 9, 0.11)',
          packet: 'rgba(217, 119, 6, 0.85)',
          ripple: 'rgba(180, 83, 9, 0.42)',
        }
      : {
          ring: 'rgba(245, 158, 11, 0.068)',
          arcTip: 'rgba(251, 191, 36, 0.78)',
          copper: 'rgba(251, 146, 60, 0.34)',
          node: 'rgba(251, 191, 36, 0.36)',
          link: 'rgba(245, 158, 11, 0.09)',
          packet: 'rgba(251, 191, 36, 0.94)',
          ripple: 'rgba(251, 146, 60, 0.55)',
        };
  }

  function buildScene() {
    const maxDim = Math.max(width, height);
    rings = [
      { radius: maxDim * 0.22, speed: 0.0024, angle: 0.4, span: 0.88, tilt: 0.46, copper: false },
      { radius: maxDim * 0.34, speed: -0.0017, angle: 2.3, span: 0.74, tilt: 0.42, copper: true },
      { radius: maxDim * 0.48, speed: 0.0011, angle: 4.1, span: 0.66, tilt: 0.39, copper: false },
      { radius: maxDim * 0.62, speed: -0.0008, angle: 1.2, span: 0.56, tilt: 0.36, copper: true },
    ];

    const count = Math.max(16, Math.min(34, Math.floor((width * height) / 42000)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.22,
      r: idx % 4 === 0 ? 2.2 : 1.4,
      copper: idx % 3 === 0,
      phase: Math.random() * Math.PI * 2,
    }));
    packets = [];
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
    if (reducedMotion && !ecoMode) renderFrame(false);
  }

  function renderFrame(animate = true) {
    if (ecoMode) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    const pal = getPalette();
    const mult = boostMode ? 3.4 : 1;
    ctx.clearRect(0, 0, width, height);

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    const cx = width * 0.56 + (pointer.x - 0.5) * 34;
    const cy = height * 0.36 + (pointer.y - 0.5) * 26;

    // 1. Synchrotron elliptical rings & traveling photon beams
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.18);

    for (const ring of rings) {
      if (animate) ring.angle += ring.speed * mult;
      const rx = ring.radius;
      const ry = ring.radius * ring.tilt;

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = pal.ring;
      ctx.lineWidth = boostMode ? 1.4 : 1;
      ctx.stroke();

      const steps = 24;
      for (let i = 0; i < steps; i += 1) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const a0 = ring.angle - ring.span * (1 - t0);
        const a1 = ring.angle - ring.span * (1 - t1);

        ctx.beginPath();
        ctx.moveTo(Math.cos(a0) * rx, Math.sin(a0) * ry);
        ctx.lineTo(Math.cos(a1) * rx, Math.sin(a1) * ry);
        ctx.strokeStyle = ring.copper ? pal.copper : pal.arcTip;
        ctx.globalAlpha = Math.pow(t1, 2.2) * (boostMode ? 0.95 : 0.72);
        ctx.lineWidth = (boostMode ? 1.8 : 1.1) + t1 * 1.4;
        ctx.stroke();
      }

      ctx.globalAlpha = boostMode ? 1 : 0.85;
      ctx.fillStyle = pal.arcTip;
      ctx.beginPath();
      ctx.arc(Math.cos(ring.angle) * rx, Math.sin(ring.angle) * ry, boostMode ? 3.3 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // 2. Fiber nodes, subtle links & traveling optical packets
    const maxDist = Math.min(200, Math.max(130, width * 0.14));
    const px = pointer.x * width;
    const py = pointer.y * height;
    const edges = [];

    for (const n of nodes) {
      if (animate) {
        n.x += n.vx * mult;
        n.y += n.vy * mult;
        n.phase += 0.018;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        const dx = px - n.x;
        const dy = py - n.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 34000 && distSq > 400) {
          n.x += dx * 0.0008;
          n.y += dy * 0.0008;
        }
      }
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          ctx.strokeStyle = pal.link;
          ctx.globalAlpha = (1 - dist / maxDist) * (boostMode ? 1.4 : 1);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if (animate && edges.length < 36) edges.push([a, b]);
        }
      }
    }
    ctx.globalAlpha = 1;

    const maxPackets = boostMode ? 12 : 5;
    if (animate && edges.length > 0 && packets.length < maxPackets && Math.random() < (boostMode ? 0.14 : 0.045)) {
      const [from, to] = edges[Math.floor(Math.random() * edges.length)];
      packets.push({ from, to, t: 0, speed: (0.014 + Math.random() * 0.012) * mult });
    }

    for (let i = packets.length - 1; i >= 0; i -= 1) {
      const p = packets[i];
      p.t += p.speed;
      if (p.t >= 1) {
        packets.splice(i, 1);
        continue;
      }
      const x = p.from.x + (p.to.x - p.from.x) * p.t;
      const y = p.from.y + (p.to.y - p.from.y) * p.t;
      ctx.fillStyle = pal.packet;
      ctx.beginPath();
      ctx.arc(x, y, boostMode ? 2.8 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const n of nodes) {
      ctx.globalAlpha = 0.55 + Math.sin(n.phase) * 0.35;
      ctx.fillStyle = n.copper ? pal.copper : pal.node;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Expanding copper click ripples
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.r += boostMode ? 4.2 : 2.8;
      rp.alpha *= 0.94;
      if (rp.alpha < 0.02 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = pal.ripple;
      ctx.globalAlpha = rp.alpha;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    if (paused || ecoMode || reducedMotion) {
      rafId = null;
      return;
    }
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

  // Trigger subtle copper wave wherever the visitor clicks
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (ecoMode || reducedMotion) return;
      if (ripples.length < 8) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 135, alpha: 0.72 });
      }
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (!paused && !ecoMode && !reducedMotion && !rafId) {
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
  if (!ecoMode && !reducedMotion) loop();

  return {
    redraw: () => renderFrame(!reducedMotion && !ecoMode),
    setEco(enabled) {
      ecoMode = Boolean(enabled);
      if (ecoMode) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx.clearRect(0, 0, width, height);
      } else if (!reducedMotion && !paused && !rafId) {
        loop();
      }
    },
    setBoost(enabled) {
      boostMode = Boolean(enabled);
      if (boostMode && !ecoMode && !reducedMotion) {
        ripples.push({ x: width * 0.5, y: height * 0.4, r: 12, maxR: Math.max(width, height) * 0.55, alpha: 0.85 });
      }
    },
  };
}
