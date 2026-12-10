/**
 * ============================================================================
 * DONNÉES STRUCTURÉES BILINGUES — Compétences, Certifs, Parcours, Projets, Veille
 * ============================================================================
 * Pour ajouter ou mettre à jour un projet plus tard (notamment les 3 cartes
 * "À venir"), il suffit d'éditer l'objet correspondant dans `PROJECTS`.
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
      desc: 'Conception, segmentation, supervision et exploitation physique & logique des infrastructures réseau et datacenter.',
      tags: [
        'Ethernet',
        'Fibre optique',
        'InfiniBand',
        'Wi-Fi',
        'Segmentation VLAN',
        'Supervision & Exploitation',
        'Routage / Pare-feu (OPNsense)',
        'Baies & Racks Data-Center',
      ],
    },
    en: {
      title: 'Networking & Infrastructure',
      desc: 'Design, segmentation, monitoring, and physical/logical operations of enterprise and datacenter network fabrics.',
      tags: [
        'Ethernet',
        'Fiber Optics',
        'InfiniBand',
        'Wi-Fi',
        'VLAN Segmentation',
        'Network Monitoring & Ops',
        'Routing / Firewall (OPNsense)',
        'Data-Center Racks & Patching',
      ],
    },
  },
  {
    id: 'systems',
    span: 'bento-span-5',
    code: 'SYS.VIRT',
    icon: 'server',
    fr: {
      title: 'Systèmes & Virtualisation',
      desc: "Administration multi-OS, gestion d'annuaire, stockage redondé et plateformes d'hypervision.",
      tags: [
        'Windows Server 2016/2019/2022',
        'Active Directory',
        'DNS / DHCP / GPO',
        'RAID',
        'Windows 10/11',
        'Linux (Ubuntu / Debian)',
        'Proxmox',
        'VMware',
        'Hyper-V',
        'VirtualBox',
        'SCCM',
        'Outils ITSM',
      ],
    },
    en: {
      title: 'Systems & Virtualization',
      desc: 'Cross-platform server administration, directory services, redundant storage, and hypervisor management.',
      tags: [
        'Windows Server 2016/2019/2022',
        'Active Directory',
        'DNS / DHCP / GPO',
        'RAID',
        'Windows 10/11',
        'Linux (Ubuntu / Debian)',
        'Proxmox',
        'VMware',
        'Hyper-V',
        'VirtualBox',
        'SCCM',
        'ITSM Tools',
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
      desc: 'Convergence entre sûreté physique électronique, durcissement système et veille cyber active.',
      tags: [
        "Contrôle d'accès",
        'Vidéosurveillance',
        'Systèmes intégrés',
        "Durcissement d'infrastructure",
        'Veille vulnérabilités (CERT-FR / ANSSI)',
      ],
    },
    en: {
      title: 'Security & Physical Safety',
      desc: 'Bridging physical electronic security systems, infrastructure hardening, and proactive vulnerability tracking.',
      tags: [
        'Access Control',
        'Video Surveillance',
        'Integrated Systems',
        'Infrastructure Hardening',
        'Threat Watch (CERT-FR / ANSSI)',
      ],
    },
  },
  {
    id: 'dev',
    span: 'bento-span-7',
    code: 'DEV.AUTO',
    icon: 'code',
    fr: {
      title: 'Développement & Automatisation',
      desc: "Scripting d'exploitation, outillage interne, intégration d'API et interfaces web de supervision.",
      tags: ['Python', 'Scripting', 'PHP', 'MySQL', 'HTML5 / CSS3', 'Git / GitHub'],
    },
    en: {
      title: 'Development & Automation',
      desc: 'Operational scripting, internal tooling, API integrations, and web monitoring interfaces.',
      tags: ['Python', 'Scripting', 'PHP', 'MySQL', 'HTML5 / CSS3', 'Git / GitHub'],
    },
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cisco-networking',
    issuer: 'Cisco NetAcad',
    pdfPath: './assets/certifications/cisco-networking-basics.pdf',
    fr: {
      title: 'Cisco Certificate of Course Completion — Networking Basics',
      date: 'Nov. 2024',
      sub: 'Protocoles TCP/IP, adressage, commutation & routage fondamental.',
    },
    en: {
      title: 'Cisco Certificate of Course Completion — Networking Basics',
      date: 'Nov 2024',
      sub: 'TCP/IP protocols, IP addressing, switching, and core routing fundamentals.',
    },
  },
  {
    id: 'cisco-cyber',
    issuer: 'Cisco NetAcad',
    pdfPath: './assets/certifications/cisco-intro-cybersecurity.pdf',
    fr: {
      title: 'Cisco Certificate of Course Completion — Introduction to Cybersecurity',
      date: 'Déc. 2024',
      sub: 'Principes de cyberdéfense, gestion des menaces et bonnes pratiques sécurité.',
    },
    en: {
      title: 'Cisco Certificate of Course Completion — Introduction to Cybersecurity',
      date: 'Dec 2024',
      sub: 'Cyber defense fundamentals, threat landscape, and operational security hygiene.',
    },
  },
  {
    id: 'cisco-python',
    issuer: 'Cisco NetAcad',
    pdfPath: './assets/certifications/cisco-python-essentials-1.pdf',
    fr: {
      title: 'Cisco Certificate of Course Completion — Python Essentials 1',
      date: 'Fév. 2026',
      sub: 'Algorithmique, structures de données et fondamentaux du scripting Python.',
    },
    en: {
      title: 'Cisco Certificate of Course Completion — Python Essentials 1',
      date: 'Feb 2026',
      sub: 'Algorithmic foundations, data structures, and Python scripting essentials.',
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
      role: 'Alternant — Technicien Réseau',
      org: 'ESRF (The European Synchrotron) · Grenoble',
      desc: "Supervision et exploitation de l'infrastructure réseau du synchrotron.",
    },
    en: {
      period: 'Sep 2026 – Present',
      role: 'Apprentice — Network Technician',
      org: 'ESRF (The European Synchrotron) · Grenoble',
      desc: 'Monitoring and operating the synchrotron network infrastructure in an international research environment.',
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

export const PROJECTS = [
  {
    id: 'equiflower',
    categories: ['network', 'systems'],
    upcoming: false,
    tags: ['Proxmox', 'OPNsense', 'VLAN', 'Windows Server', 'Active Directory'],
    reportUrl: null,
    fr: {
      categoryLabel: 'Réseaux & Infra · Systèmes',
      title: 'Infrastructure Entreprise Virtualisée (EQUIFLOWER)',
      summary:
        "Conception complète d'une infrastructure réseau segmentée sous Proxmox avec pare-feu OPNsense, gestion des VLANs et services Windows Server (Active Directory, DNS, DHCP, GPO, stockage RAID).",
      objective:
        "Déployer une infrastructure d'entreprise réaliste, cloisonnée et résiliente répondant aux standards de production PME/ETI.",
      highlights: [
        'Hypervision multi-VM sous Proxmox VE avec isolation des réseaux internes et DMZ.',
        'Routage inter-VLAN, NAT et filtrage périmétrique configurés sous OPNsense.',
        'Déploiement Windows Server : Active Directory, DNS, DHCP, stratégies GPO et volumes RAID redondés.',
      ],
    },
    en: {
      categoryLabel: 'Network & Infra · Systems',
      title: 'Virtualized Enterprise Infrastructure (EQUIFLOWER)',
      summary:
        'End-to-end design of a segmented network infrastructure on Proxmox with OPNsense firewalling, VLAN isolation, and Windows Server core services (Active Directory, DNS, DHCP, GPO, RAID storage).',
      objective:
        'Build a production-grade, segmented, and resilient virtualized company infrastructure from the ground up.',
      highlights: [
        'Multi-VM hypervisor architecture on Proxmox VE separating internal LANs and service zones.',
        'Inter-VLAN routing, NAT, and stateful perimeter firewall policies on OPNsense.',
        'Windows Server deployment: Active Directory, DNS, DHCP, hardened GPOs, and RAID storage volumes.',
      ],
    },
  },
  {
    id: 'epsi-bot',
    categories: ['dev'],
    upcoming: false,
    tags: ['Python', 'API Discord', 'RSS / CERT-FR', 'Automatisation'],
    enTags: ['Python', 'Discord API', 'RSS / CERT-FR', 'Automation'],
    reportUrl: null,
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'EPSI Bot — Automatisation & Veille Campus',
      summary:
        "Bot Discord développé en Python pour les étudiants et l'équipe pédagogique : diffusion automatisée des alertes de sécurité CERT-FR via flux RSS, gestion des annonces de cours et outils conformes RGPD.",
      objective:
        'Centraliser la veille cybersécurité et fluidifier la communication campus sur Discord tout en respectant strictement la vie privée (RGPD).',
      highlights: [
        'Collecte et publication automatisée des bulletins critiques CERT-FR par parsing RSS.',
        "Commandes d'annonces pédagogiques et modération adaptées aux rôles étudiants / intervenants.",
        'Minimisation des données stockées et gestion transparente conforme RGPD.',
      ],
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'EPSI Bot — Campus Automation & Threat Feed',
      summary:
        'Python Discord bot built for students and faculty: automated CERT-FR security alert streaming via RSS, course announcements, and GDPR-compliant community tools.',
      objective:
        'Automate daily cybersecurity awareness and streamline campus announcements while enforcing strict GDPR data minimization.',
      highlights: [
        'Automated RSS ingestion and formatted publishing of CERT-FR vulnerability advisories.',
        'Role-aware course announcements and campus utility commands for students and instructors.',
        'Privacy-by-design architecture adhering to GDPR compliance standards.',
      ],
    },
  },
  {
    id: 'yggdrasil-spacefarm',
    categories: ['dev'],
    upcoming: false,
    tags: ['PHP', 'MySQL', 'HTML/CSS', 'IoT / Dashboard'],
    reportUrl: null,
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'Plateforme AgriTech Yggdrasil / SpaceFarm',
      summary:
        'Dashboard web de supervision pour serre hydroponique connectée (suivi des paramètres environnementaux, gestion des cultures et visualisation 3D).',
      objective:
        'Offrir une interface de pilotage claire pour monitorer les capteurs environnementaux et optimiser le suivi des cultures hydroponiques.',
      highlights: [
        'Suivi en continu des paramètres environnementaux stockés en base MySQL.',
        'Interface de gestion des cycles de culture avec indicateurs de seuils.',
        'Visualisation 3D intégrée au dashboard web pour situer rapidement les zones surveillées.',
      ],
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'Yggdrasil / SpaceFarm AgriTech Platform',
      summary:
        'Web monitoring dashboard for a connected hydroponic greenhouse featuring environmental telemetry tracking, crop management, and 3D visualization.',
      objective:
        'Provide an intuitive web control panel to monitor sensor telemetry and manage hydroponic crop cycles.',
      highlights: [
        'Environmental metrics tracking backed by a structured PHP & MySQL backend.',
        'Crop lifecycle management views with clear threshold indicators.',
        'Integrated 3D visualization inside the web interface for spatial greenhouse monitoring.',
      ],
    },
  },
  {
    id: 'gsb-infra',
    categories: ['network', 'systems'],
    upcoming: false,
    tags: ['OPNsense / VPN', 'Active Directory', 'Zabbix', 'GLPI', 'Debian / Nginx'],
    reportUrl: './assets/projets/rapport-gsb.pdf',
    fr: {
      categoryLabel: 'Réseaux & Infra · Systèmes',
      title: 'Maquette Infrastructure GSB — LAN / DMZ / WAN',
      summary:
        'Architecture réseau complète (172.16.32.0/21) intégrant Active Directory, serveur de fichiers RAID (quotas & Shadow Copies), pare-feu OPNsense avec VPN, supervision Zabbix, GLPI et serveur Nginx en DMZ.',
      objective:
        'Concevoir, sécuriser et documenter une maquette SI multi-zones avec continuité de service, accès distant chiffré et supervision centralisée.',
      highlights: [
        'Plan d’adressage 172.16.32.0/21 segmenté LAN / DMZ / WAN avec filtrage et VPN OPNsense.',
        'Contrôleur de domaine LABANNU (AD/DNS/DHCP) et serveur DOCLAB en RAID avec droits NTFS, quotas et Shadow Copies.',
        'Supervision Zabbix (SUPLAB), inventaire/ticketing GLPI (INVLAB) et serveur web Debian + Nginx en DMZ.',
      ],
    },
    en: {
      categoryLabel: 'Network & Infra · Systems',
      title: 'GSB Lab Infrastructure — LAN / DMZ / WAN',
      summary:
        'Multi-zone network lab (172.16.32.0/21) combining Active Directory, RAID file server with quotas & Shadow Copies, OPNsense firewall + VPN, Zabbix monitoring, GLPI inventory, and a DMZ Nginx server.',
      objective:
        'Design, secure, and document an end-to-end enterprise lab ensuring high availability, encrypted remote access, and observability.',
      highlights: [
        'Segmented 172.16.32.0/21 IP plan across LAN/DMZ/WAN protected by OPNsense firewalling and remote VPN.',
        'Active Directory/DNS/DHCP domain controller paired with a RAID file server (NTFS ACLs, quotas, Shadow Copies).',
        'Zabbix availability monitoring, GLPI asset/ticketing portal, and Debian + Nginx reverse proxy in DMZ.',
      ],
    },
  },
  {
    id: 'python-converter',
    categories: ['dev'],
    upcoming: false,
    tags: ['Python', 'GUI Desktop', 'Traitement fichiers', 'venv'],
    enTags: ['Python', 'Desktop GUI', 'File Processing', 'venv'],
    reportUrl: './assets/projets/rapport-conversion-fichiers.pdf',
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'Convertisseur Multi-Formats (Python GUI)',
      summary:
        'Application de bureau modulaire en Python détectant automatiquement le type de fichier importé (texte, document, tableau, image) afin de proposer uniquement les conversions compatibles.',
      objective:
        'Centraliser et sécuriser les conversions de formats du quotidien dans un utilitaire desktop léger et reproductible.',
      highlights: [
        'Architecture modulaire séparant interface graphique, détection de catégorie et moteurs de conversion.',
        'Filtrage dynamique des formats de sortie pertinents pour éviter les erreurs utilisateur.',
        'Isolation complète des dépendances dans un environnement virtuel Python (venv).',
      ],
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'Multi-Format File Converter (Python GUI)',
      summary:
        'Modular Python desktop utility that automatically identifies imported file categories (text, documents, spreadsheets, images) to surface only valid output conversions.',
      objective:
        'Unify everyday file transformations inside a clean, self-contained, and error-resistant desktop tool.',
      highlights: [
        'Modular codebase separating GUI presentation, file-type detection, and conversion logic.',
        'Context-aware output filtering preventing invalid format selections.',
        'Reproducible dependency isolation managed via a dedicated Python virtual environment (venv).',
      ],
    },
  },
  {
    id: 'excel-splitter',
    categories: ['dev'],
    upcoming: false,
    tags: ['Node.js', 'JavaScript', 'xlsx', 'Automatisation'],
    enTags: ['Node.js', 'JavaScript', 'xlsx', 'Automation'],
    reportUrl: './assets/projets/rapport-script-excel.pdf',
    fr: {
      categoryLabel: 'Dev & Automatisation',
      title: 'Automatisation Excel — Split Multi-Onglets',
      summary:
        'Script Node.js développé en stage pour découper automatiquement un classeur Excel multi-onglets en fichiers individuels standardisés (Tableau_XX.xlsx) via la bibliothèque xlsx.',
      objective:
        'Éliminer les extractions manuelles répétitives et réduire le risque d’erreur lors du traitement de classeurs volumineux en entreprise.',
      highlights: [
        'Lecture automatisée de chaque onglet du fichier source et génération de classeurs indépendants.',
        'Normalisation automatique du nommage des fichiers générés pour faciliter l’archivage.',
        'Solution CLI légère et portable préférée à un packaging Electron trop lourd pour le poste cible.',
      ],
    },
    en: {
      categoryLabel: 'Dev & Automation',
      title: 'Excel Automation — Multi-Sheet Splitter',
      summary:
        'Node.js CLI automation script developed during an internship to split a multi-tab Excel workbook into individual standardized files (Tableau_XX.xlsx) using the xlsx library.',
      objective:
        'Eliminate repetitive manual sheet exports and prevent human errors when handling large operational spreadsheets.',
      highlights: [
        'Automated traversal of workbook sheets with one-to-one generation of standalone .xlsx files.',
        'Consistent standardized file naming ready for archiving and sharing.',
        'Lightweight CLI execution chosen over heavier Electron packaging for instant deployment.',
      ],
    },
  },
  /* -------------------- PROJETS À VENIR (BACHELOR SYSOPS) -------------------- */
  {
    id: 'upcoming-ansible-docker',
    categories: ['upcoming', 'dev', 'systems'],
    upcoming: true,
    tags: ['Ansible', 'Docker', 'IaC', 'Linux'],
    reportUrl: null,
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps 2026-2027',
      title: 'Déploiement & Automatisation Ansible / Docker',
      summary:
        'Industrialisation du provisionnement de serveurs Linux et orchestration de stacks conteneurisées reproductibles via playbooks Ansible et Docker Compose.',
      objective:
        'Mettre en pratique l’approche Infrastructure as Code (IaC) pour déployer et durcir automatiquement des services SysOps.',
      highlights: [
        'Playbooks Ansible idempotents pour le durcissement SSH, pare-feu et configuration système.',
        'Déploiement automatisé de services conteneurisés Docker avec reverse proxy TLS.',
        'Documentation complète et intégration de bonnes pratiques GitOps.',
      ],
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor 2026–2027',
      title: 'Ansible & Docker Deployment Automation',
      summary:
        'Automated Linux server provisioning and reproducible containerized service stacks orchestrated through Ansible playbooks and Docker Compose.',
      objective:
        'Apply Infrastructure as Code (IaC) principles to automate repeatable and hardened SysOps deployments.',
      highlights: [
        'Idempotent Ansible playbooks covering SSH hardening, firewall baselines, and system setup.',
        'Automated Docker service deployments fronted by a TLS reverse proxy.',
        'Versioned documentation following clean GitOps workflows.',
      ],
    },
  },
  {
    id: 'upcoming-observability',
    categories: ['upcoming', 'network'],
    upcoming: true,
    tags: ['Prometheus', 'Grafana', 'SNMP', 'Syslog'],
    reportUrl: null,
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps 2026-2027',
      title: 'Supervision & Observabilité Réseau',
      summary:
        'Mise en place d’une plateforme de métriques, logs centralisés et alerting temps réel dédiée aux équipements réseau et serveurs critiques.',
      objective:
        'Concevoir des tableaux de bord exploitables offrant une visibilité immédiate sur la latence, la bande passante et la disponibilité des équipements.',
      highlights: [
        'Collecte SNMP / exporters système couplée à un stockage de séries temporelles.',
        'Dashboards Grafana synthétiques et règles d’alerting ciblées sans bruit inutile.',
        'Corrélation des journaux Syslog pour accélérer le diagnostic d’incident.',
      ],
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor 2026–2027',
      title: 'Network Monitoring & Observability Stack',
      summary:
        'Real-time metrics, centralized logging, and proactive alerting platform tailored for network appliances and critical servers.',
      objective:
        'Build actionable observability dashboards delivering instant insight into link health, throughput, and service availability.',
      highlights: [
        'SNMP polling and system exporters feeding time-series metrics storage.',
        'Clean Grafana dashboards with low-noise, actionable alert routing.',
        'Centralized Syslog aggregation to accelerate incident root-cause analysis.',
      ],
    },
  },
  {
    id: 'upcoming-asrbd-capstone',
    categories: ['upcoming', 'network', 'systems'],
    upcoming: true,
    tags: ['Haute Disponibilité', 'Sécurité', 'SysOps', 'RNCP 41996'],
    enTags: ['High Availability', 'Security', 'SysOps', 'RNCP 41996'],
    reportUrl: null,
    fr: {
      categoryLabel: 'En cours — Bachelor SysOps 2026-2027',
      title: "Projet de Fin d'Année — LP ASRBD",
      summary:
        'Conception, déploiement, sécurisation et soutenance d’une architecture complète systèmes, réseaux et bases de données haute disponibilité.',
      objective:
        'Valider l’ensemble des compétences du titre RNCP 41996 à travers un projet d’infrastructure de bout en bout prêt pour la production.',
      highlights: [
        'Architecture redondée réseau, calcul et base de données avec plan de reprise d’activité (PRA).',
        'Durcissement sécurité conforme aux guides ANSSI et tests de résilience.',
        'Dossier d’architecture technique (DAT), procédures d’exploitation et soutenance jury.',
      ],
    },
    en: {
      categoryLabel: 'In Progress — SysOps Bachelor 2026–2027',
      title: 'BSc ASRBD Capstone Architecture Project',
      summary:
        'Design, deployment, security hardening, and defense of an end-to-end high-availability systems, network, and database architecture.',
      objective:
        'Demonstrate full RNCP 41996 SysOps mastery through a production-ready resilient infrastructure project.',
      highlights: [
        'Redundant network, compute, and database tiers backed by a tested disaster recovery plan.',
        'Security hardening aligned with ANSSI guidelines and failover validation tests.',
        'Comprehensive architecture documentation, runbooks, and jury technical defense.',
      ],
    },
  },
];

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
      desc: 'Évolutions des architectures datacenter, liaisons optiques haut débit, routage dynamique, sécurité périmétrique et outils modernes de supervision réseau.',
      sources: ['Architectures Data-Center', 'Fibre & InfiniBand', 'OPNsense Releases', 'Observabilité SNMP'],
    },
    en: {
      title: 'High-Availability Networks & Fiber',
      desc: 'Datacenter fabric evolution, high-speed optical interconnects, routing protocols, perimeter firewalling, and modern network telemetry practices.',
      sources: ['Datacenter Fabrics', 'Fiber & InfiniBand', 'OPNsense Releases', 'SNMP Telemetry'],
    },
  },
  {
    id: 'sysops',
    icon: 'terminal',
    code: 'FEED.03',
    fr: {
      title: 'Virtualisation & DevOps / SysOps',
      desc: 'Industrialisation des environnements hybrides : conteneurisation (Docker), automatisation (Ansible), hypervision Proxmox et administration avancée Linux / Windows Server.',
      sources: ['Docker / OCI', 'Ansible Automation', 'Proxmox VE', 'Linux & Windows Server'],
    },
    en: {
      title: 'Virtualization & DevOps / SysOps',
      desc: 'Modern hybrid operations: containerization (Docker), configuration automation (Ansible), Proxmox virtualization, and Linux / Windows Server administration.',
      sources: ['Docker / OCI', 'Ansible Automation', 'Proxmox VE', 'Linux & Windows Server'],
    },
  },
];
