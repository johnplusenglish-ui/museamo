/* Palazzo Barberini (Gallerie Nazionali di Arte Antica). Rooms and display status checked against the gallery's own catalogue, December 2026. */
window.ROME = window.ROME || { museums: [] };
window.ROME.museums.push({
  id: "barberini",
  ready: true,
  ticketUrl: "https://ticketing.coopculture.it/catalog/CF3A06F8-2911-AA48-4D8F-01981732AD5C?lang=en",
  bookingNote: "One ticket also covers the Galleria Corsini.",
  name: "Palazzo Barberini",
  short: "Barberini",
  kicker: "Gallerie Nazionali di Arte Antica",
  tagline: "A pope's family palace, with Raphael's lover, Caravaggio's Judith and the biggest ceiling in Baroque Rome.",
  span: "1623 to today",
  cover: "cover",
  inside: "inside",
  stone: "nero",
  intro: "The picture gallery fills one long floor of the palace the Barberini built when their man became pope. It's big, so don't try to see it all. Climb a staircase, look up in the Gran Salone, then go hunting for the faces: Raphael's Fornarina, Henry VIII and Caravaggio's Judith.",
  floors: [
    {
      id: "ground",
      name: "Ground floor",
      sub: "The oldest paintings, and the way up",
      rooms: [
        { id: "s2", stone: "giallo", num: "2", name: "Room of the Madonna Advocata", works: ["advocata"] },
        { id: "s6", stone: "lapis", num: "6", name: "Room of Filippo Lippi", works: ["tarquinia"] },
        { id: "stairs", stone: "verde", num: "", name: "The Staircases", works: ["stairs"] }
      ]
    },
    {
      id: "first",
      name: "First floor",
      sub: "The picture gallery and the Gran Salone",
      rooms: [
        { id: "atrio", stone: "porfido", num: "", name: "Bernini's Landing", works: ["velata"] },
        { id: "salone", stone: "giallo", num: "", name: "Gran Salone", works: ["providence"] },
        { id: "s12", stone: "verde", num: "12", name: "Room of the Magdalene", works: ["magdalene"] },
        { id: "s13", stone: "lapis", num: "13", name: "Room of Lorenzo Lotto", works: ["catherine"] },
        { id: "s16", stone: "porfido", num: "16", name: "Room of the Fornarina", works: ["fornarina", "henry", "erasmus", "colonna"] },
        { id: "s17", stone: "verde", num: "17", name: "Room of David and Goliath", works: ["goliath"] },
        { id: "s18", stone: "giallo", num: "18", name: "Sacchi's Room", works: ["wisdom", "urban"] },
        { id: "s20", stone: "lapis", num: "20", name: "Room of Tintoretto and El Greco", works: ["adulteress", "elgreco"] },
        { id: "s24", stone: "porfido", num: "24", name: "Room of Baglione", works: ["baglione"] },
        { id: "s25", stone: "verde", num: "25", name: "Room of the Fortune Teller", works: ["vouet"] },
        { id: "s26", stone: "nero", num: "26", name: "Room of Narcissus", works: ["narcissus"] },
        { id: "s27", stone: "giallo", num: "27", name: "Room of Judith", works: ["judith", "francis", "maffeo"] }
      ]
    }
  ],
  works: {
    advocata: {
      title: "Madonna Advocata",
      artist: "Painter working in Rome",
      date: "11th to 12th century",
      medium: "Tempera on panel covered with canvas",
      type: "Painting", ownFrame: true,
      lead: "Start with the oldest thing in the collection. She's nearly a thousand years old, and she has one job: to listen to you and pass the message on.",
      facts: [
        { k: "The oldest in the house", t: "The gallery dates this panel to the 11th or 12th century. That makes it the oldest painting in the whole collection, older than anything else you'll see today by about three hundred years." },
        { k: "What Advocata means", t: "An advocata is a defender, someone who speaks for you. This type of Mary collects people's prayers and pleads for them with her son. The raised hand, palm out, is that gesture of pleading." },
        { k: "A surprise guest", t: "The usual Advocata stands alone. Here a small Christ appears, blessing with one hand and resting the other on his mother's halo. The gallery calls that unusual for this kind of image." },
        { k: "The look of Byzantium", t: "Flat figures, colour laid in blocks with hard outlines, a face that doesn't move. That's the style of Byzantine icons, which Rome's painters copied for centuries." },
        { k: "A long road here", t: "It hung in the oratory of a church in the Campo Marzio, passed to a convent of nuns, then to the Venetian collector Vittorio Cini. The Italian state bought it in 1987." }
      ],
      look: [
        "Her raised right hand, palm turned out. That's the pleading gesture.",
        "Her other hand, laid flat on her chest.",
        "The jewelled crown on her head. She's dressed like an empress.",
        "The words SANCTA VIRGO VIRGINUM along the bottom of the frame: holy virgin of virgins.",
        "Christ at the top left, his hand resting on her halo."
      ]
    },
    tarquinia: {
      title: "Madonna of Tarquinia",
      artist: "Filippo Lippi",
      date: "1437",
      medium: "Tempera on panel",
      type: "Painting",
      lead: "A young friar from Florence puts the Madonna in an ordinary room, opens a window behind her, and shows off everything he's just learned about perspective.",
      facts: [
        { k: "Dated to the year", t: "The date is painted at the bottom in Roman numerals, 1437. For a painting this old that's rare, and it makes this one of Lippi's earliest fixed points." },
        { k: "From a country church", t: "It comes from the church of Santa Maria di Valverde in Tarquinia, the old Etruscan town north of Rome. It came into the national collection in 1953." },
        { k: "A plain room, a strange throne", t: "The room is bare and domestic, almost empty. The throne isn't. The gallery points out its odd shape and rich materials. That contrast is the point: an everyday space turned into a holy one." },
        { k: "Shapes that echo", t: "The rounded top of the throne repeats the rounded top of the frame, and the window behind. The gallery reads her as the gate of heaven and the throne of wisdom, two old titles for Mary." },
        { k: "Perspective as a toy", t: "Lippi uses the new Florentine trick of perspective to pull your eye through the room and out of the window into a bright town. In 1437 that still felt like magic." }
      ],
      look: [
        "The little label at the bottom with the date in Roman numerals.",
        "The baby, a solid, heavy toddler, clinging to his mother's neck.",
        "The gilded, carved side of the throne on the right.",
        "The red book on the ledge at the far left."
      ]
    },
    stairs: {
      title: "The Two Staircases",
      artist: "Gian Lorenzo Bernini and Francesco Borromini",
      date: "about 1629 to 1633",
      medium: "Stone and stucco",
      type: "Architecture", wide: true,
      lead: "Two staircases face each other across the entrance hall, built by two men who would become the bitterest rivals in Rome. Climb one, come down the other.",
      facts: [
        { k: "An uncle and a nephew", t: "The palace was begun in 1627 by Carlo Maderno, the architect then finishing St Peter's. His assistant was his young nephew, Francesco Borromini." },
        { k: "Passed over", t: "When Maderno died in 1629, the job didn't go to Borromini. It went to Bernini, a young star better known as a sculptor. Borromini stayed on anyway, and for a short time the two worked side by side. The palace was finished in 1633." },
        { k: "Square on the left", t: "Facing into the hall, the big square staircase on the left is Bernini's. It climbs in broad flights round a square well, grand and steady, built for processions." },
        { k: "Oval on the right", t: "The staircase on the right is an oval spiral, a helix that winds up on paired columns. The gallery says it was probably designed by Borromini. Look down the middle and it looks like a shell." },
        { k: "Where they lead", t: "Both stairs climb to the piano nobile, the main floor, where the family received guests. Today that floor is the picture gallery." }
      ],
      look: [
        "From the bottom of the oval stair, the spiral winding up towards the light.",
        "The paired columns that carry each turn of the spiral.",
        "The skylight at the very top of the well.",
        "On Bernini's side, the wide, shallow steps. They were made for walking slowly in robes."
      ]
    },
    velata: {
      title: "The Veiled Vestal, Tuccia",
      artist: "Antonio Corradini",
      date: "1743",
      medium: "Marble",
      type: "Sculpture",
      lead: "A woman under a veil, carved from one block of marble. You know it's stone. Your eyes keep telling you it's cloth.",
      facts: [
        { k: "His speciality", t: "Veiled women were Corradini's trademark for his whole career. The gallery says this one, carved in Rome in 1743, amazed the public when it was new." },
        { k: "Who she is", t: "Tuccia was a Vestal, one of the priestesses who kept the sacred fire of Vesta burning in ancient Rome. Vestals had to stay virgins. A Vestal who broke the vow was buried alive." },
        { k: "The sieve", t: "Tuccia was falsely accused. To prove her innocence she carried water from the Tiber in a sieve, and with Vesta's help it didn't leak. She's holding the sieve in her left hand." },
        { k: "Made to be seen from the front", t: "The front is finished in fine detail. The back is only roughed out. Even so, the gallery points out, every step you take round her gives you a new view." },
        { k: "The veil as a message", t: "The veil stands for modesty and chastity, the whole point of Tuccia's story. It's also thin enough to show every curve underneath. The sculptor gets it both ways." }
      ],
      look: [
        "The sieve in her left hand, the proof of her innocence.",
        "Her face under the veil. You can see the nose and lips through the stone.",
        "The folds of the dress below the veil, much heavier and deeper cut.",
        "Walk to one side and look at the back. It's left rough."
      ]
    },
    providence: {
      title: "The Triumph of Divine Providence",
      artist: "Pietro da Cortona",
      date: "1633 to 1639",
      medium: "Fresco",
      type: "Painting", ownFrame: true,
      lead: "Lie back, if you can find a bench. The whole ceiling of the Gran Salone is one huge advert for a family, painted as if the roof had opened onto heaven.",
      facts: [
        { k: "Six years overhead", t: "Cortona began in 1633 and had it nearly done in three years. Then he went to Venice, came back, and reworked it heavily. It was finished in 1639." },
        { k: "The bees", t: "The Barberini coat of arms was three bees, and they're everywhere in this palace. Here a swarm of giant golden bees flies up the middle of the ceiling, inside a wreath of laurel." },
        { k: "The crown of stars", t: "Divine Providence sits in a blaze of light. She's ordering a woman to carry a crown of twelve stars to the bees. The message: God himself chose the Barberini. Some scholars think it was answering rumours that Urban VIII's election was rigged." },
        { k: "The frame falls apart", t: "Cortona paints a fake stone frame round the edges, then lets figures spill over it. Under Providence it crumbles. At one edge, workers at a forge hammer so hard they break it." },
        { k: "It changed ceilings", t: "Earlier ceilings, like the Sistine, were split into framed pictures. Cortona made one open, crowded sky. Painters from Tiepolo onward copied the idea all over Europe." }
      ],
      look: [
        "The three giant golden bees in the middle, inside the laurel wreath.",
        "Above them, the woman holding up the papal keys and the tall papal crown.",
        "Divine Providence on her cloud, in the brightest patch of the sky.",
        "The painted frame at the edges, where figures sit on it and spill over.",
        "The crown of twelve stars, a ring of white stars just below the bees."
      ]
    },
    magdalene: {
      title: "Mary Magdalene Reading",
      artist: "Piero di Cosimo",
      date: "about 1490",
      medium: "Tempera on panel",
      type: "Painting", ownFrame: true,
      lead: "A saint reading at a window, painted so finely you'd think she was a Florentine lady sitting for her portrait. She may have been both.",
      facts: [
        { k: "How you know it's her", t: "The halo, the long loose hair and the jar of ointment. The jar recalls the women who went to anoint Jesus's body on Easter morning and found the tomb empty." },
        { k: "A mix-up about the hair", t: "Magdalene is usually shown with long hair because of an old misreading of the Gospels. She got confused with the unnamed sinner who washed Jesus's feet with her tears and dried them with her hair." },
        { k: "Maybe a real woman", t: "Her dress, the open book, the pose and the frame round her all come from 15th century portraits. The gallery thinks it may have been painted for, or of, a real woman called Maddalena, dressed as her name saint." },
        { k: "He'd looked north", t: "The tiny, polished detail shows that Piero had studied Flemish painting closely, and understood it. Look at the surface up close." },
        { k: "A baron's gift", t: "Baron Giovanni Barracco gave it to the state in 1907. He's the man behind Rome's small Barracco museum of ancient sculpture." }
      ],
      look: [
        "The ointment jar on the ledge in front of her.",
        "The open book in her hands. Look at the pages and the clasp.",
        "The little folded note on the ledge.",
        "The string of pearls in her hair."
      ]
    },
    catherine: {
      title: "The Mystic Marriage of Saint Catherine",
      artist: "Lorenzo Lotto",
      date: "1524",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "A wedding picture, painted for a real couple's bedroom. The bride is a saint and the groom is a baby, but Lotto knew exactly who would be looking at it.",
      facts: [
        { k: "Signed and dated", t: "Lotto signed it in the middle, LAURENTIUS LOTUS 1524. He was working in Bergamo at the time." },
        { k: "For newlyweds", t: "It was made for the bedroom of a just married couple, Marsilio and Faustina Cassotti. Lotto had already painted their double wedding portrait, which is now in the Prado in Madrid." },
        { k: "The heavenly wedding", t: "Saint Catherine of Alexandria marries the Christ child, who puts a ring on her finger. Mary presides. Saint Jerome, the scholar who translated the Bible, kneels on the left." },
        { k: "Roses have thorns", t: "Behind, two martyrs, Sebastian and George, remind the couple that love for Christ can hurt. The gallery reads the rose they hold that way: passion isn't without thorns." },
        { k: "He priced it by the figure", t: "Lotto worked out his fee saint by saint: 10 ducats for Catherine, only 8 for Jerome, but 15 for the Virgin and Child. Even art has its accounts." }
      ],
      look: [
        "The ring going onto Catherine's finger.",
        "Catherine's hand on her chest, by her loosened bodice.",
        "Saint Jerome on the left, an old man with a big book.",
        "Behind them, the two older saints, Nicholas and Anthony, lost in their reading.",
        "Jerome's lion, peering out at the bottom."
      ]
    },
    fornarina: {
      title: "La Fornarina",
      artist: "Raphael",
      date: "1519 to 1520",
      medium: "Oil on panel",
      type: "Painting",
      lead: "The most famous woman in Rome is half naked, wearing Raphael's name on her arm. Whoever she was, he seems to have painted her for himself.",
      facts: [
        { k: "The baker's daughter", t: "Tradition says she's Margherita Luti, daughter of a baker in Trastevere, and Raphael's lover. Fornarina means little baker. Nobody has proved it, and some scholars doubt it." },
        { k: "Painted for himself?", t: "There's no record of who ordered it. That's one reason people think Raphael painted it for himself, in the last years of his life. It was probably still in his studio when he died in 1520." },
        { k: "A Venus in disguise", t: "Her hands copy the modest Venus of ancient statues: one on her lap, one on her breast. The gallery points out the trick: a gesture of covering up that sends your eye straight to what's covered." },
        { k: "The hidden ring", t: "X-rays found a ruby ring on her left hand, later painted over. People have wondered ever since about a secret marriage." },
        { k: "Already in the house", t: "It belonged to the Sforza, the family who owned this site before the Barberini, and it was one of the first pictures the Barberini bought. The state bought it from them in 1934." }
      ],
      look: [
        "The armband on her left arm, signed RAPHAEL VRBINAS.",
        "Her left hand, where the X-rays found the hidden ring.",
        "The striped silk turban with a jewel pinned in it.",
        "The myrtle bush behind her, Venus's plant. X-rays show a landscape was there first.",
        "Her right hand, holding the see-through veil."
      ]
    },
    henry: {
      title: "Henry VIII",
      artist: "Hans Holbein the Younger",
      date: "1540",
      medium: "Oil on panel",
      type: "Painting",
      lead: "England's most famous king, square on, staring you out. It was painted for his fourth wedding, which lasted a matter of months.",
      facts: [
        { k: "His age is written on it", t: "The Latin at the top, ANNO AETATIS SVAE XLIX, says he was in his 49th year. The gallery dates it to 1540, the year of his marriage to Anne of Cleves." },
        { k: "The king's painter", t: "Holbein, a German, had been Henry's official painter since 1536. He'd already created the famous full-length Henry for Whitehall Palace, which burned in 1698." },
        { k: "Propaganda", t: "The full-on pose, the width of the shoulders and the fixed stare were all designed to make Henry look huge and invincible. By 1540 he was heavy and in poor health. You'd never know it from this." },
        { k: "Showing off the stuff", t: "The gallery asks you to compare the textures: silk brocade, fur, gold thread, the puffs of shirt, the jewels. Holbein makes every one feel different." },
        { k: "How it got to Rome", t: "It came from the Pallavicini collection in Milan and was given to the state by the Torlonia family in 1892." }
      ],
      look: [
        "The Latin inscription in gold on the blue background, giving his age.",
        "The gold thread and the slashes in his sleeves, with white shirt puffed through.",
        "The fur collar. Compare it with the gold brocade next to it.",
        "The heavy gold chain set with pearls.",
        "His tiny mouth and small eyes in that broad face."
      ]
    },
    erasmus: {
      title: "Erasmus of Rotterdam",
      artist: "Quentin Massys",
      date: "about 1517",
      medium: "Oil on panel, moved onto canvas",
      type: "Painting",
      lead: "The most famous scholar in Europe, painted at his desk as a present for a friend. It's one half of a two-part gift for Thomas More.",
      facts: [
        { k: "A present for More", t: "In 1517 Erasmus and his friend Pieter Gillis ordered a pair of portraits to send to Thomas More in England. Letters about it still survive. More was delighted, and wrote poems in which the picture speaks." },
        { k: "Two halves", t: "Erasmus was one panel. Gillis was the other, holding a letter from More and pointing to a book, perhaps More's Utopia." },
        { k: "Like Saint Jerome", t: "Erasmus sits in a study full of books, writing. The gallery says that's deliberate: it echoes pictures of Saint Jerome, the scholar saint. Erasmus presents himself as a pure scholar." },
        { k: "Which one is this?", t: "The one More received is probably at Hampton Court. This one is a top quality replica of the same years by Massys himself." },
        { k: "From Russia", t: "It was in the Stroganoff collection in St Petersburg by 1807, came to Rome, and was given to the Italian state in 1911." }
      ],
      look: [
        "The pen in his hand, mid-sentence.",
        "The books on the shelf, labelled on their edges. One says HIERONYMUS, Jerome.",
        "His fur-lined cloak and black cap.",
        "His face, turned down to the page."
      ]
    },
    colonna: {
      title: "Stefano Colonna",
      artist: "Agnolo Bronzino",
      date: "1546",
      medium: "Oil on panel",
      type: "Painting",
      lead: "A soldier in black armour, cool as ice. Bronzino paints his whole life story without writing a word, then writes his name on the column anyway.",
      facts: [
        { k: "Who he was", t: "Stefano Colonna was a commander for the Medici. He made his name defending Pope Clement VII during the Sack of Rome in 1527." },
        { k: "Read the pose", t: "The burnished armour, the steady stance, the hands showing off helmet and sword, the hard stare. The gallery calls it a biography in a picture." },
        { k: "A pun in stone", t: "The column on the left is a joke on his name. Colonna means column, and the column was his family's emblem. Bronzino signed and dated it on the base, 1546." },
        { k: "At his funeral", t: "Colonna died soon after. The portrait was shown in the church of San Lorenzo in Florence at his funeral in 1548." },
        { k: "Court painter", t: "A few years earlier Bronzino had been made official portrait painter to the Medici court in Florence. This is why." }
      ],
      look: [
        "The writing on the column base, with his name and Bronzino's.",
        "The helmet under his hand, with the Colonna arms and the letters S C.",
        "The sword hilt under his other hand.",
        "The shine on the black armour."
      ]
    },
    goliath: {
      title: "David and Goliath",
      artist: "Daniele da Volterra",
      date: "about 1550",
      medium: "Oil on slate",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A small painting on a slab of slate, about two big men wrestling. It's really an argument about whether painting can beat sculpture.",
      facts: [
        { k: "Painted on both sides", t: "The slate was originally painted on both faces, like the better known version in the Louvre. Each side shows the same fight from the opposite angle." },
        { k: "Painting versus sculpture", t: "In the 1500s artists argued about which art was greater. Sculpture's boast was that you could walk round it. A two-sided painting answers that: here's the back view too." },
        { k: "Back and front", t: "On this face Goliath is seen from behind and David from the front. On the other face it was the other way round." },
        { k: "Michelangelo's shadow", t: "Daniele was Michelangelo's close friend and follower. The twisting, muscular bodies come straight from him. A 17th century owner even listed it as Michelangelo's own work." },
        { k: "Cheaper and prettier", t: "The gallery quotes an old saying: praise the chisel but stick to the brush, it costs less and looks better." }
      ],
      look: [
        "Goliath's huge back, every muscle drawn in.",
        "David's raised sword arm, about to strike.",
        "David kneeling on the giant to hold him down.",
        "The dark, smooth slate showing through in the shadows."
      ]
    },
    wisdom: {
      title: "The Allegory of Divine Wisdom",
      artist: "Andrea Sacchi",
      date: "1629 to 1631",
      medium: "Fresco",
      type: "Painting", wide: true, ownFrame: true,
      lead: "Look up. Before Cortona's crowded sky next door, there was this calm one: Wisdom on a throne, with her eleven helpers sitting in the clouds.",
      facts: [
        { k: "His masterpiece", t: "Sacchi started the ceiling in 1629 and finished in 1631. It's usually called his masterpiece. This room is named after him." },
        { k: "Women who are stars", t: "Eleven women sit round Wisdom, each one a quality like Justice, Beauty or Purity. The gold stars on what they hold make them constellations too: Justice's scales, Fortitude's club, Sweetness's lyre." },
        { k: "From a book of the Bible", t: "It illustrates the Book of Wisdom, which says Wisdom is more beautiful than the sun and above all the order of the stars." },
        { k: "Seen from below", t: "It's not a picture stuck flat on the ceiling. Wisdom's throne and the clouds are seen from underneath, as if the roof had opened." },
        { k: "Recycled for a new pope", t: "Sacchi also painted a canvas version, which hangs in this room. In 1655 Cardinal Antonio Barberini sent it to the new pope, Alexander VII Chigi, whose arms also had stars. A clever gift." }
      ],
      look: [
        "Wisdom on her throne in the centre, under a huge golden sun.",
        "The globe of the world below her, which she rules.",
        "The lions at the foot of the throne.",
        "The women on the clouds either side, each with her star-marked object."
      ]
    },
    urban: {
      title: "Bust of Pope Urban VIII",
      artist: "Gian Lorenzo Bernini",
      date: "1632 to 1633",
      medium: "Marble",
      type: "Sculpture",
      lead: "This is the man who built the palace. Bernini, his favourite artist, makes him look as if he's about to speak to you.",
      facts: [
        { k: "The man in charge", t: "Maffeo Barberini was elected pope in 1623 and took the name Urban VIII. Two years later he bought this site for his nephews. Bernini was his favourite artist." },
        { k: "Tiny tricks", t: "The gallery lists them: lips just about to part, stubble on the cheeks, one button of the cape left undone, and the irises of the eyes drilled into the marble." },
        { k: "A speaking portrait", t: "In 1633 the writer Lelio Guidiccioni said the slight turn of head and shoulder made you feel you were kneeling before a talking portrait of the pope." },
        { k: "Back in the family house", t: "It stayed in the Barberini collection for centuries. The state bought it from the family in 1969." }
      ],
      look: [
        "The undone button on his short cape.",
        "The stubble on his cheeks, scratched into the marble.",
        "His eyes. The irises are drilled, so they catch shadow and seem to look.",
        "His mouth, just open, as if he's about to speak."
      ]
    },
    adulteress: {
      title: "Christ and the Woman Taken in Adultery",
      artist: "Jacopo Tintoretto",
      date: "about 1549",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "Let him who is without sin cast the first stone. The accusers have already gone. Tintoretto sends them running down a tunnel of columns.",
      facts: [
        { k: "The last scene", t: "Christ has just said the famous line from John's Gospel. The priests and soldiers who dragged the woman to him are leaving in confusion." },
        { k: "Hands untied", t: "The woman lifts her hands, now free. The gallery reads it simply: the ropes are off, and so is her sin." },
        { k: "Two spaces", t: "The front of the picture is the meeting with Christ. Behind, a maze of columns rushes away in steep perspective. That's the temple, and the narrow law of the Pharisees. Christ stands in the open." },
        { k: "From Venice via Siena", t: "It was in Venetian collections in the 1600s, then with Cardinal Flavio Chigi in Rome. Prince Mario Chigi gave it to the gallery in 1902." }
      ],
      look: [
        "The woman's raised hands, the rope gone.",
        "The long colonnade behind, racing away to a tiny point.",
        "The men walking away on the right, out of the picture.",
        "Christ, seated on the left, among the crowd."
      ]
    },
    elgreco: {
      title: "The Baptism of Christ",
      artist: "El Greco",
      date: "1596 to 1597",
      medium: "Oil on canvas",
      type: "Painting", ownFrame: true,
      lead: "Two tall, thin canvases hang side by side here, small trial runs for a huge altarpiece in Madrid. The bodies stretch upward like flames.",
      facts: [
        { k: "Sketches for something huge", t: "This and the Adoration of the Shepherds next to it are small models for a giant altarpiece ordered in 1596 by Augustinian nuns at a college in Madrid." },
        { k: "Taken apart", t: "The altarpiece had seven paintings on three tiers, all about the life of Christ. It was taken apart in 1813." },
        { k: "Why so tall?", t: "El Greco uses the narrow format to stretch everything upward, figures and composition, pulled between earth and heaven." },
        { k: "Two kinds of light", t: "The gallery compares it with the Spanish mystic Saint John of the Cross, writing about the dark night of the soul. Earthly light and another, holier light meet here." },
        { k: "Bought together", t: "The two canvases came into the collection together, bought in 1908." }
      ],
      look: [
        "The dove of the Holy Spirit at the centre, in a burst of light.",
        "God the Father at the top, among angels.",
        "John the Baptist pouring water over Christ's head.",
        "The long, pale bodies, stretched far beyond normal proportions."
      ]
    },
    baglione: {
      title: "Sacred Love Defeats Profane Love",
      artist: "Giovanni Baglione",
      date: "1602",
      medium: "Oil on canvas",
      type: "Painting", ownFrame: true,
      lead: "A painted insult. Baglione hated Caravaggio, and this is his answer to Caravaggio's cheeky naked Cupid. Look who's hiding in the shadows.",
      facts: [
        { k: "A reply to Caravaggio", t: "Caravaggio had just painted a naughty, triumphant Cupid for the banker Vincenzo Giustiniani. It's now in Berlin. Baglione painted this for Vincenzo's brother, Cardinal Benedetto." },
        { k: "Signed in the middle", t: "Baglione signed and dated it above the head of the beaten Cupid: IO BAGLIONE 1602. He wanted you to know whose it was." },
        { k: "The devil's face", t: "Out of the dark, the devil turns to look at you. The gallery calls his look earthy. Many people think he has Caravaggio's features. The feud ended in court a year later, when Baglione sued Caravaggio for libel." },
        { k: "Borrowed and not", t: "The strong side light and the shiny surfaces are Caravaggio's tricks. The idealised angel and the fussy armour are old fashioned. You can see Baglione trying to have it both ways." }
      ],
      look: [
        "The devil's face in the shadows, bottom left, looking out at you.",
        "The beaten Cupid on the ground, with his arrows spilled.",
        "The signature and date above Cupid's head. You'll need to be close.",
        "The heavenly Love's shining armour and huge wings."
      ]
    },
    vouet: {
      title: "The Fortune Teller",
      artist: "Simon Vouet",
      date: "1617",
      medium: "Oil on canvas",
      type: "Painting", wide: true, ownFrame: true,
      lead: "A young man is having his palm read. He's so busy looking into her eyes he hasn't noticed what's happening to his purse.",
      facts: [
        { k: "A copy of Caravaggio?", t: "Caravaggio had painted the same scene. His is in the Capitoline Museums. Vouet's version is meaner and funnier." },
        { k: "Found on the back", t: "Restorers in 1996 found Latin on the back of the old canvas, naming Vouet and the date, 1617, painted from life. Until then this picture was thought to be a copy." },
        { k: "His first in Rome", t: "That inscription makes it Vouet's first known Roman painting, done for the great collector Cassiano dal Pozzo. Vouet was French, and later became Louis XIII's painter." },
        { k: "The rude gesture", t: "The old woman behind him makes a rude sign with her fingers at you, the viewer. It needs no translation. It also tells you the purse is about to go." }
      ],
      look: [
        "The young woman's hand holding his palm.",
        "The old woman's fist on his shoulder. That's the rude gesture, made for you.",
        "Her other hand, low down by his waist.",
        "His dopey face, eyes on the girl."
      ]
    },
    narcissus: {
      title: "Narcissus",
      artist: "Caravaggio",
      date: "about 1597 to 1599",
      medium: "Oil on canvas",
      type: "Painting",
      lead: "A boy and his reflection make a closed circle in the dark. Nothing else exists for him. It's one of the strangest pictures in Rome, and nobody agrees who painted it.",
      facts: [
        { k: "The myth", t: "In Ovid, Narcissus falls in love with his own reflection in a pool. He can't tear himself away and dies there. Even crossing into the underworld, he keeps looking." },
        { k: "Is it Caravaggio?", t: "The critic Roberto Longhi gave it to Caravaggio in 1916. Some scholars still say no. The gallery names the main rival candidate, a painter called Spadarino." },
        { k: "Painting itself", t: "The writer Alberti said Narcissus invented painting. What is painting, he asked, but embracing the surface of a pool? This picture is about reflections, doubles and illusions." },
        { k: "A lesson", t: "A critic of the time said the story shows the unhappy end of people who love their own things too much." },
        { k: "Given in 1916", t: "It came to the gallery as a gift in 1916, the same year Longhi named Caravaggio." }
      ],
      look: [
        "His bare knee at the centre, the brightest thing in the picture.",
        "The reflection, darker and slightly blurred.",
        "The circle made by his arms and their reflection.",
        "His brocade jacket, rich and very real."
      ]
    },
    judith: {
      title: "Judith Beheading Holofernes",
      artist: "Caravaggio",
      date: "about 1598 to 1602",
      medium: "Oil on canvas",
      type: "Painting", wide: true,
      lead: "The blade is halfway through. Caravaggio stops the clock at the worst possible moment, and holds it there.",
      facts: [
        { k: "The story", t: "In the Book of Judith, the widow Judith gets the Assyrian general Holofernes drunk in his tent, then cuts off his head and saves her town." },
        { k: "Lost and found", t: "It was painted for the Genoese banker Ottavio Costa. Then it vanished from view. It turned up almost by chance in 1950. The state bought it in 1971." },
        { k: "The model", t: "Judith is probably Fillide Melandroni, a Roman courtesan who posed for Caravaggio several times around then." },
        { k: "A real execution?", t: "Some think the blood came from life. In 1599 Rome watched the public beheading of Beatrice Cenci, and Caravaggio may well have been there." },
        { k: "Moved in the painting", t: "X-rays show Caravaggio adjusted Holofernes's head as he worked, moving it a little away from the body." }
      ],
      look: [
        "Judith's face: frowning, disgusted and determined at once.",
        "The jets of blood from his neck, painted as fine red lines.",
        "His eyes still open, and his mouth mid-scream.",
        "The old maid Abra at the right, gripping the bag for the head.",
        "The red curtain at the top, like a stage."
      ]
    },
    francis: {
      title: "Saint Francis in Meditation",
      artist: "Caravaggio",
      date: "about 1606",
      medium: "Oil on canvas",
      type: "Painting", ownFrame: true,
      lead: "No angels, no birds, no landscape. Just a man, a skull and a cross. Francis kneels in the dark and thinks about death.",
      facts: [
        { k: "From a country church", t: "It comes from the church of San Pietro in Carpineto Romano, a hill town south east of Rome." },
        { k: "Stripped bare", t: "There's nothing in the picture except the stone the cross rests on, the cross, and the skull. The gallery calls it a purely Caravaggesque invention." },
        { k: "Like the garden", t: "The pose echoes Christ praying in the garden of Gethsemane over the cup of suffering. Here the cup is replaced by a skull." },
        { k: "Why Francis", t: "Francis was believed to be the first person to receive Christ's wounds. Thinking about death brings him closer to Christ." }
      ],
      look: [
        "The skull in his hands. He almost strokes it.",
        "The small cross propped on the rock.",
        "The torn, patched brown habit, at his shoulder and sleeve.",
        "The knotted rope belt at his waist."
      ]
    },
    maffeo: {
      title: "Monsignor Maffeo Barberini",
      artist: "Caravaggio",
      date: "about 1598 to 1599",
      medium: "Oil on canvas",
      type: "Painting",
      roomNote: "Bought by the state in 2026. Its new permanent room wasn't confirmed when this guide was written, so ask a guard.",
      lead: "The future Urban VIII at about thirty, pointing at someone just out of sight. It cost Italy 30 million euros, and it's come home to his family's palace.",
      facts: [
        { k: "Before he was pope", t: "Maffeo is dressed as a cleric of the Apostolic Chamber, the papal treasury. He's about thirty, on his way up. He'd become Urban VIII in 1623 and build this palace." },
        { k: "Found by Longhi", t: "The critic Roberto Longhi published it in 1963 as the real Caravaggio portrait of Maffeo. Scholars have broadly agreed with him since." },
        { k: "Very rare", t: "There are around sixty-five paintings securely by Caravaggio, and only three portraits everyone accepts. This is one of them." },
        { k: "On show, then bought", t: "Its private owners let it hang here from November 2024, through the big Caravaggio 2025 show, seen by over 450,000 people. The deal was signed on 10 March 2026, for 30 million euros." },
        { k: "Back with Judith", t: "The state bought Judith in 1971. Now the two hang in the same building, which the gallery calls a symbolic moment." }
      ],
      look: [
        "His pointing right hand, reaching out of the picture.",
        "The paper in his left hand.",
        "The chair beside him, with a rolled document on it.",
        "The white cuffs flashing against the black."
      ]
    }
  },
  story: [
    { year: "1623", title: "A Barberini becomes pope", text: "Cardinal Maffeo Barberini, from a Florentine merchant family, is elected Pope Urban VIII. He'll reign for twenty one years, and his nephews will do very well out of it." },
    { year: "1625", title: "A villa on the hill", text: "Urban buys a villa on the Quirinal Hill from the Sforza family, for his nephews. Instead of knocking it down, the architect builds it into the new palace. The Sforza wing still faces Piazza Barberini." },
    { year: "1627", title: "Maderno starts", text: "Carlo Maderno designs an H shaped palace with a central hall linking two wings. His assistant is his nephew, Francesco Borromini." },
    { year: "1629", title: "Bernini takes over", text: "Maderno dies. The job goes to Bernini, not Borromini, who stays on regardless. The two rivals work side by side for a while. The building is finished in 1633." },
    { year: "1629 to 1639", title: "Two ceilings", text: "Andrea Sacchi paints Divine Wisdom from 1629 to 1631. Pietro da Cortona starts the vast ceiling of the Gran Salone in 1633 and finishes in 1639." },
    { year: "1634", title: "Opera at home", text: "Cardinal Francesco Barberini's private theatre in the palace puts on Il Sant'Alessio, with words by a Barberini cardinal and music by Stefano Landi. There was also a tapestry works, a library and a botanical garden." },
    { year: "1644 to 1653", title: "Thrown out", text: "Urban dies, after a costly war over the town of Castro. The next pope, Innocent X Pamphilj, turns on the family. The palace is seized and only given back in 1653." },
    { year: "1656", title: "A queen's carousel", text: "Christina of Sweden, who has given up her throne, is the star of Rome. On 28 February a few hundred guests watch a great horse show in her honour in the palace courtyard." },
    { year: "1934", title: "The first big buy", text: "The Italian state buys the Fornarina from the Barberini collection. More family treasures follow over the years, Bernini's bust of Urban among them in 1969." },
    { year: "1936", title: "A temple underneath", text: "Builders digging foundations in the old garden find a 2nd century shrine to the god Mithras. You can still visit it, on a guided tour." },
    { year: "1955", title: "The last of the family", text: "Barberini descendants live in the 18th century apartment upstairs until 1955." },
    { year: "1971", title: "Judith arrives", text: "The state buys Caravaggio's Judith Beheading Holofernes, rediscovered in 1950." },
    { year: "2026", title: "Maffeo comes home", text: "On 10 March the state signs to buy Caravaggio's portrait of Maffeo Barberini for 30 million euros. The young man who would build the palace is back inside it." }
  ],
  visit: [
    { title: "One ticket, two palaces", text: "A full ticket costs 15 euros and also gets you into the Galleria Corsini across the river in Trastevere. It's valid for 20 days, so you don't have to do both on the same day." },
    { title: "Closed on Mondays", text: "Open Tuesday to Sunday, 10:00 to 19:00. The ticket office closes at 18:00. Also closed on 25 December and 1 January. Check barberinicorsini.org before you go, as hours change." },
    { title: "Free Sundays", text: "Entry is free on the first Sunday of the month. Book ahead on those days, by phone or online. Under 18s are free every day." },
    { title: "Leave your bag", text: "Handbags, backpacks and umbrellas must go in the cloakroom. The lockers are 40 cm square." },
    { title: "One level", text: "The whole picture gallery is on one floor, the first. There's a ramp and a lift, and a wheelchair you can ask for." },
    { title: "Climb a staircase", text: "Don't take the lift if you can walk. Go up Bernini's square staircase and come down Borromini's oval one, or the other way round." },
    { title: "Look up twice", text: "Find a bench in the Gran Salone and give Cortona's ceiling five minutes. Then find Sacchi's calmer ceiling in room 18 and compare." },
    { title: "Pick your rooms", text: "There are dozens of rooms. If time is short, do room 16 for Raphael and Henry VIII, then rooms 24 to 27 for Caravaggio and his rivals." },
    { title: "The Mithraeum", text: "The Roman shrine to Mithras under the old garden is only open on a guided tour. Book it separately if you want to see it." },
    { title: "Getting there", text: "It's at Via delle Quattro Fontane 13. Barberini on Metro line A is a few minutes' walk. Bernini's Triton fountain is in the piazza at the bottom of the hill." }
  ]
});
