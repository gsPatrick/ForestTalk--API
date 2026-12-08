// Leitura dos JSON de conteúdo (env.contentDir) com cache em memória. Nenhuma feature lê arquivo direto.
const fs = require('fs');
const path = require('path');
const env = require('../../config/env');
const { PHASES_PER_GAME } = require('../../config/constants');
const { validateCurriculum, validateEntries } = require('./content.validation');

const GAMES = ['true_false', 'pairs', 'translation', 'pronunciation', 'image'];
const cache = new Map();

function readJson(...parts) {
  const file = path.join(env.contentDir, ...parts);
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch {
    throw new Error(`Conteúdo ausente: não foi possível ler ${file} (CONTENT_DIR=${env.contentDir})`);
  }
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(`Conteúdo inválido: JSON malformado em ${file}`);
  }
}

function memo(key, build) {
  if (!cache.has(key)) cache.set(key, build());
  return cache.get(key);
}

function loadCurriculum(game) {
  return memo(`${game}/curriculum`, () => {
    const data = readJson(game, 'curriculum.json');
    validateCurriculum(game, data);
    return data;
  });
}

/** Arquivo do idioma, ou `{ entries: {} }` se ainda não existe (idioma novo sem conteúdo: tudo "em breve"). */
function readLanguageFile(game, languageCode) {
  try {
    return readJson(game, `${languageCode}.json`);
  } catch (err) {
    if (fs.existsSync(path.join(env.contentDir, game, `${languageCode}.json`))) throw err;
    return { version: 0, entries: {} };
  }
}

function loadLanguage(game, languageCode) {
  if (!GAMES.includes(game)) throw new Error(`Jogo desconhecido: ${game}`);
  return memo(`${game}/${languageCode}`, () => {
    const curriculum = loadCurriculum(game);
    const lang = readLanguageFile(game, languageCode);
    validateEntries(game, languageCode, lang);
    const phases = curriculum.phases.map((p) => ({
      phase: p.phase,
      globalPhase: p.globalPhase,
      chapter: p.chapter,
      level: p.level,
      theme: p.theme,
      // Fase sem todas as palavras do idioma ainda não foi produzida: não é jogável ("em breve").
      available: p.concepts.every((c) => lang.entries[c.id]),
      // Conceito com ilustração (Imagem 76–100) traz `image` e não traz `emoji`.
      concepts: p.concepts.map((c) => ({ id: c.id, emoji: c.emoji ?? '', ...(c.image ? { image: c.image } : {}), pt: c.pt, ...lang.entries[c.id] })),
    }));
    return { phases, version: `${curriculum.version}.${lang.version}` };
  });
}

/** Fases do jogo já com as palavras do idioma: `{ phase, globalPhase, chapter, level, theme, available, concepts[] }`. */
const getPhases = (game, languageCode) => loadLanguage(game, languageCode).phases;

/** Versão do conteúdo (curriculum.language) para ETag. */
const getVersion = (game, languageCode) => loadLanguage(game, languageCode).version;

/** Números globais (1..500) das fases jogáveis do idioma, em todos os jogos. */
function getAvailablePhaseNumbers(languageCode) {
  return GAMES.flatMap((game, block) =>
    getPhases(game, languageCode)
      .filter((p) => p.available)
      .map((p) => block * PHASES_PER_GAME + p.phase),
  );
}

function clearCache() {
  cache.clear();
}

module.exports = { getPhases, getVersion, getAvailablePhaseNumbers, clearCache, GAMES };
