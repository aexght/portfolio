/* ============================================================
   SARDAR FARISS HASAN — PORTFOLIO
   script.js  |  All interactive behaviour
   ============================================================ */

/* ── ARENA MODAL DATA (Trophy Road popups) ──────────────────
   3 stops: SMS School → SMS Pre-Uni → DR.NSAM College
   ─────────────────────────────────────────────────────────── */
var IMGS = ['images/school.png','images/puc.avif','images/clg.jpg']; // static arena images

var DATA = [
  {
    label: 'ARENA 1 — S.M.S ARENA',
    title: 'S.M.S English Medium School',
    sub:   'Primary & Secondary Education',
    stats: [{ v:'75%',  l:'Score' }, { v:'2022', l:'Year' }, { v:'SSLC', l:'Exam' }],
    desc:  'The Training Camp where every champion begins. Built core foundations of knowledge and discipline. Completed SSLC at S.M.S English Medium School.',
    tags:  ['Schooling', 'SSLC', 'Foundation', 'Science']
  },
  {
    label: 'ARENA 4 — GOBLIN STADIUM',
    title: 'S.M.S Pre-University College',
    sub:   'Pre-University Course (PUC) — Science',
    stats: [{ v:'88.5%', l:'Score' }, { v:'2022-2024', l:'Period' }, { v:'PUC', l:'Course' }],
    desc:  'Climbed into Goblin Stadium and sharpened skills across Physics, Chemistry, Maths and CS at S.M.S Pre-University College.',
    tags:  ['PUC', 'Physics', 'Chemistry', 'Maths']
  },
  {
    label: 'ARENA 9 — ROYAL ARENA',
    title: 'DR.NSAM First Grade College',
    sub:   'Bachelor of Computer Applications (BCA)',
    stats: [{ v:'9.35', l:'CGPA' }, { v:'2024-2027', l:'Period' }, { v:'BCA', l:'Degree' }],
    desc:  'Currently battling at the Royal Arena — mastering CS, full-stack dev, databases and AI at DR.NSAM First Grade College.',
    tags:  ['BCA', 'Computer Science', 'AI & ML', 'Active']
  }
];

/* ── SKILL DECK DATA ─────────────────────────────────────────
   6 cards: UI/UX, CAD, Web, Backend, App Dev, Languages
   Card images: card-mk.png, card-witch.png, card-bbd.png,
                card-hwiz.png, card-sk.png, card-mini.png
   ─────────────────────────────────────────────────────────── */
var SKILLS = [
  {
    name: 'UI/UX Tools', rarity: 'LEGENDARY',
    rColor: 'linear-gradient(90deg,#3b0764,#7c3aed,#c4b5fd,#7c3aed,#3b0764)', rText: '#e9d5ff',
    desc:  'Design spells that enchant every user interaction and bring interfaces to life.',
    tools: [
      { abbr:'Fig', name:'Figma',    level:'Expert'       },
      { abbr:'XD',  name:'Adobe XD', level:'Advanced'     },
      { abbr:'Cnv', name:'Canva',    level:'Expert'       }
    ],
    tags: ['Prototyping', 'Wireframing', 'UI Design', 'Design Systems']
  },
  {
    name: 'CAD & Design Tools', rarity: 'EPIC',
    rColor: 'linear-gradient(90deg,#4a1d96,#7c3aed,#4a1d96)', rText: '#a78bfa',
    desc:  'Precision engineering and 3D modelling builds that construct the impossible.',
    tools: [
      { abbr:'CAD', name:'AutoCAD',    level:'Advanced'     },
      { abbr:'360', name:'Fusion 360', level:'Intermediate' },
      { abbr:'3D',  name:'Blender',    level:'Intermediate' }
    ],
    tags: ['3D Modelling', 'CAD', 'Engineering', 'Rendering']
  },
  {
    name: 'Web Technologies', rarity: 'EPIC',
    rColor: 'linear-gradient(90deg,#4a1d96,#7c3aed,#4a1d96)', rText: '#a78bfa',
    desc:  'Frontline web warriors bridging beautiful design with powerful logic.',
    tools: [
      { abbr:'H5',  name:'HTML5',      level:'Expert'   },
      { abbr:'CSS', name:'CSS3',       level:'Expert'   },
      { abbr:'JS',  name:'JavaScript', level:'Advanced' },
      { abbr:'Re',  name:'React',      level:'Advanced' }
    ],
    tags: ['Frontend', 'Responsive', 'SPA', 'Animations']
  },
  {
    name: 'Backend & Database', rarity: 'HERO',
    rColor: 'linear-gradient(90deg,#92400e,#f59e0b,#fef3c7,#fbbf24,#fef3c7,#f59e0b,#92400e)', rText: '#fff',
    desc:  'Legendary defense layer that powers every application from the shadows.',
    tools: [
      { abbr:'Nd',  name:'Node.js',    level:'Advanced'     },
      { abbr:'PG',  name:'PostgreSQL', level:'Intermediate' },
      { abbr:'MG',  name:'MongoDB',    level:'Advanced'     },
      { abbr:'Rd',  name:'Redis',      level:'Intermediate' }
    ],
    tags: ['REST APIs', 'SQL', 'NoSQL', 'Server-side']
  },
  {
    name: 'App Development', rarity: 'CHAMPION',
    rColor: 'linear-gradient(90deg,#78350f,#f59e0b,#fde68a,#f59e0b,#78350f)', rText: '#fff',
    desc:  'Mobile siege machines deployed across iOS and Android platforms.',
    tools: [
      { abbr:'RN', name:'React Native', level:'Intermediate' },
      { abbr:'FL', name:'Flutter',      level:'Beginner'     }
    ],
    tags: ['Mobile', 'Cross-Platform', 'iOS', 'Android']
  },
  {
    name: 'Languages', rarity: 'RARE',
    rColor: 'linear-gradient(90deg,#92400e,#f97316,#92400e)', rText: '#fff',
    desc:  'Versatile troops ready to adapt and conquer any programming battlefield.',
    tools: [
      { abbr:'PY', name:'Python', level:'Advanced'     },
      { abbr:'JV', name:'Java',   level:'Intermediate' },
      { abbr:'C+', name:'C++',    level:'Intermediate' }
    ],
    tags: ['Scripting', 'OOP', 'Algorithms', 'AI/ML']
  }
];

var HEADER_FIT = [
  { id: 'mLabel', max: 34, min: 14 },
  { id: 'sHeaderTitle', max: 30, min: 12 },
  { id: 'cpTitle', max: 28, min: 14 }
];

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

/* Arena modal images are now static; no DOM-time extraction needed. */

/* ── ARENA MODAL ─────────────────────────────────────────── */
function openModal(i) {
  var d = DATA[i];
  document.getElementById('mLabel').textContent = d.label;
  document.getElementById('mImg').src           = IMGS[i] || '';
  document.getElementById('mTitle').textContent = d.title;
  document.getElementById('mSub').textContent   = d.sub;
  // Description removed per request
  // document.getElementById('mDesc').textContent  = d.desc;
  document.getElementById('mStats').innerHTML   = d.stats.map(function (s) {
    return '<div class="mstat"><span class="mstat-val">' + s.v + '</span><span class="mstat-lbl">' + s.l + '</span></div>';
  }).join('');
  document.getElementById('mFooter').innerHTML  = d.tags.map(function (t) {
    return '<span class="mtag">' + t + '</span>';
  }).join('');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(fitModalHeaders, 40);
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function closeBg(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

/* ── SKILL MODAL ─────────────────────────────────────────── */
function openSkill(i) {
  var d  = SKILLS[i];
  document.getElementById('sHeaderTitle').textContent = d.name;
  document.getElementById('sIcon').textContent  = d.name.slice(0, 2).toUpperCase();
  document.getElementById('sTitle').textContent = d.name;
  document.getElementById('sDesc').textContent  = d.desc;
  document.getElementById('sTools').innerHTML   = d.tools.map(function (t) {
    return '<div class="skill-tool">'
      + '<span class="skill-tool-icon">' + t.abbr + '</span>'
      + '<span class="skill-tool-name">' + t.name + '</span>'
      + '<span class="skill-tool-level">' + t.level + '</span>'
      + '</div>';
  }).join('');
  document.getElementById('sFooter').innerHTML  = d.tags.map(function (t) {
    return '<span class="mtag">' + t + '</span>';
  }).join('');
  document.getElementById('skillOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(fitModalHeaders, 40);
}
function closeSkill() {
  document.getElementById('skillOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function closeSkillBg(e) {
  if (e.target === document.getElementById('skillOverlay')) closeSkill();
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
      document.body.style.overflow = 'hidden';
      setTimeout(fitModalHeaders, 40);
    }
  }, 190);
}
function closeContact() {
  document.getElementById('contactPopup').classList.remove('open');
  document.body.style.overflow = '';
}
function closeContactBg(e) {
  if (e.target === document.getElementById('contactPopup')) closeContact();
}

/* ── GLOBAL ESCAPE KEY ──────────────────────────────────── */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeModal(); closeSkill(); closeContact(); }
});

/* ── BACKGROUND IMAGE (clashwall.png) ──────────────────── */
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

fitModalHeaders();
