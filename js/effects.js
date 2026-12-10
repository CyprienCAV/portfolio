/**
 * ============================================================================
 * EFFETS INTERACTIFS V2 — Spotlight curseur, Tilt 3D & Compteurs animés
 * ============================================================================
 * Respecte automatiquement `prefers-reduced-motion` et désactive le tilt 3D
 * sur les appareils tactiles (`pointer: coarse`).
 */

const REDUCED_MOTION = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_FINE_POINTER = () => window.matchMedia('(pointer: fine)').matches;

/**
 * Initialise les événements délégués (une seule fois) pour Spotlight & Tilt 3D
 * afin de fonctionner automatiquement sur toutes les vues rendues dynamiquement.
 */
export function initInteractiveEffects() {
  if (!IS_FINE_POINTER()) return;

  document.addEventListener(
    'pointermove',
    (e) => {
      if (REDUCED_MOTION()) return;

      // 1. Cursor Spotlight on Bento / Document / Mission / Project cards
      const spotCard = e.target.closest('.spotlight-card');
      if (spotCard) {
        const rect = spotCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotCard.style.setProperty('--mouse-x', `${x}px`);
        spotCard.style.setProperty('--mouse-y', `${y}px`);
      }

      // 2. Subtle 3D Tilt on tilt-card elements
      const tiltCard = e.target.closest('.tilt-card');
      if (tiltCard) {
        const rect = tiltCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = (px * 7).toFixed(2);
        const rotateX = (-py * 6).toFixed(2);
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

/**
 * Anime en douceur les compteurs numériques `[data-count-to]` présents dans
 * la vue nouvellement montée.
 */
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

    const duration = 680;
    const start = performance.now();

    function tick(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (elapsed < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  });
}
