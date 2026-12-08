#!/usr/bin/env node
/**
 * Gera as imagens dos conceitos do jogo Imagem (fases 76–100) com a API de imagens da OpenAI e salva
 * WebP 320x320 em ForestTalk--FRONT/assets/images/concepts/<id>.webp.
 *
 * Uso: node --env-file=.env scripts/gerar-imagens-conceitos.js [--ids im76-01,im76-02 | --phase 76]
 *        [--raw <pasta dos PNG originais>] [--force] [--hint "texto extra no prompt"] [--limit N]
 * Entrada: Maturacao/conteudo/v5/imagens_prompts.json (id -> {pt, en}). A chave vem de OPENAI_API_KEY (.env).
 * Para na primeira resposta 401/402/429 (chave, crédito ou limite). Nunca imprime a chave.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const PROMPTS = path.join(ROOT, 'Maturacao/conteudo/v5/imagens_prompts.json');
const OUT = path.join(ROOT, 'ForestTalk--FRONT/assets/images/concepts');
const STYLE = 'A single flat emoji-style icon of a {X}, centered, bold dark-brown outline, bright cheerful colors, soft simple shading, rounded friendly shapes, plain solid white background, no text, no shadow, no other objects, kid-friendly app icon.';
const CWEBP = fs.existsSync('/opt/homebrew/bin/cwebp') ? '/opt/homebrew/bin/cwebp' : 'cwebp';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const force = args.includes('--force');
const raw = opt('raw') ?? path.join(os.tmpdir(), 'forest-talk-concepts-raw');
const hint = opt('hint') ?? '';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generate(prompt, attempt = 1) {
  let res;
  try {
    res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'gpt-image-2', prompt, size: '1024x1024', quality: 'low', n: 1 }),
    });
  } catch (e) {
    if (attempt < 4) { await sleep(2000 * attempt); return generate(prompt, attempt + 1); }
    throw e;
  }
  if ([401, 402, 429].includes(res.status)) {
    const body = await res.text();
    console.error(`PARADO: HTTP ${res.status} ${body.slice(0, 300)}`);
    process.exit(2);
  }
  if (res.status >= 500 && attempt < 4) { await sleep(3000 * attempt); return generate(prompt, attempt + 1); }
  const json = await res.json();
  if (!res.ok) throw new Error(`HTTP ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
  return json;
}

function toWebp(png, webp) {
  execFileSync(CWEBP, ['-quiet', '-q', '80', '-resize', '320', '320', png, '-o', webp]);
}

async function main() {
  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY ausente (use node --env-file=.env)');
  const all = JSON.parse(fs.readFileSync(PROMPTS, 'utf8'));
  let ids = Object.keys(all);
  if (opt('ids')) ids = opt('ids').split(',');
  if (opt('phase')) ids = ids.filter((id) => id.startsWith(`im${opt('phase')}-`));
  if (opt('limit')) ids = ids.slice(0, Number(opt('limit')));
  fs.mkdirSync(raw, { recursive: true });
  fs.mkdirSync(OUT, { recursive: true });
  const total = { input: 0, output: 0, total: 0, ok: 0, failed: [] };
  for (const id of ids) {
    const webp = path.join(OUT, `${id}.webp`);
    if (!all[id]) { console.error('id desconhecido', id); continue; }
    if (fs.existsSync(webp) && !force) continue;
    const prompt = `${STYLE.replace('{X}', all[id].en)} ${hint}`.trim();
    try {
      const json = await generate(prompt);
      const png = path.join(raw, `${id}.png`);
      fs.writeFileSync(png, Buffer.from(json.data[0].b64_json, 'base64'));
      toWebp(png, webp);
      const u = json.usage ?? {};
      total.input += u.input_tokens ?? 0; total.output += u.output_tokens ?? 0; total.total += u.total_tokens ?? 0;
      total.ok += 1;
      console.log('ok', id, all[id].pt, `${(fs.statSync(webp).size / 1024).toFixed(1)}KB`, JSON.stringify(u));
    } catch (e) {
      total.failed.push(id);
      console.error('falhou', id, e.message);
    }
  }
  console.log('RESUMO', JSON.stringify(total));
}

main().catch((e) => { console.error(e.message); process.exit(1); });
