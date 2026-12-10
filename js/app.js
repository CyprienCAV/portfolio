/**
 * ============================================================================
 * APPLICATION PRINCIPALE — Portfolio Cyprien Cavoli
 * ============================================================================
 * Gère : Thème Clair/Sombre, Traduction instantanée FR/EN, rendu dynamique des
 * sections, filtres interactifs, modales Projets & Visionneuse PDF, copie
 * d'e-mail avec Toast, et formulaire de contact sans backend (Web3Forms /
 * Formspree + fallback mailto:).
 */

import { SITE_CONFIG } from './config.js';
import { I18N } from './i18n.js';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  TECH_WATCH,
} from './data.js';
import { initTopologyCanvas } from './topology.js';
import { createInteractiveTerminal } from './terminal.js';

/* ---------- SVG Icon Library (Zero external icon CDN) ---------- */
const ICONS = {
  network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1.5"/><rect x="2" y="16" width="6" height="6" rx="1.5"/><rect x="16" y="16" width="6" height="6" rx="1.5"/><path d="M12 8v4m0 0H5v4m7-4h7v4"/></svg>`,
  server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1" fill="currentColor"/><circle cx="6" cy="17.5" r="1" fill="currentColor"/><path d="M11 6.5h7M11 17.5h7"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
};

/* ---------- Safe Storage Helpers ---------- */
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
    // Storage disabled in private context — safely ignore
  }
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

/* ---------- Application State ---------- */
const state = {
  lang: readStorage('portfolio-lang', 'fr') === 'en' ? 'en' : 'fr',
  theme: readStorage('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark',
  parcoursFilter: 'all', // 'all' | 'it'
  projectFilter: 'all', // 'all' | 'network' | 'systems' | 'dev' | 'upcoming'
  activeProjectId: null,
  activePdf: null, // { path, title, downloadName }
};

let topologyController = null;
let terminalController = null;
let toastTimer = null;

/* ---------- Toast Notification ---------- */
function showToast(message) {
  const toastEl = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  if (!toastEl || !toastMsg) return;

  toastMsg.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3200);
}

/* ---------- Theme Controller ---------- */
function applyTheme(theme, notify = false) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  writeStorage('portfolio-theme', state.theme);

  const t = I18N[state.lang].nav;
  const themeBtns = document.querySelectorAll('[data-action="toggle-theme"]');
  themeBtns.forEach((btn) => {
    btn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
    const label = state.theme === 'dark' ? t.toggleThemeLight : t.toggleThemeDark;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  });

  topologyController?.redraw();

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

/* ---------- Language Controller (FR / EN) ---------- */
function applyLanguage(lang, notify = false) {
  state.lang = lang === 'en' ? 'en' : 'fr';
  document.documentElement.lang = state.lang;
  writeStorage('portfolio-lang', state.lang);

  const dict = I18N[state.lang];

  // Update <title> and <meta name="description">
  document.title = dict.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

  // Update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getByPath(dict, key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Update HTML-containing [data-i18n-html] elements
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const val = getByPath(dict, key);
    if (typeof val === 'string') {
      el.innerHTML = val;
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = getByPath(dict, key);
    if (typeof val === 'string') {
      el.setAttribute('placeholder', val);
    }
  });

  // Update aria-labels
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getByPath(dict, key);
    if (typeof val === 'string') {
      el.setAttribute('aria-label', val);
    }
  });

  // Update active state on FR / EN toggles
  document.querySelectorAll('[data-lang-choice]').forEach((el) => {
    const choice = el.getAttribute('data-lang-choice');
    el.classList.toggle('is-active', choice === state.lang);
  });

  // Refresh theme toggle tooltips in current language
  applyTheme(state.theme, false);

  // Re-render all dynamic sections
  renderAboutFacts();
  renderSkillsAndCerts();
  renderParcours();
  renderProjectFilters();
  renderProjects();
  renderTechWatch();
  updateFormModeNote();

  // Refresh interactive terminal strings
  terminalController?.refreshLanguage();

  // If a project modal is currently open, re-render it in the new language
  if (state.activeProjectId) {
    renderProjectModalContent(state.activeProjectId);
  }

  if (notify) {
    showToast(dict.toast.langChanged);
  }
}

function toggleLanguage(notify = true) {
  const next = state.lang === 'fr' ? 'en' : 'fr';
  applyLanguage(next, notify);
  return next;
}

/* ---------- Section Renderers ---------- */
function renderAboutFacts() {
  const container = document.getElementById('aboutFactsGrid');
  if (!container) return;
  const facts = I18N[state.lang].about.facts;
  container.innerHTML = facts
    .map(
      (item) => `
      <div class="fact-item">
        <div class="fact-label">${item.label}</div>
        <div class="fact-value">${item.value}</div>
      </div>`
    )
    .join('');
}

function renderSkillsAndCerts() {
  const bentoEl = document.getElementById('skillsBentoGrid');
  if (!bentoEl) return;

  const lang = state.lang;
  const tAbout = I18N[lang].about;

  const skillCardsHtml = SKILL_CATEGORIES.map((cat) => {
    const loc = cat[lang];
    const schematicHtml = cat.hasSchematic
      ? `
        <div class="network-schematic" aria-hidden="true">
          <span class="schematic-node"><span class="watch-feed-dot"></span>WAN / Optics</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">OPNsense FW</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">VLANs · InfiniBand</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">${lang === 'en' ? 'Monitoring' : 'Supervision'}</span>
        </div>`
      : '';

    return `
      <article class="bento-card ${cat.span}">
        <div class="skill-card-head">
          <div class="skill-card-icon-wrap" aria-hidden="true">${ICONS[cat.icon] || ICONS.network}</div>
          <span class="skill-card-code">${cat.code}</span>
        </div>
        <h3 class="skill-card-title">${loc.title}</h3>
        <p class="skill-card-desc">${loc.desc}</p>
        <ul class="tag-list">
          ${loc.tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
        </ul>
        ${schematicHtml}
      </article>
    `;
  }).join('');

  const certsHtml = `
    <article class="bento-card bento-span-12">
      <div class="certs-header">
        <div style="display:flex; align-items:center; gap:0.75rem;">
          <div class="skill-card-icon-wrap" aria-hidden="true">${ICONS.award}</div>
          <div>
            <h3 class="skill-card-title" style="margin-bottom:0.1rem;">${tAbout.certsTitle}</h3>
            <span class="mono" style="font-size:0.74rem; color:var(--text-muted);">${tAbout.certsBadge}</span>
          </div>
        </div>
      </div>
      <div class="certs-grid">
        ${CERTIFICATIONS.map((cert) => {
          const loc = cert[lang];
          return `
            <button type="button" class="cert-card" data-open-pdf="${cert.pdfPath}" data-pdf-title="${loc.title}">
              <div>
                <div class="cert-top">
                  <span class="cert-issuer-pill">${cert.issuer}</span>
                  <span class="cert-date">${loc.date}</span>
                </div>
                <h4 class="cert-title" style="margin-top:0.75rem;">${loc.title}</h4>
                <p class="cert-sub">${loc.sub}</p>
              </div>
              <span class="cert-cta">
                ${tAbout.viewCert}
                ${ICONS.external}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    </article>
  `;

  bentoEl.innerHTML = skillCardsHtml + certsHtml;
}

function renderParcours() {
  const expList = document.getElementById('experienceTimeline');
  const eduList = document.getElementById('educationTimeline');
  const filterBar = document.getElementById('parcoursFilterBar');
  if (!expList || !eduList) return;

  const lang = state.lang;
  const tBg = I18N[lang].background;

  // Update filter buttons
  if (filterBar) {
    const itCount = EXPERIENCES.filter((e) => e.isIT).length;
    filterBar.innerHTML = `
      <button type="button" class="filter-btn ${state.parcoursFilter === 'all' ? 'is-active' : ''}" data-parcours-filter="all" aria-pressed="${state.parcoursFilter === 'all'}">
        <span>${tBg.filterAll}</span>
        <span class="filter-count">${EXPERIENCES.length}</span>
      </button>
      <button type="button" class="filter-btn ${state.parcoursFilter === 'it' ? 'is-active' : ''}" data-parcours-filter="it" aria-pressed="${state.parcoursFilter === 'it'}">
        <span>${tBg.filterIt}</span>
        <span class="filter-count">${itCount}</span>
      </button>
    `;
  }

  const visibleExps =
    state.parcoursFilter === 'it' ? EXPERIENCES.filter((e) => e.isIT) : EXPERIENCES;

  expList.innerHTML = visibleExps
    .map((item) => {
      const loc = item[lang];
      let badgeHtml = '';
      if (item.isCurrent) {
        badgeHtml = `<span class="timeline-badge is-live">● ${tBg.badgeCurrent}</span>`;
      } else if (item.isIT) {
        badgeHtml = `<span class="timeline-badge is-mention">${tBg.badgeIt}</span>`;
      } else {
        badgeHtml = `<span class="timeline-badge">${tBg.badgeOther}</span>`;
      }

      return `
        <li class="timeline-item ${item.isCurrent ? 'is-current' : ''}">
          <div class="timeline-meta">
            <span class="timeline-period">${loc.period}</span>
            ${badgeHtml}
          </div>
          <h4 class="timeline-role">${loc.role}</h4>
          <p class="timeline-org">${loc.org}</p>
          <p class="timeline-desc">${loc.desc}</p>
        </li>
      `;
    })
    .join('');

  eduList.innerHTML = EDUCATION.map((item) => {
    const loc = item[lang];
    let badgeHtml = '';
    if (item.badgeType === 'live') {
      badgeHtml = `<span class="timeline-badge is-live">● ${tBg.badgeCurrent}</span>`;
    } else if (item.badgeType === 'obtained') {
      badgeHtml = `<span class="timeline-badge is-mention">${tBg.badgeObtained}</span>`;
    } else if (item.badgeType === 'mention') {
      badgeHtml = `<span class="timeline-badge is-mention">${tBg.badgeMention}</span>`;
    }

    return `
      <li class="timeline-item ${item.isCurrent ? 'is-current' : ''}">
        <div class="timeline-meta">
          <span class="timeline-period">${loc.period}</span>
          ${badgeHtml}
        </div>
        <h4 class="timeline-role">${loc.degree}</h4>
        <p class="timeline-org">${loc.school}</p>
        <p class="timeline-desc">${loc.desc}</p>
      </li>
    `;
  }).join('');
}

function renderProjectFilters() {
  const filterBar = document.getElementById('projectsFilterBar');
  if (!filterBar) return;

  const tFilters = I18N[state.lang].projects.filters;
  const keys = ['all', 'network', 'systems', 'dev', 'upcoming'];

  filterBar.innerHTML = keys
    .map((key) => {
      const count =
        key === 'all'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.categories.includes(key)).length;
      const active = state.projectFilter === key;
      return `
        <button type="button" class="filter-btn ${active ? 'is-active' : ''}" data-project-filter="${key}" aria-pressed="${active}">
          <span>${tFilters[key]}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    })
    .join('');
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const lang = state.lang;
  const tProj = I18N[lang].projects;

  const filtered =
    state.projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(state.projectFilter));

  grid.innerHTML = filtered
    .map((project) => {
      const loc = project[lang];
      const tags = lang === 'en' && project.enTags ? project.enTags : project.tags;
      const reportBadge = project.reportUrl
        ? `<span class="project-report-dot">${tProj.reportBadge}</span>`
        : '';

      return `
        <article
          class="project-card ${project.upcoming ? 'is-upcoming' : ''}"
          tabindex="0"
          role="button"
          data-open-project="${project.id}"
          aria-label="${loc.title}"
        >
          <div>
            <div class="project-card-top">
              <span class="project-cat-badge">${loc.categoryLabel}</span>
              ${reportBadge}
            </div>
            <h3 class="project-title">${loc.title}</h3>
            <p class="project-summary">${loc.summary}</p>
          </div>
          <div class="project-footer">
            <ul class="tag-list">
              ${tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
            </ul>
            <span class="project-open-hint">
              ${project.upcoming ? tProj.viewRoadmap : tProj.viewDetails}
              ${ICONS.arrowRight}
            </span>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTechWatch() {
  const grid = document.getElementById('watchGrid');
  const pipeline = document.getElementById('watchPipelineSteps');
  if (!grid || !pipeline) return;

  const lang = state.lang;
  const tWatch = I18N[lang].watch;

  grid.innerHTML = TECH_WATCH.map((item) => {
    const loc = item[lang];
    return `
      <article class="watch-card">
        <div>
          <div class="watch-status-row">
            <div class="skill-card-icon-wrap" aria-hidden="true">${ICONS[item.icon] || ICONS.shield}</div>
            <span class="watch-feed-pill">
              <span class="watch-feed-dot"></span>
              ${tWatch.feedActive} · ${item.code}
            </span>
          </div>
          <h3 class="watch-title">${loc.title}</h3>
          <p class="watch-desc">${loc.desc}</p>
        </div>
        <ul class="tag-list">
          ${loc.sources.map((src) => `<li class="tech-tag">${src}</li>`).join('')}
        </ul>
      </article>
    `;
  }).join('');

  pipeline.innerHTML = tWatch.pipelineSteps
    .map((step, idx) => {
      const sep = idx < tWatch.pipelineSteps.length - 1 ? '<span class="pipeline-sep" aria-hidden="true">→</span>' : '';
      return `<span class="pipeline-step">${step}</span>${sep}`;
    })
    .join('');
}

/* ---------- Modal System (Project Details + PDF Viewer) ---------- */
function lockBodyScroll() {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.classList.add('modal-open');
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  const anyOpen = document.querySelector('.modal-backdrop.is-open');
  if (!anyOpen) {
    document.body.classList.remove('modal-open');
    document.body.style.paddingRight = '';
  }
}

function renderProjectModalContent(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const lang = state.lang;
  const loc = project[lang];
  const tags = lang === 'en' && project.enTags ? project.enTags : project.tags;
  const tModal = I18N[lang].modal;

  const badgeEl = document.getElementById('projectModalBadge');
  const titleEl = document.getElementById('projectModalTitle');
  const bodyEl = document.getElementById('projectModalBody');
  const footerActions = document.getElementById('projectModalActions');

  if (badgeEl) {
    badgeEl.textContent = loc.categoryLabel;
    badgeEl.className = `project-cat-badge`;
  }
  if (titleEl) titleEl.textContent = loc.title;

  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="modal-section">
        <div class="modal-section-label">${tModal.objective}</div>
        <p class="modal-text">${loc.objective}</p>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">${tModal.architecture}</div>
        <ul class="modal-bullets">
          ${loc.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-section">
        <div class="modal-section-label">${tModal.stack}</div>
        <ul class="tag-list">
          ${tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  if (footerActions) {
    footerActions.innerHTML = project.reportUrl
      ? `
        <button type="button" class="btn btn-primary btn-sm" data-open-pdf="${project.reportUrl}" data-pdf-title="${loc.title}">
          ${ICONS.fileText}
          <span>${tModal.openReport}</span>
        </button>`
      : '';
  }
}

function openProjectModal(projectId) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  state.activeProjectId = projectId;
  renderProjectModalContent(projectId);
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

function openPdfModal(path, title, downloadName = '') {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfModalFrame');
  const titleEl = document.getElementById('pdfModalTitle');
  const newTabLink = document.getElementById('pdfNewTabLink');
  const downloadLink = document.getElementById('pdfDownloadLink');
  const fallbackDownload = document.getElementById('pdfFallbackDownload');

  if (!modal || !frame) return;

  state.activePdf = { path, title, downloadName };
  if (titleEl) titleEl.textContent = title;
  frame.src = `${path}#view=FitH`;

  if (newTabLink) newTabLink.href = path;
  if (downloadLink) {
    downloadLink.href = path;
    downloadLink.setAttribute('download', downloadName || path.split('/').pop() || 'document.pdf');
  }
  if (fallbackDownload) {
    fallbackDownload.href = path;
    fallbackDownload.setAttribute('download', downloadName || path.split('/').pop() || 'document.pdf');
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
  if (frame) frame.src = 'about:blank';
  state.activePdf = null;
  unlockBodyScroll();
}

function openCvPreview() {
  const title = I18N[state.lang].contact.cvTitle;
  openPdfModal(SITE_CONFIG.cv.path, title, SITE_CONFIG.cv.downloadFilename);
}

/* ---------- Copy Email with Toast ---------- */
async function copyEmailAddress(buttonEl) {
  const email = SITE_CONFIG.email;
  const tContact = I18N[state.lang].contact.cards;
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
      const tempInput = document.createElement('textarea');
      tempInput.value = email;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      copied = document.execCommand('copy');
      document.body.removeChild(tempInput);
    } catch {
      copied = false;
    }
  }

  if (copied) {
    showToast(tToast.emailCopied);
    if (buttonEl) {
      const labelSpan = buttonEl.querySelector('span');
      if (labelSpan) labelSpan.textContent = tContact.copiedBtn;
      window.setTimeout(() => {
        if (labelSpan) labelSpan.textContent = I18N[state.lang].contact.cards.copyBtn;
      }, 2200);
    }
  } else {
    showToast(tToast.emailCopyFail);
  }
}

/* ---------- Serverless Contact Form + Automatic mailto: Fallback ---------- */
function isFormKeyConfigured() {
  const key = (SITE_CONFIG.contactForm.accessKey || '').trim();
  return key.length > 0 && key !== 'YOUR_ACCESS_KEY';
}

function updateFormModeNote() {
  const noteEl = document.getElementById('contactFormNote');
  if (!noteEl) return;
  const tForm = I18N[state.lang].contact.form;
  noteEl.textContent = isFormKeyConfigured() ? tForm.noteDirect : tForm.noteFallback;
}

function setFormFeedback(type, message) {
  const statusEl = document.getElementById('contactFormStatus');
  if (!statusEl) return;
  statusEl.className = `form-status is-visible ${type === 'error' ? 'is-error' : 'is-success'}`;
  statusEl.textContent = message;
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const tForm = I18N[state.lang].contact.form;

    const formData = new FormData(form);
    // Honeypot spam check
    if (formData.get('botcheck')) return;

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormFeedback('error', tForm.errorValidation);
      return;
    }

    // Automatic mailto: fallback while accessKey is still placeholder
    if (!isFormKeyConfigured()) {
      const bodyText = `${message}\n\n---\n${name} (${email})`;
      const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      setFormFeedback('success', tForm.successFallback);
      showToast(tForm.successFallback);
      return;
    }

    // Serverless API Submission (Web3Forms or Formspree)
    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${tForm.sendingBtn}</span>`;

    try {
      const { provider, accessKey } = SITE_CONFIG.contactForm;
      let response;

      if (provider === 'formspree') {
        response = await fetch(`https://formspree.io/f/${encodeURIComponent(accessKey)}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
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
      }

      if (response.ok) {
        form.reset();
        setFormFeedback('success', tForm.successDirect);
        showToast(tForm.successDirect);
      } else {
        setFormFeedback('error', tForm.errorGeneric);
      }
    } catch {
      setFormFeedback('error', tForm.errorGeneric);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
}

/* ---------- Navigation, Mobile Drawer, Scroll Spy & Reveal ---------- */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
  }

  mobileToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.contains('is-open');
    setDrawerOpen(!isOpen);
  });

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer || e.target.closest('a') || e.target.closest('[data-close-drawer]')) {
      setDrawerOpen(false);
    }
  });

  // Sticky navbar elevation on scroll
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active section Scroll-Spy
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section], .mobile-nav-link[data-section]');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-section') === id);
        });
      });
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => spyObserver.observe(sec));

  // Scroll Reveal animations (low threshold + generous rootMargin so tall sections reveal immediately)
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
  );

  const revealIfInView = () => {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120 && rect.bottom > -120) {
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      }
    });
  };

  revealEls.forEach((el) => revealObserver.observe(el));
  window.addEventListener('scroll', revealIfInView, { passive: true });
  window.addEventListener('hashchange', revealIfInView);
  revealIfInView();

  return { setDrawerOpen };
}

/* ---------- Global Event Delegation ---------- */
function bindGlobalEvents(navCtrl) {
  // Static CV download links from config
  document.querySelectorAll('[data-cv-download]').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.cv.path);
    link.setAttribute('download', SITE_CONFIG.cv.downloadFilename);
  });

  document.addEventListener('click', (e) => {
    // Open CV preview modal
    if (e.target.closest('[data-action="open-cv"]')) {
      e.preventDefault();
      navCtrl?.setDrawerOpen(false);
      openCvPreview();
      return;
    }

    // Theme toggle
    if (e.target.closest('[data-action="toggle-theme"]')) {
      toggleTheme(true);
      return;
    }

    // Language switch button
    const langBtn = e.target.closest('[data-lang-choice]');
    if (langBtn) {
      const targetLang = langBtn.getAttribute('data-lang-choice');
      if (targetLang && targetLang !== state.lang) {
        applyLanguage(targetLang, true);
      }
      return;
    }

    // Copy email
    const copyBtn = e.target.closest('[data-action="copy-email"]');
    if (copyBtn) {
      copyEmailAddress(copyBtn);
      return;
    }

    // Parcours filter
    const parcoursBtn = e.target.closest('[data-parcours-filter]');
    if (parcoursBtn) {
      state.parcoursFilter = parcoursBtn.getAttribute('data-parcours-filter') || 'all';
      renderParcours();
      return;
    }

    // Project category filter
    const projFilterBtn = e.target.closest('[data-project-filter]');
    if (projFilterBtn) {
      state.projectFilter = projFilterBtn.getAttribute('data-project-filter') || 'all';
      renderProjectFilters();
      renderProjects();
      return;
    }

    // Open PDF modal (certs or project reports)
    const pdfTrigger = e.target.closest('[data-open-pdf]');
    if (pdfTrigger) {
      const path = pdfTrigger.getAttribute('data-open-pdf');
      const title = pdfTrigger.getAttribute('data-pdf-title') || 'Document PDF';
      if (path) openPdfModal(path, title);
      return;
    }

    // Open project detail modal
    const projectCard = e.target.closest('[data-open-project]');
    if (projectCard) {
      const projectId = projectCard.getAttribute('data-open-project');
      if (projectId) openProjectModal(projectId);
      return;
    }

    // Close modals via close button or backdrop
    if (e.target.closest('[data-close-project-modal]') || e.target.id === 'projectModal') {
      closeProjectModal();
      return;
    }

    if (e.target.closest('[data-close-pdf-modal]') || e.target.id === 'pdfModal') {
      closePdfModal();
    }
  });

  // Keyboard support for project cards & Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.getElementById('pdfModal')?.classList.contains('is-open')) {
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
}

/* ---------- Bootstrap ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const navCtrl = initNavigation();
  topologyController = initTopologyCanvas('heroTopologyCanvas');

  terminalController = createInteractiveTerminal({
    outputEl: document.getElementById('terminalOutput'),
    inputEl: document.getElementById('terminalInput'),
    formEl: document.getElementById('terminalForm'),
    chipsContainer: document.getElementById('terminalChips'),
    getLang: () => state.lang,
    onOpenCv: openCvPreview,
    onToggleTheme: () => toggleTheme(false),
    onToggleLang: () => toggleLanguage(false),
  });

  bindGlobalEvents(navCtrl);
  initContactForm();

  // Initial theme & language render
  applyTheme(state.theme, false);
  applyLanguage(state.lang, false);
});
