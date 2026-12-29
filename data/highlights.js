/* The short edit for each museum: five to eight works, shown in walking order (the app sorts them by room).
   why = one line for the list. crop = [x%, y%, zoom] for the thumbnail. first = which "look" line to show early on the work's page. */
window.ROME_HIGHLIGHTS = {
  borghese: { note: "Six works, in the order you'll walk past them.", time: "2 hours", works: {
    david: { why: "Michelangelo's David thinks about it. This one is halfway through the throw.", crop: [48, 28, 1.35] },
    apollo: { why: "A girl turns into a tree while you watch. If you only have energy for one, make it this.", crop: [56, 25, 1.3], first: 0 },
    proserpina: { why: "Pluto's fingers sink into her thigh, and it's all marble.", crop: [58, 27, 1.35] },
    goliath: { why: "The severed head is Caravaggio's own face. He was wanted for murder.", crop: [62, 48, 1.5] },
    deposition: { why: "Raphael painted it for a mother whose son was murdered. A cardinal had it taken at night.", crop: [34, 44, 1.75] },
    sacred: { why: "A wedding picture, and an argument about which woman is which that never ended.", crop: [28, 40, 3.4] }
  } },
  barberini: { note: "Seven works, in the order you'll walk past them.", works: { velata: {}, providence: {}, fornarina: {}, henry: {}, narcissus: {}, judith: {}, urban: {} } },
  vatican: { note: "Eight works, in the order you'll walk past them. It's a long walk.", works: { transfig: {}, laocoon: {}, apollo: {}, torso: {}, maps: {}, athens: {}, ceiling: {}, judgement: {} } },
  capitoline: { note: "Eight works, in the order you'll walk past them.", works: { spinario: { crop: [32, 45, 2] }, wolf: { crop: [34, 45, 1.7] }, medusa: { crop: [50, 38, 1.2] }, marcus: { crop: [42, 40, 1.25] }, fortune: { crop: [45, 42, 1.7] }, forumview: { crop: [52, 45, 1.7] }, venus: { crop: [46, 24, 1.7] }, gaul: { crop: [26, 42, 1.7] } } },
  doria: { note: "Seven works, in the order you'll walk past them.", works: { innocent: { crop: [43, 30, 1.4] }, berninipope: { crop: [50, 36, 1.5] }, mirrorhall: {}, flight: { crop: [48, 42, 1.7] }, magdalene: { crop: [50, 48, 1.3] }, salome: { crop: [48, 45, 1.1] }, double: { crop: [27, 32, 2] } } }
};
/* Studio photographs: the main picture for a sculpture. Close-ups still use the modern colour photo in ROME_IMAGES. */
window.ROME_PLATES = { borghese: {
 "apollo": {
  "src": "img/apollo-studio-m.jpg",
  "sm": "img/apollo-studio-s.jpg",
  "big": "img/apollo-studio-l.jpg",
  "w": 960,
  "h": 1588,
  "lic": "Public domain",
  "licurl": "",
  "by": "James Anderson",
  "page": "https://commons.wikimedia.org/wiki/File:Apollo_and_Daphne_by_Bernini_(Galleria_Borghese).jpg",
  "edits": "cropped, one tone for the set"
 },
 "david": {
  "src": "img/david-studio-m.jpg",
  "sm": "img/david-studio-s.jpg",
  "big": "img/david-studio-l.jpg",
  "w": 960,
  "h": 1245,
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "by": "Photographer not recorded, Rijksmuseum",
  "page": "https://commons.wikimedia.org/wiki/File:Sculptuur_van_David_N._1534_Roma._Museo_della_Villa_Borghese._Davide_(di_Bernini)_(titel_op_object),_RP-F-00-5345-62.jpg",
  "edits": "cropped, one tone for the set"
 },
 "proserpina": {
  "src": "img/proserpina-studio-m.jpg",
  "sm": "img/proserpina-studio-s.jpg",
  "big": "img/proserpina-studio-l.jpg",
  "w": 960,
  "h": 1900,
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "by": "Photographer not recorded, Rijksmuseum",
  "page": "https://commons.wikimedia.org/wiki/File:Beeldhouwwerk_Pluto_en_Proserpina_ROMA._Galleria_Borghese_-_Ratto_di_Proserpina._(Bernini.)_(titel_op_object),_RP-F-F01141-EU_(cropped).jpg",
  "edits": "cropped, one tone for the set"
 }
} };
