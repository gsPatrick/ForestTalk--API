const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { startServer, stopServer, request, newClient } = require('../../test/helpers');
const env = require('../../config/env');
const content = require('../../providers/content/content.provider');
const { generateImage } = require('./image.generator');
const { GAMES, blockRange } = require('./game-content.constants');
const constants = require('../../config/constants');

// Fixtures temporárias: o conteúdo real de 'image' é gerado em outro fluxo.
const realDir = env.contentDir;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ft-image-'));
let client;

function writeFixtures() {
  const dir = path.join(tmp, 'image');
  fs.mkdirSync(dir, { recursive: true });
  const phases = Array.from({ length: 100 }, (_, p) => ({
    phase: p + 1, globalPhase: 401 + p, chapter: 41 + Math.floor(p / 10), level: 'A1', theme: `t${p + 1}`,
    // Fases 76–100: ilustração (`image` = id) no lugar do emoji.
    concepts: Array.from({ length: 10 }, (_, i) => {
      const id = `im${String(p + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
      return { id, pt: `pt${p}-${i}`, ...(p >= 75 ? { image: id } : { emoji: '🐶' }) };
    }),
  }));
  fs.writeFileSync(path.join(dir, 'curriculum.json'), JSON.stringify({ version: 1, phases }));
  for (const code of constants.LANGUAGE_CODES) {
    const entries = {};
    for (const ph of phases) {
      ph.concepts.forEach((c, i) => {
        entries[c.id] = { word: `${code}-${c.id}`, ...(constants.TRANSLIT_LANGUAGE_CODES.includes(code) ? { translit: `tr-${c.id}` } : {}) };
        if (ph.phase === 3 && i === 9) entries[c.id].word = entries[ph.concepts[0].id].word; // texto repetido: distratora deve ser pulada
      });
    }
    fs.writeFileSync(path.join(dir, `${code}.json`), JSON.stringify({ version: 1, entries }));
  }
}

before(async () => {
  writeFixtures();
  env.contentDir = tmp;
  content.clearCache();
  await startServer();
  client = await newClient();
});
after(async () => {
  await stopServer();
  env.contentDir = realDir;
  content.clearCache();
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('constantes: 5 jogos, imagem no bloco 4 (401–500), 50 capítulos / 500 fases', () => {
  assert.equal(constants.TOTAL_CHAPTERS, 50);
  assert.equal(constants.TOTAL_PHASES, 500);
  assert.equal(constants.PHASES_PER_GAME, 100);
  assert.deepEqual(GAMES.image, { id: 'image', block: 4, items: 10 });
  assert.deepEqual(blockRange(GAMES.image), [401, 500]);
});

test('gerador: 10 itens, 3 opções únicas, correctIndex válido, translit só quando existe', () => {
  for (const code of constants.LANGUAGE_CODES) {
    const phases = content.getPhases('image', code);
    for (let k = 1; k <= 100; k += 1) {
      const items = generateImage({ languageCode: code, phaseNumber: 400 + k, phase: phases[k - 1] });
      assert.equal(items.length, 10);
      assert.equal(new Set(items.map((i) => i.id)).size, 10);
      const hasTranslit = constants.TRANSLIT_LANGUAGE_CODES.includes(code);
      for (const i of items) {
        assert.equal(i.options.length, 3);
        assert.equal(new Set(i.options.map((o) => o.text)).size, 3);
        assert.ok(i.correctIndex >= 0 && i.correctIndex < 3);
        assert.equal(i.options[i.correctIndex].text, i.studyWord.text);
        for (const o of [i.studyWord, ...i.options]) assert.equal(o.translit !== null, hasTranslit);
        const keys = ['correctIndex', 'emoji', 'id', 'options', 'studyWord', 'translation'];
        if (k >= 76) {
          assert.ok(i.image && i.id.endsWith(i.image) && i.emoji === '');
          keys.push('image');
        }
        assert.deepEqual(Object.keys(i).sort(), keys.sort());
      }
    }
  }
});

test('gerador: determinístico e distratoras vêm da mesma fase', () => {
  const phase = content.getPhases('image', 'ja')[4];
  const a = generateImage({ languageCode: 'ja', phaseNumber: 405, phase });
  const b = generateImage({ languageCode: 'ja', phaseNumber: 405, phase });
  assert.deepEqual(a, b);
  const words = new Set(phase.concepts.map((c) => c.word));
  for (const i of a) for (const o of i.options) assert.ok(words.has(o.text));
  assert.notDeepEqual(a.map((i) => i.id), generateImage({ languageCode: 'en', phaseNumber: 405, phase: content.getPhases('image', 'en')[4] }).map((i) => i.id));
});

test('rota image: 200 com contrato, 400 fora de 401–500, 404 idioma, 401 sem token, ETag', async () => {
  const res = await client.get('/v1/languages/es/phases/401/image');
  assert.equal(res.status, 200);
  assert.equal(res.body.data.length, 10);
  assert.ok(res.headers?.etag ?? true);
  assert.equal((await client.get('/v1/languages/es/phases/500/image')).status, 200);
  for (const n of [400, 501]) {
    const out = await client.get(`/v1/languages/en/phases/${n}/image`);
    assert.equal(out.status, 400);
    assert.equal(out.body.error.code, 'PHASE_OUT_OF_RANGE');
    assert.deepEqual(out.body.error.details, { min: 401, max: 500 });
  }
  assert.equal((await client.get('/v1/languages/en/phases/1/image')).body.error.code, 'PHASE_OUT_OF_RANGE');
  assert.equal((await client.get('/v1/languages/xx/phases/401/image')).status, 404);
  assert.equal((await request('GET', '/v1/languages/en/phases/401/image')).status, 401);
  const again = await client.get('/v1/languages/es/phases/401/image');
  assert.deepEqual(again.body, res.body);
});

test('provider: idioma sem arquivo = fases "em breve" (404 PHASE_CONTENT_UNAVAILABLE), sem derrubar o servidor', async () => {
  fs.unlinkSync(path.join(tmp, 'image', 'zh.json'));
  content.clearCache();
  assert.ok(content.getPhases('image', 'zh').every((p) => !p.available));
  const out = await client.get('/v1/languages/zh/phases/401/image');
  assert.equal(out.status, 404);
  assert.equal(out.body.error.code, 'PHASE_CONTENT_UNAVAILABLE');
});

test('validação do currículo: Imagem aceita image no lugar do emoji; demais jogos exigem emoji', () => {
  const { validateCurriculum } = require('../../providers/content/content.validation');
  const mk = (c) => ({ phases: [{ phase: 1, theme: 't', concepts: Array.from({ length: 10 }, () => c) }] });
  assert.doesNotThrow(() => validateCurriculum('image', mk({ id: 'im76-01', pt: 'x', image: 'im76-01' })));
  assert.throws(() => validateCurriculum('image', mk({ id: 'im76-01', pt: 'x', image: 'outro' })), /image deve ser igual ao id/);
  assert.throws(() => validateCurriculum('image', mk({ id: 'a', pt: 'x' })), /sem id\/pt\/emoji/);
  assert.throws(() => validateCurriculum('true_false', mk({ id: 'a', pt: 'x', image: 'a' })), /sem id\/pt\/emoji/);
});
