/**
 * ============================================================================
 * DONNÉES STRUCTURÉES BILINGUES V2 — Parcours, EPSI, ESRF, Projets & Veille
 * ============================================================================
 */

export const SKILL_CATEGORIES = [
  {
    id: 'network',
    span: 'bento-span-7',
    code: 'NET.INFRA',
    icon: 'network',
    hasSchematic: true,
    fr: {
      title: 'Réseaux & Infrastructures',
      desc: 'Administration Cisco, câblage cuivre & fibre optique, segmentation VLAN, PoE, supervision et exploitation en environnement critique.',
      items: [
        { name: 'Cisco (Console Série / Switch)', level: 'prod' },
        { name: 'Ethernet & PoE', level: 'prod' },
        { name: 'Fibre Multimode / Rad-Hard >1 MGy', level: 'prod' },
        { name: 'DHCP / NTP / GORGY Timing', level: 'prod' },
        { name: 'Segmentation VLAN', level: 'prod' },
        { name: 'Routage / Pare-feu (OPNsense)', level: 'proj' },
        { name: 'Baies & Racks Data-Center', level: 'prod' },
        { name: 'Architectures HA Multi-Sites', level: 'master' },
      ],
    },
    en: {
      title: 'Networking & Infrastructure',
      desc: 'Cisco administration, copper & fiber optics, VLAN segmentation, PoE, continuous monitoring, and operations in critical environments.',
      items: [
        { name: 'Cisco (Serial Console / Switches)', level: 'prod' },
        { name: 'Ethernet & PoE', level: 'prod' },
        { name: 'Multimode / Rad-Hard Fiber >1 MGy', level: 'prod' },
        { name: 'DHCP / NTP / GORGY Timing', level: 'prod' },
        { name: 'VLAN Segmentation', level: 'prod' },
        { name: 'Routing / Firewall (OPNsense)', level: 'proj' },
        { name: 'Data-Center Racks & Patching', level: 'prod' },
        { name: 'Multi-Site HA Architectures', level: 'master' },
      ],
    },
  },
  {
    id: 'systems',
    span: 'bento-span-5',
    code: 'SYS.VIRT',
    icon: 'server',
    fr: {
      title: 'Systèmes & Supervision',
      desc: "Administration multi-OS, annuaire Active Directory, stockage redondé RAID, stations Raspberry Pi et hypervision.",
      items: [
        { name: 'Linux (Ubuntu / Debian / Raspberry Pi)', level: 'prod' },
        { name: 'SmokePing / Zabbix / Netdata', level: 'prod' },
        { name: 'Supervision UPS / PDU', level: 'prod' },
        { name: 'Windows Server & Active Directory', level: 'proj' },
        { name: 'Proxmox / VMware / Hyper-V', level: 'proj' },
        { name: 'SCCM & Outils ITSM', level: 'proj' },
        { name: 'Orchestration Docker / Ansible', level: 'master' },
      ],
    },
    en: {
      title: 'Systems & Telemetry',
      desc: 'Cross-platform server administration, Active Directory, RAID storage, Raspberry Pi probes, and hypervisors.',
      items: [
        { name: 'Linux (Ubuntu / Debian / Raspberry Pi)', level: 'prod' },
        { name: 'SmokePing / Zabbix / Netdata', level: 'prod' },
        { name: 'UPS / PDU Monitoring', level: 'prod' },
        { name: 'Windows Server & Active Directory', level: 'proj' },
        { name: 'Proxmox / VMware / Hyper-V', level: 'proj' },
        { name: 'SCCM & ITSM Tools', level: 'proj' },
        { name: 'Docker / Ansible Orchestration', level: 'master' },
      ],
    },
  },
  {
    id: 'security',
    span: 'bento-span-5',
    code: 'SEC.OPS',
    icon: 'shield',
    fr: {
      title: 'Sécurité & Sûreté',
      desc: 'Convergence entre sûreté physique électronique, durcissement système, conformité RGPD et veille vulnérabilités active.',
      items: [
        { name: "Contrôle d'accès & Vidéosurveillance", level: 'prod' },
        { name: 'Veille CERT-FR / ANSSI', level: 'prod' },
        { name: 'Conformité RGPD', level: 'proj' },
        { name: "Durcissement d'infrastructure", level: 'proj' },
        { name: 'Audit & Défense Cyber (Zero Trust)', level: 'master' },
      ],
    },
    en: {
      title: 'Security & Physical Safety',
      desc: 'Bridging physical electronic security systems, infrastructure hardening, GDPR compliance, and proactive vulnerability tracking.',
      items: [
        { name: 'Access Control & Video Surveillance', level: 'prod' },
        { name: 'CERT-FR / ANSSI Threat Watch', level: 'prod' },
        { name: 'GDPR Compliance', level: 'proj' },
        { name: 'Infrastructure Hardening', level: 'proj' },
        { name: 'Cyber Defense & Audit (Zero Trust)', level: 'master' },
      ],
    },
  },
  {
    id: 'dev',
    span: 'bento-span-7',
    code: 'DEV.AUTO',
    icon: 'code',
    fr: {
      title: 'Développement, Outillage & 3D',
      desc: "Applications de bureau internes Python/Qt, bots d'automatisation, dashboards web, documentation bilingue et modélisation 3D.",
      items: [
        { name: 'Python & Qt (Installeurs Desktop)', level: 'prod' },
        { name: 'Documentation technique FR / EN', level: 'prod' },
        { name: 'Discord API & Automation', level: 'proj' },
        { name: 'Node.js / PHP / MySQL', level: 'proj' },
        { name: 'Git / GitHub & Actions', level: 'proj' },
        { name: 'OpenSCAD & Blender (3D)', level: 'proj' },
        { name: 'Infrastructure as Code (IaC)', level: 'master' },
      ],
    },
    en: {
      title: 'Development, Tooling & 3D',
      desc: 'Internal Python/Qt desktop utilities, automation bots, relational web dashboards, bilingual runbooks, and 3D modeling.',
      items: [
        { name: 'Python & Qt (Desktop Installers)', level: 'prod' },
        { name: 'Bilingual Technical Docs (FR / EN)', level: 'prod' },
        { name: 'Discord API & Automation', level: 'proj' },
        { name: 'Node.js / PHP / MySQL', level: 'proj' },
        { name: 'Git / GitHub & Actions', level: 'proj' },
        { name: 'OpenSCAD & Blender (3D)', level: 'proj' },
        { name: 'Infrastructure as Code (IaC)', level: 'master' },
      ],
    },
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cisco-networking',
    issuer: 'Cisco NetAcad · PDF',
    pdfPath: './assets/certifications/cisco-networking-basics.pdf',
    downloadName: 'Cisco-Networking-Basics-Cyprien-Cavoli.pdf',
    fr: {
      title: 'Cisco — Networking Basics',
      date: 'Nov. 2024',
      sub: 'Protocoles TCP/IP, adressage, commutation et fondations réseau.',
    },
    en: {
      title: 'Cisco — Networking Basics',
      date: 'Nov 2024',
      sub: 'TCP/IP protocols, IP addressing, switching, and core networking.',
    },
  },
  {
    id: 'cisco-cyber',
    issuer: 'Cisco NetAcad · PDF',
    pdfPath: './assets/certifications/cisco-intro-cybersecurity.pdf',
    downloadName: 'Cisco-Introduction-Cybersecurity-Cyprien-Cavoli.pdf',
    fr: {
      title: 'Cisco — Introduction to Cybersecurity',
      date: 'Déc. 2024',
      sub: 'Principes de cyberdéfense, menaces et hygiène sécurité opérationnelle.',
    },
    en: {
      title: 'Cisco — Introduction to Cybersecurity',
      date: 'Dec 2024',
      sub: 'Cyber defense fundamentals, threat landscape, and operational security.',
    },
  },
  {
    id: 'cisco-python',
    issuer: 'Cisco NetAcad · PDF',
    pdfPath: './assets/certifications/cisco-python-essentials-1.pdf',
    downloadName: 'Cisco-Python-Essentials-1-Cyprien-Cavoli.pdf',
    fr: {
      title: 'Cisco — Python Essentials 1',
      date: 'Fév. 2026',
      sub: 'Algorithmique, structures de données et fondamentaux Python.',
    },
    en: {
      title: 'Cisco — Python Essentials 1',
      date: 'Feb 2026',
      sub: 'Algorithmic foundations, data structures, and Python scripting.',
    },
  },
];

export const EXPERIENCES = [
  {
    id: 'esrf',
    isIT: true,
    isCurrent: true,
    fr: {
      period: "Sept. 2026 – Aujourd'hui",
      role: 'Alternant — Technicien Réseau (IT Network)',
      org: 'ESRF (The European Synchrotron) · Grenoble',
      desc: "Cycle de vie complet de l'infrastructure réseau : Cisco, lignes de lumière, DHCP/VLAN/PoE, supervision Raspberry Pi, NTP/GORGY, fibre Rad-Hard et outillage Python/Qt.",
    },
    en: {
      period: 'Sep 2026 – Present',
      role: 'Apprentice — Network Technician (IT Network)',
      org: 'ESRF (The European Synchrotron) · Grenoble',
      desc: 'Full lifecycle of synchrotron network infrastructure: Cisco hardware, beamline integration, DHCP/VLAN/PoE, Raspberry Pi monitoring, NTP/GORGY timing, Rad-Hard fiber, and Python/Qt tooling.',
    },
  },
  {
    id: 'spie-2026',
    isIT: true,
    isCurrent: false,
    fr: {
      period: 'Mars 2026 – Avr. 2026',
      role: 'Stage — Technicien de sûreté',
      org: 'SPIE ICS · Montbonnot-Saint-Martin',
      desc: "Déploiement et maintenance de systèmes de contrôle d'accès, vidéosurveillance et systèmes intégrés.",
    },
    en: {
      period: 'Mar 2026 – Apr 2026',
      role: 'Internship — Security Systems Technician',
      org: 'SPIE ICS · Montbonnot-Saint-Martin',
      desc: 'Deployment and maintenance of access control, video surveillance, and integrated electronic security systems.',
    },
  },
  {
    id: 'agri-2025',
    isIT: false,
    isCurrent: false,
    fr: {
      period: 'Juil. 2025 – Août 2025',
      role: 'Ouvrier agricole saisonnier',
      org: 'Exploitation agricole familiale · Servonnière',
      desc: "Travail d'équipe, rigueur et endurance sur exploitations agricoles.",
    },
    en: {
      period: 'Jul 2025 – Aug 2025',
      role: 'Seasonal Agricultural Worker',
      org: 'Family Farm · Servonnière',
      desc: 'Teamwork, discipline, and physical endurance across seasonal agricultural operations.',
    },
  },
  {
    id: 'spie-2025',
    isIT: true,
    isCurrent: false,
    fr: {
      period: 'Juin 2025 – Juil. 2025',
      role: 'Stage — Technicien de sûreté',
      org: 'SPIE ICS · Montbonnot-Saint-Martin',
      desc: 'Services réseau et intégration de systèmes de sûreté.',
    },
    en: {
      period: 'Jun 2025 – Jul 2025',
      role: 'Internship — Security Systems Technician',
      org: 'SPIE ICS · Montbonnot-Saint-Martin',
      desc: 'Network services and integration of electronic security infrastructures.',
    },
  },
  {
    id: 'utile-2024',
    isIT: false,
    isCurrent: false,
    fr: {
      period: 'Avr. 2024 – Juil. 2024',
      role: 'Équipier Polyvalent / Caissier',
      org: 'Utile · Grenoble',
      desc: 'Relation client, gestion de caisse, autonomie et polyvalence en magasin.',
    },
    en: {
      period: 'Apr 2024 – Jul 2024',
      role: 'Store Associate / Cashier',
      org: 'Utile · Grenoble',
      desc: 'Customer service, register management, autonomy, and day-to-day store versatility.',
    },
  },
  {
    id: 'spie-seb-2024',
    isIT: true,
    isCurrent: false,
    fr: {
      period: 'Janv. 2024 – Avr. 2024',
      role: 'Stage — Technicien de proximité IT N2',
      org: 'SPIE ICS (mission chez Groupe SEB) · Écully / Bron',
      desc: 'Support utilisateurs N1/N2, préparation et maintenance de parcs informatiques, services réseau.',
    },
    en: {
      period: 'Jan 2024 – Apr 2024',
      role: 'Internship — L2 IT Field Support Technician',
      org: 'SPIE ICS (assigned to Groupe SEB) · Écully / Bron',
      desc: 'L1/L2 user support, workstation staging, enterprise fleet maintenance, and network services.',
    },
  },
  {
    id: 'capgemini-hpe-2022',
    isIT: true,
    isCurrent: false,
    fr: {
      period: 'Nov. 2022 – Janv. 2023',
      role: 'Stage — Administrateur Réseau et Systèmes',
      org: 'Capgemini Engineering (mission chez Hewlett Packard Entreprise) · Grenoble',
      desc: "Découverte et administration d'infrastructures systèmes et réseaux en environnement grand compte.",
    },
    en: {
      period: 'Nov 2022 – Jan 2023',
      role: 'Internship — Network & Systems Administrator',
      org: 'Capgemini Engineering (assigned to Hewlett Packard Enterprise) · Grenoble',
      desc: 'Discovery and administration of enterprise systems and network infrastructures in a global tech environment.',
    },
  },
];

export const EDUCATION = [
  {
    id: 'epsi-asrbd',
    isCurrent: true,
    badgeType: 'live',
    fr: {
      period: '2026 – 2027',
      degree: 'Licence Professionnelle (Bac+3) ASRBD — Parcours SysOps',
      school: 'Groupe EPSI · Grenoble',
      desc: 'Titre RNCP 41996 (niveau 6) : Administrateur Systèmes, Réseaux et Bases de Données.',
    },
    en: {
      period: '2026 – 2027',
      degree: 'BSc (Bac+3) ASRBD — SysOps Specialization',
      school: 'Groupe EPSI · Grenoble',
      desc: 'French National Qualification RNCP 41996 (EQF Level 6): Systems, Network & Database Administrator.',
    },
  },
  {
    id: 'bts-sio',
    isCurrent: false,
    badgeType: 'obtained',
    fr: {
      period: '2024 – 2026',
      degree: 'BTS SIO — Option SISR',
      school: 'Lycée Louise Michel · Grenoble',
      desc: "Services Informatiques aux Organisations, spécialité Solutions d'Infrastructure, Systèmes et Réseaux.",
    },
    en: {
      period: '2024 – 2026',
      degree: 'BTS SIO — SISR Track (Associate Degree)',
      school: 'Lycée Louise Michel · Grenoble',
      desc: 'IT Services for Organizations, majoring in Infrastructure, Systems, and Network Solutions.',
    },
  },
  {
    id: 'bac-sn',
    isCurrent: false,
    badgeType: 'mention',
    fr: {
      period: '2022 – 2024',
      degree: 'Baccalauréat Professionnel SN — Option C (RISC)',
      school: 'Lycée Vaucanson · Grenoble',
      desc: 'Systèmes Numériques, option Réseaux Informatiques et Systèmes Communicants.',
    },
    en: {
      period: '2022 – 2024',
      degree: 'Vocational Baccalaureate SN — Option C (RISC)',
      school: 'Lycée Vaucanson · Grenoble',
      desc: 'Digital Systems specializing in Computer Networks and Communicating Systems — Graduated with Honors.',
    },
  },
  {
    id: 'melec',
    isCurrent: false,
    badgeType: 'none',
    fr: {
      period: '2021 – 2022',
      degree: 'Seconde Professionnelle MELEC',
      school: "Lycée Pablo Neruda · Saint-Martin-d'Hères",
      desc: "Métiers de l'Électricité et de ses Environnements Connectés.",
    },
    en: {
      period: '2021 – 2022',
      degree: 'Vocational Year 10 — MELEC',
      school: "Lycée Pablo Neruda · Saint-Martin-d'Hères",
      desc: 'Electrical Engineering and Connected Environments foundation year.',
    },
  },
];

/* ==================== DONNÉES PAGE EPSI (#/epsi) ==================== */
export const EPSI_PILLARS = [
  {
    icon: 'server',
    fr: {
      title: 'Administration Systèmes',
      desc: 'Exploitation Linux (Debian / Ubuntu) & Windows Server (Active Directory, GPO, services critiques).',
    },
    en: {
      title: 'Systems Administration',
      desc: 'Linux (Debian / Ubuntu) & Windows Server operations (Active Directory, GPO, core services).',
    },
  },
  {
    icon: 'network',
    fr: {
      title: 'Infrastructures Réseau',
      desc: 'Conception, commutation, routage, segmentation VLAN, haute disponibilité et connectivité sécurisée.',
    },
    en: {
      title: 'Network Infrastructures',
      desc: 'Architecture, switching, routing, VLAN segmentation, high availability, and resilient connectivity.',
    },
  },
  {
    icon: 'layers',
    fr: {
      title: 'Virtualisation & Cloud',
      desc: 'Hypervision Proxmox / VMware / Hyper-V, isolation des environnements et conteneurisation.',
    },
    en: {
      title: 'Virtualization & Cloud',
      desc: 'Proxmox / VMware / Hyper-V hypervisors, isolated environments, and containerization.',
    },
  },
  {
    icon: 'database',
    fr: {
      title: 'Bases de Données',
      desc: 'Modélisation relationnelle, administration MySQL/SQL, sauvegardes et intégrité des données.',
    },
    en: {
      title: 'Databases',
      desc: 'Relational modeling, MySQL/SQL administration, backups, and data integrity.',
    },
  },
  {
    icon: 'shield',
    fr: {
      title: 'Sécurité & Durcissement',
      desc: 'Filtrage pare-feu, gestion des accès, bonnes pratiques ANSSI, conformité RGPD et veille CVE.',
    },
    en: {
      title: 'Security & Hardening',
      desc: 'Firewall filtering, access control, ANSSI baselines, GDPR compliance, and CVE tracking.',
    },
  },
  {
    icon: 'terminal',
    fr: {
      title: 'Automatisation SysOps',
      desc: 'Scripting Python / Bash / PowerShell, outillage interne, monitoring et industrialisation.',
    },
    en: {
      title: 'SysOps Automation',
      desc: 'Python / Bash / PowerShell scripting, internal tooling, telemetry, and automation.',
    },
  },
];

export const EPSI_ROADMAP = [
  {
    step: '01',
    status: 'done',
    fr: {
      period: '2021–2022',
      title: 'Seconde Pro MELEC',
      school: 'Lycée Pablo Neruda',
      note: "Bases en électrotechnique et environnements connectés.",
    },
    en: {
      period: '2021–2022',
      title: 'Vocational Year 10 MELEC',
      school: 'Lycée Pablo Neruda',
      note: 'Foundations in electrical engineering and connected environments.',
    },
  },
  {
    step: '02',
    status: 'done',
    fr: {
      period: '2022–2024',
      title: 'Bac Pro SN — Option C RISC',
      school: 'Lycée Vaucanson · Mention Bien',
      note: 'Réseaux informatiques, systèmes communicants & premiers stages HPE / SEB.',
    },
    en: {
      period: '2022–2024',
      title: 'Vocational Bacc. SN — RISC',
      school: 'Lycée Vaucanson · Honors',
      note: 'Computer networks, communicating systems & HPE / SEB internships.',
    },
  },
  {
    step: '03',
    status: 'done',
    fr: {
      period: '2024–2026',
      title: 'BTS SIO — Option SISR',
      school: 'Lycée Louise Michel · Obtenu',
      note: 'Infrastructures systèmes/réseaux, 3 certificats Cisco & stages SPIE ICS.',
    },
    en: {
      period: '2024–2026',
      title: 'BTS SIO — SISR Track',
      school: 'Lycée Louise Michel · Graduated',
      note: 'Systems & network solutions, 3 Cisco certificates & SPIE ICS internships.',
    },
  },
  {
    step: '04',
    status: 'active',
    fr: {
      period: '2026–2027',
      title: 'Licence Pro ASRBD (SysOps)',
      school: 'EPSI Grenoble · Alternance ESRF',
      note: 'Titre RNCP 41996 (Bac+3) — En cours, au sein de l’équipe IT Network.',
    },
    en: {
      period: '2026–2027',
      title: 'BSc ASRBD (SysOps)',
      school: 'EPSI Grenoble · ESRF Apprentice',
      note: 'RNCP 41996 (Bac+3) — In progress inside the ESRF IT Network team.',
    },
  },
  {
    step: '05',
    status: 'target',
    fr: {
      period: '2027–2029',
      title: 'Objectif Master EPSI (Bac+5)',
      school: 'EPSI Grenoble · Cap visé',
      note: 'Spécialisation Infrastructures Systèmes & Réseaux ou Cybersécurité.',
    },
    en: {
      period: '2027–2029',
      title: 'Target EPSI Master (Bac+5)',
      school: 'EPSI Grenoble · Next Goal',
      note: 'Specializing in Systems & Network Infrastructure or Cybersecurity.',
    },
  },
];

export const EPSI_MASTER_TARGETS = [
  {
    id: 'master-infra',
    icon: 'network',
    fr: {
      title: 'Infrastructures Systèmes & Réseaux',
      desc: "Approfondir la conception d'architectures résilientes, la haute disponibilité datacenter, l'automatisation à grande échelle et le pilotage d'infrastructures critiques.",
      tags: ['Architectures HA', 'Réseaux Critiques', 'SysOps / IaC', 'Virtualisation avancée'],
    },
    en: {
      title: 'Systems & Network Infrastructures',
      desc: 'Advance into resilient enterprise architecture design, datacenter high availability, large-scale automation, and critical infrastructure operations.',
      tags: ['HA Architectures', 'Critical Networks', 'SysOps / IaC', 'Advanced Virtualization'],
    },
  },
  {
    id: 'master-cyber',
    icon: 'shield',
    fr: {
      title: 'Cybersécurité',
      desc: "Renforcer mon expertise en défense des infrastructures, durcissement systèmes/réseaux, supervision sécurité, gestion des risques et gouvernance technique.",
      tags: ['Défense Infra', 'Durcissement ANSSI', 'Détection & Audit', 'Sécurité Réseau'],
    },
    en: {
      title: 'Cybersecurity',
      desc: 'Deepen expertise in infrastructure defense, systems & network hardening, security telemetry, risk management, and operational security governance.',
      tags: ['Infra Defense', 'ANSSI Hardening', 'Detection & Audit', 'Network Security'],
    },
  },
];

/* ==================== DONNÉES PAGE ESRF (#/esrf) : 8 MISSIONS ==================== */
export const ESRF_MISSIONS = [
  {
    id: 'esrf-m1',
    num: '01',
    pole: 'core',
    icon: 'network',
    fr: {
      title: 'Administration et maintenance du réseau',
      badges: ['Cisco', 'Console Série', 'Hardware', 'Câblage'],
      points: [
        "Gestion d'équipements Cisco (commutateurs, environnements de console via liaison série), cycles de maintenance et résolution de problèmes au niveau hardware.",
        'Veille sur la santé des équipements réseau et du câblage qui les relie.',
      ],
    },
    en: {
      title: 'Network Administration & Maintenance',
      badges: ['Cisco', 'Serial Console', 'Hardware', 'Cabling'],
      points: [
        'Managing Cisco equipment (switches, serial console environments), maintenance lifecycles, and hardware-level troubleshooting.',
        'Continuous care for active network hardware health and physical cabling integrity.',
      ],
    },
  },
  {
    id: 'esrf-m2',
    num: '02',
    pole: 'beamline',
    icon: 'atom',
    fr: {
      title: 'Intégration réseau des équipements expérimentaux',
      badges: ['Lignes de lumière', 'DHCP', 'Instruments'],
      points: [
        'Mise en réseau des instruments et dispositifs de mesure (alimentations haute tension, stations de mesure) sur les lignes de lumière.',
        "Mise en place de configurations DHCP pour une attribution d'adresse IP automatique et sans intervention manuelle.",
      ],
    },
    en: {
      title: 'Experimental Equipment Network Integration',
      badges: ['Beamlines', 'DHCP', 'Instruments'],
      points: [
        'Onboarding scientific instruments and measurement devices (high-voltage power supplies, measurement stations) onto synchrotron beamlines.',
        'Configuring DHCP reservations and automated IP provisioning for zero-touch deployment.',
      ],
    },
  },
  {
    id: 'esrf-m3',
    num: '03',
    pole: 'beamline',
    icon: 'layers',
    fr: {
      title: "Conception et optimisation d'architectures réseau",
      badges: ['PoE', 'VLAN', 'Connectivité mobile'],
      points: [
        'Études de solutions de connectivité pour des équipements mobiles (chariots) permettant de réduire le câblage à une seule liaison Ethernet par destination.',
        'Évaluation de technologies telles que le PoE et les VLANs pour simplifier et fiabiliser les déploiements.',
      ],
    },
    en: {
      title: 'Network Architecture Design & Optimization',
      badges: ['PoE', 'VLAN', 'Mobile Connectivity'],
      points: [
        'Designing connectivity solutions for mobile equipment racks (trolleys), reducing cabling down to a single Ethernet uplink per destination.',
        'Evaluating PoE and VLAN architectures to simplify and harden beamline deployments.',
      ],
    },
  },
  {
    id: 'esrf-m4',
    num: '04',
    pole: 'monitoring',
    icon: 'activity',
    fr: {
      title: 'Supervision et monitoring des infrastructures',
      badges: ['Raspberry Pi', 'SmokePing', 'Zabbix / Netdata', 'UPS / PDU'],
      points: [
        "Déploiement de stations de supervision sur Raspberry Pi couvrant la latence/disponibilité réseau, l'état des machines, l'alimentation (UPS/PDU) et l'environnement.",
        "Utilisation d'outils de télémétrie (SmokePing, choix Zabbix/Netdata) pour obtenir des signaux pertinents plutôt que du bruit.",
      ],
    },
    en: {
      title: 'Infrastructure Monitoring & Telemetry',
      badges: ['Raspberry Pi', 'SmokePing', 'Zabbix / Netdata', 'UPS / PDU'],
      points: [
        'Deploying Raspberry Pi monitoring stations tracking network latency/uptime, host health, power distribution (UPS/PDU), and environmental metrics.',
        'Leveraging focused telemetry tools (SmokePing, evaluating Zabbix/Netdata) to surface actionable signal rather than alert noise.',
      ],
    },
  },
  {
    id: 'esrf-m5',
    num: '05',
    pole: 'monitoring',
    icon: 'clock',
    fr: {
      title: 'Synchronisation temporelle',
      badges: ['NTP', 'GORGY Timing', 'Précision horaire'],
      points: [
        "Configuration d'équipements de synchronisation (NTP, appareils de type GORGY Timing) pour garantir l'exactitude de l'heure sur le site, y compris lors des passages à l'heure d'été/hiver.",
      ],
    },
    en: {
      title: 'Time Synchronization',
      badges: ['NTP', 'GORGY Timing', 'Time Precision'],
      points: [
        'Configuring precision timing devices (NTP, GORGY Timing appliances) to maintain accurate site-wide synchronization, including daylight saving transitions.',
      ],
    },
  },
  {
    id: 'esrf-m6',
    num: '06',
    pole: 'core',
    icon: 'zap',
    fr: {
      title: 'Études et spécifications de câblage optique',
      badges: ['Fibre Multimode', 'Rad-Hard > 1 MGy', '50–300 m'],
      points: [
        'Sélection de fibres optiques multimodes résistantes aux radiations pour la transmission de données, dimensionnées pour des distances de 50 à 300 m et conçues pour supporter des doses supérieures à 1 MGy.',
      ],
    },
    en: {
      title: 'Optical Cabling Studies & Specifications',
      badges: ['Multimode Fiber', 'Rad-Hard > 1 MGy', '50–300 m'],
      points: [
        'Selecting radiation-hardened multimode optical fibers for data links spanning 50 to 300 m, engineered to withstand cumulative doses exceeding 1 MGy.',
      ],
    },
  },
  {
    id: 'esrf-m7',
    num: '07',
    pole: 'tools',
    icon: 'code',
    fr: {
      title: "Développement d'outils logiciels internes",
      badges: ['Python', 'Qt', 'Installeurs Desktop', 'Automatisation'],
      points: [
        "Conception d'applications de bureau (Python/Qt) distribuées sous forme d'installeurs afin d'automatiser et simplifier les tâches récurrentes des équipes (conversion de fichiers, contrôle qualité).",
      ],
    },
    en: {
      title: 'Internal Desktop Software Tooling',
      badges: ['Python', 'Qt', 'Desktop Installers', 'Automation'],
      points: [
        'Building Python/Qt desktop utilities packaged as standalone installers to automate and streamline recurring team tasks (file conversion, quality checks).',
      ],
    },
  },
  {
    id: 'esrf-m8',
    num: '08',
    pole: 'tools',
    icon: 'book',
    fr: {
      title: 'Documentation et transmission',
      badges: ['Documentation bilingue', 'Procédures', 'Reproductibilité'],
      points: [
        "Rédaction d'une documentation technique claire (souvent bilingue FR/EN) pour que chaque intervention soit reproductible et compréhensible par les équipes.",
      ],
    },
    en: {
      title: 'Documentation & Knowledge Transfer',
      badges: ['Bilingual Docs', 'Runbooks', 'Reproducibility'],
      points: [
        'Authoring clear technical procedures (frequently bilingual FR/EN) so every deployment and intervention remains repeatable and accessible across teams.',
      ],
    },
  },
];

/* ==================== DONNÉES PAGE PROJETS (#/projets) ==================== */
export const PROJECTS = [
  {
    id: 'epsi-bot',
    categories: ['dev'],
    upcoming: false,
    hasRichDocs: true,
    repoUrl: 'https://github.com/CyprienCAV/bot-epsi',
    reportUrl: null,
    tags: ['Python', 'Discord API', 'Git / GitHub', 'Hébergement Wispbyte', 'Conformité RGPD'],
    enTags: ['Python', 'Discord API', 'Git / GitHub', 'Wispbyte Hosting', 'GDPR Compliance'],
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: "EPSI Bot — Bot Discord d'Automatisation & Vie de Campus",
      summary:
        "Bot Discord Python conçu et maintenu pour ma promotion et la communauté étudiante de l'EPSI : vérification d'identité, conformité RGPD, événements RSVP et passation automatisée.",
      context:
        "Conçu et maintenu pour ma promotion et la communauté étudiante de l'EPSI (github.com/CyprienCAV/bot-epsi), ce bot Discord en Python vise à centraliser les échanges, structurer la vie de campus et automatiser les tâches administratives répétitives tout en respectant les bonnes pratiques de confidentialité.",
      features: [
        {
          title: "Vérification d'identité étudiante",
          desc: 'Processus automatisé permettant d’attribuer les bons rôles et accès aux salons selon la classe et le statut de chaque membre.',
        },
        {
          title: 'Conformité & Audit RGPD',
          desc: 'Commandes dédiées à la transparence, au contrôle et à la gestion propre des données utilisateurs traitées par le bot.',
        },
        {
          title: "Gestion d'événements campus (RSVP)",
          desc: "Création d'événements interactifs avec inscriptions/confirmations en un clic et suivi des participants.",
        },
        {
          title: "Diffusion d'informations & Passation",
          desc: "Outils d'annonces structurées et documentation de passation automatisée pour assurer la continuité du projet d'une année sur l'autre.",
        },
        {
          title: 'Déploiement continu',
          desc: 'Code versionné sur GitHub et hébergé en continu sur Wispbyte pour une disponibilité permanente.',
        },
      ],
      takeaways:
        "Maîtrise de l'architecture d'un service Python asynchrone en production, gestion des permissions, rigueur RGPD et documentation destinée à la reprise par d'autres étudiants.",
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'EPSI Bot — Campus Automation & Community Discord Bot',
      summary:
        'Python Discord bot built and maintained for my cohort and the EPSI student community: automated identity verification, GDPR controls, RSVP events, and handover tooling.',
      context:
        'Built and maintained for my cohort and the EPSI student community (github.com/CyprienCAV/bot-epsi), this Python Discord bot centralizes campus communication, structures student channels, and automates administrative workflows while enforcing strict privacy practices.',
      features: [
        {
          title: 'Student Identity Verification',
          desc: 'Automated onboarding workflow assigning accurate roles and channel access according to each member’s cohort and status.',
        },
        {
          title: 'GDPR Compliance & Audit',
          desc: 'Dedicated commands providing transparency, user control, and clean lifecycle management over processed data.',
        },
        {
          title: 'Campus Event Management (RSVP)',
          desc: 'Interactive event creation featuring one-click registration/confirmation and attendee tracking.',
        },
        {
          title: 'Structured Announcements & Handover',
          desc: 'Organized broadcast utilities and automated handover documentation ensuring year-over-year continuity.',
        },
        {
          title: 'Continuous Deployment',
          desc: 'Version-controlled on GitHub and continuously hosted on Wispbyte for permanent availability.',
        },
      ],
      takeaways:
        'Hands-on production experience with asynchronous Python services, granular role permissions, GDPR rigor, and maintainability documentation for successor student maintainers.',
    },
  },
  {
    id: 'yggdrasil-spacefarm',
    categories: ['web3d', 'dev'],
    upcoming: false,
    hasRichDocs: true,
    repoUrl: null,
    reportUrl: null,
    tags: ['PHP', 'MySQL', 'HTML5 / CSS3', 'OpenSCAD', 'Blender', 'Schémas techniques'],
    enTags: ['PHP', 'MySQL', 'HTML5 / CSS3', 'OpenSCAD', 'Blender', 'Technical Schematics'],
    fr: {
      categoryLabel: 'Projet École · Web & 3D',
      title: 'Yggdrasil / SpaceFarm — Serre Hydroponique Connectée',
      summary:
        "Projet collectif EPSI (sept. 2026) autour d'une ferme hydroponique verticale autonome : dashboard web PHP/MySQL, modélisation 3D sous OpenSCAD/Blender et schémas techniques.",
      context:
        "Projet collectif mené à l'EPSI (septembre 2026) autour de la conception d'une ferme hydroponique verticale autonome. L'enjeu était de relier une réflexion matérielle/structurelle complète à une interface web claire permettant de piloter et superviser l'exploitation.",
      features: [
        {
          title: 'Dashboard de gestion web',
          desc: "Développement d'une application web dynamique permettant le suivi des cultures, la consultation des indicateurs environnementaux et l'administration de la serre.",
        },
        {
          title: 'Base de données relationnelle',
          desc: "Modélisation et stockage des données de suivi et des paramètres d'exploitation sous MySQL via un backend PHP.",
        },
        {
          title: 'Conception 3D & Documentation technique',
          desc: "Réalisation des modèles 3D de la structure hydroponique (OpenSCAD et Blender) ainsi que des schémas techniques d'architecture et de fonctionnement.",
        },
      ],
      takeaways:
        'Approche pluridisciplinaire mêlant développement web/BDD, modélisation 3D et conception système au sein d’un projet complet livré de bout en bout.',
    },
    en: {
      categoryLabel: 'School Project · Web & 3D',
      title: 'Yggdrasil / SpaceFarm — Connected Hydroponic Greenhouse',
      summary:
        'Collective EPSI project (Sep 2026) designing an autonomous vertical hydroponic farm: dynamic PHP/MySQL web dashboard, OpenSCAD & Blender 3D models, and system schematics.',
      context:
        'Team engineering project carried out at EPSI (September 2026) designing an autonomous vertical hydroponic farm. The goal was to bridge physical/structural engineering with a clear web control interface for monitoring and managing operations.',
      features: [
        {
          title: 'Web Management Dashboard',
          desc: 'Dynamic web interface built for crop tracking, viewing environmental indicators, and managing greenhouse operations.',
        },
        {
          title: 'Relational Database Backend',
          desc: 'Structured MySQL database schema storing telemetry records and operating parameters through a PHP backend.',
        },
        {
          title: '3D Modeling & Technical Schematics',
          desc: 'Complete 3D structural models designed in OpenSCAD and Blender alongside architecture and operational schematics.',
        },
      ],
      takeaways:
        'Multidisciplinary collaboration combining web/database development, 3D CAD/modeling, and system-level engineering delivered end-to-end.',
    },
  },
  {
    id: 'gsb-infra',
    categories: ['network'],
    upcoming: false,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: './assets/projets/rapport-gsb.pdf',
    reportDownloadName: 'Rapport-Projet-GSB-Cyprien-Cavoli.pdf',
    tags: ['OPNsense / VPN', 'Active Directory', 'Zabbix', 'GLPI', 'Debian / Nginx'],
    enTags: ['OPNsense / VPN', 'Active Directory', 'Zabbix', 'GLPI', 'Debian / Nginx'],
    fr: {
      categoryLabel: 'Réseaux & Infra',
      title: 'Maquette GSB — Infrastructure LAN / DMZ / WAN',
      summary:
        'Maquette complète (172.16.32.0/21) : Active Directory/DNS/DHCP (LABANNU), serveur de fichiers RAID avec quotas & Shadow Copies (DOCLAB), OPNsense + VPN, Zabbix, GLPI et Nginx en DMZ.',
      context:
        "Conception et déploiement d'une maquette d'infrastructure complète pour le laboratoire Galaxy Swiss Bourdin (domaine galaxy.swiss.com) sur le sous-réseau 172.16.32.0/21 segmenté LAN, DMZ et WAN.",
      features: [
        {
          title: 'Segmentation & Pare-feu OPNsense',
          desc: 'Plan d’adressage 172.16.32.0/21 LAN/DMZ/WAN, règles de filtrage, NAT et tunnel VPN distant testé depuis des postes externes.',
        },
        {
          title: 'Annuaire AD & Stockage Redondé',
          desc: 'Contrôleur de domaine LABANNU (AD/DNS/DHCP/GPO) et serveur DOCLAB en RAID avec droits NTFS, quotas disque et Shadow Copies.',
        },
        {
          title: 'Supervision, Inventaire & DMZ Web',
          desc: 'Monitoring Zabbix (SUPLAB), inventaire/ticketing GLPI (INVLAB) et hébergement web sur Debian + Nginx en DMZ.',
        },
      ],
      takeaways:
        'Coordination complète de services critiques interdépendants, rédaction de procédures de sauvegarde/restauration et validation par tests fonctionnels.',
    },
    en: {
      categoryLabel: 'Network & Infra',
      title: 'GSB Lab — LAN / DMZ / WAN Infrastructure',
      summary:
        'Multi-zone lab (172.16.32.0/21): Active Directory/DNS/DHCP (LABANNU), RAID file server with quotas & Shadow Copies (DOCLAB), OPNsense + VPN, Zabbix, GLPI, and DMZ Nginx.',
      context:
        'Design and deployment of a full enterprise lab for Galaxy Swiss Bourdin (galaxy.swiss.com domain) built on a 172.16.32.0/21 subnet segmented across LAN, DMZ, and WAN.',
      features: [
        {
          title: 'Segmentation & OPNsense Firewall',
          desc: '172.16.32.0/21 LAN/DMZ/WAN addressing plan, stateful rules, NAT, and verified encrypted remote VPN access.',
        },
        {
          title: 'Active Directory & RAID Storage',
          desc: 'LABANNU domain controller (AD/DNS/DHCP/GPO) paired with DOCLAB RAID file server enforcing NTFS ACLs, quotas, and Shadow Copies.',
        },
        {
          title: 'Monitoring, Inventory & DMZ Web',
          desc: 'Zabbix server monitoring (SUPLAB), GLPI asset/ticketing (INVLAB), and Debian + Nginx reverse proxy in DMZ.',
        },
      ],
      takeaways:
        'End-to-end coordination of interdependent enterprise services, backup/restore runbooks, and functional failover verification.',
    },
  },
  {
    id: 'python-converter',
    categories: ['dev'],
    upcoming: false,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: './assets/projets/rapport-conversion-fichiers.pdf',
    reportDownloadName: 'Rapport-Convertisseur-Fichiers-Python.pdf',
    tags: ['Python', 'GUI Desktop', 'Traitement fichiers', 'venv'],
    enTags: ['Python', 'Desktop GUI', 'File Processing', 'venv'],
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'Convertisseur Multi-Formats (Python GUI)',
      summary:
        'Utilitaire de bureau modulaire en Python identifiant automatiquement la catégorie des fichiers importés (texte, document, tableau, image) pour filtrer les conversions compatibles.',
      context:
        'Centraliser dans une interface unique la conversion de différents formats de fichiers rencontrés en entreprise ou en formation sans multiplier les logiciels.',
      features: [
        {
          title: 'Architecture modulaire Python',
          desc: "Séparation nette entre l'interface graphique de bureau, la détection de catégorie de fichiers et la logique de conversion.",
        },
        {
          title: 'Filtrage intelligent des formats',
          desc: "Adaptation dynamique des formats de sortie selon le type de fichier importé afin d'éviter toute erreur de manipulation.",
        },
        {
          title: 'Environnement virtuel isolé (venv)',
          desc: 'Gestion propre et reproductible des dépendances externes sans polluer l’installation Python globale.',
        },
      ],
      takeaways:
        'Structuration logicielle propre, manipulation de fichiers hétérogènes et ergonomie orientée productivité utilisateur.',
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'Multi-Format File Converter (Python GUI)',
      summary:
        'Modular Python desktop utility that automatically classifies imported files (text, documents, tables, images) and filters compatible output formats inside an isolated venv.',
      context:
        'Centralize everyday file transformations across multiple categories inside a single desktop utility without relying on scattered tools.',
      features: [
        {
          title: 'Modular Python Architecture',
          desc: 'Clean separation between desktop GUI presentation, file category detection, and conversion engines.',
        },
        {
          title: 'Smart Format Filtering',
          desc: 'Dynamically presents only valid output targets matching the imported file category to prevent user errors.',
        },
        {
          title: 'Isolated Virtual Environment (venv)',
          desc: 'Reproducible dependency management cleanly isolated from the host Python runtime.',
        },
      ],
      takeaways:
        'Clean desktop tool architecture, cross-format file handling, and practical focus on user workflow reliability.',
    },
  },
  {
    id: 'excel-splitter',
    categories: ['dev'],
    upcoming: false,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: './assets/projets/rapport-script-excel.pdf',
    reportDownloadName: 'Rapport-Script-Split-Excel-NodeJS.pdf',
    tags: ['Node.js', 'JavaScript', 'xlsx', 'Automatisation'],
    enTags: ['Node.js', 'JavaScript', 'xlsx', 'Automation'],
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'Split Excel — Découpe Multi-Onglets (Node.js)',
      summary:
        'Script CLI Node.js développé en stage pour découper automatiquement un classeur Excel multi-onglets en fichiers individuels standardisés (Tableau_XX.xlsx) via xlsx.',
      context:
        "Automatiser l'extraction de dizaines de fiches regroupées dans les onglets d'un seul classeur Excel volumineux afin de gagner du temps et éliminer les erreurs manuelles.",
      features: [
        {
          title: 'Parcours et export automatisés',
          desc: 'Lecture du classeur source Classeur1.xlsx et génération automatique d’un fichier indépendant par onglet via la bibliothèque xlsx.',
        },
        {
          title: 'Nommage normalisé',
          desc: 'Standardisation automatique des fichiers générés (Tableau_01.xlsx, Tableau_02.xlsx…) prêts à archiver ou partager.',
        },
        {
          title: 'Choix pragmatique CLI Node.js',
          desc: 'Solution légère et immédiatement exécutable préférée à un packaging Electron plus lourd à déployer en entreprise.',
        },
      ],
      takeaways:
        'Analyse pragmatique du besoin métier, comparaison de solutions techniques et livraison d’un outil directement exploitable.',
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'Excel Splitter — Multi-Sheet Automation (Node.js)',
      summary:
        'Node.js CLI script developed during an internship to split a multi-tab Excel workbook into standalone standardized files (Tableau_XX.xlsx) using xlsx.',
      context:
        'Automate extracting dozens of sheets stored inside a single large operational workbook to save hours of repetitive work and prevent human errors.',
      features: [
        {
          title: 'Automated Sheet Traversal & Export',
          desc: 'Reads the source workbook and generates an independent .xlsx file for every sheet using the xlsx library.',
        },
        {
          title: 'Standardized Output Naming',
          desc: 'Produces consistently named files (Tableau_01.xlsx, Tableau_02.xlsx…) ready for immediate archiving or distribution.',
        },
        {
          title: 'Pragmatic Lightweight CLI',
          desc: 'Selected a fast, zero-overhead Node.js script over a heavier Electron desktop bundle for smooth workplace deployment.',
        },
      ],
      takeaways:
        'Pragmatic technical scoping, trade-off analysis, and rapid delivery of a reliable internal automation utility.',
    },
  },
  /* -------------------- 3 CARTES « À VENIR » -------------------- */
  {
    id: 'upcoming-automation',
    categories: ['upcoming', 'dev'],
    upcoming: true,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: null,
    tags: ['Ansible', 'Docker', 'IaC', 'Linux'],
    enTags: ['Ansible', 'Docker', 'IaC', 'Linux'],
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps / Futur Master EPSI',
      title: 'Automatisation Infrastructure',
      summary:
        'Industrialisation du déploiement de serveurs Linux et services conteneurisés reproductibles via playbooks Ansible et Docker Compose.',
      context:
        'Mettre en œuvre les principes Infrastructure as Code (IaC) pour provisionner, configurer et maintenir des services SysOps de manière reproductible.',
      features: [
        { title: 'Playbooks idempotents', desc: 'Configuration système, utilisateurs, pare-feu et déploiement applicatif automatisés.' },
        { title: 'Stacks Docker reproductibles', desc: 'Orchestration propre de services conteneurisés avec reverse proxy TLS.' },
      ],
      takeaways: 'Espace réservé — livrables et documentation à venir au fil de la LP ASRBD et du Master EPSI.',
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor / Future EPSI Master',
      title: 'Infrastructure Automation',
      summary:
        'Reproducible Linux server provisioning and containerized service stacks orchestrated through Ansible playbooks and Docker Compose.',
      context:
        'Apply Infrastructure as Code (IaC) workflows to provision, harden, and maintain repeatable SysOps environments.',
      features: [
        { title: 'Idempotent Playbooks', desc: 'Automated OS baseline, user management, firewall policies, and service deployment.' },
        { title: 'Reproducible Docker Stacks', desc: 'Containerized services fronted by automated TLS reverse proxying.' },
      ],
      takeaways: 'Reserved roadmap slot — deliverables and documentation coming during BSc ASRBD & EPSI Master.',
    },
  },
  {
    id: 'upcoming-telemetry',
    categories: ['upcoming', 'network'],
    upcoming: true,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: null,
    tags: ['Prometheus', 'Grafana', 'SNMP', 'SmokePing'],
    enTags: ['Prometheus', 'Grafana', 'SNMP', 'SmokePing'],
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps / Futur Master EPSI',
      title: 'Supervision & Télémétrie Réseau',
      summary:
        "Stack complète de métriques réseau, latence, logs centralisés et alerting ciblé pour équipements d'infrastructure et services critiques.",
      context:
        "Dans la continuité de mes missions de supervision à l'ESRF, concevoir une stack d'observabilité synthétique orientée signal utile.",
      features: [
        { title: 'Collecte multi-sources', desc: 'Exporters SNMP, sondes de latence et télémétrie matérielle.' },
        { title: 'Dashboards & Alerting', desc: 'Tableaux de bord Grafana lisibles et alertes sans bruit opérationnel.' },
      ],
      takeaways: 'Espace réservé — architectures et captures de dashboards à publier ultérieurement.',
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor / Future EPSI Master',
      title: 'Network Monitoring & Telemetry',
      summary:
        'Full observability stack aggregating network metrics, latency probes, centralized logs, and low-noise alerting for critical infrastructure.',
      context:
        'Extending my hands-on monitoring work at ESRF into a clean, signal-focused network observability platform.',
      features: [
        { title: 'Multi-Source Collection', desc: 'SNMP exporters, latency probes, and host hardware telemetry.' },
        { title: 'Actionable Dashboards', desc: 'Clean Grafana visualizations paired with targeted, noise-free alert rules.' },
      ],
      takeaways: 'Reserved roadmap slot — architecture notes and dashboards to be published next.',
    },
  },
  {
    id: 'upcoming-security',
    categories: ['upcoming', 'network'],
    upcoming: true,
    hasRichDocs: false,
    repoUrl: null,
    reportUrl: null,
    tags: ['ANSSI', 'Hardening', 'Segmentation', 'Audit'],
    enTags: ['ANSSI', 'Hardening', 'Segmentation', 'Audit'],
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps / Futur Master EPSI',
      title: 'Sécurité & Durcissement',
      summary:
        "Durcissement complet d'architectures Linux/Windows/Réseau aligné sur les guides ANSSI, cloisonnement strict et validation par tests d'audit.",
      context:
        "Préparer mon orientation vers l'administration sécurité / Master Cybersécurité à travers des laboratoires de durcissement documentés.",
      features: [
        { title: 'Référentiels ANSSI / CIS', desc: 'Application méthodique de politiques de durcissement systèmes et pare-feu.' },
        { title: 'Contrôle & Reproductibilité', desc: 'Checklists de vérification, journalisation centralisée et documentation technique.' },
      ],
      takeaways: 'Espace réservé — guides de durcissement et retours d’expérience à venir.',
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor / Future EPSI Master',
      title: 'Security & Hardening',
      summary:
        'End-to-end hardening of Linux, Windows, and network architectures aligned with ANSSI baselines, strict segmentation, and audit verification.',
      context:
        'Building toward infrastructure security engineering and a Cybersecurity Master through documented hardening labs.',
      features: [
        { title: 'ANSSI / CIS Baselines', desc: 'Methodical hardening across OS services, SSH, directory policies, and firewalls.' },
        { title: 'Verification & Auditability', desc: 'Compliance checklists, centralized audit logs, and repeatable runbooks.' },
      ],
      takeaways: 'Reserved roadmap slot — hardening playbooks and field notes coming soon.',
    },
  },
];

/* ==================== DONNÉES PAGE VEILLE (#/veille) ==================== */
export const TECH_WATCH = [
  {
    id: 'cyber',
    icon: 'shield',
    code: 'FEED.01',
    fr: {
      title: 'Cybersécurité & Vulnérabilités',
      desc: 'Suivi quotidien des bulletins CERT-FR et recommandations ANSSI : veille sur les failles critiques (CVE), correctifs systèmes/réseaux et bonnes pratiques de durcissement.',
      sources: ['CERT-FR (RSS)', 'ANSSI Guides', 'CVE / NVD', 'Hardening CIS'],
    },
    en: {
      title: 'Cybersecurity & Vulnerabilities',
      desc: 'Daily tracking of CERT-FR advisories and ANSSI recommendations: critical CVE monitoring, systems/network security patching, and infrastructure hardening.',
      sources: ['CERT-FR (RSS)', 'ANSSI Guides', 'CVE / NVD', 'CIS Benchmarks'],
    },
  },
  {
    id: 'ha-network',
    icon: 'network',
    code: 'FEED.02',
    fr: {
      title: 'Réseaux Haute Disponibilité & Fibre',
      desc: 'Évolutions des architectures datacenter, liaisons optiques multimodes/rad-hard, routage dynamique, sécurité périmétrique, PoE et télémétrie réseau.',
      sources: ['Cisco & Switching', 'Optique & Rad-Hard', 'OPNsense Releases', 'SmokePing / SNMP'],
    },
    en: {
      title: 'High-Availability Networks & Fiber',
      desc: 'Datacenter fabric evolution, multimode & rad-hard optical links, routing protocols, perimeter security, PoE, and network telemetry practices.',
      sources: ['Cisco & Switching', 'Optics & Rad-Hard', 'OPNsense Releases', 'SmokePing / SNMP'],
    },
  },
  {
    id: 'sysops',
    icon: 'terminal',
    code: 'FEED.03',
    fr: {
      title: 'Virtualisation, SysOps & Automatisation',
      desc: 'Conteneurisation (Docker), automatisation (Ansible), outillage Python/Qt, hypervision Proxmox et administration avancée Linux / Windows Server.',
      sources: ['Docker / OCI', 'Ansible Automation', 'Python / Qt', 'Proxmox & Linux'],
    },
    en: {
      title: 'Virtualization, SysOps & Automation',
      desc: 'Containerization (Docker), configuration automation (Ansible), Python/Qt internal tooling, Proxmox virtualization, and Linux / Windows Server administration.',
      sources: ['Docker / OCI', 'Ansible Automation', 'Python / Qt', 'Proxmox & Linux'],
    },
  },
];
