// Trilha de 4 aulas de espanhol (iniciante). O tutor fala só espanhol. Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const DOUBT = '¿Tienes alguna duda sobre esta explicación antes de practicar?';
const PRACTICE = '¡Perfecto! Vamos a practicar.';
const INTRO = '¡Muy bien, {name}! Vamos al grano.';

module.exports = {
  ui: {
    right: '¡Correcto, {name}! Vamos con la siguiente.',
    wrong: 'Casi, {name}. La respuesta correcta es {key}) {text}.',
    pick: 'Elige A, B o C para responder, {name}.',
  },
  lessons: [
    {
      id: 'saludos', title: 'Saludos', icon: 'chat', order: 1,
      newWords: ['hola', 'buenos días', 'buenas noches', 'gracias', 'por favor'],
      greeting: '¡Hola, {name}! ¿Cómo estás hoy? Hoy vamos a aprender a saludar en español. ¿Listo para empezar?',
      intro: INTRO,
      explanations: [
        'Por la mañana se dice "Buenos días". Por la noche se dice "Buenas noches".',
        'Para dar las gracias se dice "Gracias", y para pedir algo con educación, "Por favor".',
        'Con amigos puedes decir simplemente "Hola".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Llegas a una cena a las nueve de la noche. Dices: "___".', ['Buenos días', 'Buenas noches', 'Por favor'], 'B',
          '"Buenas noches" se usa por la noche; "Buenos días" es para la mañana.'),
        ex('Alguien te da un regalo. Dices: "___".', ['Por favor', 'Hola', 'Gracias'], 'C',
          '"Gracias" se usa para agradecer; "Por favor" se usa para pedir algo.'),
      ],
      closing: '¡Lección completada, {name}! Hoy practicaste los saludos. ¡Hasta la próxima!',
    },
    {
      id: 'presentarse-familia', title: 'Presentarse y la familia', icon: 'sunny', order: 2,
      newWords: ['me llamo', 'la familia', 'la madre', 'el padre', 'el hermano'],
      greeting: '¡Hola, {name}! Hoy vamos a aprender a decir cómo te llamas y a hablar de tu familia. ¿Listo para empezar?',
      intro: INTRO,
      explanations: [
        'Para decir tu nombre, usa "Me llamo" y tu nombre: "Me llamo Ana".',
        'Para preguntar el nombre a otra persona, se dice "¿Cómo te llamas?".',
        'Para hablar de tu familia: "mi madre", "mi padre" y "mi hermano".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Alguien pregunta: "¿Cómo te llamas?". Respondes: "___ Ana."', ['Me llamo', 'Mi padre', 'Tengo'], 'A',
          '"Me llamo" sirve para decir tu nombre.'),
        ex('La mujer que me dio la vida es mi ___.', ['padre', 'hermano', 'madre'], 'C',
          '"Madre" es la mujer que te dio la vida; "padre" y "hermano" son hombres.'),
      ],
      closing: '¡Lección completada, {name}! Hoy practicaste cómo presentarte y hablar de tu familia. ¡Hasta la próxima!',
    },
    {
      id: 'comida-restaurante', title: 'Comida y restaurante', icon: 'coffee', order: 3,
      newWords: ['el agua', 'el pan', 'quiero', 'la cuenta', 'delicioso'],
      greeting: '¡Hola, {name}! ¿Tienes hambre? Hoy vamos a aprender a pedir comida en un restaurante. ¿Listo para empezar?',
      intro: INTRO,
      explanations: [
        'Para pedir algo, di "Quiero" y lo que necesitas: "Quiero agua, por favor".',
        'Palabras de comida: "el pan" y "el agua". Si te gusta mucho, di "¡Delicioso!".',
        'Cuando terminas de comer, pides "La cuenta, por favor".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Terminaste de comer y quieres pagar. Dices: "___, por favor."', ['El pan', 'El agua', 'La cuenta'], 'C',
          '"La cuenta" es el papel con el precio de la comida.'),
        ex('Yo ___ un café, por favor.', ['quieres', 'quiero', 'quiere'], 'B',
          'Con "yo" el verbo es "quiero". "Quieres" es para "tú" y "quiere" es para "él" o "ella".'),
      ],
      closing: '¡Lección completada, {name}! Hoy practicaste cómo pedir en un restaurante. ¡Hasta la próxima!',
    },
    {
      id: 'ciudad-compras', title: 'Ciudad y compras', icon: 'flight', order: 4,
      newWords: ['cuánto cuesta', 'dónde está', 'la calle', 'a la derecha', 'a la izquierda'],
      greeting: '¡Hola, {name}! Hoy vamos a aprender a preguntar precios y a pedir direcciones en la ciudad. ¿Listo para empezar?',
      intro: INTRO,
      explanations: [
        'Para preguntar el precio, di "¿Cuánto cuesta?".',
        'Para buscar un lugar, di "¿Dónde está el banco?".',
        'Para dar direcciones: "a la derecha", "a la izquierda" y "la calle".',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('Quieres saber el precio de una camiseta. Preguntas: "¿___ esta camiseta?"', ['Dónde está', 'Cuánto cuesta', 'Cómo se llama'], 'B',
          '"¿Cuánto cuesta?" sirve para preguntar el precio.'),
        ex('Lo contrario de "a la izquierda" es "a la ___".', ['derecha', 'izquierda', 'calle'], 'A',
          'Lo contrario de izquierda es derecha.'),
      ],
      closing: '¡Lección completada, {name}! Hoy practicaste precios y direcciones. ¡Hasta la próxima!',
    },
  ],
};
