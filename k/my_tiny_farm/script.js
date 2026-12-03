// === EINSTELLUNGEN (Hier kannst du selbst Farben ausprobieren!) ===
const WIESE_FARBE = "#6CC24A";
const WIESE_HELL_FARBE = "#7CD15A";
const GRAS_FARBE = "#4E9A32";
const ZAUN_FARBE = "#A46B39";
const ZAUN_PFOSTEN_FARBE = "#7D4E24";
const WEG_FARBE = "#D9B98B";
const WEG_RAND_FARBE = "#C4A070";

// Einstellungen für dein süßes Schaf
const SCHAF_NAME = "Hildegard";
const SCHAF_WOLLE_FARBE = "#FFFDF7";
const SCHAF_GESICHT_FARBE = "#4E4545";
const SCHAF_GROESSE = 1;
const SCHAF_GESCHWINDIGKEIT = 1.2;
const SCHAF_SPRUCH = "Mäh!";
const MAMPF_SPRUCH = "Mampf! Lecker!";
const KRONE_FARBE_GELB = "#FFD93D";
const KRONE_FARBE_ROSA = "#FF8FAB";

// Deine 4 Gehege auf der großen Farm (Namen kannst du hier auch ändern!)
const gehegeListe = [
  { id: "schafe", name: "Schaf-Weide", x: 60, y: 95, breite: 760, hoehe: 470, torSeite: "rechts" },
  { id: "huehner", name: "Hühner-Gehege", x: 980, y: 95, breite: 760, hoehe: 470, torSeite: "links" },
  { id: "enten", name: "Enten-Teich", x: 60, y: 705, breite: 760, hoehe: 470, torSeite: "rechts" },
  { id: "garten", name: "Gemüse-Garten", x: 980, y: 705, breite: 760, hoehe: 470, torSeite: "links" }
];
const schafWeide = gehegeListe[0];
const huehnerGehege = gehegeListe[1];
const entenGehege = gehegeListe[2];
const gemueseGarten = gehegeListe[3];

// Einstellungen für deinen Gemüse-Garten & Münzen
const WACHSTUMS_SEKUNDEN = 10; // So lange braucht eine Pflanze bis zur Ernte
const START_MUENZEN = 20;
const MUENZEN_FUER_FUETTERN = 2;
const SPEICHER_NAME = "karlottas_farm_spielstand_v1";

const SAAT_ARTEN = [
  { id: "karotte", label: "🥕 Karotte", emoji: "🥕", muenzen: 5 },
  { id: "erdbeere", label: "🍓 Erdbeere", emoji: "🍓", muenzen: 8 },
  { id: "sonnenblume", label: "🌻 Sonnenblume", emoji: "🌻", muenzen: 10 }
];

// Alle Extras, die du in deinem Farm-Laden für Münzen kaufen kannst
const LADEN_ARTIKEL = [
  {
    id: "blumenkronen",
    titel: "🌸 Blumenkronen für alle Schafe",
    beschreibung: "Alle deine Schafe bekommen auch eine süße gelb-rosa Blumenkrone!",
    preis: 25,
    ziel: { x: 420, y: 310 }
  },
  {
    id: "teichDeko",
    titel: "🌊 Enten-Steg & Seerosen",
    beschreibung: "Ein gemütlicher Holzsteg und extra Blüten für den Enten-Teich!",
    preis: 30,
    ziel: { x: 480, y: 945 }
  },
  {
    id: "blumenwiese",
    titel: "🌈 Regenbogen-Blumenwiese",
    beschreibung: "Lässt überall auf deiner Farm viele bunte Blumen sprießen!",
    preis: 35,
    ziel: { x: 900, y: 580 }
  },
  {
    id: "turboGiesskanne",
    titel: "💧 Turbo-Gießkanne",
    beschreibung: "Alle Pflanzen im Gemüse-Garten wachsen doppelt so schnell!",
    preis: 40,
    ziel: { x: 1360, y: 930 }
  },
  {
    id: "scheune",
    titel: "🏡 Rote Farm-Scheune",
    beschreibung: "Baut eine gemütliche rote Scheune auf deiner Schaf-Weide!",
    preis: 50,
    ziel: { x: 710, y: 190 }
  }
];

// Positionen der 6 Beete im Gemüse-Garten
const BEET_SPALTEN = [1050, 1280, 1510];
const BEET_REIHEN = [790, 980];

// Standard-Einstellungen für jede Tierart (Farbe, Spruch, Tempo, Gehege & zufällige Namen)
const TIER_ARTEN = {
  schaf: {
    gehege: schafWeide,
    standardFarbe: SCHAF_WOLLE_FARBE,
    spruch: SCHAF_SPRUCH,
    tempo: SCHAF_GESCHWINDIGKEIT,
    namen: ["Flöckchen", "Wolle", "Berta", "Lotta", "Klara", "Bruno", "Maja", "Frieda"]
  },
  huhn: {
    gehege: huehnerGehege,
    standardFarbe: "#F4E4C1",
    spruch: "Gack gack!",
    tempo: 1.45,
    namen: ["Henni", "Pippa", "Gundula", "Körnchen", "Emmi", "Rosi", "Pünktchen", "Gerta"]
  },
  ente: {
    gehege: entenGehege,
    standardFarbe: "#FFE066",
    spruch: "Quak quak!",
    tempo: 1.3,
    namen: ["Quakeline", "Ducky", "Paddel", "Lilly", "Hugo", "Platsch", "Susi", "Sunny"]
  }
};

// Wir holen uns die Leinwand (Canvas), das Scroll-Fenster und alle Knöpfe aus der index.html
const farmFenster = document.getElementById("farm-fenster");
const canvas = document.getElementById("spiel-canvas");
const ctx = canvas.getContext("2d"); // "ctx" ist unser digitaler Pinsel
const btnKarotte = document.getElementById("btn-karotte");
const btnApfel = document.getElementById("btn-apfel");
const btnSaat = document.getElementById("btn-saat");
const btnTierHinzufuegen = document.getElementById("btn-tier-hinzufuegen");
const btnLaden = document.getElementById("btn-laden");
const btnZuHildegard = document.getElementById("btn-zu-hildegard");
const mampfZaehler = document.getElementById("mampf-zaehler");
const ernteZaehler = document.getElementById("ernte-zaehler");
const muenzenZaehler = document.getElementById("muenzen-zaehler");

// Elemente für das "Neues Tier"-Fenster
const tierModal = document.getElementById("tier-modal");
const tierWahlKnoepfe = document.querySelectorAll(".tier-wahl-knopf");
const tierNameEingabe = document.getElementById("tier-name-eingabe");
const tierFarbeEingabe = document.getElementById("tier-farbe-eingabe");
const btnModalAbbrechen = document.getElementById("btn-modal-abbrechen");
const btnModalErstellen = document.getElementById("btn-modal-erstellen");

// Elemente für das "Farm-Laden"-Fenster
const ladenModal = document.getElementById("laden-modal");
const ladenMuenzen = document.getElementById("laden-muenzen");
const ladenListe = document.getElementById("laden-liste");
const ladenHinweis = document.getElementById("laden-hinweis");
const btnLadenSchliessen = document.getElementById("btn-laden-schliessen");
const btnFarmReset = document.getElementById("btn-farm-reset");

// Erstellt ein neues Tier-Objekt (Schaf, Huhn oder Ente)
function erstelleTier({ art, name, farbe, x, y, hatBlumenkrone = false }) {
  const info = TIER_ARTEN[art];
  const gehege = info.gehege;
  const abstand = 75;
  const startX = x ?? gehege.x + abstand + Math.random() * (gehege.breite - abstand * 2);
  const startY = y ?? gehege.y + abstand + Math.random() * (gehege.hoehe - abstand * 2);

  return {
    art,
    name,
    farbe: farbe || info.standardFarbe,
    hatBlumenkrone,
    gehege,
    spruch: info.spruch,
    tempo: info.tempo,
    x: startX,
    y: startY,
    zielX: startX,
    zielY: startY,
    blickLinks: Math.random() < 0.5,
    laeuft: false,
    schrittZeit: Math.random() * 10,
    wartetBis: performance.now() + 900 + Math.random() * 1400,
    blinzeltBis: 0,
    naechstesBlinzeln: performance.now() + 1800 + Math.random() * 2500,
    freudeBis: 0,
    aktuellerSpruch: info.spruch,
    huepfFortschritt: 0
  };
}

// Liste aller Tiere auf deiner Farm – Hildegard wohnt von Anfang an hier!
let hildegard = erstelleTier({
  art: "schaf",
  name: SCHAF_NAME,
  farbe: SCHAF_WOLLE_FARBE,
  x: 325,
  y: 250,
  hatBlumenkrone: true
});
hildegard.blickLinks = false;

const tiereListe = [hildegard];

// Kleine Herzchen, Krümel, schwebende Texte, gekaufte Extras und das Futter auf der Wiese
const herzen = [];
const kruemel = [];
const schwebeTexte = [];
const futterListe = [];
const gekaufteExtras = new Set();
let ausgewaehltesFutter = "karotte";
let gemampftAnzahl = 0;
let ernteAnzahl = 0;
let muenzen = START_MUENZEN;
let saatIndex = 0;
let gewaehlteTierArt = "schaf";

// Alle 36 Pflanzplätze (6 Beete mit jeweils 3 × 2 Plätzen) vorbereiten
const gartenPlaetze = [];
for (const bx of BEET_SPALTEN) {
  for (const by of BEET_REIHEN) {
    for (let reihe = 0; reihe < 2; reihe++) {
      for (let spalte = 0; spalte < 3; spalte++) {
        gartenPlaetze.push({
          x: bx + 32 + spalte * 48,
          y: by + 32 + reihe * 46,
          pflanze: null
        });
      }
    }
  }
}

// Aktualisiert alle Zahlen oben in der schwebenden Leiste
function aktualisiereAnzeigen() {
  mampfZaehler.textContent = gemampftAnzahl;
  ernteZaehler.textContent = ernteAnzahl;
  muenzenZaehler.textContent = muenzen;
  ladenMuenzen.textContent = muenzen;
}

// === AUTOMATISCHES SPEICHERN & LADEN (wie ein Notizbuch im Browser) ===
function speichereFarm() {
  try {
    const jetzt = performance.now();
    const spielstand = {
      muenzen,
      gemampftAnzahl,
      ernteAnzahl,
      gekauft: [...gekaufteExtras],
      tiere: tiereListe.map((t) => ({
        art: t.art,
        name: t.name,
        farbe: t.farbe,
        hatBlumenkrone: t.hatBlumenkrone,
        x: Math.round(t.x),
        y: Math.round(t.y)
      })),
      garten: gartenPlaetze.map((p) => {
        if (!p.pflanze) return null;
        return {
          art: p.pflanze.art,
          emoji: p.pflanze.emoji,
          vergangenMs: Math.max(0, jetzt - p.pflanze.gepflanztUm + p.pflanze.wachsBonusMs)
        };
      })
    };
    localStorage.setItem(SPEICHER_NAME, JSON.stringify(spielstand));
  } catch {
    // Falls der Browser das Speichern blockiert, läuft das Spiel einfach weiter
  }
}

function ladeFarm() {
  try {
    const text = localStorage.getItem(SPEICHER_NAME);
    if (!text) return;

    const daten = JSON.parse(text);
    if (typeof daten.muenzen === "number") muenzen = daten.muenzen;
    if (typeof daten.gemampftAnzahl === "number") gemampftAnzahl = daten.gemampftAnzahl;
    if (typeof daten.ernteAnzahl === "number") ernteAnzahl = daten.ernteAnzahl;

    if (Array.isArray(daten.gekauft)) {
      gekaufteExtras.clear();
      for (const id of daten.gekauft) {
        gekaufteExtras.add(id);
      }
    }

    if (Array.isArray(daten.tiere) && daten.tiere.length > 0) {
      tiereListe.length = 0;
      for (const t of daten.tiere) {
        if (!TIER_ARTEN[t.art]) continue;
        tiereListe.push(
          erstelleTier({
            art: t.art,
            name: t.name,
            farbe: t.farbe,
            x: t.x,
            y: t.y,
            hatBlumenkrone: Boolean(t.hatBlumenkrone)
          })
        );
      }
      if (tiereListe.length > 0) {
        hildegard = tiereListe[0];
      }
    }

    if (Array.isArray(daten.garten)) {
      const jetzt = performance.now();
      for (let i = 0; i < gartenPlaetze.length && i < daten.garten.length; i++) {
        const gespeichert = daten.garten[i];
        if (gespeichert) {
          gartenPlaetze[i].pflanze = {
            art: gespeichert.art,
            emoji: gespeichert.emoji,
            gepflanztUm: jetzt,
            wachsBonusMs: gespeichert.vergangenMs || 0
          };
        }
      }
    }
  } catch {
    // Falls ein alter Spielstand nicht lesbar ist, starten wir sauber neu
  }
}

// Scrollt weich zu einem bestimmten Punkt auf der Farm
function scrolleZuPunkt(x, y) {
  const zielLinks = Math.max(0, x - farmFenster.clientWidth / 2);
  const zielOben = Math.max(0, y - farmFenster.clientHeight / 2);
  farmFenster.scrollTo({ left: zielLinks, top: zielOben, behavior: "smooth" });
}

// Scrollt weich zu einem bestimmten Tier
function scrolleZuTier(tier) {
  scrolleZuPunkt(tier.x, tier.y);
}

// Schaltet beim Klick auf den Saat-Knopf zwischen Karotte, Erdbeere und Sonnenblume um
btnSaat.addEventListener("click", () => {
  saatIndex = (saatIndex + 1) % SAAT_ARTEN.length;
  btnSaat.textContent = `🌱 Saat: ${SAAT_ARTEN[saatIndex].label}`;
});

// Umschalten zwischen Karotte und Apfel über die Knöpfe
btnKarotte.addEventListener("click", () => {
  ausgewaehltesFutter = "karotte";
  btnKarotte.classList.add("aktiv");
  btnApfel.classList.remove("aktiv");
});

btnApfel.addEventListener("click", () => {
  ausgewaehltesFutter = "apfel";
  btnApfel.classList.add("aktiv");
  btnKarotte.classList.remove("aktiv");
});

// Scrollt weich direkt zurück zu Hildegard
btnZuHildegard.addEventListener("click", () => {
  scrolleZuTier(hildegard);
});

// --- Steuerung für das "Neues Tier hinzufügen"-Fenster ---
function oeffneTierModal() {
  tierNameEingabe.value = "";
  tierModal.classList.remove("versteckt");
  // Auf dem Computer direkt ins Namensfeld springen – auf dem iPad bleibt erst die Tastatur zu
  if (!window.matchMedia("(pointer: coarse)").matches) {
    tierNameEingabe.focus();
  }
}

function schliesseTierModal() {
  tierModal.classList.add("versteckt");
}

btnTierHinzufuegen.addEventListener("click", oeffneTierModal);
btnModalAbbrechen.addEventListener("click", schliesseTierModal);

// Schließt das Fenster auch, wenn man auf den dunklen Hintergrund klickt
tierModal.addEventListener("click", (event) => {
  if (event.target === tierModal) {
    schliesseTierModal();
  }
});

// Tierart im Fenster umschalten (Schaf, Huhn oder Ente)
for (const knopf of tierWahlKnoepfe) {
  knopf.addEventListener("click", () => {
    gewaehlteTierArt = knopf.dataset.art;
    for (const k of tierWahlKnoepfe) {
      k.classList.toggle("aktiv", k === knopf);
    }
    tierFarbeEingabe.value = TIER_ARTEN[gewaehlteTierArt].standardFarbe;
  });
}

// Neues Tier auf die Farm einziehen lassen!
function neuesTierErstellen() {
  const info = TIER_ARTEN[gewaehlteTierArt];
  const wunschName = tierNameEingabe.value.trim();
  const zufallsName = info.namen[Math.floor(Math.random() * info.namen.length)];
  const name = wunschName || zufallsName;

  const neuesTier = erstelleTier({
    art: gewaehlteTierArt,
    name,
    farbe: tierFarbeEingabe.value
  });

  // Zur Begrüßung macht das neue Tier einen kleinen Freuden-Hüpfer!
  neuesTier.freudeBis = performance.now() + 2000;
  neuesTier.huepfFortschritt = 1;
  tiereListe.push(neuesTier);
  starteHerzenFuer(neuesTier, 3);
  speichereFarm();

  schliesseTierModal();
  scrolleZuTier(neuesTier);
}

btnModalErstellen.addEventListener("click", neuesTierErstellen);

// Auch Enter im Namensfeld erstellt direkt das Tier
tierNameEingabe.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    neuesTierErstellen();
  } else if (event.key === "Escape") {
    schliesseTierModal();
  }
});

// --- Steuerung für den Farm-Laden ---
function zeichneLadenInhalt() {
  ladenMuenzen.textContent = muenzen;
  ladenListe.innerHTML = "";

  for (const artikel of LADEN_ARTIKEL) {
    const schonGekauft = gekaufteExtras.has(artikel.id);
    const zeile = document.createElement("div");
    zeile.className = "laden-item";

    zeile.innerHTML = `
      <div class="laden-item-info">
        <span class="laden-item-titel">${artikel.titel}</span>
        <span class="laden-item-beschreibung">${artikel.beschreibung}</span>
      </div>
    `;

    const knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = schonGekauft ? "kauf-knopf gekauft" : "kauf-knopf";
    knopf.disabled = schonGekauft;
    knopf.textContent = schonGekauft ? "✅ Gekauft" : `${artikel.preis} 🪙`;

    knopf.addEventListener("click", () => {
      if (muenzen < artikel.preis) {
        const fehlen = artikel.preis - muenzen;
        ladenHinweis.textContent = `Dir fehlen noch ${fehlen} 🪙 – ernte Gemüse oder füttere deine Tiere!`;
        return;
      }

      muenzen -= artikel.preis;
      gekaufteExtras.add(artikel.id);
      ladenHinweis.textContent = "";
      aktualisiereAnzeigen();
      speichereFarm();
      schliesseLadenModal();
      scrolleZuPunkt(artikel.ziel.x, artikel.ziel.y);
      starteSchwebeText(artikel.ziel.x, artikel.ziel.y - 20, `✨ ${artikel.titel}`, "#FFF59D");
    });

    zeile.appendChild(knopf);
    ladenListe.appendChild(zeile);
  }
}

function oeffneLadenModal() {
  ladenHinweis.textContent = "";
  zeichneLadenInhalt();
  ladenModal.classList.remove("versteckt");
}

function schliesseLadenModal() {
  ladenModal.classList.add("versteckt");
}

btnLaden.addEventListener("click", oeffneLadenModal);
btnLadenSchliessen.addEventListener("click", schliesseLadenModal);

ladenModal.addEventListener("click", (event) => {
  if (event.target === ladenModal) {
    schliesseLadenModal();
  }
});

// Farm auf Wunsch komplett zurücksetzen (mit Sicherheitsfrage!)
btnFarmReset.addEventListener("click", () => {
  const sicher = confirm("Möchtest du deine Farm wirklich löschen und ganz von vorne starten?");
  if (!sicher) return;
  try {
    localStorage.removeItem(SPEICHER_NAME);
  } catch {
    // ignorieren
  }
  location.reload();
});

// 1. Große grüne Farm-Wiese von oben zeichnen (mit helleren Grasflecken)
function zeichneWiese() {
  // Grundfarbe für die ganze Farm
  ctx.fillStyle = WIESE_FARBE;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Sanfte, hellere Wiesenflecken auf allen 4 Bereichen der Farm
  ctx.fillStyle = WIESE_HELL_FARBE;
  const flecken = [
    { x: 200, y: 165, rx: 105, ry: 65 },
    { x: 620, y: 185, rx: 110, ry: 65 },
    { x: 420, y: 340, rx: 145, ry: 85 },
    { x: 1180, y: 190, rx: 120, ry: 70 },
    { x: 1550, y: 330, rx: 130, ry: 80 },
    { x: 260, y: 820, rx: 115, ry: 70 },
    { x: 640, y: 980, rx: 125, ry: 75 },
    { x: 1220, y: 840, rx: 135, ry: 80 },
    { x: 1560, y: 1010, rx: 115, ry: 65 }
  ];

  for (const fleck of flecken) {
    ctx.beginPath();
    ctx.ellipse(fleck.x, fleck.y, fleck.rx, fleck.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// 1b. Gemütlicher sandiger Farmweg zwischen allen 4 Gehegen
function zeichneFarmweg() {
  // Rand vom Weg
  ctx.fillStyle = WEG_RAND_FARBE;
  ctx.fillRect(850, 0, 100, canvas.height);
  ctx.fillRect(0, 585, canvas.width, 100);

  // Innerer Sandweg
  ctx.fillStyle = WEG_FARBE;
  ctx.fillRect(858, 0, 84, canvas.height);
  ctx.fillRect(0, 593, canvas.width, 84);

  // Ein paar kleine Kieselsteine auf dem Weg
  ctx.fillStyle = "rgba(155, 118, 72, 0.45)";
  const steinchen = [
    [882, 120], [918, 240], [890, 410], [925, 755], [878, 985], [912, 1145],
    [160, 620], [380, 650], [640, 625], [1160, 647], [1420, 621], [1660, 653]
  ];
  for (const [sx, sy] of steinchen) {
    ctx.beginPath();
    ctx.ellipse(sx, sy, 5, 3.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// 2. Kleine Grasbüschel aus der Vogelperspektive zeichnen
function zeichneGrasbueschel(x, y) {
  ctx.strokeStyle = GRAS_FARBE;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";

  ctx.beginPath();
  // Linker Halm
  ctx.moveTo(x, y);
  ctx.lineTo(x - 6, y - 9);
  // Mittlerer Halm
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 12);
  // Rechter Halm
  ctx.moveTo(x, y);
  ctx.lineTo(x + 6, y - 9);
  ctx.stroke();
}

// 3. Eine kleine Blume von oben zeichnen
function zeichneBlume(x, y, bluetenFarbe) {
  ctx.fillStyle = bluetenFarbe;

  // 5 kleine Blütenblätter im Kreis
  for (let i = 0; i < 5; i++) {
    const winkel = (i * Math.PI * 2) / 5;
    const bx = x + Math.cos(winkel) * 5;
    const by = y + Math.sin(winkel) * 5;

    ctx.beginPath();
    ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gelbe Blütenmitte
  ctx.fillStyle = "#FFD93D";
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, Math.PI * 2);
  ctx.fill();
}

// 3b. Besondere Extras in den neuen Gehegen (Stroh, Teich, Gemüsebeete)
function zeichneGehegeDetails() {
  // --- Hühner-Gehege (oben rechts): gemütliche Stroh-Plätze ---
  const strohOrte = [
    { x: 1180, y: 210, rx: 85, ry: 55 },
    { x: 1520, y: 350, rx: 95, ry: 60 }
  ];
  for (const s of strohOrte) {
    ctx.fillStyle = "#E8C97A";
    ctx.beginPath();
    ctx.ellipse(s.x, s.y, s.rx, s.ry, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Kleine goldene Strohhalme
    ctx.strokeStyle = "#C9A145";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(s.x + i * 16 - 8, s.y + (i % 2) * 14 - 6);
      ctx.lineTo(s.x + i * 16 + 8, s.y + (i % 2) * 14 + 4);
      ctx.stroke();
    }
  }

  // --- Enten-Teich (unten links): blauer Teich mit Seerosen ---
  const teichX = 430;
  const teichY = 945;

  // Sandiges Ufer
  ctx.fillStyle = "#DEC293";
  ctx.beginPath();
  ctx.ellipse(teichX, teichY, 210, 128, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Klares blaues Wasser
  ctx.fillStyle = "#4EA8DE";
  ctx.beginPath();
  ctx.ellipse(teichX, teichY, 192, 112, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Hellere Wasser-Glitzerstelle in der Mitte
  ctx.fillStyle = "#72C1EE";
  ctx.beginPath();
  ctx.ellipse(teichX - 25, teichY - 14, 120, 62, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Drei grüne Seerosenblätter
  const seerosen = [
    [teichX - 95, teichY + 35, 18, 0.4],
    [teichX + 85, teichY - 28, 20, 2.2],
    [teichX + 55, teichY + 48, 15, 4.1]
  ];
  for (const [sx, sy, sr, winkel] of seerosen) {
    ctx.fillStyle = "#3E9B4F";
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.arc(sx, sy, sr, winkel, winkel + Math.PI * 1.78);
    ctx.closePath();
    ctx.fill();
  }

  // Kleine rosa Seerosenblüte auf einem Blatt
  zeichneBlume(teichX + 85, teichY - 28, "#FFB3C6");

  // Extra Teich-Deko aus dem Farm-Laden: Holzsteg und zusätzliche Seerosenblüten!
  if (gekaufteExtras.has("teichDeko")) {
    zeichneBlume(teichX - 95, teichY + 35, "#FFFFFF");
    zeichneBlume(teichX + 55, teichY + 48, "#FFE066");

    // Gemütlicher Holzsteg am rechten Teichufer
    ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
    ctx.fillRect(584, 926, 78, 44);

    ctx.fillStyle = "#B07842";
    ctx.fillRect(580, 922, 78, 42);

    // Einzelne Holzplanken
    ctx.strokeStyle = "#7D4E24";
    ctx.lineWidth = 2;
    for (let px = 592; px < 655; px += 12) {
      ctx.beginPath();
      ctx.moveTo(px, 922);
      ctx.lineTo(px, 964);
      ctx.stroke();
    }

    // Vier kleine Steg-Pfosten in den Ecken
    ctx.fillStyle = "#6B3E1E";
    ctx.fillRect(578, 919, 8, 8);
    ctx.fillRect(578, 959, 8, 8);
    ctx.fillRect(652, 919, 8, 8);
    ctx.fillRect(652, 959, 8, 8);
  }

  // --- Gemüse-Garten (unten rechts): 6 ordentliche Gartenbeete ---
  for (const bx of BEET_SPALTEN) {
    for (const by of BEET_REIHEN) {
      // Holzrahmen ums Beet
      ctx.fillStyle = "#9C6B3B";
      ctx.beginPath();
      ctx.roundRect(bx - 6, by - 6, 172, 122, 8);
      ctx.fill();

      // Dunkle Gartenerde
      ctx.fillStyle = "#7A4E2D";
      ctx.beginPath();
      ctx.roundRect(bx, by, 160, 110, 5);
      ctx.fill();

      // Kleine Acker-Furchen
      ctx.strokeStyle = "#5F3B20";
      ctx.lineWidth = 3;
      for (let fy = by + 22; fy <= by + 90; fy += 22) {
        ctx.beginPath();
        ctx.moveTo(bx + 12, fy);
        ctx.lineTo(bx + 148, fy);
        ctx.stroke();
      }
    }
  }
}

// Berechnet den Wachstums-Fortschritt einer Pflanze (von 0 bis 1 = erntereif!)
function holeWachstumsFortschritt(pflanze, jetzt) {
  const dauerSekunden = gekaufteExtras.has("turboGiesskanne")
    ? WACHSTUMS_SEKUNDEN / 2
    : WACHSTUMS_SEKUNDEN;
  const vergangenMs = jetzt - pflanze.gepflanztUm + pflanze.wachsBonusMs;
  return Math.min(1, vergangenMs / (dauerSekunden * 1000));
}

// Zeichnet die gekaufte rote Farm-Scheune von oben
function zeichneScheune(x, y) {
  ctx.save();
  ctx.translate(x, y);

  // Sanfter Schatten auf der Wiese
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.beginPath();
  ctx.roundRect(8, 10, 138, 88, 8);
  ctx.fill();

  // Rotes Dach (linke und rechte Dachhälfte für 3D-Effekt von oben)
  ctx.fillStyle = "#B8332C";
  ctx.beginPath();
  ctx.roundRect(0, 0, 138, 86, 8);
  ctx.fill();

  ctx.fillStyle = "#D44840";
  ctx.beginPath();
  ctx.roundRect(0, 0, 138, 43, [8, 8, 0, 0]);
  ctx.fill();

  // Feine Dachschindel-Linien
  ctx.strokeStyle = "rgba(95, 20, 18, 0.25)";
  ctx.lineWidth = 2;
  for (let dy = 15; dy < 80; dy += 14) {
    ctx.beginPath();
    ctx.moveTo(8, dy);
    ctx.lineTo(130, dy);
    ctx.stroke();
  }

  // Weißer Dachfirst in der Mitte
  ctx.fillStyle = "#FFFDF7";
  ctx.fillRect(0, 40, 138, 6);

  // Weißer Rahmen rund ums Dach
  ctx.strokeStyle = "#FFFDF7";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(2, 2, 134, 82, 7);
  ctx.stroke();

  // Kleiner Eingang vorne unten (brauner Holzbalken vor der Tür)
  ctx.fillStyle = "#7D4E24";
  ctx.fillRect(49, 84, 40, 8);
  ctx.fillStyle = "#E8C97A";
  ctx.fillRect(55, 88, 28, 5);

  ctx.restore();
}

// Zeichnet alle Pflanzplätze und wachsenden Pflanzen im Gemüse-Garten
function zeichneGartenPflanzen(jetzt) {
  for (const platz of gartenPlaetze) {
    const { x, y, pflanze } = platz;

    // Kleiner dunkler Pflanz-Kreis in der Erde, damit man die Plätze gut erkennt
    ctx.fillStyle = "rgba(70, 38, 16, 0.42)";
    ctx.beginPath();
    ctx.ellipse(x, y + 3, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    if (!pflanze) continue;

    const fortschritt = holeWachstumsFortschritt(pflanze, jetzt);
    ctx.save();
    ctx.translate(x, y);

    if (fortschritt < 0.3) {
      // Stufe 0: Frisch gesäte Samenkörner in der Erde
      ctx.fillStyle = "#D9B27C";
      ctx.beginPath();
      ctx.ellipse(-4, 1, 2.6, 1.8, 0.4, 0, Math.PI * 2);
      ctx.ellipse(3, -1, 2.6, 1.8, -0.3, 0, Math.PI * 2);
      ctx.ellipse(0, 4, 2.4, 1.7, 0.1, 0, Math.PI * 2);
      ctx.fill();
    } else if (fortschritt < 0.65) {
      // Stufe 1: Kleiner hellgrüner Sprössling
      ctx.strokeStyle = "#4EA832";
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, -6);
      ctx.stroke();

      ctx.fillStyle = "#7CE052";
      ctx.beginPath();
      ctx.ellipse(-5, -6, 5.5, 3, -0.45, 0, Math.PI * 2);
      ctx.ellipse(5, -6, 5.5, 3, 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (fortschritt < 1) {
      // Stufe 2: Kräftige grüne Blätter – bald reif!
      ctx.fillStyle = "#46A832";
      for (let i = 0; i < 5; i++) {
        const winkel = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.save();
        ctx.rotate(winkel);
        ctx.beginPath();
        ctx.ellipse(0, -8, 4.5, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#7CE052";
      ctx.beginPath();
      ctx.arc(0, -2, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Stufe 3: Erntereif! Je nach Saatart eine fertige Karotte, Erdbeere oder Sonnenblume
      const wiegen = Math.sin(jetzt * 0.004 + x) * 0.08;
      ctx.rotate(wiegen);

      if (pflanze.art === "karotte") {
        // Saftiges Karotten-Kraut
        ctx.strokeStyle = "#3E9B3B";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(-9, -15);
        ctx.moveTo(0, -4);
        ctx.lineTo(0, -18);
        ctx.moveTo(0, -4);
        ctx.lineTo(9, -15);
        ctx.stroke();

        // Knackige orange Karottenspitze, die aus der Erde schaut
        ctx.fillStyle = "#FF8C32";
        ctx.beginPath();
        ctx.ellipse(0, 2, 10, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FFA95E";
        ctx.beginPath();
        ctx.ellipse(-2.5, -0.5, 4, 2.5, -0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (pflanze.art === "erdbeere") {
        // Grüne Erdbeerblätter
        ctx.fillStyle = "#3E9B3B";
        for (let i = 0; i < 6; i++) {
          const w = (i * Math.PI * 2) / 6;
          ctx.beginPath();
          ctx.arc(Math.cos(w) * 10, Math.sin(w) * 8, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Drei süße rote Erdbeeren mit winzigen gelben Kernen
        const beeren = [
          [-7, -2],
          [7, -1],
          [0, 6]
        ];
        for (const [bx, by] of beeren) {
          ctx.fillStyle = "#E63946";
          ctx.beginPath();
          ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#FFE58F";
          ctx.beginPath();
          ctx.arc(bx - 1.5, by - 1, 0.9, 0, Math.PI * 2);
          ctx.arc(bx + 1.8, by + 1, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Strahlende Sonnenblume
        ctx.fillStyle = "#3E9B3B";
        ctx.beginPath();
        ctx.ellipse(-11, 6, 7, 4, -0.4, 0, Math.PI * 2);
        ctx.ellipse(11, 6, 7, 4, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Gelbe Blütenblätter rundherum
        ctx.fillStyle = "#FFD93D";
        for (let i = 0; i < 10; i++) {
          const w = (i * Math.PI * 2) / 10;
          ctx.save();
          ctx.translate(0, -3);
          ctx.rotate(w);
          ctx.beginPath();
          ctx.ellipse(0, -11, 3.6, 6.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Warmbraune Sonnenblumen-Mitte
        ctx.fillStyle = "#6B3E1E";
        ctx.beginPath();
        ctx.arc(0, -3, 7.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Kleiner goldener Glitzer-Stern zeigt an: "Ich bin reif zum Ernten!"
      const glitzer = 0.55 + Math.sin(jetzt * 0.008 + x) * 0.45;
      ctx.globalAlpha = glitzer;
      ctx.fillStyle = "#FFF7B0";
      ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("✦", 13, -12);
    }

    ctx.restore();
  }
}

// Schwebende kleine Texte (wie "+1 🥕" oder "💧") animieren
function starteSchwebeText(x, y, text, farbe = "#FFFFFF") {
  schwebeTexte.push({
    x,
    y,
    text,
    farbe,
    deckkraft: 1
  });
}

function aktualisiereUndZeichneSchwebeTexte() {
  for (let i = schwebeTexte.length - 1; i >= 0; i--) {
    const eintrag = schwebeTexte[i];
    eintrag.y -= 0.9;
    eintrag.deckkraft -= 0.018;

    if (eintrag.deckkraft <= 0) {
      schwebeTexte.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = eintrag.deckkraft;
    ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(45, 55, 45, 0.75)";
    ctx.strokeText(eintrag.text, eintrag.x, eintrag.y);
    ctx.fillStyle = eintrag.farbe;
    ctx.fillText(eintrag.text, eintrag.x, eintrag.y);
    ctx.restore();
  }
}

// Verarbeitet einen Klick im Gemüse-Garten (Pflanzen, Gießen oder Ernten!)
function klickImGemueseGarten(mausX, mausY) {
  let naechsterPlatz = null;
  let kleinsterAbstand = 28;

  for (const platz of gartenPlaetze) {
    const abstand = Math.hypot(mausX - platz.x, mausY - platz.y);
    if (abstand < kleinsterAbstand) {
      kleinsterAbstand = abstand;
      naechsterPlatz = platz;
    }
  }

  if (!naechsterPlatz) return;

  const jetzt = performance.now();

  if (!naechsterPlatz.pflanze) {
    // 1. Leeres Feld -> Neue Saat einpflanzen!
    const saat = SAAT_ARTEN[saatIndex];
    naechsterPlatz.pflanze = {
      art: saat.id,
      emoji: saat.emoji,
      gepflanztUm: jetzt,
      wachsBonusMs: 0
    };
    starteSchwebeText(naechsterPlatz.x, naechsterPlatz.y - 12, "🌱 Gepflanzt!", "#E9F8E3");
    speichereFarm();

    // Ein paar kleine Erdkrümel aufwirbeln
    for (let i = 0; i < 5; i++) {
      kruemel.push({
        x: naechsterPlatz.x,
        y: naechsterPlatz.y,
        tempoX: (Math.random() - 0.5) * 2.5,
        tempoY: -1.2 - Math.random() * 1.5,
        groesse: 2.2 + Math.random() * 1.5,
        farbe: "#5F3B20",
        deckkraft: 1
      });
    }
  } else if (holeWachstumsFortschritt(naechsterPlatz.pflanze, jetzt) >= 1) {
    // 2. Reife Pflanze -> Ernten & Münzen verdienen!
    const geerntet = naechsterPlatz.pflanze;
    const saatInfo = SAAT_ARTEN.find((s) => s.id === geerntet.art) || SAAT_ARTEN[0];
    naechsterPlatz.pflanze = null;

    ernteAnzahl += 1;
    muenzen += saatInfo.muenzen;
    aktualisiereAnzeigen();
    speichereFarm();
    starteSchwebeText(
      naechsterPlatz.x,
      naechsterPlatz.y - 14,
      `+1 ${geerntet.emoji}  +${saatInfo.muenzen} 🪙`,
      "#FFF59D"
    );

    const glitzerFarbe =
      geerntet.art === "karotte" ? "#FF8C32" : geerntet.art === "erdbeere" ? "#FF5964" : "#FFD93D";
    for (let i = 0; i < 7; i++) {
      kruemel.push({
        x: naechsterPlatz.x,
        y: naechsterPlatz.y - 4,
        tempoX: (Math.random() - 0.5) * 3.5,
        tempoY: -1.8 - Math.random() * 2.2,
        groesse: 2.8 + Math.random() * 2,
        farbe: glitzerFarbe,
        deckkraft: 1
      });
    }
  } else {
    // 3. Wachsende Pflanze -> Gießen macht sie 3 Sekunden schneller reif!
    naechsterPlatz.pflanze.wachsBonusMs += 3000;
    starteSchwebeText(naechsterPlatz.x, naechsterPlatz.y - 14, "💧 Gegossen!", "#B8E8FF");
    speichereFarm();

    for (let i = 0; i < 5; i++) {
      kruemel.push({
        x: naechsterPlatz.x + (Math.random() * 14 - 7),
        y: naechsterPlatz.y - 8,
        tempoX: (Math.random() - 0.5) * 2.2,
        tempoY: -1.5 - Math.random() * 1.6,
        groesse: 2.6 + Math.random() * 1.4,
        farbe: "#4EA8DE",
        deckkraft: 1
      });
    }
  }
}

// 3c. Einen gemütlichen Baum von oben zeichnen
function zeichneBaum(x, y, groesse = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(groesse, groesse);

  // Schatten unter dem Baum
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.arc(6, 8, 36, 0, Math.PI * 2);
  ctx.fill();

  // Dunkelgrüne Baumkrone außen
  ctx.fillStyle = "#3B8C36";
  const blaetter = [
    [-16, -8, 22], [14, -10, 21], [16, 12, 20], [-14, 14, 21], [0, -18, 20]
  ];
  for (const [bx, by, br] of blaetter) {
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hellere sonnige Blätter oben drauf
  ctx.fillStyle = "#56AE45";
  ctx.beginPath();
  ctx.arc(-5, -6, 19, 0, Math.PI * 2);
  ctx.arc(10, 2, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// 4. Ein komplettes Gehege mit Holzzaun, Gartentor und Schild zeichnen
function zeichneGehege(gehege) {
  const { x, y, breite, hoehe, name, torSeite } = gehege;

  // Holzlatten rundherum
  ctx.strokeStyle = ZAUN_FARBE;
  ctx.lineWidth = 8;
  ctx.strokeRect(x, y, breite, hoehe);

  // Helles Holztor auf der Seite zum Farmweg
  const torLaenge = 86;
  const torMitteY = y + hoehe / 2;
  const torX = torSeite === "rechts" ? x + breite : x;

  ctx.strokeStyle = "#C9935B";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(torX, torMitteY - torLaenge / 2);
  ctx.lineTo(torX, torMitteY + torLaenge / 2);
  ctx.stroke();

  // Zaunpfosten oben und unten
  ctx.fillStyle = ZAUN_PFOSTEN_FARBE;
  const anzahlOben = 11;
  for (let i = 0; i <= anzahlOben; i++) {
    const px = x + (breite / anzahlOben) * i;
    ctx.fillRect(px - 6, y - 6, 12, 12);
    ctx.fillRect(px - 6, y + hoehe - 6, 12, 12);
  }

  // Zaunpfosten links und rechts
  const anzahlSeite = 7;
  for (let i = 0; i <= anzahlSeite; i++) {
    const py = y + (hoehe / anzahlSeite) * i;
    ctx.fillRect(x - 6, py - 6, 12, 12);
    ctx.fillRect(x + breite - 6, py - 6, 12, 12);
  }

  // Zwei etwas größere Torpfosten neben dem Gartentor
  ctx.fillRect(torX - 8, torMitteY - torLaenge / 2 - 8, 16, 16);
  ctx.fillRect(torX - 8, torMitteY + torLaenge / 2 - 8, 16, 16);

  // Kleines Holzschild mit dem Namen des Geheges am oberen Zaun
  ctx.save();
  ctx.font = 'bold 15px "Segoe UI", Arial, sans-serif';
  const textBreite = ctx.measureText(name).width;
  const schildBreite = textBreite + 26;
  const schildHoehe = 28;
  const schildX = x + breite / 2;
  const schildY = y;

  ctx.fillStyle = "#FFFDF7";
  ctx.strokeStyle = ZAUN_PFOSTEN_FARBE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(schildX - schildBreite / 2, schildY - schildHoehe / 2, schildBreite, schildHoehe, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#4A3520";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, schildX, schildY + 0.5);
  ctx.restore();
}

// Berechnet, wie hoch ein Tier gerade wippt oder hüpft
function holeTierHoehe(tier) {
  const laufWippen = tier.laeuft ? Math.abs(Math.sin(tier.schrittZeit)) * 3.5 : 0;
  const freudenHuepfer = Math.sin(tier.huepfFortschritt * Math.PI) * 24;
  return laufWippen + freudenHuepfer;
}

// Prüft, ob eine Ente gerade mitten im blauen Teich schwimmt
function istImTeich(x, y) {
  const dx = (x - 430) / 185;
  const dy = (y - 945) / 105;
  return dx * dx + dy * dy <= 1;
}

// Zeichnet eine kleine Blüte für Hildegards Blumenkrone
function zeichneKronenBlume(x, y, farbe, mitteFarbe, groesse) {
  ctx.fillStyle = farbe;
  for (let i = 0; i < 5; i++) {
    const winkel = (i * Math.PI * 2) / 5;
    const bx = x + Math.cos(winkel) * (groesse * 1.25);
    const by = y + Math.sin(winkel) * (groesse * 1.25);
    ctx.beginPath();
    ctx.arc(bx, by, groesse, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = mitteFarbe;
  ctx.beginPath();
  ctx.arc(x, y, groesse * 0.78, 0, Math.PI * 2);
  ctx.fill();
}

// Zeichnet die süße Blumenkrone mit gelben und rosa Blumen auf dem Kopf
function zeichneBlumenkrone() {
  // Grüner Kranz-Stängel über der Stirn
  ctx.strokeStyle = "#4E9A32";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(21, -12);
  ctx.quadraticCurveTo(32, -20, 43, -12);
  ctx.stroke();

  // Kleine grüne Blättchen am Kranz
  ctx.fillStyle = "#6CC24A";
  const blaetter = [
    [24, -15, -0.6],
    [30, -18.5, -0.2],
    [35, -18.5, 0.2],
    [40, -15, 0.6]
  ];
  for (const [bx, by, drehung] of blaetter) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(drehung);
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.6, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fünf kleine gelbe und rosa Blümchen im Wechsel
  zeichneKronenBlume(21.5, -12.5, KRONE_FARBE_ROSA, "#FFF3B0", 2.0);
  zeichneKronenBlume(26.5, -16.5, KRONE_FARBE_GELB, "#FF9F43", 2.1);
  zeichneKronenBlume(32, -18, KRONE_FARBE_ROSA, "#FFF3B0", 2.5);
  zeichneKronenBlume(37.5, -16.5, KRONE_FARBE_GELB, "#FF9F43", 2.1);
  zeichneKronenBlume(42.5, -12.5, KRONE_FARBE_ROSA, "#FFF3B0", 2.0);
}

// 5. Ein süßes Schaf von oben zeichnen
function zeichneSchaf(tier, jetzt) {
  const groesse = SCHAF_GROESSE;
  const freutSich = jetzt < tier.freudeBis;
  const blinzelt = jetzt < tier.blinzeltBis;

  // Kleines Wippen beim Laufen + großer Freuden-Hüpfer beim Anklicken
  const hoehe = holeTierHoehe(tier);
  const beinBewegung = tier.laeuft ? Math.sin(tier.schrittZeit) * 3.5 : 0;

  ctx.save();
  ctx.translate(tier.x, tier.y);

  // Sanfter Schatten bleibt unten auf der Wiese (wird beim Hüpfen etwas kleiner)
  const schattenFaktor = Math.max(0.75, 1 - hoehe / 110);
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.ellipse(
    tier.blickLinks ? -2 : 2,
    15 * groesse,
    38 * groesse * schattenFaktor,
    22 * groesse * schattenFaktor,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Das Schaf hebt sich beim Wippen und Hüpfen leicht nach oben
  ctx.translate(0, -hoehe);
  ctx.scale(tier.blickLinks ? -groesse : groesse, groesse);

  // Vier kleine dunkle Hufe, die beim Laufen leicht mitwackeln
  ctx.fillStyle = "#3A3232";
  const hufe = [
    [-16 + beinBewegung, 19],
    [-5 - beinBewegung, 22],
    [10 + beinBewegung, 22],
    [20 - beinBewegung, 19]
  ];
  for (const [hx, hy] of hufe) {
    ctx.beginPath();
    ctx.ellipse(hx, hy, 5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Kleines flauschiges Schwänzchen hinten
  ctx.fillStyle = "#D8CFC0";
  ctx.beginPath();
  ctx.arc(-33, -1, 9.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.arc(-33, -1, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Hier zeichnen wir den flauschigen Wollkörper aus vielen weichen Kreisen
  const wollKugeln = [
    [-23, -6, 13],
    [-15, -16, 14],
    [0, -19, 15],
    [15, -15, 14],
    [23, -4, 13],
    [21, 9, 13],
    [8, 15, 14],
    [-9, 15, 14],
    [-22, 8, 13]
  ];

  // Erst ein sanfter Rand um die Wolle, damit sie schön auffällt
  ctx.fillStyle = "#D8CFC0";
  for (const [wx, wy, wr] of wollKugeln) {
    ctx.beginPath();
    ctx.arc(wx, wy, wr + 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dann die eigentliche flauschige Wolle füllen
  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.ellipse(0, -1, 24, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  for (const [wx, wy, wr] of wollKugeln) {
    ctx.beginPath();
    ctx.arc(wx, wy, wr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Zwei kleine Locken-Linien auf dem Rücken
  ctx.strokeStyle = "rgba(0, 0, 0, 0.12)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(-6, -4, 6, 0.2, 2.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(8, 3, 5, 0.4, 2.5);
  ctx.stroke();

  // Ohren links und rechts am Kopf
  function zeichneOhr(ox, oy, drehung) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(drehung);

    // Äußeres Ohr
    ctx.fillStyle = SCHAF_GESICHT_FARBE;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rosa Innenohr
    ctx.fillStyle = "#F4A6B8";
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 6, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  zeichneOhr(19, -11, -0.55);
  zeichneOhr(45, -11, 0.55);

  // Kopf vom Schaf
  ctx.fillStyle = SCHAF_GESICHT_FARBE;
  ctx.beginPath();
  ctx.ellipse(32, 0, 16, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flauschiger Woll-Puschel auf der Stirn
  const stirnWolle = [
    [25, -13, 6],
    [32, -15, 7],
    [39, -13, 6]
  ];
  ctx.fillStyle = "#D8CFC0";
  for (const [sx, sy, sr] of stirnWolle) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr + 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = tier.farbe;
  for (const [sx, sy, sr] of stirnWolle) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hildegards besondere gelb-rosa Blumenkrone (oder für alle Schafe, wenn im Laden gekauft!)
  if (tier.hatBlumenkrone || gekaufteExtras.has("blumenkronen")) {
    zeichneBlumenkrone();
  }

  // Augen: fröhlich lächelnd beim Streicheln, geschlossen beim Blinzeln oder große Glitzer-Augen
  const augen = [
    [26.5, -1.5],
    [37.5, -1.5]
  ];
  for (const [ax, ay] of augen) {
    if (freutSich) {
      // Fröhliche Lach-Augen (^ ^)
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(ax, ay + 1, 3.3, Math.PI + 0.35, -0.35);
      ctx.stroke();
    } else if (blinzelt) {
      // Kurz zugekniffene Augen beim Blinzeln
      ctx.strokeStyle = "#1E1A1A";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ax - 3.5, ay);
      ctx.lineTo(ax + 3.5, ay);
      ctx.stroke();
    } else {
      // Dunkles Glitzer-Auge
      ctx.fillStyle = "#1E1A1A";
      ctx.beginPath();
      ctx.arc(ax, ay, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Weißer Glanzpunkt
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(ax - 1.1, ay - 1.2, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Rosa Bäckchen
  ctx.fillStyle = freutSich ? "rgba(255, 120, 155, 0.85)" : "rgba(255, 143, 171, 0.65)";
  ctx.beginPath();
  ctx.ellipse(22, 4.5, 3.2, 2, 0, 0, Math.PI * 2);
  ctx.ellipse(42, 4.5, 3.2, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kleine rosa Nase
  ctx.fillStyle = "#F4A6B8";
  ctx.beginPath();
  ctx.ellipse(32, 4.5, 2.6, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Süßes kleines Lächeln
  ctx.strokeStyle = "#F7E6EA";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(32, 6.2, freutSich ? 4.3 : 3.5, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.restore();
}

// 5b. Ein süßes Huhn von oben zeichnen
function zeichneHuhn(tier, jetzt) {
  const freutSich = jetzt < tier.freudeBis;
  const blinzelt = jetzt < tier.blinzeltBis;
  const hoehe = holeTierHoehe(tier);
  const beinBewegung = tier.laeuft ? Math.sin(tier.schrittZeit) * 3 : 0;

  ctx.save();
  ctx.translate(tier.x, tier.y);

  // Kleiner Schatten auf der Wiese
  const schattenFaktor = Math.max(0.75, 1 - hoehe / 110);
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 12, 23 * schattenFaktor, 13 * schattenFaktor, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -hoehe);
  ctx.scale(tier.blickLinks ? -1 : 1, 1);

  // Kleine orange Füßchen
  ctx.strokeStyle = "#F4A236";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-4 + beinBewegung, 11);
  ctx.lineTo(-4 + beinBewegung, 18);
  ctx.moveTo(5 - beinBewegung, 11);
  ctx.lineTo(5 - beinBewegung, 18);
  ctx.stroke();

  // Kleine Schwanzfedern hinten
  ctx.fillStyle = "#CFC4B2";
  ctx.beginPath();
  ctx.ellipse(-20, -4, 8, 5, -0.5, 0, Math.PI * 2);
  ctx.ellipse(-21, 2, 8, 5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.ellipse(-19, -4, 6.5, 3.8, -0.5, 0, Math.PI * 2);
  ctx.ellipse(-20, 2, 6.5, 3.8, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Rundlicher Federkörper
  ctx.fillStyle = "#CFC4B2";
  ctx.beginPath();
  ctx.ellipse(-1, 1, 20.5, 15.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.ellipse(-1, 1, 19, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kleiner Flügel an der Seite
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.beginPath();
  ctx.ellipse(-3, 3, 11, 7, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Roter Kamm oben auf dem Kopf
  ctx.fillStyle = "#E63946";
  ctx.beginPath();
  ctx.arc(12, -16, 4.2, 0, Math.PI * 2);
  ctx.arc(16.5, -18, 4.6, 0, Math.PI * 2);
  ctx.arc(20.5, -15.5, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Kopf vom Huhn
  ctx.fillStyle = "#CFC4B2";
  ctx.beginPath();
  ctx.arc(15, -6, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.arc(15, -6, 10.6, 0, Math.PI * 2);
  ctx.fill();

  // Kleiner roter Kehllappen unterm Schnabel
  ctx.fillStyle = "#E63946";
  ctx.beginPath();
  ctx.arc(24, -1, 3, 0, Math.PI * 2);
  ctx.fill();

  // Oranger spitzer Schnabel
  ctx.fillStyle = "#FF9F1C";
  ctx.beginPath();
  ctx.moveTo(23, -8.5);
  ctx.lineTo(31, -5.5);
  ctx.lineTo(23, -2.5);
  ctx.closePath();
  ctx.fill();

  // Süßes Auge
  if (freutSich) {
    ctx.strokeStyle = "#1E1A1A";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(18, -7, 3, Math.PI + 0.3, -0.3);
    ctx.stroke();
  } else if (blinzelt) {
    ctx.strokeStyle = "#1E1A1A";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(15, -7.5);
    ctx.lineTo(21, -7.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#1E1A1A";
    ctx.beginPath();
    ctx.arc(18, -7.5, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(17.1, -8.5, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosa Bäckchen
  ctx.fillStyle = "rgba(255, 143, 171, 0.7)";
  ctx.beginPath();
  ctx.ellipse(14.5, -3, 3, 1.9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// 5c. Eine süße Ente von oben zeichnen (kann sogar im Teich schwimmen!)
function zeichneEnte(tier, jetzt) {
  const freutSich = jetzt < tier.freudeBis;
  const blinzelt = jetzt < tier.blinzeltBis;
  const schwimmt = istImTeich(tier.x, tier.y);
  const hoehe = schwimmt
    ? Math.sin(tier.huepfFortschritt * Math.PI) * 20 + Math.sin(jetzt * 0.005 + tier.x) * 1.5
    : holeTierHoehe(tier);
  const beinBewegung = tier.laeuft ? Math.sin(tier.schrittZeit) * 3 : 0;

  ctx.save();
  ctx.translate(tier.x, tier.y);

  if (schwimmt) {
    // Sanfte weiße Wasserwellen rund um die schwimmende Ente
    const welle = Math.sin(jetzt * 0.006 + tier.y) * 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 6, 27 + welle, 15 + welle * 0.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Kleiner Schatten auf der Wiese
    const schattenFaktor = Math.max(0.75, 1 - hoehe / 110);
    ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 12, 24 * schattenFaktor, 13 * schattenFaktor, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.translate(0, -hoehe);
  ctx.scale(tier.blickLinks ? -1 : 1, 1);

  // Orange Schwimmfüßchen (nur sichtbar, wenn die Ente an Land watschelt)
  if (!schwimmt) {
    ctx.fillStyle = "#FF9F1C";
    ctx.beginPath();
    ctx.ellipse(-5 + beinBewegung, 16, 5.5, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(6 - beinBewegung, 16, 5.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Kleiner spitzer Enten-Schwanz hinten
  ctx.fillStyle = "#D1C29B";
  ctx.beginPath();
  ctx.moveTo(-16, -4);
  ctx.lineTo(-27, -7);
  ctx.lineTo(-20, 5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.moveTo(-15, -3);
  ctx.lineTo(-25, -6);
  ctx.lineTo(-18, 4);
  ctx.closePath();
  ctx.fill();

  // Entenkörper
  ctx.fillStyle = "#D1C29B";
  ctx.beginPath();
  ctx.ellipse(-1, 2, 22, 14.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.ellipse(-1, 2, 20.5, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kleiner Flügel an der Seite
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.beginPath();
  ctx.ellipse(-3, 3.5, 12, 6.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Entenkopf
  ctx.fillStyle = "#D1C29B";
  ctx.beginPath();
  ctx.arc(15, -7, 12.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = tier.farbe;
  ctx.beginPath();
  ctx.arc(15, -7, 10.8, 0, Math.PI * 2);
  ctx.fill();

  // Kleiner frecher Feder-Puschel oben auf dem Kopf
  ctx.strokeStyle = tier.farbe;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(14, -17);
  ctx.quadraticCurveTo(12, -23, 17, -22);
  ctx.stroke();

  // Breiter, abgerundeter oranger Entenschnabel
  ctx.fillStyle = "#FF9F1C";
  ctx.beginPath();
  ctx.ellipse(27, -5.5, 7.5, 4, 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#D97B00";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(24, -5);
  ctx.lineTo(33, -4.5);
  ctx.stroke();

  // Süßes Auge
  if (freutSich) {
    ctx.strokeStyle = "#1E1A1A";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(18, -8.5, 3, Math.PI + 0.3, -0.3);
    ctx.stroke();
  } else if (blinzelt) {
    ctx.strokeStyle = "#1E1A1A";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(15, -9);
    ctx.lineTo(21, -9);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#1E1A1A";
    ctx.beginPath();
    ctx.arc(18, -9, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(17.1, -10, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosa Bäckchen
  ctx.fillStyle = "rgba(255, 143, 171, 0.7)";
  ctx.beginPath();
  ctx.ellipse(14.5, -4, 3, 1.9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Zeichnet das passende Tier (Schaf, Huhn oder Ente)
function zeichneTier(tier, jetzt) {
  if (tier.art === "schaf") {
    zeichneSchaf(tier, jetzt);
  } else if (tier.art === "huhn") {
    zeichneHuhn(tier, jetzt);
  } else {
    zeichneEnte(tier, jetzt);
  }
}

// 6. Namensschild über einem Tier zeichnen
function zeichneNamensschild(tier) {
  const hoehe = holeTierHoehe(tier);
  const abstandOben = tier.art === "schaf" ? 44 * SCHAF_GROESSE : 35;
  const schildX = tier.x;
  const schildY = Math.max(20, tier.y - abstandOben - hoehe);

  ctx.save();
  ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
  const textBreite = ctx.measureText(tier.name).width;
  const breite = textBreite + 20;
  const hoeheSchild = 24;
  const links = schildX - breite / 2;
  const oben = schildY - hoeheSchild / 2;

  // Gemütliches cremefarbenes Namensschild mit Holzrand
  ctx.fillStyle = "rgba(255, 253, 247, 0.92)";
  ctx.strokeStyle = ZAUN_FARBE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(links, oben, breite, hoeheSchild, 10);
  ctx.fill();
  ctx.stroke();

  // Name in der Mitte
  ctx.fillStyle = "#3A5A40";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(tier.name, schildX, schildY + 0.5);
  ctx.restore();
}

// 7. Sprechblase über einem Tier zeichnen
function zeichneSprechblase(tier, jetzt) {
  if (jetzt >= tier.freudeBis) return;

  const tierHoehe = holeTierHoehe(tier);
  const abstandOben = tier.art === "schaf" ? 80 * SCHAF_GROESSE : 70;
  const blaseX = tier.x + (tier.blickLinks ? -22 : 22);
  const blaseY = Math.max(24, tier.y - abstandOben - tierHoehe);

  ctx.save();
  ctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
  const textBreite = ctx.measureText(tier.aktuellerSpruch).width;
  const breite = Math.max(60, textBreite + 24);
  const hoehe = 32;
  const links = blaseX - breite / 2;
  const oben = blaseY - hoehe / 2;

  // Weiße Blase mit abgerundeten Ecken
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#3A5A40";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(links, oben, breite, hoehe, 12);
  ctx.fill();
  ctx.stroke();

  // Kleiner Pfeil nach unten zum Tier
  ctx.beginPath();
  ctx.moveTo(blaseX - 6, oben + hoehe - 1);
  ctx.lineTo(blaseX, oben + hoehe + 8);
  ctx.lineTo(blaseX + 6, oben + hoehe - 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Weiße Linie über der Kante, damit der Pfeil nahtlos aussieht
  ctx.fillRect(blaseX - 5, oben + hoehe - 3, 10, 4);

  // Text in der Sprechblase
  ctx.fillStyle = "#2F3E46";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(tier.aktuellerSpruch, blaseX, blaseY + 1);
  ctx.restore();
}

// 8. Eine leckere Karotte auf der Wiese zeichnen
function zeichneKarotte(x, y, skala) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(skala, skala);

  // Kleiner Schatten unter der Karotte
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 6, 13, 5, -0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(-0.45);

  // Grünes Kraut oben an der Karotte
  ctx.strokeStyle = "#3D9A3B";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(17, -5);
  ctx.moveTo(9, 0);
  ctx.lineTo(19, 0);
  ctx.moveTo(9, 0);
  ctx.lineTo(17, 5);
  ctx.stroke();

  // Oranger Karottenkörper
  ctx.fillStyle = "#FF8C32";
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.quadraticCurveTo(-2, -7.5, 10, -5);
  ctx.quadraticCurveTo(13, 0, 10, 5);
  ctx.quadraticCurveTo(-2, 7.5, -13, 0);
  ctx.closePath();
  ctx.fill();

  // Kleine Rillen auf der Karotte
  ctx.strokeStyle = "#E06D1B";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-3, -3.5);
  ctx.lineTo(-3, 2);
  ctx.moveTo(3, -4);
  ctx.lineTo(3, 3);
  ctx.stroke();

  ctx.restore();
}

// 9. Einen knackigen roten Apfel auf der Wiese zeichnen
function zeichneApfel(x, y, skala) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(skala, skala);

  // Kleiner Schatten unter dem Apfel
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Roter Apfel
  ctx.fillStyle = "#E63946";
  ctx.beginPath();
  ctx.arc(-2.5, 0, 8.5, 0, Math.PI * 2);
  ctx.arc(2.5, 0, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Weißer Glanzpunkt
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.beginPath();
  ctx.ellipse(-4.5, -3.5, 2.8, 1.6, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // Brauner Stiel
  ctx.strokeStyle = "#6F4E37";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(1, -13);
  ctx.stroke();

  // Kleines grünes Blatt
  ctx.fillStyle = "#4CAF50";
  ctx.beginPath();
  ctx.ellipse(5, -10.5, 4.5, 2.3, -0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Alle ausgelegten Leckerlis zeichnen
function zeichneFutter() {
  for (const futter of futterListe) {
    // Sanftes Aufploppen beim Hinlegen
    if (futter.skala < 1) {
      futter.skala = Math.min(1, futter.skala + 0.1);
    }

    if (futter.art === "karotte") {
      zeichneKarotte(futter.x, futter.y, futter.skala);
    } else {
      zeichneApfel(futter.x, futter.y, futter.skala);
    }
  }
}

// Kleine Mampf-Krümel fliegen lassen
function aktualisiereUndZeichneKruemel() {
  for (let i = kruemel.length - 1; i >= 0; i--) {
    const k = kruemel[i];
    k.x += k.tempoX;
    k.y += k.tempoY;
    k.tempoY += 0.08;
    k.deckkraft -= 0.025;

    if (k.deckkraft <= 0) {
      kruemel.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = k.deckkraft;
    ctx.fillStyle = k.farbe;
    ctx.beginPath();
    ctx.arc(k.x, k.y, k.groesse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Startet kleine Herzchen über einem Tier
function starteHerzenFuer(tier, anzahl) {
  for (let i = 0; i < anzahl; i++) {
    herzen.push({
      x: tier.x + (Math.random() * 44 - 22),
      y: tier.y - 25 - i * 8,
      tempoY: 0.7 + Math.random() * 0.5,
      deckkraft: 1,
      groesse: 16 + Math.random() * 6
    });
  }
}

// 7. Schwebende Herzchen zeichnen und nach oben bewegen
function aktualisiereUndZeichneHerzen() {
  for (let i = herzen.length - 1; i >= 0; i--) {
    const herz = herzen[i];
    herz.y -= herz.tempoY;
    herz.x += Math.sin(herz.y * 0.08) * 0.4;
    herz.deckkraft -= 0.014;

    if (herz.deckkraft <= 0) {
      herzen.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = herz.deckkraft;
    ctx.fillStyle = "#FF6B9A";
    ctx.font = `${herz.groesse}px "Segoe UI", Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("♥", herz.x, herz.y);
    ctx.restore();
  }
}

// Prüft, ob ein Punkt sicher innerhalb eines bestimmten Geheges liegt
function istImGehege(x, y, gehege, abstand = 20) {
  return (
    x >= gehege.x + abstand &&
    x <= gehege.x + gehege.breite - abstand &&
    y >= gehege.y + abstand &&
    y <= gehege.y + gehege.hoehe - abstand
  );
}

// Ein neues zufälliges Ziel innerhalb des eigenen Geheges aussuchen
function neuesZielWaehlen(tier) {
  const abstand = tier.art === "schaf" ? 68 : 48;
  const g = tier.gehege;
  tier.zielX = g.x + abstand + Math.random() * (g.breite - abstand * 2);
  tier.zielY = g.y + abstand + Math.random() * (g.hoehe - abstand * 2);
  tier.laeuft = true;
}

// Findet das Leckerli im Gehege dieses Tieres, das am nächsten liegt
function findeNaechstesFutterIndex(tier) {
  let besterIndex = -1;
  let kleinsterAbstand = Infinity;

  for (let i = 0; i < futterListe.length; i++) {
    const futter = futterListe[i];
    if (!istImGehege(futter.x, futter.y, tier.gehege, 18)) continue;

    const abstand = Math.hypot(futter.x - tier.x, futter.y - tier.y);
    if (abstand < kleinsterAbstand) {
      kleinsterAbstand = abstand;
      besterIndex = i;
    }
  }
  return besterIndex;
}

// Ein Tier mampft ein Leckerli auf!
function futterMampfen(tier, index, jetzt) {
  const futter = futterListe[index];
  futterListe.splice(index, 1);

  gemampftAnzahl += 1;
  muenzen += MUENZEN_FUER_FUETTERN;
  aktualisiereAnzeigen();
  speichereFarm();

  tier.aktuellerSpruch = MAMPF_SPRUCH;
  tier.freudeBis = jetzt + 1600;
  tier.huepfFortschritt = 0.85;
  starteHerzenFuer(tier, 2);
  starteSchwebeText(futter.x, futter.y - 12, `+${MUENZEN_FUER_FUETTERN} 🪙`, "#FFF59D");

  // Ein paar fröhliche Mampf-Krümel fliegen lassen
  const kruemelFarbe = futter.art === "karotte" ? "#FF8C32" : "#E63946";
  for (let i = 0; i < 6; i++) {
    kruemel.push({
      x: futter.x,
      y: futter.y,
      tempoX: (Math.random() - 0.5) * 3.2,
      tempoY: -1.5 - Math.random() * 2,
      groesse: 2.5 + Math.random() * 2,
      farbe: kruemelFarbe,
      deckkraft: 1
    });
  }

  // Wenn kein Futter mehr in diesem Gehege liegt, kurz satt ausruhen
  if (findeNaechstesFutterIndex(tier) === -1) {
    tier.laeuft = false;
    tier.wartetBis = jetzt + 1600;
  }
}

// Bewegt ein Tier Stück für Stück durch sein Gehege
function aktualisiereTier(tier, jetzt) {
  // Blinzeln steuern
  if (jetzt >= tier.naechstesBlinzeln) {
    tier.blinzeltBis = jetzt + 140;
    tier.naechstesBlinzeln = jetzt + 2400 + Math.random() * 2800;
  }

  // Freuden-Hüpfer abspielen
  if (tier.huepfFortschritt > 0) {
    tier.huepfFortschritt = Math.max(0, tier.huepfFortschritt - 0.045);
  }

  // Wenn Futter im eigenen Gehege liegt, flitzt das Tier direkt dorthin!
  const futterIndex = findeNaechstesFutterIndex(tier);
  if (futterIndex !== -1) {
    const zielFutter = futterListe[futterIndex];
    tier.laeuft = true;

    const mundAbstand = tier.art === "schaf" ? 28 * SCHAF_GROESSE : 22;
    const mundX = tier.x + (tier.blickLinks ? -mundAbstand : mundAbstand);
    const mundY = tier.y + 2;
    const abstandMund = Math.hypot(zielFutter.x - mundX, zielFutter.y - mundY);
    const abstandMitte = Math.hypot(zielFutter.x - tier.x, zielFutter.y - tier.y);

    if (abstandMund < 22 || abstandMitte < 28) {
      futterMampfen(tier, futterIndex, jetzt);
      return;
    }

    const abstandX = zielFutter.x - tier.x;
    const abstandY = zielFutter.y - tier.y;
    const futterTempo = tier.tempo * 1.45;

    tier.x += (abstandX / abstandMitte) * futterTempo;
    tier.y += (abstandY / abstandMitte) * futterTempo;
    tier.schrittZeit += 0.22;

    if (Math.abs(abstandX) > 4) {
      tier.blickLinks = abstandX < 0;
    }
    return;
  }

  // Sonst gemütlich spazieren oder kurz Pause machen
  if (!tier.laeuft) {
    if (jetzt >= tier.wartetBis) {
      neuesZielWaehlen(tier);
    }
    return;
  }

  const abstandX = tier.zielX - tier.x;
  const abstandY = tier.zielY - tier.y;
  const entfernung = Math.hypot(abstandX, abstandY);

  if (entfernung <= tier.tempo + 1) {
    // Am Ziel angekommen – jetzt kurz ausruhen!
    tier.x = tier.zielX;
    tier.y = tier.zielY;
    tier.laeuft = false;
    tier.wartetBis = jetzt + 1800 + Math.random() * 2500;
  } else {
    // Einen kleinen Schritt Richtung Ziel machen
    tier.x += (abstandX / entfernung) * tier.tempo;
    tier.y += (abstandY / entfernung) * tier.tempo;
    tier.schrittZeit += 0.16;

    // Tier schaut immer in die Richtung, in die es läuft
    if (Math.abs(abstandX) > 2) {
      tier.blickLinks = abstandX < 0;
    }
  }
}

// Prüft, ob ein Klick oder Fingertipp genau auf einem bestimmten Tier landet
function istAufTier(tier, mausX, mausY) {
  const versatzX = tier.art === "schaf" ? 10 * SCHAF_GROESSE : 4;
  const radius = tier.art === "schaf" ? 55 * SCHAF_GROESSE : 40;
  const mitteX = tier.x + (tier.blickLinks ? -versatzX : versatzX);
  const mitteY = tier.y;
  return Math.hypot(mausX - mitteX, mausY - mitteY) < radius;
}

// Maus- oder Fingerposition passend zur Leinwand umrechnen
function holeMausPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height)
  };
}

// Mit gedrückter Maus über die große Farm ziehen (auf dem iPad übernimmt das Wischen der Browser selbst!)
let ziehtGerade = false;
let hatGezogen = false;
let ziehStartX = 0;
let ziehStartY = 0;
let startScrollLinks = 0;
let startScrollOben = 0;

farmFenster.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  ziehtGerade = true;
  hatGezogen = false;
  ziehStartX = event.clientX;
  ziehStartY = event.clientY;
  startScrollLinks = farmFenster.scrollLeft;
  startScrollOben = farmFenster.scrollTop;
});

window.addEventListener("pointermove", (event) => {
  if (!ziehtGerade || event.pointerType !== "mouse") return;
  const wegX = event.clientX - ziehStartX;
  const wegY = event.clientY - ziehStartY;

  if (Math.hypot(wegX, wegY) > 6) {
    hatGezogen = true;
    farmFenster.classList.add("zieht");
    farmFenster.scrollLeft = startScrollLinks - wegX;
    farmFenster.scrollTop = startScrollOben - wegY;
  }
});

function beendeZiehen() {
  ziehtGerade = false;
  farmFenster.classList.remove("zieht");
}

window.addEventListener("pointerup", beendeZiehen);
window.addEventListener("pointercancel", beendeZiehen);

// Auch mit den Pfeiltasten oder WASD über die Farm scrollen (außer beim Namen eintippen!)
const gedrueckteTasten = new Set();
window.addEventListener("keydown", (event) => {
  if (document.activeElement && document.activeElement.tagName === "INPUT") {
    return;
  }
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }
  gedrueckteTasten.add(event.key.toLowerCase());
});

window.addEventListener("keyup", (event) => {
  gedrueckteTasten.delete(event.key.toLowerCase());
});

function aktualisiereTastenScroll() {
  if (!tierModal.classList.contains("versteckt") || !ladenModal.classList.contains("versteckt")) {
    return;
  }
  const scrollTempo = 10;
  if (gedrueckteTasten.has("arrowright") || gedrueckteTasten.has("d")) {
    farmFenster.scrollLeft += scrollTempo;
  }
  if (gedrueckteTasten.has("arrowleft") || gedrueckteTasten.has("a")) {
    farmFenster.scrollLeft -= scrollTempo;
  }
  if (gedrueckteTasten.has("arrowdown") || gedrueckteTasten.has("s")) {
    farmFenster.scrollTop += scrollTempo;
  }
  if (gedrueckteTasten.has("arrowup") || gedrueckteTasten.has("w")) {
    farmFenster.scrollTop -= scrollTempo;
  }
}

// Klick auf ein Tier = Streicheln, Klick in ein Gehege = Futter hinlegen!
canvas.addEventListener("click", (event) => {
  // Wenn du die Karte gerade gezogen hast, legen wir dabei kein Futter ab
  if (hatGezogen) {
    hatGezogen = false;
    return;
  }

  const maus = holeMausPosition(event);

  // Prüfen, ob eines der Tiere angeklickt wurde (von vorne nach hinten)
  const sortiertVorne = [...tiereListe].sort((a, b) => b.y - a.y);
  for (const tier of sortiertVorne) {
    if (istAufTier(tier, maus.x, maus.y)) {
      tier.aktuellerSpruch = tier.spruch;
      tier.freudeBis = performance.now() + 1800;
      tier.huepfFortschritt = 1;
      starteHerzenFuer(tier, 3);
      return;
    }
  }

  // Wenn im Gemüse-Garten geklickt wurde: Pflanzen, Gießen oder Ernten!
  if (istImGehege(maus.x, maus.y, gemueseGarten, 12)) {
    klickImGemueseGarten(maus.x, maus.y);
    return;
  }

  // Sonst prüfen, ob der Klick in einem der Tier-Gehege liegt -> Futter hinlegen
  for (const gehege of [schafWeide, huehnerGehege, entenGehege]) {
    if (istImGehege(maus.x, maus.y, gehege, 26)) {
      futterListe.push({
        x: maus.x,
        y: maus.y,
        art: ausgewaehltesFutter,
        skala: 0.2
      });
      break;
    }
  }
});

// Alles zusammen in der richtigen Reihenfolge malen
function zeichneWelt(jetzt) {
  zeichneWiese();
  zeichneFarmweg();
  zeichneGehegeDetails();
  zeichneGartenPflanzen(jetzt);

  // Grasbüschel auf der ganzen Farm verteilen
  const bueschelOrte = [
    [130, 125], [260, 185], [510, 130], [700, 145],
    [150, 310], [330, 265], [570, 290], [720, 360],
    [230, 445], [460, 420], [640, 450],
    [1060, 150], [1340, 140], [1640, 170], [1080, 410], [1390, 440],
    [140, 760], [690, 740], [150, 1050], [710, 1060],
    [1040, 1090], [1420, 725], [1690, 880]
  ];
  for (const [x, y] of bueschelOrte) {
    zeichneGrasbueschel(x, y);
  }

  // Bunte Blümchen auf deiner Farm (inklusive deiner Flieder-Blume!)
  zeichneBlume(140, 160, "#FFFFFF");
  zeichneBlume(175, 190, "#FFB3C6");
  zeichneBlume(630, 175, "#FFFFFF");
  zeichneBlume(670, 210, "#B8E0FF");
  zeichneBlume(210, 355, "#FFFFFF");
  zeichneBlume(540, 395, "#FFB3C6");
  zeichneBlume(470, 145, "#FFFFFF");
  zeichneBlume(400, 250, "#C792EA");
  zeichneBlume(1070, 310, "#FFFFFF");
  zeichneBlume(1630, 230, "#FFD93D");
  zeichneBlume(180, 860, "#FFB3C6");
  zeichneBlume(690, 990, "#FFFFFF");
  zeichneBlume(1230, 720, "#B8E0FF");
  zeichneBlume(1670, 1090, "#FFB3C6");

  // Extra Regenbogen-Blumenwiese (wenn im Farm-Laden gekauft!)
  if (gekaufteExtras.has("blumenwiese")) {
    const extraBlumen = [
      [110, 260, "#FF6B6B"], [290, 150, "#FFD93D"], [540, 240, "#C792EA"], [740, 460, "#4EA8DE"],
      [350, 480, "#FF8FAB"], [1040, 220, "#FFD93D"], [1260, 175, "#FF6B6B"], [1440, 260, "#C792EA"],
      [1680, 420, "#B8E0FF"], [1190, 485, "#FF8FAB"], [135, 970, "#FFD93D"], [240, 1110, "#C792EA"],
      [620, 770, "#FF6B6B"], [740, 1080, "#FFD93D"], [1030, 1120, "#FF8FAB"], [1360, 1130, "#4EA8DE"],
      [250, 576, "#FFD93D"], [610, 576, "#FF8FAB"], [1180, 695, "#C792EA"], [1560, 695, "#B8E0FF"]
    ];
    for (const [bx, by, farbe] of extraBlumen) {
      zeichneBlume(bx, by, farbe);
    }
  }

  // Alle 4 Gehege mit Holzzäunen, Toren und Schildern zeichnen
  for (const gehege of gehegeListe) {
    zeichneGehege(gehege);
  }

  // Gekaufte rote Farm-Scheune auf der Schaf-Weide
  if (gekaufteExtras.has("scheune")) {
    zeichneScheune(650, 118);
  }

  // Ein paar gemütliche Bäume an den Ecken und am Farmweg
  zeichneBaum(28, 40, 0.9);
  zeichneBaum(1768, 45, 0.95);
  zeichneBaum(30, 1205, 0.95);
  zeichneBaum(1765, 1200, 1.0);
  zeichneBaum(845, 580, 0.72);
  zeichneBaum(955, 690, 0.75);

  zeichneFutter();

  // Alle Tiere von hinten nach vorne malen, damit sie sich sauber überdecken
  const tiereSortiert = [...tiereListe].sort((a, b) => a.y - b.y);
  for (const tier of tiereSortiert) {
    zeichneTier(tier, jetzt);
  }
  for (const tier of tiereSortiert) {
    zeichneNamensschild(tier);
  }

  aktualisiereUndZeichneKruemel();
  aktualisiereUndZeichneHerzen();
  aktualisiereUndZeichneSchwebeTexte();

  for (const tier of tiereSortiert) {
    zeichneSprechblase(tier, jetzt);
  }
}

// Die Spiel-Schleife: malt das Bild wie ein Daumenkino immer wieder neu!
function spielSchleife(jetzt) {
  aktualisiereTastenScroll();
  for (const tier of tiereListe) {
    aktualisiereTier(tier, jetzt);
  }
  zeichneWelt(jetzt);
  requestAnimationFrame(spielSchleife);
}

// Gespeicherten Spielstand laden, Anzeigen aktualisieren und Spiel starten
ladeFarm();
aktualisiereAnzeigen();
setInterval(speichereFarm, 5000);
requestAnimationFrame(spielSchleife);
