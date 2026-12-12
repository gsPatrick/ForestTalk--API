// Trilha de 4 aulas de polonês (iniciante). Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const INTRO = 'Świetnie, {name}! Przejdźmy od razu do rzeczy.';
const DOUBT = 'Masz jakieś pytania przed ćwiczeniem?';
const PRACTICE = 'Doskonale! Ćwiczmy.';

module.exports = {
  ui: {
    right: 'Dobrze, {name}! Przechodzimy dalej.',
    wrong: 'Prawie, {name}. Poprawna odpowiedź to {key}) {text}.',
    pick: 'Wybierz A, B lub C, {name}.',
  },
  lessons: [
    {
      id: 'powitania', title: 'Powitania', icon: 'chat', order: 1,
      newWords: ['cześć', 'dzień dobry', 'dziękuję', 'proszę', 'do widzenia'],
      greeting: 'Cześć, {name}! Jak się dziś masz? Dziś nauczymy się witać po polsku. Zaczynamy?',
      intro: INTRO,
      explanations: [
        '"Cześć" mówimy do znajomych, a "Dzień dobry" jest grzeczne i pasuje w ciągu dnia.',
        '"Dobranoc" mówimy tylko przed snem.',
        'Aby podziękować, mówimy "Dziękuję". Na pożegnanie: "Do widzenia".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Rano spotykasz sąsiada. Co grzecznie mówisz?', ['Dobranoc!', 'Do widzenia!', 'Dzień dobry!'], 'C',
          '"Dzień dobry" to powitanie. "Dobranoc" i "Do widzenia" to pożegnania.'),
        ex('Ktoś ci pomógł. Co mówisz?', ['Dziękuję!', 'Dzień dobry!', 'Do widzenia!'], 'A',
          '"Dziękuję" mówimy, gdy chcemy podziękować.'),
      ],
      closing: 'Lekcja zakończona, {name}! Dziś ćwiczyłeś powitania. Do zobaczenia!',
    },
    {
      id: 'przedstawianie-sie', title: 'Przedstawianie się i rodzina', icon: 'thumb_up', order: 2,
      newWords: ['nazywam się', 'jestem z', 'rodzina', 'mama', 'tata'],
      greeting: 'Cześć, {name}! Dziś nauczymy się opowiadać o sobie i o rodzinie. Zaczynamy?',
      intro: INTRO,
      explanations: [
        'Aby podać imię, powiedz: "Nazywam się Ola".',
        'Aby powiedzieć, skąd jesteś: "Jestem z Brazylii".',
        'O rodzinie: "To jest moja mama" i "To jest mój tata". "Mama" jest rodzaju żeńskiego, więc "moja".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Uzupełnij: "___ Ola."', ['Lubię', 'Mieszkam', 'Nazywam się'], 'C',
          '"Nazywam się Ola" to sposób, by podać imię.'),
        ex('Uzupełnij: "To jest ___ mama."', ['mój', 'moja', 'moje'], 'B',
          '"Mama" jest rodzaju żeńskiego, więc mówimy "moja mama".'),
      ],
      closing: 'Lekcja zakończona, {name}! Dziś nauczyłeś się przedstawiać. Do zobaczenia!',
    },
    {
      id: 'jedzenie', title: 'Jedzenie i restauracja', icon: 'coffee', order: 3,
      newWords: ['chleb', 'woda', 'zupa', 'kawa', 'rachunek'],
      greeting: 'Cześć, {name}! Lubisz chodzić do restauracji? Dziś nauczymy się zamawiać jedzenie. Zaczynamy?',
      intro: INTRO,
      explanations: [
        'W restauracji mówimy grzecznie: "Poproszę kawę".',
        'Chleb i zupę jemy, a wodę i kawę pijemy.',
        'Aby zapłacić, mówimy: "Poproszę rachunek".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('W restauracji chcesz zapłacić. Co mówisz?', ['Poproszę rachunek.', 'Poproszę zupę.', 'Poproszę chleb.'], 'A',
          '"Rachunek" to kartka z kwotą do zapłaty. Zupa i chleb to jedzenie.'),
        ex('Co zwykle pijemy?', ['chleb', 'kawa', 'zupa'], 'B',
          'Kawę pijemy. Chleb i zupę jemy.'),
      ],
      closing: 'Lekcja zakończona, {name}! Dziś nauczyłeś się zamawiać w restauracji. Do zobaczenia!',
    },
    {
      id: 'liczby-i-miasto', title: 'Liczby, zakupy i miasto', icon: 'flight', order: 4,
      newWords: ['jeden', 'dwa', 'trzy', 'ile kosztuje', 'w lewo'],
      greeting: 'Cześć, {name}! Dziś nauczymy się liczyć, pytać o cenę i pytać o drogę. Zaczynamy?',
      intro: INTRO,
      explanations: [
        'Liczby: jeden, dwa, trzy.',
        'W sklepie pytamy o cenę: "Ile to kosztuje?".',
        'Wskazując drogę, mówimy: "w lewo", "w prawo" i "prosto".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Chcesz poznać cenę. O co pytasz?', ['Gdzie jest dworzec?', 'Jak masz na imię?', 'Ile to kosztuje?'], 'C',
          '"Ile to kosztuje?" to pytanie o cenę. Pozostałe pytają o miejsce i imię.'),
        ex('Sklep jest po lewej stronie. Co mówisz?', ['Idź w lewo.', 'Idź w prawo.', 'Idź prosto.'], 'A',
          '"W lewo" oznacza w lewą stronę.'),
      ],
      closing: 'Lekcja zakończona, {name}! Dziś nauczyłeś się pytać o cenę i drogę. Do zobaczenia!',
    },
  ],
};
