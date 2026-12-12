const { synthesize } = require('../../providers/elevenlabs/elevenlabs.client');

/** Áudio MP3 da fala. O idioma vem no texto; `languageCode` só valida que é um idioma suportado. */
const speak = ({ text, characterId }) => synthesize(text, characterId);

const WORD_CACHE_MAX = 3000;
const wordCache = new Map(); // texto -> MP3 (LRU simples): a mesma palavra nunca é gerada duas vezes

/** Palavra de jogo (voz padrão), com cache no servidor para não gastar crédito de novo. */
async function speakWord({ text, languageCode }) {
  const key = `${languageCode}|${text}`;
  const hit = wordCache.get(key);
  if (hit) {
    wordCache.delete(key);
    wordCache.set(key, hit);
    return hit;
  }
  const audio = await synthesize(text);
  if (wordCache.size >= WORD_CACHE_MAX) wordCache.delete(wordCache.keys().next().value);
  wordCache.set(key, audio);
  return audio;
}

module.exports = { speak, speakWord };
