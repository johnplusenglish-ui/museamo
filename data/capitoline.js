/* Capitoline Museums. Rooms, dates and sizes taken from the museums' own site, museicapitolini.org, December 2026. */
window.ROME = window.ROME || { museums: [] };
window.ROME.museums.push({
  id: "capitoline",
  ready: true,
  name: "Capitoline Museums",
  short: "Capitoline",
  kicker: "Musei Capitolini",
  tagline: "The She-wolf, Marcus Aurelius, the Dying Gaul",
  span: "1471 to today",
  cover: "cover",
  stone: "verde",
  ticketUrl: "https://museiincomuneroma.vivaticket.it/en/tour/musei-capitolini/2381",
  bookingNote: "You can also buy on the day at the ticket office.",
  intro: "Two palaces face each other across Michelangelo's square, joined by a tunnel underneath. One has the wolf, the emperor on his horse and the paintings. The other has the best statues. Between them is the finest view of the Forum in Rome, and it's included in your ticket.",
  floors: [
    {
      id: "ground", name: "Palazzo dei Conservatori, ground floor", where: "Palazzo dei Conservatori",
      sub: "The way in, past the pieces of a giant",
      rooms: [ { id: "court", num: "", name: "The Courtyard", works: ["colossus"] } ]
    },
    {
      id: "first", name: "Palazzo dei Conservatori, first floor", where: "Palazzo dei Conservatori",
      sub: "The city magistrates' rooms, then the bronzes under glass",
      rooms: [
        { id: "horatii", num: "", name: "Hall of the Horatii and Curiatii", works: ["horatii", "urban"] },
        { id: "triumphs", num: "", name: "Hall of the Triumphs", works: ["spinario", "brutus"] },
        { id: "wolfroom", num: "", name: "Hall of the She-wolf", works: ["wolf"] },
        { id: "geese", num: "", name: "Hall of the Geese", works: ["medusa"] },
        { id: "eagles", num: "", name: "Hall of the Eagles", works: ["artemis"] },
        { id: "lamiani", num: "", name: "Halls of the Horti Lamiani", works: ["commodus", "esquiline"] },
        { id: "exedra", num: "", name: "Exedra of Marcus Aurelius", works: ["marcus", "bronze", "lionhorse"] },
        { id: "jupiter", num: "", name: "The Temple of Jupiter", works: ["hercules", "temple"] }
      ]
    },
    {
      id: "second", name: "Picture Gallery, second floor", where: "Palazzo dei Conservatori, second floor",
      sub: "The oldest public collection of paintings",
      rooms: [
        { id: "g3", num: "III", name: "Venice in the 1500s", works: ["baptism", "europa"] },
        { id: "g6", num: "VI", name: "Bologna, from the Carracci to Reni", works: ["sebastian"] },
        { id: "petronilla", num: "", name: "Hall of Saint Petronilla", works: ["fortune", "baptist", "burial", "romulus", "sibyl"] } ]
    },
    {
      id: "under", name: "Under the square", where: "Under the square",
      sub: "The tunnel between the palaces, and the view",
      rooms: [ { id: "tabularium", num: "", name: "The Tabularium", works: ["veiovis", "forumview"] } ]
    },
    {
      id: "nuovo", name: "Palazzo Nuovo", where: "Palazzo Nuovo",
      sub: "Statues, still arranged the way they were in the 1700s",
      rooms: [
        { id: "ncourt", num: "", name: "The Courtyard of Marforio", works: ["marforio"] },
        { id: "gallery", num: "", name: "The Gallery", works: ["oldwoman"] },
        { id: "doves", num: "", name: "Hall of the Doves", works: ["dovemosaic"] },
        { id: "venusroom", num: "", name: "Cabinet of Venus", works: ["venus"] },
        { id: "emperors", num: "", name: "Hall of the Emperors", works: ["fonseca"] },
        { id: "philosophers", num: "", name: "Hall of the Philosophers", works: ["homer"] },
        { id: "greathall", num: "", name: "The Great Hall", works: ["centaurs"] },
        { id: "faunroom", num: "", name: "Hall of the Faun", works: ["faun"] },
        { id: "gaulroom", num: "", name: "Hall of the Galatian", works: ["gaul", "cupid"] }
      ]
    }
  ],
  works: {
    colossus: {
      title: "The Colossus of Constantine", artist: "Roman, 4th century", date: "313 to 324", medium: "Marble", type: "Antiquity",
      lead: "A head taller than you are, a hand, some feet. They're what's left of an emperor who sat about as high as a three storey house.",
      facts: [
        { k: "How big", t: "The head alone is 2.6 metres high. The museum thinks the whole seated figure was between 10 and 12 metres." },
        { k: "Not all marble", t: "Only the bare skin was marble. The cloak was gilded bronze over a frame, so when people wanted metal, the emperor's clothes went first." },
        { k: "Dressed as a god", t: "Constantine sat on a throne in the same pose as the great statue of Jupiter in the temple on this hill. Nobody in Rome would have missed the point." },
        { k: "Found in the Forum", t: "The pieces turned up in 1486 in the Basilica of Maxentius, the huge ruin you can see from the Forum. They've been in this courtyard ever since." }
      ],
      look: [
        "The eyes. They're huge, and they look over your head on purpose.",
        "The hand with one finger raised. The finger is a modern repair; it probably held a sceptre.",
        "The veins in the arm, carved for people standing ten metres below.",
        "The feet, and how small you are beside them."
      ]
    },
    horatii: {
      title: "The Horatii and the Curiatii", artist: "Cavalier d'Arpino", date: "1612 to 1613", medium: "Fresco", type: "Painting", wide: true,
      lead: "Two armies agree to settle a war with three brothers from each side. This is the fight, and it covers a wall.",
      facts: [
        { k: "The story", t: "Rome sent three Horatii and the city of Alba Longa sent three Curiatii. Two Romans died quickly. The last one ran, so the wounded Curiatii chased him at different speeds, and he killed them one at a time." },
        { k: "Meant to look like cloth", t: "The scenes round this room were planned to look like tapestries hung on the walls. Look for the painted borders." },
        { k: "He taught Caravaggio's trade", t: "Cavalier d'Arpino was the most successful painter in Rome when Caravaggio arrived. The young man worked in his studio for a few months, painting fruit and flowers." },
        { k: "Europe started here", t: "On 25 March 1957 six countries signed the Treaty of Rome in this room. It created the community that became the European Union." }
      ],
      look: [
        "The two popes at the ends of the room, staring at each other. Bernini and his workshop made Urban VIII in marble; Algardi made Innocent X in bronze.",
        "The painted edges that turn the wall into a tapestry.",
        "The wolf and the twins on another wall, being found by a shepherd."
      ]
    },
    spinario: {
      title: "The Spinario", artist: "Roman", date: "1st century BC", medium: "Bronze", type: "Antiquity",
      lead: "A boy pulls a thorn out of his foot and doesn't know you're there. For five hundred years artists couldn't stop copying him.",
      facts: [
        { k: "Part of the first gift, 1471", t: "He came here when Pope Sixtus IV gave the city a group of ancient bronzes. That gift is counted as the start of the museum." },
        { k: "Two styles, one boy", t: "The body follows Greek models of the 3rd or 2nd century BC. The head is older in style, from the 5th. Somebody joined the two ideas together." },
        { k: "The clue in the hair", t: "His head is bent right down, but his hair hangs as if he were standing up straight. That's how you can tell the head was designed for a different pose." },
        { k: "Everybody's favourite", t: "Renaissance artists loved him because the pose was so ordinary. No god, no hero, just a sore foot." }
      ],
      look: [
        "The hair. It ought to fall forward, and it doesn't.",
        "His face, bent over the foot. Nothing else exists.",
        "The gap between his arms and his leg. Walk round and watch it change shape."
      ]
    },
    brutus: {
      title: "The Capitoline Brutus", artist: "Maker not known", date: "4th to 3rd century BC", medium: "Bronze", type: "Antiquity",
      lead: "Nobody knows who he is. He's still the most alive person in the room.",
      facts: [
        { k: "The name's a guess", t: "In the 1500s scholars decided this was Junius Brutus, the man who threw out Rome's last king and became its first consul. The museum says there's no real evidence." },
        { k: "A cardinal's present", t: "Cardinal Pio da Carpi gave him to the city in 1564." },
        { k: "A rare survivor", t: "Most ancient bronzes were melted down for the metal. A portrait this early, and this good, is very unusual." }
      ],
      look: [
        "The eyes, which still have their inlay. Most bronzes have lost theirs.",
        "The short beard, cut into the metal line by line.",
        "The set of his mouth. He looks as if he's about to say no."
      ]
    },
    wolf: {
      title: "The She-wolf", artist: "Etruscan or southern Italian, date disputed", date: "5th century BC, or medieval", medium: "Bronze", type: "Antiquity", wide: true,
      lead: "She's the badge of Rome, on football shirts and rubbish bins. She may not be Roman, and she may not even be ancient.",
      facts: [
        { k: "The babies are new", t: "Romulus and Remus were added after she came here in 1471, about two thousand years after the wolf if the old date is right. Some people think Pollaiolo made them." },
        { k: "Not that wolf", t: "The museum says she probably had nothing to do with the legend at first. In the Middle Ages she stood at the Lateran as a symbol of justice." },
        { k: "The argument", t: "The museum dates her to the 5th century BC. In 2006 a restorer argued that she was cast in one piece, a medieval method, and later laboratory tests pointed to the 11th or 12th century. It still isn't settled." },
        { k: "What the legend says", t: "The twins were thrown into the Tiber as babies. A wolf found them and fed them. Later one killed the other and named the city after himself." }
      ],
      look: [
        "Her ribs, and how tense her front legs are. She's heard something.",
        "The tight little curls down her neck, more pattern than fur.",
        "The twins, soft and chubby, clearly from another century.",
        "The lists of names carved in the walls: consuls and generals, year by year."
      ]
    },
    medusa: {
      title: "Medusa", artist: "Gian Lorenzo Bernini", date: "1644 to 1648", medium: "Marble", type: "Sculpture",
      lead: "Bernini doesn't show you a monster. He shows you a woman at the second she finds out she's becoming one.",
      facts: [
        { k: "The joke", t: "Medusa turned people to stone by looking at them. Here she's caught her own reflection, so she's the one turning to marble." },
        { k: "A poem behind it", t: "The idea is close to a poem by Giovan Battista Marino from 1630, where Medusa's statue wonders if a sculptor made her, or a mirror did." },
        { k: "A compliment to himself", t: "Great sculpture freezes you on the spot. The museum reads this as Bernini's metaphor for his own job." },
        { k: "Not a cut-off head", t: "Most artists show the head after Perseus has cut it off. This is a proper portrait bust. She's still alive." }
      ],
      look: [
        "Her forehead, creased with pain.",
        "The snakes, knotted and biting, each going its own way.",
        "The difference between smooth skin and rough snake.",
        "The two bronze birds that gave the room its name. They're called geese, but they're probably ducks."
      ]
    },
    commodus: {
      title: "Commodus as Hercules", artist: "Roman", date: "180 to 193", medium: "Marble", type: "Antiquity",
      lead: "Marcus Aurelius was a philosopher. This is his son, dressed as Hercules, and he wasn't joking.",
      facts: [
        { k: "The costume", t: "He has everything: the lion's skin over his head, the club, and the golden apples that Hercules stole at the end of the world." },
        { k: "The boy from the film", t: "He's the emperor in Gladiator. The real one did fight in the arena, against opponents who knew better than to win." },
        { k: "How it ended", t: "He was strangled on the last night of 192. The Senate ordered his statues destroyed, which makes this one lucky." },
        { k: "Hidden on purpose", t: "It was found in 1874 in an underground room on the Esquiline Hill, in nearly perfect condition. Somebody had probably hidden it." }
      ],
      look: [
        "The skin of his face, polished like china, beside the rough lion.",
        "The lion's paws, tied in a knot on his chest.",
        "The small globe underneath with signs of the zodiac on it.",
        "The kneeling Amazon. There were two, and only one is well preserved."
      ]
    },
    esquiline: {
      title: "The Esquiline Venus", artist: "Roman", date: "Early imperial period", medium: "Marble", type: "Antiquity",
      lead: "She's tying up her hair before a bath. Her arms are gone, but you can still tell exactly what they were doing.",
      facts: [
        { k: "Found with Commodus", t: "She came out of the same gardens on the Esquiline in 1874, near what's now Piazza Vittorio." },
        { k: "An emperor's garden", t: "The Horti Lamiani were laid out by a friend of Tiberius and soon belonged to the emperors. The rooms were lined with coloured marble and gilded bronze set with gems." },
        { k: "Is she Cleopatra?", t: "There's a snake on the vase beside her, so some people have suggested the queen of Egypt. It's a nice idea with no proof." }
      ],
      look: [
        "The bits of her fingers still in her hair at the back.",
        "The band round her head.",
        "The cobra winding round the vase.",
        "Her sandals. She hasn't taken them off yet."
      ]
    },
    marcus: {
      title: "Marcus Aurelius on Horseback", artist: "Roman", date: "161 to 180", medium: "Gilded bronze", type: "Antiquity",
      lead: "There were twenty-two giant horsemen in ancient Rome. This is the only one that made it.",
      facts: [
        { k: "Saved by a mistake", t: "Christians melted down pagan emperors. They left this one alone because they thought he was Constantine, the first Christian one." },
        { k: "Moved by a pope", t: "He stood at the Lateran for centuries. In 1538 Pope Paul III had him brought here, and a year later the city asked Michelangelo to fix the setting. He ended up designing the whole square round the horse." },
        { k: "The one outside is a copy", t: "Pollution was eating the bronze, so the original came indoors. You walked past the copy on your way in." },
        { k: "In your pocket", t: "He's on the back of the Italian 50 cent coin." },
        { k: "Under glass", t: "The hall was designed by Carlo Aymonino and finished in 2005, in what used to be a garden." }
      ],
      look: [
        "The gold still clinging to his face and cloak, and to the horse.",
        "His legs. There are no stirrups, because the Romans didn't have them.",
        "The outstretched hand. Is it mercy, or is he calming a crowd?",
        "The horse's face, with its open mouth and swollen veins."
      ]
    },
    bronze: {
      title: "Constantine in Bronze", artist: "Roman", date: "4th century", medium: "Gilded bronze", type: "Antiquity",
      lead: "The second giant Constantine in the building. This one's older, tired, and has bags under his eyes.",
      facts: [
        { k: "Part of the first gift", t: "The head, the hand and the globe came from the Lateran in 1471 with the wolf and the boy with the thorn." },
        { k: "He had a crown", t: "The holes in his hair held a crown. A medieval source says it was gold, set with gems." },
        { k: "The missing finger", t: "In 2018 a researcher realised that a big bronze finger in the Louvre belonged to this hand. In 2021 it came back to Rome and fitted." },
        { k: "Compare the two", t: "The marble head in the courtyard is a god. This one's a man who's been running an empire for a long time." }
      ],
      look: [
        "The row of small holes in his hair.",
        "The bags under the eyes and the lines beside the mouth.",
        "The globe he once held, sitting on its own.",
        "The hand. Can you spot which finger was lost?"
      ]
    },
    hercules: {
      title: "Gilded Hercules", artist: "Roman, after a Greek model", date: "2nd century BC", medium: "Gilded bronze", type: "Antiquity",
      roomNote: "The museum's own pages put him both here and in the glass hall next door, so look in both.",
      lead: "Two and a half metres of gold, from the days when the cattle market had its own god.",
      facts: [
        { k: "From the cattle market", t: "He was found near the Tiber in the time of Pope Sixtus IV, in the Forum Boarium, Rome's cattle market." },
        { k: "A temple statue", t: "The museum thinks he was the statue people prayed to in the round temple of Hercules there, in the 2nd century BC." },
        { k: "Greek bones", t: "The long body and small head follow Greek statues of the 4th century BC, in the style of Lysippos, who worked for Alexander the Great." }
      ],
      look: [
        "How much of the gold is left.",
        "The club in one hand and the apples in the other.",
        "The small head on the long body. That's the Greek part."
      ]
    },
    temple: {
      title: "The Temple of Jupiter", artist: "Roman", date: "6th century BC", medium: "Tufa stone", type: "Architecture", wide: true,
      lead: "It looks like a wall of old blocks. It's the bottom of the most important building in the Roman world.",
      facts: [
        { k: "The centre of everything", t: "Generals ended their victory parades here. Every triumph in Rome climbed this hill and stopped at this temple." },
        { k: "Older than the Republic", t: "Tradition says the last kings of Rome built it, and it was opened in the first year of the Republic, 509 BC." },
        { k: "How it stands up", t: "The foundations go down through a layer of clay and rest on the solid rock underneath." },
        { k: "Found by taking walls away", t: "Later buildings covered it. When modern walls were removed, one stretch of the base appeared at its full original height. It's called the Roman Wall." }
      ],
      look: [
        "The size of each block, and how they fit with no mortar.",
        "The painted clay heads in the cases nearby. Early temples were as bright as fairgrounds.",
        "How far the stones run. The temple covered a huge piece of the hill."
      ]
    },
    fortune: {
      title: "The Fortune Teller", artist: "Caravaggio", date: "1596 to 1597", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "She's reading his palm and he's enjoying it. Look at her fingers. She's stealing his ring.",
      facts: [
        { k: "New to Rome", t: "Caravaggio had only been in the city a few years. He painted people you could meet in the street, which wasn't what serious painters did." },
        { k: "No background", t: "There's no room, no street and no story to help you. There's just a wall with light on it, and two people." },
        { k: "He did it twice", t: "There's another version in the Louvre in Paris, with different models." },
        { k: "Bought in one go", t: "It came from the Pio family. Pope Benedict XIV bought their pictures in 1750 to fill this gallery." }
      ],
      look: [
        "Her fingertips on his hand. That's where the ring goes.",
        "His face. He thinks she likes him.",
        "Her eyes, checking whether he's noticed.",
        "The sword at his hip. It's no use to him at all."
      ]
    },
    baptist: {
      title: "John the Baptist", artist: "Caravaggio", date: "1602", medium: "Oil on canvas", type: "Painting",
      lead: "This is meant to be a saint in the desert. It looks like a boy from the next street, laughing, with his arm round a sheep.",
      facts: [
        { k: "Something's missing", t: "John the Baptist normally has a cross, a halo and a lamb. Here there's no cross, no halo, and that's a ram with horns." },
        { k: "Borrowed from the ceiling", t: "The twisted pose is close to the naked young men on Michelangelo's Sistine ceiling. Caravaggio brought one down to earth." },
        { k: "Who wanted it", t: "It was painted for the Mattei family in Rome, then belonged to Cardinal del Monte, who'd given Caravaggio a home." },
        { k: "There's a twin", t: "The Galleria Doria Pamphilj, ten minutes' walk away, has another version." }
      ],
      look: [
        "His grin, over his shoulder, straight at you.",
        "The ram's nose, nearly touching his face.",
        "The light on his shoulder and knee, and the black behind him.",
        "The red cloth underneath him, the only strong colour."
      ]
    },
    burial: {
      title: "The Burial of Saint Petronilla", artist: "Guercino", date: "1621 to 1623", medium: "Oil on canvas", type: "Painting",
      lead: "Seven metres tall. At the bottom they're lowering her into the ground. At the top she's already arrived.",
      facts: [
        { k: "Made for Saint Peter's", t: "It was painted for an altar in Saint Peter's Basilica. A mosaic copy hangs there now." },
        { k: "Taken to Paris", t: "Napoleon's troops took it to the Louvre. The sculptor Antonio Canova got it back, and it's been here since 1818." },
        { k: "Who she was", t: "Petronilla was an early Roman martyr. An old legend made her Saint Peter's daughter." },
        { k: "Two worlds", t: "The bottom half is heavy, muddy work. The top half is silk and clouds. You have to step back to see that she's in both." }
      ],
      look: [
        "The hands reaching up out of the grave. You never see whose they are.",
        "The same woman twice: pale at the bottom, dressed in fine clothes at the top.",
        "The boy with the candle at the edge.",
        "The gravedigger's back, right at your eye level."
      ]
    },
    romulus: {
      title: "Romulus and Remus", artist: "Peter Paul Rubens", date: "1612", medium: "Oil on canvas", type: "Painting",
      lead: "The same wolf and the same twins as downstairs. But Rubens gives her a real family life.",
      facts: [
        { k: "Rubens in Rome", t: "The painter from Antwerp spent years in Italy and drew every ancient statue he could find. He finished this one after he went home." },
        { k: "Copied from a statue", t: "The wolf and babies are close to a group carved beside the ancient statue of the River Tiber, which was then in Rome." },
        { k: "Everyone's here", t: "The river god who carried them, the wolf who fed them, and the shepherd who's about to find them are all in one picture." }
      ],
      look: [
        "The twins' skin. Nobody painted babies like Rubens.",
        "The bird bringing them food. A woodpecker helps the wolf in the legend.",
        "The shepherd coming in from the right.",
        "The wolf's face, much gentler than the bronze one."
      ]
    },
    sibyl: {
      title: "The Sibyl", artist: "Domenichino", date: "1622", medium: "Oil on canvas", type: "Painting",
      lead: "She could see the future. She also has the best clothes in the gallery.",
      facts: [
        { k: "What a sibyl was", t: "Sibyls were prophetesses in the ancient world. Christians later decided they'd predicted the birth of Christ, so they were allowed into churches." },
        { k: "The writing", t: "The Greek on her scroll says there is only one God, infinite and not born. That's the pagan prophetess agreeing with the Bible." },
        { k: "An excuse for beauty", t: "Painters in the 1600s liked sibyls because they could paint a beautiful woman and call it religion. The museum says more or less the same, politely." }
      ],
      look: [
        "The turban, and the way the light catches the cloth.",
        "Her eyes, turned up. She's listening to something.",
        "The scroll with the Greek letters."
      ]
    },
    veiovis: {
      title: "Veiovis", artist: "Roman", date: "1st century BC or 1st century AD", medium: "Marble", type: "Antiquity",
      lead: "A god so obscure that even the Romans weren't sure about him. His temple was swallowed by the building you're standing in.",
      facts: [
        { k: "Who?", t: "Veiovis was a kind of young or opposite Jupiter. Roman writers disagreed about what he was for." },
        { k: "The building that made room", t: "When the Tabularium was built, the god's temple was in the way. They didn't knock it down. They bent the wall round it." },
        { k: "Found where he stood", t: "The statue came from inside the temple, where it must have been the one people worshipped." }
      ],
      look: [
        "He's lost his head, but not his presence.",
        "The dent in the great tufa wall, where it steps back for the temple.",
        "The back of the temple itself, behind the glass."
      ]
    },
    forumview: {
      title: "The View from the Tabularium", artist: "Roman, under Quintus Lutatius Catulus", date: "78 BC", medium: "Tufa and travertine", type: "Architecture", wide: true,
      lead: "Don't leave without doing this. Stand in the arches and the whole Forum is at your feet.",
      facts: [
        { k: "Rome's filing cabinet", t: "The Tabularium is thought to have been the public record office, full of laws and official documents." },
        { k: "Two thousand years of holding on", t: "It closes the end of the Forum like a cliff. The city hall is built on top of it." },
        { k: "Eleven arches", t: "There were eleven bays along this gallery. In the Middle Ages they were bricked up to make a fortress, and only some have been opened again." }
      ],
      look: [
        "The Forum below, with the Colosseum and the Palatine Hill behind it.",
        "The vault in the last bay, the only original one left.",
        "The big carved marble block on the wall, from the Temple of Concord just below you."
      ]
    },
    marforio: {
      title: "Marforio", artist: "Roman", date: "1st or 2nd century", medium: "Marble", type: "Antiquity", wide: true,
      lead: "He's six metres of river god, and for centuries he was Rome's newspaper comments section.",
      facts: [
        { k: "The talking statues", t: "Romans stuck rude poems about the pope and the rich on six old statues. Marforio was one. Pasquino, near Piazza Navona, was his friend." },
        { k: "They had conversations", t: "One statue would ask a question and the other would answer it the next day. You could be punished for the jokes, so nobody signed them." },
        { k: "Which river?", t: "Nobody's sure. People have suggested the Rhine, the Nile and the Tiber. The museum prefers Ocean himself." },
        { k: "Moved for his own good", t: "He used to lie by the Forum, at the foot of the hill, until 1592. Pasquino is still outside, and people still stick poems on him." }
      ],
      look: [
        "His beard, wet and heavy.",
        "The shell in his hand, added by a restorer.",
        "The grey granite columns nearby, with Egyptian priests on them."
      ]
    },
    oldwoman: {
      title: "The Drunk Old Woman", artist: "Roman copy of a Greek original", date: "After a work of the 3rd or 2nd century BC", medium: "Marble", type: "Antiquity",
      lead: "Greek art isn't all perfect bodies. She's old, she's on the floor, and she won't let go of the wine.",
      facts: [
        { k: "A new kind of subject", t: "After Alexander the Great, Greek sculptors got interested in ordinary people: the old, the tired, the drunk." },
        { k: "Funny or sad?", t: "Nobody agrees. She might be a joke, or a follower of the wine god who's had a very good night." },
        { k: "Found at a church", t: "She turned up in 1620 near Sant'Agnese on Via Nomentana. There's another version in Munich." }
      ],
      look: [
        "Both arms round the jar.",
        "Her head thrown back and her mouth open.",
        "The bones in her neck and shoulders. The sculptor didn't spare her."
      ]
    },
    dovemosaic: {
      title: "The Mosaic of the Doves", artist: "Roman, after Sosos of Pergamon", date: "After a work of the 2nd century BC", medium: "Mosaic", type: "Antiquity", wide: true,
      lead: "Four birds on a bowl. Go close, then go closer. It isn't paint.",
      facts: [
        { k: "Famous in its own time", t: "The Roman writer Pliny described a mosaic of doves by the Greek artist Sosos, one drinking and the others in the sun. This looks like a copy of it." },
        { k: "An emperor's floor", t: "It was found in 1737 at Hadrian's Villa in Tivoli." },
        { k: "Tiny pieces", t: "The whole thing is less than a metre wide. The stones are so small that from two steps away they disappear." },
        { k: "You've seen it before", t: "It was copied for centuries, on boxes, brooches and souvenirs." }
      ],
      look: [
        "The dove that's drinking, and the water under its beak.",
        "The shine on the metal bowl, done with coloured stone.",
        "The pattern of beads round the edge."
      ]
    },
    venus: {
      title: "The Capitoline Venus", artist: "Roman, after Praxiteles", date: "After a work of the 4th century BC", medium: "Marble", type: "Antiquity",
      lead: "She's just got out of the bath and somebody's walked in. That somebody is you.",
      facts: [
        { k: "The scandal behind her", t: "In the 4th century BC Praxiteles carved the first life-size naked goddess. Nothing like it had been seen, and the whole ancient world copied the idea. She's one of the results." },
        { k: "A room of her own", t: "She stands in a small eight-sided room off the gallery, alone." },
        { k: "Hardly damaged", t: "She was found around 1670 near the church of San Vitale. Pope Benedict XIV gave her to the museum in 1752." },
        { k: "Slightly too big", t: "She's 1.93 metres tall. It's just enough to remind you she's a goddess." }
      ],
      look: [
        "The hair, piled up and tied in a bow on top.",
        "The locks that have escaped onto her shoulders.",
        "The vase and towel beside her. That's the bath.",
        "Walk round her. She was made to be seen from behind too."
      ]
    },
    fonseca: {
      title: "The Fonseca Bust", artist: "Roman", date: "Early 2nd century", medium: "Marble", type: "Antiquity",
      lead: "You're in a room full of emperors, and the one everybody photographs is a woman with amazing hair.",
      facts: [
        { k: "Name unknown", t: "She's a Roman lady, and that's all we have. Fonseca is a later name attached to the bust, not hers." },
        { k: "How it's done", t: "The sculptor used a drill to make deep holes, so each curl has its own shadow. It's marble pretending to be a sponge." },
        { k: "A date by hairstyle", t: "Empresses set the fashion, and rich women followed. That's how experts can date a Roman woman to within a few years." },
        { k: "The company she keeps", t: "The emperors on the shelves are lined up in the old order. The museum admits that some of the names are doubtful." }
      ],
      look: [
        "The curls from the side. They stand up like a wall.",
        "The back of her head, where the hair turns into a flat coil of plaits.",
        "The long neck and the slight turn. She knows she looks good."
      ]
    },
    homer: {
      title: "Homer", artist: "Roman, after a Greek original", date: "After a work of about 200 BC", medium: "Marble", type: "Antiquity",
      lead: "Nobody knew what Homer looked like. So a sculptor invented a face, and it was so good that everybody believed it.",
      facts: [
        { k: "Made up", t: "If Homer existed at all, he lived about five hundred years before this portrait was invented." },
        { k: "The blind poet", t: "Tradition said he was blind. The sculptor sinks the eyes and lifts the brows, as if he's listening." },
        { k: "Library furniture", t: "Rich Romans put heads of Greek writers and thinkers in their libraries. This room is a whole collection of them." }
      ],
      look: [
        "The eyes, deep and empty.",
        "The hollow cheeks and the forehead.",
        "His neighbours on the shelf. Find Socrates: he's the ugly one with the snub nose."
      ]
    },
    centaurs: {
      title: "The Two Centaurs", artist: "Aristeas and Papias", date: "117 to 138", medium: "Dark grey marble", type: "Antiquity",
      lead: "Half man, half horse, twice. One's young and happy. The other's old, and love has worn him out.",
      facts: [
        { k: "Signed", t: "Very few ancient statues have a signature. Two sculptors from Aphrodisias, in what's now Turkey, put their names on these." },
        { k: "From Hadrian's house", t: "They were dug up in 1736 at Hadrian's Villa in Tivoli by Cardinal Furietti, and the pope bought them in 1765." },
        { k: "Hard to carve", t: "The marble is dark, hard and expensive, from the southern tip of Greece. Using it was a way of showing off." },
        { k: "There's a cousin in colour", t: "The Galleria Doria Pamphilj has another version of one of these, in red and black marble." }
      ],
      look: [
        "The young one's grin and raised hand.",
        "The old one's face. Compare the two.",
        "The veins on the horses' stomachs.",
        "The ceiling, all gold and carved wood."
      ]
    },
    faun: {
      title: "The Red Faun", artist: "Roman, after a Greek original", date: "2nd century", medium: "Red marble", type: "Antiquity",
      lead: "He follows the god of wine, and he's the colour of it.",
      facts: [
        { k: "Hadrian again", t: "He was found in 1736 at Hadrian's Villa, like the centaurs. The museum bought him ten years later." },
        { k: "Part jigsaw", t: "He came out of the ground in pieces. Two restorers filled the gaps with matching red marble. Look for the grey veins and you've found their work." },
        { k: "Good news for farmers", t: "Fauns were supposed to make the flocks breed and keep the wolves away, so people were pleased to see them." },
        { k: "A law on the wall", t: "The bronze sheet in this room is part of the law that gave Vespasian his powers as emperor in 69 AD. It's one of the most important documents in Rome, and most people walk past it." }
      ],
      look: [
        "His teeth. He's laughing properly.",
        "The deer skin tied on one shoulder.",
        "The little tail at the back.",
        "His turned-out foot. He's dancing."
      ]
    },
    gaul: {
      title: "The Dying Gaul", artist: "Roman, after a Greek original", date: "1st century BC", medium: "Marble", type: "Antiquity", wide: true,
      lead: "He's the enemy. The people who beat him ordered this statue, and it's all on his side.",
      facts: [
        { k: "Who he is", t: "A king called Attalus of Pergamon, in what's now Turkey, beat an army of Celts in the 3rd century BC and put up a monument. This copies one of its figures." },
        { k: "How you know he's a Celt", t: "He has a moustache, thick stiff hair and a twisted metal ring round his neck. Greeks and Romans had none of those." },
        { k: "Not a gladiator", t: "For a long time people called him the Dying Gladiator. Lord Byron wrote famous lines about him under that name." },
        { k: "Taken and returned", t: "Napoleon took him to Paris in 1797. He came home in 1816." }
      ],
      look: [
        "The wound in his chest, with the blood carved in stone.",
        "The arm that's holding him up. It won't for much longer.",
        "The ring round his neck.",
        "The curved trumpet lying on the ground under him.",
        "His face, from low down. Crouch if you can."
      ]
    },
    cupid: {
      title: "Cupid and Psyche", artist: "Roman, after a Greek original", date: "After a work of the 3rd or 2nd century BC", medium: "Marble", type: "Antiquity",
      lead: "After the dying man, turn round. It's a first kiss.",
      facts: [
        { k: "The story", t: "Cupid visited Psyche only in the dark and told her never to look. She looked. It took her a whole book of impossible jobs to win him back." },
        { k: "What the names mean", t: "Psyche is Greek for soul. So this is love kissing the soul, which is why it was popular on tombs." },
        { k: "Well travelled", t: "Napoleon took this one too. It went to Paris in 1797 and came back in 1816." }
      ],
      look: [
        "His hand, holding her face still.",
        "How young they are. They're nearly children.",
        "The way the two bodies make one shape."
      ]
    },
    urban: {
      title: "Pope Urban VIII", artist: "Gian Lorenzo Bernini and workshop", date: "1635 to 1640", medium: "Marble", type: "Sculpture",
      lead: "He's the pope who made Bernini. Bernini pays him back with two and a half metres of marble.",
      facts: [
        { k: "The perfect customer", t: "Maffeo Barberini knew Bernini as a boy and spotted what he could do. As pope he gave him Saint Peter's to play with." },
        { k: "A hand from the workshop", t: "The museum lists this as Bernini and helpers. He designed it, and other people did a lot of the carving." },
        { k: "Face to face", t: "At the other end of the hall sits Innocent X, in bronze, by Algardi. Innocent hated the Barberini and drove them out of Rome. Now they have to look at each other for ever." }
      ],
      look: [
        "The raised hand, blessing you or stopping you.",
        "The robe, with folds deep enough to lose a coin in.",
        "The papal crown with its three layers.",
        "Innocent, across the room. Who won?"
      ]
    },
    artemis: {
      title: "Artemis of Ephesus", artist: "Roman, after a Greek original", date: "After a work of the 2nd century BC", medium: "Marble and bronze", type: "Antiquity",
      lead: "She isn't the slim huntress you know. This Artemis comes from Turkey, and she's in charge of absolutely everything that grows.",
      facts: [
        { k: "A wonder of the world", t: "Her temple at Ephesus was one of the Seven Wonders. Copies of her statue were sold all over the Roman world." },
        { k: "What are they?", t: "Breasts, eggs, or parts of bulls that were sacrificed to her? People have argued about it for centuries." },
        { k: "Two materials", t: "The body is marble. The face, hands and feet are bronze." }
      ],
      look: [
        "The rows on her chest. Make up your own mind.",
        "The animals climbing up her skirt.",
        "The dark metal face against the pale stone."
      ]
    },
    lionhorse: {
      title: "Lion Attacking a Horse", artist: "Greek, restored by Ruggero Bascapè", date: "4th to 2nd century BC, restored 1594", medium: "Marble", type: "Antiquity", wide: true,
      lead: "Before the wolf, this was the symbol of Rome. It wasn't a friendly message.",
      facts: [
        { k: "Good government", t: "In the Middle Ages it stood on the Capitoline as a picture of justice. The strong lion was the city. You were the horse." },
        { k: "Sentences read here", t: "Judges are said to have read out death sentences beside it." },
        { k: "Part 1594", t: "The horse's head, legs and tail and the lion's back legs were added by Ruggero Bascapè, a pupil of Michelangelo." },
        { k: "A trip to California", t: "It was restored in 2012 and shown at the Getty Villa in Malibu before it came home." }
      ],
      look: [
        "The claws, deep in the horse's side.",
        "The lion's mane, worn smooth by centuries outdoors.",
        "The join between old stone and new. The horse's head is the easy one."
      ]
    },
    baptism: {
      title: "The Baptism of Christ", artist: "Titian", date: "1511 to 1512", medium: "Oil on canvas", type: "Painting",
      lead: "Two people are changing the history of the world. A third has paid to watch.",
      facts: [
        { k: "The man in the corner", t: "He's Giovanni Ram, a merchant who lived in Venice and ordered the picture. He stands close enough to get wet." },
        { k: "Very early Titian", t: "He was in his early twenties. The soft evening landscape is what Venice was teaching its painters." },
        { k: "It came with the Caravaggios", t: "It belonged to the Pio family, and the pope bought it for the gallery in 1750." }
      ],
      look: [
        "Giovanni Ram, in profile, thinking hard.",
        "The water running over Christ's head.",
        "The sunset behind the trees."
      ]
    },
    europa: {
      title: "The Rape of Europa", artist: "Paolo Veronese", date: "1580 to 1585", medium: "Oil on canvas", type: "Painting", wide: true,
      lead: "What a lovely white bull. What could possibly go wrong?",
      facts: [
        { k: "The story", t: "Jupiter fancied a princess called Europa, so he turned himself into a gentle bull. She climbed on. He ran into the sea and swam to Crete with her." },
        { k: "Told in stages", t: "Read it like a comic. She gets on at the front, she's led away, and then she's out at sea." },
        { k: "There's another", t: "Veronese's most famous version hangs in the Doge's Palace in Venice." },
        { k: "The name stuck", t: "The continent is named after her, which is worth thinking about downstairs, in the room where the Treaty of Rome was signed." }
      ],
      look: [
        "The bull licking her foot. He's the king of the gods.",
        "Her silk dress, coming undone.",
        "The same princess again, small and far away, going out to sea.",
        "The cupids in the trees, throwing flowers."
      ]
    },
    sebastian: {
      title: "Saint Sebastian", artist: "Guido Reni", date: "1615 to 1616", medium: "Oil on canvas", type: "Painting",
      lead: "He's been shot with arrows and he's never looked better.",
      facts: [
        { k: "The story", t: "Sebastian was a Roman soldier who became a Christian. He was tied up and shot by archers. He survived that, and was killed later." },
        { k: "Hardly a scratch", t: "Reni wasn't interested in blood. He wanted a beautiful body and a face turned up to heaven." },
        { k: "One of several", t: "The picture was a success, so there are other versions, including a famous one in Genoa." }
      ],
      look: [
        "His eyes, turned up.",
        "The arrows. Count them. There are fewer than you expect.",
        "The light on his chest against the dark sky."
      ]
    }
  },
  story: [
    { year: "78 BC", title: "The archive on the hill", text: "Rome builds the Tabularium across the end of the Forum. It's still holding up the city hall." },
    { year: "1143", title: "The city takes the hill", text: "Rome's own government sets itself up on the Capitoline, against the pope's wishes. The mayor still works here." },
    { year: "1471", title: "The pope's bronzes", text: "Sixtus IV gives the people of Rome a group of ancient bronzes, the wolf and the boy with the thorn among them. The museum counts this as its birthday, which makes it one of the oldest in the world." },
    { year: "1538", title: "Enter the horse", text: "Paul III has Marcus Aurelius moved here from the Lateran. Michelangelo is asked to sort out the setting and designs the square you see today." },
    { year: "1566", title: "The Vatican clears out", text: "Pius V doesn't want pagan statues in the Vatican and gives a large number of them to the city." },
    { year: "1734", title: "Open to the public", text: "Clement XII buys 418 sculptures from Cardinal Albani and opens Palazzo Nuovo as a museum. The statues are still arranged the way they were then." },
    { year: "1748 to 1750", title: "The paintings arrive", text: "Benedict XIV buys the pictures of the Sacchetti and Pio families, Caravaggio and Rubens included, and creates the Picture Gallery." },
    { year: "1797 to 1816", title: "Gone to Paris", text: "Napoleon takes the Dying Gaul and others to France. Most come back after his defeat." },
    { year: "1876", title: "A city digs itself up", text: "Rome is the new capital of Italy, and building work turns up ancient treasure every week. The museum grows to hold it. Commodus was found two years earlier." },
    { year: "2005", title: "The glass hall", text: "Carlo Aymonino's glass hall opens over the old garden, with Marcus Aurelius in the middle." }
  ],
  visit: [
    { title: "Open every day", text: "9:30 to 19:30, with last entry an hour before closing. On 24 and 31 December it closes at 14:00. It's shut on 1 May and 25 December." },
    { title: "Tickets", text: "The permanent collection is 15 euros, or 9.50 reduced. When exhibitions are on, the combined ticket costs more. Residents of Rome get in free with ID." },
    { title: "Rooms closed for work", text: "In December 2026 the museum's notices listed the Halls of the Horti of Maecenas and the Pietro da Cortona room as closed. Nothing in this guide is in either. Check museicapitolini.org before you go." },
    { title: "Start with the wolf", text: "You go in through Palazzo dei Conservatori, on the right as you come up the steps. Do the first floor, then the paintings upstairs, then go down to the tunnel." },
    { title: "Don't miss the tunnel", text: "It's easy to walk out without finding Palazzo Nuovo. The passage under the square takes you there, and the view over the Forum is on the way." },
    { title: "Go near sunset", text: "The Tabularium faces the Forum. Late in the day the stone turns gold, and it's open until the evening." },
    { title: "Audio and video guides", text: "You can hire them at the ticket office: 4 euros for audio, 6 for video. There's a children's version too." },
    { title: "Getting there", text: "Piazza del Campidoglio 1, up the wide ramp from Piazza Venezia. The ramp is Michelangelo's too. Colosseo on Metro line B is the nearest big stop." }
  ]
});
