/**
 * ============================================================================
 * SCHÉMA INTERACTIF ARCHITECTURE RÉSEAU ESRF — STYLE DRAW.IO (SVG PUR)
 * ============================================================================
 * 100 % générique (aucune IP réelle ni donnée confidentielle).
 * Supporte : Zoom +/-, Centrer/Reset, Plein écran, glisser-déposer (Pan) à la
 * souris ou au doigt, surbrillance dynamique des liaisons et panneau latéral
 * synchronisé avec les 8 missions ESRF.
 */

import { ESRF_MISSIONS } from './data.js';
import { I18N } from './i18n.js';

export const ESRF_DIAGRAM_NODES = [
  {
    id: 'beamlines',
    x: 38,
    y: 44,
    w: 244,
    h: 92,
    missionIds: ['esrf-m2'],
    accent: 'beam',
    fr: { title: 'Lignes de lumière & Instruments', sub: 'Alim. HV · Stations · DHCP auto' },
    en: { title: 'Beamlines & Instruments', sub: 'HV Supplies · Stations · Auto DHCP' },
  },
  {
    id: 'trolleys',
    x: 38,
    y: 204,
    w: 244,
    h: 92,
    missionIds: ['esrf-m3'],
    accent: 'beam',
    fr: { title: 'Chariots Mobiles', sub: '1 lien Ethernet · PoE & VLAN' },
    en: { title: 'Mobile Trolleys', sub: 'Single Ethernet · PoE & VLAN' },
  },
  {
    id: 'optics',
    x: 348,
    y: 124,
    w: 224,
    h: 92,
    missionIds: ['esrf-m6'],
    accent: 'optic',
    fr: { title: 'Liaison Optique Rad-Hard', sub: 'Multimode 50–300 m · > 1 MGy' },
    en: { title: 'Rad-Hard Optical Link', sub: 'Multimode 50–300 m · > 1 MGy' },
  },
  {
    id: 'cisco',
    x: 638,
    y: 116,
    w: 256,
    h: 108,
    missionIds: ['esrf-m1'],
    accent: 'core',
    fr: { title: 'Cœur & Commutation Cisco', sub: 'Switches · Console Série · Hardware' },
    en: { title: 'Cisco Core & Switching', sub: 'Switches · Serial Console · Hardware' },
  },
  {
    id: 'monitoring',
    x: 478,
    y: 308,
    w: 256,
    h: 92,
    missionIds: ['esrf-m4'],
    accent: 'ops',
    fr: { title: 'Supervision & Télémétrie', sub: 'Raspberry Pi · SmokePing · UPS/PDU' },
    en: { title: 'Monitoring & Telemetry', sub: 'Raspberry Pi · SmokePing · UPS/PDU' },
  },
  {
    id: 'timing',
    x: 786,
    y: 308,
    w: 236,
    h: 92,
    missionIds: ['esrf-m5'],
    accent: 'ops',
    fr: { title: 'Synchronisation Temporelle', sub: 'NTP · Horloges GORGY Timing' },
    en: { title: 'Time Synchronization', sub: 'NTP · GORGY Timing Clocks' },
  },
  {
    id: 'tooling',
    x: 638,
    y: 8,
    w: 256,
    h: 74,
    missionIds: ['esrf-m7', 'esrf-m8'],
    accent: 'tools',
    fr: { title: 'Outils Internes & Doc', sub: 'Apps Python/Qt · Docs FR/EN' },
    en: { title: 'Internal Tooling & Docs', sub: 'Python/Qt Apps · FR/EN Docs' },
  },
];

// Orthogonal right-angle draw.io paths connecting nodes
const EDGES = [
  { id: 'e1', from: 'beamlines', to: 'optics', d: 'M 282 90 H 316 V 154 H 348', labelFr: 'DHCP', labelEn: 'DHCP' },
  { id: 'e2', from: 'trolleys', to: 'optics', d: 'M 282 250 H 316 V 186 H 348', labelFr: 'PoE / VLAN', labelEn: 'PoE / VLAN' },
  { id: 'e3', from: 'optics', to: 'cisco', d: 'M 572 170 H 638', labelFr: 'Fibre >1 MGy', labelEn: 'Fiber >1 MGy' },
  { id: 'e4', from: 'cisco', to: 'monitoring', d: 'M 716 224 V 268 H 606 V 308', labelFr: 'SNMP / ICMP', labelEn: 'SNMP / ICMP' },
  { id: 'e5', from: 'cisco', to: 'timing', d: 'M 808 224 V 268 H 904 V 308', labelFr: 'NTP', labelEn: 'NTP' },
  { id: 'e6', from: 'tooling', to: 'cisco', d: 'M 766 82 V 116', labelFr: 'Ops / Docs', labelEn: 'Ops / Docs' },
  { id: 'e7', from: 'monitoring', to: 'timing', d: 'M 734 354 H 786', labelFr: 'Horodatage', labelEn: 'Timestamp' },
];

export function renderEsrfDiagramSection(lang) {
  const t = I18N[lang].esrf.diagram;
  const nodesSvg = ESRF_DIAGRAM_NODES.map((n) => {
    const loc = n[lang];
    return `
      <g class="dio-node dio-node-${n.accent}" data-dio-node="${n.id}" tabindex="0" role="button" aria-label="${loc.title}">
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="12" class="dio-box"/>
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="6" rx="3" class="dio-box-bar"/>
        <text x="${n.x + 15}" y="${n.y + 38}" class="dio-title">${loc.title}</text>
        <text x="${n.x + 15}" y="${n.y + 62}" class="dio-sub">${loc.sub}</text>
      </g>`;
  }).join('');

  const edgesSvg = EDGES.map((e) => {
    return `
      <g class="dio-edge" data-dio-edge="${e.id}" data-from="${e.from}" data-to="${e.to}">
        <path d="${e.d}" class="dio-edge-path" marker-end="url(#dioArrow)"/>
        <path d="${e.d}" class="dio-edge-pulse"/>
      </g>`;
  }).join('');

  return `
    <div class="dio-shell spotlight-card" id="esrfDiagramShell" data-stagger style="--stagger-i:2">
      <div class="dio-toolbar">
        <div class="dio-toolbar-left">
          <span class="pdf-pill">draw.io · SVG</span>
          <span class="dio-toolbar-title">${t.title}</span>
        </div>
        <div class="dio-toolbar-controls">
          <button type="button" class="btn btn-ghost btn-sm" id="dioZoomOut" aria-label="${t.zoomOut}" title="${t.zoomOut}">−</button>
          <span class="mono" id="dioZoomReadout" style="font-size:0.74rem; color:var(--text-muted); min-width:44px; text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="dioZoomIn" aria-label="${t.zoomIn}" title="${t.zoomIn}">+</button>
          <button type="button" class="btn btn-ghost btn-sm" id="dioReset" title="${t.reset}">${t.reset}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="dioFullscreen" title="${t.fullscreen}">${t.fullscreen}</button>
        </div>
      </div>

      <div class="dio-workspace">
        <div class="dio-viewport" id="dioViewport" aria-label="${t.canvasAria}">
          <svg id="dioSvg" class="dio-svg" viewBox="0 0 1055 430" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dioGridMinor" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--dio-grid-minor)" stroke-width="0.75"/>
              </pattern>
              <pattern id="dioGridMajor" width="100" height="100" patternUnits="userSpaceOnUse">
                <rect width="100" height="100" fill="url(#dioGridMinor)"/>
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="var(--dio-grid-major)" stroke-width="1"/>
              </pattern>
              <marker id="dioArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)"/>
              </marker>
            </defs>

            <rect x="-1200" y="-1200" width="3600" height="2800" fill="url(#dioGridMajor)"/>

            <g id="dioTransformGroup">
              <!-- Subtle Zone Brackets -->
              <rect x="20" y="24" width="280" height="292" rx="14" class="dio-zone"/>
              <text x="34" y="410" class="dio-caption">${t.genericNote}</text>
              ${edgesSvg}
              ${nodesSvg}
            </g>
          </svg>
          <span class="dio-pan-hint">${t.panHint}</span>
        </div>

        <aside class="dio-inspector" id="dioInspector" aria-live="polite"></aside>
      </div>
    </div>
  `;
}

/**
 * Initialise les interactions Zoom, Pan, Plein écran et Sélection de nœuds
 * sur le schéma ESRF monté dans le DOM.
 */
export function mountEsrfDiagram(lang) {
  const shell = document.getElementById('esrfDiagramShell');
  const viewport = document.getElementById('dioViewport');
  const group = document.getElementById('dioTransformGroup');
  const inspector = document.getElementById('dioInspector');
  const zoomReadout = document.getElementById('dioZoomReadout');
  if (!shell || !viewport || !group || !inspector) return;

  const t = I18N[lang].esrf.diagram;
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;

  function applyTransform() {
    group.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${scale.toFixed(2)})`);
    if (zoomReadout) zoomReadout.textContent = `${Math.round(scale * 100)}%`;
  }

  function selectNode(nodeId) {
    const node = ESRF_DIAGRAM_NODES.find((n) => n.id === nodeId) || ESRF_DIAGRAM_NODES[3];

    shell.querySelectorAll('[data-dio-node]').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-dio-node') === node.id);
    });

    shell.querySelectorAll('[data-dio-edge]').forEach((el) => {
      const linked = el.getAttribute('data-from') === node.id || el.getAttribute('data-to') === node.id;
      el.classList.toggle('is-linked', linked);
    });

    const linkedMissions = node.missionIds
      .map((id) => ESRF_MISSIONS.find((m) => m.id === id))
      .filter(Boolean);

    inspector.innerHTML = `
      <div class="dio-inspector-head">
        <span class="pdf-pill">${t.inspectorTag}</span>
        <h3 class="dio-inspector-title">${node[lang].title}</h3>
        <p class="dio-inspector-sub">${node[lang].sub}</p>
      </div>
      <div class="dio-inspector-body">
        ${linkedMissions
          .map(
            (m) => `
          <div class="dio-inspector-mission">
            <div class="dio-inspector-m-head">
              <span class="mission-index">MISSION ${m.num}</span>
              <strong>${m[lang].title}</strong>
            </div>
            <ul class="mission-points">
              ${m[lang].points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
            <ul class="tag-list" style="margin-top:0.65rem;">
              ${m[lang].badges.map((b) => `<li class="tech-tag">${b}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-scroll-mission="${linkedMissions[0]?.id || ''}">
        ${t.jumpToMission}
      </button>
    `;
  }

  // Node clicks & keyboard activation
  shell.addEventListener('click', (e) => {
    const nodeEl = e.target.closest('[data-dio-node]');
    if (nodeEl) {
      selectNode(nodeEl.getAttribute('data-dio-node'));
      return;
    }

    const jumpBtn = e.target.closest('[data-scroll-mission]');
    if (jumpBtn) {
      const mId = jumpBtn.getAttribute('data-scroll-mission');
      let card = document.querySelector(`[data-mission-card="${mId}"]`);
      if (!card) {
        document.querySelector('[data-esrf-filter="all"]')?.click();
        card = document.querySelector(`[data-mission-card="${mId}"]`);
      }
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-highlighted');
        window.setTimeout(() => card.classList.remove('is-highlighted'), 1800);
      }
    }
  });

  shell.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute?.('data-dio-node')) {
      e.preventDefault();
      selectNode(e.target.getAttribute('data-dio-node'));
    }
  });

  // Toolbar controls
  document.getElementById('dioZoomIn')?.addEventListener('click', () => {
    scale = Math.min(2.0, scale + 0.18);
    applyTransform();
  });
  document.getElementById('dioZoomOut')?.addEventListener('click', () => {
    scale = Math.max(0.65, scale - 0.18);
    applyTransform();
  });
  document.getElementById('dioReset')?.addEventListener('click', () => {
    scale = 1;
    tx = 0;
    ty = 0;
    applyTransform();
  });
  document.getElementById('dioFullscreen')?.addEventListener('click', () => {
    if (document.fullscreenElement === shell) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      shell.requestFullscreen?.().catch(() => {});
    }
  });

  // Drag-to-Pan (mouse + touch)
  viewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-dio-node]')) return;
    dragging = true;
    startX = e.clientX - tx;
    startY = e.clientY - ty;
    viewport.setPointerCapture?.(e.pointerId);
    viewport.classList.add('is-dragging');
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    tx = Math.max(-420, Math.min(420, e.clientX - startX));
    ty = Math.max(-240, Math.min(240, e.clientY - startY));
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
    viewport.classList.remove('is-dragging');
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  applyTransform();
  selectNode('cisco');
}
