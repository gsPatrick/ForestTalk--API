const { PHASES_PER_GAME } = require('../../config/constants');
// Validação básica do formato dos JSON de conteúdo (falha cedo e com mensagem clara).
const EXPECTED = { true_false: [10], pairs: [8], translation: [10], pronunciation: [8], image: [10] };

function fail(message) {
  throw new Error(`Conteúdo inválido: ${message}`);
}

/** O currículo pode ter de 1 a PHASES_PER_GAME fases (a produção do conteúdo é por blocos), sempre em sequência. */
function validateCurriculum(game, data) {
  const [count] = EXPECTED[game];
  if (!data || !Array.isArray(data.phases) || data.phases.length < 1 || data.phases.length > PHASES_PER_GAME) {
    fail(`${game}/curriculum.json precisa de 1 a ${PHASES_PER_GAME} fases`);
  }
  data.phases.forEach((p, i) => {
    if (p.phase !== i + 1 || !p.theme || !Array.isArray(p.concepts)) fail(`${game}/curriculum.json fase ${i + 1} malformada`);
    if (p.concepts.length !== count) fail(`${game}/curriculum.json fase ${i + 1} deve ter ${count} conceitos`);
    for (const c of p.concepts) {
      // Imagem 76–100: `image` (= id do conceito) no lugar do emoji; os demais jogos exigem emoji.
      const visual = game === 'image' ? c.emoji || c.image : c.emoji;
      if (!c.id || !c.pt || !visual) fail(`${game}/curriculum.json fase ${i + 1} tem conceito sem id/pt/emoji`);
      if (c.image && c.image !== c.id) fail(`${game}/curriculum.json ${c.id}: image deve ser igual ao id`);
    }
  });
}

/** Entradas parciais são válidas (fase sem palavras = "em breve"); só o formato do que existe é conferido. */
function validateEntries(game, code, data) {
  if (!data || typeof data.entries !== 'object' || data.entries === null) fail(`${game}/${code}.json sem "entries"`);
  for (const [id, entry] of Object.entries(data.entries)) {
    if (!entry || typeof entry.word !== 'string' || !entry.word) fail(`${game}/${code}.json sem palavra para ${id}`);
  }
}

module.exports = { validateCurriculum, validateEntries };
