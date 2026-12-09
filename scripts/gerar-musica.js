// Gera uma música ORIGINAL (letra nossa, 100% IA) com a ElevenLabs Music e atualiza o catálogo do app.
// Uso (dentro de ForestTalk--API):
//   node --env-file=.env scripts/gerar-musica.js content/music/<id>.json [--dry] [--reuse]
// --dry: valida o JSON sem chamar a API. --reuse: reaproveita o <id>.raw.json salvo (sem gastar créditos).
// A chave vem de ELEVENLABS_API_KEY e nunca é impressa nem gravada.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const lib = require('./lib/musica-catalogo');

const OUT_DIR = path.resolve(__dirname, '../../ForestTalk--FRONT/assets/music');
const RAW_DIR = path.resolve(__dirname, '../content/music/raw');
const CATALOG = path.join(OUT_DIR, 'catalog.json');

function validate(song) {
  for (const k of ['id', 'title', 'level', 'theme', 'sections']) if (!song[k]) throw new Error(`Campo "${k}" ausente`);
  if (!/^[a-z0-9_]+$/.test(song.id)) throw new Error('id deve ser snake_case');
  const lines = song.sections.flatMap((s) => s.lines);
  const gaps = lines.filter((l) => l.gap).length;
  if (gaps < 6 || gaps > 8) console.warn(`Aviso: ${gaps} lacunas (recomendado 6 a 8)`);
  if (lines.some((l) => !l.pt)) throw new Error('Toda linha precisa de tradução "pt"');
  lib.checkGaps(song);
  // Música de terceiros (com artista) só gera com licença comprovada: titular + documento. Sem isso, recusa.
  if (song.artist && !(song.license && song.license.holder && song.license.proof)) {
    throw new Error(`"${song.id}" tem artista: exige license {holder, proof} (letra e áudio licenciados). Veja MUSICA_MODO.md`);
  }
}

async function callApi(song) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('ELEVENLABS_API_KEY ausente (use node --env-file=.env)');
  const res = await fetch('https://api.elevenlabs.io/v1/music/detailed', {
    method: 'POST',
    headers: { 'xi-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify({ model_id: 'music_v1', with_timestamps: true, composition_plan: lib.buildPlan(song) }),
  });
  if (!res.ok) {
    const body = (await res.text()).slice(0, 400);
    const e = new Error(`ElevenLabs HTTP ${res.status}: ${body}`);
    e.status = res.status;
    throw e;
  }
  const info = [...res.headers].filter(([k]) => /cost|char|credit|usage|request-id/i.test(k)).map(([k, v]) => `${k}=${v}`);
  console.log(`Resposta ok ${info.join(' ')}`);
  return lib.parseMultipart(Buffer.from(await res.arrayBuffer()), res.headers.get('content-type'));
}

function compress(src, dest) {
  // MP3 mono (80 kbps por padrão; MUSIC_KBPS reduz o peso do app): bom para voz.
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-ac', '1', '-b:a', `${process.env.MUSIC_KBPS || 80}k`, dest]);
}

function probeDuration(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]);
  return parseFloat(out.toString());
}

function upsert(entry) {
  // Trava por diretório: vários geradores em paralelo (lote) não pisam no mesmo catálogo.
  const lock = `${CATALOG}.lock`;
  for (let i = 0; ; i++) {
    try {
      fs.mkdirSync(lock);
      break;
    } catch (e) {
      if (e.code !== 'EEXIST' || i > 600) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  try {
    const list = fs.existsSync(CATALOG) ? JSON.parse(fs.readFileSync(CATALOG, 'utf8')) : { version: 1, songs: [] };
    list.songs = list.songs.filter((s) => s.id !== entry.id).concat(entry);
    fs.writeFileSync(CATALOG, JSON.stringify(list, null, 1) + '\n');
  } finally {
    fs.rmdirSync(lock);
  }
}

async function main() {
  const [file, ...flags] = process.argv.slice(2);
  if (!file) throw new Error('Uso: node --env-file=.env scripts/gerar-musica.js content/music/<id>.json [--dry] [--reuse]');
  const song = JSON.parse(fs.readFileSync(file, 'utf8'));
  validate(song);
  if (flags.includes('--dry')) return console.log(`OK: ${song.id} valida (${song.sections.length} secoes)`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(RAW_DIR, { recursive: true });
  const rawJson = path.join(RAW_DIR, `${song.id}.raw.json`);
  const rawMp3 = path.join(RAW_DIR, `${song.id}.raw.mp3`);
  if (!flags.includes('--reuse') || !fs.existsSync(rawJson)) {
    const { json, audio } = await callApi(song);
    fs.writeFileSync(rawJson, JSON.stringify({ words_timestamps: json.words_timestamps }));
    fs.writeFileSync(rawMp3, audio);
  }
  const stamps = JSON.parse(fs.readFileSync(rawJson, 'utf8')).words_timestamps;
  const lines = lib.alignLines(song, stamps);
  const dest = path.join(OUT_DIR, `${song.id}.mp3`);
  const tmp = `${dest}.tmp.mp3`;
  compress(rawMp3, tmp);
  const dur = probeDuration(tmp);
  lib.checkQuality(lines, dur); // se falhar, o catálogo e o mp3 atuais ficam intactos
  fs.renameSync(tmp, dest);
  upsert(lib.buildEntry(song, lines, dur));
  console.log(`Gerado ${song.id}: ${dur.toFixed(1)}s, ${(fs.statSync(dest).size / 1024).toFixed(0)} KB, ${lines.filter((l) => l.gap).length} lacunas`);
}

main().catch((e) => {
  console.error(e.status === 402 || e.status === 429 ? `PARE: limite/créditos (${e.message})` : e.message);
  process.exit(1);
});
