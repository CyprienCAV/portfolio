/**
 * ============================================================================
 * EFFETS INTERACTIFS V3 — Grille Curseur, Spotlight, Tilt 3D & Compteurs
 * ============================================================================
 * Respecte automatiquement `prefers-reduced-motion`, Mode Éco (`data-eco`)
 * et désactive les effets curseur/tilt sur les appareils tactiles.
 */

const REDUCED_MOTION = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.getAttribute('data-eco') === 'true';

const IS_FINE_POINTER = () => window.matchMedia('(pointer: fine)').matches;

export function initInteractiveEffects() {
  if (!IS_FINE_POINTER()) return;

  document.addEventListener(
    'pointermove',
    (e) => {
      if (REDUCED_MOTION()) return;

      // 1. Global cursor coords for architectural grid & soft ambient halo
      document.body.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.body.style.setProperty('--cursor-y', `${e.clientY}px`);

      // 2. Cursor Spotlight on Bento / Document / Mission / Project cards
      const spotCard = e.target.closest?.('.spotlight-card');
      if (spotCard) {
        const rect = spotCard.getBoundingClientRect();
        spotCard.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        spotCard.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }

      // 3. Subtle 3D Tilt on tilt-card elements
      const tiltCard = e.target.closest?.('.tilt-card');
      if (tiltCard) {
        const rect = tiltCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (px * 6.5).toFixed(2);
        const rotateX = (-py * 5.5).toFixed(2);
        tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const tiltCard = e.target.closest?.('.tilt-card');
      if (tiltCard && !tiltCard.contains(e.relatedTarget)) {
        tiltCard.style.transform = '';
      }
    },
    { passive: true }
  );
}

export function animateCounters(rootEl) {
  if (!rootEl) return;
  const counters = rootEl.querySelectorAll('[data-count-to]');
  const reduced = REDUCED_MOTION();

  counters.forEach((el) => {
    const target = Number(el.getAttribute('data-count-to'));
    const prefix = el.getAttribute('data-count-prefix') || '';
    const suffix = el.getAttribute('data-count-suffix') || '';

    if (Number.isNaN(target) || reduced) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 640;
    const start = performance.now();

    function tick(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (elapsed < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  });
}
