import { Project, LabEntry, SkillCategory, ThreatLog } from '../types';

export const PROFILE_DATA = {
  name: 'Junias',
  sysId: 'JUNIAS_SEC',
  idNum: '0x4A756E',
  headline: 'Cybersécurité • Cloud & Infra • IA',
  heroTagline: 'Sécuriser le Présent, Anticiper les Menaces.',
  bio: "Étudiant en Master of Science Cybersécurité à Epitech, avec deux ans de terrain entre l'administration d'infrastructures multi-sites, le support IT et un centre opérationnel de sécurité. Convaincu qu'un système bien protégé est d'abord un système bien connu, et que la sécurité tient autant aux utilisateurs qu'aux outils.",
  operationalProfile: "Fort de deux ans d'expérience en administration systèmes et réseaux, j'ai géré des infrastructures allant d'un réseau de 26 sites à la mise en place d'une plateforme SOC. Mon approche allie rigueur technique et pédagogie : sécuriser les systèmes, superviser les alertes, et accompagner les utilisateurs dans les bonnes pratiques. Je cherche une alternance pour approfondir mes compétences en cybersécurité au sein d'une équipe opérationnelle.",
  location: 'Rennes, FR',
  clearance: 'Non classifié',
  status: 'Disponible en Alternance (6 sem. entreprise / 2 sem. école)',
  formation: 'Master Cybersécurité, Epitech Rennes (En cours)',
  specialisation: 'Systèmes, Réseaux & Cybersécurité',
  certifications: [
    { name: 'DefHack 2026 — COMCYBER', status: 'Participant' },
    { name: 'Hack The Box — Profil actif', status: 'En cours' },
    { name: 'Root-Me — Profil actif', status: 'En cours' }
  ],
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0FCvHY3EjGDmUxpafT1hENIAuZjvAfqvPjxWJap5wiYwzmbPGmgu9Dvsv0gZYp00bf4KoFhLXA9CIW9dCvTBuPYeZLzgDw2-04Cly7GHUjQrIkrfstRgOo0tpHfIq9sWqGhLJfVXg6UU_l1IvEbngK1EhBXDAKBzyl3ClcSugSJZjJzp59uBdSBdmN5LhWb5Zxo3fhr12bNUee7EM9o0Q0yxrkC_aI_cgI32v8Yt5wowHZQR4pvT8',
  email: 'duarinali@gmail.com',
  github: 'https://github.com',
  tryhackme: 'https://tryhackme.com',
  rootme: 'https://root-me.org',
  linkedin: 'https://linkedin.com/in/junias-kouti',
  stats: {
    ctfSolved: '2+ ans',
    siemRules: '26 sites',
    incidentsAnalyzed: '4 postes',
    uptime: 'MSc'
  }
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'plateforme-soc',
    code: 'PROJET_ALPHA',
    title: 'Mise en Place d\'une Plateforme SOC',
    category: 'siem',
    categoryLabel: 'SIEM & SOC',
    date: '2026-Q2',
    summary: "Déploiement des services d'une plateforme SOC : conteneurisation, intégration des composants SIEM et mise en service opérationnelle.",
    description: "Conception et déploiement d'une plateforme de supervision de sécurité dans le cadre d'un stage chez Epitech. Conteneurisation des services avec Docker, intégration des composants SIEM, supervision des alertes, analyse de journaux et traitement des incidents. Automatisation de tâches d'analyse en Python.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5RDQO7D68kD4gsf0RWLr0El5vfipx5O5Ej3IgeWRWAWrl8yLkBVFednJ6S-NcC56m8jUH2DUAMG7rbWKzbg2TN96sogkaicgQDcQqpQHwDUU7AHuQguxVHYymaY5AQVJnyMAq5mt3x3YCEsDj6sRLK1AyDO7QX9dEhB9m1VUvN7zIVU1hAuYY0QvI0_mWwd-Ie4BkZVjI-1xy3q-jouMNPOQe4IEnAPIkvGW6D5mVGJERBISBR-Db',
    imageAlt: 'Plateforme SOC avec tableau de bord de supervision',
    tags: ['Docker', 'Python', 'SIEM', 'ELK', 'Snort', 'Automatisation'],
    metrics: [
      { label: 'Services conteneurisés', value: '6 conteneurs' },
      { label: 'Durée du projet', value: '4 mois' },
      { label: 'Scripts d\'automatisation', value: '8 scripts Python' }
    ],
    architecture: [
      'Conteneurisation des services SOC avec Docker et Docker Compose pour un déploiement reproductible',
      'Intégration des composants SIEM (collecte, indexation, visualisation) pour la centralisation des logs',
      'Supervision des alertes et analyse de journaux pour le traitement des incidents de sécurité',
      'Automatisation des tâches récurrentes d\'analyse et de reporting en Python'
    ],
    detectionRule: {
      type: 'Sigma',
      title: 'Détection de connexion SSH suspecte hors horaires',
      code: `title: Suspicious Off-Hours SSH Login
status: test
description: Détecte les connexions SSH réussies en dehors des horaires de bureau
logsource:
  category: authentication
  product: linux
detection:
  selection:
    EventType: 'sshd'
    Action: 'Accepted'
  timeframe:
    - hours: '0-6'
    - hours: '20-23'
  condition: selection AND timeframe
level: medium
tags:
  - attack.initial_access
  - attack.t1078`
    },
    githubUrl: 'https://github.com'
  },
  {
    id: 'pssi-ebios',
    code: 'PROJET_BETA',
    title: 'PSSI et Analyse de Risque EBIOS RM',
    category: 'governance',
    categoryLabel: 'Gouvernance & Conformité',
    date: '2025-Q4',
    summary: "Audit complet et rédaction d'une politique de sécurité des systèmes d'information selon la méthode EBIOS RM et la norme ISO 27001.",
    description: "Réalisation d'une analyse de risque complète selon la méthodologie EBIOS RM sur un système d'information cible. Identification des biens essentiels, cartographie des menaces, évaluation des scénarios de risque et rédaction d'un plan de traitement avec mesures argumentées auprès des décideurs.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5RDQO7D68kD4gsf0RWLr0El5vfipx5O5Ej3IgeWRWAWrl8yLkBVFednJ6S-NcC56m8jUH2DUAMG7rbWKzbg2TN96sogkaicgQDcQqpQHwDUU7AHuQguxVHYymaY5AQVJnyMAq5mt3x3YCEsDj6sRLK1AyDO7QX9dEhB9m1VUvN7zIVU1hAuYY0QvI0_mWwd-Ie4BkZVjI-1xy3q-jouMNPOQe4IEnAPIkvGW6D5mVGJERBISBR-Db',
    imageAlt: 'Matrice de risques et cartographie EBIOS RM',
    tags: ['EBIOS RM', 'ISO 27001', 'Analyse de risque', 'PSSI', 'Gouvernance', 'Conformité'],
    metrics: [
      { label: 'Scénarios de risque', value: '15 identifiés' },
      { label: 'Mesures de sécurité', value: '22 proposées' },
      { label: 'Couverture Annexe A', value: 'ISO 27001' }
    ],
    architecture: [
      'Identification et classification des biens essentiels et biens support du système d\'information',
      'Cartographie des sources de menaces et des événements redoutés selon la méthode EBIOS RM',
      'Évaluation de la vraisemblance et de la gravité des scénarios de risque',
      'Rédaction de la PSSI et du plan de traitement des risques avec arbitrage des mesures auprès des décideurs'
    ],
    githubUrl: 'https://github.com'
  },
  {
    id: 'vpn-client-to-site',
    code: 'PROJET_GAMMA',
    title: 'VPN Client-to-Site & Analyse de Trafic Réseau',
    category: 'network',
    categoryLabel: 'Réseau & Infrastructure',
    date: '2025-Q3',
    summary: "Mise en place d'un accès distant chiffré IKEv2/IPsec en environnement virtualisé GNS3, avec routage et analyse de trafic Wireshark.",
    description: "Conception et déploiement d'une architecture VPN client-to-site dans un environnement réseau simulé sous GNS3. Configuration du protocole IKEv2/IPsec, mise en place du routage inter-sites et analyse du trafic chiffré avec Wireshark pour valider l'intégrité et la confidentialité des échanges.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5RDQO7D68kD4gsf0RWLr0El5vfipx5O5Ej3IgeWRWAWrl8yLkBVFednJ6S-NcC56m8jUH2DUAMG7rbWKzbg2TN96sogkaicgQDcQqpQHwDUU7AHuQguxVHYymaY5AQVJnyMAq5mt3x3YCEsDj6sRLK1AyDO7QX9dEhB9m1VUvN7zIVU1hAuYY0QvI0_mWwd-Ie4BkZVjI-1xy3q-jouMNPOQe4IEnAPIkvGW6D5mVGJERBISBR-Db',
    imageAlt: 'Architecture VPN et topologie réseau GNS3',
    tags: ['GNS3', 'IKEv2', 'IPsec', 'Wireshark', 'VPN', 'Routage'],
    metrics: [
      { label: 'Protocole VPN', value: 'IKEv2/IPsec' },
      { label: 'Environnement', value: 'GNS3 virtualisé' },
      { label: 'Validation', value: 'Analyse PCAP' }
    ],
    architecture: [
      'Conception de la topologie réseau complète sous GNS3 (routeurs, pare-feu, clients distants)',
      'Configuration du tunnel VPN IKEv2/IPsec entre le site distant et le réseau interne',
      'Mise en place du routage pour l\'acheminement du trafic à travers le tunnel chiffré',
      'Capture et analyse du trafic avec Wireshark pour valider le chiffrement et détecter d\'éventuelles fuites'
    ],
    githubUrl: 'https://github.com'
  },
  {
    id: 'audit-owasp',
    code: 'PROJET_DELTA',
    title: 'Audit de Sécurité Applicative OWASP Top 10',
    category: 'devsecops',
    categoryLabel: 'Audit & DevSecOps',
    date: '2025-Q2',
    summary: "Qualification des vulnérabilités d'une application web selon l'OWASP Top 10 avec analyse SAST via SonarQube et plan de remédiation priorisé.",
    description: "Réalisation d'un audit de sécurité applicative complet sur une application web. Utilisation d'outils SAST (analyse statique du code source) et DAST pour identifier les vulnérabilités selon le référentiel OWASP Top 10. Rédaction d'un rapport détaillé avec classification par criticité et plan de remédiation priorisé.",
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5RDQO7D68kD4gsf0RWLr0El5vfipx5O5Ej3IgeWRWAWrl8yLkBVFednJ6S-NcC56m8jUH2DUAMG7rbWKzbg2TN96sogkaicgQDcQqpQHwDUU7AHuQguxVHYymaY5AQVJnyMAq5mt3x3YCEsDj6sRLK1AyDO7QX9dEhB9m1VUvN7zIVU1hAuYY0QvI0_mWwd-Ie4BkZVjI-1xy3q-jouMNPOQe4IEnAPIkvGW6D5mVGJERBISBR-Db',
    imageAlt: 'Rapport d\'audit OWASP et tableau SonarQube',
    tags: ['OWASP', 'SAST', 'DAST', 'SonarQube', 'Sécurité applicative', 'Remédiation'],
    metrics: [
      { label: 'Vulnérabilités identifiées', value: '12 failles' },
      { label: 'Criticité haute corrigées', value: '3 failles' },
      { label: 'Couverture OWASP', value: 'Top 10 complet' }
    ],
    architecture: [
      'Analyse statique du code source (SAST) avec SonarQube pour détecter les failles dès la compilation',
      'Tests dynamiques (DAST) sur l\'application déployée pour identifier les vulnérabilités exploitables',
      'Classification des vulnérabilités selon le référentiel OWASP Top 10 et scoring CVSS',
      'Rédaction du rapport d\'audit et du plan de remédiation priorisé par criticité'
    ],
    githubUrl: 'https://github.com'
  },
  {
    id: 'bleep-messaging',
    code: 'PROJET_EPSILON',
    title: 'Bleep — Messagerie Temps Réel',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2026-Q4',
    summary: "Application de messagerie type Discord avec serveurs, salons et messages directs. Desktop via Tauri, temps réel via Socket.io.",
    description: "Application de messagerie complète inspirée de Discord, avec gestion de serveurs, salons textuels et messages directs. Frontend Next.js 16 avec App Router et SSR, backend Node.js/Express avec Prisma et PostgreSQL, temps réel via Socket.io. Application desktop multiplateforme grâce à Tauri v2. Internationalisation FR/EN avec next-intl.",
    imageUrl: '/projects/bleep.svg',
    imageAlt: 'Interface de messagerie Bleep avec salons et messages',
    tags: ['Next.js', 'Tauri', 'Socket.io', 'Prisma', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: 'Stack', value: 'Fullstack SSR' },
      { label: 'Temps réel', value: 'Socket.io' },
      { label: 'Desktop', value: 'Tauri v2' }
    ],
    architecture: [
      'Frontend Next.js 16 avec App Router, Server-Side Rendering et internationalisation (FR/EN)',
      'Backend Node.js + Express avec ORM Prisma pour la gestion des données PostgreSQL',
      'Communication temps réel bidirectionnelle via Socket.io pour les messages instantanés',
      'Application desktop multiplateforme compilée avec Tauri v2 (Rust)'
    ]
  },
  {
    id: 'time-manager',
    code: 'PROJET_ZETA',
    title: 'Time Manager — Gestion du Temps de Travail',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2026-Q4',
    summary: "Application fullstack de gestion du temps de travail avec React, FastAPI et PostgreSQL, conteneurisée avec Docker.",
    description: "Application de gestion du temps de travail permettant le suivi des heures, des pauses et la génération de rapports. Frontend React avec Vite, backend Python FastAPI avec SQLAlchemy et migrations Alembic, base de données PostgreSQL. Environnement de développement entièrement conteneurisé avec Docker Compose et rechargement automatique.",
    imageUrl: '/projects/time-manager.svg',
    imageAlt: 'Dashboard de gestion du temps de travail',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'SQLAlchemy', 'Alembic'],
    metrics: [
      { label: 'Frontend', value: 'React + Vite' },
      { label: 'Backend', value: 'FastAPI Python' },
      { label: 'Infra', value: 'Docker Compose' }
    ],
    architecture: [
      'Frontend React avec Vite pour une interface utilisateur réactive et moderne',
      'API REST Python FastAPI avec SQLAlchemy ORM et migrations Alembic',
      'Base de données PostgreSQL pour la persistance des données de temps',
      'Conteneurisation complète avec Docker Compose (frontend, API, base de données)'
    ]
  },
  {
    id: 'safe-scan',
    code: 'PROJET_ETA',
    title: 'Safe Scan — Scanner QR Anti-Phishing',
    category: 'security',
    categoryLabel: 'Cybersécurité',
    date: '2026-Q4',
    summary: "Application mobile React Native qui scanne les QR codes, analyse les URLs hors ligne et détecte les tentatives de phishing avant toute ouverture.",
    description: "Scanner de codes QR pour Android et iOS (Expo 58 / React Native) conçu pour la sécurité : l'application n'ouvre jamais automatiquement les liens. Après le scan, elle analyse le contenu hors ligne (détection d'imitations de marques connues, faux sites gouvernementaux, caractères trompeurs, liens raccourcis) et affiche un verdict avant que l'utilisateur ne décide. Plus de 100 marques référencées, tests automatisés sur 90+ cas réels.",
    imageUrl: '/projects/safe-scan.svg',
    imageAlt: 'Interface mobile Safe Scan avec analyse de QR code',
    tags: ['React Native', 'Expo', 'Sécurité', 'Phishing', 'Mobile', 'Offline'],
    metrics: [
      { label: 'Marques surveillées', value: '100+ marques' },
      { label: 'Tests automatisés', value: '90+ cas' },
      { label: 'Plateformes', value: 'Android + iOS' }
    ],
    architecture: [
      'Scan multi-formats : QR, Aztec, Data Matrix, PDF417, EAN, UPC, Code 128/39/93',
      'Analyse hors ligne des URLs : Public Suffix List, détection d\'imitations par distance de Levenshtein',
      'Base de 100+ marques connues avec détection de typosquatting et homoglyphes',
      'Vérifications en ligne optionnelles : résolution de redirections, réputation du domaine'
    ]
  },
  {
    id: 'wikimetron',
    code: 'PROJET_THETA',
    title: 'Wikimetron 2.0 — Intelligence Wikipedia',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q3',
    summary: "Plateforme d'analyse intelligente du contenu Wikipedia : calcul de scores de sensibilité, qualité et risque via un pipeline de 27 métriques.",
    description: "Plateforme d'intelligence de contenu Wikipedia qui analyse les pages via l'API Wikimedia en calculant 27 métriques réparties en scores de sensibilité, qualité et risque. Pipeline modulaire d'analyse orchestrant les requêtes API, avec cache Redis et stockage PostgreSQL. Interface React interactive avec visualisations Recharts.",
    imageUrl: '/projects/wikimetron.svg',
    imageAlt: 'Dashboard Wikimetron avec scores d\'analyse',
    tags: ['Python', 'FastAPI', 'React', 'Redis', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: 'Métriques analysées', value: '27 métriques' },
      { label: 'API', value: 'Wikimedia' },
      { label: 'Stack', value: 'Fullstack Docker' }
    ],
    architecture: [
      'Pipeline modulaire d\'analyse orchestrant 27 métriques via l\'API Wikimedia',
      'Backend FastAPI avec cache Redis pour les résultats d\'analyse et file d\'attente asynchrone',
      'Interface React avec Recharts pour la visualisation des scores et comparaisons',
      'Déploiement Docker Compose complet (API, UI, Redis, PostgreSQL)'
    ]
  },
  {
    id: 'vulnpilot',
    code: 'PROJET_IOTA',
    title: 'VulnPilot — Dashboard Vulnérabilités Power BI',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q4',
    summary: "Dashboard Power BI de suivi et priorisation des vulnérabilités pour un réseau multi-sites, avec scoring custom intégrant CVSS et CISA KEV.",
    description: "Dashboard Power BI de pilotage des vulnérabilités pour un réseau multi-sites (sièges, gares de péage, postes de contrôle trafic, équipements OT). Scoring de priorisation combinant CVSS, catalogue CISA KEV, exposition Internet et criticité métier. Alimenté par un script Python générant des données réalistes avec de vraies CVE. Modèle en étoile avec table calendrier et relations actives/inactives.",
    imageUrl: '/projects/vulnpilot.svg',
    imageAlt: 'Dashboard VulnPilot avec KPI de vulnérabilités',
    tags: ['Power BI', 'Python', 'CVSS', 'CISA KEV', 'DAX', 'Modélisation'],
    metrics: [
      { label: 'KPI suivis', value: '7 indicateurs' },
      { label: 'Scoring', value: 'CVSS + KEV' },
      { label: 'Modèle', value: 'Schéma en étoile' }
    ],
    architecture: [
      'Script Python de génération de données réalistes avec rattachement de vraies CVE aux actifs',
      'Modèle en étoile Power BI avec table calendrier et relations actives/inactives (USERELATIONSHIP)',
      'Scoring de priorisation custom : CVSS + 5 (KEV) + 3 (Internet) + 2 (criticité métier)',
      'Dashboard interactif avec Top 10 remédiation, répartition par équipe/site, courbe détection vs correction'
    ]
  },
  {
    id: 'etl-star-meteo',
    code: 'PROJET_KAPPA',
    title: 'Pipeline ETL — Ponctualité STAR × Météo',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q3',
    summary: "Pipeline ETL complet : sources hétérogènes vers entrepôt décisionnel PostgreSQL en schéma en étoile, avec SCD2, rejets tracés et 70 tests.",
    description: "Pipeline ELT croisant la ponctualité du réseau de bus STAR de Rennes avec les conditions météo (Open-Meteo) pour analyser l'impact de la pluie sur les retards. Chargement massif performant (COPY, ×77 vs INSERT), validation avec rejets tracés, dédoublonnage exact et divergent, historisation SCD2 par hash, table de faits partitionnée par mois. 2,3 millions de passages analysés, 70 tests dont intégration base.",
    imageUrl: '/projects/etl-pipeline.svg',
    imageAlt: 'Architecture du pipeline ETL avec flux de données',
    tags: ['Python', 'PostgreSQL', 'SQL', 'ETL', 'SCD2', 'Jinja2'],
    metrics: [
      { label: 'Passages analysés', value: '2.3M lignes' },
      { label: 'Tests', value: '70 tests' },
      { label: 'Performance', value: 'COPY ×77' }
    ],
    architecture: [
      'Extraction de sources hétérogènes : GTFS (ZIP+CSV), Open-Meteo (API JSON), réalisations (CSV latin-1)',
      'Staging en text brut puis validation avec routage propre/rejet et dédoublonnage',
      'Historisation des dimensions en SCD2 par comparaison de hash, table de faits partitionnée par mois',
      'Rapports automatisés (Jinja2), dashboard interactif (Chart.js), idempotence et journalisation'
    ]
  },
  {
    id: 'dashboard-bi',
    code: 'PROJET_LAMBDA',
    title: 'Le Bon Plat — Tableau de Bord Décisionnel',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q3',
    summary: "Projet BI de bout en bout : modélisation SQL en schéma en étoile, agrégation de 22K commandes et restitution dans un dashboard Excel interactif.",
    description: "Projet de Business Intelligence complet pour une chaîne fictive de 8 restaurants. Modélisation en schéma en étoile sous MySQL 8.0, génération de 22 000 commandes par procédure stockée, agrégation via requêtes SQL avancées (GROUP BY, fonctions fenêtre LAG/OVER), export CSV et restitution graphique dans Excel avec tableaux structurés et graphiques croisés.",
    imageUrl: '/projects/dashboard-bi.svg',
    imageAlt: 'Dashboard BI Le Bon Plat avec KPI restaurants',
    tags: ['MySQL', 'SQL', 'Excel', 'BI', 'Modélisation', 'KPI'],
    metrics: [
      { label: 'Commandes générées', value: '22 000' },
      { label: 'Restaurants', value: '8 sites' },
      { label: 'KPI suivis', value: '7 indicateurs' }
    ],
    architecture: [
      'Modélisation en schéma en étoile : faits (commande/ligne_commande) et dimensions (restaurant, plat, service)',
      'Génération du jeu de données par procédure stockée SQL (~22 000 commandes sur 3 mois)',
      'Agrégation des indicateurs avec requêtes SQL avancées (GROUP BY, LAG/OVER)',
      'Restitution graphique dans Excel : tableaux structurés, graphiques croisés, comparaisons mensuelles'
    ]
  },
  {
    id: 'wiki-coedition',
    code: 'PROJET_MU',
    title: 'Cartographe de Co-édition Wikipedia',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q3',
    summary: "Outil d'analyse des pages Wikipedia qui partagent les mêmes contributeurs : graphe biparti, projection pondérée et détection de communautés Louvain.",
    description: "Outil de cartographie de co-édition Wikipedia qui collecte l'historique d'édition d'un ensemble de pages, construit le graphe biparti page↔contributeur, le projette en graphe page↔page pondéré par similarité de Jaccard, y détecte des communautés par l'algorithme de Louvain, et restitue le tout dans une interface de navigation avec rendu WebGL via sigma.js.",
    imageUrl: '/projects/wiki-coedition.svg',
    imageAlt: 'Graphe de co-édition Wikipedia avec communautés',
    tags: ['FastAPI', 'React', 'sigma.js', 'networkx', 'Python', 'WebGL'],
    metrics: [
      { label: 'Analyse', value: 'Graphe biparti' },
      { label: 'Algorithme', value: 'Louvain' },
      { label: 'Rendu', value: 'WebGL sigma.js' }
    ],
    architecture: [
      'Collecte asynchrone de l\'historique d\'édition via l\'API Wikimedia (httpx async)',
      'Construction du graphe biparti page↔contributeur et projection pondérée (similarité de Jaccard)',
      'Détection de communautés par l\'algorithme de Louvain (networkx)',
      'Interface React + TypeScript avec visualisation WebGL via sigma.js / graphology'
    ]
  },
  {
    id: 'lab-soc',
    code: 'PROJET_NU',
    title: 'Lab SOC Pédagogique — 3 VM Fediverse',
    category: 'infra',
    categoryLabel: 'Infrastructure & DevOps',
    date: '2026-Q2',
    summary: "Pipeline IaC automatisé (OpenTofu + Ansible) provisionnnant 3 VM sur Proxmox avec Matrix, Mastodon et PixelFed pour l'entraînement SOC.",
    description: "Environnement d'entraînement SOC complet déployé automatiquement sur Proxmox. OpenTofu provisionne 3 VM depuis un template commun, Ansible configure chaque service (Matrix/Synapse, Mastodon, PixelFed) avec durcissement SSH, pare-feu, TLS et Docker. Contenu pré-rempli et émulateurs d'activité utilisateur en continu pour simuler un trafic réaliste sur 3 protocoles/surfaces différents.",
    imageUrl: '/projects/lab-soc.svg',
    imageAlt: 'Architecture du Lab SOC avec 3 VM Fediverse',
    tags: ['OpenTofu', 'Ansible', 'Proxmox', 'Docker', 'Matrix', 'Mastodon'],
    metrics: [
      { label: 'VMs déployées', value: '3 services' },
      { label: 'Automatisation', value: '100% IaC' },
      { label: 'Protocoles', value: '3 surfaces' }
    ],
    architecture: [
      'OpenTofu pour le provisionnement de 3 VM via l\'API Proxmox depuis un template commun',
      'Ansible pour la configuration : durcissement SSH, pare-feu, TLS auto-signé, Docker',
      'Déploiement de Matrix (Synapse + Element Web), Mastodon et PixelFed via Docker Compose',
      'Émulateurs d\'activité utilisateur en continu (services systemd) pour un trafic réaliste'
    ]
  },
  {
    id: 'kubernetes-voting',
    code: 'PROJET_XI',
    title: 'Déploiement Kubernetes — Voting App',
    category: 'infra',
    categoryLabel: 'Infrastructure & DevOps',
    date: '2025-Q2',
    summary: "Déploiement d'une application de vote distribuée sur Kubernetes avec Traefik Ingress, Redis, PostgreSQL et monitoring cAdvisor.",
    description: "Déploiement sur Kubernetes d'une application de vote distribuée composée de microservices : frontend de vote (Poll), frontend de résultats (Result), worker .NET, Redis pour la file d'attente et PostgreSQL pour la persistance. Configuration complète avec Traefik Ingress, ConfigMaps, Secrets, PersistentVolumes et DaemonSet cAdvisor pour le monitoring.",
    imageUrl: '/projects/kubernetes.svg',
    imageAlt: 'Architecture Kubernetes de la Voting App',
    tags: ['Kubernetes', 'Traefik', 'Redis', 'PostgreSQL', 'Docker', 'YAML'],
    metrics: [
      { label: 'Microservices', value: '5 services' },
      { label: 'Ingress', value: 'Traefik' },
      { label: 'Monitoring', value: 'cAdvisor' }
    ],
    architecture: [
      'Déploiement de 5 microservices : Poll, Result, Worker, Redis, PostgreSQL',
      'Traefik Ingress Controller avec RBAC pour le routage du trafic externe',
      'ConfigMaps et Secrets pour la gestion sécurisée de la configuration',
      'PersistentVolumes pour la persistance des données et DaemonSet cAdvisor pour le monitoring'
    ]
  },
  {
    id: 'exegol-ctf',
    code: 'PROJET_OMICRON',
    title: 'Exegol CTF — Boot2Root Pentest',
    category: 'security',
    categoryLabel: 'Cybersécurité',
    date: '2026-Q3',
    summary: "Write-ups de challenges Boot2Root résolus dans l'environnement Exegol : reconnaissance, exploitation, escalade de privilèges et documentation rigoureuse.",
    description: "Résolution et documentation de challenges Boot2Root dans le cadre du module cybersécurité Exegol (Epitech). Chaque machine est abordée avec une méthodologie de pentest standard : reconnaissance (Nmap, Gobuster), exploitation de services vulnérables, escalade de privilèges Linux/Windows, et rédaction de write-ups détaillés justifiant chaque étape. Environnement Docker Exegol préconfiguré avec tous les outils de pentest.",
    imageUrl: '/projects/exegol-ctf.svg',
    imageAlt: 'Terminal Exegol avec commandes de pentest',
    tags: ['Pentest', 'Exegol', 'Docker', 'Nmap', 'Gobuster', 'Privesc'],
    metrics: [
      { label: 'Environnement', value: 'Exegol Docker' },
      { label: 'Méthodologie', value: 'Boot2Root' },
      { label: 'Documentation', value: 'Write-ups' }
    ],
    architecture: [
      'Reconnaissance : scan de ports (Nmap), énumération de répertoires (Gobuster), fingerprinting',
      'Exploitation : injection SQL, upload de webshell, exploitation de services vulnérables',
      'Escalade de privilèges : SUID, sudo, cron, kernel exploits (Linux/Windows)',
      'Documentation rigoureuse : write-ups détaillés avec justification de chaque étape'
    ]
  },
  {
    id: 'ioc-script',
    code: 'PROJET_PI',
    title: 'IOC Script — Enrichissement d\'Indicateurs',
    category: 'security',
    categoryLabel: 'Cybersécurité',
    date: '2026-Q4',
    summary: "Script Python qui enrichit automatiquement une IP ou un hash via VirusTotal et AbuseIPDB, puis rend un verdict : MALVEILLANT, SUSPECT ou PROPRE.",
    description: "Outil SOC en ligne de commande qui enrichit automatiquement un indicateur de compromission (IP ou hash de fichier) en interrogeant les API de VirusTotal (~70 moteurs antivirus) et AbuseIPDB (base collaborative d'IP signalées). Analyse croisée des résultats et verdict automatique : MALVEILLANT, SUSPECT, PROPRE ou INCONNU, avec score de confiance.",
    imageUrl: '/projects/ioc-script.svg',
    imageAlt: 'Terminal avec résultat d\'enrichissement IOC',
    tags: ['Python', 'VirusTotal', 'AbuseIPDB', 'SOC', 'API', 'Threat Intel'],
    metrics: [
      { label: 'Sources', value: '2 APIs (VT + AIPDB)' },
      { label: 'Moteurs VT', value: '~70 antivirus' },
      { label: 'Verdicts', value: '4 niveaux' }
    ],
    architecture: [
      'Détection automatique du type d\'IOC : adresse IP ou hash de fichier (MD5/SHA1/SHA256)',
      'Interrogation de l\'API VirusTotal pour l\'analyse multi-moteurs (~70 antivirus)',
      'Interrogation de l\'API AbuseIPDB pour le score d\'abus et les signalements communautaires',
      'Analyse croisée et verdict automatique avec score de confiance'
    ]
  },
  {
    id: 'tower-defense',
    code: 'PROJET_RHO',
    title: 'Tower Defense — Jeu Java LibGDX',
    category: 'dev',
    categoryLabel: 'Développement & Jeux',
    date: '2025-Q4',
    summary: "Jeu de Tower Defense en Java avec LibGDX : placement de tours, projectiles, vagues d'ennemis progressives et interface complète.",
    description: "Jeu de Tower Defense développé en Java avec le framework LibGDX. Le joueur défend sa base en plaçant 3 types de tours avec caractéristiques uniques, chacune améliorable et revendable. Système de projectiles avec collisions, vagues d'ennemis progressives, affichage de portée, interface utilisateur complète (argent, vies, shop) et menus avec contrôle du volume.",
    imageUrl: '/projects/tower-defense.svg',
    imageAlt: 'Gameplay du Tower Defense avec tours et ennemis',
    tags: ['Java', 'LibGDX', 'Gradle', 'Game Dev', 'OOP', 'Collisions'],
    metrics: [
      { label: 'Types de tours', value: '3 tours' },
      { label: 'Framework', value: 'LibGDX' },
      { label: 'Distribution', value: 'JAR exécutable' }
    ],
    architecture: [
      'Architecture orientée objet avec héritage pour les types de tours et ennemis',
      'Système de projectiles avec détection de collisions et calcul de dégâts',
      'Générateur de vagues progressives avec difficulté croissante',
      'Interface utilisateur complète : shop, sélection, portée, menu pause, contrôle volume'
    ]
  },
  {
    id: 'tower-isometric',
    code: 'PROJET_SIGMA',
    title: 'Isometric Pixel Game — LibGDX',
    category: 'dev',
    categoryLabel: 'Développement & Jeux',
    date: '2025-Q4',
    summary: "Jeu isométrique pixel-art avec terrain procédural généré algorithmiquement, développé en Java avec LibGDX.",
    description: "Jeu isométrique pixel-art avec génération procédurale de terrain, développé en Java avec le framework LibGDX. Le terrain est généré algorithmiquement à chaque partie pour une expérience unique. Architecture modulaire avec séparation core/plateforme et build Gradle.",
    imageUrl: '/projects/tower-isometric.svg',
    imageAlt: 'Vue isométrique du jeu pixel-art avec terrain procédural',
    tags: ['Java', 'LibGDX', 'Procedural', 'Isometric', 'Pixel Art', 'Gradle'],
    metrics: [
      { label: 'Génération', value: 'Procédurale' },
      { label: 'Vue', value: 'Isométrique' },
      { label: 'Framework', value: 'LibGDX' }
    ],
    architecture: [
      'Génération procédurale de terrain avec algorithmes de bruit pour une carte unique à chaque partie',
      'Rendu isométrique pixel-art avec gestion des couches et profondeur',
      'Architecture modulaire core/lwjgl3 pour la portabilité multiplateforme',
      'Build Gradle avec tâches de compilation, test et packaging'
    ]
  },
  {
    id: 'crash500-mcp',
    code: 'PROJET_TAU',
    title: 'Crash 500 MCP — Analyse Trading',
    category: 'dev',
    categoryLabel: 'Développement & Jeux',
    date: '2026-Q2',
    summary: "Serveur MCP Python pour analyser le trading Crash 500 : statistiques MT5, backtest de stratégies, détection live et gestion du risque.",
    description: "Serveur MCP (Model Context Protocol) pour l'analyse du trading sur l'indice synthétique Crash 500 (Deriv MT5). Lecture des trades MT5 en local, streaming des ticks via l'API Deriv WebSocket, backtest de stratégies sur historique, détection live de setups avec alertes, et outils de gestion du risque (position sizing, Kelly Criterion, garde-fous journaliers).",
    imageUrl: '/projects/crash500.svg',
    imageAlt: 'Graphique de trading Crash 500 avec indicateurs',
    tags: ['Python', 'MCP', 'MT5', 'WebSocket', 'Backtest', 'Trading'],
    metrics: [
      { label: 'Protocole', value: 'MCP Server' },
      { label: 'Data', value: 'MT5 + WebSocket' },
      { label: 'Risque', value: 'Kelly Criterion' }
    ],
    architecture: [
      'Serveur MCP exposant des outils d\'analyse accessibles par Claude Code',
      'Connexion MT5 locale pour la lecture des trades et positions en temps réel',
      'Streaming des ticks Crash 500 via l\'API WebSocket Deriv',
      'Moteur de backtest et outils de gestion du risque (sizing, Kelly, drawdown)'
    ]
  },
  {
    id: 'garden-game',
    code: 'PROJET_UPSILON',
    title: 'Garden Game — Test Technique Fullstack',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2026-Q1',
    summary: "Application fullstack NestJS/React de gestion de jardins virtuels : logique arcade avec arrosage en temps réel et cycle de croissance.",
    description: "Application fullstack développée comme test technique, implémentant un jeu de gestion de jardins virtuels avec une logique « arcade » basée sur les réflexes. Le joueur gère l'arrosage de ses plantes dans des fenêtres de temps très courtes pour les mener à maturité. Backend NestJS avec TypeORM et PostgreSQL (synchronize auto), frontend React interactif.",
    imageUrl: '/projects/garden-game.svg',
    imageAlt: 'Interface du Garden Game avec parcelles de jardins',
    tags: ['NestJS', 'React', 'TypeORM', 'PostgreSQL', 'TypeScript', 'REST'],
    metrics: [
      { label: 'Backend', value: 'NestJS' },
      { label: 'ORM', value: 'TypeORM auto-sync' },
      { label: 'Logique', value: 'Arcade temps réel' }
    ],
    architecture: [
      'Backend NestJS avec API REST pour la gestion des jardins et parcelles',
      'TypeORM avec synchronize automatique pour la création du schéma PostgreSQL',
      'Logique arcade : timers serveur, fenêtres d\'arrosage et cycles de croissance',
      'Frontend React interactif avec état temps réel des parcelles'
    ]
  },
  {
    id: 'break-the-code',
    code: 'PROJET_PHI',
    title: 'Break the Code — Challenge Sopra Steria',
    category: 'dev',
    categoryLabel: 'Développement & Jeux',
    date: '2025-Q4',
    summary: "Résolution du challenge de programmation algorithmique « Break the Code » organisé par Sopra Steria, implémenté en Python.",
    description: "Participation au challenge de programmation « Break the Code » organisé par Sopra Steria. Résolution d'un problème algorithmique impliquant le décodage récursif de patterns et l'application de transformations matricielles. Implémentation en Python avec parsing d'entrée, algorithme de résolution et validation automatique.",
    imageUrl: '/projects/break-the-code.svg',
    imageAlt: 'Terminal avec résolution du challenge Break the Code',
    tags: ['Python', 'Algorithmique', 'Sopra Steria', 'Challenge', 'Parsing'],
    metrics: [
      { label: 'Organisateur', value: 'Sopra Steria' },
      { label: 'Langage', value: 'Python' },
      { label: 'Résultat', value: 'Validé' }
    ],
    architecture: [
      'Parsing et normalisation des entrées du challenge',
      'Algorithme de décodage récursif avec détection de patterns',
      'Application de transformations matricielles sur les données',
      'Validation automatique des solutions'
    ]
  },
  {
    id: 'hackathon-ds',
    code: 'PROJET_CHI',
    title: 'Hackathon Data Science — Prédiction Transport',
    category: 'data',
    categoryLabel: 'Data & BI',
    date: '2026-Q4',
    summary: "Hackathon de data science : modèle de prédiction de retards de transport avec Jupyter, Pandas et Scikit-learn. Accuracy 84.7%.",
    description: "Participation à un hackathon de data science centré sur la prédiction des retards de transport. Exploration et nettoyage de données avec Pandas, feature engineering (heure, jour, ligne, météo), entraînement de modèles de classification avec Scikit-learn. Accuracy finale de 84.7% et F1-Score de 83.2%. Analyse des features les plus importantes et matrice de confusion.",
    imageUrl: '/projects/hackathon-ds.svg',
    imageAlt: 'Notebook Jupyter avec résultats du modèle ML',
    tags: ['Python', 'Jupyter', 'Pandas', 'Scikit-learn', 'ML', 'Data Science'],
    metrics: [
      { label: 'Accuracy', value: '84.7%' },
      { label: 'F1-Score', value: '83.2%' },
      { label: 'Stack', value: 'Jupyter + Sklearn' }
    ],
    architecture: [
      'Exploration et nettoyage des données de transport avec Pandas',
      'Feature engineering : extraction de l\'heure, jour de semaine, ligne et conditions météo',
      'Entraînement et évaluation de modèles de classification (Scikit-learn)',
      'Analyse des features importantes et visualisation des résultats'
    ]
  },
  {
    id: 'piscine-java',
    code: 'POOL_JAVA',
    title: 'Piscine Java — Fondamentaux (10 jours)',
    category: 'dev',
    categoryLabel: 'Développement & Jeux',
    date: '2025-Q4',
    summary: "10 jours intensifs de programmation Java : OOP, structures de données, algorithmes, collections, exceptions et design patterns.",
    description: "Piscine intensive de 10 jours couvrant les fondamentaux de Java : programmation orientée objet (héritage, polymorphisme, interfaces), structures de données, algorithmes de tri et recherche, collections (List, Map, Set), gestion des exceptions, I/O et introduction aux design patterns. Exercices quotidiens progressifs avec correction automatisée.",
    imageUrl: '/projects/generic-java.svg',
    imageAlt: 'Code Java avec exercices de la piscine',
    tags: ['Java', 'OOP', 'Algorithmes', 'Collections', 'Design Patterns'],
    metrics: [
      { label: 'Durée', value: '10 jours' },
      { label: 'Langage', value: 'Java' },
      { label: 'Exercices', value: '60+ exercices' }
    ],
    architecture: [
      'Jours 1-3 : Syntaxe Java, types, boucles, tableaux, programmation orientée objet de base',
      'Jours 4-6 : Héritage, polymorphisme, interfaces, classes abstraites, exceptions',
      'Jours 7-8 : Collections (List, Map, Set), génériques, itérateurs',
      'Jours 9-10 : Algorithmes, design patterns, I/O, projets intégrateurs'
    ]
  },
  {
    id: 'piscine-web',
    code: 'POOL_WEB',
    title: 'Piscine Web — HTML, CSS, JS (8 jours)',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2025-Q3',
    summary: "8 jours intensifs de développement web : HTML5/CSS3, JavaScript DOM, responsive design, API fetch et mini-projets.",
    description: "Piscine intensive de 8 jours couvrant les fondamentaux du développement web : HTML5 sémantique, CSS3 (Flexbox, Grid, animations), JavaScript (DOM manipulation, événements, API fetch), responsive design et accessibilité. Exercices quotidiens progressifs aboutissant à des mini-projets fonctionnels.",
    imageUrl: '/projects/generic-web.svg',
    imageAlt: 'Interface web avec exercices de la piscine',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM', 'Responsive', 'Fetch API'],
    metrics: [
      { label: 'Durée', value: '8 jours' },
      { label: 'Stack', value: 'HTML/CSS/JS' },
      { label: 'Projets', value: 'Mini-projets' }
    ],
    architecture: [
      'HTML5 sémantique et structuration de documents web accessibles',
      'CSS3 avancé : Flexbox, Grid, animations, transitions, responsive design',
      'JavaScript : manipulation du DOM, gestion d\'événements, API fetch',
      'Mini-projets intégrateurs combinant les trois technologies'
    ]
  },
  {
    id: 'digital-resume',
    code: 'PROJET_OMEGA',
    title: 'CV Digital — HTML/CSS',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2025-Q3',
    summary: "CV en ligne responsive développé en HTML5 et CSS3, avec design professionnel et mise en page soignée.",
    description: "Création d'un CV numérique responsive en HTML5 et CSS3 pur, sans framework. Design professionnel avec mise en page structurée, typographie soignée et adaptation mobile. Projet de mise en pratique des fondamentaux web.",
    imageUrl: '/projects/generic-web.svg',
    imageAlt: 'CV digital responsive en HTML/CSS',
    tags: ['HTML5', 'CSS3', 'Responsive', 'Design', 'CV'],
    metrics: [
      { label: 'Stack', value: 'HTML/CSS pur' },
      { label: 'Responsive', value: 'Mobile-first' },
      { label: 'Framework', value: 'Aucun' }
    ],
    architecture: [
      'Structure HTML5 sémantique pour le contenu du CV',
      'CSS3 avec Flexbox pour la mise en page responsive',
      'Media queries pour l\'adaptation mobile et tablette',
      'Design professionnel avec typographie et couleurs cohérentes'
    ]
  },
  {
    id: 'nsa-pool',
    code: 'POOL_NSA',
    title: 'NSA Pool — Administration Système Linux',
    category: 'infra',
    categoryLabel: 'Infrastructure & DevOps',
    date: '2025-Q4',
    summary: "Piscine d'administration système Linux : gestion utilisateurs, permissions, scripting Bash, services réseau et virtualisation.",
    description: "Piscine intensive d'administration système Linux (Debian) couvrant la gestion des utilisateurs et permissions, le scripting Bash, la configuration de services réseau (SSH, DNS, DHCP), la gestion des paquets, le monitoring système et la virtualisation. Exercices pratiques sur machines virtuelles VMware.",
    imageUrl: '/projects/generic-terminal.svg',
    imageAlt: 'Terminal Linux avec commandes d\'administration',
    tags: ['Linux', 'Bash', 'Debian', 'VMware', 'Réseau', 'Sysadmin'],
    metrics: [
      { label: 'OS', value: 'Debian Linux' },
      { label: 'Virtualisation', value: 'VMware' },
      { label: 'Scripting', value: 'Bash' }
    ],
    architecture: [
      'Gestion des utilisateurs, groupes et permissions (chmod, chown, ACL)',
      'Scripting Bash pour l\'automatisation des tâches d\'administration',
      'Configuration de services réseau : SSH, DNS, DHCP, pare-feu',
      'Monitoring système et gestion des processus et services'
    ]
  },
  {
    id: 'socketio-demo',
    code: 'PROJET_MISC_01',
    title: 'Socket.io — Démo WebSocket',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2026-Q1',
    summary: "Implémentation minimale de Socket.io pour l'apprentissage des WebSockets : serveur Node.js et client HTML temps réel.",
    description: "Démonstration minimaliste de Socket.io avec un serveur Node.js et un client HTML. Projet d'apprentissage des WebSockets et de la communication bidirectionnelle temps réel entre client et serveur.",
    imageUrl: '/projects/generic-web.svg',
    imageAlt: 'Interface de démonstration Socket.io',
    tags: ['Node.js', 'Socket.io', 'WebSocket', 'HTML', 'JavaScript'],
    metrics: [
      { label: 'Protocole', value: 'WebSocket' },
      { label: 'Lib', value: 'Socket.io' },
      { label: 'Type', value: 'Apprentissage' }
    ],
    architecture: [
      'Serveur Node.js avec Socket.io pour la gestion des connexions WebSocket',
      'Client HTML/JS avec émission et réception d\'événements en temps réel',
      'Communication bidirectionnelle serveur↔client',
      'Projet minimal pour comprendre le protocole WebSocket'
    ]
  },
  {
    id: 'bootstrap-routing',
    code: 'PROJET_MISC_02',
    title: 'Bootstrap JS — Routeur Node.js',
    category: 'web',
    categoryLabel: 'Développement Web',
    date: '2026-Q1',
    summary: "Application Node.js avec système de routage custom, formulaires HTML et architecture client-serveur.",
    description: "Application web Node.js avec système de routage custom implémenté from scratch, gestion de formulaires HTML et architecture client-serveur. Projet de mise en pratique des fondamentaux backend JavaScript sans framework.",
    imageUrl: '/projects/generic-web.svg',
    imageAlt: 'Architecture de routage Node.js',
    tags: ['Node.js', 'JavaScript', 'Routing', 'HTML', 'Backend'],
    metrics: [
      { label: 'Runtime', value: 'Node.js' },
      { label: 'Routage', value: 'Custom' },
      { label: 'Framework', value: 'Aucun' }
    ],
    architecture: [
      'Serveur HTTP Node.js natif sans framework',
      'Système de routage custom avec gestion des méthodes GET/POST',
      'Parsing de formulaires HTML et gestion des requêtes',
      'Architecture client-serveur avec séparation des responsabilités'
    ]
  }
];

export const LABS_DATA: LabEntry[] = [
  {
    id: 'defhack-2026',
    dateTag: 'RÉCENT',
    statusType: 'recent',
    title: 'DefHack 2026 — Challenge Cyberdéfense COMCYBER',
    platform: 'COMCYBER / Ministère des Armées',
    category: 'CTF Cyberdéfense',
    description: 'Participation au challenge national DefHack 2026 organisé par le Commandement de la Cyberdéfense (COMCYBER). Épreuves couvrant la détection d\'intrusion, l\'analyse forensique, la cryptographie et la défense de systèmes en conditions réalistes.',
    technologies: ['Forensics', 'Network Analysis', 'Cryptographie', 'Défense système', 'OSINT'],
    difficulty: 'Hard',
    scoreOrCert: 'Participant',
    writeupSnippet: 'Compétition nationale mêlant épreuves individuelles et en équipe sur des scénarios réalistes de cyberdéfense. Mise en pratique des compétences en analyse de logs, détection d\'intrusion et réponse aux incidents dans un cadre compétitif encadré par le Ministère des Armées.'
  },
  {
    id: 'htb-labs',
    dateTag: 'EN COURS',
    statusType: 'recent',
    title: 'Hack The Box — Machines & Challenges',
    platform: 'Hack The Box',
    category: 'Pentest & Exploitation',
    description: 'Pratique régulière sur la plateforme Hack The Box : compromission de machines virtuelles, escalade de privilèges Linux et Windows, exploitation de services vulnérables et challenges techniques.',
    technologies: ['Nmap', 'Burp Suite', 'Metasploit', 'Linux Privesc', 'Windows Privesc'],
    difficulty: 'Medium',
    scoreOrCert: 'Profil actif',
    writeupSnippet: 'Résolution de machines de difficulté variable : reconnaissance réseau avec Nmap, exploitation de services, escalade de privilèges et post-exploitation. Focus sur les environnements Active Directory et les applications web vulnérables.'
  },
  {
    id: 'rootme-challenges',
    dateTag: 'EN COURS',
    statusType: 'past',
    title: 'Root-Me — Challenges de Sécurité Informatique',
    platform: 'Root-Me',
    category: 'Sécurité Web, Réseau & Forensic',
    description: 'Résolution de challenges variés sur Root-Me couvrant la sécurité web, l\'analyse réseau, la cryptographie et le forensic. Montée en compétences progressive sur les différentes catégories de la plateforme.',
    technologies: ['Wireshark', 'Burp Suite', 'Python', 'Forensics', 'Cryptographie'],
    difficulty: 'Medium',
    scoreOrCert: 'Profil actif',
    writeupSnippet: 'Épreuves de sécurité web (injections SQL, XSS, SSRF), analyse réseau (captures PCAP), cryptographie (RSA, AES, hachage) et forensic (analyse de fichiers, stéganographie, artefacts système).'
  },
  {
    id: 'thm-practice',
    dateTag: 'CONTINU',
    statusType: 'past',
    title: 'TryHackMe — Parcours de Formation Offensive & Défensive',
    platform: 'TryHackMe',
    category: 'Formation Continue Cybersécurité',
    description: 'Parcours de formation et labs pratiques sur TryHackMe pour approfondir les techniques offensives et défensives. Rooms couvrant le pentest réseau, la sécurité web, l\'analyse de logs et la réponse aux incidents.',
    technologies: ['Nmap', 'Wireshark', 'Metasploit', 'Burp Suite', 'Linux'],
    difficulty: 'Easy',
    scoreOrCert: 'Parcours en cours',
    writeupSnippet: 'Rooms thématiques sur la reconnaissance réseau, l\'exploitation de vulnérabilités connues, l\'analyse de journaux Windows (EVTX, Sysmon) et la configuration de règles de détection. Apprentissage progressif des méthodologies Red Team et Blue Team.'
  }
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    id: 'systemes-infra',
    title: 'Systèmes & Infrastructure',
    iconName: 'shield',
    type: 'blue',
    skills: [
      { name: 'Windows Server & Active Directory', level: 'avancé', tag: 'Systèmes' },
      { name: 'Linux (Debian, Ubuntu)', level: 'avancé', tag: 'Systèmes' },
      { name: 'VMware / VirtualBox', level: 'avancé', tag: 'Virtualisation' },
      { name: 'WSUS / GLPI', level: 'intermédiaire', tag: 'Gestion de parc' },
      { name: 'Docker', level: 'intermédiaire', tag: 'Conteneurs' },
      { name: 'CI/CD', level: 'intermédiaire', tag: 'Automation' }
    ]
  },
  {
    id: 'reseau-securite',
    title: 'Réseau & Sécurité Réseau',
    iconName: 'cloud',
    type: 'infra',
    skills: [
      { name: 'VLAN / Routage', level: 'avancé', tag: 'Réseau' },
      { name: 'VPN IKEv2/IPsec', level: 'avancé', tag: 'Accès distant' },
      { name: 'pfSense', level: 'avancé', tag: 'Pare-feu' },
      { name: 'Fortigate', level: 'intermédiaire', tag: 'Pare-feu' },
      { name: 'Wireshark', level: 'avancé', tag: 'Analyse réseau' },
      { name: 'Snort / Suricata', level: 'intermédiaire', tag: 'IDS/IPS' }
    ]
  },
  {
    id: 'cybersecurite-soc',
    title: 'Cybersécurité & SOC',
    iconName: 'terminal',
    type: 'devsec',
    skills: [
      { name: 'SIEM / ELK / EDR', level: 'intermédiaire', tag: 'Détection' },
      { name: 'EBIOS RM / ISO 27001', level: 'avancé', tag: 'Gouvernance' },
      { name: 'OWASP / SAST / DAST', level: 'intermédiaire', tag: 'AppSec' },
      { name: 'SonarQube', level: 'intermédiaire', tag: 'Qualité code' },
      { name: 'KQL / Analyse de logs', level: 'intermédiaire', tag: 'Hunting' },
      { name: 'RGPD / Conformité', level: 'intermédiaire', tag: 'Réglementation' }
    ]
  },
  {
    id: 'dev-automatisation',
    title: 'Développement & Automatisation',
    iconName: 'swords',
    type: 'gov',
    skills: [
      { name: 'Python', level: 'avancé', tag: 'Scripting' },
      { name: 'Bash', level: 'avancé', tag: 'Scripting' },
      { name: 'PowerShell', level: 'intermédiaire', tag: 'Scripting' },
      { name: 'Java', level: 'intermédiaire', tag: 'Développement' },
      { name: 'MySQL / PostgreSQL', level: 'intermédiaire', tag: 'Bases de données' },
      { name: 'GNS3 / Packet Tracer', level: 'avancé', tag: 'Simulation' }
    ]
  }
];

export const INITIAL_THREAT_LOGS: ThreatLog[] = [
  {
    id: 'log-101',
    timestamp: '16:19:42.102',
    severity: 'CRITICAL',
    sourceIp: '194.26.29.112',
    destIp: '10.0.0.45:443',
    protocol: 'TCP/TLS',
    signature: 'ET MALWARE CobaltStrike Malleable C2 Beaconing Detected',
    action: 'BLOCKED'
  },
  {
    id: 'log-102',
    timestamp: '16:19:38.874',
    severity: 'HIGH',
    sourceIp: '185.220.101.5',
    destIp: '10.0.0.12:22',
    protocol: 'SSH',
    signature: 'GPL ATTACK_RESPONSE SSH Brute Force Rate Exceeded (142 attempts/min)',
    action: 'QUARANTINED'
  },
  {
    id: 'log-103',
    timestamp: '16:19:25.419',
    severity: 'MEDIUM',
    sourceIp: '10.0.2.88',
    destIp: '10.0.0.5:389',
    protocol: 'LDAP',
    signature: 'ANOMALY Active Directory Excessive Enumeration Queries',
    action: 'ALERT'
  },
  {
    id: 'log-104',
    timestamp: '16:19:10.012',
    severity: 'LOW',
    sourceIp: '172.16.14.3',
    destIp: '10.0.0.45:80',
    protocol: 'HTTP',
    signature: 'WEB_SPECIFIC_APPS Directory Traversal Attempt /etc/passwd payload',
    action: 'BLOCKED'
  },
  {
    id: 'log-105',
    timestamp: '16:18:55.620',
    severity: 'INFO',
    sourceIp: '10.0.0.1',
    destIp: '224.0.0.251:5353',
    protocol: 'mDNS',
    signature: 'INFO Routine Network Asset Discovery Broadcast',
    action: 'ANALYZED'
  }
];
