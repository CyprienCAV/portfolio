/**
 * ============================================================================
 * MINI-TERMINAL INTERACTIF SYSOPS V3 (nmap, ping, traceroute, subnet CIDR,
 * synchrotron Easter Egg, navigation SPA & retraduction FR/EN en direct)
 * ============================================================================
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
import { calculateSubnet } from './cidr.js';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'nmap cyprien',
  'ping esrf',
  'traceroute master',
  'subnet 10.20.0.0/22',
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
  'eco',
  'synchrotron',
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
  onToggleEco,
  onNavigate,
  onTriggerEasterEgg,
  initialCommands = [],
}) {
  if (!outputEl || !inputEl || !formEl) return null;

  const history = [];
  const executedCommands = [...initialCommands];
  let historyIndex = -1;

  function formatCommandResponse(rawCmd, lang, silent = false) {
    const t = I18N[lang].home.terminal;
    const isFr = lang === 'fr';
    const trimmed = rawCmd.trim();
    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    // Route shortcut: `go <route>` / `cd <route>`
    if ((cmd === 'go' || cmd === 'cd') && ROUTE_ORDER.includes(arg)) {
      if (!silent) onNavigate?.(arg);
      return `<span class="term-ok">✓</span> ${escapeHtml(t.navDone(arg))}`;
    }

    // Real IPv4 / CIDR calculator: `subnet <IP/CIDR>`
    if (cmd === 'subnet' || cmd === 'cidr') {
      const target = arg || '10.20.0.0/22';
      const res = calculateSubnet(target, lang);
      if (!res.ok) {
        return `<span class="term-warn">✗ ${escapeHtml(res.error)}</span>`;
      }
      const L = I18N[lang].cidr.labels;
      return [
        `<span class="term-accent">[CIDR]</span> <span class="term-key">${escapeHtml(res.input)}</span> → <span class="term-ok">${escapeHtml(res.cidr)}</span>`,
        `<span class="term-key">${escapeHtml(L.network).padEnd(24)}</span> : ${escapeHtml(res.network)}`,
        `<span class="term-key">${escapeHtml(L.mask).padEnd(24)}</span> : ${escapeHtml(res.mask)} (/${res.prefix})`,
        `<span class="term-key">${escapeHtml(L.wildcard).padEnd(24)}</span> : ${escapeHtml(res.wildcard)}`,
        `<span class="term-key">${escapeHtml(L.broadcast).padEnd(24)}</span> : ${escapeHtml(res.broadcast)}`,
        `<span class="term-key">${escapeHtml(L.range).padEnd(24)}</span> : <span class="term-accent">${escapeHtml(res.firstUsable)} — ${escapeHtml(res.lastUsable)}</span>`,
        `<span class="term-key">${escapeHtml(L.hosts).padEnd(24)}</span> : <span class="term-ok">${escapeHtml(res.usableHostsFormatted)}</span> (${escapeHtml(res.totalAddressesFormatted)} total)`,
        `<span class="term-key">${escapeHtml(L.scope).padEnd(24)}</span> : ${escapeHtml(res.scope)}`,
      ].join('\n');
    }

    // Stylized Nmap skill scan: `nmap` or `nmap cyprien`
    if (cmd === 'nmap') {
      return isFr
        ? `<span class="term-accent">Starting Nmap 7.95 ( sysops.cyprien.local )</span>\nHost is up (0.00042s latency).\n\n<span class="term-key">PORT       STATE  SERVICE           DOMAINS</span>\n<span class="term-ok">22/tcp</span>     open   ssh-linux         Ubuntu · Debian · Raspberry Pi\n<span class="term-ok">53/udp</span>     open   dns-dhcp          Lignes de lumière · Active Directory\n<span class="term-ok">123/udp</span>    open   ntp-gorgy         Synchronisation horaire ESRF\n<span class="term-ok">161/udp</span>    open   snmp-telemetry    SmokePing · Zabbix · Netdata · UPS\n<span class="term-ok">443/tcp</span>    open   sec-anssi         Veille CERT-FR · Hardening · RGPD\n<span class="term-ok">2000/tcp</span>   open   cisco-console     Switches · PoE · VLAN · Rad-Hard >1 MGy\n<span class="term-ok">8006/tcp</span>   open   proxmox-virt      Virtualisation · OPNsense · RAID\n<span class="term-ok">9000/tcp</span>   open   python-qt-ops     Apps Desktop · EPSI Bot · Docs FR/EN`
        : `<span class="term-accent">Starting Nmap 7.95 ( sysops.cyprien.local )</span>\nHost is up (0.00042s latency).\n\n<span class="term-key">PORT       STATE  SERVICE           DOMAINS</span>\n<span class="term-ok">22/tcp</span>     open   ssh-linux         Ubuntu · Debian · Raspberry Pi\n<span class="term-ok">53/udp</span>     open   dns-dhcp          Beamlines · Active Directory\n<span class="term-ok">123/udp</span>    open   ntp-gorgy         ESRF Site-Wide Time Sync\n<span class="term-ok">161/udp</span>    open   snmp-telemetry    SmokePing · Zabbix · Netdata · UPS\n<span class="term-ok">443/tcp</span>    open   sec-anssi         CERT-FR Watch · Hardening · GDPR\n<span class="term-ok">2000/tcp</span>   open   cisco-console     Switches · PoE · VLAN · Rad-Hard >1 MGy\n<span class="term-ok">8006/tcp</span>   open   proxmox-virt      Virtualization · OPNsense · RAID\n<span class="term-ok">9000/tcp</span>   open   python-qt-ops     Desktop Tools · EPSI Bot · FR/EN Docs`;
    }

    // Traceroute to EPSI Master: `traceroute` or `traceroute master`
    if (cmd === 'traceroute' || cmd === 'tracert') {
      return isFr
        ? `<span class="term-accent">traceroute to master.epsi.fr (Bac+5), 5 hops max</span>\n 1  2021-2022  melec.pablo-neruda.local       <span class="term-ok">1.1 ms</span>  [Bases élec & connecté]\n 2  2022-2024  bacpro-sn-risc.vaucanson       <span class="term-ok">0.9 ms</span>  [Mention Bien · HPE/SEB]\n 3  2024-2026  bts-sio-sisr.louise-michel     <span class="term-ok">0.7 ms</span>  [Obtenu · 3× Cisco]\n 4  2026-2027  lp-asrbd-sysops.epsi @ esrf    <span class="term-accent">0.4 ms</span>  [EN COURS · RNCP 41996]\n 5  2027-2029  master-epsi.grenoble           <span class="term-copper">* target</span> [Infra Systèmes & Réseaux | Cybersécurité]`
        : `<span class="term-accent">traceroute to master.epsi.fr (Bac+5), 5 hops max</span>\n 1  2021-2022  melec.pablo-neruda.local       <span class="term-ok">1.1 ms</span>  [Electrical Foundations]\n 2  2022-2024  bacpro-sn-risc.vaucanson       <span class="term-ok">0.9 ms</span>  [Honors · HPE/SEB]\n 3  2024-2026  bts-sio-sisr.louise-michel     <span class="term-ok">0.7 ms</span>  [Graduated · 3× Cisco]\n 4  2026-2027  bsc-asrbd-sysops.epsi @ esrf   <span class="term-accent">0.4 ms</span>  [CURRENT · RNCP 41996]\n 5  2027-2029  master-epsi.grenoble           <span class="term-copper">* target</span> [Systems & Network Infra | Cybersecurity]`;
    }

    // Ping ESRF: `ping` or `ping esrf`
    if (cmd === 'ping') {
      return isFr
        ? `PING esrf-it-network.grenoble (Synchrotron) 56(84) bytes of data.\n64 bytes from core-cisco: icmp_seq=1 ttl=64 <span class="term-ok">time=0.42 ms</span>\n64 bytes from beamline-dhcp: icmp_seq=2 ttl=64 <span class="term-ok">time=0.38 ms</span>\n64 bytes from ntp-gorgy: icmp_seq=3 ttl=64 <span class="term-ok">time=0.41 ms</span>\n--- 3 packets transmitted, 3 received, <span class="term-ok">0% packet loss</span> ---\n<span class="term-accent">Rôle :</span> Alternant Technicien Réseau IT Network (8 missions actives · #/esrf)`
        : `PING esrf-it-network.grenoble (Synchrotron) 56(84) bytes of data.\n64 bytes from core-cisco: icmp_seq=1 ttl=64 <span class="term-ok">time=0.42 ms</span>\n64 bytes from beamline-dhcp: icmp_seq=2 ttl=64 <span class="term-ok">time=0.38 ms</span>\n64 bytes from ntp-gorgy: icmp_seq=3 ttl=64 <span class="term-ok">time=0.41 ms</span>\n--- 3 packets transmitted, 3 received, <span class="term-ok">0% packet loss</span> ---\n<span class="term-accent">Role:</span> IT Network Apprentice (8 active missions · #/esrf)`;
    }

    // Hidden Easter Egg commands
    if (cmd === 'synchrotron' || cmd === 'boost-beam' || cmd === 'inspect-packet') {
      if (!silent) onTriggerEasterEgg?.();
      return `<span class="term-accent">${escapeHtml(t.beamBoosted)}</span>`;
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
          const names = loc.items.map((it) => it.name);
          return `<span class="term-accent">[${cat.code}]</span> <span class="term-key">${escapeHtml(loc.title)}</span>\n  ${escapeHtml(names.join(' · '))}`;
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

      case 'eco': {
        const nextEco = silent
          ? document.documentElement.getAttribute('data-eco') === 'true'
          : onToggleEco?.();
        return `<span class="term-ok">✓</span> ${escapeHtml(t.ecoSwitched(nextEco))}`;
      }

      case 'lang': {
        const nextLang = silent ? lang : onToggleLang?.();
        const nextT = I18N[nextLang || lang].home.terminal;
        return `<span class="term-ok">✓</span> ${escapeHtml(nextT.langSwitched)}`;
      }

      default:
        return `<span class="term-warn">${escapeHtml(t.unknownCmd(trimmed))}</span>`;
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
    const cleaned = rawCmd.trim();
    if (!cleaned) return;
    const lower = cleaned.toLowerCase();

    history.unshift(cleaned);
    historyIndex = -1;

    if (lower === 'clear' || lower === 'cls') {
      executedCommands.length = 0;
      outputEl.innerHTML = '';
      return;
    }

    executedCommands.push(cleaned);
    const lang = getLang();
    const responseHtml = formatCommandResponse(cleaned, lang, false);
    if (lower !== 'lang') {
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
    if (!window.getSelection()?.toString()) inputEl.focus();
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
