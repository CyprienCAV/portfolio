/**
 * ============================================================================
 * TOPOLOGIE RÉSEAU ANIMÉE — Canvas Hero léger et adaptatif (Dark / Light)
 * ============================================================================
 * Dessine un graphe topologique sobre (nœuds, liens fibre, impulsions de
 * paquets) en arrière-plan du Hero. Respecte `prefers-reduced-motion` et se
 * met en pause automatiquement hors viewport.
 */

export function initTopologyCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let isVisible = true;
  let nodes = [];
  let pulses = [];
  const pointer = { x: -9999, y: -9999 };

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          node: 'rgba(2, 132, 199, 0.42)',
          nodeCore: 'rgba(3, 105, 161, 0.72)',
          line: 'rgba(2, 132, 199, 0.14)',
          pulse: 'rgba(2, 132, 199, 0.85)',
          grid: 'rgba(15, 23, 42, 0.035)',
        }
      : {
          node: 'rgba(56, 189, 248, 0.45)',
          nodeCore: 'rgba(125, 211, 252, 0.85)',
          line: 'rgba(56, 189, 248, 0.12)',
          pulse: 'rgba(56, 189, 248, 0.92)',
          grid: 'rgba(148, 163, 184, 0.04)',
        };
  }

  function createNodes() {
    const area = width * height;
    const count = Math.max(18, Math.min(44, Math.floor(area / 24000)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: idx % 5 === 0 ? 2.6 : 1.7,
      hub: idx % 5 === 0,
    }));
    pulses = [];
  }

  function resize() {
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createNodes();
    if (reducedMotion) {
      renderFrame(false);
    }
  }

  function drawSubtleBlueprintGrid(palette) {
    const step = 64;
    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = step; x < width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = step; y < height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();
  }

  function renderFrame(animate = true) {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);
    drawSubtleBlueprintGrid(palette);

    const maxDist = Math.min(185, Math.max(125, width * 0.14));
    const activeEdges = [];

    if (animate) {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 12 || node.x > width - 12) node.vx *= -1;
        if (node.y < 12 || node.y > height - 12) node.vy *= -1;

        // Gentle pointer attraction
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 28000 && distSq > 400) {
          node.x += dx * 0.0014;
          node.y += dy * 0.0014;
        }
      }
    }

    // Draw topological links
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = 1 - dist / maxDist;
          ctx.strokeStyle = palette.line;
          ctx.globalAlpha = Math.max(0.15, alpha);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (animate && activeEdges.length < 40) {
            activeEdges.push([a, b]);
          }
        }
      }
    }
    ctx.globalAlpha = 1;

    // Occasionally emit a subtle packet pulse along a link
    if (animate && activeEdges.length > 0 && pulses.length < 5 && Math.random() < 0.045) {
      const [from, to] = activeEdges[Math.floor(Math.random() * activeEdges.length)];
      pulses.push({ from, to, t: 0, speed: 0.014 + Math.random() * 0.012 });
    }

    // Render & advance pulses
    for (let i = pulses.length - 1; i >= 0; i -= 1) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const px = p.from.x + (p.to.x - p.from.x) * p.t;
      const py = p.from.y + (p.to.y - p.from.y) * p.t;

      ctx.fillStyle = palette.pulse;
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Render network nodes
    for (const node of nodes) {
      ctx.fillStyle = node.hub ? palette.nodeCore : palette.node;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();

      if (node.hub) {
        ctx.strokeStyle = palette.node;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 3.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function loop() {
    if (!isVisible || reducedMotion) return;
    renderFrame(true);
    rafId = window.requestAnimationFrame(loop);
  }

  // Track pointer over hero subtly
  const hero = canvas.parentElement;
  hero?.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });
  hero?.addEventListener('mouseleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  // Pause animation when hero leaves viewport
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !reducedMotion && !rafId) {
        loop();
      } else if (!isVisible && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 140);
  });

  resize();
  if (!reducedMotion) {
    loop();
  }

  return {
    redraw: () => renderFrame(!reducedMotion),
  };
}
