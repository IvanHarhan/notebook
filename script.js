// ===========================
// TEXT DATA
// ===========================
const pages = [
  {
    num: 1,
    heading: "Gutes Arbeitsumfeld",
    emoji: "🏢",
    img: "img/1_arbeitsumfeld.jpg",
    imgRotate: 2,
    accentColor: "#4a6fa5",
    sticky: "Tipp: freundlich + offen = Erfolg!",
    paragraphs: [
      "Für mich ist ein <mark>gutes Arbeitsumfeld</mark> sehr wichtig.",
      "",
      "Die Kollegen sollten freundlich sein",
      "und sich <mark>gegenseitig unterstützen</mark>.",
      "Auch ein guter Kontakt mit dem Chef ist wichtig.",
      "",
      "Außerdem sollte man <mark>Probleme offen</mark> besprechen können.",
      "",
      "Wenn das Team gut <mark>zusammenarbeitet</mark>,",
      "macht die Arbeit mehr Spaß",
      "und man ist <mark>produktiver</mark>.",
    ]
  },
  {
    num: 2,
    heading: "Berufswahl",
    emoji: "💻",
    img: "img/2_berufswahl.jpg",
    imgRotate: -2,
    accentColor: "#e67e22",
    sticky: "Logisches Denken = meine Stärke",
    paragraphs: [
      "Meine <mark>Berufswahl</mark> wurde durch mein",
      "Interesse an <mark>Technik</mark> beeinflusst.",
      "",
      "Ich interessiere mich schon lange",
      "für <mark>Computer und Programmierung</mark>.",
      "Ich habe selbst kleine Projekte gemacht.",
      "",
      "Zum Beispiel habe ich <mark>Programme und Bots</mark> erstellt.",
      "",
      "Dabei habe ich gemerkt,",
      "dass mir <mark>logisches Denken</mark> Spaß macht.",
      "",
      "Deshalb habe ich mich für den <mark>IT-Bereich</mark> entschieden.",
    ]
  },
  {
    num: 3,
    heading: "Vorbild",
    emoji: "🦅",
    img: "img/3_vorbild.jpg",
    imgRotate: 1.5,
    accentColor: "#c0392b",
    sticky: "Nie aufgeben! 💪",
    paragraphs: [
      "Ein berufliches <mark>Vorbild</mark> für mich ist mein Vater.",
      "",
      "Als er etwa 20 Jahre alt war,",
      "hat er mit Freunden eine <mark>Firma für Bungee-Jumping</mark> gegründet.",
      "",
      "Sie haben viele <mark>Sprungplätze</mark> gebaut,",
      "auch in verschiedenen Städten.",
      "",
      "Einmal haben sie sogar einen sehr tiefen",
      "Sprung in <mark>Norwegen</mark> gemacht.",
      "",
      "Später hatte er Probleme und hat viel verloren,",
      "aber er hat <mark>nicht aufgegeben</mark>.",
      "",
      "Heute arbeitet er im <mark>Militär</mark>",
      "und hat große Verantwortung.",
      "",
      "Ich bewundere seine <mark>Disziplin und seinen Mut</mark>.",
    ]
  },
  {
    num: 4,
    heading: "Arbeitssuche",
    emoji: "🔍",
    img: "img/4_arbeitssuche.jpg",
    imgRotate: -1.5,
    accentColor: "#8e44ad",
    sticky: "Lebenslauf immer aktuell halten!",
    paragraphs: [
      "Wenn ich in Deutschland <mark>Arbeit suche</mark>,",
      "würde ich zuerst im Internet",
      "nach <mark>Stellenangeboten</mark> suchen.",
      "",
      "Es gibt viele <mark>Webseiten mit Jobs</mark>.",
      "",
      "Dann würde ich meinen <mark>Lebenslauf</mark>",
      "und ein <mark>Anschreiben</mark> vorbereiten.",
      "",
      "Wenn ein Unternehmen interessiert ist,",
      "wird man zu einem <mark>Gespräch eingeladen</mark>.",
      "",
      "Dort kann man mehr über die Stelle erfahren.",
    ]
  },
  {
    num: 5,
    heading: "Bewerbungsgespräch",
    emoji: "🤝",
    img: "img/5_bewerbung.jpg",
    imgRotate: 2,
    accentColor: "#27ae60",
    sticky: "Ehrlichkeit + Vorbereitung = Top!",
    paragraphs: [
      "Ein <mark>Bewerbungsgespräch</mark> ist sehr wichtig.",
      "",
      "Man sollte sich <mark>gut vorbereiten</mark>",
      "und Informationen über das Unternehmen sammeln.",
      "",
      "Ein <mark>gepflegtes Aussehen</mark> ist auch wichtig.",
      "",
      "Während des Gesprächs sollte man",
      "<mark>ruhig sprechen</mark> und ehrlich sein.",
      "",
      "Man sollte <mark>Motivation zeigen</mark>",
      "und Interesse an der Stelle haben.",
    ]
  },
  {
    num: 6,
    heading: "Produkt: Gaming-PC",
    emoji: "🎮",
    img: "img/6_gamingpc.jpg",
    imgRotate: -2,
    accentColor: "#16a085",
    sticky: "Hohe Leistung, aber teuer!",
    paragraphs: [
      "Ich möchte einen <mark>Gaming-PC</mark> beschreiben.",
      "",
      "Dieses Produkt ist besonders bei",
      "<mark>jungen Menschen</mark> sehr beliebt.",
      "",
      "Ein großer <mark>Vorteil</mark> ist die hohe Leistung.",
      "Man kann moderne Spiele mit",
      "<mark>guter Grafik</mark> spielen.",
      "",
      "Außerdem eignet sich ein Gaming-PC auch",
      "für <mark>Programmierung oder Videobearbeitung</mark>.",
      "",
      "Ein <mark>Nachteil</mark> ist, dass er oft",
      "teuer ist und viel Strom verbraucht.",
      "",
      "Meiner Meinung nach ist das",
      "eine <mark>gute Investition</mark>.",
    ]
  },
  {
    num: 7,
    heading: "Selbstständig",
    emoji: "🥋",
    img: "img/7_selbststaendig.jpg",
    imgRotate: 1,
    accentColor: "#c0392b",
    sticky: "Mein Traum: eigener Sportclub!",
    paragraphs: [
      "In der Zukunft würde ich gerne",
      "<mark>selbstständig</mark> werden.",
      "",
      "Ich möchte einen <mark>Sport- und Kampfsportclub</mark> eröffnen.",
      "",
      "<mark>Sport</mark> spielt eine wichtige Rolle in meinem Leben.",
      "",
      "Mein Ziel ist es, gutes Training zu",
      "<mark>fairen Preisen</mark> anzubieten.",
      "",
      "Außerdem ist mir eine",
      "<mark>gute Atmosphäre</mark> sehr wichtig.",
      "",
      "Natürlich gibt es <mark>Risiken</mark>,",
      "zum Beispiel finanzielle Probleme.",
      "",
      "Trotzdem finde ich die Idee <mark>sehr interessant</mark>.",
    ]
  }
];

// ===========================
// STATE
// ===========================
let currentPage = 0;

// ===========================
// ELEMENTS
// ===========================
const overlay    = document.getElementById('overlay');
const pageContent= document.getElementById('pageContent');
const prevBtn    = document.getElementById('prevBtn');
const nextBtn    = document.getElementById('nextBtn');
const closeBtn   = document.getElementById('closeBtn');

// ===========================
// OPEN / CLOSE
// ===========================
function openPage(idx) {
  currentPage = idx;
  renderPage(true);
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePage() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ===========================
// RENDER PAGE
// ===========================
function renderPage(animate) {
  const p = pages[currentPage];

  // Build HTML
  const imgHTML = `
    <div class="page-image" style="transform: rotate(${p.imgRotate}deg)">
      <img src="${p.img}" alt="${p.heading}"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
      <div class="page-image-placeholder" style="display:none">${p.emoji}</div>
    </div>`;

  const linesHTML = p.paragraphs.map(line => {
    if (line === "") return `<p><span class="line-gap"></span></p>`;
    return `<p>${line}</p>`;
  }).join('\n');

  const html = `
    <div class="page-inner cf ${animate ? 'anim-in' : ''}">
      <div class="page-number">Seite ${p.num} / ${pages.length}</div>
      ${imgHTML}
      <span class="topic-num">Thema ${p.num}</span>
      <h2 class="topic-heading" style="text-decoration-color: ${p.accentColor}">${p.heading}</h2>
      <div class="text-block">${linesHTML}</div>
      <div class="sticky-note">${p.sticky}</div>
    </div>`;

  pageContent.innerHTML = html;
  pageContent.scrollTop = 0;

  // Update buttons
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;

  // Spine color accent
  const spine = document.querySelector('.notebook-spine');
  spine.style.background = p.accentColor;
}

// ===========================
// EVENT LISTENERS
// ===========================
// Thumbnail cards
document.querySelectorAll('.thumb-card').forEach(card => {
  card.addEventListener('click', () => {
    const idx = parseInt(card.dataset.page) - 1;
    openPage(idx);
  });
});

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage(true);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    renderPage(true);
  }
});

closeBtn.addEventListener('click', closePage);

// Click outside to close
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closePage();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!overlay.classList.contains('active')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (currentPage < pages.length - 1) { currentPage++; renderPage(true); }
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (currentPage > 0) { currentPage--; renderPage(true); }
  }
  if (e.key === 'Escape') closePage();
});

// Swipe support (touch)
let touchStartX = 0;
document.getElementById('notebook').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

document.getElementById('notebook').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) {
    if (dx < 0 && currentPage < pages.length - 1) { currentPage++; renderPage(true); }
    if (dx > 0 && currentPage > 0) { currentPage--; renderPage(true); }
  }
}, { passive: true });
