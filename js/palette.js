/**
 * ============================================================================
 * PALETTE DE COMMANDES RAPIDE V3 (Ctrl + K / Cmd + K)
 * ============================================================================
 * Navigation 7 pages + Outils SysOps (Calculateur CIDR, Mode Recruteur 30s),
 * Documents PDF.js, QR Code, vCard, Commandes Terminal & Mode Éco/Perf.
 */

import { SITE_CONFIG } from './config.js';
import { I18N, ROUTE_ORDER } from './i18n.js';
import { CERTIFICATIONS } from './data.js';
import { ICONS } from './icons.js';

const ROUTE_ICONS = {
  accueil: 'home',
  parcours: 'briefcase',
  epsi: 'graduation',
  esrf: 'atom',
  projets: 'layers',
  veille: 'compass',
  contact: 'mail',
};

export function createCommandPalette({
  backdropEl,
  inputEl,
  listEl,
  getLang,
  onNavigate,
  onOpenRecruiter,
  onOpenCidr,
  onOpenQr,
  onDownloadVcard,
  onOpenCv,
  onOpenPdf,
  onRunTerminalCmd,
  onCopyEmail,
  onToggleLang,
  onToggleTheme,
  onToggleEco,
}) {
  if (!backdropEl || !inputEl || !listEl) return null;

  let filteredItems = [];
  let selectedIndex = 0;

  function buildCatalog() {
    const lang = getLang();
    const tNav = I18N[lang].nav;
    const tPal = I18N[lang].palette;
    const tDesc = I18N[lang].nextPage.descriptions;

    const pages = ROUTE_ORDER.map((route) => ({
      id: `page-${route}`,
      group: tPal.groups.pages,
      icon: ROUTE_ICONS[route] || 'arrowRight',
      title: tNav[route],
      sub: tDesc[route],
      keywords: `${route} ${tNav[route]} ${tDesc[route]}`,
      shortcut: `#/${route}`,
      action: () => onNavigate(route),
    }));

    const tools = [
      {
        id: 'tool-recruiter',
        group: tPal.groups.tools,
        icon: 'sparkles',
        title: tPal.items.recruiter.title,
        sub: tPal.items.recruiter.sub,
        keywords: 'recruiter recruteur rh 30s synthese summary print imprimer',
        shortcut: '30s',
        action: () => onOpenRecruiter(),
      },
      {
        id: 'tool-cidr',
        group: tPal.groups.tools,
        icon: 'calc',
        title: tPal.items.cidr.title,
        sub: tPal.items.cidr.sub,
        keywords: 'cidr subnet ip ipv4 mask wildcard broadcast calculateur calculator reseau',
        shortcut: '/24',
        action: () => onOpenCidr(),
      },
    ];

    const actions = [
      {
        id: 'act-cv-preview',
        group: tPal.groups.actions,
        icon: 'eye',
        title: tPal.items.openCv.title,
        sub: tPal.items.openCv.sub,
        keywords: 'cv resume pdf preview lire apercu',
        shortcut: 'PDF',
        action: () => onOpenCv(),
      },
      {
        id: 'act-cv-download',
        group: tPal.groups.actions,
        icon: 'download',
        title: tPal.items.downloadCv.title,
        sub: tPal.items.downloadCv.sub,
        keywords: 'cv resume download telecharger pdf',
        shortcut: '↓',
        action: () => {
          const a = document.createElement('a');
          a.href = SITE_CONFIG.cv.path;
          a.download = SITE_CONFIG.cv.downloadFilename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        },
      },
      {
        id: 'act-qr',
        group: tPal.groups.actions,
        icon: 'qr',
        title: tPal.items.qrShare.title,
        sub: tPal.items.qrShare.sub,
        keywords: 'qr qrcode share partager mobile entretien scan',
        shortcut: 'QR',
        action: () => onOpenQr(),
      },
      {
        id: 'act-vcard',
        group: tPal.groups.actions,
        icon: 'userPlus',
        title: tPal.items.vcard.title,
        sub: tPal.items.vcard.sub,
        keywords: 'vcard vcf contact ajouter telephone carnet',
        shortcut: 'VCF',
        action: () => onDownloadVcard(),
      },
      {
        id: 'act-copy-email',
        group: tPal.groups.actions,
        icon: 'copy',
        title: tPal.items.copyEmail.title,
        sub: tPal.items.copyEmail.sub,
        keywords: 'email mail contact copy copier cyprien',
        shortcut: '@',
        action: () => onCopyEmail(),
      },
      ...CERTIFICATIONS.map((c) => ({
        id: `cert-${c.id}`,
        group: tPal.groups.actions,
        icon: 'award',
        title: c[lang].title,
        sub: `${c.issuer} · ${c[lang].date}`,
        keywords: `cisco cert certification pdf ${c[lang].title}`,
        shortcut: 'PDF',
        action: () => onOpenPdf(c.pdfPath, c[lang].title, c.downloadName),
      })),
    ];

    const terminalCmds = [
      {
        id: 'term-nmap',
        group: tPal.groups.terminal,
        icon: 'terminal',
        title: tPal.items.termNmap.title,
        sub: tPal.items.termNmap.sub,
        keywords: 'terminal bash nmap scan ports skills',
        shortcut: '$',
        action: () => onRunTerminalCmd('nmap cyprien'),
      },
      {
        id: 'term-trace',
        group: tPal.groups.terminal,
        icon: 'terminal',
        title: tPal.items.termTrace.title,
        sub: tPal.items.termTrace.sub,
        keywords: 'terminal bash traceroute master epsi parcours',
        shortcut: '$',
        action: () => onRunTerminalCmd('traceroute master'),
      },
      {
        id: 'term-ping',
        group: tPal.groups.terminal,
        icon: 'terminal',
        title: tPal.items.termPing.title,
        sub: tPal.items.termPing.sub,
        keywords: 'terminal bash ping esrf latency synchrotron',
        shortcut: '$',
        action: () => onRunTerminalCmd('ping esrf'),
      },
      {
        id: 'term-subnet',
        group: tPal.groups.terminal,
        icon: 'terminal',
        title: tPal.items.termSubnet.title,
        sub: tPal.items.termSubnet.sub,
        keywords: 'terminal bash subnet cidr ipv4 mask',
        shortcut: '$',
        action: () => onRunTerminalCmd('subnet 10.20.0.0/22'),
      },
    ];

    const prefs = [
      {
        id: 'pref-lang',
        group: tPal.groups.prefs,
        icon: 'globe',
        title: tPal.items.switchLang.title,
        sub: tPal.items.switchLang.sub,
        keywords: 'langue language fr en english francais translate',
        shortcut: lang === 'fr' ? 'EN' : 'FR',
        action: () => onToggleLang(),
      },
      {
        id: 'pref-theme',
        group: tPal.groups.prefs,
        icon: 'sun',
        title: tPal.items.switchTheme.title,
        sub: tPal.items.switchTheme.sub,
        keywords: 'theme dark light clair sombre mode',
        shortcut: '◐',
        action: () => onToggleTheme(),
      },
      {
        id: 'pref-eco',
        group: tPal.groups.prefs,
        icon: 'zap',
        title: tPal.items.toggleEco.title,
        sub: tPal.items.toggleEco.sub,
        keywords: 'eco perf performance batterie animations canvas aurora',
        shortcut: 'ECO',
        action: () => onToggleEco(),
      },
    ];

    return [...tools, ...pages, ...actions, ...terminalCmds, ...prefs];
  }

  function renderList(query = '') {
    const lang = getLang();
    const q = query.trim().toLowerCase();
    const catalog = buildCatalog();

    filteredItems = q
      ? catalog.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.sub.toLowerCase().includes(q) ||
            item.keywords.toLowerCase().includes(q)
        )
      : catalog;

    selectedIndex = 0;

    if (filteredItems.length === 0) {
      listEl.innerHTML = `<div class="palette-empty">${I18N[lang].palette.noResults}</div>`;
      return;
    }

    let html = '';
    let lastGroup = null;

    filteredItems.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="palette-group-label">${item.group}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button
          type="button"
          class="palette-item ${idx === selectedIndex ? 'is-selected' : ''}"
          data-palette-idx="${idx}"
          role="option"
          aria-selected="${idx === selectedIndex}"
        >
          <div class="palette-item-left">
            <span class="palette-item-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.arrowRight}</span>
            <div>
              <div class="palette-item-title">${item.title}</div>
              <div class="palette-item-sub">${item.sub}</div>
            </div>
          </div>
          <span class="kbd-badge">${item.shortcut}</span>
        </button>
      `;
    });

    listEl.innerHTML = html;
  }

  function updateSelection(nextIdx) {
    if (filteredItems.length === 0) return;
    selectedIndex = (nextIdx + filteredItems.length) % filteredItems.length;
    const buttons = listEl.querySelectorAll('[data-palette-idx]');
    buttons.forEach((btn, idx) => {
      const selected = idx === selectedIndex;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-selected', String(selected));
      if (selected) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  function executeSelected() {
    const item = filteredItems[selectedIndex];
    if (!item) return;
    close();
    item.action();
  }

  function open() {
    const lang = getLang();
    inputEl.placeholder = I18N[lang].palette.placeholder;
    inputEl.value = '';
    renderList('');
    backdropEl.classList.add('is-open');
    backdropEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(() => inputEl.focus());
  }

  function close() {
    backdropEl.classList.remove('is-open');
    backdropEl.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function isOpen() {
    return backdropEl.classList.contains('is-open');
  }

  inputEl.addEventListener('input', () => renderList(inputEl.value));
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSelection(selectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSelection(selectedIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeSelected();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  });

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-palette-idx]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-palette-idx'));
    if (!Number.isNaN(idx)) {
      selectedIndex = idx;
      executeSelected();
    }
  });

  backdropEl.addEventListener('click', (e) => {
    if (e.target === backdropEl) close();
  });

  return { open, close, isOpen, refresh: () => isOpen() && renderList(inputEl.value) };
}
