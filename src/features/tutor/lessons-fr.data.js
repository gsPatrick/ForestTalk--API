// Trilha de 4 aulas de francês (iniciante). O tutor fala só francês. Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const DOUBT = `As-tu des questions sur cette explication avant de pratiquer ?`;
const PRACTICE = `Parfait ! Pratiquons.`;
const INTRO = `Très bien, {name} ! Allons droit au but.`;

module.exports = {
  ui: {
    right: 'Correct, {name} ! Passons à la suite.',
    wrong: 'Presque, {name}. La bonne réponse est {key}) {text}.',
    pick: 'Choisis A, B ou C pour répondre, {name}.',
  },
  lessons: [
    {
      id: 'salutations', title: 'Salutations', icon: 'chat', order: 1,
      newWords: ['bonjour', 'bonsoir', 'merci', `s'il vous plaît`, 'au revoir'],
      greeting: `Salut, {name} ! Comment vas-tu aujourd'hui ? Aujourd'hui, nous allons apprendre à saluer en français. Prêt à commencer ?`,
      intro: INTRO,
      explanations: [
        `Le matin ou en journée, on dit "Bonjour". Le soir, on dit "Bonsoir".`,
        `Pour remercier, on dit "Merci", et pour être poli, "S'il vous plaît".`,
        `Pour dire au revoir, on dit "Au revoir".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Tu quittes un ami après une conversation. Tu dis : "___".`, ['Bonjour', 'Merci', 'Au revoir'], 'C',
          `"Au revoir" se dit pour partir ; "Bonjour" se dit pour arriver.`),
        ex(`Quelqu'un t'aide. Tu dis : "___".`, ['Bonjour', 'Merci', `S'il vous plaît`], 'B',
          `"Merci" sert à remercier ; "S'il vous plaît" sert à demander quelque chose.`),
      ],
      closing: `Leçon terminée, {name} ! Aujourd'hui, tu as pratiqué les salutations. À bientôt !`,
    },
    {
      id: 'se-presenter-famille', title: 'Se présenter et la famille', icon: 'sunny', order: 2,
      newWords: [`je m'appelle`, 'la famille', 'la mère', 'le père', 'le frère'],
      greeting: `Salut, {name} ! Aujourd'hui, nous allons apprendre à dire comment tu t'appelles et à parler de ta famille. Prêt à commencer ?`,
      intro: INTRO,
      explanations: [
        `Pour dire ton nom, utilise "Je m'appelle" et ton nom : "Je m'appelle Léa".`,
        `Pour demander le nom, on dit "Comment tu t'appelles ?".`,
        `Pour parler de ta famille : "ma mère", "mon père" et "mon frère".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`On te demande : "Comment tu t'appelles ?" Tu réponds : "___ Léa."`, [`Je m'appelle`, 'Mon père', `J'ai`], 'A',
          `"Je m'appelle" sert à dire ton nom.`),
        ex(`La femme qui m'a donné la vie est ma ___.`, ['père', 'frère', 'mère'], 'C',
          `"Mère" désigne la femme qui t'a donné la vie ; "père" et "frère" désignent des hommes.`),
      ],
      closing: `Leçon terminée, {name} ! Aujourd'hui, tu as pratiqué comment te présenter et parler de ta famille. À bientôt !`,
    },
    {
      id: 'nourriture-restaurant', title: 'Nourriture et restaurant', icon: 'coffee', order: 3,
      newWords: [`de l'eau`, 'le pain', 'je voudrais', `l'addition`, 'délicieux'],
      greeting: `Salut, {name} ! Tu as faim ? Aujourd'hui, nous allons apprendre à commander au restaurant. Prêt à commencer ?`,
      intro: INTRO,
      explanations: [
        `Pour commander poliment, dis "Je voudrais" et ce que tu veux : "Je voudrais de l'eau, s'il vous plaît".`,
        `Mots de nourriture : "le pain" et "de l'eau". Si tu aimes beaucoup, dis "Délicieux !".`,
        `Quand tu as fini de manger, tu demandes "L'addition, s'il vous plaît".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Tu as fini de manger et tu veux payer : "___, s'il vous plaît."`, ['Le pain', `De l'eau`, `L'addition`], 'C',
          `"L'addition" est le papier avec le prix du repas.`),
        ex(`Complète : "Je ___ un café, s'il vous plaît."`, ['voudrait', 'voudrais', 'voudrions'], 'B',
          `Avec "je", on dit "je voudrais". "Voudrait" va avec "il" ou "elle", et "voudrions" avec "nous".`),
      ],
      closing: `Leçon terminée, {name} ! Aujourd'hui, tu as pratiqué comment commander au restaurant. À bientôt !`,
    },
    {
      id: 'ville-achats', title: 'Ville et achats', icon: 'flight', order: 4,
      newWords: [`combien ça coûte`, 'où est', 'la rue', 'à droite', 'à gauche'],
      greeting: `Salut, {name} ! Aujourd'hui, nous allons apprendre à demander un prix et à demander son chemin en ville. Prêt à commencer ?`,
      intro: INTRO,
      explanations: [
        `Pour demander le prix, dis "Combien ça coûte ?".`,
        `Pour chercher un endroit, dis "Où est la banque ?".`,
        `Pour les directions : "à droite", "à gauche" et "la rue".`,
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex(`Tu veux connaître le prix d'un pull. Tu demandes : "___ ?"`, ['Où est ce pull', 'Combien ça coûte', `Comment tu t'appelles`], 'B',
          `"Combien ça coûte ?" sert à demander le prix.`),
        ex(`Le contraire de "à gauche" est "à ___".`, ['droite', 'gauche', 'tout droit'], 'A',
          `Le contraire de gauche est droite.`),
      ],
      closing: `Leçon terminée, {name} ! Aujourd'hui, tu as pratiqué les prix et les directions. À bientôt !`,
    },
  ],
};
