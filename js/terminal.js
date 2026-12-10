/**
 * ============================================================================
 * MINI-TERMINAL INTERACTIF SYSOPS V2 (Carbone & Ambre/Cuivre)
 * ============================================================================
 * Supporte saisie libre, puces cliquables, historique (↑/↓), autocomplétion
 * (Tab), navigation SPA (`go esrf`, `go epsi`...) et retraduction instantanée.
 */

import { SITE_CONFIG } from './config.js';
import { I18N, ROUTE_ORDER } from './i18n.js';
import {
  CERTIFICATIONS,
  EPSI_ROADMAP,
  ESRF_MISSIONS,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
} from './data.js';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'esrf',
  'epsi',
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
  onNavigate,
  initialCommands = [],
}) {
  if (!outputEl || !inputEl || !formEl) return null;

  const history = [];
  const executedCommands = [...initialCommands];
  let historyIndex = -1;

  function formatCommandResponse(rawCmd, lang, silent = false) {
    const t = I18N[lang].home.terminal;
    const isFr = lang === 'fr';
    const parts = rawCmd.trim().toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1] || '';

    // Route shortcut: `go <route>` or `cd <route>`
    if ((cmd === 'go' || cmd === 'cd') && ROUTE_ORDER.includes(arg)) {
      if (!silent) onNavigate?.(arg);
      return `<span class="term-ok">✓</span> ${escapeHtml(t.navDone(arg))}`;
    }

    switch (cmd) {
      case 'help':
        return escapeHtml(t.helpOutput);

      case 'whoami':
        return isFr
          ? `<span class="term-key">Nom</span>       : Cyprien Cavoli\n<span class="term-key">Poste</span>     : <span class="term-accent">Alternant Technicien Réseau @ ESRF</span> (Grenoble)\n<span class="term-key">Formation</span> : LP ASRBD SysOps (EPSI) → <span class="term-copper">Cap Master Bac+5</span>\n<span class="term-key">Périmètre</span> : Cisco · Lignes de lumière · Supervision · Python/Qt\n<span class="term-key">Statut</span>    : <span class="term-ok">● ONLINE</span> — Synchrotron Européen`
          : `<span class="term-key">Name</span>      : Cyprien Cavoli\n<span class="term-key">Role</span>      : <span class="term-accent">IT Network Apprentice @ ESRF</span> (Grenoble)\n<span class="term-key">Track</span>     : BSc ASRBD SysOps (EPSI) → <span class="term-copper">Master Bac+5 Goal</span>\n<span class="term-key">Scope</span>     : Cisco · Beamlines · Monitoring · Python/Qt\n<span class="term-key">Status</span>    : <span class="term-ok">● ONLINE</span> — European Synchrotron`;

      case 'esrf':
        return ESRF_MISSIONS.map((m) => {
          const loc = m[lang];
          return `<span class="term-accent">[${m.num}]</span> <span class="term-key">${escapeHtml(loc.title)}</span>\n      ${escapeHtml(loc.badges.join(' · '))}`;
        }).join('\n');

      case 'epsi':
        return EPSI_ROADMAP.map((s) => {
          const loc = s[lang];
          const mark =
            s.status === 'active'
              ? '<span class="term-accent">▶</span>'
              : s.status === 'target'
                ? '<span class="term-copper">◎</span>'
                : '<span class="term-ok">✓</span>';
          return `${mark} <span class="term-key">${escapeHtml(loc.period)}</span> — ${escapeHtml(loc.title)} (${escapeHtml(loc.school)})`;
        }).join('\n');

      case 'skills':
        return SKILL_CATEGORIES.map((cat) => {
          const loc = cat[lang];
          return `<span class="term-accent">[${cat.code}]</span> <span class="term-key">${escapeHtml(loc.title)}</span>\n  ${escapeHtml(loc.tags.join(' · '))}`;
        }).join('\n');

      case 'experience':
        return EXPERIENCES.filter((e) => e.isIT)
          .map((e) => {
            const loc = e[lang];
            const dot = e.isCurrent ? '<span class="term-ok">●</span>' : '<span class="term-accent">○</span>';
            return `${dot} <span class="term-key">${escapeHtml(loc.period)}</span> — ${escapeHtml(loc.role)}\n  ${escapeHtml(loc.org)}`;
          })
          .join('\n');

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
        const nextT = I18N[nextLang || lang].home.terminal;
        return `<span class="term-ok">✓</span> ${escapeHtml(nextT.langSwitched)}`;
      }

      default:
        return `<span class="term-warn">${escapeHtml(t.unknownCmd(rawCmd))}</span>`;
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
    const t = I18N[lang].home.terminal;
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

  outputEl.addEventListener('click', () => {
    if (!window.getSelection()?.toString()) {
      inputEl.focus();
    }
  });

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
      inputEl.placeholder = I18N[lang].home.terminal.placeholder;
      renderAllEntries();
    },
    runCommand,
    getExecutedCommands: () => [...executedCommands],
  };
}
