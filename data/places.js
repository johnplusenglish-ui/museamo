/* Every place, in one list. The website's front page and the app's Explore tab both read it (the app through its own build step).
   kind   museum, site or church. Each kind has its own part of the index.
   ready  true once there's a guide to open. Everything else says it's in preparation.
   top    two or three works to name on the card. id must exist in that museum's data, so a wrong one is caught when the page is built.
   go     a reason to visit, for a museum whose own tagline only lists its works. Used on the front page and in the app. The words come from that museum's introduction.
   know   two short facts to have before you go. They come from that museum's own "Before you go in" page, so change both together.
   Inside a guide, rooms can be other things too. Give a room  label: 'Stop 3'  on an open site, or  label: 'Contarelli Chapel' / 'Left aisle' / 'North wall'  in a church. Works listed under it then say that instead of a room number. */
window.ROME_PLACES = [
  { id: 'borghese', kind: 'museum', ready: true, top: [{ id: 'apollo', t: 'Apollo and Daphne', by: 'Bernini' }, { id: 'david', t: 'David', by: 'Bernini' }, { id: 'goliath', t: 'David with the Head of Goliath', by: 'Caravaggio' }],
    know: ['Timed tickets only. Your slot lasts up to two hours.', 'Closed on Mondays. Last entry is at 17:45.'] },
  { id: 'vatican', kind: 'museum', ready: true, top: [{ id: 'laocoon', t: 'Laocoön and His Sons', by: '' }, { id: 'athens', t: 'The School of Athens', by: 'Raphael' }, { id: 'judgement', t: 'The Last Judgement', by: 'Michelangelo' }],
    know: ['Book on the official site. Others copy its name and charge more.', 'Closed on Sundays, except the last one of the month.'] },
  { id: 'barberini', kind: 'museum', ready: true, top: [{ id: 'judith', t: 'Judith Beheading Holofernes', by: 'Caravaggio' }, { id: 'fornarina', t: 'La Fornarina', by: 'Raphael' }, { id: 'providence', t: 'The ceiling of the Gran Salone', by: 'Pietro da Cortona' }],
    know: ['One ticket also covers the Galleria Corsini.', 'Closed on Mondays. Open 10:00 to 19:00.'] },
  { id: 'capitoline', kind: 'museum', ready: true, go: "Two palaces on Michelangelo's square, with the finest view of the Forum in Rome between them.", top: [{ id: 'marcus', t: 'Marcus Aurelius on Horseback', by: '' }, { id: 'wolf', t: 'The She-wolf', by: '' }, { id: 'gaul', t: 'The Dying Gaul', by: '' }],
    know: ['Open every day, 9:30 to 19:30.', 'You can also buy a ticket on the day.'] },
  { id: 'doria', kind: 'museum', ready: true, go: 'The family still owns it, and the pictures hang the way they did in the 1700s: frame to frame, floor to ceiling.', top: [{ id: 'innocent', t: 'Pope Innocent X', by: 'Velázquez' }, { id: 'berninipope', t: 'Bust of Innocent X', by: 'Bernini' }, { id: 'mirrorhall', t: 'The Hall of Mirrors', by: '' }],
    know: ["Book ahead. You won't get in without a reservation.", 'Closed on Wednesdays.'] },
  { id: 'colosseum', kind: 'site', name: 'Colosseum', line: 'Look down as well as up. The cages and lifts for the animals were under the floor.' },
  { id: 'forum', kind: 'site', name: 'Roman Forum and Palatine', line: "The centre of the ancient city, with the emperors' palaces on the hill above it." },
  { id: 'ostia', kind: 'site', name: 'Ostia Antica', line: "Rome's old port: streets, blocks of flats, even a bar with its counter. Far fewer people." },
  { id: 'pantheon', kind: 'church', name: 'Pantheon', line: 'A Roman temple that became a church, with a hole in the roof and Raphael buried inside.' },
  { id: 'luigi', kind: 'church', name: 'San Luigi dei Francesi', line: 'Three Caravaggios about Saint Matthew, in the chapel he painted them for.' },
  { id: 'vittoria', kind: 'church', name: 'Santa Maria della Vittoria', line: "Bernini's Ecstasy of Saint Teresa, staged like a theatre, with the patrons watching from boxes." },
  { id: 'vincoli', kind: 'church', name: 'San Pietro in Vincoli', line: "Michelangelo's Moses, made for a pope's tomb that was never built as planned." },
  { id: 'popolo', kind: 'church', name: 'Santa Maria del Popolo', line: "Two more Caravaggios, and a Jonah that looks a lot like the Borghese's satyr." }
];
window.ROME_KINDS = [{ id: 'museum', name: 'Museums' }, { id: 'site', name: 'Ancient sites' }, { id: 'church', name: 'Churches' }];
