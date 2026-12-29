/* Galleria Doria Pamphilj. Rooms, order and facts taken from the gallery's own site, doriapamphilj.it, December 2026. */
window.ROME = window.ROME || { museums: [] };
window.ROME.museums.push({
  id: "doria",
  ready: true,
  name: "Galleria Doria Pamphilj",
  short: "Doria Pamphilj",
  kicker: "Palazzo Doria Pamphilj",
  tagline: "Velázquez's Innocent X, Caravaggio",
  span: "1507 to today",
  cover: "cover",
  stone: "giallo",
  ticketUrl: "https://ticketroma.doriapamphilj.it/en/biglietteria/gallery-ticket/",
  bookingNote: "Book ahead. The gallery says you can't get in without a reservation.",
  intro: "This is somebody's house. The family still owns it, and the pictures hang the way they did in the 1700s: frame to frame, floor to ceiling, with no labels to speak of. It's one loop round a courtyard. Most people come for one small room with a pope in it.",
  floors: [
    {
      id: "state", name: "The state rooms", where: "The state rooms",
      sub: "The grand halls you cross before the gallery begins",
      rooms: [ { id: "poussin", num: "", name: "The Poussin Room", works: ["dughet"] } ]
    },
    {
      id: "wing1", name: "First Wing", where: "First Wing",
      sub: "Landscapes, a fight, and the pope at the end",
      rooms: [
        { id: "w1", num: "", name: "The First Wing", works: ["lunette", "claude", "putti"] },
        { id: "cabinet", num: "", name: "The Velázquez Cabinet", works: ["innocent", "berninipope"] }
      ]
    },
    {
      id: "corso", name: "Hall of Mirrors and the Corso rooms", where: "Hall of Mirrors",
      sub: "A little Versailles, with Caravaggio round the corner",
      rooms: [
        { id: "mirrors", num: "", name: "The Hall of Mirrors", works: ["mirrorhall"] },
        { id: "corsorooms", num: "", name: "The Rooms on the Corso", works: ["flight", "magdalene", "youngbaptist"] }
      ]
    },
    {
      id: "wing3", name: "Third Wing and the big halls", where: "Third Wing",
      sub: "Correggio, Bruegel, then the largest room",
      rooms: [
        { id: "w3", num: "", name: "The Third Wing", works: ["allegory", "naples", "bassano"] },
        { id: "aldobrandini", num: "", name: "The Aldobrandini Hall", works: ["salome", "double", "endymion", "centaur", "deposition"] },
        { id: "green", num: "", name: "The Green Room", works: ["annunciation", "anthony", "lamentation"] }
      ]
    },
    {
      id: "wing4", name: "Fourth Wing", where: "Fourth Wing",
      sub: "The lady of the house, and a great many animals",
      rooms: [ { id: "w4", num: "", name: "The Fourth Wing", works: ["olimpia", "nativity", "jerome", "eden"] } ]
    }
  ],
  works: {
    dughet: {
      title: "The Poussin Room", artist: "Gaspard Dughet and Guillaume Courtois", date: "1653 to 1654 and later", medium: "Paintings on canvas", type: "Painting", wide: true,
      lead: "One room, one painter, dozens of trees. It's like standing in the countryside round Rome with the walls still on.",
      facts: [
        { k: "Not that Poussin", t: "Gaspard Dughet married into fame. His sister was the wife of the great Nicolas Poussin, so he borrowed the surname." },
        { k: "Who did what", t: "Dughet painted the landscapes. In the big ones high up, the people were added by Guillaume Courtois." },
        { k: "From other houses", t: "They were probably ordered by Prince Camillo Pamphilj for his homes outside Rome, and moved here soon after." },
        { k: "Some were furniture", t: "Several canvases were painted on both sides. They were made to divide up rooms, and probably to screen the beds." }
      ],
      look: [
        "The small pictures low down. There isn't a single person in them.",
        "The odd shapes: tall thin ones, long flat ones made to go over doors.",
        "The weather. Find the one with the most wind."
      ]
    },
    lunette: {
      title: "Landscape with the Flight into Egypt", artist: "Annibale Carracci", date: "1604 to 1613", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "Mary, Joseph and the baby are running for their lives. You'll have to look for them, because the real subject is the view.",
      facts: [
        { k: "Before this, trees were background", t: "Landscape was what you painted behind important people. The gallery says this picture raised it to a new level, and painters studied it for generations." },
        { k: "One of a set", t: "It's the best of six half-moon pictures made for Cardinal Aldobrandini's chapel. Annibale painted this one almost alone. Francesco Albani and others did most of the rest." },
        { k: "Better than real", t: "Everything's been tidied: the hills, the water, the castle in the middle. It's called an ideal landscape, nature as it ought to be." },
        { k: "A wedding present", t: "It came to the family in 1647, when Olimpia Aldobrandini married Camillo Pamphilj." }
      ],
      look: [
        "The tiny family at the front, with the donkey.",
        "The river, which leads your eye through the picture.",
        "The walled town on the hill, right in the centre.",
        "The curved top. It was made to fit under an arch."
      ]
    },
    claude: {
      title: "Landscape with Dancing Figures", artist: "Claude Lorrain", date: "about 1646 to 1648", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "A picnic, some dancing, a mill, and the most expensive light in Rome.",
      facts: [
        { k: "Possibly a wedding", t: "The old title is the Marriage of Isaac and Rebecca. Camillo Pamphilj may have asked for a wedding scene because he was about to have one, in 1647." },
        { k: "Fakes everywhere", t: "Claude was so popular that people forged him in his own lifetime. He kept a book of drawings of everything he'd sold, called the Book of Truth. This one's in it." },
        { k: "There's a twin", t: "The National Gallery in London has a very similar picture." },
        { k: "The trick", t: "He puts the sun, or the glow of it, in front of you. Everything else fades towards it." }
      ],
      look: [
        "The couple dancing with tambourines.",
        "The water, and the line where it turns into sky.",
        "The mill on the bank.",
        "The big trees at the side, like stage curtains."
      ]
    },
    putti: {
      title: "Fighting Putti", artist: "Guido Reni", date: "early 1600s", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "Cherubs having a proper fight. The pale ones are the nobles and the brown ones are the poor, and somebody was making a point.",
      facts: [
        { k: "A thank-you present", t: "Reni was locked up after a quarrel with the Spanish ambassador. The Marquis Facchinetti got him out of prison, and the painter gave him this." },
        { k: "Class war with wings", t: "The gallery calls it an early picture of social struggle, dressed up as a classical joke." },
        { k: "It came with a bride", t: "Violante Facchinetti brought it to Rome in 1671 when she married a Pamphilj." }
      ],
      look: [
        "Which side is winning. Is that what you'd expect?",
        "The faces. Some of them are really angry.",
        "How the bodies lock together, like wrestlers."
      ]
    },
    innocent: {
      title: "Pope Innocent X", artist: "Diego Velázquez", date: "1650", medium: "Oil on canvas", type: "Painting",
      lead: "Troppo vero, the pope is supposed to have said. Too true. Stand in front of him and you'll feel you've interrupted something.",
      facts: [
        { k: "Who he was", t: "Giovanni Battista Pamphilj became pope in 1644, at seventy. His enemies called his face coarse and ugly. Velázquez didn't argue with them, and he didn't insult him either." },
        { k: "A visitor from Spain", t: "Velázquez worked for the king of Spain and was in Rome buying art. He painted this between the end of 1649 and the start of 1650." },
        { k: "It has its own room", t: "In the 1800s Prince Filippo Andrea decided it was too strong to hang with the others, and had this little cabinet built for it." },
        { k: "What people say", t: "The English painter Joshua Reynolds is said to have called it the finest picture in Rome." },
        { k: "The screaming popes", t: "Francis Bacon painted this pope again and again, screaming, in the 1900s. He worked from photographs. When he came to Rome, he didn't go and see the real one." }
      ],
      look: [
        "His eyes. Move to the side and see if they let you go.",
        "All the reds: the chair, the cape, the cap, the curtain, his skin.",
        "The paper in his hand, with the painter's name on it.",
        "The white cloth. Up close it's just quick strokes.",
        "The hands, relaxed on the chair. The face isn't."
      ]
    },
    berninipope: {
      title: "Bust of Innocent X", artist: "Gian Lorenzo Bernini", date: "about 1650", medium: "Carrara marble", type: "Sculpture",
      lead: "The same man, the same year, the same room. Bernini gives the pope what he wanted to look like.",
      facts: [
        { k: "Paint or marble?", t: "The gallery puts the two together so you can compare them. The painter shows a suspicious old man. The sculptor shows a leader." },
        { k: "Second try", t: "The marble of his first version cracked across the beard while he was carving. He made this one to replace it, and fast." },
        { k: "Spot the broken one", t: "The first version is on show too, in the First Wing." }
      ],
      look: [
        "The buttons on his cape. They pull and tilt, as if he's just moved.",
        "The folds, sharp enough to look like cloth.",
        "His expression, then the painting's. Which would you trust?"
      ]
    },
    mirrorhall: {
      title: "The Hall of Mirrors", artist: "Gabriele Valvassori and Aureliano Milani", date: "1730 to 1734", medium: "Fresco, mirrors and gilded wood", type: "Architecture", wide: true,
      lead: "Gold, mirrors, statues, windows on both sides. It's a corridor that wants to be a palace.",
      facts: [
        { k: "A family makeover", t: "Prince Camillo Pamphilj the younger had the old part of the palace rebuilt between 1731 and 1734. This is the showpiece." },
        { k: "The ceiling", t: "Aureliano Milani, from Bologna, painted the Labours of Hercules. It wasn't a random choice: the family claimed to be descended from a nephew of his." },
        { k: "Venetian glass", t: "Big mirrors were a luxury. This many of them doubled the light, and showed how much you could spend." }
      ],
      look: [
        "Hercules, all along the ceiling. How many jobs can you find?",
        "The ancient statues between the mirrors.",
        "Yourself, going on for ever."
      ]
    },
    flight: {
      title: "Rest on the Flight into Egypt", artist: "Caravaggio", date: "about 1597", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "Everybody's exhausted. An angel has turned up with a violin, and Joseph is holding the music for him.",
      facts: [
        { k: "Before the darkness", t: "This is early Caravaggio. There are plants, a river, soft light. The black backgrounds came later." },
        { k: "The angel has his back to us", t: "He cuts the picture in half. On one side there's an old man, a sack and a donkey. On the other there's a mother asleep with her baby, and green everywhere." },
        { k: "You can play it", t: "The notes are real. They're from a piece by the Flemish composer Noel Bauldwijn, with words from the Song of Songs, for the Virgin." },
        { k: "Look next door", t: "The same red-haired model seems to have posed for the Magdalene beside it." },
        { k: "Donna Olimpia's taste", t: "Olimpia Maidalchini, the pope's sister-in-law, bought it in 1650." }
      ],
      look: [
        "The donkey's big dark eye, right beside Joseph's head.",
        "Joseph's bare feet, rubbing together with cold or tiredness.",
        "Mary's head, fallen onto the baby's.",
        "The angel's wings. They're dark, like a real bird's.",
        "The sheet of music."
      ]
    },
    magdalene: {
      title: "The Penitent Magdalene", artist: "Caravaggio", date: "about 1597", medium: "Oil on canvas", type: "Painting",
      lead: "She's thrown her jewels on the floor and sat down. That's all that happens, and it's enough.",
      facts: [
        { k: "No halo, no angels", t: "Mary Magdalene was usually shown weeping in the desert. Caravaggio paints a girl in a nice dress in an empty room." },
        { k: "What she's giving up", t: "The pearls and gold on the floor are her old life. The jar of ointment tells you who she is." },
        { k: "Where he's going next", t: "A slice of light crosses the wall behind her. In a few years that light would be his whole style." },
        { k: "Seen from above", t: "You're looking down at her, so she seems small, and a bit squashed into the frame." }
      ],
      look: [
        "The tear at the side of her nose.",
        "The broken string of pearls.",
        "Her empty hands, held like somebody holding a baby.",
        "The diagonal of light, high on the wall."
      ]
    },
    allegory: {
      title: "Allegory of Virtue", artist: "Correggio", date: "about 1525", medium: "Tempera on canvas", type: "Painting",
      lead: "He never finished it. That's the best thing about it, because you can watch him work.",
      facts: [
        { k: "For a famous lady", t: "The gallery links it to the private study of Isabella d'Este in Mantua, one of the great collectors of the Renaissance." },
        { k: "Nobody knows why he stopped", t: "Some figures are almost done. Others are only drawn in." },
        { k: "Did Bernini see it?", t: "The gallery says it probably inspired Bernini's statue of Truth, which is in the Galleria Borghese." }
      ],
      look: [
        "The unfinished figures. You can see the lines underneath.",
        "The soft edges, which were Correggio's speciality.",
        "The figure with the crown, coming in from the air."
      ]
    },
    naples: {
      title: "A Battle in the Bay of Naples", artist: "Pieter Bruegel the Elder", date: "after 1552", medium: "Oil on panel", type: "Painting", wide: true,
      lead: "Yes, that Bruegel. Before the snow and the peasants, he went to Italy and painted ships.",
      facts: [
        { k: "The big trip", t: "Bruegel travelled through Italy in 1552 and saw Rome, Naples and Messina. Very few of his pictures from that time are left." },
        { k: "The battle's invented", t: "The port is Naples. The fight in front of it probably never happened." },
        { k: "Seen like a bird", t: "He floats you high above the water. That's a Flemish habit, and it lets him put everything in." },
        { k: "Good owners", t: "A picture like this one was listed among the things Rubens left when he died in 1640." }
      ],
      look: [
        "Vesuvius in the distance.",
        "The curved harbour wall, much rounder than the real one.",
        "The smoke from the guns.",
        "The size of it. All that sea is only 71 centimetres wide."
      ]
    },
    salome: {
      title: "Salome with the Head of John the Baptist", artist: "Titian", date: "about 1515", medium: "Oil on canvas", type: "Painting",
      lead: "She asked for a man's head on a plate, and here it is. She looks as if she's thinking about something else.",
      facts: [
        { k: "The story", t: "Salome danced for King Herod, and he promised her anything she wanted. Her mother told her to ask for John the Baptist's head." },
        { k: "Young Titian", t: "He was in his twenties and already doing what made him famous: soft skin, warm light, and people close enough to touch." },
        { k: "Is that him?", t: "Some experts think the head on the plate is Titian's own face. Caravaggio did the same thing about a century later, in a picture now in the Galleria Borghese." },
        { k: "Much copied", t: "There are lots of old copies, so it was a hit from the start." }
      ],
      look: [
        "The Baptist's hair, falling on her bare arm.",
        "Her face, turned away but not quite.",
        "The maid, who's looking at Salome and not the head.",
        "The little cupid carved on the arch. This is a love story too."
      ]
    },
    double: {
      title: "Double Portrait", artist: "Raphael", date: "about 1516", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "Two friends, dressed in black, look round as if you've just come in.",
      facts: [
        { k: "Who they are", t: "They're Andrea Navagero and Agostino Beazzano, two writers from Venice who met Raphael when they visited Rome." },
        { k: "A picture for a friend", t: "It belonged to Pietro Bembo, another writer and a friend of all three. Later it passed to Beazzano himself." },
        { k: "Raphael goes Venetian", t: "The dark colours and soft light are how painters worked in Venice. The gallery thinks he was showing his guests he could do it too." },
        { k: "Maybe some help", t: "Sebastiano dal Piombo, who came from Venice, may have worked on it." }
      ],
      look: [
        "The man who's turning to look over his shoulder.",
        "How different the two faces are.",
        "The blacks. There are at least three of them."
      ]
    },
    centaur: {
      title: "The Red and Black Centaur", artist: "Roman", date: "about 138 to 192", medium: "Red, black and green marble", type: "Antiquity",
      lead: "A horse-man in full colour, in the middle of the room, in case you'd stopped paying attention.",
      facts: [
        { k: "Found at home", t: "It turned up in the mid 1800s in Albano, at one of the family's own country houses." },
        { k: "A copy with style", t: "It's a version of one of the two grey centaurs in the Capitoline Museums, which came from Hadrian's Villa." },
        { k: "Why the colours?", t: "Red and black marbles were rare and hard to carve. The colours are the point: it's sculpture as jewellery." }
      ],
      look: [
        "Where the red man becomes the black horse.",
        "The ancient coffins round the walls, covered in figures.",
        "The ceiling. A heavy snowfall brought part of it down in 1956."
      ]
    },
    deposition: {
      title: "Deposition from the Cross", artist: "Giorgio Vasari", date: "1544", medium: "Oil on panel", type: "Painting",
      lead: "Vasari wrote the book on everybody else. Here's what he could do himself, ten years late.",
      facts: [
        { k: "The first art historian", t: "His Lives of the Artists is why we know so many stories about Leonardo, Raphael and Michelangelo. Some of them are even true." },
        { k: "Ten years late", t: "He promised it to the friars of Sant'Agostino for 1534. They got it in 1544." },
        { k: "Signed", t: "He put his name on it in Latin, as Giorgio of Arezzo, and wrote it down in his account book." },
        { k: "Bought from the church", t: "It stayed on the altar until 1661, when Camillo Pamphilj bought it." }
      ],
      look: [
        "The crowded bodies, with almost no space round them.",
        "The dark behind, painted last.",
        "The size. It's nearly three metres tall."
      ]
    },
    annunciation: {
      title: "The Annunciation", artist: "Filippo Lippi", date: "1445 to 1450", medium: "Tempera on panel", type: "Painting", wide: true,
      lead: "An angel brings some surprising news. Look up: you can see God's hands letting go of the dove.",
      facts: [
        { k: "The wrong way round", t: "The angel nearly always comes in from the left. Lippi brings him in from the right." },
        { k: "A line of light", t: "The dove flies down a bright line that ends at Mary's shoulder. It's an idea, a holy message, painted as if you could touch it." },
        { k: "Showing off the floor", t: "The marble floor is a lesson in perspective, the newest trick in Florence." },
        { k: "The painter monk", t: "Lippi was a friar who fell in love with a nun and had a son with her. The son became a painter too." }
      ],
      look: [
        "The pair of hands coming out of the clouds.",
        "The dove, and the gold line in front of it.",
        "The floor. Follow the lines to where they meet.",
        "The clean, dark outlines round the figures."
      ]
    },
    lamentation: {
      title: "Lamentation over the Dead Christ", artist: "Hans Memling", date: "1470s or 1480s", medium: "Oil on oak", type: "Painting",
      lead: "It's small, quiet and Flemish. One of the people in it paid for it, and you can tell which.",
      facts: [
        { k: "The man who paid", t: "The person kneeling on the right is the donor. We don't know his name, but he's a real man, and Memling was one of the best portrait painters alive." },
        { k: "Tough wood", t: "It's painted on oak, which woodworm can hardly touch. That's one reason it looks so fresh." },
        { k: "A late arrival", t: "Prince Filippo Andrea bought it in 1854, when collectors were just rediscovering early painting." }
      ],
      look: [
        "The donor's face beside the holy ones. It's more particular, more awkward, more real.",
        "The stiffness of Christ's body.",
        "The tiny details, painted with a brush of a few hairs."
      ]
    },
    olimpia: {
      title: "Olimpia Maidalchini", artist: "Alessandro Algardi", date: "by 1650", medium: "Carrara marble", type: "Sculpture",
      lead: "The most powerful woman in Rome. When her brother-in-law was pope, you spoke to her first.",
      facts: [
        { k: "La Pimpaccia", t: "Romans hated her and gave her nicknames. They said she ran the Vatican, and that she got rich doing it." },
        { k: "Her eye for pictures", t: "She bought both of the early Caravaggios you've just seen, in 1650." },
        { k: "A lonely end", t: "When Innocent died, she was sent away from Rome. She died of the plague in 1657, alone." },
        { k: "Hard to do", t: "Her widow's veil is marble, but it's full of air. The gallery says he even made her graceful." }
      ],
      look: [
        "The veil, blowing out like a sail.",
        "Her chin and her mouth. Would you argue with her?",
        "The thin edges of the marble. Look at the light on them."
      ]
    },
    eden: {
      title: "Earthly Paradise with Original Sin", artist: "Jan Brueghel the Elder", date: "1612", medium: "Oil on copper", type: "Painting", wide: true,
      lead: "Adam and Eve are about to ruin everything. They're at the back. The animals got the good seats.",
      facts: [
        { k: "Son of Bruegel", t: "Jan was the son of the Bruegel who painted the Bay of Naples in the Third Wing. The two spelled the name differently." },
        { k: "Painted on metal", t: "It's on a sheet of copper, which is perfectly smooth. The gallery is almost sure he used magnifying glasses." },
        { k: "Borrowed cats", t: "The two leopards come from a painting by his friend Rubens, made a year or so earlier." },
        { k: "A prince's hobby", t: "Prince Camillo loved Flemish painting, so there are a lot of Brueghels here." }
      ],
      look: [
        "Adam and Eve, tiny, in the distance.",
        "The two leopards playing.",
        "One bird. Pick any one, and see how finished it is."
      ]
    },
    youngbaptist: {
      title: "Young John the Baptist", artist: "Caravaggio", date: "about 1602", medium: "Oil on canvas", type: "Painting",
      lead: "If you've been to the Capitoline Museums, you've met this boy. Same grin, same ram.",
      facts: [
        { k: "Two of the same", t: "The Capitoline has an almost identical picture. For years people argued about which one was the original." },
        { k: "Did he copy himself?", t: "The gallery lists this one as Caravaggio's too. Some experts think another painter copied it. Look, and decide." },
        { k: "Where's the saint?", t: "There's no halo and no cross. If the title weren't there, you'd never guess." }
      ],
      look: [
        "His face, looking back at you over his shoulder.",
        "The ram, close enough to kiss.",
        "The red and white cloth, and the light across his knee."
      ]
    },
    bassano: {
      title: "The Earthly Paradise", artist: "Jacopo Bassano", date: "1568 to 1576", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "The Garden of Eden, run by a farmer from the Veneto.",
      facts: [
        { k: "A country painter", t: "Jacopo worked in the small town of Bassano, not in Venice. He knew what cows look like when nobody's posing them." },
        { k: "No drama", t: "There's no thunder and no angel with a sword. The gallery says it feels like an ordinary day." },
        { k: "Compare", t: "Jan Brueghel's version is in the next wing. His animals are jewels. These are livestock." }
      ],
      look: [
        "Adam and Eve, taking it easy.",
        "The animals. Which ones did he see every morning?",
        "The last strip of light, far away under the clouds."
      ]
    },
    endymion: {
      title: "Sleeping Endymion", artist: "Guercino", date: "about 1647", medium: "Oil on canvas", type: "Painting",
      lead: "A shepherd has fallen asleep over his telescope. The moon is in love with him.",
      facts: [
        { k: "The story", t: "The moon goddess fell for Endymion while he slept. She asked for him to sleep for ever, so he'd never grow old." },
        { k: "A modern shepherd", t: "Telescopes were the latest science. Galileo had used one to look at the moon less than forty years before, and got into trouble for what he saw." },
        { k: "Why it works", t: "Guercino gives a very old story a brand-new gadget. It's like painting Cupid with a phone." }
      ],
      look: [
        "The telescope across his lap.",
        "The thin moon behind him.",
        "His heavy head, resting on his hand."
      ]
    },
    anthony: {
      title: "The Temptations of Saint Anthony", artist: "Bernardo Parentino", date: "about 1480 to 1494", medium: "Oil on panel", type: "Painting", wide: true,
      lead: "An old man wants a quiet life in the desert. The demons have other plans.",
      facts: [
        { k: "One of three", t: "Three panels tell his story. He gives his money away, demons offer him more, and when that fails they beat him up." },
        { k: "Hard as metal", t: "Parentino worked in Mantua, near the great Mantegna. The figures look carved, not painted." },
        { k: "Prince Camillo's taste", t: "Camillo Pamphilj bought them. He loved tiny detail, which is why he owned so many Flemish pictures too." }
      ],
      look: [
        "The demons. No two are the same.",
        "The saint, flat on the ground in the middle of it all.",
        "The sharp folds in the clothes."
      ]
    },
    nativity: {
      title: "The Nativity", artist: "Parmigianino", date: "about 1525", medium: "Oil on panel", type: "Painting",
      lead: "Everything's twisting, nobody's calm, and one man seems to be running out of the picture.",
      facts: [
        { k: "Raphael reborn", t: "Parmigianino arrived in Rome at twenty-one. People said Raphael had come back to life." },
        { k: "Who are these people?", t: "They aren't shepherds and they aren't kings. The gallery admits that it doesn't know." },
        { k: "Half of a pair", t: "It was made to go with a Virgin and Child, which is in the gallery too." }
      ],
      look: [
        "The figure hurrying off behind Mary.",
        "The pointing finger.",
        "How long the arms and necks are. That was the fashion."
      ]
    },
    jerome: {
      title: "Saint Jerome", artist: "Jusepe de Ribera", date: "1637", medium: "Oil on canvas", type: "Painting",
      lead: "Ribera could paint old skin better than anyone alive. Here's the proof.",
      facts: [
        { k: "A Spaniard in Naples", t: "Ribera was born near Valencia and lived in Naples, which Spain ruled. He learned from Caravaggio's pictures and made them rougher." },
        { k: "Who Jerome was", t: "He translated the Bible into Latin, and spent years as a hermit in the desert. Painters loved him because he was old, thin and dramatic." },
        { k: "Real people", t: "Ribera used ordinary old men as models and didn't tidy them up." }
      ],
      look: [
        "The skin on his chest and arms.",
        "His hands.",
        "The dark all round him, which is Caravaggio's idea."
      ]
    }
  },
  story: [
    { year: "1507", title: "A cardinal's house", text: "Cardinal Fazio Santoro has a palace here on the Corso. A room painted in 1507 is still part of the building, inside the Aldobrandini Hall." },
    { year: "1644", title: "A Pamphilj becomes pope", text: "Giovanni Battista Pamphilj is elected Innocent X after a long, bad-tempered conclave. His family is suddenly the most important in Rome." },
    { year: "1647", title: "The wedding that brought the pictures", text: "The pope's nephew Camillo gives up being a cardinal to marry Olimpia Aldobrandini. She brings this palace into the family, with paintings by Raphael, Titian and Carracci." },
    { year: "1650", title: "Two portraits and two Caravaggios", text: "Velázquez and Bernini both portray the pope. His sister-in-law Olimpia buys the Magdalene and the Rest on the Flight." },
    { year: "1651", title: "Nothing may be sold", text: "Innocent ties the family property together in a trust, so it can't be split up or sold. That's why it's all still here." },
    { year: "1671", title: "Another bride, more art", text: "Violante Facchinetti marries a Pamphilj and brings Guido Reni's fighting cherubs with her." },
    { year: "1731 to 1734", title: "The four wings", text: "Prince Camillo the younger rebuilds the gallery round the courtyard, with the Hall of Mirrors on the Corso side." },
    { year: "1767", title: "The list on the wall", text: "Somebody writes down where every picture hangs. The gallery still follows that list." },
    { year: "1800s", title: "A room for the pope", text: "Prince Filippo Andrea has a small cabinet built for the Velázquez alone. He also buys early paintings, Memling's among them." },
    { year: "1944", title: "A prince for mayor", text: "Filippo Andrea Doria Pamphilj, who'd refused to go along with the Fascists, becomes mayor of Rome after the liberation." },
    { year: "1956", title: "Snow", text: "A heavy snowfall wrecks the ceiling and floor of the Aldobrandini Hall. It's rebuilt." }
  ],
  visit: [
    { title: "Book first", text: "A ticket is 17 euros online or 16 at the desk, and free for under 12s. The gallery says you won't get in without a reservation, so don't just turn up." },
    { title: "Closed on Wednesdays", text: "Monday, Tuesday and Thursday it's open 9:00 to 19:00. Friday to Sunday it's 10:00 to 20:00. Last entry is an hour before closing. It's also shut on 1 January, Easter Sunday and 25 December." },
    { title: "Bring a small bag", text: "There's no cloakroom. Rucksacks, big bags and luggage aren't allowed in, so leave them at your hotel." },
    { title: "The audio guide is included", text: "It comes in Italian, English, French and Spanish, as long as there are some left. Take it, because the pictures have few labels." },
    { title: "Stairs", text: "The gallery is on the first floor, and the lift isn't available to visitors. If stairs are a problem, contact them first: info@dopart.it." },
    { title: "Do the loop slowly", text: "It's one circuit round a courtyard, so you can't get lost. Save some energy for the Aldobrandini Hall. It comes late and it has Raphael and Titian." },
    { title: "The secret apartments", text: "The family's private rooms, including the Bath of Diana, are a separate visit with a separate ticket." },
    { title: "Getting there", text: "Via del Corso 305, a few steps from Piazza Venezia. The Pantheon and the Trevi Fountain are both a short walk away." }
  ]
});
