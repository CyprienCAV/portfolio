/**
 * ============================================================================
 * VUES MULTI-PAGES V2 (7 PAGES DISTINCTES + NAVIGATION GUIDÉE « PAGE SUIVANTE »)
 * ============================================================================
 * 1. #/accueil   — Hero, terminal SysOps interactif, compteurs, accès rapides
 * 2. #/parcours  — Expériences filtrables, formations, Bento skills, 3 Cisco PDF
 * 3. #/epsi      — École EPSI, LP ASRBD SysOps, frise 2021–2029 & Master Bac+5
 * 4. #/esrf      — Synchrotron Européen, rôle & 8 missions IT Network filtrables
 * 5. #/projets   — 5 projets techniques + Boîtes à PDF + 3 cartes À venir
 * 6. #/veille    — Dashboard dédié Veille Technologique & workflow
 * 7. #/contact   — Boîte à PDF CV, cartes d'accès direct & formulaire Web3Forms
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
        <span class="metric-value" data-count-to="${m.count}" data-count-prefix="${m.prefix}" data-count-suffix="${m.suffix}">${m.prefix}${m.count}${m.suffix}</span>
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
          <div class="status-badge">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${t.status}</span>
          </div>

          <h1 class="hero-name">Cyprien Cavoli</h1>

          <p class="hero-role">
            <span>${t.roleMain}</span>
            <span class="hero-role-accent"> ${t.roleAccent}</span>
          </p>

          <p class="hero-subtitle">${t.subtitle}</p>

          <div class="hero-cta-group">
            <a href="#/projets" class="btn btn-primary" data-route-link="projets">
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
          <div class="terminal-window" aria-label="Terminal SysOps">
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
              <button type="button" class="term-chip" data-term-cmd="whoami">whoami</button>
              <button type="button" class="term-chip" data-term-cmd="esrf">esrf</button>
              <button type="button" class="term-chip" data-term-cmd="epsi">epsi</button>
              <button type="button" class="term-chip" data-term-cmd="skills">skills</button>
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

export function renderParcoursView(lang, parcoursFilter) {
  const t = I18N[lang].parcours;
  const tPdf = I18N[lang].pdf;
  const itCount = EXPERIENCES.filter((e) => e.isIT).length;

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

  const skillsHtml = SKILL_CATEGORIES.map((cat, idx) => {
    const loc = cat[lang];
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
          ${loc.tags.map((tag) => `<li class="tech-tag">${tag}</li>`).join('')}
        </ul>
        ${schematic}
      </article>`;
  }).join('');

  const certsHtml = CERTIFICATIONS.map((c, idx) =>
    renderPdfBox({
      path: c.pdfPath,
      downloadName: c.downloadName,
      title: c[lang].title,
      subtitle: c[lang].sub,
      badge: c.issuer,
      meta: c[lang].date,
      previewLabel: tPdf.preview,
      downloadLabel: tPdf.download,
      staggerIndex: idx + 5,
    })
  ).join('');

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title">${t.title}</h1>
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
        </div>
        <div class="bento-grid">${skillsHtml}</div>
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
      <article class="master-card spotlight-card tilt-card" data-stagger style="--stagger-i:${idx + 6}">
        <div class="skill-card-head" style="margin-bottom:0.25rem;">
          <span class="icon-box" aria-hidden="true">${ICONS[m.icon]}</span>
          <span class="pdf-pill">${t.targetBadge}</span>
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
          <h1 class="page-title">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <span class="status-badge">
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
              <span class="pdf-pill" style="margin-bottom:0.8rem;">${t.currentBadge}</span>
              <h2 class="skill-card-title" style="font-size:1.2rem; margin-top:0.5rem;">${t.currentTitle}</h2>
              <p class="skill-card-desc" style="margin-top:0.45rem; margin-bottom:0;">${t.currentSub}</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <a href="#/esrf" class="btn btn-primary btn-sm" data-route-link="esrf">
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
        <article class="mission-card spotlight-card tilt-card" data-stagger style="--stagger-i:${idx}">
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
          <h1 class="page-title">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
        <span class="status-badge">
          <span class="status-dot-ok" aria-hidden="true"></span>
          <span>IT Network · Grenoble</span>
        </span>
      </header>

      <section class="page-block">
        <div class="esrf-hero-grid" data-stagger style="--stagger-i:1">
          <article class="esrf-quote-card spotlight-card">
            <div>
              <span class="pdf-pill">${t.roleLabel}</span>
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

export function renderProjectsView(lang, projectFilter) {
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
        previewLabel: tPdf.preview,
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
          <h1 class="page-title">${t.title}</h1>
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
export function renderWatchView(lang) {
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
          <h1 class="page-title">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
        </div>
      </header>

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
    previewLabel: tPdf.preview,
    downloadLabel: tPdf.download,
    wide: true,
    staggerIndex: 1,
  });

  return `
    <div class="page-view container">
      <header class="page-header" data-stagger style="--stagger-i:0">
        <div class="page-header-copy">
          <span class="section-eyebrow">${t.eyebrow}</span>
          <h1 class="page-title">${t.title}</h1>
          <p class="page-desc">${t.desc}</p>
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
                <button type="submit" class="btn btn-primary" id="contactSubmitBtn">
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
