/**
 * ============================================================================
 * MINI-TERMINAL INTERACTIF SYSOPS — Section Hero
 * ============================================================================
 * Supporte la saisie directe, les puces cliquables, l'historique (↑/↓),
 * l'autocomplétion (Tab) et la traduction instantanée FR / EN.
 */

import { SITE_CONFIG } from './config.js';
import { I18N } from './i18n.js';
import { CERTIFICATIONS, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from './data.js';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'experience',
  'projects',
  'certs',
  'contact',
  'cv',
  'theme',
  'lang',
  'clear',
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createInteractiveTerminal({
  outputEl,
  inputEl,
  formEl,
  chipsContainer,
  getLang,
  onOpenCv,
  onToggleTheme,
  onToggleLang,
}) {
  if (!outputEl || !inputEl || !formEl) return null;

  const history = [];
  const executedCommands = [];
  let historyIndex = -1;

  function formatCommandResponse(cmd, lang, silent = false) {
    const t = I18N[lang].hero.terminal;
    const isFr = lang === 'fr';

    switch (cmd) {
      case 'help':
        return escapeHtml(t.helpOutput);

      case 'whoami':
        return isFr
          ? `<span class="term-key">Nom</span>       : Cyprien Cavoli\n<span class="term-key">Poste</span>     : <span class="term-accent">Alternant Technicien Réseau @ ESRF</span> (Grenoble)\n<span class="term-key">Formation</span> : LP ASRBD — Parcours SysOps (EPSI, 2026–2027)\n<span class="term-key">Objectif</span>  : Administrateur Systèmes, Réseaux & Sécurité (2027)\n<span class="term-key">Statut</span>    : <span class="term-ok">● ONLINE</span> — Environnement international`
          : `<span class="term-key">Name</span>      : Cyprien Cavoli\n<span class="term-key">Role</span>      : <span class="term-accent">Network Technician Apprentice @ ESRF</span> (Grenoble)\n<span class="term-key">Degree</span>    : BSc ASRBD — SysOps Track (EPSI, 2026–2027)\n<span class="term-key">Goal 2027</span> : Systems, Network & Security Administrator\n<span class="term-key">Status</span>    : <span class="term-ok">● ONLINE</span> — International research facility`;

      case 'skills':
        return SKILL_CATEGORIES.map((cat) => {
          const loc = cat[lang];
          return `<span class="term-accent">[${cat.code}]</span> <span class="term-key">${escapeHtml(loc.title)}</span>\n  ${escapeHtml(loc.tags.join(' · '))}`;
        }).join('\n');

      case 'experience': {
        const itExps = EXPERIENCES.filter((e) => e.isIT);
        return itExps
          .map((e) => {
            const loc = e[lang];
            const dot = e.isCurrent ? '<span class="term-ok">●</span>' : '<span class="term-accent">○</span>';
            return `${dot} <span class="term-key">${escapeHtml(loc.period)}</span> — ${escapeHtml(loc.role)}\n  ${escapeHtml(loc.org)}`;
          })
          .join('\n');
      }

      case 'projects':
        return PROJECTS.filter((p) => !p.upcoming)
          .map((p) => {
            const loc = p[lang];
            const tags = lang === 'en' && p.enTags ? p.enTags : p.tags;
            return `<span class="term-accent">▸</span> <span class="term-key">${escapeHtml(loc.title)}</span>\n  [${escapeHtml(tags.slice(0, 4).join(', '))}]`;
          })
          .join('\n');

      case 'certs':
        return CERTIFICATIONS.map((c) => {
          const loc = c[lang];
          return `<span class="term-ok">✓</span> <span class="term-key">${escapeHtml(loc.title)}</span> (${escapeHtml(loc.date)})`;
        }).join('\n');

      case 'contact':
        return isFr
          ? `<span class="term-key">Email</span>     : <span class="term-accent">${SITE_CONFIG.email}</span>\n<span class="term-key">LinkedIn</span>  : ${SITE_CONFIG.links.linkedinDisplay}\n<span class="term-key">GitHub</span>    : ${SITE_CONFIG.links.githubDisplay}\n<span class="term-key">Mobilité</span>  : Grenoble · Transports en commun (Présentiel / Télétravail)`
          : `<span class="term-key">Email</span>     : <span class="term-accent">${SITE_CONFIG.email}</span>\n<span class="term-key">LinkedIn</span>  : ${SITE_CONFIG.links.linkedinDisplay}\n<span class="term-key">GitHub</span>    : ${SITE_CONFIG.links.githubDisplay}\n<span class="term-key">Mobility</span>  : Grenoble · Public Transit (On-site / Remote)`;

      case 'cv':
        if (!silent) onOpenCv?.();
        return `<span class="term-ok">✓</span> ${escapeHtml(t.cvOpened)}`;

      case 'theme': {
        const nextTheme = silent ? document.documentElement.getAttribute('data-theme') : onToggleTheme?.();
        return `<span class="term-ok">✓</span> ${escapeHtml(t.themeSwitched(nextTheme))}`;
      }

      case 'lang': {
        const nextLang = silent ? lang : onToggleLang?.();
        const nextT = I18N[nextLang || lang].hero.terminal;
        return `<span class="term-ok">✓</span> ${escapeHtml(nextT.langSwitched)}`;
      }

      default:
        return `<span class="term-warn">${escapeHtml(t.unknownCmd(cmd))}</span>`;
    }
  }

  function appendEntry(commandText, htmlOutput) {
    const entry = document.createElement('div');
    entry.className = 'term-entry';
    entry.innerHTML = `
      <div class="term-cmd-line">
        <span class="term-prompt">cyprien@esrf-net:~$</span>
        <span class="term-cmd-text">${escapeHtml(commandText)}</span>
      </div>
      <div class="term-out">${htmlOutput}</div>
    `;
    outputEl.appendChild(entry);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function renderAllEntries() {
    const lang = getLang();
    const t = I18N[lang].hero.terminal;
    outputEl.innerHTML = '';

    if (executedCommands.length === 0) {
      appendEntry('whoami', formatCommandResponse('whoami', lang, true));
      const hint = document.createElement('div');
      hint.className = 'term-out';
      hint.style.marginTop = '0.35rem';
      hint.innerHTML = `<span class="term-accent">#</span> ${escapeHtml(t.welcomeHint)}`;
      outputEl.appendChild(hint);
      return;
    }

    for (const cmd of executedCommands) {
      appendEntry(cmd, formatCommandResponse(cmd, lang, true));
    }
  }

  function runCommand(rawCmd) {
    const cleaned = rawCmd.trim().toLowerCase();
    if (!cleaned) return;

    history.unshift(cleaned);
    historyIndex = -1;

    if (cleaned === 'clear' || cleaned === 'cls') {
      executedCommands.length = 0;
      outputEl.innerHTML = '';
      return;
    }

    executedCommands.push(cleaned);
    const lang = getLang();
    const responseHtml = formatCommandResponse(cleaned, lang, false);
    if (cleaned !== 'lang') {
      appendEntry(cleaned, responseHtml);
    }
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    runCommand(val);
  });

  // Focus input when clicking terminal output area (unless selecting text)
  outputEl.addEventListener('click', () => {
    if (!window.getSelection()?.toString()) {
      inputEl.focus();
    }
  });

  // Command history (Up / Down) & Tab autocomplete
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      if (history.length > 0) {
        e.preventDefault();
        historyIndex = Math.min(history.length - 1, historyIndex + 1);
        inputEl.value = history[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        e.preventDefault();
        historyIndex -= 1;
        inputEl.value = history[historyIndex];
      } else if (historyIndex === 0) {
        e.preventDefault();
        historyIndex = -1;
        inputEl.value = '';
      }
    } else if (e.key === 'Tab') {
      const partial = inputEl.value.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(partial));
      if (match) {
        e.preventDefault();
        inputEl.value = match;
      }
    }
  });

  // Clickable command chips
  chipsContainer?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-term-cmd]');
    if (!chip) return;
    const cmd = chip.getAttribute('data-term-cmd');
    if (cmd) {
      runCommand(cmd);
      inputEl.focus();
    }
  });

  renderAllEntries();

  return {
    refreshLanguage() {
      const lang = getLang();
      inputEl.placeholder = I18N[lang].hero.terminal.placeholder;
      renderAllEntries();
    },
    runCommand,
  };
}
