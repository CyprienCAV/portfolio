/**
 * ============================================================================
 * CONTRÔLEUR PRINCIPAL SPA V3 — Living UI, Lecteur PDF.js Custom, Schéma ESRF
 * Draw.io, Flux CERT-FR & GitHub Live, Calculateur CIDR, Synthèse Recruteur
 * 30s, QR/vCard, Mode Éco/Perf, Routeur 404 Diagnostic, Easter Egg & PWA
 * ============================================================================
 */

import { SITE_CONFIG } from './config.js';
import { I18N, ROUTE_ORDER } from './i18n.js';
import { PROJECTS } from './data.js';
import { ICONS, renderPdfBox } from './icons.js';
import { initBeamCanvas } from './beam-canvas.js';
import { animateCounters, initInteractiveEffects } from './effects.js';
import { createInteractiveTerminal } from './terminal.js';
import { createCommandPalette } from './palette.js';
import { createCustomPdfModal, hydratePdfBoxes } from './pdf-viewer.js';
import { mountEsrfDiagram } from './esrf-diagram.js';
import { calculateSubnet } from './cidr.js';
import { renderQrSvg } from './qrcode.js';
import { downloadVCard } from './vcard.js';
import { initEasterEgg, printDevConsoleSignature } from './easter-egg.js';
import {
  renderCidrResultsHtml,
  renderContactView,
  renderEpsiView,
  renderEsrfMissionsHtml,
  renderEsrfView,
  renderHomeView,
  renderNotFoundView,
  renderParcoursExperiencesHtml,
  renderParcoursSkillsHtml,
  renderParcoursView,
  renderProjectsGridHtml,
  renderProjectsView,
  renderRecruiterModalBody,
  renderWatchView,
} from './views.js';

const PORTFOLIO_PUBLIC_URL = 'https://cypriencav.github.io/portfolio/';

/* ---------- Safe LocalStorage Helpers ---------- */
function readStorage(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private browsing mode fallback
  }
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function getInitialEcoState() {
  const saved = readStorage('portfolio-eco', null);
  if (saved === 'true') return true;
  if (saved === 'false') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ---------- App State ---------- */
const state = {
  route: 'accueil',
  badPath: '',
  lang: readStorage('portfolio-lang', 'fr') === 'en' ? 'en' : 'fr',
  theme: readStorage('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark',
  eco: getInitialEcoState(),
  parcoursFilter: 'all',
  skillLevelFilter: 'all',
  esrfFilter: 'all',
  projectFilter: 'all',
  activeProjectId: null,
  activeProjectTab: 'context',
  terminalHistoryCache: [],
  certFrData: null,
  githubStats: null,
};

let beamController = null;
let terminalController = null;
let paletteController = null;
let pdfViewerController = null;
let easterEggController = null;
let toastTimer = null;
let progressTimer = null;
let pendingTerminalCmd = null;
let lastQrSvgMarkup = '';

/* ---------- Toast ---------- */
function showToast(message) {
  const toastEl = document.getElementById('toastNotification');
  const msgEl = document.getElementById('toastMessage');
  if (!toastEl || !msgEl) return;
  msgEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
}

/* ---------- Data Feeds (CERT-FR & GitHub Auto-Synced JSONs) ---------- */
async function loadFeeds() {
  const fetchJson = async (url) => {
    try {
      const resp = await fetch(url, { cache: 'no-cache' });
      if (!resp.ok) return null;
      return await resp.json();
    } catch {
      return null;
    }
  };

  const [certData, ghData] = await Promise.all([
    fetchJson('./data/cert-fr.json'),
    fetchJson('./data/github-stats.json'),
  ]);

  let needsRerender = false;
  if (certData && !state.certFrData) {
    state.certFrData = certData;
    if (state.route === 'veille') needsRerender = true;
  }
  if (ghData && !state.githubStats) {
    state.githubStats = ghData;
    if (state.route === 'projets') needsRerender = true;
  }

  if (needsRerender) {
    mountCurrentView({ animateTransition: false });
  }
}

/* ---------- Hash Parsing & Navigation ---------- */
function parseHashTarget() {
  const hash = window.location.hash || '';
  const raw = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (!raw) return { route: 'accueil', badPath: '' };
  if (ROUTE_ORDER.includes(raw)) return { route: raw, badPath: '' };
  return { route: '404', badPath: raw };
}

function isFormKeyConfigured() {
  const key = (SITE_CONFIG.contactForm.accessKey || '').trim();
  return key.length > 0 && key !== 'YOUR_ACCESS_KEY';
}

function triggerRouteProgress() {
  const bar = document.getElementById('routeProgressBar');
  if (!bar || state.eco) return;
  bar.classList.remove('is-running');
  // Force reflow so animation restarts cleanly
  void bar.offsetWidth;
  bar.classList.add('is-running');
  window.clearTimeout(progressTimer);
  progressTimer = window.setTimeout(() => bar.classList.remove('is-running'), 520);
}

function updateActiveNavLinks() {
  document.querySelectorAll('[data-nav-route]').forEach((el) => {
    const isActive = el.getAttribute('data-nav-route') === state.route;
    el.classList.toggle('is-active', isActive);
    if (isActive) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

function updateDocumentMeta() {
  const dict = I18N[state.lang].meta;
  document.title = dict.pageTitles[state.route] || dict.siteTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.description);
}

function updateTelemetryFooter(renderMs) {
  const renderEl = document.getElementById('telemetryRenderMs');
  const routeEl = document.getElementById('telemetryRoute');
  const tFoot = I18N[state.lang].footer;

  if (renderEl) {
    renderEl.textContent = `${tFoot.renderLabel}: ${renderMs} ms`;
  }
  if (routeEl) {
    const displayRoute = state.route === '404' ? `#/${state.badPath || '404'} (404)` : `#/${state.route}`;
    routeEl.textContent = displayRoute;
  }
}

function mountCurrentView({ animateTransition = false } = {}) {
  const appView = document.getElementById('appView');
  if (!appView) return;

  if (terminalController) {
    state.terminalHistoryCache = terminalController.getExecutedCommands();
    terminalController = null;
  }

  const doRender = () => {
    const t0 = performance.now();

    // Dynamic per-route Amber/Copper accent nuance
    document.body.setAttribute('data-route', state.route);

    let html = '';
    switch (state.route) {
      case 'parcours':
        html = renderParcoursView(state.lang, state.parcoursFilter, state.skillLevelFilter);
        break;
      case 'epsi':
        html = renderEpsiView(state.lang);
        break;
      case 'esrf':
        html = renderEsrfView(state.lang, state.esrfFilter);
        break;
      case 'projets':
        html = renderProjectsView(state.lang, state.projectFilter, state.githubStats);
        break;
      case 'veille':
        html = renderWatchView(state.lang, state.certFrData);
        break;
      case 'contact':
        html = renderContactView(state.lang, isFormKeyConfigured());
        break;
      case '404':
        html = renderNotFoundView(state.lang, state.badPath);
        break;
      case 'accueil':
      default:
        html = renderHomeView(state.lang);
        break;
    }

    appView.innerHTML = html;
    updateActiveNavLinks();
    updateDocumentMeta();

    if (animateTransition) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      triggerRouteProgress();
    }

    animateCounters(appView);
    hydratePdfBoxes(appView, state.lang);

    if (state.route === 'accueil') {
      terminalController = createInteractiveTerminal({
        outputEl: document.getElementById('terminalOutput'),
        inputEl: document.getElementById('terminalInput'),
        formEl: document.getElementById('terminalForm'),
        chipsContainer: document.getElementById('terminalChips'),
        getLang: () => state.lang,
        onOpenCv: openCvPreview,
        onToggleTheme: () => toggleTheme(false),
        onToggleLang: () => toggleLanguage(false),
        onToggleEco: () => toggleEcoMode(false),
        onNavigate: (r) => navigateTo(r),
        onTriggerEasterEgg: () => easterEggController?.activate(),
        initialCommands: state.terminalHistoryCache,
      });

      if (pendingTerminalCmd && terminalController) {
        const cmdToRun = pendingTerminalCmd;
        pendingTerminalCmd = null;
        terminalController.runCommand(cmdToRun);
      }
    }

    if (state.route === 'esrf') {
      mountEsrfDiagram(state.lang);
    }

    if (state.route === 'contact') {
      bindContactForm();
    }

    const elapsed = Math.max(0.2, performance.now() - t0).toFixed(1);
    updateTelemetryFooter(elapsed);
  };

  const existing = appView.querySelector('.page-view');
  const reduced = state.eco || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (animateTransition && existing && !reduced) {
    existing.classList.add('is-leaving');
    window.setTimeout(doRender, 150);
  } else {
    doRender();
  }
}

function navigateTo(route, { runTerminal = null } = {}) {
  const target = ROUTE_ORDER.includes(route) ? route : 'accueil';
  if (runTerminal) pendingTerminalCmd = runTerminal;

  const targetHash = `#/${target}`;
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else if (state.route !== target) {
    state.route = target;
    state.badPath = '';
    mountCurrentView({ animateTransition: true });
  } else if (pendingTerminalCmd && terminalController) {
    const cmd = pendingTerminalCmd;
    pendingTerminalCmd = null;
    terminalController.runCommand(cmd);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ---------- Theme, Eco/Perf & Language Controllers ---------- */
function applyEcoMode(enabled, notify = false) {
  state.eco = Boolean(enabled);
  document.documentElement.setAttribute('data-eco', state.eco ? 'true' : 'false');
  writeStorage('portfolio-eco', state.eco ? 'true' : 'false');
  beamController?.setEco(state.eco);

  const ecoBtn = document.getElementById('ecoToggleBtn');
  const tFoot = I18N[state.lang].footer;
  if (ecoBtn) {
    ecoBtn.setAttribute('aria-pressed', String(state.eco));
    const lbl = ecoBtn.querySelector('[data-eco-label]');
    if (lbl) lbl.textContent = state.eco ? tFoot.ecoOn : tFoot.ecoOff;
  }

  if (notify) {
    showToast(state.eco ? I18N[state.lang].toast.ecoEnabled : I18N[state.lang].toast.perfEnabled);
  }
  return state.eco;
}

function toggleEcoMode(notify = true) {
  return applyEcoMode(!state.eco, notify);
}

function applyTheme(theme, notify = false) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  writeStorage('portfolio-theme', state.theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.theme === 'light' ? '#fafaf9' : '#09090b');
  }

  const tNav = I18N[state.lang].nav;
  document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
    btn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
    const label = state.theme === 'dark' ? tNav.toggleThemeLight : tNav.toggleThemeDark;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  });

  beamController?.redraw();

  if (notify) {
    showToast(
      state.theme === 'dark'
        ? I18N[state.lang].toast.themeChangedDark
        : I18N[state.lang].toast.themeChangedLight
    );
  }
}

function toggleTheme(notify = true) {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next, notify);
  return next;
}

function applyShellTranslations() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = getByPath(dict, el.getAttribute('data-i18n'));
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const val = getByPath(dict, el.getAttribute('data-i18n-aria'));
    if (typeof val === 'string') el.setAttribute('aria-label', val);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const val = getByPath(dict, el.getAttribute('data-i18n-placeholder'));
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-choice') === state.lang);
  });

  applyTheme(state.theme, false);
  applyEcoMode(state.eco, false);
  pdfViewerController?.refreshLabels();
  easterEggController?.refreshLanguage();
}

function applyLanguage(lang, notify = false) {
  state.lang = lang === 'en' ? 'en' : 'fr';
  writeStorage('portfolio-lang', state.lang);

  applyShellTranslations();
  mountCurrentView({ animateTransition: false });
  paletteController?.refresh();

  if (state.activeProjectId) {
    renderProjectModal(state.activeProjectId);
  }
  if (document.getElementById('recruiterModal')?.classList.contains('is-open')) {
    renderRecruiterModal();
  }
  if (document.getElementById('cidrModal')?.classList.contains('is-open')) {
    const input = document.getElementById('cidrInput');
    if (input) runCidrCalculation(input.value);
  }

  if (notify) {
    showToast(I18N[state.lang].toast.langChanged);
  }
}

function toggleLanguage(notify = true) {
  const next = state.lang === 'fr' ? 'en' : 'fr';
  applyLanguage(next, notify);
  return next;
}

/* ---------- Modal Scroll Lock Helpers ---------- */
function lockBodyScroll() {
  const sw = window.innerWidth - document.documentElement.clientWidth;
  document.body.classList.add('modal-open');
  if (sw > 0) document.body.style.paddingRight = `${sw}px`;
}

function unlockBodyScroll() {
  const anyModal =
    document.querySelector('.modal-backdrop.is-open') ||
    document.querySelector('.palette-backdrop.is-open');
  if (!anyModal) {
    document.body.classList.remove('modal-open');
    document.body.style.paddingRight = '';
  }
}

/* ---------- Modal 1: Project Tabbed Documentation ---------- */
function renderProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const lang = state.lang;
  const loc = project[lang];
  const tags = lang === 'en' && project.enTags ? project.enTags : project.tags;
  const tProj = I18N[lang].projects;
  const tPdf = I18N[lang].pdf;

  const badgeEl = document.getElementById('projectModalBadge');
  const titleEl = document.getElementById('projectModalTitle');
  const tabsEl = document.getElementById('projectModalTabs');
  const bodyEl = document.getElementById('projectModalBody');
  const footerActions = document.getElementById('projectModalActions');

  if (badgeEl) badgeEl.textContent = loc.categoryLabel;
  if (titleEl) titleEl.textContent = loc.title;

  const tabs = [
    { id: 'context', label: tProj.modalTabs.context },
    { id: 'architecture', label: tProj.modalTabs.architecture },
    { id: 'stack', label: tProj.modalTabs.stack },
    { id: 'takeaways', label: tProj.modalTabs.takeaways },
  ];

  if (tabsEl) {
    if (project.hasRichDocs) {
      tabsEl.style.display = 'flex';
      tabsEl.innerHTML = tabs
        .map(
          (tab) => `
          <button
            type="button"
            class="modal-tab-btn ${state.activeProjectTab === tab.id ? 'is-active' : ''}"
            data-project-tab="${tab.id}"
            role="tab"
            aria-selected="${state.activeProjectTab === tab.id}"
          >${tab.label}</button>`
        )
        .join('');
    } else {
      tabsEl.style.display = 'none';
      tabsEl.innerHTML = '';
    }
  }

  const featuresHtml = `
    <div class="modal-feature-list">
      ${loc.features
        .map(
          (f) => `
        <div class="modal-feature-item">
          <div class="modal-feature-title">${f.title}</div>
          <p class="modal-feature-desc">${f.desc}</p>
        </div>`
        )
        .join('')}
    </div>
  `;

  const stackHtml = `
    <ul class="tag-list">
      ${tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
    </ul>
  `;

  const pdfSectionHtml = project.reportUrl
    ? `
      <div class="modal-section" style="margin-top:1.35rem;">
        <div class="modal-section-label">PDF</div>
        ${renderPdfBox({
          path: project.reportUrl,
          downloadName: project.reportDownloadName,
          title: loc.title,
          subtitle: loc.categoryLabel,
          badge: 'RAPPORT · PDF',
          previewLabel: tPdf.readDoc,
          downloadLabel: tPdf.download,
          wide: true,
        })}
      </div>`
    : '';

  if (bodyEl) {
    if (project.hasRichDocs) {
      if (state.activeProjectTab === 'context') {
        bodyEl.innerHTML = `
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.context}</div>
            <p class="modal-text">${loc.context}</p>
          </div>
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.stack}</div>
            ${stackHtml}
          </div>`;
      } else if (state.activeProjectTab === 'architecture') {
        bodyEl.innerHTML = `
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.architecture}</div>
            ${featuresHtml}
          </div>`;
      } else if (state.activeProjectTab === 'stack') {
        bodyEl.innerHTML = `
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.stack}</div>
            ${stackHtml}
          </div>
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.context}</div>
            <p class="modal-text">${loc.summary}</p>
          </div>`;
      } else {
        bodyEl.innerHTML = `
          <div class="modal-section">
            <div class="modal-section-label">${tProj.modalTabs.takeaways}</div>
            <p class="modal-text">${loc.takeaways}</p>
          </div>`;
      }
    } else {
      bodyEl.innerHTML = `
        <div class="modal-section">
          <div class="modal-section-label">${tProj.modalTabs.context}</div>
          <p class="modal-text">${loc.context}</p>
        </div>
        <div class="modal-section">
          <div class="modal-section-label">${tProj.modalTabs.architecture}</div>
          ${featuresHtml}
        </div>
        <div class="modal-section">
          <div class="modal-section-label">${tProj.modalTabs.stack}</div>
          ${stackHtml}
        </div>
        <div class="modal-section">
          <div class="modal-section-label">${tProj.modalTabs.takeaways}</div>
          <p class="modal-text">${loc.takeaways}</p>
        </div>
        ${pdfSectionHtml}
      `;
      if (project.reportUrl) {
        hydratePdfBoxes(bodyEl, state.lang);
      }
    }
  }

  if (footerActions) {
    let actions = '';
    if (project.repoUrl) {
      actions += `
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${ICONS.github}
          <span>${tProj.githubRepoBtn}</span>
        </a>`;
    }
    if (project.reportUrl) {
      actions += `
        <button type="button" class="btn btn-primary btn-sm" data-open-pdf="${project.reportUrl}" data-pdf-title="${loc.title}" data-pdf-download="${project.reportDownloadName || ''}">
          ${ICONS.eye}
          <span>${tPdf.readDoc}</span>
        </button>`;
    }
    footerActions.innerHTML = actions;
  }
}

function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  state.activeProjectId = projectId;
  state.activeProjectTab = 'context';
  renderProjectModal(projectId);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lockBodyScroll();
  modal.querySelector('.modal-close')?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  state.activeProjectId = null;
  unlockBodyScroll();
}

/* ---------- Modal 2: Custom PDF.js Viewer ---------- */
function openPdfModal(path, title, downloadName = '') {
  pdfViewerController?.open(path, title, downloadName);
}

function closePdfModal() {
  pdfViewerController?.close();
}

function openCvPreview() {
  openPdfModal(
    SITE_CONFIG.cv.path,
    I18N[state.lang].contact.cvBoxTitle,
    SITE_CONFIG.cv.downloadFilename
  );
}

/* ---------- Modal 3: Recruiter Mode « Synthèse 30s » ---------- */
function renderRecruiterModal() {
  const t = I18N[state.lang].recruiter;
  const badge = document.getElementById('recruiterModalBadge');
  const title = document.getElementById('recruiterModalTitle');
  const body = document.getElementById('recruiterModalBody');
  if (badge) badge.textContent = t.badge;
  if (title) title.textContent = t.title;
  if (body) body.innerHTML = renderRecruiterModalBody(state.lang);
}

function openRecruiterModal() {
  const modal = document.getElementById('recruiterModal');
  if (!modal) return;
  renderRecruiterModal();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lockBodyScroll();
  modal.querySelector('.modal-close')?.focus();
}

function closeRecruiterModal() {
  const modal = document.getElementById('recruiterModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('printing-recruiter');
  unlockBodyScroll();
}

function printRecruiterSummary() {
  document.body.classList.add('printing-recruiter');
  const cleanup = () => document.body.classList.remove('printing-recruiter');
  window.addEventListener('afterprint', cleanup, { once: true });
  window.print();
  window.setTimeout(cleanup, 1200);
}

/* ---------- Modal 4: Visual IPv4 / CIDR Calculator ---------- */
function runCidrCalculation(rawInput) {
  const resultsEl = document.getElementById('cidrResults');
  if (!resultsEl) return;
  const res = calculateSubnet(rawInput, state.lang);
  resultsEl.innerHTML = renderCidrResultsHtml(res, state.lang);
}

function openCidrModal(defaultValue = '10.20.0.0/22') {
  const modal = document.getElementById('cidrModal');
  const input = document.getElementById('cidrInput');
  if (!modal || !input) return;
  if (!input.value.trim()) input.value = defaultValue;
  runCidrCalculation(input.value);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lockBodyScroll();
  window.requestAnimationFrame(() => input.focus());
}

function closeCidrModal() {
  const modal = document.getElementById('cidrModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  unlockBodyScroll();
}

/* ---------- Modal 5: Local SVG QR Code Share ---------- */
function openQrModal() {
  const modal = document.getElementById('qrModal');
  const stage = document.getElementById('qrSvgContainer');
  if (!modal || !stage) return;

  if (!lastQrSvgMarkup) {
    lastQrSvgMarkup = renderQrSvg(PORTFOLIO_PUBLIC_URL, { fg: '#09090b', bg: '#ffffff', size: 220 });
  }
  stage.innerHTML = lastQrSvgMarkup;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lockBodyScroll();
  modal.querySelector('.modal-close')?.focus();
}

function closeQrModal() {
  const modal = document.getElementById('qrModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  unlockBodyScroll();
}

function downloadQrSvg() {
  if (!lastQrSvgMarkup) {
    lastQrSvgMarkup = renderQrSvg(PORTFOLIO_PUBLIC_URL, { fg: '#09090b', bg: '#ffffff', size: 280 });
  }
  const blob = new Blob([lastQrSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'QR_Cyprien_Cavoli_Portfolio.svg';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Clipboard Helpers ---------- */
async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function copyEmailAddress(buttonEl = null) {
  const email = SITE_CONFIG.email;
  const tCards = I18N[state.lang].contact.cards;
  const tToast = I18N[state.lang].toast;
  const copied = await copyText(email);

  if (copied) {
    showToast(tToast.emailCopied);
    if (buttonEl) {
      const label = buttonEl.querySelector('span');
      if (label) label.textContent = tCards.copiedBtn;
      window.setTimeout(() => {
        if (label) label.textContent = I18N[state.lang].contact.cards.copyBtn;
      }, 2200);
    }
  } else {
    showToast(tToast.emailCopyFail);
  }
}

/* ---------- Contact Form (Web3Forms / Formspree + mailto: fallback) ---------- */
function bindContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const statusEl = document.getElementById('contactFormStatus');
  if (!form || !submitBtn) return;

  const setStatus = (type, msg) => {
    if (!statusEl) return;
    statusEl.className = `form-status is-visible ${type === 'error' ? 'is-error' : 'is-success'}`;
    statusEl.textContent = msg;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const tForm = I18N[state.lang].contact.form;
    const fd = new FormData(form);
    if (fd.get('botcheck')) return;

    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const subject = String(fd.get('subject') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error', tForm.errorValidation);
      return;
    }

    if (!isFormKeyConfigured()) {
      const bodyText = `${message}\n\n---\n${name} (${email})`;
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      setStatus('success', tForm.successFallback);
      showToast(tForm.successFallback);
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${tForm.sendingBtn}</span>`;

    try {
      const { provider, accessKey } = SITE_CONFIG.contactForm;
      const response =
        provider === 'formspree'
          ? await fetch(`https://formspree.io/f/${encodeURIComponent(accessKey)}`, {
              method: 'POST',
              headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, email, subject, message }),
            })
          : await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
              body: JSON.stringify({
                access_key: accessKey,
                from_name: name,
                email,
                subject: `[Portfolio] ${subject}`,
                message,
              }),
            });

      if (response.ok) {
        form.reset();
        setStatus('success', tForm.successDirect);
        showToast(tForm.successDirect);
      } else {
        setStatus('error', tForm.errorGeneric);
      }
    } catch {
      setStatus('error', tForm.errorGeneric);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
}

/* ---------- Mobile Drawer & Scroll State ---------- */
function initShellNavigation() {
  const navBar = document.getElementById('floatingNav');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
  };

  mobileToggle?.addEventListener('click', () => {
    setDrawerOpen(!mobileDrawer?.classList.contains('is-open'));
  });

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer || e.target.closest('a') || e.target.closest('[data-close-drawer]')) {
      setDrawerOpen(false);
    }
  });

  const onScroll = () => navBar?.classList.toggle('is-scrolled', window.scrollY > 14);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  return { setDrawerOpen };
}

/* ---------- Global Event Delegation ---------- */
function bindGlobalEvents(navCtrl) {
  // CIDR Modal form & live input
  const cidrForm = document.getElementById('cidrForm');
  const cidrInput = document.getElementById('cidrInput');
  cidrForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runCidrCalculation(cidrInput?.value || '');
  });
  cidrInput?.addEventListener('input', () => {
    const val = cidrInput.value.trim();
    if (val.includes('/')) runCidrCalculation(val);
  });

  document.addEventListener('click', async (e) => {
    // Open Command Palette
    if (e.target.closest('[data-action="open-palette"]')) {
      navCtrl?.setDrawerOpen(false);
      paletteController?.open();
      return;
    }

    // Open Recruiter Mode « Synthèse 30s »
    if (e.target.closest('[data-action="open-recruiter"]')) {
      navCtrl?.setDrawerOpen(false);
      openRecruiterModal();
      return;
    }

    // Print Recruiter 30s summary
    if (e.target.closest('[data-action="print-recruiter"]')) {
      printRecruiterSummary();
      return;
    }

    // Recruiter -> Go to contact
    if (e.target.closest('[data-action="recruiter-contact"]')) {
      closeRecruiterModal();
      navigateTo('contact');
      return;
    }

    // Open CIDR Calculator
    if (e.target.closest('[data-action="open-cidr"]')) {
      navCtrl?.setDrawerOpen(false);
      openCidrModal();
      return;
    }

    // CIDR Preset chips
    const cidrPreset = e.target.closest('[data-cidr-preset]');
    if (cidrPreset) {
      const val = cidrPreset.getAttribute('data-cidr-preset') || '10.20.0.0/22';
      if (cidrInput) cidrInput.value = val;
      runCidrCalculation(val);
      return;
    }

    // Open QR Modal
    if (e.target.closest('[data-action="open-qr"]')) {
      openQrModal();
      return;
    }

    // Download QR SVG
    if (e.target.closest('[data-action="download-qr"]')) {
      downloadQrSvg();
      return;
    }

    // Copy Portfolio URL
    if (e.target.closest('[data-action="copy-portfolio-url"]')) {
      const ok = await copyText(PORTFOLIO_PUBLIC_URL);
      if (ok) showToast(I18N[state.lang].toast.urlCopied);
      return;
    }

    // Download vCard (.vcf)
    if (e.target.closest('[data-action="download-vcard"]')) {
      downloadVCard();
      showToast(I18N[state.lang].toast.vcardDownloaded);
      return;
    }

    // Toggle Mode Éco / Perf
    if (e.target.closest('[data-action="toggle-eco"]')) {
      toggleEcoMode(true);
      return;
    }

    // Trigger Synchrotron Easter Egg (from 404 page)
    if (e.target.closest('[data-action="trigger-easter-egg"]')) {
      easterEggController?.activate();
      return;
    }

    // Open CV PDF preview
    if (e.target.closest('[data-action="open-cv"]')) {
      e.preventDefault();
      navCtrl?.setDrawerOpen(false);
      closeRecruiterModal();
      openCvPreview();
      return;
    }

    // Toggle theme
    if (e.target.closest('[data-action="toggle-theme"]')) {
      toggleTheme(true);
      return;
    }

    // Switch FR / EN
    const langBtn = e.target.closest('[data-lang-choice]');
    if (langBtn) {
      const target = langBtn.getAttribute('data-lang-choice');
      if (target && target !== state.lang) applyLanguage(target, true);
      return;
    }

    // Copy email
    const copyBtn = e.target.closest('[data-action="copy-email"]');
    if (copyBtn) {
      copyEmailAddress(copyBtn);
      return;
    }

    // Open Custom PDF.js modal
    const pdfBtn = e.target.closest('[data-open-pdf]');
    if (pdfBtn) {
      const path = pdfBtn.getAttribute('data-open-pdf');
      const title = pdfBtn.getAttribute('data-pdf-title') || 'Document PDF';
      const downloadName = pdfBtn.getAttribute('data-pdf-download') || '';
      if (path) openPdfModal(path, title, downloadName);
      return;
    }

    // Parcours experiences filter (in-place)
    const parcoursBtn = e.target.closest('[data-parcours-filter]');
    if (parcoursBtn) {
      state.parcoursFilter = parcoursBtn.getAttribute('data-parcours-filter') || 'all';
      document.querySelectorAll('[data-parcours-filter]').forEach((b) => {
        const active = b.getAttribute('data-parcours-filter') === state.parcoursFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const listEl = document.getElementById('experienceTimeline');
      if (listEl) listEl.innerHTML = renderParcoursExperiencesHtml(state.lang, state.parcoursFilter);
      return;
    }

    // Parcours skill maturity filter (in-place)
    const skillLevelBtn = e.target.closest('[data-skill-level-filter]');
    if (skillLevelBtn) {
      state.skillLevelFilter = skillLevelBtn.getAttribute('data-skill-level-filter') || 'all';
      document.querySelectorAll('[data-skill-level-filter]').forEach((b) => {
        const active = b.getAttribute('data-skill-level-filter') === state.skillLevelFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const gridEl = document.getElementById('skillsBentoGrid');
      if (gridEl) gridEl.innerHTML = renderParcoursSkillsHtml(state.lang, state.skillLevelFilter);
      return;
    }

    // ESRF mission pole filter (in-place)
    const esrfBtn = e.target.closest('[data-esrf-filter]');
    if (esrfBtn) {
      state.esrfFilter = esrfBtn.getAttribute('data-esrf-filter') || 'all';
      document.querySelectorAll('[data-esrf-filter]').forEach((b) => {
        const active = b.getAttribute('data-esrf-filter') === state.esrfFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const gridEl = document.getElementById('esrfMissionsGrid');
      if (gridEl) gridEl.innerHTML = renderEsrfMissionsHtml(state.lang, state.esrfFilter);
      return;
    }

    // Projects category filter (in-place)
    const projFilterBtn = e.target.closest('[data-project-filter]');
    if (projFilterBtn) {
      state.projectFilter = projFilterBtn.getAttribute('data-project-filter') || 'all';
      document.querySelectorAll('[data-project-filter]').forEach((b) => {
        const active = b.getAttribute('data-project-filter') === state.projectFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const gridEl = document.getElementById('projectsGrid');
      if (gridEl) gridEl.innerHTML = renderProjectsGridHtml(state.lang, state.projectFilter);
      return;
    }

    // Project modal tabs
    const tabBtn = e.target.closest('[data-project-tab]');
    if (tabBtn && state.activeProjectId) {
      state.activeProjectTab = tabBtn.getAttribute('data-project-tab') || 'context';
      renderProjectModal(state.activeProjectId);
      return;
    }

    // Open project modal
    const projectCard = e.target.closest('[data-open-project]');
    if (projectCard) {
      const id = projectCard.getAttribute('data-open-project');
      if (id) openProjectModal(id);
      return;
    }

    // Close modals
    if (e.target.closest('[data-close-project-modal]') || e.target.id === 'projectModal') {
      closeProjectModal();
      return;
    }
    if (e.target.closest('[data-close-pdf-modal]') || e.target.id === 'pdfModal') {
      closePdfModal();
      return;
    }
    if (e.target.closest('[data-close-recruiter-modal]') || e.target.id === 'recruiterModal') {
      closeRecruiterModal();
      return;
    }
    if (e.target.closest('[data-close-cidr-modal]') || e.target.id === 'cidrModal') {
      closeCidrModal();
      return;
    }
    if (e.target.closest('[data-close-qr-modal]') || e.target.id === 'qrModal') {
      closeQrModal();
    }
  });

  // Global Keyboard Shortcuts: Ctrl+K / Cmd+K, Escape, Enter on Project Card
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteController?.isOpen()) {
        paletteController.close();
      } else {
        navCtrl?.setDrawerOpen(false);
        paletteController?.open();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (paletteController?.isOpen()) {
        paletteController.close();
      } else if (pdfViewerController?.isOpen()) {
        closePdfModal();
      } else if (document.getElementById('cidrModal')?.classList.contains('is-open')) {
        closeCidrModal();
      } else if (document.getElementById('qrModal')?.classList.contains('is-open')) {
        closeQrModal();
      } else if (document.getElementById('recruiterModal')?.classList.contains('is-open')) {
        closeRecruiterModal();
      } else if (document.getElementById('projectModal')?.classList.contains('is-open')) {
        closeProjectModal();
      } else {
        navCtrl?.setDrawerOpen(false);
      }
      return;
    }

    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.hasAttribute('data-open-project')) {
      e.preventDefault();
      const id = document.activeElement.getAttribute('data-open-project');
      if (id) openProjectModal(id);
    }
  });

  // Hash Router Listener (supports valid routes AND diagnostic 404)
  window.addEventListener('hashchange', () => {
    const parsed = parseHashTarget();
    if (parsed.route !== state.route || parsed.badPath !== state.badPath) {
      state.route = parsed.route;
      state.badPath = parsed.badPath;
      mountCurrentView({ animateTransition: true });
    }
  });
}

/* ---------- Bootstrap ---------- */
document.addEventListener('DOMContentLoaded', () => {
  printDevConsoleSignature();

  const navCtrl = initShellNavigation();
  initInteractiveEffects();
  beamController = initBeamCanvas('beamCanvas');

  pdfViewerController = createCustomPdfModal({
    modalEl: document.getElementById('pdfModal'),
    getLang: () => state.lang,
    onLockScroll: lockBodyScroll,
    onUnlockScroll: unlockBodyScroll,
  });

  easterEggController = initEasterEgg({
    bannerEl: document.getElementById('easterEggBanner'),
    getLang: () => state.lang,
    onBoostChange: (boosted) => beamController?.setBoost(boosted),
  });

  paletteController = createCommandPalette({
    backdropEl: document.getElementById('commandPalette'),
    inputEl: document.getElementById('paletteInput'),
    listEl: document.getElementById('paletteList'),
    getLang: () => state.lang,
    onNavigate: (route) => navigateTo(route),
    onOpenRecruiter: openRecruiterModal,
    onOpenCidr: () => openCidrModal(),
    onOpenQr: openQrModal,
    onDownloadVcard: () => {
      downloadVCard();
      showToast(I18N[state.lang].toast.vcardDownloaded);
    },
    onOpenCv: openCvPreview,
    onOpenPdf: (path, title, dl) => openPdfModal(path, title, dl),
    onRunTerminalCmd: (cmd) => navigateTo('accueil', { runTerminal: cmd }),
    onCopyEmail: () => copyEmailAddress(null),
    onToggleLang: () => toggleLanguage(true),
    onToggleTheme: () => toggleTheme(true),
    onToggleEco: () => toggleEcoMode(true),
  });

  bindGlobalEvents(navCtrl);

  // Route resolution on boot (empty hash -> #/accueil, unknown hash -> 404 diagnostic)
  if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
    state.route = 'accueil';
    state.badPath = '';
    window.history.replaceState(null, '', '#/accueil');
  } else {
    const parsed = parseHashTarget();
    state.route = parsed.route;
    state.badPath = parsed.badPath;
  }

  applyShellTranslations();
  mountCurrentView({ animateTransition: false });
  loadFeeds();

  // Register Network-First PWA Service Worker
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
