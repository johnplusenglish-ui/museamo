/* Floor plans, simplified from the museums' official map (mappa_musei_vaticani.pdf, museivaticani.va).
   North at the top. Units are a 100-wide grid. Only the wings on this guide's route are drawn. */
window.ROME_PLANS = window.ROME_PLANS || {};
window.ROME_PLANS.vatican = [
  { name: "First floor", sub: "Entrance, statues, and the way to the Sistine Chapel", rooms: [
    { id: "apoxy", t: "Pio-Clementino", x: 0, y: 0, w: 26, h: 34 },
    { t: "Chiaramonti corridor", x: 26, y: 0, w: 74, h: 7 },
    { id: "niche", t: "Pinecone Courtyard", x: 26, y: 7, w: 30, h: 27, open: 1 },
    { id: "newwing", t: "New Wing", x: 56, y: 7, w: 16, h: 27 },
    { id: "saints", t: "Borgia", x: 82, y: 7, w: 18, h: 20 },
    { t: "Library corridor", x: 26, y: 34, w: 74, h: 7 },
    { id: "e2", t: "Egyptian", x: 0, y: 34, w: 26, h: 14 },
    { id: "ceiling", t: "Sistine Chapel", x: 76, y: 44, w: 24, h: 22 },
    { id: "spiral", t: "Spiral stair", x: 0, y: 48, w: 22, h: 12 },
    { t: "Way in and out", x: 0, y: 60, w: 22, h: 20, open: 1 },
    { id: "p8", t: "Pinacoteca", x: 22, y: 48, w: 18, h: 32 },
    { t: "Square Garden", x: 42, y: 50, w: 28, h: 28, open: 1 }
  ] },
  { name: "Second floor", sub: "The long galleries and the Raphael Rooms", rooms: [
    { t: "Stairs up", x: 0, y: 0, w: 14, h: 14 },
    { id: "candelabra", t: "Candelabra", x: 14, y: 0, w: 19, h: 12 },
    { id: "tapestries", t: "Tapestries", x: 33, y: 0, w: 19, h: 12 },
    { id: "maps", t: "Gallery of Maps", x: 52, y: 0, w: 26, h: 12 },
    { t: "Immaculate", x: 78, y: 0, w: 22, h: 30 },
    { id: "fire", t: "Fire", x: 10, y: 30, w: 17, h: 14 },
    { id: "segnatura", t: "Segnatura", x: 27, y: 30, w: 17, h: 14 },
    { id: "heliodorus", t: "Heliodorus", x: 44, y: 30, w: 17, h: 14 },
    { id: "constantine", t: "Constantine", x: 61, y: 30, w: 17, h: 14 },
    { t: "Down to Borgia and Sistine", x: 10, y: 50, w: 50, h: 10, open: 1 }
  ] }
];
