/**
 * ============================================================================
 * VUES MULTI-PAGES V3 (7 PAGES + DIAGNOSTIC 404 + MODALES RECRUTEUR & CIDR)
 * ============================================================================
 * 1. #/accueil   — Living Hero, Flowing Gradient, Conic Terminal (nmap/subnet/ping)
 * 2. #/parcours  — Expériences filtrables, compétences par niveau réel, 3 Cisco PDF.js
 * 3. #/epsi      — École EPSI, LP ASRBD SysOps, frise 2021–2029 & Master Bac+5 Conic
 * 4. #/esrf      — Synchrotron, Schéma interactif draw.io & 8 missions IT Network
 * 5. #/projets   — 5 projets techniques, Activité GitHub live, Rapports PDF.js, À venir
 * 6. #/veille    — Flux CERT-FR auto-synchronisé (6 bulletins) + axes & pipeline
 * 7. #/contact   — Boîte CV PDF.js, QR Code local, vCard (.vcf), cartes & Web3Forms
 * 8. #/<inconnu> — Écran Diagnostic Réseau 404 + Easter Egg caché Synchrotron
 */

import { SITE_CONFIG } from './config.js';
import { I18N, ROUTE_ORDER } from './i18n.js';
import {
  CERTIFICATIONS,
  EDUCATION,
  EPSI_MASTER_TARGETS,
  EPSI_PILLARS,
  EPSI_ROADMAP,
  ESRF_MISSIONS,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  TECH_WATCH,
} from './data.js';
import { ICONS, renderPdfBox } from './icons.js';
import { renderEsrfDiagramSection } from './esrf-diagram.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatSyncDate(isoStr, lang) {
  if (!isoStr) return '—';
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(d);
  } catch {
    return isoStr.slice(0, 10);
  }
}

/* ---------- Guided « Page suivante → » Footer Block ---------- */
function renderNextPageBanner(currentRoute, lang) {
  const idx = ROUTE_ORDER.indexOf(currentRoute);
  const nextRoute = ROUTE_ORDER[(idx + 1) % ROUTE_ORDER.length];
  const isLoop = nextRoute === 'accueil';
  const tNext = I18N[lang].nextPage;
  const nextLabel = I18N[lang].nav[nextRoute];

  return `
    <div class="next-page-wrap" data-stagger style="--stagger-i:8">
      <a href="#/${nextRoute}" class="next-page-banner spotlight-card" data-route-link="${nextRoute}">
        <div>
          <div class="next-page-eyebrow">${isLoop ? tNext.loopEyebrow : tNext.eyebrow}</div>
          <div class="next-page-title">${nextLabel}</div>
          <p class="next-page-desc">${tNext.descriptions[nextRoute]}</p>
        </div>
        <span class="next-page-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
      </a>
    </div>
  `;
}

/* ---------- 1. PAGE ACCUEIL (#/accueil) ---------- */
export function renderHomeView(lang) {
  const t = I18N[lang].home;

  const metricsHtml = t.metrics
    .map(
      (m, idx) => `
      <div class="metric-card spotlight-card" data-stagger style="--stagger-i:${idx + 2}">
        <span class="metric-value flowing-text" data-count-to="${m.count}" data-count-prefix="${m.prefix}" data-count-suffix="${m.suffix}">${m.prefix}${m.count}${m.suffix}</span>
        <span class="metric-label">${m.label}</span>
        <span class="metric-sub">${m.sub}</span>
      </div>`
    )
    .join('');

  const quickHtml = t.quickCards
    .map(
      (card, idx) => `
      <a href="#/${card.route}" class="quick-card spotlight-card tilt-card" data-route-link="${card.route}" data-stagger style="--stagger-i:${idx + 4}">
        <div>
          <div class="quick-card-top">
            <span class="icon-box" aria-hidden="true">${ICONS[card.icon] || ICONS.arrowRight}</span>
            <span class="code-chip">${card.tag}</span>
          </div>
          <h3 class="quick-card-title">${card.title}</h3>
          <p class="quick-card-desc">${card.desc}</p>
        </div>
        <span class="quick-card-link">
          ${card.cta}
          ${ICONS.arrowRight}
        </span>
      </a>`
    )
    .join('');

  return `
    <div class="page-view container">
      <section class="hero-grid" aria-label="${I18N[lang].nav.accueil}">
        <div class="hero-copy" data-stagger style="--stagger-i:0">
          <div class="status-badge shimmer-sweep">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${t.status}</span>
          </div>

          <h1 class="hero-name flowing-text">Cyprien Cavoli</h1>

          <p class="hero-role">
            <span>${t.roleMain}</span>
            <span class="hero-role-accent"> ${t.roleAccent}</span>
          </p>

          <p class="hero-subtitle">${t.subtitle}</p>

          <div class="hero-cta-group">
            <a href="#/projets" class="btn btn-primary conic-border shimmer-sweep" data-route-link="projets">
              <span>${t.ctaProjects}</span>
              ${ICONS.arrowRight}
            </a>
            <button type="button" class="btn btn-secondary" data-action="open-cv">
              ${ICONS.fileText}
              <span>${t.ctaCv}</span>
            </button>
            <a href="#/contact" class="btn btn-ghost" data-route-link="contact">
              <span>${t.ctaContact}</span>
            </a>
          </div>
        </div>

        <div class="hero-visual" data-stagger style="--stagger-i:1">
          <div class="terminal-window conic-border" aria-label="Terminal SysOps">
            <div class="terminal-header">
              <div class="terminal-dots" aria-hidden="true">
                <span class="terminal-dot"></span>
                <span class="terminal-dot"></span>
                <span class="terminal-dot"></span>
              </div>
              <span class="terminal-title">${t.terminal.title}</span>
              <span class="terminal-link-pill">
                <span class="status-dot-ok" aria-hidden="true"></span>
                <span>${t.terminal.linkPill}</span>
              </span>
            </div>

            <div class="terminal-body" id="terminalOutput" role="log" aria-live="polite"></div>

            <form class="terminal-input-row" id="terminalForm" autocomplete="off">
              <label for="terminalInput" class="sr-only">Terminal</label>
              <span class="term-prompt" aria-hidden="true">cyprien@esrf-net:~$</span>
              <input
                type="text"
                id="terminalInput"
                class="terminal-input"
                spellcheck="false"
                autocapitalize="off"
                placeholder="${t.terminal.placeholder}"
              >
            </form>

            <div class="terminal-chips" id="terminalChips">
              <span class="terminal-chips-label">${t.terminal.quickLabel}</span>
              <button type="button" class="term-chip" data-term-cmd="nmap cyprien">nmap cyprien</button>
              <button type="button" class="term-chip" data-term-cmd="ping esrf">ping esrf</button>
              <button type="button" class="term-chip" data-term-cmd="traceroute master">traceroute master</button>
              <button type="button" class="term-chip" data-term-cmd="subnet 10.20.0.0/22">subnet /22</button>
              <button type="button" class="term-chip" data-term-cmd="help">help</button>
            </div>
          </div>
        </div>
      </section>

      <section class="page-block" aria-label="Metrics">
        <div class="metrics-grid">${metricsHtml}</div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:3">
          <div>
            <span class="section-eyebrow">${t.quickEyebrow}</span>
            <h2 class="section-title">${t.quickTitle}</h2>
          </div>
        </div>
        <div class="quick-nav-grid">${quickHtml}</div>
      </section>

      ${renderNextPageBanner('accueil', lang)}
    </div>
  `;
}

/* ---------- 2. PAGE PARCOURS (#/parcours) ---------- */
export function renderParcoursExperiencesHtml(lang, filter) {
  const t = I18N[lang].parcours;
  const items = filter === 'it' ? EXPERIENCES.filter((e) => e.isIT) : EXPERIENCES;

  return items
    .map((item) => {
      const loc = item[lang];
      const badge = item.isCurrent
        ? `<span class="timeline-badge is-live">● ${t.badgeCurrent}</span>`
        : item.isIT
          ? `<span class="timeline-badge is-amber">${t.badgeIt}</span>`
          : `<span class="timeline-badge">${t.badgeOther}</span>`;

      return `
        <li class="timeline-item ${item.isCurrent ? 'is-current' : ''}">
          <div class="timeline-meta">
            <span class="timeline-period">${loc.period}</span>
            ${badge}
          </div>
          <h4 class="timeline-role">${loc.role}</h4>
          <p class="timeline-org">${loc.org}</p>
          <p class="timeline-desc">${loc.desc}</p>
        </li>`;
    })
    .join('');
}

export function renderParcoursSkillsHtml(lang, skillLevel = 'all') {
  const tLevels = I18N[lang].parcours.skillLevels;

  return SKILL_CATEGORIES.map((cat, idx) => {
    const loc = cat[lang];
    const items =
      skillLevel === 'all'
        ? loc.items
        : loc.items.filter((it) => it.level === skillLevel);

    if (items.length === 0) return '';

    const schematic = cat.hasSchematic
      ? `
        <div class="network-schematic" aria-hidden="true">
          <span class="schematic-node"><span class="status-dot-ok"></span>Cisco Core</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">VLAN · PoE</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">Rad-Hard Optics</span>
          <span class="schematic-arrow">→</span>
          <span class="schematic-node">${lang === 'en' ? 'Monitoring' : 'Supervision'}</span>
        </div>`
      : '';

    return `
      <article class="bento-card spotlight-card ${cat.span}" data-stagger style="--stagger-i:${idx + 3}">
        <div class="skill-card-head">
          <span class="icon-box" aria-hidden="true">${ICONS[cat.icon] || ICONS.network}</span>
          <span class="code-chip">${cat.code}</span>
        </div>
        <h3 class="skill-card-title">${loc.title}</h3>
        <p class="skill-card-desc">${loc.desc}</p>
        <ul class="tag-list">
          ${items
            .map(
              (it) => `
              <li class="skill-item-chip level-${it.level}" title="${escapeHtml(tLevels[it.level])}">
                <span class="level-dot" aria-hidden="true"></span>
                <span>${escapeHtml(it.name)}</span>
              </li>`
            )
            .join('')}
        </ul>
        ${schematic}
      </article>`;
  }).join('');
}

export function renderParcoursView(lang, parcoursFilter, skillLevel = 'all') {
  const t = I18N[lang].parcours;
  const tPdf = I18N[lang].pdf;
  const itCount = EXPERIENCES.filter((e) => e.isIT).length;

  const allSkillItems = SKILL_CATEGORIES.flatMap((c) => c[lang].items);
  const levelCounts = {
    all: allSkillItems.length,
    prod: allSkillItems.filter((i) => i.level === 'prod').length,
    proj: allSkillItems.filter((i) => i.level === 'proj').length,
    master: allSkillItems.filter((i) => i.level === 'master').length,
  };

  const factsHtml = t.facts
    .map(
      (f) => `
      <div class="fact-item">
        <div class="fact-label">${f.label}</div>
        <div class="fact-value">${f.value}</div>
      </div>`
    )
    .join('');

  const eduHtml = EDUCATION.map((item) => {
    const loc = item[lang];
    let badge = '';
    if (item.badgeType === 'live') badge = `<span class="timeline-badge is-live">● ${t.badgeCurrent}</span>`;
    else if (item.badgeType === 'obtained') badge = `<span class="timeline-badge is-amber">${t.badgeObtained}</span>`;
    else if (item.badgeType === 'mention') badge = `<span class="timeline-badge is-amber">${t.badgeMention}</span>`;

    return `
      <li class="timeline-item ${item.isCurrent ? 'is-current' : ''}">
        <div class="timeline-meta">
          <span class="timeline-period">${loc.period}</span>
          ${badge}
        </div>
        <h4 class="timeline-role">${loc.degree}</h4>
        <p class="timeline-org">${loc.school}</p>
        <p class="timeline-desc">${loc.desc}</p>
      </li>`;
  }).join('');

  const skillFilterBtns = ['all', 'prod', 'proj', 'master']
    .map((lvl) => {
      const active = skillLevel === lvl;
      return `
        <button type="button" class="filter-btn ${active ? 'is-active' : ''}" data-skill-level-filter="${lvl}" aria-pressed="${active}">
          ${lvl !== 'all' ? `<span class="level-dot" style="display:inline-block; width:7px; height:7px; border-radius:50%; ${lvl === 'prod' ? 'background:var(--accent);' : lvl === 'proj' ? 'background:var(--accent-copper);' : 'border:1.5px solid var(--accent-light);'}"></span>` : ''}
          <span>${t.skillLevels[lvl]}</span>
          <span class="filter-count">${levelCounts[lvl]}</span>
        </button>`;
    })
    .join('');

  const certsHtml = CERTIFICATIONS.map((c, idx) =>
    renderPdfBox({
      path: c.pdfPath,
      downloadName: c.downloadName,
      title: c[lang].title,
      subtitle: c[lang].sub,
      badge: `${c.issuer} · PDF`,
      meta: c[lang].date,
      previewLabel: tPdf.readDoc,
      downloadLabel: tPdf.download,
      staggerIndex: idx + 5,
    })
  ).join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <div class="filter-bar" id="parcoursFilterBar" role="group" aria-label="Filter background">
          <button type="button" class="filter-btn ${parcoursFilter === 'all' ? 'is-active' : ''}" data-parcours-filter="all" aria-pressed="${parcoursFilter === 'all'}">
            <span>${t.filterAll}</span>
            <span class="filter-count">${EXPERIENCES.length}</span>
          </button>
          <button type="button" class="filter-btn ${parcoursFilter === 'it' ? 'is-active' : ''}" data-parcours-filter="it" aria-pressed="${parcoursFilter === 'it'}">
            <span>${t.filterIt}</span>
            <span class="filter-count">${itCount}</span>
          </button>
        </div>
      </header>

      <section class="page-block">
        <div class="about-lead-strip" data-stagger style="--stagger-i:1">
          <div class="bento-card spotlight-card about-bio-card">
            <p>${t.bio1}</p>
            <p>${t.bio2}</p>
          </div>
          <div class="bento-card spotlight-card about-facts-card">${factsHtml}</div>
        </div>
      </section>

      <section class="page-block" data-stagger style="--stagger-i:2">
        <div class="parcours-grid">
          <div>
            <h2 class="timeline-column-title">
              <span style="color:var(--accent); display:inline-flex; width:18px; height:18px;">${ICONS.briefcase}</span>
              <span>${t.expHeading}</span>
            </h2>
            <ol class="timeline-list" id="experienceTimeline">
              ${renderParcoursExperiencesHtml(lang, parcoursFilter)}
            </ol>
          </div>
          <div>
            <h2 class="timeline-column-title">
              <span style="color:var(--accent); display:inline-flex; width:18px; height:18px;">${ICONS.graduation}</span>
              <span>${t.eduHeading}</span>
            </h2>
            <ol class="timeline-list">${eduHtml}</ol>
          </div>
        </div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:3">
          <div>
            <span class="section-eyebrow">${t.skillsEyebrow}</span>
            <h2 class="section-title">${t.skillsTitle}</h2>
          </div>
          <div class="filter-bar" id="skillLevelFilterBar" role="group" aria-label="Filter skill maturity">
            ${skillFilterBtns}
          </div>
        </div>
        <div class="bento-grid" id="skillsBentoGrid">
          ${renderParcoursSkillsHtml(lang, skillLevel)}
        </div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:4">
          <div>
            <span class="section-eyebrow">${t.certsEyebrow}</span>
            <h2 class="section-title">${t.certsTitle}</h2>
          </div>
        </div>
        <div class="pdf-grid-3">${certsHtml}</div>
      </section>

      ${renderNextPageBanner('parcours', lang)}
    </div>
  `;
}

/* ---------- 3. PAGE EPSI (#/epsi) ---------- */
export function renderEpsiView(lang) {
  const t = I18N[lang].epsi;

  const pillarsHtml = EPSI_PILLARS.map((p, idx) => {
    const loc = p[lang];
    return `
      <article class="bento-card spotlight-card" data-stagger style="--stagger-i:${idx + 2}">
        <span class="icon-box" style="margin-bottom:0.85rem;" aria-hidden="true">${ICONS[p.icon] || ICONS.server}</span>
        <h3 class="skill-card-title">${loc.title}</h3>
        <p class="skill-card-desc" style="margin-bottom:0;">${loc.desc}</p>
      </article>`;
  }).join('');

  const roadmapHtml = EPSI_ROADMAP.map((item, idx) => {
    const loc = item[lang];
    const cls =
      item.status === 'active'
        ? 'is-active'
        : item.status === 'target'
          ? 'is-target'
          : '';
    const dot =
      item.status === 'active'
        ? '<span class="status-dot" aria-hidden="true"></span>'
        : item.status === 'target'
          ? '◎'
          : '✓';

    return `
      <article class="roadmap-step spotlight-card ${cls}" data-stagger style="--stagger-i:${idx + 3}">
        <div class="roadmap-step-num">
          <span>${loc.period}</span>
          <span>${dot}</span>
        </div>
        <h3 class="roadmap-step-title">${loc.title}</h3>
        <p class="roadmap-step-school">${loc.school}</p>
        <p class="roadmap-step-note">${loc.note}</p>
      </article>`;
  }).join('');

  const targetsHtml = EPSI_MASTER_TARGETS.map((m, idx) => {
    const loc = m[lang];
    return `
      <article class="master-card spotlight-card tilt-card conic-border" data-stagger style="--stagger-i:${idx + 6}">
        <div class="skill-card-head" style="margin-bottom:0.25rem;">
          <span class="icon-box" aria-hidden="true">${ICONS[m.icon]}</span>
          <span class="pdf-pill shimmer-sweep">${t.targetBadge}</span>
        </div>
        <h3 class="skill-card-title" style="font-size:1.16rem;">${loc.title}</h3>
        <p class="skill-card-desc" style="margin-bottom:0.4rem;">${loc.desc}</p>
        <ul class="tag-list">
          ${loc.tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
        </ul>
      </article>`;
  }).join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <span class="status-badge shimmer-sweep">
          <span class="status-dot" aria-hidden="true"></span>
          <span>RNCP 41996 · Bac+3 → Bac+5</span>
        </span>
      </header>

      <section class="page-block">
        <div class="about-lead-strip" data-stagger style="--stagger-i:1">
          <article class="bento-card spotlight-card">
            <h2 class="skill-card-title" style="font-size:1.18rem; margin-bottom:0.6rem;">${t.schoolCardTitle}</h2>
            <p class="page-desc" style="font-size:0.93rem; margin-bottom:1rem;">${t.schoolCardBody}</p>
            <ul class="mission-points">
              ${t.schoolHighlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>
          </article>

          <article class="esrf-quote-card spotlight-card">
            <div>
              <span class="pdf-pill shimmer-sweep" style="margin-bottom:0.8rem;">${t.currentBadge}</span>
              <h2 class="skill-card-title" style="font-size:1.2rem; margin-top:0.5rem;">${t.currentTitle}</h2>
              <p class="skill-card-desc" style="margin-top:0.45rem; margin-bottom:0;">${t.currentSub}</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <a href="#/esrf" class="btn btn-primary btn-sm shimmer-sweep" data-route-link="esrf">
                <span>${I18N[lang].nav.esrf}</span>
                ${ICONS.arrowRight}
              </a>
              <a href="#/projets" class="btn btn-secondary btn-sm" data-route-link="projets">
                <span>${I18N[lang].nav.projets}</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:2">
          <h2 class="section-title">${t.pillarsTitle}</h2>
        </div>
        <div class="epsi-pillars-grid">${pillarsHtml}</div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:3">
          <div>
            <span class="section-eyebrow">${t.roadmapEyebrow}</span>
            <h2 class="section-title">${t.roadmapTitle}</h2>
          </div>
        </div>
        <div class="roadmap-track">${roadmapHtml}</div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:5">
          <div>
            <span class="section-eyebrow">${t.targetsEyebrow}</span>
            <h2 class="section-title">${t.targetsTitle}</h2>
          </div>
        </div>
        <div class="master-targets-grid">${targetsHtml}</div>
      </section>

      ${renderNextPageBanner('epsi', lang)}
    </div>
  `;
}

/* ---------- 4. PAGE ESRF (#/esrf) ---------- */
export function renderEsrfMissionsHtml(lang, filter) {
  const list = filter === 'all' ? ESRF_MISSIONS : ESRF_MISSIONS.filter((m) => m.pole === filter);

  return list
    .map((m, idx) => {
      const loc = m[lang];
      return `
        <article class="mission-card spotlight-card tilt-card" data-mission-card="${m.id}" data-stagger style="--stagger-i:${idx}">
          <div>
            <div class="mission-head">
              <span class="icon-box" aria-hidden="true">${ICONS[m.icon] || ICONS.network}</span>
              <span class="mission-index">MISSION ${m.num}</span>
            </div>
            <h3 class="mission-title">${loc.title}</h3>
            <ul class="mission-points">
              ${loc.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
          <ul class="tag-list" style="padding-top:0.8rem; border-top:1px solid var(--border-subtle);">
            ${loc.badges.map((b) => `<li class="tech-tag">${b}</li>`).join('')}
          </ul>
        </article>`;
    })
    .join('');
}

export function renderEsrfView(lang, esrfFilter) {
  const t = I18N[lang].esrf;
  const poles = ['all', 'core', 'beamline', 'monitoring', 'tools'];

  const filterButtons = poles
    .map((pole) => {
      const count = pole === 'all' ? ESRF_MISSIONS.length : ESRF_MISSIONS.filter((m) => m.pole === pole).length;
      const active = esrfFilter === pole;
      return `
        <button type="button" class="filter-btn ${active ? 'is-active' : ''}" data-esrf-filter="${pole}" aria-pressed="${active}">
          <span>${t.filters[pole]}</span>
          <span class="filter-count">${count}</span>
        </button>`;
    })
    .join('');

  const factsHtml = t.facts
    .map(
      (f) => `
      <div class="fact-item">
        <div class="fact-label">${f.label}</div>
        <div class="fact-value">${f.value}</div>
      </div>`
    )
    .join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <span class="status-badge shimmer-sweep">
          <span class="status-dot-ok" aria-hidden="true"></span>
          <span>IT Network · Grenoble</span>
        </span>
      </header>

      <section class="page-block">
        <div class="esrf-hero-grid" data-stagger style="--stagger-i:1">
          <article class="esrf-quote-card spotlight-card conic-border">
            <div>
              <span class="pdf-pill shimmer-sweep">${t.roleLabel}</span>
              <h2 class="skill-card-title" style="font-size:1.22rem; margin:0.65rem 0 0.7rem;">${t.roleTitle}</h2>
              <p class="esrf-quote-text">${t.roleQuote}</p>
            </div>
          </article>
          <div class="bento-card spotlight-card about-facts-card">${factsHtml}</div>
        </div>
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:2">
          <div>
            <span class="section-eyebrow">${t.diagramEyebrow}</span>
            <h2 class="section-title">${t.diagramTitle}</h2>
          </div>
        </div>
        ${renderEsrfDiagramSection(lang)}
      </section>

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:3">
          <div>
            <span class="section-eyebrow">${t.missionsEyebrow}</span>
            <h2 class="section-title">${t.missionsTitle}</h2>
          </div>
          <div class="filter-bar" id="esrfFilterBar" role="group" aria-label="Filter ESRF missions">
            ${filterButtons}
          </div>
        </div>

        <div class="esrf-missions-grid" id="esrfMissionsGrid">
          ${renderEsrfMissionsHtml(lang, esrfFilter)}
        </div>
      </section>

      ${renderNextPageBanner('esrf', lang)}
    </div>
  `;
}

/* ---------- 5. PAGE PROJETS (#/projets) ---------- */
export function renderProjectsGridHtml(lang, filter) {
  const tProj = I18N[lang].projects;
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  return filtered
    .map((project, idx) => {
      const loc = project[lang];
      const tags = lang === 'en' && project.enTags ? project.enTags : project.tags;
      const rightPill = project.reportUrl
        ? `<span class="project-doc-pill">${tProj.pdfBadge}</span>`
        : project.hasRichDocs
          ? `<span class="project-doc-pill">${tProj.docBadge}</span>`
          : '';
      const hintLabel = project.upcoming
        ? tProj.viewRoadmap
        : project.hasRichDocs
          ? tProj.viewDocs
          : tProj.viewDetails;

      return `
        <article
          class="project-card spotlight-card tilt-card ${project.upcoming ? 'is-upcoming' : ''}"
          tabindex="0"
          role="button"
          data-open-project="${project.id}"
          aria-label="${loc.title}"
          data-stagger
          style="--stagger-i:${idx}"
        >
          <div>
            <div class="project-card-top">
              <span class="project-cat-badge">${loc.categoryLabel}</span>
              ${rightPill}
            </div>
            <h3 class="project-title">${loc.title}</h3>
            <p class="project-summary">${loc.summary}</p>
          </div>
          <div class="project-footer">
            <ul class="tag-list">
              ${tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
            </ul>
            <span class="project-open-hint">
              ${hintLabel}
              ${ICONS.arrowRight}
            </span>
          </div>
        </article>`;
    })
    .join('');
}

function renderGithubActivityCard(lang, stats) {
  const t = I18N[lang].projects;
  const data = stats || {
    username: 'CyprienCAV',
    profileUrl: SITE_CONFIG.links.github,
    syncedAt: '2026-12-10T13:05:00Z',
    publicRepos: 1,
    totalStars: 0,
    languages: [{ name: 'JavaScript', pct: 100 }],
    recentRepos: [],
  };

  const langPalette = ['#f59e0b', '#fb923c', '#10b981', '#eab308', '#a855f7'];
  const langs = Array.isArray(data.languages) && data.languages.length > 0 ? data.languages : [];
  const barSegments = langs
    .map(
      (l, i) =>
        `<span style="width:${Math.max(8, l.pct)}%; background:${langPalette[i % langPalette.length]};" title="${escapeHtml(l.name)} ${l.pct}%"></span>`
    )
    .join('');

  const langLegend = langs
    .map(
      (l, i) => `
      <span class="gh-stat-pill" style="display:inline-flex; align-items:center; gap:0.4rem;">
        <span style="width:8px; height:8px; border-radius:50%; background:${langPalette[i % langPalette.length]};"></span>
        <span>${escapeHtml(l.name)} · ${l.pct}%</span>
      </span>`
    )
    .join('');

  const reposHtml = (data.recentRepos || [])
    .map(
      (repo) => `
      <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="gh-repo-tile">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
          <strong class="mono" style="font-size:0.86rem; color:var(--accent-light);">${escapeHtml(repo.name)}</strong>
          <span class="mono" style="font-size:0.7rem; color:var(--text-muted);">${escapeHtml(repo.language || 'Code')}</span>
        </div>
        <p style="font-size:0.81rem; color:var(--text-secondary); line-height:1.5;">${escapeHtml(repo.description || t.ghNoDesc)}</p>
        <div class="mono" style="font-size:0.7rem; color:var(--text-muted); margin-top:auto;">
          ★ ${repo.stars ?? 0} · ${formatSyncDate(repo.updatedAt, lang)}
        </div>
      </a>`
    )
    .join('');

  return `
    <section class="page-block" data-stagger style="--stagger-i:2">
      <div class="sub-header">
        <div>
          <span class="section-eyebrow">${t.ghEyebrow}</span>
          <h2 class="section-title">${t.ghTitle}</h2>
        </div>
        <a href="${escapeHtml(data.profileUrl || SITE_CONFIG.links.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${ICONS.github}
          <span>${t.ghOpenProfile}</span>
          ${ICONS.external}
        </a>
      </div>

      <article class="gh-card spotlight-card">
        <div class="gh-header">
          <div class="gh-stats-strip">
            <span class="gh-stat-pill"><span class="status-dot-ok" style="display:inline-block; margin-right:6px;"></span>@${escapeHtml(data.username)}</span>
            <span class="gh-stat-pill">${t.ghPublicRepos} : <strong>${data.publicRepos ?? 0}</strong></span>
            <span class="gh-stat-pill">${t.ghStars} : <strong>${data.totalStars ?? 0}</strong></span>
          </div>
          <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">
            ${t.ghSynced} ${formatSyncDate(data.syncedAt, lang)}
          </span>
        </div>

        ${barSegments ? `<div class="gh-lang-bar" aria-hidden="true">${barSegments}</div>` : ''}
        ${langLegend ? `<div class="gh-stats-strip">${langLegend}</div>` : ''}
        ${reposHtml ? `<div class="gh-repos-grid">${reposHtml}</div>` : ''}
      </article>
    </section>
  `;
}

export function renderProjectsView(lang, projectFilter, githubStats = null) {
  const t = I18N[lang].projects;
  const tPdf = I18N[lang].pdf;
  const filterKeys = ['all', 'network', 'dev', 'web3d', 'upcoming'];

  const filterBar = filterKeys
    .map((key) => {
      const count = key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(key)).length;
      const active = projectFilter === key;
      return `
        <button type="button" class="filter-btn ${active ? 'is-active' : ''}" data-project-filter="${key}" aria-pressed="${active}">
          <span>${t.filters[key]}</span>
          <span class="filter-count">${count}</span>
        </button>`;
    })
    .join('');

  const reportBoxes = PROJECTS.filter((p) => p.reportUrl)
    .map((p, idx) =>
      renderPdfBox({
        path: p.reportUrl,
        downloadName: p.reportDownloadName,
        title: p[lang].title,
        subtitle: p[lang].categoryLabel,
        badge: 'RAPPORT · PDF',
        previewLabel: tPdf.readDoc,
        downloadLabel: tPdf.download,
        staggerIndex: idx + 4,
      })
    )
    .join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <div class="filter-bar" id="projectsFilterBar" role="group" aria-label="Filter projects">
          ${filterBar}
        </div>
      </header>

      <section class="page-block">
        <div class="projects-grid" id="projectsGrid">
          ${renderProjectsGridHtml(lang, projectFilter)}
        </div>
      </section>

      ${renderGithubActivityCard(lang, githubStats)}

      <section class="page-block">
        <div class="sub-header" data-stagger style="--stagger-i:3">
          <div>
            <span class="section-eyebrow">${t.reportsEyebrow}</span>
            <h2 class="section-title">${t.reportsTitle}</h2>
          </div>
        </div>
        <div class="pdf-grid-3">${reportBoxes}</div>
      </section>

      ${renderNextPageBanner('projets', lang)}
    </div>
  `;
}

/* ---------- 6. PAGE VEILLE (#/veille) ---------- */
export function renderWatchView(lang, certFrData = null) {
  const t = I18N[lang].watch;

  const cardsHtml = TECH_WATCH.map((item, idx) => {
    const loc = item[lang];
    return `
      <article class="watch-card spotlight-card tilt-card" data-stagger style="--stagger-i:${idx + 1}">
        <div>
          <div class="watch-status-row">
            <span class="icon-box" aria-hidden="true">${ICONS[item.icon] || ICONS.shield}</span>
            <span class="watch-feed-pill">
              <span class="status-dot-ok" aria-hidden="true"></span>
              ${t.feedActive} · ${item.code}
            </span>
          </div>
          <h2 class="watch-title">${loc.title}</h2>
          <p class="watch-desc">${loc.desc}</p>
        </div>
        <ul class="tag-list">
          ${loc.sources.map((s) => `<li class="tech-tag">${s}</li>`).join('')}
        </ul>
      </article>`;
  }).join('');

  const certItems = Array.isArray(certFrData?.items) ? certFrData.items : [];
  const certCardsHtml = certItems
    .map((item, idx) => {
      const isAlert = String(item.type || '').toUpperCase().includes('ALE');
      return `
        <article class="certfr-card spotlight-card" data-stagger style="--stagger-i:${idx + 2}">
          <div>
            <div class="certfr-meta" style="margin-bottom:0.55rem;">
              <span class="certfr-type ${isAlert ? 'is-alert' : 'is-avis'}">${escapeHtml(item.type || 'AVIS')}</span>
              <span style="color:var(--text-muted);">${escapeHtml(item.reference || '')} · ${escapeHtml(item.date || '')}</span>
            </div>
            <h3 class="certfr-title">${escapeHtml(item.title)}</h3>
            <p class="certfr-summary" style="margin-top:0.45rem;">${escapeHtml(item.summary)}</p>
          </div>
          <a href="${escapeHtml(item.link || 'https://www.cert.ssi.gouv.fr/')}" target="_blank" rel="noopener noreferrer" class="certfr-link">
            <span>${t.liveRead}</span>
            ${ICONS.external}
          </a>
        </article>`;
    })
    .join('');

  const stepsHtml = t.pipelineSteps
    .map((step, idx) => {
      const sep = idx < t.pipelineSteps.length - 1 ? '<span class="pipeline-sep" aria-hidden="true">→</span>' : '';
      return `<span class="pipeline-step">${step}</span>${sep}`;
    })
    .join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
      </header>

      ${
        certCardsHtml
          ? `
        <section class="page-block">
          <div class="sub-header" data-stagger style="--stagger-i:1">
            <div>
              <span class="section-eyebrow">${t.liveEyebrow}</span>
              <h2 class="section-title">${t.liveTitle}</h2>
            </div>
            <span class="telemetry-pill mono">
              <span class="status-dot-ok" aria-hidden="true"></span>
              <span>${t.liveSynced} : ${formatSyncDate(certFrData?.syncedAt, lang)}</span>
            </span>
          </div>
          <div class="certfr-grid">${certCardsHtml}</div>
        </section>`
          : ''
      }

      <section class="page-block">
        <div class="watch-grid">${cardsHtml}</div>
      </section>

      <section class="page-block" data-stagger style="--stagger-i:4">
        <div class="watch-pipeline" style="margin-bottom:1.15rem;">
          <span class="watch-pipeline-label">${t.pipelineLabel}</span>
          <div class="watch-pipeline-steps">${stepsHtml}</div>
        </div>
        <article class="bento-card spotlight-card">
          <h2 class="skill-card-title" style="margin-bottom:0.45rem;">${t.methodTitle}</h2>
          <p class="page-desc" style="font-size:0.92rem;">${t.methodDesc}</p>
        </article>
      </section>

      ${renderNextPageBanner('veille', lang)}
    </div>
  `;
}

/* ---------- 7. PAGE CONTACT (#/contact) ---------- */
export function renderContactView(lang, isFormConfigured) {
  const t = I18N[lang].contact;
  const tPdf = I18N[lang].pdf;

  const cvBoxHtml = renderPdfBox({
    path: SITE_CONFIG.cv.path,
    downloadName: SITE_CONFIG.cv.downloadFilename,
    title: t.cvBoxTitle,
    subtitle: t.cvBoxSub,
    badge: t.cvBoxBadge,
    previewLabel: tPdf.readDoc,
    downloadLabel: tPdf.download,
    wide: true,
    staggerIndex: 1,
  });

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title flowing-text">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.55rem;">
          <button type="button" class="btn btn-primary btn-sm shimmer-sweep" data-action="open-qr">
            ${ICONS.qr}
            <span>${t.qrBtn}</span>
          </button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="download-vcard">
            ${ICONS.userPlus}
            <span>${t.vcardBtn}</span>
          </button>
        </div>
      </header>

      <section class="page-block">
        ${cvBoxHtml}
      </section>

      <section class="page-block">
        <div class="contact-grid">
          <div class="contact-cards-stack" data-stagger style="--stagger-i:2">
            <div class="contact-card spotlight-card">
              <div class="contact-card-left">
                <span class="icon-box" aria-hidden="true">${ICONS.mail}</span>
                <div>
                  <div class="contact-card-label">${t.cards.emailLabel}</div>
                  <a href="mailto:${SITE_CONFIG.email}" class="contact-card-value">${SITE_CONFIG.email}</a>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="copyEmailBtn" data-action="copy-email">
                ${ICONS.copy}
                <span>${t.cards.copyBtn}</span>
              </button>
            </div>

            <div class="contact-card spotlight-card">
              <div class="contact-card-left">
                <span class="icon-box" aria-hidden="true">${ICONS.linkedin}</span>
                <div>
                  <div class="contact-card-label">${t.cards.linkedinLabel}</div>
                  <div class="contact-card-value">${SITE_CONFIG.links.linkedinDisplay}</div>
                </div>
              </div>
              <a href="${SITE_CONFIG.links.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                <span>${t.cards.openLink}</span>
                ${ICONS.external}
              </a>
            </div>

            <div class="contact-card spotlight-card">
              <div class="contact-card-left">
                <span class="icon-box" aria-hidden="true">${ICONS.github}</span>
                <div>
                  <div class="contact-card-label">${t.cards.githubLabel}</div>
                  <div class="contact-card-value">${SITE_CONFIG.links.githubDisplay}</div>
                </div>
              </div>
              <a href="${SITE_CONFIG.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                <span>${t.cards.openLink}</span>
                ${ICONS.external}
              </a>
            </div>

            <div class="contact-card spotlight-card">
              <div class="contact-card-left">
                <span class="icon-box" aria-hidden="true">${ICONS.mapPin}</span>
                <div>
                  <div class="contact-card-label">${t.cards.locationLabel}</div>
                  <div class="contact-card-value">${t.cards.locationValue}</div>
                  <div class="contact-card-sub">${t.cards.locationSub}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="contact-form-card spotlight-card" data-stagger style="--stagger-i:3">
            <h2 class="skill-card-title" style="font-size:1.18rem; margin-bottom:0.35rem;">${t.form.title}</h2>
            <p class="skill-card-desc" style="margin-bottom:1.25rem;">${t.form.subtitle}</p>

            <form id="contactForm" novalidate>
              <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" class="sr-only" aria-hidden="true">

              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="contactName">${t.form.nameLabel}</label>
                  <input type="text" id="contactName" name="name" class="form-control" required placeholder="${t.form.namePlaceholder}">
                </div>

                <div class="form-group">
                  <label class="form-label" for="contactEmail">${t.form.emailLabel}</label>
                  <input type="email" id="contactEmail" name="email" class="form-control" required placeholder="${t.form.emailPlaceholder}">
                </div>

                <div class="form-group is-full">
                  <label class="form-label" for="contactSubject">${t.form.subjectLabel}</label>
                  <input type="text" id="contactSubject" name="subject" class="form-control" required placeholder="${t.form.subjectPlaceholder}">
                </div>

                <div class="form-group is-full">
                  <label class="form-label" for="contactMessage">${t.form.messageLabel}</label>
                  <textarea id="contactMessage" name="message" class="form-control" required placeholder="${t.form.messagePlaceholder}"></textarea>
                </div>
              </div>

              <div class="form-footer">
                <span class="form-note">${isFormConfigured ? t.form.noteDirect : t.form.noteFallback}</span>
                <button type="submit" class="btn btn-primary shimmer-sweep" id="contactSubmitBtn">
                  ${ICONS.send}
                  <span>${t.form.submitBtn}</span>
                </button>
              </div>

              <div class="form-status" id="contactFormStatus" role="status" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </section>

      ${renderNextPageBanner('contact', lang)}
    </div>
  `;
}

/* ---------- 8. DIAGNOSTIC 404 VIEW (#/<unknown-route>) ---------- */
export function renderNotFoundView(lang, badPath = '') {
  const t = I18N[lang].notFound;
  const safePath = escapeHtml(badPath || 'unknown-host');

  return `
    <div class="page-view container">
      <section class="diag-404 spotlight-card conic-border" data-stagger style="--stagger-i:0">
        <span class="pdf-pill shimmer-sweep" style="margin-bottom:0.85rem;">${t.code}</span>
        <h1 class="page-title flowing-text" style="margin-top:0.5rem;">${t.title}</h1>
        <p class="page-desc" style="margin-top:0.55rem;">${t.desc}</p>

        <pre class="diag-trace"><code>$ traceroute -m 4 portfolio.cyprien.local/${safePath}
 1  gateway.grenoble.local     0.42 ms  [OK]
 2  core-cisco.esrf.generic    0.85 ms  [FORWARDED]
 3  router-spa.portfolio       1.12 ms  [NO ROUTE TO #/${safePath}]
 4  * * *  TTL expired in transit — Destination Host Unreachable</code></pre>

        <div style="display:flex; flex-wrap:wrap; gap:0.7rem; align-items:center;">
          <a href="#/accueil" class="btn btn-primary shimmer-sweep" data-route-link="accueil">
            ${ICONS.home}
            <span>${t.ctaHome}</span>
          </a>
          <button type="button" class="btn btn-ghost btn-sm mono" data-action="trigger-easter-egg">
            ${ICONS.zap}
            <span>${t.easterBtn}</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

/* ---------- RECRUITER MODE « SYNTHÈSE 30s » BODY ---------- */
export function renderRecruiterModalBody(lang) {
  const t = I18N[lang].recruiter;
  return `
    <p class="page-desc" style="font-size:0.92rem; margin-bottom:0.4rem;">${t.subtitle}</p>
    <div class="recruiter-grid">
      <div class="recruiter-box">
        <div class="modal-section-label">${t.currentTitle}</div>
        <p class="modal-text" style="font-size:0.86rem;">${t.currentBody}</p>
      </div>
      <div class="recruiter-box">
        <div class="modal-section-label">${t.eduTitle}</div>
        <p class="modal-text" style="font-size:0.86rem;">${t.eduBody}</p>
      </div>
      <div class="recruiter-box is-full">
        <div class="modal-section-label">${t.skillsTitle}</div>
        <ul class="mission-points recruiter-skills-list">
          ${t.skillsList.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
      <div class="recruiter-box is-full">
        <div class="modal-section-label">${t.certsTitle}</div>
        <p class="modal-text" style="font-size:0.86rem;">${t.certsBody}</p>
      </div>
    </div>
  `;
}

/* ---------- VISUAL CIDR CALCULATOR RESULTS ---------- */
export function renderCidrResultsHtml(res, lang) {
  if (!res.ok) {
    return `<div class="form-status is-visible is-error">${escapeHtml(res.error)}</div>`;
  }
  const L = I18N[lang].cidr.labels;
  const cells = [
    { label: L.cidr, val: res.cidr },
    { label: L.network, val: res.network },
    { label: L.mask, val: res.mask },
    { label: L.wildcard, val: res.wildcard },
    { label: L.broadcast, val: res.broadcast },
    { label: L.range, val: `${res.firstUsable} — ${res.lastUsable}` },
    { label: L.hosts, val: `${res.usableHostsFormatted} (${res.totalAddressesFormatted} total)` },
    { label: L.scope, val: res.scope },
  ];

  return `
    <div class="cidr-results-grid">
      ${cells
        .map(
          (c) => `
        <div class="cidr-cell">
          <div class="cidr-cell-label">${escapeHtml(c.label)}</div>
          <div class="cidr-cell-val">${escapeHtml(c.val)}</div>
        </div>`
        )
        .join('')}
    </div>
  `;
}
