// Trilha de 4 aulas de italiano (iniciante). O tutor fala só italiano. Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const DOUBT = `Hai domande su questa spiegazione prima di fare pratica?`;
const PRACTICE = `Perfetto! Facciamo pratica.`;
const INTRO = `Molto bene, {name}! Andiamo dritti al punto.`;

module.exports = {
  ui: {
    right: 'Corretto, {name}! Passiamo alla prossima.',
    wrong: 'Quasi, {name}. La risposta corretta è {key}) {text}.',
    pick: 'Scegli A, B o C per rispondere, {name}.',
  },
  lessons: [
    {
      id: 'saluti', title: 'Saluti', icon: 'chat', order: 1,
      newWords: ['ciao', 'buongiorno', 'buonanotte', 'grazie', 'per favore'],
      greeting: `Ciao, {name}! Come stai oggi? Oggi impariamo a salutare in italiano. Pronto per iniziare?`,
      intro: INTRO,
      explanations: [
        `La mattina si dice "Buongiorno". Prima di dormire si dice "Buonanotte".`,
        `Per ringraziare si dice "Grazie", e per chiedere con gentilezza, "Per favore".`,
        `Con gli amici puoi dire semplicemente "Ciao".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Incontri un vicino alle otto di mattina. Dici: "___".`, ['Buonanotte', 'Buongiorno', 'Per favore'], 'B',
          `"Buongiorno" si usa la mattina; "Buonanotte" si dice prima di andare a dormire.`),
        ex(`Qualcuno ti aiuta. Dici: "___".`, ['Ciao', 'Per favore', 'Grazie'], 'C',
          `"Grazie" si usa per ringraziare; "Per favore" si usa per chiedere qualcosa.`),
      ],
      closing: `Lezione completata, {name}! Oggi hai praticato i saluti. Alla prossima!`,
    },
    {
      id: 'presentarsi-famiglia', title: 'Presentarsi e la famiglia', icon: 'sunny', order: 2,
      newWords: ['mi chiamo', 'la famiglia', 'la madre', 'il padre', 'il fratello'],
      greeting: `Ciao, {name}! Oggi impariamo a dire come ti chiami e a parlare della tua famiglia. Pronto per iniziare?`,
      intro: INTRO,
      explanations: [
        `Per dire il tuo nome, usa "Mi chiamo" e il nome: "Mi chiamo Sara".`,
        `Per chiedere il nome a un'altra persona, si dice "Come ti chiami?".`,
        `Per parlare della famiglia: "mia madre", "mio padre" e "mio fratello".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Ti chiedono: "Come ti chiami?". Rispondi: "___ Sara."`, ['Mi chiamo', 'Mio padre', 'Ho'], 'A',
          `"Mi chiamo" serve per dire il tuo nome.`),
        ex(`La donna che mi ha dato la vita è mia ___.`, ['padre', 'fratello', 'madre'], 'C',
          `"Madre" è la donna che ti ha dato la vita; "padre" e "fratello" sono uomini.`),
      ],
      closing: `Lezione completata, {name}! Oggi hai praticato come presentarti e parlare della famiglia. Alla prossima!`,
    },
    {
      id: 'cibo-ristorante', title: 'Cibo e ristorante', icon: 'coffee', order: 3,
      newWords: [`l'acqua`, 'il pane', 'vorrei', 'il conto', 'delizioso'],
      greeting: `Ciao, {name}! Hai fame? Oggi impariamo a ordinare al ristorante. Pronto per iniziare?`,
      intro: INTRO,
      explanations: [
        `Per ordinare con gentilezza, di' "Vorrei" e quello che vuoi: "Vorrei dell'acqua, per favore".`,
        `Parole del cibo: "il pane" e "l'acqua". Se ti piace molto, di' "Delizioso!".`,
        `Quando hai finito di mangiare, chiedi "Il conto, per favore".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Hai finito di mangiare e vuoi pagare: "___, per favore."`, ['Il pane', `L'acqua`, 'Il conto'], 'C',
          `"Il conto" è il foglio con il prezzo del pasto.`),
        ex(`Io ___ un caffè, per favore.`, ['vorrebbe', 'vorrei', 'vorremmo'], 'B',
          `Con "io" si dice "vorrei". "Vorrebbe" va con "lui" o "lei", e "vorremmo" con "noi".`),
      ],
      closing: `Lezione completata, {name}! Oggi hai praticato come ordinare al ristorante. Alla prossima!`,
    },
    {
      id: 'citta-acquisti', title: 'Città e acquisti', icon: 'flight', order: 4,
      newWords: ['quanto costa', `dov'è`, 'la strada', 'a destra', 'a sinistra'],
      greeting: `Ciao, {name}! Oggi impariamo a chiedere i prezzi e le indicazioni in città. Pronto per iniziare?`,
      intro: INTRO,
      explanations: [
        `Per chiedere il prezzo, di' "Quanto costa?".`,
        `Per cercare un posto, di' "Dov'è la banca?".`,
        `Per le indicazioni: "a destra", "a sinistra" e "la strada".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Vuoi sapere il prezzo di una maglietta. Chiedi: "___ questa maglietta?"`, [`Dov'è`, 'Quanto costa', 'Come si chiama'], 'B',
          `"Quanto costa?" serve per chiedere il prezzo.`),
        ex(`Il contrario di "a sinistra" è "a ___".`, ['destra', 'sinistra', 'dritto'], 'A',
          `Il contrario di sinistra è destra.`),
      ],
      closing: `Lezione completata, {name}! Oggi hai praticato prezzi e indicazioni. Alla prossima!`,
    },
  ],
};
