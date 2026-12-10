/**
 * ============================================================================
 * GÉNÉRATEUR vCard (.vcf) — Téléchargement instantané vers Carnet d'adresses
 * ============================================================================
 */

import { SITE_CONFIG } from './config.js';

export function buildVCardContent() {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Cavoli;Cyprien;;;',
    'FN:Cyprien Cavoli',
    'ORG:ESRF — The European Synchrotron (IT Network)',
    'TITLE:Technicien Réseau — Alternant SysOps @ ESRF',
    `EMAIL;TYPE=INTERNET,PREF:${SITE_CONFIG.email}`,
    'ADR;TYPE=WORK:;;Grenoble;;;France',
    'URL:https://cypriencav.github.io/portfolio/',
    `X-SOCIALPROFILE;TYPE=linkedin:${SITE_CONFIG.links.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${SITE_CONFIG.links.github}`,
    `NOTE:LP ASRBD (SysOps) EPSI Grenoble · Alternant IT Network @ ESRF · LinkedIn: ${SITE_CONFIG.links.linkedin} · GitHub: ${SITE_CONFIG.links.github}`,
    'END:VCARD',
  ];
  return `${lines.join('\r\n')}\r\n`;
}

export function downloadVCard() {
  const content = buildVCardContent();
  const blob = new Blob([content], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Cyprien_Cavoli.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
