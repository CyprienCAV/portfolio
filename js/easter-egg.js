/**
 * ============================================================================
 * EASTER EGG SYNCHROTRON + CONSOLE DÉVELOPPEUR (F12)
 * ============================================================================
 * - Bannière ASCII stylisée Ambre/Cuivre dans la console DevTools.
 * - Mode « Injection Faisceau Synchrotron » déclenchable via :
 *     • Commande terminal `synchrotron` ou `boost-beam`
 *     • Bouton caché sur la page 404 diagnostic (`boost-beam` / `inspect-packet`)
 *     • Code Konami (↑ ↑ ↓ ↓ ← → ← → B A) n'importe où sur le site
 */

import { SITE_CONFIG } from './config.js';
import { I18N } from './i18n.js';

const KONAMI_SEQ = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
];

export function printDevConsoleSignature() {
  const ascii = `
   ██████╗
  ██╔════╝   Cyprien Cavoli — Portfolio SysOps V3.0
  ██║        IT Network Apprentice @ ESRF · BSc ASRBD EPSI
  ██║        Grenoble, France
  ╚██████╗
   ╚═════╝   github.com/cypriencav · linkedin.com/in/cyprien-cavoli
`;
  console.log('%c' + ascii, 'color: #f59e0b; font-weight: bold; font-family: monospace;');
  console.log(
    '%c[SYSOPS]%c Bienvenue dans les DevTools ! Curieux ou recruteur tech ?\n' +
      `→ LinkedIn : ${SITE_CONFIG.links.linkedin}\n` +
      `→ GitHub   : ${SITE_CONFIG.links.github}\n` +
      "→ Indice   : Essayez la commande 'synchrotron' ou 'nmap cyprien' dans le terminal (ou le code Konami ↑↑↓↓←→←→BA).",
    'background: #f59e0b; color: #09090b; font-weight: 700; padding: 2px 6px; border-radius: 4px;',
    'color: #e4e4e7; font-family: monospace; line-height: 1.6;'
  );
}

export function initEasterEgg({ bannerEl, getLang, onBoostChange }) {
  if (!bannerEl) return null;

  let active = false;
  let konamiPos = 0;

  function renderBanner() {
    const t = I18N[getLang()].easterEgg;
    const titleEl = bannerEl.querySelector('[data-ee-title]');
    const msgEl = bannerEl.querySelector('[data-ee-msg]');
    const statsEl = bannerEl.querySelector('[data-ee-stats]');
    const exitBtn = bannerEl.querySelector('[data-ee-exit]');

    if (titleEl) titleEl.textContent = t.title;
    if (msgEl) msgEl.textContent = t.desc;
    if (statsEl) statsEl.textContent = t.stats;
    if (exitBtn) exitBtn.textContent = t.exitBtn;
  }

  function activate() {
    active = true;
    renderBanner();
    document.documentElement.setAttribute('data-beam-boost', 'true');
    bannerEl.classList.add('is-active');
    bannerEl.setAttribute('aria-hidden', 'false');
    onBoostChange?.(true);
  }

  function deactivate() {
    active = false;
    document.documentElement.removeAttribute('data-beam-boost');
    bannerEl.classList.remove('is-active');
    bannerEl.setAttribute('aria-hidden', 'true');
    onBoostChange?.(false);
  }

  bannerEl.querySelector('[data-ee-exit]')?.addEventListener('click', deactivate);

  // Global Konami Code listener (ignored inside text inputs)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const key = e.key.toLowerCase();
    if (key === KONAMI_SEQ[konamiPos]) {
      konamiPos += 1;
      if (konamiPos === KONAMI_SEQ.length) {
        konamiPos = 0;
        if (active) deactivate();
        else activate();
      }
    } else {
      konamiPos = key === KONAMI_SEQ[0] ? 1 : 0;
    }
  });

  return {
    activate,
    deactivate,
    isActive: () => active,
    refreshLanguage: () => active && renderBanner(),
  };
}
