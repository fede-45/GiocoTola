// Syrakopolis Web Edition — board layout and quiz data (IT/EN)

const BOARD = [
  { id: 1, type: "location", category: "cave", key: "cave_di_rillirina", nameIT: "Cave di Pillirina", nameEN: "Pillirina Quarries" },
  { id: 2, type: "location", category: "coast", key: "punta_della_mola", nameIT: "Punta della Mola", nameEN: "Punta della Mola" },
  { id: 3, type: "bonus", category: "bonus", key: "domande_bonus_siracusa", nameIT: "?", nameEN: "?" },
  { id: 4, type: "location", category: "beach", key: "spiaggia_fontane_bianche", nameIT: "Fontane Bianche", nameEN: "Fontane Bianche Beach" },
  { id: 5, type: "location", category: "nature", key: "riserva_plemmirio", nameIT: "Riserva del Plemmirio", nameEN: "Plemmirio Reserve" },
  { id: 6, type: "special", action: "prigione_sosta", category: "prison", nameIT: "PRIGIONE", nameEN: "PRISON" },
  { id: 7, type: "location", category: "catacomb", key: "catacombe_san_giovanni", nameIT: "Catacombe di San Giovanni", nameEN: "Catacombs of San Giovanni" },
  { id: 8, type: "location", category: "piazza", key: "piazza_santa_lucia", nameIT: "Piazza Santa Lucia", nameEN: "Piazza Santa Lucia" },
  { id: 9, type: "bonus", category: "bonus", key: "domande_bonus_siracusa", nameIT: "?", nameEN: "?" },
  { id: 10, type: "location", category: "church", key: "santa_lucia_della_basilica", nameIT: "Santa Lucia alla Badia", nameEN: "Santa Lucia alla Badia" },
  { id: 11, type: "location", category: "church", key: "santuario_madonna_delle_lacrime", nameIT: "Santuario delle Lacrime", nameEN: "Shrine of Our Lady of Tears" },
  { id: 12, type: "special", action: "bonus_10", category: "star", nameIT: "+10 Punti", nameEN: "+10 Points" },
  { id: 13, type: "location", category: "cave", key: "orecchio_dionisio", nameIT: "Orecchio di Dionisio", nameEN: "Ear of Dionysius" },
  { id: 14, type: "location", category: "garden", key: "latomie_paradiso", nameIT: "Latomie del Paradiso", nameEN: "Latomie del Paradiso" },
  { id: 15, type: "bonus", category: "bonus", key: "domande_bonus_siracusa", nameIT: "?", nameEN: "?" },
  { id: 16, type: "location", category: "theater", key: "teatro_greco", nameIT: "Teatro Greco", nameEN: "Greek Theatre" },
  { id: 17, type: "location", category: "amphitheater", key: "anfiteatro_romano", nameIT: "Anfiteatro Romano", nameEN: "Roman Amphitheatre" },
  { id: 18, type: "special", action: "vai_in_prigione", category: "prison-go", nameIT: "Vai in prigione", nameEN: "Go to Prison" },
  { id: 19, type: "location", category: "temple", key: "tempio_apollo", nameIT: "Tempio di Apollo", nameEN: "Temple of Apollo" },
  { id: 20, type: "location", category: "castle", key: "castello_maniace", nameIT: "Castello Maniace", nameEN: "Maniace Castle" },
  { id: 21, type: "bonus", category: "bonus", key: "domande_bonus_siracusa", nameIT: "?", nameEN: "?" },
  { id: 22, type: "location", category: "piazza", key: "piazza_duomo", nameIT: "Piazza Duomo", nameEN: "Piazza Duomo" },
  { id: 23, type: "location", category: "cathedral", key: "cattedrale_siracusa", nameIT: "Cattedrale di Siracusa", nameEN: "Syracuse Cathedral" },
  { id: 24, type: "special", action: "via", category: "start", nameIT: "START", nameEN: "START" },
];

// short description shown when a tile is clicked/tapped for inspection
const DESCRIPTIONS = {
  it: {
    cave_di_rillirina: "Baia nascosta tra le rocce.",
    punta_della_mola: "Scogliera panoramica perfetta per lo snorkeling.",
    spiaggia_fontane_bianche: "Nota per la sabbia bianca e l'acqua cristallina.",
    riserva_plemmirio: "Area marina protetta con fondali spettacolari.",
    catacombe_san_giovanni: "Complesso sotterraneo con affreschi.",
    piazza_santa_lucia: "Cuore del quartiere storico.",
    santa_lucia_della_basilica: "Ospita il celebre dipinto di Caravaggio.",
    santuario_madonna_delle_lacrime: "Chiesa moderna con forma a cono.",
    orecchio_dionisio: "Grotta calcarea con eccezionale acustica.",
    latomie_paradiso: "Antiche cave di pietra trasformate in giardini.",
    teatro_greco: "Uno dei più grandi teatri antichi ancora esistenti.",
    anfiteatro_romano: "Utilizzato per combattimenti tra gladiatori.",
    tempio_apollo: "Il più antico tempio dorico della Sicilia.",
    castello_maniace: "Fortezza medievale con vista sul mare.",
    piazza_duomo: "Cuore pulsante di Ortigia con la Cattedrale.",
    cattedrale_siracusa: "Costruita su un antico tempio dorico.",
    bonus: "Domanda bonus a sorpresa su Siracusa!",
    prigione_sosta: "Se ci passi semplicemente non succede nulla. Se ci vieni mandato, salti il turno successivo.",
    vai_in_prigione: "Ti manda dritto in prigione: salterai il turno successivo.",
    bonus_10: "Bonus istantaneo di 10 punti.",
    via: "Il punto di partenza di tutti i giocatori.",
  },
  en: {
    cave_di_rillirina: "A hidden bay among the rocks.",
    punta_della_mola: "A scenic cliff, perfect for snorkelling.",
    spiaggia_fontane_bianche: "Known for its white sand and crystal-clear water.",
    riserva_plemmirio: "A protected marine area with spectacular seabeds.",
    catacombe_san_giovanni: "An underground complex with frescoes.",
    piazza_santa_lucia: "The heart of the historic quarter.",
    santa_lucia_della_basilica: "Home to Caravaggio's famous painting.",
    santuario_madonna_delle_lacrime: "A modern, cone-shaped church.",
    orecchio_dionisio: "A limestone cave with extraordinary acoustics.",
    latomie_paradiso: "Ancient stone quarries turned into gardens.",
    teatro_greco: "One of the largest surviving ancient theatres.",
    anfiteatro_romano: "Used for gladiator fights in Roman times.",
    tempio_apollo: "Sicily's oldest Doric temple.",
    castello_maniace: "A medieval fortress overlooking the sea.",
    piazza_duomo: "The beating heart of Ortigia, home to the Cathedral.",
    cattedrale_siracusa: "Built over an ancient Doric temple.",
    bonus: "A surprise bonus question about Syracuse!",
    prigione_sosta: "Just passing through does nothing. If you're sent here, you skip your next turn.",
    vai_in_prigione: "Sends you straight to prison: you'll skip your next turn.",
    bonus_10: "An instant 10-point bonus.",
    via: "The starting point for all players.",
  },
};

// icon glyph per category, used on the board tiles
const CATEGORY_ICON = {
  cave: "\u{1FAA8}",         // rock
  coast: "\u{1F30A}",        // wave
  beach: "\u{1F3D6}\u{FE0F}", // beach with umbrella
  nature: "\u{1F41F}",       // fish
  prison: "\u{1F512}",       // lock
  "prison-go": "\u{1F6A8}",  // rotating light
  catacomb: "\u{26B1}\u{FE0F}", // funerary urn
  piazza: "\u{26F2}",        // fountain
  church: "\u{26EA}",        // church
  star: "\u{2B50}",          // star
  garden: "\u{1F33F}",       // herb
  theater: "\u{1F3AD}",      // masks
  amphitheater: "\u{1F3DF}\u{FE0F}", // stadium
  temple: "\u{1F3DB}\u{FE0F}", // classical building
  castle: "\u{1F3F0}",       // castle
  cathedral: "\u{26EA}",     // church
  start: "\u{1F3C1}",        // checkered flag
  bonus: "\u{2753}",         // question mark
};

const QUESTIONS = {
  it: {
    orecchio_dionisio: [
      { question: "Qual è la caratteristica principale dell'Orecchio di Dionisio?", answers: ["Ha un'acustica eccezionale", "È una grotta sottomarina", "È un tempio dedicato a Dionisio", "Contiene affreschi romani"], correct: 0, explanation: "Grazie alla sua forma, amplifica i suoni in modo straordinario." },
      { question: "Chi ha dato il nome 'Orecchio di Dionisio' alla grotta?", answers: ["Platone", "Caravaggio", "Archimede", "Dionisio I di Siracusa"], correct: 1, explanation: "Il celebre pittore battezzò così la grotta per la sua forma e l'eco particolare." },
      { question: "Qual era l'uso originario della grotta?", answers: ["Un teatro segreto", "Una prigione", "Un luogo di culto", "Una cava di pietra"], correct: 1, explanation: "Si ritiene che fosse usata dai tiranni per ascoltare i prigionieri grazie all'acustica." },
    ],
    latomie_paradiso: [
      { question: "Cosa sono le Latomie del Paradiso?", answers: ["Grotte vulcaniche", "Antiche cave di pietra", "Un complesso di catacombe", "Un sito archeologico romano"], correct: 1, explanation: "Utilizzate per estrarre la pietra con cui furono costruiti molti edifici di Siracusa." },
      { question: "Quale tra queste latomie è la più famosa?", answers: ["Latomia dei Cappuccini", "Latomia di Archimede", "Orecchio di Dionisio", "Latomia delle Muse"], correct: 2, explanation: "Fa parte delle Latomie del Paradiso ed è la più conosciuta." },
      { question: "Perché le Latomie del Paradiso hanno questo nome?", answers: ["Per la bellezza della vegetazione e l'atmosfera suggestiva", "Perché erano considerate sacre dai Greci", "Perché erano un luogo di sepoltura", "Per la loro connessione con miti greci"], correct: 0, explanation: "Oggi sono un giardino con piante esotiche e scorci spettacolari." },
    ],
    teatro_greco: [
      { question: "In che epoca è stato costruito il Teatro Greco di Siracusa?", answers: ["Epoca romana", "V secolo a.C.", "Medioevo", "Età moderna"], correct: 1, explanation: "Costruito sotto il governo di Ierone I e poi ampliato da Ierone II." },
      { question: "Quale drammaturgo mise in scena le sue opere qui?", answers: ["Omero", "Euripide", "Eschilo", "Aristofane"], correct: 2, explanation: "Presentò alcune delle sue tragedie proprio in questo teatro." },
      { question: "Qual era la funzione del teatro oltre agli spettacoli?", answers: ["Mercato", "Riunioni politiche", "Stadio per gare di atletica", "Tempio pagano"], correct: 1, explanation: "Veniva usato per assemblee pubbliche e celebrazioni religiose." },
    ],
    anfiteatro_romano: [
      { question: "Qual era la principale funzione dell'Anfiteatro Romano di Siracusa?", answers: ["Spettacoli di gladiatori", "Riti religiosi", "Assemblee pubbliche", "Scuola di retorica"], correct: 0, explanation: "Era utilizzato per combattimenti e giochi pubblici in epoca romana." },
      { question: "Quale caratteristica differenzia l'Anfiteatro Romano di Siracusa dagli altri anfiteatri italiani?", answers: ["È scavato nella roccia", "È più grande del Colosseo", "Ha una forma circolare perfetta", "È costruito interamente in marmo"], correct: 0, explanation: "A differenza di altri, è parzialmente scavato nella pietra calcarea della zona." },
      { question: "In quale periodo fu costruito?", answers: ["IV secolo a.C.", "I secolo d.C.", "Medioevo", "Rinascimento"], correct: 1, explanation: "Fu edificato durante l'Impero Romano, probabilmente sotto Augusto o Tiberio." },
    ],
    tempio_apollo: [
      { question: "Qual è la particolarità del Tempio di Apollo a Siracusa?", answers: ["È il più antico tempio dorico della Sicilia", "È l'unico tempio dedicato ad Apollo in Italia", "È stato completamente ricostruito nel Medioevo", "Contiene affreschi bizantini"], correct: 0, explanation: "Risale all'inizio del VI secolo a.C., prima ancora di quello di Agrigento." },
      { question: "Durante il periodo medievale, quale funzione aveva il Tempio di Apollo?", answers: ["Fortezza araba", "Chiesa cristiana", "Sede del senato siracusano", "Palazzo del vescovo"], correct: 1, explanation: "Fu trasformato in chiesa prima dai Bizantini e poi dai Normanni." },
      { question: "Dove si trova il Tempio di Apollo?", answers: ["Dentro il Parco Archeologico", "In Ortigia", "Sotto Piazza Duomo", "Nella Riserva del Plemmirio"], correct: 1, explanation: "Si trova all'ingresso dell'isola di Ortigia, vicino al mercato storico." },
    ],
    castello_maniace: [
      { question: "Chi fece costruire il Castello Maniace?", answers: ["Federico II di Svevia", "Ierone II", "Carlo V", "Ruggero II"], correct: 0, explanation: "L'imperatore svevo lo fece edificare nel XIII secolo come fortezza difensiva." },
      { question: "Qual è la posizione strategica del Castello Maniace?", answers: ["Al centro di Siracusa", "Sulla punta dell'isola di Ortigia", "Sulle colline dietro Siracusa", "Sotto la Cattedrale"], correct: 1, explanation: "Si trova sulla punta estrema di Ortigia, dominando il mare." },
      { question: "Qual era la principale funzione del castello?", answers: ["Dimora reale", "Osservatorio astronomico", "Fortezza difensiva", "Tempio militare"], correct: 2, explanation: "Fu costruito per proteggere il porto di Siracusa dagli attacchi nemici." },
    ],
    piazza_duomo: [
      { question: "Quale importante edificio si trova in Piazza Duomo?", answers: ["La Cattedrale di Siracusa", "Il Teatro Greco", "Il Castello Maniace", "L'Anfiteatro Romano"], correct: 0, explanation: "È il monumento più importante della piazza, costruito su un antico tempio greco." },
      { question: "Quale stile architettonico caratterizza la Piazza Duomo?", answers: ["Barocco", "Gotico", "Romanico", "Neoclassico"], correct: 0, explanation: "Dopo il terremoto del 1693, molti edifici furono ricostruiti in stile barocco." },
      { question: "Cosa si trova al centro della piazza?", answers: ["Una grande fontana", "Una statua di Archimede", "Un obelisco egizio", "Una pavimentazione scenografica"], correct: 3, explanation: "L'ampia pavimentazione in pietra chiara esalta la bellezza del barocco siciliano." },
    ],
    cattedrale_siracusa: [
      { question: "Su cosa è stata costruita la Cattedrale di Siracusa?", answers: ["Sulle rovine di un antico foro romano", "Su un tempio dedicato ad Atena", "Su una villa bizantina", "Su una fortezza araba"], correct: 1, explanation: "Si vedono ancora le colonne doriche inglobate nella struttura della chiesa." },
      { question: "Quale evento importante avvenne qui nel 1986?", answers: ["La firma di un trattato di pace", "La visita di Papa Giovanni Paolo II", "L'incoronazione di un re", "Il ritrovamento di antichi manoscritti"], correct: 1, explanation: "Il papa visitò la cattedrale durante il suo viaggio in Sicilia." },
      { question: "Quale stile architettonico prevale nella facciata della Cattedrale?", answers: ["Barocco", "Gotico", "Rinascimentale", "Bizantino"], correct: 0, explanation: "La facciata fu rifatta in stile barocco dopo il terremoto del 1693." },
    ],
    riserva_plemmirio: [
      { question: "Cosa rende speciale la Riserva del Plemmirio?", answers: ["La sua ricca fauna marina", "La presenza di antichi affreschi rupestri", "Un antico acquedotto romano", "Una colonia di fenicotteri rosa"], correct: 0, explanation: "È un'area marina protetta con un'ampia biodiversità." },
      { question: "Quale attività è molto popolare nella riserva?", answers: ["L'escursionismo", "La speleologia", "Le immersioni subacquee", "Il birdwatching"], correct: 2, explanation: "È una delle mete preferite dai subacquei per i suoi fondali ricchi di grotte e relitti." },
      { question: "Quale promontorio è il punto più panoramico della riserva?", answers: ["Capo Passero", "Capo Murro di Porco", "Capo Peloro", "Punta Secca"], correct: 1, explanation: "Offre una vista spettacolare sul mare e sulla costa siracusana." },
    ],
    spiaggia_fontane_bianche: [
      { question: "Perché la spiaggia si chiama 'Fontane Bianche'?", answers: ["Per le sue fontane d'acqua dolce sotterranee", "Per la sabbia bianca e fine", "Per le rocce calcaree bianche della costa", "Per un'antica leggenda su fontane magiche"], correct: 0, explanation: "Prende il nome dalle sorgenti d'acqua dolce che emergono sotto la sabbia." },
      { question: "Quale attività è particolarmente apprezzata a Fontane Bianche?", answers: ["Il windsurf", "Le immersioni subacquee", "Il relax e il nuoto", "Il trekking"], correct: 2, explanation: "Le acque cristalline e la sabbia morbida la rendono perfetta per il relax e il bagno." },
      { question: "Qual è una caratteristica distintiva di Fontane Bianche rispetto ad altre spiagge della zona?", answers: ["Ha le scogliere più alte della Sicilia", "È una delle poche spiagge con sabbia fine", "È raggiungibile solo in barca", "È una spiaggia vulcanica"], correct: 1, explanation: "La maggior parte delle coste siracusane è rocciosa, ma Fontane Bianche ha una lunga distesa di sabbia bianca." },
    ],
    punta_della_mola: [
      { question: "Cosa caratterizza Punta della Mola?", answers: ["È una zona archeologica sottomarina", "È una spiaggia di sabbia finissima", "È un porto naturale per le navi da crociera", "È una località termale"], correct: 0, explanation: "Nei suoi fondali si trovano resti archeologici, come anfore e antiche strutture portuali." },
      { question: "Qual è l'aspetto naturalistico più affascinante di Punta della Mola?", answers: ["La presenza di alte scogliere", "La ricca vegetazione mediterranea", "Le grotte sottomarine", "Le dune di sabbia bianca"], correct: 2, explanation: "È famosa per le sue spettacolari grotte marine e per la biodiversità dei suoi fondali." },
      { question: "Quale attività è comune tra i visitatori di Punta della Mola?", answers: ["Lo sci nautico", "Il campeggio", "Lo snorkeling", "L'arrampicata"], correct: 2, explanation: "Le acque limpide e la fauna marina la rendono perfetta per lo snorkeling e le immersioni." },
    ],
    cave_di_rillirina: [
      { question: "Qual era l'uso principale delle Cave di Pillirina in epoca antica?", answers: ["Estrazione della pietra", "Prigioni per schiavi", "Riti religiosi segreti", "Riserva d'acqua"], correct: 0, explanation: "Le cave venivano utilizzate per estrarre la pietra arenaria, usata per costruire edifici e monumenti siracusani." },
      { question: "Cosa si può vedere oggi nelle Cave di Pillirina?", answers: ["Dipinti preistorici", "Grotte con stalattiti", "Resti di strumenti antichi e segni di estrazione", "Antichi mosaici romani"], correct: 2, explanation: "Si possono ancora vedere i segni lasciati dagli scalpellini sulla pietra." },
      { question: "Dove si trovano esattamente le Cave di Pillirina?", answers: ["Vicino alla Riserva del Plemmirio", "Nel centro storico di Ortigia", "All'interno del Teatro Greco", "Lungo la costa nord di Siracusa"], correct: 0, explanation: "Si trovano nei pressi della riserva naturale, in un'area di grande interesse paesaggistico e archeologico." },
    ],
    catacombe_san_giovanni: [
      { question: "Qual era la funzione principale delle Catacombe di San Giovanni?", answers: ["Rifugio per i cristiani perseguitati", "Cimitero paleocristiano", "Tempio sotterraneo pagano", "Prigione romana"], correct: 1, explanation: "Le catacombe erano un grande luogo di sepoltura dei primi cristiani." },
      { question: "Cosa si può trovare nelle Catacombe di San Giovanni?", answers: ["Affreschi bizantini", "Una rete di tunnel sotterranei", "Un lago sotterraneo", "Statue greche"], correct: 1, explanation: "Sono tra le più grandi catacombe in Italia, con una vasta rete di gallerie e tombe." },
      { question: "Qual è una caratteristica unica delle Catacombe di San Giovanni rispetto ad altre in Italia?", answers: ["Sono più grandi di quelle di Roma", "Hanno una basilica in superficie", "Sono interamente scavate nel marmo", "Contengono resti di un tempio egizio"], correct: 1, explanation: "Sopra le catacombe sorge una basilica medievale dedicata a San Giovanni Evangelista." },
    ],
    piazza_santa_lucia: [
      { question: "In quale anno il corpo di Santa Lucia è stato riportato a Siracusa per l'ultima volta?", answers: ["2021", "2022", "2023", "2024"], correct: 3, explanation: "Il corpo di Santa Lucia è stato riportato a Siracusa in occasione della festa di Santa Lucia nel dicembre 2024. Stabilmente si trova a Venezia e viene riportato solo in occasioni straordinarie." },
      { question: "Quale famoso edificio si trova in Piazza Santa Lucia?", answers: ["La Cattedrale di Siracusa", "La Chiesa di Santa Lucia alla Badia", "Il Castello Maniace", "Il Teatro Greco"], correct: 1, explanation: "Piazza Santa Lucia è dominata dalla Chiesa di Santa Lucia alla Badia, che ospita un'opera di Caravaggio, 'Il seppellimento di Santa Lucia'." },
      { question: "Qual è l'importanza religiosa di Piazza Santa Lucia?", answers: ["È un luogo di pellegrinaggio per la sua vicinanza con la Cattedrale", "È associata al culto di Santa Lucia, patrona di Siracusa", "È sede di un antico monastero", "È stata costruita su un tempio greco"], correct: 1, explanation: "Piazza Santa Lucia è legata al culto della patrona di Siracusa, celebrata ogni anno con grandi processioni." },
    ],
    santa_lucia_della_basilica: [
      { question: "Cosa custodisce la Chiesa di Santa Lucia alla Badia?", answers: ["Un dipinto di Caravaggio", "Una reliquia di San Paolo", "Un mosaico bizantino", "Una statua romana"], correct: 0, explanation: "Ospita 'Il seppellimento di Santa Lucia', capolavoro di Caravaggio dipinto nel 1608." },
      { question: "In che piazza si affaccia Santa Lucia alla Badia?", answers: ["Piazza Duomo", "Piazza Archimede", "Piazza Santa Lucia", "Piazza Minerva"], correct: 0, explanation: "La chiesa si affaccia sulla scenografica Piazza Duomo di Ortigia." },
      { question: "In quale stile fu ricostruita la chiesa dopo il terremoto del 1693?", answers: ["Barocco", "Gotico", "Romanico", "Neoclassico"], correct: 0, explanation: "Come gran parte del Val di Noto, fu ricostruita in stile barocco." },
    ],
    santuario_madonna_delle_lacrime: [
      { question: "Perché il Santuario della Madonna delle Lacrime è famoso?", answers: ["Per la sua cupola dorata", "Per un miracolo avvenuto nel 1953", "Per il suo stile romanico", "Per essere la chiesa più antica di Siracusa"], correct: 1, explanation: "Un'immagine della Madonna pianse lacrime umane per quattro giorni, attirando pellegrini da tutto il mondo." },
      { question: "Quale elemento architettonico caratterizza il santuario?", answers: ["La grande guglia a forma di lacrima", "Un chiostro medievale", "Un campanile con 100 campane", "Una cripta sotterranea"], correct: 0, explanation: "La sua forma ricorda simbolicamente una lacrima, in onore del miracolo del 1953." },
      { question: "Dove si trova l'immagine miracolosa della Madonna delle Lacrime?", answers: ["Nella cappella principale del santuario", "Nel Duomo di Siracusa", "In una grotta vicino alla città", "Nel Museo Archeologico Paolo Orsi"], correct: 0, explanation: "L'icona miracolosa è conservata all'interno del santuario in un'area dedicata alla preghiera." },
    ],
    domande_bonus_siracusa: [
      { question: "Quale celebre matematico e inventore dell'antichità nacque a Siracusa?", answers: ["Euclide", "Pitagora", "Archimede", "Talete"], correct: 2, explanation: "Archimede di Siracusa è uno dei più grandi scienziati dell'antichità." },
      { question: "Quale mare bagna la città di Siracusa?", answers: ["Mar Tirreno", "Mar Ionio", "Mar Mediterraneo", "Mar Adriatico"], correct: 1, explanation: "Siracusa si affaccia sul Mar Ionio, che bagna la costa orientale della Sicilia." },
      { question: "Qual è il nome dell'antico quartiere storico di Siracusa situato su un'isola?", answers: ["Ortigia", "Neapolis", "Tiche", "Acradina"], correct: 0, explanation: "Ortigia è il cuore storico di Siracusa, ricco di monumenti, chiese e vicoli suggestivi." },
      { question: "Quale tra questi piatti tipici è originario di Siracusa?", answers: ["Pasta con le sarde", "Pasta alla siracusana", "Arancino", "Cous cous di pesce"], correct: 1, explanation: "La pasta alla siracusana è un piatto tradizionale con acciughe, pangrattato e pomodoro." },
      { question: "Durante quale evento storico Siracusa fu assediata dai Romani nel 212 a.C.?", answers: ["Prima Guerra Punica", "Seconda Guerra Punica", "Guerra del Peloponneso", "Rivolta dei Siculi"], correct: 1, explanation: "Durante la Seconda Guerra Punica, i Romani conquistarono Siracusa nonostante le difese di Archimede." },
      { question: "Quale grande zar visitò Siracusa nel 1693 dopo il terremoto che devastò la città?", answers: ["Carlo V", "Napoleone", "Pietro il Grande", "Federico II"], correct: 2, explanation: "Lo zar Pietro il Grande visitò Siracusa durante il suo viaggio in Europa." },
      { question: "Qual è il nome della fonte leggendaria situata a Ortigia, famosa per le sue piante di papiro?", answers: ["Fonte Aretusa", "Fonte Ciane", "Fonte del Plemmirio", "Fonte Dionisio"], correct: 0, explanation: "La Fonte Aretusa è legata alla leggenda della ninfa Aretusa ed è uno dei simboli di Siracusa." },
    ],
  },

  en: {
    orecchio_dionisio: [
      { question: "What is the main feature of the Ear of Dionysius?", answers: ["It has exceptional acoustics", "It's an underwater cave", "It's a temple dedicated to Dionysus", "It contains Roman frescoes"], correct: 0, explanation: "Thanks to its shape, it amplifies sound extraordinarily." },
      { question: "Who gave the cave the name 'Ear of Dionysius'?", answers: ["Plato", "Caravaggio", "Archimedes", "Dionysius I of Syracuse"], correct: 1, explanation: "The famous painter named it for its shape and unusual echo." },
      { question: "What was the cave originally used for?", answers: ["A secret theatre", "A prison", "A place of worship", "A stone quarry"], correct: 1, explanation: "It's believed tyrants used it to eavesdrop on prisoners thanks to its acoustics." },
    ],
    latomie_paradiso: [
      { question: "What are the Latomie del Paradiso?", answers: ["Volcanic caves", "Ancient stone quarries", "A catacomb complex", "A Roman archaeological site"], correct: 1, explanation: "Used to extract the stone that built many of Syracuse's buildings." },
      { question: "Which of these quarries is the most famous?", answers: ["Latomia dei Cappuccini", "Latomia di Archimede", "Ear of Dionysius", "Latomia delle Muse"], correct: 2, explanation: "It's part of the Latomie del Paradiso and the best known of them." },
      { question: "Why are the Latomie del Paradiso named that way?", answers: ["For the beautiful vegetation and evocative atmosphere", "Because the Greeks considered them sacred", "Because they were a burial site", "For their link to Greek myths"], correct: 0, explanation: "Today they're a garden with exotic plants and spectacular views." },
    ],
    teatro_greco: [
      { question: "When was the Greek Theatre of Syracuse built?", answers: ["Roman era", "5th century BC", "Middle Ages", "Modern era"], correct: 1, explanation: "Built under Hieron I and later expanded by Hieron II." },
      { question: "Which playwright staged his works here?", answers: ["Homer", "Euripides", "Aeschylus", "Aristophanes"], correct: 2, explanation: "He premiered some of his tragedies right in this theatre." },
      { question: "Besides performances, what else was the theatre used for?", answers: ["A market", "Political assemblies", "An athletics stadium", "A pagan temple"], correct: 1, explanation: "It was used for public assemblies and religious celebrations." },
    ],
    anfiteatro_romano: [
      { question: "What was the main function of the Roman Amphitheatre of Syracuse?", answers: ["Gladiator shows", "Religious rites", "Public assemblies", "A school of rhetoric"], correct: 0, explanation: "It was used for fights and public games in Roman times." },
      { question: "What sets Syracuse's Roman Amphitheatre apart from other Italian amphitheatres?", answers: ["It's carved into the rock", "It's bigger than the Colosseum", "It has a perfectly circular shape", "It's built entirely of marble"], correct: 0, explanation: "Unlike others, it's partly carved into the local limestone." },
      { question: "In which period was it built?", answers: ["4th century BC", "1st century AD", "Middle Ages", "Renaissance"], correct: 1, explanation: "It was built during the Roman Empire, likely under Augustus or Tiberius." },
    ],
    tempio_apollo: [
      { question: "What makes the Temple of Apollo in Syracuse special?", answers: ["It's Sicily's oldest Doric temple", "It's the only temple to Apollo in Italy", "It was fully rebuilt in the Middle Ages", "It contains Byzantine frescoes"], correct: 0, explanation: "It dates to the early 6th century BC, even earlier than the one in Agrigento." },
      { question: "During the medieval period, what was the Temple of Apollo used for?", answers: ["An Arab fortress", "A Christian church", "The seat of the Syracuse senate", "The bishop's palace"], correct: 1, explanation: "It was turned into a church, first by the Byzantines and then the Normans." },
      { question: "Where is the Temple of Apollo located?", answers: ["Inside the Archaeological Park", "In Ortigia", "Under Piazza Duomo", "In the Plemmirio Reserve"], correct: 1, explanation: "It stands at the entrance to the island of Ortigia, near the historic market." },
    ],
    castello_maniace: [
      { question: "Who had Maniace Castle built?", answers: ["Frederick II of Swabia", "Hieron II", "Charles V", "Roger II"], correct: 0, explanation: "The Swabian emperor had it built in the 13th century as a defensive fortress." },
      { question: "What is the strategic position of Maniace Castle?", answers: ["In the centre of Syracuse", "At the tip of the island of Ortigia", "On the hills behind Syracuse", "Under the Cathedral"], correct: 1, explanation: "It stands at the very tip of Ortigia, dominating the sea." },
      { question: "What was the castle's main purpose?", answers: ["A royal residence", "An astronomical observatory", "A defensive fortress", "A military temple"], correct: 2, explanation: "It was built to protect the port of Syracuse from enemy attacks." },
    ],
    piazza_duomo: [
      { question: "Which important building stands in Piazza Duomo?", answers: ["The Cathedral of Syracuse", "The Greek Theatre", "Maniace Castle", "The Roman Amphitheatre"], correct: 0, explanation: "It's the square's most important monument, built over an ancient Greek temple." },
      { question: "Which architectural style characterises Piazza Duomo?", answers: ["Baroque", "Gothic", "Romanesque", "Neoclassical"], correct: 0, explanation: "After the 1693 earthquake, many buildings were rebuilt in Baroque style." },
      { question: "What sits at the centre of the square?", answers: ["A large fountain", "A statue of Archimedes", "An Egyptian obelisk", "A scenic stone paving"], correct: 3, explanation: "The wide pale-stone paving highlights the beauty of Sicilian Baroque." },
    ],
    cattedrale_siracusa: [
      { question: "What was the Cathedral of Syracuse built on top of?", answers: ["The ruins of an ancient Roman forum", "A temple dedicated to Athena", "A Byzantine villa", "An Arab fortress"], correct: 1, explanation: "Doric columns are still visible embedded in the church's structure." },
      { question: "What important event took place here in 1986?", answers: ["The signing of a peace treaty", "The visit of Pope John Paul II", "The coronation of a king", "The discovery of ancient manuscripts"], correct: 1, explanation: "The Pope visited the cathedral during his trip to Sicily." },
      { question: "Which architectural style dominates the Cathedral's facade?", answers: ["Baroque", "Gothic", "Renaissance", "Byzantine"], correct: 0, explanation: "The facade was rebuilt in Baroque style after the 1693 earthquake." },
    ],
    riserva_plemmirio: [
      { question: "What makes the Plemmirio Reserve special?", answers: ["Its rich marine wildlife", "Ancient rock frescoes", "An ancient Roman aqueduct", "A colony of pink flamingos"], correct: 0, explanation: "It's a protected marine area with wide biodiversity." },
      { question: "Which activity is very popular in the reserve?", answers: ["Hiking", "Caving", "Scuba diving", "Birdwatching"], correct: 2, explanation: "It's a favourite spot for divers thanks to its caves and wrecks." },
      { question: "Which headland is the reserve's most scenic viewpoint?", answers: ["Capo Passero", "Capo Murro di Porco", "Capo Peloro", "Punta Secca"], correct: 1, explanation: "It offers a spectacular view over the sea and the Syracuse coastline." },
    ],
    spiaggia_fontane_bianche: [
      { question: "Why is the beach called 'Fontane Bianche' (White Fountains)?", answers: ["For underground freshwater springs", "For its fine white sand", "For the white limestone rocks on the coast", "For an old legend about magic fountains"], correct: 0, explanation: "It's named after freshwater springs that surface beneath the sand." },
      { question: "Which activity is especially popular at Fontane Bianche?", answers: ["Windsurfing", "Scuba diving", "Relaxing and swimming", "Trekking"], correct: 2, explanation: "The crystal-clear water and soft sand make it perfect for relaxing and swimming." },
      { question: "What sets Fontane Bianche apart from other beaches in the area?", answers: ["It has Sicily's tallest cliffs", "It's one of the few beaches with fine sand", "It's reachable only by boat", "It's a volcanic beach"], correct: 1, explanation: "Most of the Syracuse coastline is rocky, but Fontane Bianche has a long stretch of white sand." },
    ],
    punta_della_mola: [
      { question: "What characterises Punta della Mola?", answers: ["It's an underwater archaeological site", "It's a fine sandy beach", "It's a natural harbour for cruise ships", "It's a spa town"], correct: 0, explanation: "Its seabed holds archaeological remains, like amphorae and ancient port structures." },
      { question: "What's the most fascinating natural feature of Punta della Mola?", answers: ["Tall cliffs", "Rich Mediterranean vegetation", "Underwater caves", "White sand dunes"], correct: 2, explanation: "It's famous for its spectacular sea caves and the biodiversity of its seabed." },
      { question: "Which activity is common among visitors to Punta della Mola?", answers: ["Water skiing", "Camping", "Snorkelling", "Rock climbing"], correct: 2, explanation: "The clear waters and marine life make it perfect for snorkelling and diving." },
    ],
    cave_di_rillirina: [
      { question: "What were the Pillirina Quarries mainly used for in ancient times?", answers: ["Extracting stone", "Prisons for slaves", "Secret religious rites", "A water reserve"], correct: 0, explanation: "The quarries were used to extract the sandstone used to build Syracuse's monuments." },
      { question: "What can be seen today at the Pillirina Quarries?", answers: ["Prehistoric paintings", "Stalactite caves", "Remains of ancient tools and quarrying marks", "Ancient Roman mosaics"], correct: 2, explanation: "You can still see the marks left by stonecutters on the rock." },
      { question: "Where exactly are the Pillirina Quarries located?", answers: ["Near the Plemmirio Reserve", "In the historic centre of Ortigia", "Inside the Greek Theatre", "Along Syracuse's northern coast"], correct: 0, explanation: "They lie near the nature reserve, an area of great scenic and archaeological interest." },
    ],
    catacombe_san_giovanni: [
      { question: "What was the main purpose of the Catacombs of San Giovanni?", answers: ["A refuge for persecuted Christians", "An early Christian cemetery", "An underground pagan temple", "A Roman prison"], correct: 1, explanation: "The catacombs were a vast burial site for early Christians." },
      { question: "What can be found in the Catacombs of San Giovanni?", answers: ["Byzantine frescoes", "A network of underground tunnels", "An underground lake", "Greek statues"], correct: 1, explanation: "They're among the largest catacombs in Italy, with an extensive network of galleries and tombs." },
      { question: "What's unique about the Catacombs of San Giovanni compared to others in Italy?", answers: ["They're bigger than Rome's", "They have a basilica above ground", "They're entirely carved from marble", "They contain remains of an Egyptian temple"], correct: 1, explanation: "A medieval basilica dedicated to St. John the Evangelist stands above the catacombs." },
    ],
    piazza_santa_lucia: [
      { question: "In which year was Saint Lucy's body last brought back to Syracuse?", answers: ["2021", "2022", "2023", "2024"], correct: 3, explanation: "Saint Lucy's relics were brought back to Syracuse for her feast in December 2024. They normally reside in Venice and only return on special occasions." },
      { question: "Which famous building stands in Piazza Santa Lucia?", answers: ["The Cathedral of Syracuse", "The Church of Santa Lucia alla Badia", "Maniace Castle", "The Greek Theatre"], correct: 1, explanation: "Piazza Santa Lucia is dominated by the Church of Santa Lucia alla Badia, home to a Caravaggio masterpiece, 'The Burial of Saint Lucy'." },
      { question: "What is the religious significance of Piazza Santa Lucia?", answers: ["It's a pilgrimage site for its proximity to the Cathedral", "It's linked to the cult of Saint Lucy, patron of Syracuse", "It houses an ancient monastery", "It was built over a Greek temple"], correct: 1, explanation: "Piazza Santa Lucia is tied to the cult of Syracuse's patron saint, celebrated every year with grand processions." },
    ],
    santa_lucia_della_basilica: [
      { question: "What does the Church of Santa Lucia alla Badia hold?", answers: ["A painting by Caravaggio", "A relic of Saint Paul", "A Byzantine mosaic", "A Roman statue"], correct: 0, explanation: "It houses 'The Burial of Saint Lucy', a Caravaggio masterpiece painted in 1608." },
      { question: "Which square does Santa Lucia alla Badia face?", answers: ["Piazza Duomo", "Piazza Archimede", "Piazza Santa Lucia", "Piazza Minerva"], correct: 0, explanation: "The church overlooks the scenic Piazza Duomo in Ortigia." },
      { question: "In what style was the church rebuilt after the 1693 earthquake?", answers: ["Baroque", "Gothic", "Romanesque", "Neoclassical"], correct: 0, explanation: "Like most of the Val di Noto, it was rebuilt in Baroque style." },
    ],
    santuario_madonna_delle_lacrime: [
      { question: "Why is the Shrine of Our Lady of Tears famous?", answers: ["For its golden dome", "For a miracle that happened in 1953", "For its Romanesque style", "For being Syracuse's oldest church"], correct: 1, explanation: "An image of the Madonna wept human tears for four days, drawing pilgrims from around the world." },
      { question: "Which architectural feature characterises the shrine?", answers: ["Its huge tear-shaped spire", "A medieval cloister", "A bell tower with 100 bells", "An underground crypt"], correct: 0, explanation: "Its shape symbolically evokes a tear, in honour of the 1953 miracle." },
      { question: "Where is the miraculous image of Our Lady of Tears kept?", answers: ["In the shrine's main chapel", "In Syracuse Cathedral", "In a cave near the city", "In the Paolo Orsi Archaeological Museum"], correct: 0, explanation: "The miraculous icon is kept inside the shrine, in an area dedicated to prayer." },
    ],
    domande_bonus_siracusa: [
      { question: "Which famous mathematician and inventor of antiquity was born in Syracuse?", answers: ["Euclid", "Pythagoras", "Archimedes", "Thales"], correct: 2, explanation: "Archimedes of Syracuse is one of the greatest scientists of antiquity." },
      { question: "Which sea borders the city of Syracuse?", answers: ["Tyrrhenian Sea", "Ionian Sea", "Mediterranean Sea", "Adriatic Sea"], correct: 1, explanation: "Syracuse faces the Ionian Sea, which washes Sicily's eastern coast." },
      { question: "What's the name of Syracuse's ancient historic quarter, located on an island?", answers: ["Ortigia", "Neapolis", "Tyche", "Achradina"], correct: 0, explanation: "Ortigia is the historic heart of Syracuse, full of monuments, churches and charming alleys." },
      { question: "Which of these dishes originated in Syracuse?", answers: ["Pasta con le sarde", "Pasta alla siracusana", "Arancino", "Fish couscous"], correct: 1, explanation: "Pasta alla siracusana is a traditional dish made with anchovies, breadcrumbs and tomato." },
      { question: "During which historical event was Syracuse besieged by the Romans in 212 BC?", answers: ["First Punic War", "Second Punic War", "Peloponnesian War", "Revolt of the Sicels"], correct: 1, explanation: "During the Second Punic War, the Romans conquered Syracuse despite Archimedes' defences." },
      { question: "Which great tsar visited Syracuse in 1693 after the earthquake that devastated the city?", answers: ["Charles V", "Napoleon", "Peter the Great", "Frederick II"], correct: 2, explanation: "Tsar Peter the Great visited Syracuse during his tour of Europe." },
      { question: "What's the name of the legendary spring in Ortigia, famous for its papyrus plants?", answers: ["Fountain of Arethusa", "Ciane Spring", "Plemmirio Spring", "Fountain of Dionysius"], correct: 0, explanation: "The Fountain of Arethusa is tied to the legend of the nymph Arethusa and is one of Syracuse's symbols." },
    ],
  },
};
