/* The homepage list, by kind of place. A museum with a finished guide is picked up from its own data file;
   everything else here is a place whose guide isn't written yet. pic is a key in ROME_IMAGES.venues. */
window.ROME_VENUES = [
  { id: "museums", name: "Museums", intro: "The great collections of Rome, one room at a time.", guides: ["borghese", "barberini", "vatican"], soon: [
    { name: "Capitoline Museums", why: "The She-wolf, Marcus Aurelius on his horse and the Dying Gaul, on the hill above the Forum.", pic: "capitoline" },
    { name: "Galleria Doria Pamphilj", why: "Velázquez's portrait of Innocent X, in a palace the family still owns.", pic: "doria" }
  ] },
  { id: "sites", name: "Archaeological sites", intro: "Ancient Rome out in the open. These guides will follow the paving, stop by stop.", guides: [], soon: [
    { name: "Colosseum", why: "Look down as well as up. The cages and lifts for the animals were under the floor.", pic: "colosseum" },
    { name: "Roman Forum and Palatine", why: "The centre of the ancient city, with the emperors' palaces on the hill above it.", pic: "forum" },
    { name: "Ostia Antica", why: "Rome's old port: streets, blocks of flats, even a bar with its counter. Far fewer people.", pic: "ostia" },
    { name: "Via Appia Antica", why: "The old road south, still paved, lined with tombs and pines. Best on foot or by bike.", pic: "appia" }
  ] },
  { id: "churches", name: "Churches & monuments", intro: "Masterpieces still in the place they were made for.", guides: [], soon: [
    { name: "Pantheon", why: "A Roman temple that became a church, with a hole in the roof and Raphael buried inside.", pic: "pantheon" },
    { name: "San Luigi dei Francesi", why: "Three Caravaggios about Saint Matthew, in the chapel he painted them for.", pic: "luigi" },
    { name: "Santa Maria della Vittoria", why: "Bernini's Ecstasy of Saint Teresa, staged like a theatre, with the patrons watching from boxes.", pic: "vittoria" },
    { name: "San Pietro in Vincoli", why: "Michelangelo's Moses, made for a pope's tomb that was never built as planned.", pic: "vincoli" },
    { name: "Santa Maria del Popolo", why: "Two more Caravaggios, and a Jonah that looks a lot like the Borghese's satyr.", pic: "popolo" }
  ] }
];
