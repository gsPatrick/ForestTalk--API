// Gera MP3 curtos das aulas (alfabeto, exemplos e números) para idiomas sem voz no Android (persa).
// Uso: node --env-file=.env scripts/gerar-audio-aula.js <idioma> <pasta-front>
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { synthesize } = require('../src/providers/elevenlabs/elevenlabs.client');

const [lang, front] = process.argv.slice(2);
const read = (p) => JSON.parse(fs.readFileSync(path.join(front, p), 'utf8'));
const alphabet = read(`assets/content/lessons/alphabet/${lang}.json`);
const numbers = read(`assets/content/lessons/numbers/${lang}.json`);
const texts = new Set();
for (const g of alphabet.groups) for (const l of g.letters) {
  texts.add(l.speak ?? l.char);
  if (l.example?.word) texts.add(l.example.word);
}
for (const e of numbers.entries) texts.add(e.word);

const dir = path.join(front, 'assets/audio/lessons', lang);
fs.mkdirSync(dir, { recursive: true });
const indexPath = path.join(dir, 'index.json');
const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : {};
const name = (t) => `${crypto.createHash('sha1').update(t).digest('hex').slice(0, 10)}.mp3`;

(async () => {
  const todo = [...texts].filter((t) => !(index[t] && fs.existsSync(path.join(dir, index[t]))));
  console.log(`${texts.size} textos, ${todo.length} a gerar`);
  let next = 0, done = 0, failed = 0;
  const worker = async () => {
    while (next < todo.length) {
      const t = todo[next++];
      try {
        const audio = await synthesize(t);
        fs.writeFileSync(path.join(dir, name(t)), audio);
        index[t] = name(t);
        done++;
      } catch (e) { failed++; console.log('falhou:', e.code || e.message); }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  fs.writeFileSync(indexPath, JSON.stringify(index));
  console.log(`ok ${done}, falhas ${failed}`);
})();
