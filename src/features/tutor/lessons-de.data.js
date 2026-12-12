// Trilha de 4 aulas de alemão (iniciante). Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const INTRO = 'Sehr gut, {name}! Fangen wir gleich an.';
const DOUBT = 'Hast du noch eine Frage vor dem Üben?';
const PRACTICE = 'Perfekt! Üben wir.';

module.exports = {
  ui: {
    right: 'Richtig, {name}! Weiter zur nächsten.',
    wrong: 'Fast, {name}. Die richtige Antwort ist {key}) {text}.',
    pick: 'Wähle A, B oder C, {name}.',
  },
  lessons: [
    {
      id: 'begruessungen', title: 'Begrüßungen', icon: 'chat', order: 1,
      newWords: ['Hallo', 'Guten Morgen', 'Danke', 'Bitte', 'Tschüss'],
      greeting: 'Hallo, {name}! Wie geht es dir heute? Heute lernen wir, auf Deutsch zu grüßen. Bereit?',
      intro: INTRO,
      explanations: [
        'Am Morgen sagt man "Guten Morgen", am Abend "Guten Abend".',
        '"Gute Nacht" sagt man nur vor dem Schlafen.',
        'Zum Danken sagt man "Danke". Zum Abschied sagt man "Tschüss".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Es ist Abend und du kommst zu Freunden. Was sagst du?', ['Guten Morgen!', 'Guten Abend!', 'Gute Nacht!'], 'B',
          '"Guten Abend" sagt man bei der Begrüßung am Abend. "Gute Nacht" ist zum Schlafengehen.'),
        ex('Du verabschiedest dich von deinen Freunden. Was sagst du?', ['Hallo!', 'Danke!', 'Tschüss!'], 'C',
          '"Tschüss" sagt man zum Abschied. "Hallo" ist eine Begrüßung.'),
      ],
      closing: 'Lektion beendet, {name}! Heute hast du Begrüßungen geübt. Bis bald!',
    },
    {
      id: 'sich-vorstellen', title: 'Sich vorstellen und Familie', icon: 'thumb_up', order: 2,
      newWords: ['ich heiße', 'ich komme aus', 'die Familie', 'die Mutter', 'der Vater'],
      greeting: 'Hallo, {name}! Heute lernen wir, uns vorzustellen und über die Familie zu sprechen. Bereit?',
      intro: INTRO,
      explanations: [
        'Um deinen Namen zu sagen, sagst du: "Ich heiße Lara".',
        'Um zu sagen, woher du kommst: "Ich komme aus Brasilien".',
        'Die Familie: "Das ist meine Mutter" und "Das ist mein Vater". "Mutter" ist feminin, deshalb "meine".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Ergänze: "Ich ___ Lara."', ['heißen', 'heiße', 'heißt'], 'B',
          'Mit "ich" endet das Verb auf -e: "ich heiße".'),
        ex('Ergänze: "Das ist ___ Mutter."', ['meine', 'mein', 'meiner'], 'A',
          '"Mutter" ist feminin, deshalb sagt man "meine Mutter".'),
      ],
      closing: 'Lektion beendet, {name}! Heute hast du gelernt, dich vorzustellen. Bis bald!',
    },
    {
      id: 'essen-und-trinken', title: 'Essen und Restaurant', icon: 'coffee', order: 3,
      newWords: ['das Brot', 'das Wasser', 'die Suppe', 'die Rechnung', 'ich möchte'],
      greeting: 'Hallo, {name}! Gehst du gern essen? Heute lernen wir, im Restaurant zu bestellen. Bereit?',
      intro: INTRO,
      explanations: [
        'Im Restaurant sagt man höflich: "Ich möchte ein Wasser, bitte".',
        'Brot und Suppe isst man, Wasser trinkt man.',
        'Zum Bezahlen sagt man: "Die Rechnung, bitte".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Du möchtest im Restaurant bezahlen. Was sagst du?', ['Die Rechnung, bitte.', 'Die Suppe, bitte.', 'Das Brot, bitte.'], 'A',
          '"Die Rechnung" zeigt, wie viel man zahlen muss. Suppe und Brot sind Essen.'),
        ex('Ergänze: "Ich ___ ein Wasser."', ['möchtest', 'möchten', 'möchte'], 'C',
          'Mit "ich" sagt man "ich möchte".'),
      ],
      closing: 'Lektion beendet, {name}! Heute hast du gelernt, im Restaurant zu bestellen. Bis bald!',
    },
    {
      id: 'zahlen-und-stadt', title: 'Zahlen, Einkaufen und Stadt', icon: 'flight', order: 4,
      newWords: ['eins', 'zwei', 'drei', 'wie viel kostet', 'links'],
      greeting: 'Hallo, {name}! Heute lernen wir zählen, nach dem Preis fragen und den Weg finden. Bereit?',
      intro: INTRO,
      explanations: [
        'Die Zahlen: eins, zwei, drei.',
        'Im Geschäft fragt man nach dem Preis: "Wie viel kostet das?".',
        'Für den Weg sagt man: "links", "rechts" und "geradeaus".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Du willst den Preis wissen. Was fragst du?', ['Wo ist der Bahnhof?', 'Wie heißt du?', 'Wie viel kostet das?'], 'C',
          '"Wie viel kostet das?" fragt nach dem Preis. Die anderen Fragen betreffen Ort und Name.'),
        ex('Das Geschäft ist auf der linken Seite. Was sagst du?', ['Gehen Sie rechts.', 'Gehen Sie links.', 'Gehen Sie geradeaus.'], 'B',
          '"Links" bedeutet auf der linken Seite.'),
      ],
      closing: 'Lektion beendet, {name}! Heute hast du nach Preis und Weg gefragt. Bis bald!',
    },
  ],
};
