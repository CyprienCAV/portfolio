/**
 * ============================================================================
 * CONTRÔLEUR PRINCIPAL SPA V2 — Routeur Hash, Modales, Palette Ctrl+K,
 * Visionneuse PDF modernisée, Thème Carbone/Ambre & Traduction FR/EN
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
import {
  renderContactView,
  renderEpsiView,
  renderEsrfMissionsHtml,
  renderEsrfView,
  renderHomeView,
  renderParcoursExperiencesHtml,
  renderParcoursView,
  renderProjectsGridHtml,
  renderProjectsView,
  renderWatchView,
} from './views.js';

/* ---------- Safe LocalStorage Helpers ---------- */
function readStorage(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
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

/* ---------- App State ---------- */
const state = {
  route: 'accueil',
  lang: readStorage('portfolio-lang', 'fr') === 'en' ? 'en' : 'fr',
  theme: readStorage('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark',
  parcoursFilter: 'all',
  esrfFilter: 'all',
  projectFilter: 'all',
  activeProjectId: null,
  activeProjectTab: 'context',
  terminalHistoryCache: [],
};

let beamController = null;
let terminalController = null;
let paletteController = null;
let toastTimer = null;
let pdfLoadTimer = null;
let pendingTerminalCmd = null;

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

/* ---------- Hash Parsing & Navigation ---------- */
function parseRouteFromHash() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  return ROUTE_ORDER.includes(raw) ? raw : 'accueil';
}

function isFormKeyConfigured() {
  const key = (SITE_CONFIG.contactForm.accessKey || '').trim();
  return key.length > 0 && key !== 'YOUR_ACCESS_KEY';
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

function mountCurrentView({ animateTransition = false } = {}) {
  const appView = document.getElementById('appView');
  if (!appView) return;

  // Preserve executed terminal commands if leaving Accueil
  if (terminalController) {
    state.terminalHistoryCache = terminalController.getExecutedCommands();
    terminalController = null;
  }

  const doRender = () => {
    let html = '';
    switch (state.route) {
      case 'parcours':
        html = renderParcoursView(state.lang, state.parcoursFilter);
        break;
      case 'epsi':
        html = renderEpsiView(state.lang);
        break;
      case 'esrf':
        html = renderEsrfView(state.lang, state.esrfFilter);
        break;
      case 'projets':
        html = renderProjectsView(state.lang, state.projectFilter);
        break;
      case 'veille':
        html = renderWatchView(state.lang);
        break;
      case 'contact':
        html = renderContactView(state.lang, isFormKeyConfigured());
        break;
      case 'accueil':
      default:
        html = renderHomeView(state.lang);
        break;
    }

    appView.innerHTML = html;
    updateActiveNavLinks();
    updateDocumentMeta();

    // Scroll cleanly to top on route change
    if (animateTransition) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Bind per-view interactive widgets
    animateCounters(appView);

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
        onNavigate: (r) => navigateTo(r),
        initialCommands: state.terminalHistoryCache,
      });

      if (pendingTerminalCmd && terminalController) {
        const cmdToRun = pendingTerminalCmd;
        pendingTerminalCmd = null;
        terminalController.runCommand(cmdToRun);
      }
    }

    if (state.route === 'contact') {
      bindContactForm();
    }
  };

  const existing = appView.querySelector('.page-view');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    mountCurrentView({ animateTransition: true });
  } else if (pendingTerminalCmd && terminalController) {
    const cmd = pendingTerminalCmd;
    pendingTerminalCmd = null;
    terminalController.runCommand(cmd);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ---------- Theme & Language Controllers ---------- */
function applyTheme(theme, notify = false) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  writeStorage('portfolio-theme', state.theme);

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

  document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-choice') === state.lang);
  });

  applyTheme(state.theme, false);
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

  if (notify) {
    showToast(I18N[state.lang].toast.langChanged);
  }
}

function toggleLanguage(notify = true) {
  const next = state.lang === 'fr' ? 'en' : 'fr';
  applyLanguage(next, notify);
  return next;
}

/* ---------- Modals: Project Tabbed Documentation & Modern PDF Viewer ---------- */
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

  // Rich tabbed navigation for detailed projects (EPSI Bot & SpaceFarm), clean single-flow for PDF / upcoming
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
          previewLabel: tPdf.preview,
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
          <span>${tPdf.preview} PDF</span>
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

function isLikelyMobilePdfBlocked() {
  const narrow = window.innerWidth <= 680;
  const mobileUA = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '');
  return narrow || mobileUA;
}

function openPdfModal(path, title, downloadName = '') {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfModalFrame');
  const loader = document.getElementById('pdfModalLoader');
  const mobileCard = document.getElementById('pdfMobileCard');
  const titleEl = document.getElementById('pdfModalTitle');
  const newTabLink = document.getElementById('pdfNewTabLink');
  const downloadLink = document.getElementById('pdfDownloadLink');
  const mobileOpenLink = document.getElementById('pdfMobileOpenLink');
  const mobileDownloadLink = document.getElementById('pdfMobileDownloadLink');
  const fallbackDownload = document.getElementById('pdfFallbackDownload');

  if (!modal || !frame) return;

  const safeDownload = downloadName || path.split('/').pop() || 'document.pdf';
  if (titleEl) titleEl.textContent = title;
  if (newTabLink) newTabLink.href = path;
  if (downloadLink) {
    downloadLink.href = path;
    downloadLink.setAttribute('download', safeDownload);
  }
  if (mobileOpenLink) mobileOpenLink.href = path;
  if (mobileDownloadLink) {
    mobileDownloadLink.href = path;
    mobileDownloadLink.setAttribute('download', safeDownload);
  }
  if (fallbackDownload) {
    fallbackDownload.href = path;
    fallbackDownload.setAttribute('download', safeDownload);
  }

  const loadInlineFrame = () => {
    if (mobileCard) mobileCard.classList.remove('is-forced-show');
    frame.style.display = 'block';
    loader?.classList.remove('is-hidden');

    const hideLoader = () => loader?.classList.add('is-hidden');
    frame.onload = hideLoader;
    window.clearTimeout(pdfLoadTimer);
    pdfLoadTimer = window.setTimeout(hideLoader, 1600);
    frame.src = `${path}#view=FitH`;
  };

  if (isLikelyMobilePdfBlocked() && mobileCard) {
    frame.src = 'about:blank';
    frame.style.display = 'none';
    loader?.classList.add('is-hidden');
    mobileCard.classList.add('is-forced-show');

    const tryInlineBtn = document.getElementById('pdfMobileTryInline');
    if (tryInlineBtn) {
      tryInlineBtn.onclick = loadInlineFrame;
    }
  } else {
    loadInlineFrame();
  }

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lockBodyScroll();
  modal.querySelector('.modal-close')?.focus();
}

function closePdfModal() {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfModalFrame');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  window.clearTimeout(pdfLoadTimer);
  if (frame) frame.src = 'about:blank';
  unlockBodyScroll();
}

function openCvPreview() {
  openPdfModal(
    SITE_CONFIG.cv.path,
    I18N[state.lang].contact.cvBoxTitle,
    SITE_CONFIG.cv.downloadFilename
  );
}

/* ---------- Copy Email ---------- */
async function copyEmailAddress(buttonEl = null) {
  const email = SITE_CONFIG.email;
  const tCards = I18N[state.lang].contact.cards;
  const tToast = I18N[state.lang].toast;

  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {
      copied = false;
    }
  }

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
  document.addEventListener('click', (e) => {
    // Open Command Palette
    if (e.target.closest('[data-action="open-palette"]')) {
      navCtrl?.setDrawerOpen(false);
      paletteController?.open();
      return;
    }

    // Open CV PDF preview
    if (e.target.closest('[data-action="open-cv"]')) {
      e.preventDefault();
      navCtrl?.setDrawerOpen(false);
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

    // Open PDF modal (CV, Cisco certs, Project PDF reports)
    const pdfBtn = e.target.closest('[data-open-pdf]');
    if (pdfBtn) {
      const path = pdfBtn.getAttribute('data-open-pdf');
      const title = pdfBtn.getAttribute('data-pdf-title') || 'Document PDF';
      const downloadName = pdfBtn.getAttribute('data-pdf-download') || '';
      if (path) openPdfModal(path, title, downloadName);
      return;
    }

    // Parcours filter (in-place update)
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

    // ESRF mission pole filter (in-place update)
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

    // Projects category filter (in-place update)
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
      } else if (document.getElementById('pdfModal')?.classList.contains('is-open')) {
        closePdfModal();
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

  // Hash Router Listener
  window.addEventListener('hashchange', () => {
    const nextRoute = parseRouteFromHash();
    if (nextRoute !== state.route) {
      state.route = nextRoute;
      mountCurrentView({ animateTransition: true });
    }
  });
}

/* ---------- Bootstrap ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const navCtrl = initShellNavigation();
  initInteractiveEffects();
  beamController = initBeamCanvas('beamCanvas');

  paletteController = createCommandPalette({
    backdropEl: document.getElementById('commandPalette'),
    inputEl: document.getElementById('paletteInput'),
    listEl: document.getElementById('paletteList'),
    getLang: () => state.lang,
    onNavigate: (route) => navigateTo(route),
    onOpenCv: openCvPreview,
    onOpenPdf: (path, title, dl) => openPdfModal(path, title, dl),
    onRunTerminalCmd: (cmd) => navigateTo('accueil', { runTerminal: cmd }),
    onCopyEmail: () => copyEmailAddress(null),
    onToggleLang: () => toggleLanguage(true),
    onToggleTheme: () => toggleTheme(true),
  });

  bindGlobalEvents(navCtrl);

  // Normalize initial hash cleanly to #/accueil if missing
  if (!window.location.hash || !ROUTE_ORDER.includes(parseRouteFromHash())) {
    state.route = 'accueil';
    window.history.replaceState(null, '', '#/accueil');
  } else {
    state.route = parseRouteFromHash();
  }

  applyShellTranslations();
  mountCurrentView({ animateTransition: false });
});
