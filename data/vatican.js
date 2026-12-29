/* Vatican Museums. Rooms and display checked against the museums' own site, museivaticani.va, December 2026.
   The online catalogue sits behind a bot check, so the room pages on the main site were used instead. */
window.ROME = window.ROME || { museums: [] };
window.ROME.museums.push({
  id: "vatican",
  ready: true,
  ticketUrl: "https://tickets.museivaticani.va/home",
  bookingNote: "This is the museums' only official ticket site. Others copy its name and charge more.",
  name: "Vatican Museums",
  short: "Vatican",
  kicker: "Musei Vaticani",
  tagline: "Twenty museums in a row, from Egypt to Raphael, ending under Michelangelo's ceiling.",
  span: "500 to today",
  cover: "cover",
  inside: "inside",
  stone: "lapis",
  intro: "This isn't one museum. It's about twenty, joined by corridors, and everyone ends up walking the same road to the Sistine Chapel. So don't fight it. Start with the paintings near the door, then follow the statues, the long galleries and Raphael's rooms. You'll reach Michelangelo tired, and that's fine. Sit down when you get there.",
  floors: [
    {
      id: "pinacoteca", name: "The Pinacoteca", where: "Pinacoteca",
      sub: "The picture gallery, in its own building by the entrance",
      rooms: [
        { id: "p2", stone: "giallo", num: "II", name: "13th to 15th century", works: ["stefaneschi"] },
        { id: "p4", stone: "lapis", num: "IV", name: "15th to 16th century", works: ["melozzo"] },
        { id: "p8", stone: "porfido", num: "VIII", name: "16th century", works: ["foligno", "transfig"] },
        { id: "p9", stone: "verde", num: "IX", name: "15th to 16th century", works: ["jerome"] },
        { id: "p12", stone: "nero", num: "XII", name: "17th century", works: ["entomb"] }
      ]
    },
    {
      id: "pigna", name: "Courtyard of the Pinecone", where: "Courtyard of the Pinecone",
      sub: "Fresh air, a bench, and a giant bronze pine cone",
      rooms: [
        { id: "niche", stone: "giallo", num: "", name: "Terrace of the Niche", works: ["pigna"] }
      ]
    },
    {
      id: "egypt", name: "Egyptian Museum", where: "Egyptian Museum",
      sub: "Coffins, gods and a queen, collected by the popes",
      rooms: [
        { id: "e2", stone: "lapis", num: "II", name: "Funerary customs", works: ["djedmut"] },
        { id: "e3", stone: "porfido", num: "III", name: "The Serapeum of Canopus", works: ["antinous"] },
        { id: "e5", stone: "verde", num: "V", name: "Statuary", works: ["tuya"] }
      ]
    },
    {
      id: "chiaramonti", name: "Chiaramonti and the New Wing", where: "Chiaramonti Museum",
      sub: "A long corridor of statues, and a gallery built for the best",
      rooms: [
        { id: "newwing", stone: "nero", num: "", name: "The New Wing", works: ["augustus", "nile"] }
      ]
    },
    {
      id: "pio", name: "Pio-Clementino Museum", where: "Pio-Clementino Museum",
      sub: "The famous statues, in rooms built for them in the 1700s",
      rooms: [
        { id: "apoxy", stone: "giallo", num: "", name: "Cabinet of the Apoxyomenos", works: ["apoxy"] },
        { id: "octagon", stone: "lapis", num: "", name: "Octagonal Court", works: ["apollo", "laocoon", "perseus"] },
        { id: "animals", stone: "porfido", num: "", name: "Hall of the Animals", works: ["animals"] },
        { id: "statues", stone: "verde", num: "", name: "Gallery of Statues", works: ["ariadne"] },
        { id: "muses", stone: "giallo", num: "", name: "Hall of the Muses", works: ["torso"] },
        { id: "round", stone: "nero", num: "", name: "Round Room", works: ["hercules", "basin"] },
        { id: "cross", stone: "porfido", num: "", name: "Greek Cross Hall", works: ["helena", "constantia"] }
      ]
    },
    {
      id: "galleries", name: "The long galleries", where: "second floor",
      sub: "Up the stairs and along three corridors toward Raphael",
      rooms: [
        { id: "candelabra", stone: "verde", num: "", name: "Gallery of the Candelabra", works: ["candelabra"] },
        { id: "tapestries", stone: "giallo", num: "", name: "Gallery of Tapestries", works: ["resurrection"] },
        { id: "maps", stone: "lapis", num: "", name: "Gallery of Maps", works: ["maps", "latium"] }
      ]
    },
    {
      id: "raphael", name: "Raphael Rooms", where: "Raphael Rooms",
      sub: "Pope Julius II's apartment, painted by Raphael and his workshop",
      rooms: [
        { id: "constantine", stone: "porfido", num: "", name: "Hall of Constantine", works: ["milvian"] },
        { id: "heliodorus", stone: "nero", num: "", name: "Room of Heliodorus", works: ["heliodorus", "bolsena", "peter"] },
        { id: "segnatura", stone: "giallo", num: "", name: "Room of the Segnatura", works: ["disputation", "athens", "parnassus"] },
        { id: "fire", stone: "verde", num: "", name: "Room of the Fire in the Borgo", works: ["fire"] }
      ]
    },
    {
      id: "borgia", name: "Borgia Apartment", where: "Borgia Apartment",
      sub: "The Borgia pope's rooms, on the way down to the chapel",
      rooms: [
        { id: "saints", stone: "lapis", num: "", name: "Room of the Saints", works: ["catherine"] }
      ]
    },
    {
      id: "sistine", name: "Sistine Chapel", where: "Sistine Chapel",
      sub: "No photos and no talking. Look up first, then at the altar wall",
      rooms: [
        { id: "ceiling", stone: "porfido", num: "", name: "The ceiling", works: ["ceiling", "adam", "delphic", "jonah"] },
        { id: "walls", stone: "giallo", num: "", name: "The side walls", works: ["temptations", "korah", "keys"] },
        { id: "altar", stone: "nero", num: "", name: "The altar wall", works: ["judgement"] }
      ]
    },
    {
      id: "out", name: "The way out", where: "by the exit",
      sub: "One last thing to look at on the way down",
      rooms: [
        { id: "spiral", stone: "verde", num: "", name: "The spiral staircase", works: ["stair"] }
      ]
    }
  ],
  works: {
    stefaneschi: {
      title: "The Stefaneschi Triptych",
      artist: "Giotto and assistants",
      date: "about 1320",
      medium: "Tempera on wood",
      type: "Painting", wide: true, ownFrame: true,
      lead: "An altarpiece painted on both sides, so the priest and the crowd each got a picture. It stood in the old St Peter's, the church that was here before the one you know.",
      facts: [
        { k: "Who paid", t: "It's named after Cardinal Jacopo Stefaneschi, who had it painted for the old basilica of St Peter. He appears in it too, kneeling small at Christ's feet." },
        { k: "Two faces", t: "It's painted front and back. This is the front, with Christ enthroned. The back has St Peter enthroned, with the cardinal holding a tiny model of this very triptych." },
        { k: "Two deaths", t: "The side panels show how Rome's two great saints died. Peter was crucified upside down, at his own request. Paul, a Roman citizen, got the quicker death: beheading." },
        { k: "Giotto's team", t: "The museum says Giotto did it with his assistants. That was normal. A big workshop job like this was shared out, with the master on the important parts." },
        { k: "Rome in the background", t: "Look for a pyramid next to Peter's cross. Medieval Rome had two, and painters used them to show the martyrdom happened here, in this city." }
      ],
      look: [
        "Peter on his cross, upside down, in the left panel.",
        "The pyramid beside him. It tells you this is Rome.",
        "Christ enthroned in the middle, surrounded by angels.",
        "The kneeling cardinal at the foot of the throne. He's the one who paid.",
        "Paul's beheading in the right panel.",
        "The Madonna in the strip along the bottom, with the apostles."
      ]
    },
    melozzo: {
      title: "An Angel Playing the Lute",
      artist: "Melozzo da Forlì",
      date: "about 1480",
      medium: "Fresco fragment, removed from a wall",
      type: "Painting", ownFrame: true,
      lead: "A piece of a wall painting that no longer exists. The church it was in got rebuilt, and someone had the sense to cut the best bits out first.",
      facts: [
        { k: "Saved from the rubble", t: "Melozzo painted the Ascension of Christ in the apse of the church of the Santi Apostoli in Rome. The fresco was destroyed in 1711. Fourteen fragments of apostles and angel musicians survived, and they're all here in this room." },
        { k: "And Christ?", t: "The figure of Christ from the middle of the same fresco is in the Quirinal Palace, the Italian president's residence, across the city." },
        { k: "A future pope", t: "The church had just been restored for Cardinal Giuliano della Rovere. He'd become Julius II, the pope who hired Michelangelo and Raphael. You'll meet him again in the Raphael Rooms." },
        { k: "Seen from below", t: "Melozzo was a follower of Piero della Francesca and loved perspective. These figures were painted to be seen from far below, so they're strongly foreshortened." },
        { k: "Cutting out a fresco", t: "A fresco is part of the wall, so you can't just lift it off. The paint layer is glued to cloth and peeled away, or the plaster is sawn out. You can see the rough edges." }
      ],
      look: [
        "The round rosette in the body of the lute.",
        "The tight blond curls, each one painted separately.",
        "The deep blue wing feathers at the top.",
        "The ragged edges of plaster where the fragment was cut out.",
        "The cracks across the blue sky. This was once part of a wall."
      ]
    },
    foligno: {
      title: "Madonna of Foligno",
      artist: "Raphael",
      date: "1511 to 1512",
      medium: "Tempera grassa on wood, moved onto canvas",
      type: "Painting",
      lead: "A thank-you note. A man's house was hit by lightning and he survived, so he paid Raphael to paint the Virgin who saved him.",
      facts: [
        { k: "The lightning", t: "Sigismondo de' Conti, a humanist from Foligno, believed the Virgin saved his house when it was struck by lightning. You can see the town in the background, with the strike coming down." },
        { k: "Who's who", t: "Sigismondo kneels on the right, presented by St Jerome in a cardinal's red. John the Baptist, in animal skins, points up at the vision. St Francis kneels beside him." },
        { k: "The blank sign", t: "The little angel in the middle holds a tablet with nothing written on it. The museum thinks it was meant to record the wish the Virgin granted. It was never filled in." },
        { k: "A long trip", t: "It was painted for the high altar of Santa Maria in Aracoeli, on the Capitoline Hill. In 1565 it went to a convent in Foligno. Napoleon took it to Paris in 1797, and it came here in 1816." },
        { k: "From wood to canvas", t: "In Paris the paint was moved off its wooden panel onto canvas. Restorers did this a lot then. It sounds terrifying, and it was." }
      ],
      look: [
        "The little angel holding the blank tablet.",
        "The town in the distance, with the rainbow and the ball of fire falling.",
        "Sigismondo, kneeling with his hands together.",
        "John the Baptist, pointing up at the Virgin.",
        "The faces of tiny angels hidden in the clouds around her."
      ]
    },
    transfig: {
      title: "The Transfiguration",
      artist: "Raphael",
      date: "1516 to 1520",
      medium: "Tempera grassa on wood",
      type: "Painting",
      lead: "Raphael's last painting. Two stories at once: a miracle in light at the top, and chaos in the dark below. He died before anyone could argue about it.",
      facts: [
        { k: "A competition", t: "Cardinal Giulio de' Medici ordered two altarpieces for his cathedral in Narbonne, in France. He gave one to Raphael and the other, the Raising of Lazarus, to his rival Sebastiano del Piombo. That one's now in London." },
        { k: "Two stories", t: "At the top, Christ rises in glory between Moses and Elijah. Below, the apostles left behind meet a boy possessed by a demon, whom they can't cure. Christ will cure him when he comes down the mountain." },
        { k: "Never sent", t: "Raphael died in 1520. The cardinal kept the painting for himself and later gave it to San Pietro in Montorio. It went to Paris in 1797 and came back in 1816." },
        { k: "The verdict", t: "Vasari, the 16th century biographer of artists, called it the most famous, most beautiful and most divine of Raphael's works." },
        { k: "Over his body", t: "Vasari also says it hung above Raphael's body as he lay in state. Not a bad last word." }
      ],
      look: [
        "Christ floating in light at the top, arms open.",
        "The possessed boy on the right, eyes rolling, arms jerking.",
        "The three apostles on the hilltop, dazzled and covering their eyes.",
        "The kneeling woman in front, turning to point at the boy.",
        "All the pointing hands below. Everyone's pointing, and nobody knows what to do."
      ]
    },
    jerome: {
      title: "Saint Jerome",
      artist: "Leonardo da Vinci",
      date: "about 1481 to 1482",
      medium: "Oil on wood, unfinished",
      type: "Painting",
      lead: "An unfinished painting that lets you watch Leonardo think. Some parts are nearly done, others are just a drawing. It was found cut into pieces.",
      facts: [
        { k: "The scholar", t: "Jerome translated the Bible into Latin in the 4th century. Painters usually show him either studying or doing penance in the desert. This is the desert." },
        { k: "Stopped halfway", t: "Different parts are at different stages. That's why the museum calls it valuable for understanding how Leonardo worked: you can see the layers he built up." },
        { k: "Cut into five", t: "It was found by Cardinal Joseph Fesch, Napoleon's uncle. The story says he found it in two pieces. In fact it had been cut into five." },
        { k: "Bought by a pope", t: "After Fesch died it was auctioned and sold several times. Pope Pius IX bought it for the Vatican in 1856." },
        { k: "Same years, same hand", t: "The museum dates it to 1481 or 1482 because it's so close to Leonardo's Adoration of the Magi in Florence, another unfinished picture from those years." }
      ],
      look: [
        "Jerome's face, hollow-cheeked and in pain.",
        "The tendons in his neck. Leonardo studied anatomy, and it shows.",
        "His outstretched arm, barely sketched in. He'd be holding a stone to beat his chest.",
        "The lion along the bottom, still just an outline.",
        "The misty rocks at top left, painted further than the rest."
      ]
    },
    entomb: {
      title: "The Entombment",
      artist: "Caravaggio",
      date: "1600 to 1604",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "Caravaggio puts the slab right at your feet, so you're standing in the grave. The dead Christ is being lowered toward you.",
      facts: [
        { k: "Made for a chapel", t: "It was painted for the Vittrice family chapel in the Chiesa Nuova, Santa Maria in Vallicella, a short walk from Piazza Navona. A copy hangs there now." },
        { k: "The stone", t: "The slab isn't a tomb lid. It's the Anointing Stone, where Christ's body was laid and prepared. Its sharp corner sticks out at you, out of the picture." },
        { k: "Dead weight", t: "Nicodemus, holding the legs, looks straight out at you. John holds the shoulders. Look at the effort. Caravaggio wanted a real body with real weight." },
        { k: "To Paris and back", t: "Like the Raphaels, it went to Paris in 1797 after the Treaty of Tolentino, and came back to Rome in 1817." },
        { k: "Three Marys", t: "The Virgin is the old woman in the veil. Mary Magdalene bows her head. Mary of Cleophas throws her arms up to the sky." }
      ],
      look: [
        "Christ's hand hanging down, fingertips touching the stone.",
        "Nicodemus, looking right out at you.",
        "Mary of Cleophas, arms flung up.",
        "The corner of the slab, pushing out of the picture toward you.",
        "The Virgin's veil, and her tired old face.",
        "The little plant growing at the bottom left."
      ]
    },
    pigna: {
      title: "The Pinecone",
      artist: "Roman bronze casters",
      date: "2nd century AD",
      medium: "Bronze",
      type: "Antiquity",
      lead: "A bronze pine cone about four metres tall. It was a Roman fountain, then it stood outside old St Peter's for centuries, and now it's the mascot of the courtyard.",
      facts: [
        { k: "A fountain", t: "It was a Roman fountain from the Campo Marzio, near the Pantheon. Water came out of the top through the scales." },
        { k: "At St Peter's", t: "In the Middle Ages it stood in the courtyard in front of old St Peter's. Pilgrims for hundreds of years saw it on the way in." },
        { k: "Moved in 1608", t: "When old St Peter's came down to make room for the new one, the pine cone was moved here, in 1608. The courtyard is named after it." },
        { k: "Dante saw it", t: "Dante compares the face of a giant in Hell to the pine cone of St Peter's. So it was famous enough by 1300 for readers to know its size." },
        { k: "The niche", t: "The giant niche behind it was designed by Pirro Ligorio in 1562. The two peacocks beside it are copies. The bronze originals are in the New Wing." }
      ],
      look: [
        "The scales, each one a little bronze spout.",
        "The peacock on the left. It's a copy of a Roman one.",
        "The carved base under it, with figures in relief.",
        "The tip, where the water came out.",
        "The curved wall of Ligorio's niche behind it."
      ]
    },
    djedmut: {
      title: "Coffin of Djedmut",
      artist: "Theban workshop",
      date: "22nd Dynasty, about 900 BC",
      medium: "Painted and varnished wood",
      type: "Antiquity", wide: true,
      lead: "A coffin made to look like the woman inside it. She was a singer in a temple, and her face has stayed calm for nearly three thousand years.",
      facts: [
        { k: "Who she was", t: "Djedmut was a singer of the god Amun-Ra at Thebes, in southern Egypt. Temple singers were often women from good families." },
        { k: "A yellow coffin", t: "The museum calls it a yellow coffin. That's a style from Thebes in this period: a yellow background, covered in small coloured pictures, then varnished." },
        { k: "Why a face", t: "The lid is shaped like a person so the spirit could recognise its body. The face is a mask, idealised and calm, not a portrait." },
        { k: "Crowded with gods", t: "Every bit of the surface is filled with gods, symbols and spells to protect her on the way to the afterlife. Nothing is just decoration." },
        { k: "Why it's here", t: "Popes collected Egyptian things because of Rome's own Egyptian craze. Emperors brought obelisks and statues from Egypt. Pope Gregory XVI opened this museum in 1839." }
      ],
      look: [
        "Her face, with the big black-lined eyes.",
        "The long lappets of her wig, falling past her shoulders.",
        "The red braces crossed over her chest.",
        "The wide collar, rows of tiny coloured beads.",
        "The yellow ground and the shine of the old varnish."
      ]
    },
    antinous: {
      title: "Antinous as Osiris",
      artist: "Roman sculptor",
      date: "about 131 to 138 AD",
      medium: "Marble",
      type: "Antiquity",
      lead: "An Egyptian god with a Greek face. It's Antinous, the young favourite of the emperor Hadrian, who drowned in the Nile and was made a god.",
      facts: [
        { k: "A drowning", t: "Antinous drowned in the Nile in 130 AD. Hadrian was devastated, named a city after him and had him worshipped as a god across the empire." },
        { k: "As Osiris", t: "In Egypt, the drowned were linked with Osiris, god of the dead and rebirth. So here Antinous wears Egyptian dress: the striped headcloth and kilt." },
        { k: "From Hadrian's Villa", t: "It was found in 1740 at Hadrian's Villa, outside Tivoli. This room recreates part of the villa's Canopus, a pool and temple in Egyptian style." },
        { k: "A Roman Egypt", t: "This is a Roman's idea of Egypt. The pose is stiff and Egyptian, but the face and body are Greek and soft." },
        { k: "How it got here", t: "It went first to the Capitoline Museums in 1742 and came to the Vatican in 1838, just before this museum opened." }
      ],
      look: [
        "The pleated Egyptian headcloth, framing a Greek face.",
        "The pleated kilt.",
        "His clenched fists, held at his sides.",
        "His left foot forward. That's the standard Egyptian stride.",
        "The tree trunk behind his leg. Marble needed the support, bronze wouldn't."
      ]
    },
    tuya: {
      title: "Statue of Queen Tuya",
      artist: "Egyptian sculptor",
      date: "about 1390 to 1280 BC",
      medium: "Granite",
      type: "Sculpture",
      lead: "A queen who's had two names. The statue was made for one queen and then reused for another, the mother of Ramesses II.",
      facts: [
        { k: "Reused", t: "The museum says it was carved for Queen Tiye, wife of Amenhotep III, and later reused by Ramesses II for his own mother, Tuya. Pharaohs did this a lot." },
        { k: "A daughter behind her", t: "On the pillar at her back there's a small figure of Henutmire, a princess of the royal family. You'll need to walk round to see it." },
        { k: "Carried to Rome", t: "It was brought to Rome in antiquity, probably by the emperor Caligula, and set up in the Gardens of Sallust. It was found there in 1714." },
        { k: "In the Vatican", t: "It came to the Vatican in 1839, the year the Egyptian Museum opened." },
        { k: "Hard stone", t: "Granite is very hard to carve. Look how crisp the details still are after more than three thousand years." }
      ],
      look: [
        "The tall crown on her head.",
        "Her face, carved first for Queen Tiye.",
        "Her arm across her chest.",
        "Her left foot forward, the Egyptian stride.",
        "Walk round the back for Princess Henutmire on the pillar."
      ]
    },
    augustus: {
      title: "Augustus of Prima Porta",
      artist: "Roman sculptor",
      date: "early 1st century AD",
      medium: "Marble",
      type: "Antiquity",
      lead: "Rome's first emperor, posed like a general giving a speech. Every detail on him is propaganda, and it still works.",
      facts: [
        { k: "Found at his wife's house", t: "It was found in 1863 at the Villa of Livia, his wife, at Prima Porta just north of Rome. That's where its name comes from." },
        { k: "The breastplate", t: "The relief on his chest shows a Parthian handing back Roman standards. Rome lost them at Carrhae in 53 BC. Augustus got them back by diplomacy, and made sure everyone knew." },
        { k: "Gods all over", t: "The museum points out the sky god at the top of the breastplate and Earth at the bottom. Augustus stands at the centre of the whole world." },
        { k: "Bare feet", t: "He's barefoot, which is how Romans showed gods and heroes. The little Cupid on a dolphin is there because his family claimed descent from Venus." },
        { k: "A Greek body", t: "The museum says the pose copies the Doryphoros, a famous Greek statue of a spear bearer. The statue was also painted once, and traces of colour survive." }
      ],
      look: [
        "His raised right arm. He's addressing his troops.",
        "The Parthian handing back the standard, in the middle of the breastplate.",
        "The sky god spreading his cloak at the top of the breastplate.",
        "Cupid riding a dolphin by his leg.",
        "His bare feet."
      ]
    },
    nile: {
      title: "The Nile",
      artist: "Roman sculptor",
      date: "1st century AD",
      medium: "Marble",
      type: "Antiquity", wide: true,
      lead: "The river Nile as a big, relaxed old man, covered in children. Count them. There are sixteen.",
      facts: [
        { k: "Sixteen children", t: "The sixteen little boys stand for the sixteen cubits the Nile had to rise in its yearly flood. That's about eight metres. Less meant famine, more meant disaster." },
        { k: "Found in 1513", t: "It was dug up in 1513 in the Campo Marzio, near the temple of Isis and Serapis, the Egyptian gods worshipped in Rome." },
        { k: "Egyptian clues", t: "He leans on a sphinx and holds a horn of plenty. The flood made Egypt rich, and Egypt fed Rome." },
        { k: "The base", t: "Look at the sides of the base. They show life on the river: pygmies, hippos and crocodiles. It's a Roman cartoon of Egypt." },
        { k: "The New Wing", t: "This gallery was built by Raffaele Stern and opened in 1822. It's about 68 metres long, with niches for the best of the statues." }
      ],
      look: [
        "His head, crowned and calm.",
        "The children climbing all over him.",
        "The sphinx he's leaning on.",
        "The horn of plenty, spilling fruit.",
        "The river scenes carved round the base."
      ]
    },
    apoxy: {
      title: "The Apoxyomenos",
      artist: "Roman copy of a Greek bronze by Lysippus",
      date: "about 50 AD, from an original of about 320 BC",
      medium: "Marble",
      type: "Antiquity",
      lead: "An athlete scraping off sweat and oil after exercise. It's an ordinary moment, and that was new.",
      facts: [
        { k: "What he's doing", t: "Greek athletes oiled their skin before exercise. Afterwards they scraped it off with a curved metal tool called a strigil. Apoxyomenos means the scraper." },
        { k: "Lysippus", t: "The original was a bronze by Lysippus, Alexander the Great's favourite sculptor, from about 320 BC. This is a Roman copy in marble." },
        { k: "Found in Trastevere", t: "It was found in 1849 in Trastevere, across the river from the centre." },
        { k: "Longer, smaller head", t: "Lysippus made heads smaller and bodies longer than earlier sculptors. That's why he looks taller and lighter than older statues." },
        { k: "Into your space", t: "His arm sticks straight out toward you. Older statues stayed in a flat front view. This one makes you walk round it." }
      ],
      look: [
        "His arm thrust straight out toward you.",
        "His other hand, where he holds the strigil.",
        "His small head.",
        "The square stump on his leg. It's a marble support a bronze wouldn't need.",
        "The tree trunk beside his leg, holding the weight."
      ]
    },
    apollo: {
      title: "Apollo Belvedere",
      artist: "Roman copy, probably of a bronze by Leochares",
      date: "2nd century AD, from an original of about 330 BC",
      medium: "Marble",
      type: "Antiquity",
      lead: "For three hundred years this was the most famous statue in the world. People came to Rome just to see it.",
      facts: [
        { k: "In the courtyard since 1508", t: "Found in Rome in about 1489, it was in this courtyard by 1508. It's one of the first statues the popes put here, and gave the courtyard its fame." },
        { k: "Who made it", t: "It's a Roman copy of a Greek bronze from about 330 BC, probably by Leochares. Apollo has just shot an arrow." },
        { k: "Worshipped", t: "In the 1700s the German writer Winckelmann called it the highest ideal of art. Artists copied it everywhere." },
        { k: "A new hand", t: "The museum restored it in 2019 and gave it a carbon fibre support inside. The left hand was replaced with a cast of an ancient hand found at Baia, near Naples." },
        { k: "Older repairs", t: "Montorsoli, an assistant of Michelangelo, restored the missing arms in 1532 and 1533." }
      ],
      look: [
        "His outstretched left hand. He's just let go of the bow.",
        "The strap across his chest, for his quiver.",
        "His cloak, thrown over his arm.",
        "His sandals.",
        "The tree trunk behind him, holding up the marble.",
        "The knot of curls on top of his head.",
        "His right hand, a later restoration, resting on the trunk."
      ]
    },
    laocoon: {
      title: "Laocoön and His Sons",
      artist: "Agesander, Athenodoros and Polydorus of Rhodes",
      date: "about 40 to 30 BC",
      medium: "Marble",
      type: "Antiquity",
      lead: "A priest and his sons, crushed by sea snakes. When it came out of the ground in 1506, Michelangelo was there to see it.",
      facts: [
        { k: "The story", t: "Laocoön was a Trojan priest who warned his people not to trust the Greeks' wooden horse. The gods sent two sea serpents to kill him and his sons." },
        { k: "Found in a vineyard", t: "It was found in 1506 on the Esquiline Hill, in the vineyard of Felice De Fredis. Julius II sent his architect Giuliano da Sangallo to look, and Michelangelo went with him." },
        { k: "Named by Pliny", t: "The Roman writer Pliny praised a Laocoön by three sculptors from Rhodes. Sangallo recognised it straight away." },
        { k: "The lost arm", t: "Laocoön's right arm was missing, and for centuries he had a straight, outstretched one. In 1905 Ludwig Pollak found the real arm, bent back, in a shop. It was refitted in 1957." },
        { k: "Pain as art", t: "It became the model of how to show suffering in stone. Artists from Michelangelo onward borrowed from it." }
      ],
      look: [
        "Laocoön's face, mouth open, eyes up.",
        "His bent right arm, the one found in 1905.",
        "His hand gripping the snake.",
        "The younger son, already caught.",
        "The elder son, still trying to free his foot."
      ]
    },
    perseus: {
      title: "Perseus Triumphant",
      artist: "Antonio Canova",
      date: "1800 to 1801",
      medium: "Marble",
      type: "Sculpture",
      lead: "A modern statue on an ancient stage. Canova made it when Napoleon had taken the Apollo to Paris, and it took the empty spot.",
      facts: [
        { k: "Filling a gap", t: "Napoleon took the Apollo Belvedere and the Laocoön to Paris in 1797. Pius VII bought Canova's Perseus and put it on the Apollo's pedestal. Rome had to show something." },
        { k: "Copying the Apollo", t: "Look at the pose. Canova based it closely on the Apollo you've just seen. He was openly competing with the most famous statue in the world." },
        { k: "Medusa", t: "Perseus holds up the head of Medusa, whose look turned people to stone. He killed her by looking only at her reflection." },
        { k: "Who Canova was", t: "Antonio Canova was the leading sculptor in Europe. You can see more of his work at the Galleria Borghese." },
        { k: "Canova got the statues back", t: "After Napoleon fell, Canova went to Paris in 1815 to bring the pope's art home. He got most of it back." }
      ],
      look: [
        "Medusa's head, with the snakes in her hair.",
        "The winged cap on his head.",
        "The hooked sword in his other hand.",
        "His cloak, hanging off his arm.",
        "Compare him with the Apollo across the court. Same pose, nearly."
      ]
    },
    animals: {
      title: "Hall of the Animals",
      artist: "Francesco Antonio Franzoni and workshop",
      date: "late 1700s",
      medium: "Marble and coloured stones",
      type: "Sculpture", wide: true,
      lead: "A stone zoo. Pope Pius VI filled two rooms with animals, some ancient, some new, many a bit of both.",
      facts: [
        { k: "A stone zoo", t: "There are dogs, goats, bulls, lions, birds and hunting scenes, packed onto shelves and the floor." },
        { k: "Old and new", t: "Many were assembled from ancient fragments, finished by Franzoni and his workshop. It's hard to tell where the Roman part stops." },
        { k: "Coloured stone", t: "Franzoni used coloured marbles to match the animals. A grey stone for a grey animal, a spotted one for a spotted one." },
        { k: "Pius VI", t: "Pius VI, pope from 1775 to 1799, built much of this museum. His name appears in inscriptions all through these rooms." },
        { k: "Look at the floor", t: "The floors are worth a look too, laid with coloured marble and mosaic." }
      ],
      look: [
        "The big hunting group in the middle.",
        "The ram, standing on its own.",
        "The shelves of smaller animals.",
        "The mosaic floor.",
        "The coloured stones used for fur and feathers."
      ]
    },
    ariadne: {
      title: "Sleeping Ariadne",
      artist: "Roman sculptor",
      date: "2nd century AD",
      medium: "Marble",
      type: "Antiquity", wide: true,
      lead: "For two hundred years people thought this was Cleopatra, dying. She's actually Ariadne, asleep and just abandoned.",
      facts: [
        { k: "The story", t: "Ariadne helped Theseus kill the Minotaur and escape the labyrinth. He sailed off with her, then left her asleep on the island of Naxos. The god Dionysus found her there." },
        { k: "Not Cleopatra", t: "She wears a bracelet shaped like a snake. People took it for the asp that killed Cleopatra. The archaeologist Visconti later worked out who she really was." },
        { k: "Bought by Julius II", t: "Julius II bought her in 1512. She was one of the first statues in the papal collection." },
        { k: "In this niche since 1779", t: "She's lain in this niche since 1779. The red background is a wash over an older painted Egyptian scene." },
        { k: "Sleep", t: "Ancient sculptors loved sleeping figures. They let them show a body completely at rest, and the drapery falling where it likes." }
      ],
      look: [
        "Her face, resting on her hand.",
        "Her arm thrown back over her head.",
        "The heavy folds of her dress.",
        "The red wall of the niche behind her."
      ]
    },
    torso: {
      title: "The Belvedere Torso",
      artist: "Apollonios, son of Nestor, of Athens",
      date: "1st century BC",
      medium: "Marble",
      type: "Antiquity",
      lead: "No head, no arms, half the legs. And yet Michelangelo loved it, and you'll see it again on the Sistine ceiling.",
      facts: [
        { k: "Signed", t: "The sculptor signed the rock: Apollonios, son of Nestor, from Athens. Signed ancient statues are rare." },
        { k: "Who is it?", t: "The museum says the favourite idea is Ajax, the Greek hero, thinking about killing himself after losing Achilles' armour. Others thought Hercules." },
        { k: "Michelangelo's teacher", t: "Michelangelo studied it closely. The twisting male bodies on the Sistine ceiling come from here. The story says he refused to complete it, because it was perfect." },
        { k: "In the Vatican", t: "It was in the papal collection by the 1530s. Today it stands in the Hall of the Muses, which opened in 1784." },
        { k: "What's missing", t: "Without a head or arms, all the meaning is in the twist of the body. Try to work out the pose from the muscles." }
      ],
      look: [
        "The signature on the rock at the front.",
        "The twist of the stomach muscles.",
        "The animal skin he sits on.",
        "The broken thighs. Where were his legs going?",
        "PIUS SEXTUS on the wall above. Pius VI built this room."
      ]
    },
    hercules: {
      title: "Gilded Hercules",
      artist: "Roman bronze casters",
      date: "2nd century AD",
      medium: "Gilded bronze",
      type: "Antiquity",
      lead: "A gold-covered giant that was struck by lightning in ancient Rome and buried on purpose. It turned up again in 1864.",
      facts: [
        { k: "Hit by lightning", t: "The museum says it was struck by lightning in antiquity. Romans treated a thing hit by lightning as sacred, so it was buried where it fell." },
        { k: "The burial", t: "It was buried in a small pit closed with slabs marked FCS, for fulgur conditum summanium: lightning buried here, for the god of the night sky." },
        { k: "Found in 1864", t: "It was found in 1864 near Campo de' Fiori, in the heart of the old city." },
        { k: "Gold", t: "It's bronze covered with real gold. Most of the gilding has worn away, but enough remains to imagine it shining." },
        { k: "His story", t: "He holds the golden apples of the Hesperides, one of his labours, and wears the skin of the Nemean lion, his first." }
      ],
      look: [
        "The golden apples in his hand.",
        "The lion skin, with the lion's head and paws.",
        "His club.",
        "The patches where the gold has worn off.",
        "His small, calm face."
      ]
    },
    basin: {
      title: "The Porphyry Basin",
      artist: "Roman stone carvers",
      date: "Roman, probably 2nd century AD",
      medium: "Red porphyry",
      type: "Antiquity", wide: true,
      lead: "A bowl you could take a bath in, with a dozen friends. It's cut from a single block of the hardest, most expensive stone in Rome.",
      facts: [
        { k: "Huge", t: "The museum gives it a circumference of 13 metres. It was carved from one piece of stone." },
        { k: "Imperial stone", t: "Red porphyry came from a single quarry in the Egyptian desert. Only emperors could use it. Purple meant power." },
        { k: "A little Pantheon", t: "Michelangelo Simonetti built the Round Room in 1779, modelled on the Pantheon, with a dome and an oculus." },
        { k: "Mosaics", t: "The floor has ancient mosaics from Otricoli, a Roman town north of Rome, with sea creatures and battles." },
        { k: "The giants", t: "Around the walls stand colossal statues and busts. It's one of the most theatrical rooms anywhere." }
      ],
      look: [
        "The rim of the basin. Walk round to get the size.",
        "The bronze feet it stands on.",
        "The mosaic floor around it.",
        "The colossal statues in their niches."
      ]
    },
    helena: {
      title: "Sarcophagus of Helena",
      artist: "Roman sculptors",
      date: "early 4th century AD",
      medium: "Red porphyry",
      type: "Antiquity", wide: true,
      lead: "A coffin for the mother of the first Christian emperor, covered in battle scenes. It was probably made for a man.",
      facts: [
        { k: "Helena", t: "Helena was the mother of Constantine, the first Christian emperor. She's famous for travelling to Jerusalem to look for the cross." },
        { k: "Battles", t: "The museum says the military scenes suggest it was made for a man, probably Constantius Chlorus or Constantine himself, then used for her." },
        { k: "Roman horsemen", t: "Roman cavalry ride over the top, prisoners and dead barbarians lie below. It's a picture of victory." },
        { k: "Into the Vatican", t: "It came here in 1777. The lions on the corners were added by Franzoni when it was restored." },
        { k: "The hardest stone", t: "Porphyry is so hard it barely takes fine detail. Carving all these figures in it took years." }
      ],
      look: [
        "The Roman horsemen charging across the middle.",
        "The prisoners with their hands tied.",
        "The garlands on the lid.",
        "The figures sitting on top of the lid.",
        "The lion at the corner."
      ]
    },
    constantia: {
      title: "Sarcophagus of Constantia",
      artist: "Roman sculptors",
      date: "about 350 AD",
      medium: "Red porphyry",
      type: "Antiquity", wide: true,
      lead: "The coffin of Constantine's daughter, covered in cupids making wine. It looks pagan, and it's one of the first Christian imperial tombs.",
      facts: [
        { k: "Who she was", t: "Constantia was Constantine's daughter. She died in 354 and was buried in a round mausoleum on the Via Nomentana. The building still stands, as the church of Santa Costanza." },
        { k: "The grape harvest", t: "Little cupids harvest and tread grapes among vine scrolls. Wine had a new Christian meaning, but the pictures are old Roman ones." },
        { k: "Moved twice", t: "It was moved to Piazza San Marco in the 1460s. It came here in 1790, dragged, the museum says, by forty oxen." },
        { k: "Peacocks", t: "Along the bottom there are peacocks and a ram. Peacocks stood for eternal life, because people thought their flesh never rotted." },
        { k: "A pair", t: "This hall puts the two porphyry coffins of Constantine's family face to face. Compare the battles with the grapes." }
      ],
      look: [
        "The cupids harvesting grapes.",
        "The vine scrolls that fill the side.",
        "The mask on the lid, and the garland.",
        "The ram and the birds along the bottom."
      ]
    },
    candelabra: {
      title: "Gallery of the Candelabra",
      artist: "Pius VI's architects, painted under Leo XIII",
      date: "1785 to 1788, ceiling 1880s",
      medium: "Architecture, fresco and marble",
      type: "Architecture", wide: true,
      lead: "The first of three long corridors on the way to Raphael. It's named after the huge marble candlesticks between the arches.",
      facts: [
        { k: "The name", t: "The gallery is named after the ancient marble candelabra that stand between its columns. It's divided by arches into six sections." },
        { k: "Pius VI", t: "It was set up under Pius VI between 1785 and 1788, as part of his great expansion of the museum." },
        { k: "Painted later", t: "The ceiling was painted in the 1880s under Leo XIII, by Ludwig Seitz and Domenico Torti. So it's much newer than it looks." },
        { k: "Keep going", t: "Most people walk straight through. Slow down for the coloured marble columns and the statues in the side bays." },
        { k: "It's long", t: "These three galleries together are a few hundred metres. The Raphael Rooms are at the end." }
      ],
      look: [
        "The painted ceiling, from the 1880s.",
        "The arches and columns dividing the gallery.",
        "The statues along the side.",
        "The marble candelabra between the arches. You'll need to be there to see them.",
        "The far end. That's where you're going."
      ]
    },
    resurrection: {
      title: "The Resurrection",
      artist: "Workshop of Pieter van Aelst, from designs by Raphael's pupils",
      date: "1524 to 1531",
      medium: "Tapestry: wool, silk and gold thread",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A painting made of thread. It was woven in Brussels from designs drawn in Rome, and hung for the pope's ceremonies at Easter.",
      facts: [
        { k: "From Brussels", t: "It was woven in Brussels in the workshop of Pieter van Aelst, the best weaver in Europe. Van Aelst had also woven Raphael's tapestries for the Sistine Chapel." },
        { k: "The New School", t: "It belongs to the Life of Christ series, called the New School, designed by Raphael's pupils after his death. There were twelve, and eight are on show." },
        { k: "Easter", t: "These tapestries were hung for consistories, the pope's ceremonial meetings, at Easter. This one, the Resurrection, was the obvious choice." },
        { k: "Gold thread", t: "Look closely and you'll see gold thread worked into the highlights. Tapestry was more expensive than painting by far." },
        { k: "The ceiling", t: "The painted ceiling of the gallery was done by Bernardino Nocchi in 1788 and 1789." }
      ],
      look: [
        "Christ rising from the tomb.",
        "The banner with the red cross.",
        "The tomb lid, pushed aside.",
        "The soldiers on the right, startled.",
        "The guards on the left, shielding their eyes.",
        "The woven border running round the edge."
      ]
    },
    maps: {
      title: "Gallery of Maps",
      artist: "Egnazio Danti, Girolamo Muziano and Cesare Nebbia",
      date: "1578 to 1581",
      medium: "Fresco and stucco",
      type: "Architecture", wide: true, ownFrame: true,
      lead: "A corridor 120 metres long, lined with forty painted maps of Italy. Look up, too. The ceiling is gold.",
      facts: [
        { k: "Italy, all of it", t: "Forty maps show the regions of Italy. The museum says it was the first time the whole peninsula was shown as a single unit, centuries before the country existed." },
        { k: "Split by the mountains", t: "The Apennines run down the middle of Italy, so the maps are split too: one wall shows the regions on the Tyrrhenian side, the other the Adriatic side." },
        { k: "Fast work", t: "The gallery was built from 1578 to 1580 and the maps were painted in less than two years, by Girolamo Muziano and Cesare Nebbia and their team." },
        { k: "The geographer", t: "The maps were designed by Egnazio Danti, a friar and mathematician. You'll see his texts in cartouches on the maps." },
        { k: "The ceiling", t: "The vault has 51 scenes with stories of saints and miracles, each set near the region where it happened." }
      ],
      look: [
        "The ceiling scenes running all the way down.",
        "One ceiling panel, in its gold stucco frame.",
        "The blue seas of the wall maps.",
        "The map frames down the left wall."
      ]
    },
    latium: {
      title: "Latium and Sabina",
      artist: "Egnazio Danti, painted by the Gallery's team",
      date: "about 1580",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Find the map with Rome on it. Hills, rivers, towns and the coast, all drawn as if seen from a high mountain.",
      facts: [
        { k: "The region round Rome", t: "Latium is the land around Rome, now Lazio. Sabina is the hill country to the north-east." },
        { k: "City plans", t: "Some maps have a small plan of a main city in a corner. Look for the walled town inset at the bottom left." },
        { k: "Seen from above", t: "The maps mix a bird's eye view with a plan. Mountains are drawn as little hills, and rivers wind toward the sea." },
        { k: "Words too", t: "Danti's texts in the cartouches explain the region's history. It's a lesson as well as a map." },
        { k: "How accurate?", t: "Pretty good for the 1580s. The coastline would still be recognisable to you." }
      ],
      look: [
        "The title, LATIVM ET SABINA.",
        "The city plan in the bottom corner.",
        "The coat of arms and Danti's text.",
        "The rivers winding through the hills.",
        "The blue sea along the bottom."
      ]
    },
    milvian: {
      title: "The Battle of the Milvian Bridge",
      artist: "Giulio Romano, from Raphael's design",
      date: "about 1520 to 1524",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "The battle that made Rome Christian. Constantine wins, his rival drowns, and Raphael's pupils painted it after he died.",
      facts: [
        { k: "The battle", t: "In 312 AD Constantine fought his rival Maxentius at the Milvian Bridge, just north of Rome. Maxentius drowned in the Tiber." },
        { k: "The sign", t: "The night before, Constantine saw a cross in the sky with the words IN HOC SIGNO VINCES, in this sign you'll conquer. It's painted on the next wall." },
        { k: "After Raphael", t: "Raphael died in 1520 before the room was painted. His pupils did it, and the museum names Giulio Romano for this battle." },
        { k: "Real Rome", t: "The museum points out Monte Mario on the left, the hill north of the city. The battle is happening in a landscape you could visit." },
        { k: "Oil on the wall", t: "Restoration showed that Raphael himself had started painting two figures here, Comitas and Iustitia, in oil, straight onto the wall." }
      ],
      look: [
        "Constantine on his white horse, in the middle.",
        "Maxentius sinking in the river on the right.",
        "The angels in the sky above Constantine.",
        "Monte Mario on the left.",
        "Soldiers and horses in the river."
      ]
    },
    heliodorus: {
      title: "The Expulsion of Heliodorus",
      artist: "Raphael",
      date: "1511 to 1512",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A thief gets thrown out of the temple by a horseman from heaven. And on the left, the pope who paid for it is carried in to watch.",
      facts: [
        { k: "The story", t: "Heliodorus was sent to steal the treasure of the Temple in Jerusalem. In answer to the high priest's prayers, a heavenly rider knocked him down." },
        { k: "The message", t: "Julius II wanted the message clear: God protects the Church's property. He was fighting wars to win back papal land." },
        { k: "The pope watches", t: "Julius II is carried in on his chair on the left. He's watching a Bible story as if he were there." },
        { k: "Raphael carries him", t: "The museum says one of the chair bearers is Raphael himself and another is the engraver Marcantonio Raimondi." },
        { k: "Movement", t: "Compare this with the calm Room of the Segnatura. Here everything rushes. Raphael was changing style." }
      ],
      look: [
        "Julius II on his chair, on the left.",
        "The chair bearers. One of them is Raphael.",
        "The horseman charging in from the right.",
        "Heliodorus on the ground, with the stolen gold.",
        "The high priest praying at the altar, far back."
      ]
    },
    bolsena: {
      title: "The Mass at Bolsena",
      artist: "Raphael",
      date: "1512 to 1514",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Raphael had an awkward wall with a window off-centre. He used it as a stage.",
      facts: [
        { k: "The miracle", t: "In 1263 a priest who doubted the bread really became Christ's body was saying Mass at Bolsena. Blood dripped from the host onto the cloth." },
        { k: "A feast day", t: "The next year the pope set up the feast of Corpus Christi. The bloody cloth is in the cathedral of Orvieto." },
        { k: "Julius kneels", t: "Julius II kneels on the right, watching calmly. The cardinals behind him are his relatives." },
        { k: "The Swiss Guards", t: "At bottom right are the pope's Swiss Guards, painted as real men you'd see in the Vatican. The Guard still exists." },
        { k: "The window", t: "The window cuts into the wall off-centre. Raphael raised the altar on steps and built the whole scene round it." }
      ],
      look: [
        "The priest at the altar, holding the bleeding host.",
        "Julius II kneeling, calm.",
        "The Swiss Guards at bottom right.",
        "The cardinals behind the pope.",
        "The real window under the scene."
      ]
    },
    peter: {
      title: "The Liberation of St Peter",
      artist: "Raphael",
      date: "1513 to 1514",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A night scene in a prison, lit by an angel. Four kinds of light in one painting, over a real window.",
      facts: [
        { k: "The story", t: "King Herod put St Peter in prison in Jerusalem. An angel came in the night, his chains fell off, and he walked out past the guards." },
        { k: "Why here", t: "Julius II had been cardinal of San Pietro in Vincoli, the church that keeps the chains of St Peter. So this story was personal." },
        { k: "Three moments", t: "In the middle the angel wakes Peter. On the right the angel leads him out. On the left the guards wake up and panic." },
        { k: "Light", t: "Raphael painted the angel's glow, the moonlight, the torches and the light from the real window. It was a showpiece." },
        { k: "Night", t: "Night scenes were rare in fresco. The dark makes the angel's light even stronger." }
      ],
      look: [
        "The light pouring through the prison bars.",
        "Peter asleep, with the angel waking him.",
        "The angel leading Peter out, on the right.",
        "The guards waking up, on the left.",
        "The moon in the sky at top left."
      ]
    },
    disputation: {
      title: "The Disputation of the Holy Sacrament",
      artist: "Raphael",
      date: "1509 to 1510",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Heaven at the top, the Church on earth below, and everything points at one small white disc on the altar.",
      facts: [
        { k: "The subject", t: "It's about the Eucharist, the bread that Catholics believe becomes Christ's body. The host sits in a monstrance on the altar, right in the middle." },
        { k: "Two levels", t: "Above sit Christ, Mary, John the Baptist and saints on clouds. Below, theologians argue. Disputa means a debate." },
        { k: "Faces you know", t: "The museum names Gregory the Great with Julius II's face, Sixtus IV in gold, Dante in a laurel crown and Fra Angelico." },
        { k: "The library", t: "This room was Julius II's library. The paintings show four kinds of knowledge: theology, philosophy, poetry and law." },
        { k: "Raphael's first wall", t: "This was probably the first big wall Raphael painted in the Vatican. He was about 26." }
      ],
      look: [
        "The white host in the monstrance on the altar.",
        "The dove and the four gospels.",
        "Sixtus IV in gold, with Dante behind.",
        "St Peter with his keys, top left.",
        "The altar frontal, with Julius II's name."
      ]
    },
    athens: {
      title: "The School of Athens",
      artist: "Raphael",
      date: "1509 to 1511",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Every great thinker of ancient Greece in one hall, with the faces of Raphael's friends. Raphael put himself in too.",
      facts: [
        { k: "The centre", t: "Plato points up, holding his book Timaeus. Aristotle holds out his hand flat, holding his Ethics. Ideas above, the real world below." },
        { k: "Michelangelo's face", t: "The museum says the man leaning on a block in front, writing alone, is Heraclitus, with the face of Michelangelo. He was painting the Sistine ceiling next door." },
        { k: "Others", t: "Diogenes lies on the steps. Pythagoras writes in a book on the left. Euclid bends with a compass on the right." },
        { k: "Raphael", t: "Raphael is at the far right, in a black cap, looking out at you." },
        { k: "The building", t: "The great vaults are based on Bramante's plans for the new St Peter's. Bramante was Raphael's friend." }
      ],
      look: [
        "Plato and Aristotle, in the centre.",
        "Heraclitus, leaning on a block. That's Michelangelo.",
        "Diogenes sprawling on the steps.",
        "Pythagoras writing in his book.",
        "Euclid with his compass.",
        "Raphael, in the black cap at the right edge."
      ]
    },
    parnassus: {
      title: "Parnassus",
      artist: "Raphael",
      date: "1510 to 1511",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Apollo plays music on a mountain, surrounded by the Muses and the greatest poets. Around a window.",
      facts: [
        { k: "The mountain", t: "Parnassus is the Greek mountain of Apollo and the Muses. Raphael fills it with poets, old and new." },
        { k: "Homer", t: "Blind Homer stands near the top left, singing. Dante is beside him, in red." },
        { k: "Sappho", t: "Sappho, the poet of Lesbos, sits at bottom left. Her name is on her scroll, so you can't miss her." },
        { k: "Apollo's instrument", t: "Apollo plays a lira da braccio, a Renaissance bowed instrument, not an ancient lyre." },
        { k: "The window", t: "Raphael built the mountain over the top of the window, so it looks like the real wall rises into the hill." }
      ],
      look: [
        "Apollo playing in the middle.",
        "Blind Homer, with Dante beside him.",
        "Sappho at bottom left.",
        "The real window, cut into the mountain.",
        "The laurel trees on top."
      ]
    },
    fire: {
      title: "The Fire in the Borgo",
      artist: "Raphael and workshop",
      date: "1514 to 1517",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A fire, a pope who stops it with a blessing, and people running in every direction. Most of it was painted by Raphael's assistants.",
      facts: [
        { k: "The story", t: "In 847 a fire broke out in the Borgo, the district by St Peter's. Pope Leo IV made the sign of the cross from a loggia, and it went out." },
        { k: "Leo's face", t: "The pope has the face of Leo X, the pope when this was painted. Leo the Fourth, Leo the Tenth." },
        { k: "Workshop", t: "By now Raphael was busy with St Peter's. The museum says most of this room was done by his school." },
        { k: "Ancient Troy", t: "On the left a young man carries his old father on his back. It's borrowed from the story of Aeneas escaping burning Troy." },
        { k: "Dining room", t: "This was Leo X's dining room. The ceiling is older, by Perugino, Raphael's teacher." }
      ],
      look: [
        "The pope blessing from the loggia.",
        "The young man carrying his father, like Aeneas.",
        "The man hanging off the wall.",
        "The women carrying water on the right.",
        "The women kneeling and pleading with the pope."
      ]
    },
    catherine: {
      title: "The Disputation of St Catherine",
      artist: "Pinturicchio",
      date: "1492 to 1494",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A girl argues fifty philosophers into silence. Pinturicchio paints it as a party at the Borgia court, full of real faces.",
      facts: [
        { k: "The story", t: "Catherine of Alexandria refused to sacrifice to pagan gods. The governor, Maximinus, set fifty scholars to argue with her. She converted them all." },
        { k: "Borgia faces", t: "The museum lists portraits people have seen here: Catherine as Lucrezia Borgia, Maximinus as Cesare Borgia, and the man in the white turban as Djem, brother of the Turkish sultan." },
        { k: "A hostage", t: "Djem was held hostage in Rome by the pope, Alexander VI. He was a friend of Cesare's. So he's here as a real guest." },
        { k: "The bull", t: "On top of the triumphal arch stands a golden bull. The bull was the Borgia family emblem, and it's all over these rooms." },
        { k: "The painters", t: "The museum says Pinturicchio himself and the architect Giuliano da Sangallo, holding the compasses, are behind the throne." }
      ],
      look: [
        "The triumphal arch, with PACIS CVLTORI on it.",
        "The golden Borgia bull on top.",
        "Catherine in the middle, counting off her arguments.",
        "The governor on his throne, on the left.",
        "Djem, in the white turban.",
        "Behind the throne, the two men said to be Pinturicchio and Sangallo."
      ]
    },
    ceiling: {
      title: "The Sistine Ceiling",
      artist: "Michelangelo",
      date: "1508 to 1512",
      medium: "Fresco",
      type: "Painting", ownFrame: true,
      lead: "Michelangelo was hired to paint twelve apostles. He thought that was a poor idea, and painted the whole Book of Genesis instead.",
      facts: [
        { k: "Twelve apostles", t: "The contract of 8 May 1508 asked for twelve apostles. Michelangelo called it a poor thing, and Julius II let him do what he wanted." },
        { k: "Genesis", t: "Down the middle run nine stories from Genesis, from God separating light and dark to Noah's drunkenness." },
        { k: "Prophets and sibyls", t: "Seven prophets and five sibyls sit on thrones round the edges. They foretold Christ's coming." },
        { k: "Done", t: "The first half was finished by August 1510. The pope said Mass under the finished ceiling on 1 November 1512." },
        { k: "Older walls", t: "The walls were painted thirty years earlier, by Perugino, Botticelli, Ghirlandaio and others. Michelangelo was painting over a star-filled sky." }
      ],
      look: [
        "The Genesis scenes running down the middle.",
        "The prophets and sibyls on their thrones.",
        "The ignudi, the naked young men sitting on the corners.",
        "The Last Judgement at the end.",
        "The older wall frescoes below."
      ]
    },
    adam: {
      title: "The Creation of Adam",
      artist: "Michelangelo",
      date: "about 1511",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "The most copied picture in the world. Two hands, nearly touching. Look for the gap.",
      facts: [
        { k: "The gap", t: "God's finger and Adam's don't touch. The life is about to pass between them. That gap is the whole picture." },
        { k: "Adam's hand", t: "Adam's hand is limp. He has a body but not yet a soul. God's arm is full of energy." },
        { k: "God's cloak", t: "God is carried in a cloud-shaped red cloak full of angels. Some people think the shape looks like a human brain." },
        { k: "The second half", t: "It's in the second half of the ceiling, painted after the first half was shown in 1510. Once Michelangelo saw his work from the floor, the figures got bigger and simpler." },
        { k: "Up there", t: "It's about 20 metres above you. Michelangelo painted it standing on scaffolding, head tilted back, for four years." }
      ],
      look: [
        "The gap between the fingers.",
        "Adam's limp hand.",
        "God's arm, reaching.",
        "Adam's face, looking at God.",
        "The angels inside God's cloak."
      ]
    },
    delphic: {
      title: "The Delphic Sibyl",
      artist: "Michelangelo",
      date: "about 1509",
      medium: "Fresco",
      type: "Painting", ownFrame: true,
      lead: "A pagan prophetess, sitting with the Hebrew prophets. She's turned to look at something, startled.",
      facts: [
        { k: "Sibyls", t: "Sibyls were prophetesses of the ancient world. Christians believed some of them had foretold Christ." },
        { k: "Delphi", t: "The Delphic sibyl gave her prophecies at Apollo's temple at Delphi, in Greece." },
        { k: "One of five", t: "There are five sibyls and seven prophets round the ceiling. She's one of the first Michelangelo painted." },
        { k: "Her name", t: "Her name is written on the tablet below her: DELPHICA." },
        { k: "Stone children", t: "The small figures on the pillars beside her look like statues. They're painted. The whole architecture is fake." }
      ],
      look: [
        "Her face, eyes wide.",
        "The scroll in her hand.",
        "The name DELPHICA below her.",
        "The stone-coloured children on the pillar.",
        "The bronze medallion above."
      ]
    },
    jonah: {
      title: "The Prophet Jonah",
      artist: "Michelangelo",
      date: "about 1511 to 1512",
      medium: "Fresco",
      type: "Painting", ownFrame: true,
      lead: "The last figure Michelangelo painted on the ceiling, right above the altar. He leans back so far he seems to fall out of the ceiling.",
      facts: [
        { k: "Above the altar", t: "The museum says Jonah sits over the altar as a prefiguration of Christ. He was three days in the fish, and Christ was three days in the tomb." },
        { k: "The big fish", t: "The fish that swallowed him is beside him. Look for its head and mouth." },
        { k: "Leaning back", t: "The wall curves toward you here, but Jonah leans back. Michelangelo painted on a curve to make a figure lean the other way." },
        { k: "Looking up", t: "He looks up at God separating light from dark, the first scene of creation, right above him." },
        { k: "Before the Judgement", t: "When this was painted, there were frescoes by Perugino on the altar wall below. Michelangelo destroyed them later for the Last Judgement." }
      ],
      look: [
        "His face, looking up.",
        "His body, leaning back.",
        "The head of the great fish.",
        "His hands, pointing down.",
        "His feet on the cornice."
      ]
    },
    temptations: {
      title: "The Temptations of Christ",
      artist: "Sandro Botticelli",
      date: "1481 to 1482",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Three temptations, a sacrifice and a crowd of Florentine faces. Botticelli was here thirty years before Michelangelo.",
      facts: [
        { k: "The walls", t: "Sixtus IV built the chapel in 1477 to 1480. Perugino, Botticelli, Ghirlandaio and Rosselli painted the walls in 1481 and 1482." },
        { k: "Two cycles", t: "One wall shows the life of Moses, the other the life of Christ. Each scene answers the one opposite." },
        { k: "The devil", t: "The devil appears three times, dressed as a hermit. Look at the top: in the last scene he's unmasked and falls." },
        { k: "The sacrifice", t: "In front, a high priest makes a sacrifice. It links the Old Testament to the New." },
        { k: "Botticelli leaves", t: "Botticelli left Rome after his father died in February 1482." }
      ],
      look: [
        "Christ and the devil on the temple roof.",
        "The devil dressed as a hermit, top left.",
        "The devil unmasked and falling, top right.",
        "The sacrifice in front."
      ]
    },
    korah: {
      title: "The Punishment of Korah",
      artist: "Sandro Botticelli",
      date: "1481 to 1482",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A warning to anyone who argues with the pope. Rebels challenge Moses and Aaron, and the earth swallows them.",
      facts: [
        { k: "The story", t: "In the Book of Numbers, Korah and his followers rebel against Moses and Aaron's authority. Their offerings of incense go wrong, and the ground opens." },
        { k: "The message", t: "Sixtus IV was having trouble with rebels of his own. This was a picture about obeying the pope." },
        { k: "Arch of Constantine", t: "The arch in the background is the Arch of Constantine, near the Colosseum. Botticelli puts the story in Rome." },
        { k: "The inscription", t: "There's a Latin inscription on the arch, about not taking the honour unless called by God, as Aaron was." },
        { k: "Facing Christ", t: "Opposite is Perugino's Delivery of the Keys, which shows where the pope's power comes from." }
      ],
      look: [
        "The Arch of Constantine in the middle.",
        "The Latin inscription on the arch.",
        "The censers flaring up by the altar.",
        "The rebels falling to the ground, bottom left."
      ]
    },
    keys: {
      title: "The Delivery of the Keys",
      artist: "Pietro Perugino",
      date: "1481 to 1482",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Christ gives St Peter the keys of heaven. This is the scene that makes the pope the pope.",
      facts: [
        { k: "The keys", t: "Christ told Peter he'd give him the keys of the kingdom of heaven. The popes are Peter's successors, so the keys are theirs." },
        { k: "The perspective", t: "Look at the huge square paved in lines, running to a temple in the distance. Perugino loved perspective." },
        { k: "Two arches", t: "There are two triumphal arches, both copies of the Arch of Constantine. Rome is everywhere on these walls." },
        { k: "Background stories", t: "Small figures in the square show two more stories from Christ's life." },
        { k: "Raphael's teacher", t: "Perugino trained Raphael. You can see how much Raphael learned from this calm space." }
      ],
      look: [
        "Christ handing the keys to the kneeling Peter.",
        "The domed temple at the back.",
        "The triumphal arch on the left.",
        "The triumphal arch on the right.",
        "The tiny figures in the square."
      ]
    },
    judgement: {
      title: "The Last Judgement",
      artist: "Michelangelo",
      date: "1536 to 1541",
      medium: "Fresco",
      type: "Painting", ownFrame: true,
      lead: "Michelangelo came back to the chapel 25 years later, aged about 60, and covered the whole altar wall with the end of the world.",
      facts: [
        { k: "Two popes", t: "Clement VII commissioned it, and Paul III saw it through. Michelangelo worked from 1536 to 1541." },
        { k: "Christ", t: "Christ stands in the middle, his arm raised to judge. Mary turns away beside him." },
        { k: "Michelangelo's face", t: "St Bartholomew, who was skinned alive, holds his own skin. The museum says the face on the skin is Michelangelo's self-portrait." },
        { k: "The critic", t: "The papal master of ceremonies, Biagio da Cesena, complained about the nudity. Michelangelo painted him as Minos, judge of the dead, with a snake wrapped round him." },
        { k: "Covered up", t: "In 1564 the Council of Trent ordered the nudes covered. Daniele da Volterra painted the cloths and got the nickname il braghettone, the trouser maker." }
      ],
      look: [
        "Christ, his arm raised.",
        "Mary, turning away beside him.",
        "Bartholomew's skin, with Michelangelo's face.",
        "Charon's boat at the bottom right.",
        "Minos at the far bottom right, with the snake.",
        "The angels blowing trumpets.",
        "The cross carried by angels in the top left lunette.",
        "The column in the top right lunette."
      ]
    },
    stair: {
      title: "The Spiral Staircase",
      artist: "Giuseppe Momo",
      date: "1932",
      medium: "Steel, bronze and marble",
      type: "Architecture", wide: true,
      lead: "Your last view on the way out. Two spirals wind round each other, so people going up and coming down never meet.",
      facts: [
        { k: "Not on the museum site", t: "The museum's own pages don't describe this staircase. The official map shows it beside the exit." },
        { k: "A double helix", t: "It's two separate stairs, one inside the other. Go down one, and the people on the other one pass you without crossing." },
        { k: "1932", t: "It was designed by Giuseppe Momo in 1932, with a bronze balustrade by Antonio Maraini." },
        { k: "The older one", t: "There's an older spiral stair in the museum, Bramante's, from about 1505. It was built for horses, so the pope could ride up." },
        { k: "Look down", t: "Lean over carefully. The spiral narrows all the way down to the floor." }
      ],
      look: [
        "The bronze balustrade.",
        "The floor at the bottom.",
        "The two spirals winding round each other.",
        "The wide, shallow steps."
      ]
    }
  },
  story: [
    { year: "1506", title: "The Laocoön comes out", text: "The Laocoön is dug up on the Esquiline. Julius II buys it and puts it in the Belvedere courtyard with the Apollo. Historians count this as the birth of the museums." },
    { year: "1508", title: "Michelangelo and Raphael", text: "Michelangelo starts on the Sistine ceiling, and Raphael starts on Julius II's apartment. They work a few metres apart." },
    { year: "1541", title: "The Last Judgement", text: "Michelangelo unveils the Last Judgement on the altar wall." },
    { year: "1580", title: "The Gallery of Maps", text: "Gregory XIII has forty maps of Italy painted down a 120 metre corridor." },
    { year: "1608", title: "The pine cone moves in", text: "The bronze pine cone is moved here from the front of old St Peter's." },
    { year: "1771", title: "A real museum", text: "Clement XIV and then Pius VI build the Pio-Clementino, one of the first museums designed as a museum." },
    { year: "1797", title: "Napoleon", text: "The Treaty of Tolentino sends the Apollo, the Laocoön, the Transfiguration and much more to Paris." },
    { year: "1816", title: "Back from Paris", text: "After Napoleon falls, Canova brings most of it home. The Vatican builds a picture gallery for the returned paintings." },
    { year: "1822", title: "The New Wing", text: "The Braccio Nuovo opens, with the best statues in niches." },
    { year: "1839", title: "Egypt", text: "Gregory XVI opens the Egyptian Museum." },
    { year: "1932", title: "A new way in", text: "The new entrance opens, with Momo's double spiral staircase. The Pinacoteca gets its own building the same year." },
    { year: "1999", title: "Clean again", text: "The great Sistine restoration finishes after twenty years. The colours shock everyone." }
  ],
  visit: [
    { title: "Book ahead", text: "Buy tickets only on the official site, tickets.museivaticani.va. A ticket is 20 euros, plus 5 euros for booking online. From 1 January 2027 it's 22 euros. The museum warns about fake sites charging more." },
    { title: "Hours", text: "Monday to Saturday, 8:00 to 20:00, last entry 18:00. You have to start leaving the rooms 30 minutes before closing." },
    { title: "Sundays", text: "Closed on Sundays, except the last Sunday of the month, when it's free from 9:00 to 14:00, last entry 12:30. Expect huge queues." },
    { title: "Closed days", text: "It also closes on some holidays, including 8, 25 and 26 December 2026 and 1 and 6 January 2027. Check the official calendar." },
    { title: "Dress code", text: "Cover your shoulders and knees. No sleeveless tops, no short shorts, no hats. This is a church as well as a museum." },
    { title: "The Sistine Chapel", text: "No photos at all, and be quiet. The guards will tell you. Find a spot along the side bench if you can." },
    { title: "Bags", text: "Big bags go to the cloakroom near the entrance. No flash photography anywhere." },
    { title: "Rest", text: "There are rest areas in the Courtyard of the Pinecone, the Pinacoteca courtyard, the Square Garden and the Courtyard of the Cuirasses. Use them." },
    { title: "It's long", text: "The route to the Sistine is long and one way. Allow three hours at least. Don't try to see everything." },
    { title: "Villa Farnesina", text: "With your Vatican ticket you get a discount at the Villa Farnesina in Trastevere within seven days. More Raphael." }
  ]
});
