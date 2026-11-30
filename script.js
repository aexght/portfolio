/* ============================================================
   SARDAR FARISS HASAN — PORTFOLIO
   script.js  |  All interactive behaviour
   ============================================================ */

/* ── ARENA MODAL DATA (Trophy Road popups) ──────────────────
   3 stops: SMS School → SMS Pre-Uni → DR.NSAM College
   ─────────────────────────────────────────────────────────── */
var IMGS = ['images/campus-school.webp','images/campus-puc.webp','images/campus-college.webp']; // static arena images

var DATA = [
  {
    label:       'ARENA 1 — TRAINING CAMP',
    badge:       'CBSE',
    footerNote:  'Arena 1 · OSC Education Society',
    title:       'S.M.S English Medium School',
    sub:         'High School (CBSE)',
    location:    'Brahmavar, Udupi, Karnataka',
    affiliation: 'OSC Education Society · S.M.S Group of Institutions',
    stats:       [{ v: '75%', l: 'Score' }, { v: '2022', l: 'Year' }, { v: 'CBSE', l: 'Board' }],
    about:       'A respected English-medium school in Brahmavar managed by the OSC Education Society, focused on holistic academic foundations, discipline, and co-curricular growth where my journey began through CBSE High School.',
    website:     null,
    tags:        ['Schooling', 'CBSE', 'Foundation', 'Beginning']
  },
  {
    label:       'ARENA 4 — SERENITY PEAK',
    badge:       'EST. 1971',
    footerNote:  "Arena 4 · Karnataka PU Board ('A' Grade)",
    title:       'S.M.S Pre-University College',
    sub:         'Pre-University Course (PUC) — Commerce (CSBA)',
    location:    'NH 66, Brahmavar, Udupi, Karnataka',
    affiliation: "Est. 1971 · Karnataka PU Board ('A' Grade)",
    stats:       [{ v: '89%', l: 'Score' }, { v: '2022-2024', l: 'Period' }, { v: 'PUC', l: 'Course' }],
    about:       "Saint Mary's Syrian (S.M.S) Pre-University College is a long-standing institution in Brahmavar established in 1971 and accredited 'A' Grade by the Karnataka PU Board. Known across Udupi for experienced faculty and strong academic & athletic heritage—where I pursued Commerce with Computer Science (CSBA) and discovered my path toward computing.",
    website:     'https://www.smspu.com/',
    tags:        ['PUC', 'Computer Science', 'Economics', 'Business']
  },
  {
    label:       'ARENA 9 — ROYAL ARENA',
    badge:       'BCA',
    footerNote:  'Arena 9 · Nitte (Deemed to be University)',
    title:       'Dr. N.S.A.M First Grade College',
    sub:         'Bachelor of Computer Applications (BCA)',
    location:    'Nitte, Karkala Taluk, Udupi, Karnataka',
    affiliation: "Est. 1988 · Nitte (Deemed to be University) · NAAC 'A+' Grade",
    stats:       [{ v: '9.27', l: 'CGPA' }, { v: '2024-2027', l: 'Period' }, { v: 'BCA', l: 'Degree' }],
    about:       "Established in 1988 by the Nitte Education Trust and a constituent college of Nitte (Deemed to be University) since 2022. Accredited 'A+' Grade by NAAC and UGC 2(f) & 12B recognized, offering NEP-aligned BCA (Hons) with strong mentoring, research culture, and industry internship support.",
    website:     'https://nitte.edu.in/nsamfgcn/',
    tags:        ['BCA', 'Computer Science', 'AI & ML', 'Active']
  }
];

/* ── SKILL DECK DATA ─────────────────────────────────────────
   8 cards synced with Sardar Fariss Hasan's verified stack:
   UI/UX, CAD & 3D, Web Tech, Backend & DB, App & Sys, Languages,
   Networking & InfoSec, AI & ML
   ─────────────────────────────────────────────────────────── */
var SKILLS = [
  {
    name: 'UI/UX Tools', rarity: 'Evolution', elixir: 3,
    img: 'images/deck-slot1-mk.webp',
    subTitle: 'Evolution Card · Design Systems',
    slotLabel: 'Slot 1 · Elixir Cost 3',
    rColor: 'linear-gradient(90deg,#3b0764,#7c3aed,#c4b5fd,#7c3aed,#3b0764)', rText: '#e9d5ff',
    desc:  'Design systems and interactive interfaces crafted with clarity, polish, and strong user flow.',
    tools: [
      { abbr:'FIG', name:'Figma',    level:'Expert'   },
      { abbr:'CNV', name:'Canva',    level:'Expert'   },
      { abbr:'XD',  name:'Adobe XD', level:'Advanced' }
    ],
    tags: ['Wireframing', 'Prototyping', 'Design Systems', 'UI/UX'],
    projects: ['icarus', 'altiora']
  },
  {
    name: 'CAD & Design Tools', rarity: 'Evolution', elixir: 3,
    img: 'images/deck-slot2-bbd.webp',
    subTitle: 'Evolution Card · 3D & Drafting',
    slotLabel: 'Slot 2 · Elixir Cost 3',
    rColor: 'linear-gradient(90deg,#4a1d96,#7c3aed,#4a1d96)', rText: '#a78bfa',
    desc:  'Precision drafting, 3D modeling, and visual design tooling.',
    tools: [
      { abbr:'CAD',  name:'AutoCAD',    level:'Advanced'     },
      { abbr:'F360', name:'Fusion 360', level:'Intermediate' },
      { abbr:'BLD',  name:'Blender',    level:'Intermediate' }
    ],
    tags: ['3D Modeling', 'CAD Drafting', 'Visual Design'],
    projects: []
  },
  {
    name: 'Web Technologies', rarity: 'Hero', elixir: 5,
    img: 'images/deck-slot3-hwiz.webp',
    subTitle: 'Hero Card · Frontend Stack',
    slotLabel: 'Slot 3 · Elixir Cost 5',
    rColor: 'linear-gradient(90deg,#92400e,#eab308,#fef08a,#eab308,#92400e)', rText: '#fff',
    desc:  'Modern frontend architectures powering responsive interfaces, structured study workflows, and fast production builds.',
    tools: [
      { abbr:'RCT', name:'React',        level:'Advanced' },
      { abbr:'TS',  name:'TypeScript',   level:'Advanced' },
      { abbr:'TW',  name:'Tailwind CSS', level:'Advanced' },
      { abbr:'WEB', name:'HTML5 & CSS3', level:'Expert'   },
      { abbr:'VIT', name:'Vite',         level:'Advanced' }
    ],
    tags: ['Frontend', 'Responsive UI', 'SPA', 'Build Systems'],
    projects: ['icarus']
  },
  {
    name: 'Backend & Database', rarity: 'Champion', elixir: 4,
    img: 'images/deck-slot4-witch.webp',
    subTitle: 'Champion Card · APIs & Storage',
    slotLabel: 'Slot 4 · Elixir Cost 4',
    rColor: 'linear-gradient(90deg,#92400e,#f59e0b,#fef3c7,#fbbf24,#fef3c7,#f59e0b,#92400e)', rText: '#fff',
    desc:  'Server APIs, full-text local search, structured storage layers, and automated verification suites.',
    tools: [
      { abbr:'API', name:'FastAPI',       level:'Advanced'     },
      { abbr:'FLK', name:'Flask',         level:'Intermediate' },
      { abbr:'SQL', name:'SQLite & FTS5', level:'Advanced'     },
      { abbr:'MYQ', name:'MySQL',         level:'Intermediate' }
    ],
    tags: ['REST APIs', 'Full-Text Search', 'Persistent Memory', 'pytest'],
    projects: ['icarus', 'nomad', 'bella']
  },
  {
    name: 'App & Systems Dev', rarity: 'Champion', elixir: 4,
    img: 'images/deck-slot5-sk.webp',
    subTitle: 'Champion Card · Cross-Platform',
    slotLabel: 'Slot 5 · Elixir Cost 4',
    rColor: 'linear-gradient(90deg,#78350f,#f59e0b,#fde68a,#f59e0b,#78350f)', rText: '#fff',
    desc:  'Cross-boundary builds bridging Android sensors, Windows desktop automation, mobile concepts, and 2D game loops.',
    tools: [
      { abbr:'AND', name:'Android Studio', level:'Intermediate' },
      { abbr:'FLT', name:'Flutter',        level:'Beginner'     },
      { abbr:'ADB', name:'ADB & Sensors',  level:'Intermediate' },
      { abbr:'GDT', name:'Godot Engine',   level:'Prototype'    }
    ],
    tags: ['Mobile Apps', 'Windows Automation', 'Hardware Sensors', '2D Games'],
    projects: ['bella', 'motionmouse', 'planerunner', 'panacea']
  },
  {
    name: 'Languages', rarity: 'Rare', elixir: 5,
    img: 'images/deck-slot6-mini.webp',
    subTitle: 'Rare Card · Core Languages',
    slotLabel: 'Slot 6 · Elixir Cost 5',
    rColor: 'linear-gradient(90deg,#92400e,#f97316,#92400e)', rText: '#fff',
    desc:  'Core programming languages driving AI pipelines, desktop automation, web frontends, and database queries.',
    tools: [
      { abbr:'PY',  name:'Python',     level:'Advanced'     },
      { abbr:'JV',  name:'Java',       level:'Intermediate' },
      { abbr:'JS',  name:'JavaScript', level:'Advanced'     },
      { abbr:'TS',  name:'TypeScript', level:'Intermediate' },
      { abbr:'SQL', name:'SQL',        level:'Intermediate' }
    ],
    tags: ['Algorithms', 'Scripting', 'Backend', 'OOP'],
    projects: ['icarus', 'lam', 'bella', 'nomad', 'motionmouse']
  },
  {
    name: 'Networking & InfoSec', rarity: 'Common', elixir: 4,
    img: 'images/deck-slot7-scarmy.webp',
    subTitle: 'Common Card · Security & Systems',
    slotLabel: 'Slot 7 · Elixir Cost 4',
    rColor: 'linear-gradient(90deg,#334155,#64748b,#cbd5e1,#64748b,#334155)', rText: '#fff',
    desc:  'Security modeling and defensive fundamentals spanning anomaly detection, network protocols, and Linux administration.',
    tools: [
      { abbr:'LAM', name:'Behavioral Anomaly Detection', level:'Implemented' },
      { abbr:'NET', name:'Networking Fundamentals',      level:'Core Domain' },
      { abbr:'SEC', name:'Information Security',         level:'Core Domain' },
      { abbr:'ETH', name:'Ethical Hacking & Linux/SSH',  level:'Core Domain' }
    ],
    tags: ['Anomaly Detection', 'Network Defense', 'InfoSec', 'Linux & SSH'],
    projects: ['lam', 'cybertwin', 'cybershield']
  },
  {
    name: 'AI & ML', rarity: 'Epic', elixir: 4,
    img: 'images/deck-slot8-princess.webp',
    subTitle: 'Epic Card · Applied Intelligence',
    slotLabel: 'Slot 8 · Elixir Cost 4',
    rColor: 'linear-gradient(90deg,#4a1d96,#7c3aed,#4a1d96)', rText: '#a78bfa',
    desc:  'Applied artificial intelligence spanning grounded hybrid RAG, unsupervised security ML, computer vision, and persistent agents.',
    tools: [
      { abbr:'RAG', name:'Hybrid RAG & OCR',                 level:'Active'      },
      { abbr:'SKL', name:'Scikit-learn & Isolation Forest',  level:'Implemented' },
      { abbr:'TF',  name:'TensorFlow / ResNet-50 / TFLite',  level:'Prototype'   },
      { abbr:'AGT', name:'Agent Memory & Voice AI',          level:'Ongoing'     }
    ],
    tags: ['NLP & RAG', 'Statistical Evaluation', 'Anomaly Detection', 'Computer Vision'],
    projects: ['icarus', 'lam', 'bella', 'nomad', 'altiora', 'panacea']
  }
];

/* ── PROJECT PORTFOLIO DATA (11 Authentic Projects) ───────── */
var PROJECTS = [
  // Category: main (6 cards)
  {
    id: 'icarus',
    category: 'main',
    title: 'ICARUS 2.0',
    subtitle: 'AI Academic Companion · Hybrid RAG',
    status: 'Active',
    statusType: 'active',
    crowns: 3,
    crownLabel: 'TRIPLE CROWN',
    summary: 'Converts uploaded student notes (PDF, DOCX, TXT, scanned pages) into a grounded AI tutor with hybrid BM25/vector retrieval, flashcards, quizzes, and model exam papers.',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Hybrid RAG', 'OCR'],
    repoUrl: 'https://github.com/aexght/ICARUS',
    articleUrl: 'blog/icarus-structured-rag.html',
    highlights: [
      'Document intelligence pipeline with pypdfium2 extraction & Windows OCR fallback for scanned pages',
      'Hybrid BM25 + semantic-style retrieval with citation provenance and grounding validation',
      'Scientific Structured RAG research (Phases 5A–5E): paired statistical tests, Holm-Bonferroni correction, blinded human review, out-of-scope abstention',
      '117 backend pytest regression tests passing + production Vite frontend build verified'
    ]
  },
  {
    id: 'lam',
    category: 'main',
    title: 'Login Authentication Model (LAM)',
    subtitle: 'ML Cybersecurity · Anomaly Detection',
    status: 'Implemented',
    statusType: 'active',
    crowns: 3,
    crownLabel: 'TRIPLE CROWN',
    summary: 'Machine-learning behavioral anomaly detection system using Isolation Forest to flag suspicious login activity beyond static security rules.',
    tags: ['Python', 'Scikit-learn', 'Isolation Forest', 'Feature Engineering', 'Security'],
    repoUrl: null,
    articleUrl: 'blog/lam-isolation-forest.html',
    highlights: [
      'Trained on V2 dataset: 112,131 authentication rows across 500 synthetic users and 20 domain features (14 numerical, 3 boolean, 3 categorical)',
      'Evaluated ~138 Isolation Forest hyperparameter combinations across random, user-level, and temporal splits',
      'End-to-end preprocessing pipeline with StandardScaler & OneHotEncoder, serialized as V2_FULL (login_anomaly_model_v2.pkl)'
    ]
  },
  {
    id: 'bella',
    category: 'main',
    title: 'Project Bella',
    subtitle: 'Voice AI · Windows Automation',
    status: 'Implemented Prototype',
    statusType: 'active',
    crowns: 3,
    crownLabel: 'TRIPLE CROWN',
    summary: 'Voice-oriented AI desktop companion that interacts with Windows through allowlisted safe app launching, safety-gated actions, and hands-free dictation.',
    tags: ['Python', 'Voice AI', 'State Machines', 'Windows Automation', 'Safety Gates'],
    repoUrl: null,
    articleUrl: 'blog/nomad-bella-desktop-ai.html',
    highlights: [
      'Strict Windows application allowlist with safe subprocess launching, folder/terminal opening',
      'Clarification and risk-confirmation state machines for safety-controlled OS execution',
      'Notepad voice dictation with editing commands and command immunity during dictation',
      '34 feature tests and 353 full-suite tests passing'
    ]
  },
  {
    id: 'nomad',
    category: 'main',
    title: 'Project Nomad',
    subtitle: 'Persistent AI Companion · Memory Engine',
    status: 'Ongoing Architecture',
    statusType: 'prototype',
    crowns: 3,
    crownLabel: 'TRIPLE CROWN',
    summary: 'Offline-oriented personal AI companion architected around persistent local memory so conversations feel continuous rather than isolated chats.',
    tags: ['Python', 'SQLite', 'FTS5', 'Event Bus', 'Memory Architecture'],
    repoUrl: null,
    articleUrl: 'blog/nomad-bella-desktop-ai.html',
    highlights: [
      'Modular architecture featuring an Event Bus, Config Manager, Logger, and Memory Manager',
      '4-layer SQLite + FTS5 memory system: Identity, Episodic, Project, and Knowledge memories',
      'Background LLM extraction with importance/confidence scoring and weighted relevance retrieval',
      'Sprint 4E milestone: 59 of 60 tests passing (0 failed, 1 skipped)'
    ]
  },
  {
    id: 'altiora',
    category: 'main',
    title: 'ALTIORA',
    subtitle: 'Machine Learning · Career Guidance',
    status: 'ML Project',
    statusType: 'prototype',
    crowns: 2,
    crownLabel: 'DOUBLE CROWN',
    summary: 'Data-driven career guidance system leveraging machine learning to help students explore suitable academic and career pathways.',
    tags: ['Python', 'Machine Learning', 'Decision Support', 'EdTech'],
    repoUrl: null,
    articleUrl: 'blog/altiora-student-first-ml.html',
    highlights: [
      'Student-centered pathway exploration tailored around interests, capabilities, and educational profiles',
      'Recommendation-oriented ML direction complementing security anomaly modeling (LAM)',
      'Designed to guide informed academic decisions rather than dictate rigid outcomes'
    ]
  },
  {
    id: 'motionmouse',
    category: 'main',
    title: 'MotionMouse',
    subtitle: 'Android Sensors · PC Control',
    status: 'Prototype',
    statusType: 'prototype',
    crowns: 2,
    crownLabel: 'DOUBLE CROWN',
    summary: 'Hardware-to-PC prototype that streams live Android phone motion sensor data over ADB logcat into Python to control desktop input.',
    tags: ['Java', 'Android', 'ADB', 'Python', 'Sensors'],
    repoUrl: null,
    articleUrl: 'blog/motionmouse-android-adb.html',
    highlights: [
      'Captures real-time smartphone motion telemetry inside an Android Studio Java activity',
      'Streams MOTION_DATA payloads via ADB logcat directly into a Python desktop processing script',
      'Bridges mobile hardware sensors, Android tooling, and desktop automation'
    ]
  },
  // Category: prototype (2 cards)
  {
    id: 'panacea',
    category: 'prototype',
    title: 'Panacea (ResNet-50 CV)',
    subtitle: 'Computer Vision · Mobile Health Concept',
    status: 'Prototype Direction',
    statusType: 'prototype',
    crowns: 1,
    crownLabel: 'SINGLE CROWN',
    summary: "'Snap, Spot, Stop' — computer vision prototype direction exploring pretrained ResNet-50 and TensorFlow Lite for mobile skin-condition image analysis.",
    tags: ['ResNet-50', 'TensorFlow', 'TFLite', 'Computer Vision'],
    repoUrl: null,
    articleUrl: 'blog/panacea-plane-runner-prototypes.html',
    highlights: [
      'Explores transfer learning with pretrained ResNet-50 for skin-condition image classification',
      'Targets lightweight on-device mobile inference via TensorFlow Lite',
      'Documented honestly as a technical prototype & pitch direction'
    ]
  },
  {
    id: 'planerunner',
    category: 'prototype',
    title: 'Plane Runner (DinoGame)',
    subtitle: 'Godot Engine · 2D Runner Game',
    status: 'Game Prototype',
    statusType: 'prototype',
    crowns: 1,
    crownLabel: 'SINGLE CROWN',
    summary: 'Endless runner game prototype built in Godot where a plane weaves past building obstacles with custom collision, respawn, and restart loops.',
    tags: ['Godot', 'Game Logic', '2D Physics', 'Scene Management'],
    repoUrl: null,
    articleUrl: 'blog/panacea-plane-runner-prototypes.html',
    highlights: [
      'Reimagines Chrome Dino with a plane controller and dynamically spawning building hazards',
      'Implemented obstacle collision detection, respawn behavior, and game-over/restart state logic'
    ]
  },
  // Category: concept (3 cards)
  {
    id: 'streamwise',
    category: 'concept',
    title: 'StreamWise',
    subtitle: 'EdTech Concept · Post-10th Guidance',
    status: 'Concept',
    statusType: 'concept',
    crowns: 0,
    crownLabel: 'BLUEPRINT',
    summary: 'Student decision-support app concept helping Class 10 students compare educational streams based on personal preferences and strengths.',
    tags: ['EdTech', 'Career Exploration', 'Decision Support'],
    repoUrl: null,
    articleUrl: 'blog/altiora-student-first-ml.html',
    highlights: [
      'Helps Class 10 students evaluate academic streams with clear comparisons and guidance',
      'Structured around preference gathering and educational pathway awareness'
    ]
  },
  {
    id: 'cybertwin',
    category: 'concept',
    title: 'CyberTwin AI',
    subtitle: 'AI × Cybersecurity · Security Concept',
    status: 'Concept',
    statusType: 'concept',
    crowns: 0,
    crownLabel: 'BLUEPRINT',
    summary: 'Planned AI-driven cybersecurity assistant concept combining intelligent security tooling with ethical hacking workflows.',
    tags: ['Cybersecurity', 'AI Security', 'Ethical Hacking'],
    repoUrl: null,
    highlights: [
      'Explores AI-assisted security intelligence and ethical hacking assistance',
      'Concept-stage architecture direction aligned with ongoing InfoSec studies'
    ]
  },
  {
    id: 'cybershield',
    category: 'concept',
    title: 'CyberShield',
    subtitle: 'Defensive Security · Concept',
    status: 'Concept',
    statusType: 'concept',
    crowns: 0,
    crownLabel: 'BLUEPRINT',
    summary: 'Defensive cybersecurity concept centered on protective monitoring and proactive defensive capabilities.',
    tags: ['Defensive Security', 'InfoSec', 'Concept'],
    repoUrl: null,
    highlights: [
      'Exploratory defensive cybersecurity direction within the broader InfoSec ecosystem',
      'Documented honestly as a planned concept'
    ]
  }
];

var PROJECT_ICONS = {
  icarus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="M9 10l2 2 4-4"/></svg>',
  lam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  bella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  nomad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
  altiora: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  motionmouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/><path d="M9 7l3-3 3 3"/></svg>',
  panacea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
  planerunner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  streamwise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M12 7h7l-2 2.5 2 2.5h-7"/><path d="M12 13H5l2 2.5L5 18h7"/></svg>',
  cybertwin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  cybershield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="10" width="6" height="5" rx="1"/><path d="M10 10V8a2 2 0 1 1 4 0v2"/></svg>'
};

var HEADER_FIT = [
  { id: 'mLabel', max: 24, min: 13 },
  { id: 'sHeaderTitle', max: 24, min: 13 },
  { id: 'pHeaderTitle', max: 24, min: 13 },
  { id: 'clHeaderTitle', max: 24, min: 13 },
  { id: 'pfHeaderTitle', max: 24, min: 14 },
  { id: 'cpTitle', max: 24, min: 14 },
  { id: 'rsTitle', max: 24, min: 14 }
];

function setBodyLock() {
  var projectOverlay = document.getElementById('projectOverlay');
  var certLightbox = document.getElementById('certLightbox');
  var profileOverlay = document.getElementById('profileOverlay');
  var resumeOverlay = document.getElementById('resumeOverlay');
  var modalOpen =
    document.getElementById('modalOverlay').classList.contains('open') ||
    document.getElementById('skillOverlay').classList.contains('open') ||
    (projectOverlay && projectOverlay.classList.contains('open')) ||
    (certLightbox && certLightbox.classList.contains('open')) ||
    (profileOverlay && profileOverlay.classList.contains('open')) ||
    (resumeOverlay && resumeOverlay.classList.contains('open')) ||
    document.getElementById('contactPopup').classList.contains('open');
  var drawerOpen = document.getElementById('navDrawer').classList.contains('open');

  document.body.style.overflow = modalOpen || drawerOpen ? 'hidden' : '';
}

function fitSingleLineText(el, maxPx, minPx) {
  if (!el) return;

  el.style.fontSize = maxPx + 'px';
  el.style.whiteSpace = 'nowrap';

  while (el.scrollWidth > el.clientWidth && maxPx > minPx) {
    maxPx -= 1;
    el.style.fontSize = maxPx + 'px';
  }
}

function fitModalHeaders() {
  HEADER_FIT.forEach(function (cfg) {
    fitSingleLineText(document.getElementById(cfg.id), cfg.max, cfg.min);
  });
}

function openNavDrawer() {
  var drawer = document.getElementById('navDrawer');
  var overlay = document.getElementById('navDrawerOverlay');
  var button = document.querySelector('.burger-btn');

  drawer.classList.add('open');
  overlay.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  if (button) button.setAttribute('aria-expanded', 'true');
  setBodyLock();
}

function closeNavDrawer() {
  var drawer = document.getElementById('navDrawer');
  var overlay = document.getElementById('navDrawerOverlay');
  var button = document.querySelector('.burger-btn');

  drawer.classList.remove('open');
  overlay.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  if (button) button.setAttribute('aria-expanded', 'false');
  setBodyLock();
}

function toggleNavDrawer() {
  var drawer = document.getElementById('navDrawer');
  if (drawer.classList.contains('open')) {
    closeNavDrawer();
  } else {
    openNavDrawer();
  }
}

/* Arena modal images are now static; no DOM-time extraction needed. */

/* ── ARENA MODAL ─────────────────────────────────────────── */
function openModal(i) {
  var d = DATA[i];
  if (!d) return;

  var mLabel = document.getElementById('mLabel');
  var mImg = document.getElementById('mImg');
  var mLoc = document.getElementById('mLoc');
  var mTitle = document.getElementById('mTitle');
  var mSub = document.getElementById('mSub');
  var mBadge = document.getElementById('mBadge');
  var mAff = document.getElementById('mAffiliation');
  var mStats = document.getElementById('mStats');
  var mAbout = document.getElementById('mAbout');
  var mWebsite = document.getElementById('mWebsite');
  var mWebDivider = document.getElementById('mWebDivider');
  var mTags = document.getElementById('mTags');
  var mFooterId = document.getElementById('mFooterId');
  var modalBody = document.getElementById('modalBody');

  if (mLabel) mLabel.textContent = d.label;
  if (mImg) {
    mImg.src = IMGS[i] || '';
    mImg.alt = d.title;
  }
  if (mLoc) mLoc.textContent = d.location || '';
  if (mTitle) mTitle.textContent = d.title;
  if (mSub) mSub.textContent = d.sub;
  if (mBadge) mBadge.textContent = d.badge || '';
  if (mAff) mAff.textContent = d.affiliation || '';
  if (mStats) {
    mStats.innerHTML = d.stats.map(function (s, idx) {
      var pillCls = idx === 0 ? 'cr-pill-green' : 'cr-pill-blue';
      return '<div class="cr-settings-cell">'
        + '<span class="cr-settings-label">' + escapeHtml(s.l) + '</span>'
        + '<span class="cr-pill-btn ' + pillCls + ' cr-pill-static"><span>' + escapeHtml(s.v) + '</span></span>'
        + '</div>';
    }).join('');
  }
  if (mAbout) mAbout.textContent = d.about || '';
  if (mWebsite) {
    if (d.website) {
      mWebsite.href = d.website;
      mWebsite.hidden = false;
      if (mWebDivider) mWebDivider.hidden = false;
    } else {
      mWebsite.removeAttribute('href');
      mWebsite.hidden = true;
      if (mWebDivider) mWebDivider.hidden = true;
    }
  }
  if (mTags) {
    mTags.innerHTML = d.tags.map(function (t) {
      return '<span class="mtag">' + escapeHtml(t) + '</span>';
    }).join('');
  }
  if (mFooterId) mFooterId.textContent = d.footerNote || d.affiliation || '';
  if (modalBody) modalBody.scrollTop = 0;

  document.getElementById('modalOverlay').classList.add('open');
  setBodyLock();
  setTimeout(fitModalHeaders, 40);
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  setBodyLock();
}
function closeBg(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

/* ── PLAYER PROFILE MODAL ─────────────────────────────────── */
function openProfile() {
  closeNavDrawer();
  var overlay = document.getElementById('profileOverlay');
  var bodyEl = document.getElementById('profileBody');
  if (!overlay) return;
  if (bodyEl) bodyEl.scrollTop = 0;
  overlay.classList.add('open');
  setBodyLock();
  setTimeout(fitModalHeaders, 40);
}
function closeProfile() {
  var overlay = document.getElementById('profileOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  setBodyLock();
}
function closeProfileBg(e) {
  if (e.target === document.getElementById('profileOverlay')) closeProfile();
}
function navigateFromProfile(hash) {
  closeProfile();
  var target = document.querySelector(hash);
  if (target) {
    setTimeout(function () {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 140);
  }
}

/* ── SKILL MODAL ─────────────────────────────────────────── */
function openSkill(i) {
  var cards = document.querySelectorAll('#skills .skill-card-image');
  var card = cards[i];

  if (card) {
    card.classList.add('card-clicking');
    setTimeout(function () {
      card.classList.remove('card-clicking');
      card.classList.add('card-popping');
      setTimeout(function () {
        card.classList.remove('card-popping');
      }, 200);
    }, 70);
  }

  setTimeout(function () {
    var d  = SKILLS[i];
    if (!d) return;

    var headerEl = document.getElementById('sHeaderTitle');
    var thumbEl = document.getElementById('sCardThumb');
    var titleEl = document.getElementById('sTitle');
    var subEl = document.getElementById('sSub');
    var badgeEl = document.getElementById('sCountBadge');
    var descEl = document.getElementById('sDesc');
    var metaEl = document.getElementById('sMetaLine');
    var toolsEl = document.getElementById('sTools');
    var footerEl = document.getElementById('sFooter');
    var footerIdEl = document.getElementById('sFooterId');
    var bodyEl = document.getElementById('skillBody');

    if (headerEl) headerEl.textContent = d.name;
    if (thumbEl) {
      thumbEl.src = d.img || '';
      thumbEl.alt = d.name;
    }
    if (titleEl) titleEl.textContent = d.name;
    if (subEl) subEl.textContent = d.subTitle || (d.rarity + ' Tier');
    if (badgeEl) badgeEl.textContent = d.tools.length + (d.tools.length === 1 ? ' SKILL' : ' SKILLS');
    if (descEl) descEl.textContent = d.desc;
    if (metaEl) metaEl.textContent = 'Core Domain · Active Stack · ' + d.rarity + ' Tier';

    function getSkillStatusClass(level) {
      var l = String(level || '').toLowerCase();
      if (l === 'implemented' || l === 'active' || l === 'expert') return 'is-green';
      if (l === 'prototype' || l === 'beginner') return 'is-amber';
      return 'is-blue';
    }

    if (toolsEl) {
      toolsEl.innerHTML = d.tools.map(function (t, idx) {
        var spanCls = (d.tools.length % 2 === 1 && idx === d.tools.length - 1) ? ' cr-pill-span2' : '';
        var statusCls = getSkillStatusClass(t.level);
        return '<div class="cr-skill-tile' + spanCls + '">'
          + '<span class="cr-skill-abbr">' + escapeHtml(t.abbr) + '</span>'
          + '<div class="cr-skill-tile-text">'
          + '<span class="cr-skill-name">' + escapeHtml(t.name) + '</span>'
          + '<span class="cr-skill-status ' + statusCls + '">' + escapeHtml(t.level) + '</span>'
          + '</div>'
          + '</div>';
      }).join('');
    }

    if (footerEl) {
      footerEl.innerHTML = d.tags.map(function (t) {
        return '<span class="mtag">' + escapeHtml(t) + '</span>';
      }).join('');
    }
    if (footerIdEl) {
      footerIdEl.textContent = (d.slotLabel || 'Deck Slot') + ' · ' + d.rarity + ' Tier';
    }

    var provenWrap = document.getElementById('sProvenWrap');
    var provenChips = document.getElementById('sProvenChips');
    if (provenWrap && provenChips) {
      var validProjs = (d.projects || []).map(function (pid) {
        return findProjectById(pid);
      }).filter(Boolean);

      if (validProjs.length > 0) {
        var battleIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/></svg>';
        provenChips.innerHTML = validProjs.map(function (proj, idx) {
          var spanCls = (validProjs.length % 2 === 1 && idx === validProjs.length - 1) ? ' cr-pill-span2' : '';
          return '<button type="button" class="cr-pill-btn cr-pill-blue' + spanCls + '" onclick="openProjectFromSkill(\'' + proj.id + '\')">'
            + battleIcon
            + '<span>' + escapeHtml(proj.title) + '</span>'
            + '</button>';
        }).join('');
        provenWrap.hidden = false;
      } else {
        provenChips.innerHTML = '';
        provenWrap.hidden = true;
      }
    }

    if (bodyEl) bodyEl.scrollTop = 0;

    document.getElementById('skillOverlay').classList.add('open');
    setBodyLock();
    setTimeout(fitModalHeaders, 40);
  }, 90);
}
function closeSkill() {
  document.getElementById('skillOverlay').classList.remove('open');
  setBodyLock();
}
function closeSkillBg(e) {
  if (e.target === document.getElementById('skillOverlay')) closeSkill();
}

function openProjectFromSkill(projectId) {
  closeSkill();
  setTimeout(function () {
    openProject(projectId);
  }, 150);
}

/* ── BATTLE LOG PROJECT RENDERING, FILTERS & MODAL ──────── */
var currentProjectFilter = 'main';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function findProjectById(id) {
  for (var i = 0; i < PROJECTS.length; i++) {
    if (PROJECTS[i].id === id) return PROJECTS[i];
  }
  return null;
}

function buildCrownsMarkup(crowns, crownLabel) {
  if (!crowns) {
    return '<span class="blueprint-badge">' + escapeHtml(crownLabel || 'BLUEPRINT') + '</span>';
  }
  var html = '';
  for (var i = 0; i < 3; i++) {
    var cls = i < crowns ? 'crown-img' : 'crown-img off';
    html += '<img class="' + cls + '" src="images/icon-crown.webp" alt="" loading="lazy" decoding="async"/>';
  }
  html += '<span class="crown-label">' + escapeHtml(crownLabel) + '</span>';
  return html;
}

function updateFilterCounts() {
  var counts = { main: 0, prototype: 0, concept: 0, all: PROJECTS.length };
  PROJECTS.forEach(function (p) {
    if (counts[p.category] !== undefined) counts[p.category] += 1;
  });
  Object.keys(counts).forEach(function (key) {
    var el = document.getElementById('count-' + key);
    if (el) el.textContent = counts[key];
  });
}

var projectStripCtrl = null;

function renderProjects(filter) {
  var grid = document.getElementById('projectsGrid');
  if (!grid) return;

  currentProjectFilter = filter || 'main';
  var list = currentProjectFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(function (p) { return p.category === currentProjectFilter; });

  grid.innerHTML = list.map(function (p, idx) {
    var iconSvg = PROJECT_ICONS[p.id] || PROJECT_ICONS.icarus;
    var tagsHtml = p.tags.map(function (t) {
      return '<span class="tag">' + escapeHtml(t) + '</span>';
    }).join('');
    var repoHtml = p.repoUrl
      ? '<a class="project-repo-link" href="' + escapeHtml(p.repoUrl) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" aria-label="View ' + escapeHtml(p.title) + ' on GitHub">GitHub &#8599;</a>'
      : '';

    return ''
      + '<article class="project-card" role="button" tabindex="0" style="animation-delay:' + (idx * 55) + 'ms" '
      + 'onclick="openProject(\'' + p.id + '\')" '
      + 'onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openProject(\'' + p.id + '\');}">'
      + '  <div class="project-header">'
      + '    <div class="project-head-top">'
      + '      <div class="project-icon-badge" aria-hidden="true">' + iconSvg + '</div>'
      + '      <span class="status-pill status-' + escapeHtml(p.statusType) + '">' + escapeHtml(p.status) + '</span>'
      + '    </div>'
      + '    <div class="project-title-col">'
      + '      <div class="project-name">' + escapeHtml(p.title) + '</div>'
      + '      <div class="project-type">' + escapeHtml(p.subtitle) + '</div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="project-body">'
      + '    <p class="project-desc">' + escapeHtml(p.summary) + '</p>'
      + '    <div class="project-tags">' + tagsHtml + '</div>'
      + '  </div>'
      + '  <div class="crown-row">'
      + '    <div class="crown-rating">' + buildCrownsMarkup(p.crowns, p.crownLabel) + '</div>'
      + '    <div class="project-actions">'
      +        repoHtml
      + '      <button type="button" class="project-details-btn" onclick="event.stopPropagation();openProject(\'' + p.id + '\')">Details</button>'
      + '    </div>'
      + '  </div>'
      + '</article>';
  }).join('');
  if (projectStripCtrl) projectStripCtrl.refresh();
}

function filterProjects(filter, btn) {
  var buttons = document.querySelectorAll('.battle-filter-btn');
  buttons.forEach(function (b) {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  if (btn) {
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
  }
  renderProjects(filter);
}

function openProject(id) {
  var p = findProjectById(id);
  var overlay = document.getElementById('projectOverlay');
  if (!p || !overlay) return;

  var bodyEl = document.getElementById('projectBody');
  document.getElementById('pHeaderTitle').textContent = p.title;
  document.getElementById('pIcon').innerHTML = PROJECT_ICONS[p.id] || PROJECT_ICONS.icarus;
  document.getElementById('pTitle').textContent = p.title;
  document.getElementById('pSubtitle').textContent = p.subtitle;

  var statusEl = document.getElementById('pStatus');
  var statusCls = p.statusType === 'active' ? 'is-green' : (p.statusType === 'concept' ? 'is-blue' : 'is-amber');
  statusEl.textContent = p.status;
  statusEl.className = 'cr-project-status-pill ' + statusCls;

  document.getElementById('pCrowns').innerHTML = '<div class="cr-crown-badge">' + buildCrownsMarkup(p.crowns, p.crownLabel) + '</div>';
  document.getElementById('pDesc').textContent = p.summary;

  document.getElementById('pHighlights').innerHTML = p.highlights.map(function (h, idx) {
    var num = idx + 1 < 10 ? '0' + (idx + 1) : String(idx + 1);
    return '<div class="cr-project-highlight">'
      + '<span class="cr-highlight-num">' + num + '</span>'
      + '<span class="cr-highlight-text">' + escapeHtml(h) + '</span>'
      + '</div>';
  }).join('');

  document.getElementById('pTags').innerHTML = p.tags.map(function (t) {
    return '<span class="mtag">' + escapeHtml(t) + '</span>';
  }).join('');

  var ctas = [];
  if (p.repoUrl) {
    ctas.push({
      href: p.repoUrl,
      targetBlank: true,
      cls: 'cr-pill-blue',
      label: 'View on GitHub &#8599;',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"/></svg>'
    });
  }
  if (p.articleUrl) {
    ctas.push({
      href: p.articleUrl,
      targetBlank: false,
      cls: 'cr-pill-green',
      label: 'Read Case Study &rarr;',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>'
    });
  }

  var footer = document.getElementById('pFooter');
  if (ctas.length > 0) {
    footer.innerHTML = ctas.map(function (c) {
      var spanCls = ctas.length === 1 ? ' cr-pill-span2' : '';
      var attrs = c.targetBlank ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + escapeHtml(c.href) + '"' + attrs + ' class="cr-pill-btn ' + c.cls + spanCls + '">'
        + c.icon + '<span>' + c.label + '</span></a>';
    }).join('');
  } else {
    var badgeLabel = p.category === 'concept'
      ? 'Concept Blueprint'
      : (p.category === 'prototype' ? 'Prototype Direction' : 'Local / Private Build');
    footer.innerHTML = '<span class="cr-pill-btn cr-pill-grey cr-pill-static cr-pill-span2"><span>' + escapeHtml(badgeLabel) + '</span></span>';
  }

  var footerId = document.getElementById('pFooterId');
  if (footerId) {
    footerId.textContent = 'Battle Log · ' + (p.crownLabel || 'PROJECT') + ' · ' + p.status;
  }
  if (bodyEl) bodyEl.scrollTop = 0;

  overlay.classList.add('open');
  setBodyLock();
  setTimeout(fitModalHeaders, 40);
}

function closeProject() {
  var overlay = document.getElementById('projectOverlay');
  if (overlay) overlay.classList.remove('open');
  setBodyLock();
}

function closeProjectBg(e) {
  if (e.target === document.getElementById('projectOverlay')) closeProject();
}

/* ── BATTLE DECK STATS, SLOT SWITCHER, COPY & TOAST ─────── */
function getDeckAvgElixir() {
  if (!SKILLS.length) return '0.0';
  var sum = SKILLS.reduce(function (acc, s) { return acc + (s.tools ? s.tools.length : (s.elixir || 0)); }, 0);
  return (sum / SKILLS.length).toFixed(1);
}

function selectDeckSlot(slotNum, btn) {
  if (slotNum === 1) {
    showDeckToast('Main Battle Deck Active (8/8 Cards)');
  } else {
    showDeckToast('Primary Skills Loaded in Deck Slot 1');
  }
  if (btn) {
    btn.style.transform = 'scale(0.92)';
    setTimeout(function () {
      btn.style.transform = '';
    }, 150);
  }
}

function getDeckSummaryText() {
  var avg = getDeckAvgElixir();
  var lines = [
    '⚔️ SARDAR FARISS HASAN — 8-CARD BATTLE DECK (Avg. Elixir ' + avg + ')',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'
  ];
  SKILLS.forEach(function (s) {
    var items = s.tools.map(function (t) { return t.name; }).join(', ');
    var cost = s.tools ? s.tools.length : (s.elixir || 0);
    lines.push('✦ ' + s.name + ' [' + s.rarity + '] (' + cost + ' Elixir): ' + items);
  });
  lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('Total: ' + SKILLS.length + '/8 Skill Cards Equipped');
  return lines.join('\n');
}

function copyDeckSummary(btn) {
  var summary = getDeckSummaryText();

  // Instant tactile feedback
  showDeckToast('8-Card Deck Copied to Clipboard!');
  if (btn) {
    btn.style.filter = 'brightness(1.25)';
    btn.style.transform = 'translateY(2px)';
    setTimeout(function () {
      btn.style.filter = '';
      btn.style.transform = '';
    }, 280);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summary).catch(function () {
      fallbackCopyText(summary);
    });
  } else {
    fallbackCopyText(summary);
  }
}

function fallbackCopyText(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  ta.style.top = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    // Clipboard fallback
  }
  document.body.removeChild(ta);
}

var deckToastTimer = null;
function showDeckToast(msg) {
  var toast = document.getElementById('deckToast');
  var msgEl = document.getElementById('deckToastMsg');
  if (!toast) return;
  if (msg && msgEl) msgEl.textContent = msg;

  toast.classList.add('show');
  if (deckToastTimer) clearTimeout(deckToastTimer);
  deckToastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2600);
}

/* ── SKILL CARD 3D TILT & ENTRANCE INTERACTIONS ─────────── */
function initSkillCards() {
  // Sync per-card Elixir badges & dynamic average from SKILLS
  var elixirNodes = document.querySelectorAll('#skills .skill-card-image .elixir-num');
  elixirNodes.forEach(function (node, idx) {
    if (SKILLS[idx]) {
      var cost = SKILLS[idx].tools ? SKILLS[idx].tools.length : SKILLS[idx].elixir;
      SKILLS[idx].elixir = cost;
      node.textContent = cost;
    }
  });

  var avgEl = document.getElementById('avgElixirVal');
  if (avgEl) avgEl.textContent = getDeckAvgElixir();

  // Initialize Battle Log filter counts & default "main" projects grid
  updateFilterCounts();
  renderProjects('main');

  var grid = document.querySelector('#skills .cards-grid');
  var cards = document.querySelectorAll('#skills .skill-card-image');
  if (!grid || !cards.length) return;

  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Staggered "Deal the Hand" Entrance */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    cards.forEach(function (card) {
      card.classList.add('deal-enter');
    });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          cards.forEach(function (card, idx) {
            card.style.transitionDelay = (idx * 80) + 'ms';
            card.classList.remove('deal-enter');
            card.classList.add('dealt');
          });

          // Reset transition-delay so hover responds immediately
          setTimeout(function () {
            cards.forEach(function (card) {
              card.style.transitionDelay = '';
            });
          }, cards.length * 80 + 350);

          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(grid);
  } else {
    cards.forEach(function (card) {
      card.classList.add('dealt');
    });
  }

  /* 2. 3D Pointer Tilt & Specular Glare */
  if (canHover && !prefersReducedMotion) {
    cards.forEach(function (card) {
      var ticking = false;

      function updateTilt(e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var cx = rect.width / 2;
        var cy = rect.height / 2;

        // Bounded tilt angle (±11 deg)
        var rotateX = ((y - cy) / cy) * -11;
        var rotateY = ((x - cx) / cx) * 11;
        rotateX = Math.max(-12, Math.min(12, rotateX));
        rotateY = Math.max(-12, Math.min(12, rotateY));

        var px = ((x / rect.width) * 100).toFixed(1);
        var py = ((y / rect.height) * 100).toFixed(1);

        card.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-10px) scale(1.04)';
        card.style.setProperty('--mouse-x', px + '%');
        card.style.setProperty('--mouse-y', py + '%');
        card.style.setProperty('--glare-opacity', '1');
        ticking = false;
      }

      card.addEventListener('pointerenter', function () {
        grid.classList.add('has-active-card');
        cards.forEach(function (c) {
          if (c !== card) {
            c.classList.add('is-dimmed');
            var slot = c.closest('.deck-slot');
            if (slot) slot.classList.add('is-dimmed');
          }
        });
      });

      card.addEventListener('pointermove', function (e) {
        if (!ticking) {
          requestAnimationFrame(function () {
            updateTilt(e);
          });
          ticking = true;
        }
      });

      card.addEventListener('pointerleave', function () {
        grid.classList.remove('has-active-card');
        cards.forEach(function (c) {
          c.classList.remove('is-dimmed');
          var slot = c.closest('.deck-slot');
          if (slot) slot.classList.remove('is-dimmed');
        });
        card.style.transform = '';
        card.style.setProperty('--glare-opacity', '0');
      });
    });
  }
}

/* ── CHEST / CONTACT MODAL ───────────────────────────────── */
function openChest() {
  /* Flash gold light, then open contact popup */
  var flash = document.getElementById('chestFlash');
  if (flash) {
    flash.style.transition = 'opacity .08s';
    flash.style.opacity    = '1';
    setTimeout(function () {
      flash.style.transition = 'opacity .3s';
      flash.style.opacity    = '0';
    }, 130);
  }
  setTimeout(function () {
    var popup = document.getElementById('contactPopup');
    if (popup) {
      popup.classList.add('open');
      setBodyLock();
      setTimeout(fitModalHeaders, 40);
    }
  }, 190);
}
function closeContact() {
  document.getElementById('contactPopup').classList.remove('open');
  setBodyLock();
}
function closeContactBg(e) {
  if (e.target === document.getElementById('contactPopup')) closeContact();
}
function copyContactEmail(btn) {
  var email = 'farizsardar71@gmail.com';
  showDeckToast('Email Copied!');
  if (btn) {
    btn.style.filter = 'brightness(1.18)';
    setTimeout(function () {
      btn.style.filter = '';
    }, 240);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).catch(function () {
      fallbackCopyText(email);
    });
  } else {
    fallbackCopyText(email);
  }
}

/* ── RESUME DOSSIER MODAL ────────────────────────────────── */
function openResume() {
  closeNavDrawer();
  var overlay = document.getElementById('resumeOverlay');
  var bodyEl = document.getElementById('resumeBody');
  if (!overlay) return;
  if (bodyEl) bodyEl.scrollTop = 0;
  overlay.classList.add('open');
  setBodyLock();
  setTimeout(fitModalHeaders, 40);
}
function closeResume() {
  var overlay = document.getElementById('resumeOverlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  setBodyLock();
}
function closeResumeBg(e) {
  if (e.target === document.getElementById('resumeOverlay')) closeResume();
}
function openResumeFromProfile() {
  closeProfile();
  setTimeout(function () {
    openResume();
  }, 140);
}
function onResumeDownload() {
  showDeckToast('Resume Downloading!');
}

/* ── CERTIFICATE LIGHTBOX & SCROLL JUMP ────────────────── */
var CERTS = [
  {
    headerTitle: 'INTERNSHIP CERTIFICATE',
    badge: '2 MONTHS',
    footerNote: 'Verified Credential · Royal Consultants',
    img: 'images/cert-royal-internship.webp',
    alt: 'Royal Consultants Internship Certificate — Sardar Fariss Hasan',
    platform: 'Royal Consultants • Durar Masagh Group',
    title: 'UI/UX & Graphic Design Internship',
    meta: [
      { label: 'Duration:', value: 'May 10 – Jul 10, 2026' },
      { label: 'Issued:', value: 'Jul 10, 2026' },
      { label: 'Signatory:', value: 'Saddam Pasha, Branch Manager' }
    ]
  },
  {
    headerTitle: 'FIGMA UI UX ADVANCED',
    badge: '16 HRS',
    footerNote: 'Verified Credential · Udemy',
    img: 'images/cert-figma-uiux.webp',
    alt: 'Figma UI UX Design Advanced Certificate',
    platform: 'Udemy',
    title: 'Figma UI UX Design Advanced',
    meta: [
      { label: 'By:', value: 'Daniel Walter Scott' },
      { label: 'Date:', value: 'Feb. 14, 2026' },
      { label: 'Length:', value: '16 hrs' }
    ]
  },
  {
    headerTitle: 'CLOUD SECURITY PRINCIPLES',
    badge: 'VERIFIED',
    footerNote: 'Verified Credential · Google Cloud',
    img: 'images/cert-google-cloud.webp',
    alt: 'Intro to Security Principles in Cloud Computing Certificate',
    platform: 'Coursera • Google Cloud',
    title: 'Intro to Security Principles in Cloud Computing',
    meta: [
      { label: 'Date:', value: 'Jan. 15, 2026' },
      { label: 'ID:', value: 'I5239PEHL7U1' }
    ]
  },
  {
    headerTitle: 'META FRONT-END DEVELOPER',
    badge: '9 COURSES',
    footerNote: 'Verified Credential · Meta',
    img: 'images/cert-meta-frontend.webp',
    alt: 'Meta Front-End Developer Certificate',
    platform: 'Coursera • Meta',
    title: 'Meta Front-End Developer',
    meta: [
      { label: 'Courses:', value: '9 — React, HTML/CSS, JS' },
      { label: 'Date:', value: 'Dec. 25, 2025' }
    ]
  },
  {
    headerTitle: 'CYBERSECURITY FOUNDATIONS',
    badge: 'VERIFIED',
    footerNote: 'Verified Credential · Google',
    img: 'images/cert-google-cyber.webp',
    alt: 'Foundations of Cybersecurity Certificate',
    platform: 'Coursera • Google',
    title: 'Foundations of Cybersecurity',
    meta: [
      { label: 'Date:', value: 'Nov. 2, 2025' },
      { label: 'ID:', value: 'N3ZIZN8OLOGJ' }
    ]
  }
];

function openCertLightbox(index) {
  var cert = CERTS[index];
  var overlay = document.getElementById('certLightbox');
  if (!cert || !overlay) return;

  var headerTitle = document.getElementById('clHeaderTitle');
  var imgEl = document.getElementById('clImg');
  var platformEl = document.getElementById('clPlatform');
  var titleEl = document.getElementById('clTitle');
  var badgeEl = document.getElementById('clBadge');
  var metaEl = document.getElementById('clMeta');
  var fullLinkEl = document.getElementById('clFullLink');
  var footerIdEl = document.getElementById('clFooterId');
  var bodyEl = document.getElementById('certLbBody');

  if (headerTitle) headerTitle.textContent = cert.headerTitle;
  if (imgEl) {
    imgEl.src = cert.img;
    imgEl.alt = cert.alt;
  }
  if (platformEl) platformEl.textContent = cert.platform;
  if (titleEl) titleEl.textContent = cert.title;
  if (badgeEl) badgeEl.textContent = cert.badge || 'VERIFIED';

  if (metaEl) {
    var metaList = cert.meta || [];
    metaEl.className = 'cr-cert-meta-grid ' + (metaList.length >= 3 ? 'has-3' : 'has-2');
    metaEl.innerHTML = metaList.map(function (item, idx) {
      var pillCls = idx === 0 ? 'cr-pill-green' : 'cr-pill-blue';
      var spanCls = (metaList.length === 3 && idx === 2) ? ' cr-cert-span-mobile' : '';
      var cleanLbl = String(item.label || '').replace(/:$/, '');
      return '<div class="cr-settings-cell' + spanCls + '">'
        + '<span class="cr-settings-label">' + escapeHtml(cleanLbl) + '</span>'
        + '<span class="cr-pill-btn ' + pillCls + ' cr-pill-static cr-cert-pill-wrap"><span>' + escapeHtml(item.value) + '</span></span>'
        + '</div>';
    }).join('');
  }

  if (fullLinkEl) {
    fullLinkEl.href = cert.img || '#';
  }
  if (footerIdEl) {
    footerIdEl.textContent = cert.footerNote || ('Verified Credential · ' + cert.platform);
  }

  if (bodyEl) bodyEl.scrollTop = 0;

  overlay.classList.add('open');
  setBodyLock();
  setTimeout(fitModalHeaders, 40);
}

function closeCertLightbox() {
  var overlay = document.getElementById('certLightbox');
  if (!overlay) return;
  overlay.classList.remove('open');
  setBodyLock();
}

function closeCertLightboxBg(e) {
  if (e.target === document.getElementById('certLightbox')) closeCertLightbox();
}

var certHighlightTimer = null;
function scrollToCertificate(cardId) {
  var target = document.getElementById(cardId || 'certRoyalCard');
  if (!target) return;

  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.remove('cert-highlight');
  void target.offsetWidth;
  target.classList.add('cert-highlight');

  if (certHighlightTimer) clearTimeout(certHighlightTimer);
  certHighlightTimer = setTimeout(function () {
    target.classList.remove('cert-highlight');
  }, 2200);
}

/* ── ACTIVE SECTION OBSERVER FOR NAV DRAWER ───────────────── */
function initActiveNavObserver() {
  var navLinks = document.querySelectorAll('#navDrawer .nav-link-row[data-section]');
  if (!navLinks.length) return;

  var sectionIds = Array.prototype.map.call(navLinks, function (link) {
    return link.getAttribute('data-section');
  });

  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-section') === id);
    });
  }

  function updateFromScroll() {
    var navH = 95;
    var activeId = sectionIds[0];
    if (window.scrollY < 160) {
      setActiveSection('');
      return;
    }
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var top = el.getBoundingClientRect().top;
      if (top <= navH + 140) activeId = id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = sectionIds[sectionIds.length - 1];
    }
    setActiveSection(activeId);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function () {
      updateFromScroll();
    }, { rootMargin: '-18% 0px -45% 0px', threshold: [0, 0.1, 0.5] });

    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  window.addEventListener('scroll', updateFromScroll, { passive: true });
  updateFromScroll();
}

/* ── BLOG 9-ARTICLE DATA & INFINITE 3-CARD SLIDESHOW ────────── */
var BLOG_ARTICLES = [
  {
    href: 'blog/icarus-structured-rag.html',
    category: 'AI Engineering · RAG',
    readTime: '6 min read',
    bannerClass: 'blog-banner-rag',
    title: 'Why I Kept Structured RAG Off by Default in ICARUS 2.0',
    excerpt: 'Building a hybrid BM25 + OCR study engine—and what 117 regression tests, paired statistical audits, and blinded human reviews taught me about honest ML evaluation.',
    stack: ['FastAPI', 'Hybrid BM25', 'pypdfium2 & OCR'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><rect x="12" y="16" width="32" height="44" rx="5" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.5"/><line x1="19" y1="28" x2="37" y2="28" stroke="#e9d5ff" stroke-width="2.5" stroke-linecap="round"/><line x1="19" y1="37" x2="35" y2="37" stroke="#a855f7" stroke-width="2.5" stroke-linecap="round"/><line x1="19" y1="46" x2="31" y2="46" stroke="#a855f7" stroke-width="2.5" stroke-linecap="round"/><path d="M46 38h18m0 0-5-5m5 5-5 5" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="88" cy="38" r="21" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><path d="M80 38l5 5 11-11" stroke="#4ade80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="26" y="70" width="68" height="14" rx="7" fill="#0f172a" stroke="#c084fc" stroke-width="1.8"/><circle cx="38" cy="77" r="3" fill="#fde047"/><line x1="46" y1="77" x2="82" y2="77" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/></svg>'
  },
  {
    href: 'blog/lam-isolation-forest.html',
    category: 'ML Cybersecurity',
    readTime: '5 min read',
    bannerClass: 'blog-banner-sec',
    title: 'Beyond Static Rules: Training LAM on 112,131 Login Events',
    excerpt: 'How I engineered 20 behavioral features and swept ~138 Isolation Forest hyperparameter configurations across random, user-level, and temporal splits.',
    stack: ['Scikit-learn', 'Isolation Forest', 'Security ML'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><path d="M60 12 92 24v22c0 20-13.5 34.5-32 40-18.5-5.5-32-20-32-40V24l32-12Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><circle cx="48" cy="42" r="3.5" fill="#4ade80"/><circle cx="62" cy="36" r="3.5" fill="#4ade80"/><circle cx="58" cy="52" r="3.5" fill="#4ade80"/><circle cx="74" cy="46" r="4.5" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/><path d="M36 62c8-8 16-6 24-10 8-4 14-14 22-8" stroke="#60a5fa" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/><circle cx="74" cy="46" r="10" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/></svg>'
  },
  {
    href: 'blog/altiora-student-first-ml.html',
    category: 'AI & ML · EdTech',
    readTime: '5 min read',
    bannerClass: 'blog-banner-rag',
    title: 'Guiding Without Dictating: Student-First Thinking Behind ALTIORA',
    excerpt: 'Why academic recommendation systems should illuminate career pathways instead of locking students into boxes—shaped by my own Commerce-to-BCA pivot.',
    stack: ['Decision Support', 'Python ML', 'Student-First UX'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><circle cx="60" cy="46" r="26" fill="#0f172a" stroke="#fde047" stroke-width="2.4"/><polygon points="73,33 64,53 45,61 54,41" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/><circle cx="60" cy="46" r="4" fill="#fde047"/><path d="M60 14v8M60 70v8M28 46h8M84 46h8" stroke="#c084fc" stroke-width="2.2" stroke-linecap="round"/></svg>'
  },
  {
    href: 'blog/durar-ai-docker-aws.html',
    category: 'Internship & Cloud',
    readTime: '5 min read',
    bannerClass: 'blog-banner-cloud',
    title: 'From Figma to AWS EC2: Shipping Durar AI in Docker',
    excerpt: 'Taking an enterprise AI platform from UI/UX rebranding and auth customization through GitHub version control, Docker containerization, AWS EC2, and cPanel SSL.',
    stack: ['Docker', 'AWS EC2', 'cPanel & SSL'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><rect x="18" y="34" width="36" height="30" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.3"/><rect x="26" y="42" width="8" height="8" rx="1.5" fill="#60a5fa"/><rect x="38" y="42" width="8" height="8" rx="1.5" fill="#60a5fa"/><path d="M58 49h18" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/><path d="M78 58h20a10 10 0 0 0 1.5-19.9 14 14 0 0 0-27-3.4A11 11 0 0 0 78 58Z" fill="#0f172a" stroke="#fde047" stroke-width="2.3"/></svg>'
  },
  {
    href: 'blog/dmcc-rbac-dashboards.html',
    category: 'Internship & UI/UX',
    readTime: '5 min read',
    bannerClass: 'blog-banner-uiux',
    title: 'Designing 3-Tier Role-Based Dashboards for Enterprise Rentals',
    excerpt: 'How mapping contracting and fleet workflows led to clean Administrator, Client, and Supplier portals for the DMCC Contracting & Rental Management System.',
    stack: ['RBAC Dashboards', 'Figma', 'Workflow UX'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><rect x="39" y="14" width="42" height="22" rx="6" fill="#0f172a" stroke="#fde047" stroke-width="2.2"/><path d="M60 36v12m0 0H31v10m29-10h29v10" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round"/><rect x="14" y="58" width="34" height="22" rx="6" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/><rect x="72" y="58" width="34" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/></svg>'
  },
  {
    href: 'blog/royal-consultants-first-dev.html',
    category: 'Internship & Web',
    readTime: '6 min read',
    bannerClass: 'blog-banner-cloud',
    title: 'First Developer on a Live Corporate Platform: Royal Consultants',
    excerpt: 'Building a commercial web platform on Base44 with Google Auth, OTP verification, a real-time Project Tracker, Admin CMS, and lessons from a 20-year corporate rebrand.',
    stack: ['Base44', 'Google Auth & OTP', 'Admin CMS'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><rect x="18" y="18" width="84" height="60" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="2.3"/><line x1="18" y1="34" x2="102" y2="34" stroke="#60a5fa" stroke-width="2"/><circle cx="30" cy="26" r="2.8" fill="#ef4444"/><circle cx="40" cy="26" r="2.8" fill="#fde047"/><circle cx="50" cy="26" r="2.8" fill="#4ade80"/><rect x="28" y="44" width="28" height="24" rx="5" fill="#172554" stroke="#fde047" stroke-width="1.8"/><line x1="64" y1="48" x2="90" y2="48" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="58" x2="84" y2="58" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/></svg>'
  },
  {
    href: 'blog/nomad-bella-desktop-ai.html',
    category: 'AI Agents · Systems',
    readTime: '6 min read',
    bannerClass: 'blog-banner-agent',
    title: 'Persistent Memory & Safe OS Control: Designing Nomad & Bella',
    excerpt: 'Inside a 4-layer SQLite + FTS5 companion memory architecture and the safety-gated state machines powering voice-driven Windows automation.',
    stack: ['SQLite + FTS5', 'Event Bus', 'State Machines'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><ellipse cx="36" cy="28" rx="18" ry="7" fill="#0f172a" stroke="#34d399" stroke-width="2.2"/><path d="M18 28v26c0 3.9 8.1 7 18 7s18-3.1 18-7V28" fill="#0f172a" stroke="#34d399" stroke-width="2.2"/><path d="M18 41c0 3.9 8.1 7 18 7s18-3.1 18-7" stroke="#34d399" stroke-width="1.8"/><path d="M56 44h18" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><rect x="74" y="22" width="32" height="44" rx="7" fill="#0f172a" stroke="#fde047" stroke-width="2.2"/><path d="M90 32v12m-5-6h10" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/><rect x="81" y="51" width="18" height="7" rx="3.5" fill="#16a34a"/></svg>'
  },
  {
    href: 'blog/motionmouse-android-adb.html',
    category: 'Systems & Android',
    readTime: '4 min read',
    bannerClass: 'blog-banner-agent',
    title: 'Phone as a PC Controller: Streaming Android Sensors Over ADB',
    excerpt: 'Bridging Android Studio (Java), real-time motion telemetry, ADB logcat streaming, and Python desktop automation—and the bugs that taught me the most.',
    stack: ['Android Java', 'ADB Logcat', 'Python'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><rect x="20" y="18" width="26" height="58" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="2.3"/><circle cx="33" cy="67" r="2.5" fill="#fde047"/><path d="M50 47h22m0 0-5-5m5 5-5 5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="76" y="26" width="28" height="40" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2.3"/><path d="M84 40h12m-12 9h8" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/></svg>'
  },
  {
    href: 'blog/panacea-plane-runner-prototypes.html',
    category: 'Prototypes & CV',
    readTime: '5 min read',
    bannerClass: 'blog-banner-proto',
    title: 'Learning by Prototyping: From ResNet-50 Mobile CV to a Godot Runner',
    excerpt: 'What two completely different prototypes—Panacea ("Snap, Spot, Stop") with TFLite and a Godot 2D plane runner—taught me about scoping, inference, and game loops.',
    stack: ['ResNet-50 / TFLite', 'Godot Engine', '2D Loops'],
    svg: '<svg viewBox="0 0 120 96" fill="none"><circle cx="38" cy="48" r="20" fill="#0f172a" stroke="#f472b6" stroke-width="2.3"/><circle cx="38" cy="48" r="8" fill="#1e1b4b" stroke="#38bdf8" stroke-width="2"/><polygon points="74,40 104,28 92,58 84,48" fill="#0f172a" stroke="#fde047" stroke-width="2.3"/></svg>'
  }
];

function buildBlogCardHtml(a, isClone) {
  var stackHtml = a.stack.map(function (tag) {
    return '<span class="blog-stack-chip">' + escapeHtml(tag) + '</span>';
  }).join('');
  var cloneAttrs = isClone ? ' aria-hidden="true"' : '';
  var linkAttrs = isClone ? ' tabindex="-1" aria-hidden="true"' : '';
  return ''
    + '<article class="blog-card blog-slide-card"' + cloneAttrs + '>'
    + '  <div class="blog-banner ' + escapeHtml(a.bannerClass) + '">'
    + '    <div class="blog-banner-grid" aria-hidden="true"></div>'
    + '    <div class="blog-banner-top">'
    + '      <span class="blog-cat-pill">' + escapeHtml(a.category) + '</span>'
    + '      <span class="blog-read-time">' + escapeHtml(a.readTime) + '</span>'
    + '    </div>'
    + '    <div class="blog-banner-art" aria-hidden="true">' + a.svg + '</div>'
    + '  </div>'
    + '  <div class="blog-body">'
    + '    <h3 class="blog-title">' + escapeHtml(a.title) + '</h3>'
    + '    <p class="blog-excerpt">' + escapeHtml(a.excerpt) + '</p>'
    + '    <div class="blog-stack-row">' + stackHtml + '</div>'
    + '    <a href="' + escapeHtml(a.href) + '" class="blog-read-btn" draggable="false"' + linkAttrs + '>Read Article &rarr;</a>'
    + '  </div>'
    + '</article>';
}

function getBlogLoopWidth(track, viewport) {
  var card = track.querySelector('.blog-slide-card');
  if (!card) return 0;
  var vpStyle = window.getComputedStyle(viewport);
  var gap = parseFloat(vpStyle.getPropertyValue('--blog-gap')) || 20;
  return (card.getBoundingClientRect().width + gap) * BLOG_ARTICLES.length;
}

function wrapStripOffset(val, loopWidth) {
  if (loopWidth <= 0) return 0;
  return ((val % loopWidth) + loopWidth) % loopWidth;
}

/**
 * Reusable seamless horizontal auto-sliding strip with pointer/touch drag,
 * optional mobile-only media query binding, and click-vs-drag suppression.
 */
function initAutoStrip(container, options) {
  var opts = options || {};
  var mode = opts.mode || 'scroll';
  var track = opts.track || container;
  var shell = opts.shell || container;
  var speed = typeof opts.speed === 'number' ? opts.speed : 34;
  var resumeDelay = typeof opts.resumeDelay === 'number' ? opts.resumeDelay : 1000;
  var mobileQuery = opts.mobileQuery || null;
  var ignoreDragSelector = opts.ignoreDragSelector || '';
  var hoverPauseSelector = opts.hoverPauseSelector || '';
  var getCustomLoopWidth = typeof opts.getLoopWidth === 'function' ? opts.getLoopWidth : null;
  if (!container || !track) return null;

  var mq = mobileQuery ? window.matchMedia(mobileQuery) : null;
  var reduceMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = {
    isActive: false,
    offset: 0,
    velocity: 0,
    isPointerDown: false,
    isDragging: false,
    isTouching: false,
    activePointerId: null,
    startX: 0,
    startY: 0,
    movedDist: 0,
    lastClientX: 0,
    lastMoveTime: 0,
    resumeAt: 0,
    suppressClickUntil: 0,
    isHoveringPause: false,
    isInView: !('IntersectionObserver' in window),
    lastAppliedScroll: 0,
    rafId: null,
    prevTime: performance.now()
  };

  function cleanupClones() {
    if (mode !== 'scroll') return;
    Array.from(container.children).forEach(function (child) {
      if (child.classList && child.classList.contains('is-loop-clone')) {
        child.remove();
      }
    });
  }

  function mountClones() {
    if (mode !== 'scroll') return;
    cleanupClones();
    var origItems = Array.from(container.children);
    if (origItems.length < 1) return;
    var copies = origItems.length <= 2 ? 2 : 1;
    var frag = document.createDocumentFragment();
    for (var c = 0; c < copies; c++) {
      origItems.forEach(function (node) {
        var clone = node.cloneNode(true);
        clone.classList.add('is-loop-clone');
        clone.setAttribute('aria-hidden', 'true');
        clone.removeAttribute('id');
        clone.tabIndex = -1;
        clone.style.animationDelay = '0ms';
        clone.querySelectorAll('a, button, [tabindex], [id]').forEach(function (inner) {
          inner.setAttribute('tabindex', '-1');
          inner.removeAttribute('id');
        });
        frag.appendChild(clone);
      });
    }
    container.appendChild(frag);
  }

  function getLoopWidth() {
    if (getCustomLoopWidth) return getCustomLoopWidth(track, container);
    var firstOrig = container.children[0];
    var firstClone = container.querySelector('.is-loop-clone');
    if (!firstOrig || !firstClone) return 0;
    return Math.max(0, firstClone.getBoundingClientRect().left - firstOrig.getBoundingClientRect().left);
  }

  function applyOffset(loopWidth) {
    state.offset = wrapStripOffset(state.offset, loopWidth);
    if (mode === 'transform') {
      track.style.transform = 'translate3d(' + (-state.offset).toFixed(2) + 'px, 0, 0)';
    } else {
      container.scrollLeft = state.offset;
      state.lastAppliedScroll = container.scrollLeft;
    }
  }

  function tick(now) {
    if (!state.isActive) return;
    var dt = Math.min(0.05, Math.max(0, (now - state.prevTime) / 1000));
    state.prevTime = now;

    var loopWidth = getLoopWidth();
    if (loopWidth > 0 && !state.isDragging && !state.isTouching) {
      if (mode === 'scroll' && Math.abs(container.scrollLeft - state.lastAppliedScroll) > 2) {
        state.offset = wrapStripOffset(container.scrollLeft, loopWidth);
        state.lastAppliedScroll = container.scrollLeft;
      }

      if (Math.abs(state.velocity) > 8) {
        state.offset += state.velocity * dt;
        state.velocity *= Math.exp(-5.0 * dt);
        applyOffset(loopWidth);
      } else {
        state.velocity = 0;
        var canAutoAdvance = !reduceMotionMq.matches
          && state.isInView
          && !state.isHoveringPause
          && now >= state.resumeAt
          && !document.hidden
          && document.body.style.overflow !== 'hidden';
        if (canAutoAdvance) {
          state.offset += speed * dt;
          applyOffset(loopWidth);
        }
      }
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (mq && !mq.matches) return;
    if (mode === 'scroll') {
      mountClones();
      container.scrollLeft = 0;
      state.lastAppliedScroll = 0;
    }
    state.offset = 0;
    state.velocity = 0;
    state.resumeAt = 0;
    state.isActive = true;
    state.prevTime = performance.now();
    if (!state.rafId) state.rafId = requestAnimationFrame(tick);
  }

  function stop() {
    state.isActive = false;
    state.isDragging = false;
    state.isPointerDown = false;
    state.isTouching = false;
    state.velocity = 0;
    state.activePointerId = null;
    container.classList.remove('is-dragging');
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (mode === 'scroll') {
      cleanupClones();
      container.scrollLeft = 0;
      state.lastAppliedScroll = 0;
    } else {
      track.style.transform = '';
    }
  }

  function refresh() {
    stop();
    if (!mq || mq.matches) start();
  }

  if (hoverPauseSelector) {
    container.addEventListener('mouseover', function (e) {
      if (e.target && e.target.closest(hoverPauseSelector)) state.isHoveringPause = true;
    });
    container.addEventListener('mouseout', function (e) {
      var fromBtn = e.target && e.target.closest(hoverPauseSelector);
      var toBtn = e.relatedTarget && e.relatedTarget.closest(hoverPauseSelector);
      if (fromBtn && !toBtn) state.isHoveringPause = false;
    });
    container.addEventListener('focusin', function (e) {
      if (e.target && e.target.closest(hoverPauseSelector)) state.isHoveringPause = true;
    });
    container.addEventListener('focusout', function (e) {
      var nextBtn = e.relatedTarget && e.relatedTarget.closest(hoverPauseSelector);
      if (!nextBtn) state.isHoveringPause = false;
    });
  }

  container.addEventListener('dragstart', function (e) {
    if (state.isActive) e.preventDefault();
  });

  container.addEventListener('pointerdown', function (e) {
    if (!state.isActive) return;
    if (ignoreDragSelector && e.target && e.target.closest(ignoreDragSelector)) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    state.activePointerId = e.pointerId;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.movedDist = 0;
    state.lastClientX = e.clientX;
    state.lastMoveTime = performance.now();
    state.velocity = 0;

    if (mode === 'scroll' && e.pointerType === 'touch') {
      state.isTouching = true;
      state.resumeAt = Infinity;
    } else {
      state.isPointerDown = true;
      if (mode === 'transform') {
        state.isDragging = true;
        container.classList.add('is-dragging');
        try { container.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }
  });

  container.addEventListener('pointermove', function (e) {
    if (!state.isActive || e.pointerId !== state.activePointerId) return;
    var now = performance.now();
    var dx = e.clientX - state.lastClientX;
    var dist = Math.max(Math.abs(e.clientX - state.startX), Math.abs(e.clientY - state.startY));
    state.movedDist = Math.max(state.movedDist, dist);

    if (state.isTouching) {
      state.resumeAt = now + resumeDelay;
      return;
    }
    if (!state.isPointerDown) return;

    if (!state.isDragging && Math.abs(e.clientX - state.startX) > 6) {
      state.isDragging = true;
      container.classList.add('is-dragging');
      try { container.setPointerCapture(e.pointerId); } catch (_) {}
    }

    if (state.isDragging) {
      var dtMove = Math.max(0.004, (now - state.lastMoveTime) / 1000);
      var loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        if (mode === 'scroll' && Math.abs(container.scrollLeft - state.lastAppliedScroll) > 2) {
          state.offset = container.scrollLeft;
        }
        state.offset -= dx;
        applyOffset(loopWidth);
        var instVel = Math.max(-2200, Math.min(2200, (-dx) / dtMove));
        state.velocity = state.velocity * 0.45 + instVel * 0.55;
      }
      state.lastClientX = e.clientX;
      state.lastMoveTime = now;
    }
  });

  function endPointer(e) {
    if (e && e.pointerId !== state.activePointerId) return;
    if (state.movedDist > 6) {
      state.suppressClickUntil = performance.now() + 280;
    }
    if (state.isDragging) {
      try { container.releasePointerCapture(state.activePointerId); } catch (_) {}
      container.classList.remove('is-dragging');
      state.resumeAt = performance.now() + resumeDelay;
    }
    if (state.isTouching) {
      state.resumeAt = performance.now() + resumeDelay;
    }
    state.isDragging = false;
    state.isPointerDown = false;
    state.isTouching = false;
    state.activePointerId = null;
  }

  container.addEventListener('pointerup', endPointer);
  container.addEventListener('pointercancel', endPointer);

  container.addEventListener('click', function (e) {
    if (state.isActive && performance.now() < state.suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  }, true);

  if (mode === 'scroll') {
    container.addEventListener('scroll', function () {
      if (!state.isActive || state.isDragging) return;
      if (Math.abs(container.scrollLeft - state.lastAppliedScroll) > 2) {
        var lw = getLoopWidth();
        state.offset = lw > 0 ? wrapStripOffset(container.scrollLeft, lw) : container.scrollLeft;
        state.lastAppliedScroll = container.scrollLeft;
        state.resumeAt = performance.now() + resumeDelay;
      }
    }, { passive: true });
  } else {
    container.addEventListener('wheel', function (e) {
      if (!state.isActive) return;
      var absX = Math.abs(e.deltaX);
      var absY = Math.abs(e.deltaY);
      if (absX > 2 || (e.shiftKey && absY > 0)) {
        e.preventDefault();
        var delta = absX > 0 ? e.deltaX : e.deltaY;
        var loopWidth = getLoopWidth();
        state.offset += delta;
        applyOffset(loopWidth);
        state.velocity = Math.max(-900, Math.min(900, delta * 12));
      }
    }, { passive: false });
  }

  if ('IntersectionObserver' in window && shell) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === shell) state.isInView = entry.isIntersecting;
      });
    }, { threshold: 0.08 });
    io.observe(shell);
  }

  if (mq) {
    var onMqChange = function () { refresh(); };
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
    else mq.addListener(onMqChange);
  }

  refresh();
  return { refresh: refresh, destroy: stop };
}

function initBlogSlideshow() {
  var shell = document.getElementById('blogCarouselShell');
  var viewport = document.getElementById('blogViewport');
  var track = document.getElementById('blogTrack');
  if (!shell || !viewport || !track) return;

  track.innerHTML = BLOG_ARTICLES.map(function (a) { return buildBlogCardHtml(a, false); }).join('')
    + BLOG_ARTICLES.map(function (a) { return buildBlogCardHtml(a, true); }).join('');

  initAutoStrip(viewport, {
    mode: 'transform',
    track: track,
    shell: shell,
    speed: 34,
    resumeDelay: 0,
    ignoreDragSelector: '.blog-read-btn',
    hoverPauseSelector: '.blog-read-btn',
    getLoopWidth: getBlogLoopWidth
  });
}

function initMobileStrips() {
  var certsGrid = document.querySelector('#certs .certs-grid');
  if (certsGrid) {
    initAutoStrip(certsGrid, {
      mode: 'scroll',
      mobileQuery: '(max-width: 768px)',
      speed: 34,
      resumeDelay: 1000
    });
  }

  var projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    projectStripCtrl = initAutoStrip(projectsGrid, {
      mode: 'scroll',
      mobileQuery: '(max-width: 768px)',
      speed: 34,
      resumeDelay: 1000
    });
  }
}

/* ── GLOBAL ESCAPE KEY ──────────────────────────────────── */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeNavDrawer();
    closeModal();
    closeSkill();
    closeProject();
    closeCertLightbox();
    closeProfile();
    closeContact();
    closeResume();
  }
});

/* ── BACKGROUND IMAGE (bg-arena-wall.webp) ──────────────────── */
/* Ensure it covers the viewport fully as a static backdrop */
var bg = document.getElementById('arenaBg');
if (bg) {
  bg.style.position        = 'absolute';
  bg.style.inset           = '0';
  bg.style.width           = '100%';
  bg.style.height          = '100%';
  bg.style.objectFit       = 'cover';
  bg.style.objectPosition  = 'center';
}

function initAllPortfolioUI() {
  initSkillCards();
  initActiveNavObserver();
  initBlogSlideshow();
  initMobileStrips();
}

fitModalHeaders();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllPortfolioUI);
} else {
  initAllPortfolioUI();
}
