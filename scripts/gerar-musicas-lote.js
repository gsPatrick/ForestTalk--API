// Gera em lote as músicas listadas (ou todas as content/music/*_<lang>.json ainda sem áudio).
// Uso (dentro de ForestTalk--API):
//   MUSIC_KBPS=48 node --env-file=.env scripts/gerar-musicas-lote.js [--langs es,fr] [--conc 3] [--tries 3]
// Pula músicas já presentes no catálogo. Para em HTTP 402/429 (créditos/limite). Imprime só ids e resultado.
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const DIR = path.resolve(__dirname, '../content/music');
const CATALOG = path.resolve(__dirname, '../../ForestTalk--FRONT/assets/music/catalog.json');
const arg = (k, d) => {
  const i = process.argv.indexOf(k);
  return i < 0 ? d : process.argv[i + 1];
};
const langs = arg('--langs', '').split(',').filter(Boolean);
const conc = Number(arg('--conc', 3));
const tries = Number(arg('--tries', 3));

const done = () => new Set(JSON.parse(fs.readFileSync(CATALOG, 'utf8')).songs.map((s) => s.id));
const queue = fs
  .readdirSync(DIR)
  .filter((f) => /_[a-z]{2}\.json$/.test(f) && !done().has(f.replace('.json', '')))
  .filter((f) => !langs.length || langs.includes(f.match(/_([a-z]{2})\.json$/)[1]))
  .sort();

let stop = false;
const results = { ok: [], failed: [] };

function runOnce(file) {
  return new Promise((resolve) => {
    const p = spawn('node', ['--env-file=.env', 'scripts/gerar-musica.js', path.join('content/music', file)], {
      cwd: path.resolve(__dirname, '..'),
      env: process.env,
    });
    let out = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => resolve({ code, out: out.trim().split('\n').pop() }));
  });
}

async function worker() {
  while (queue.length && !stop) {
    const file = queue.shift();
    const id = file.replace('.json', '');
    let last = '';
    for (let t = 1; t <= tries && !stop; t++) {
      const r = await runOnce(file);
      last = r.out;
      if (r.code === 0) {
        results.ok.push(id);
        console.log(`OK   ${id} (tentativa ${t}) ${r.out}`);
        break;
      }
      if (/concurrent_limit_exceeded|system_busy/.test(r.out)) {
        console.log(`ESPERA ${id}: limite de simultâneas/sistema ocupado, aguardando 40 s`);
        await new Promise((ok) => setTimeout(ok, 40000));
        t--; // não conta como tentativa (nada foi gasto)
        continue;
      }
      if (/^PARE/.test(r.out)) {
        stop = true;
        console.log(`PARE ${id}: ${r.out}`);
        break;
      }
      console.log(`RETRY ${id} (${t}/${tries}): ${r.out.slice(0, 140)}`);
      if (t === tries) results.failed.push({ id, motivo: last.slice(0, 200) });
    }
  }
}

(async () => {
  console.log(`Fila: ${queue.length} músicas, ${conc} em paralelo`);
  await Promise.all(Array.from({ length: conc }, worker));
  console.log(`FIM ok=${results.ok.length} falhas=${results.failed.length}`);
  if (results.failed.length) console.log(JSON.stringify(results.failed, null, 1));
})();
