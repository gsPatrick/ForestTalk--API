// Funções puras do gerador de músicas: monta o plano da ElevenLabs, lê a resposta multipart
// e alinha os timestamps de palavras às linhas da letra (sem rede, testável).

// \p{M}: marcas combinantes (vogais tailandesas, harakat, hangul decomposto) fazem parte da palavra.
const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{M}\p{N}']/gu, '');

function buildPlan(song) {
  const s = song.style || {};
  return {
    positive_global_styles: s.positive || ['gentle acoustic pop', 'soft female vocal', 'sung in English', 'clear diction'],
    negative_global_styles: s.negative || ['rap', 'heavy distortion', 'mumbled vocals', 'long instrumental intro'],
    sections: song.sections.map((sec) => ({
      section_name: sec.name,
      positive_local_styles: sec.styles || ['clear lead vocal', 'every word easy to understand'],
      negative_local_styles: [],
      duration_ms: sec.duration_ms,
      lines: sec.lines.map((l) => l.t),
    })),
  };
}

/** Separa as partes (JSON e MP3) de uma resposta multipart. */
function parseMultipart(buf, contentType) {
  const boundary = /boundary=("?)([^";]+)\1/.exec(contentType)[2];
  const delim = Buffer.from(`--${boundary}`);
  const out = {};
  let pos = buf.indexOf(delim);
  while (pos !== -1) {
    const next = buf.indexOf(delim, pos + delim.length);
    if (next === -1) break;
    const part = buf.subarray(pos + delim.length + 2, next - 2);
    const split = part.indexOf('\r\n\r\n');
    const headers = part.subarray(0, split).toString().toLowerCase();
    const body = part.subarray(split + 4);
    if (headers.includes('json')) out.json = JSON.parse(body.toString('utf8'));
    else if (headers.includes('audio') || headers.includes('mpeg')) out.audio = body;
    pos = next;
  }
  if (!out.json || !out.audio) throw new Error('Resposta multipart sem JSON ou áudio');
  return out;
}

/** Casa os tokens da letra com words_timestamps em ordem. Erra se divergir demais. */
function alignLines(song, stamps) {
  let cursor = 0;
  const lines = [];
  for (const sec of song.sections) {
    for (const line of sec.lines) {
      const words = [];
      for (const raw of line.t.split(/\s+/)) {
        const target = norm(raw);
        let k = cursor;
        while (k < stamps.length && norm(stamps[k].word) !== target && k - cursor < 3) k++;
        if (k >= stamps.length || norm(stamps[k].word) !== target) {
          throw new Error(`Timestamp não casa: "${raw}" na linha "${line.t}" (visto "${stamps[cursor]?.word}")`);
        }
        const start = stamps[k].start_ms / 1000;
        // palavras-função curtas às vezes vêm com duração 0: garante um mínimo para o destaque.
        const end = Math.max(stamps[k].end_ms / 1000, start + 0.04);
        words.push({ w: raw, start, end });
        cursor = k + 1;
      }
      lines.push({ words, pt: line.pt, gap: buildGap(line, words, song.language) });
    }
  }
  return lines;
}

/** Detecta geração ruim (palavras coladas/esticadas, letra cortada): melhor regerar do que publicar. */
function checkQuality(lines, durationSec) {
  const ws = lines.flatMap((l) => l.words);
  ws.forEach((w, i) => {
    const next = ws[i + 1];
    const minDur = norm(w.w).length <= 3 ? 0.015 : 0.03; // palavras-função curtas (a, y, de, の) são rápidas
    if (w.end - w.start < minDur || w.end - w.start > 3) throw new Error(`Qualidade: palavra "${w.w}" com duração ${(w.end - w.start).toFixed(2)}s`);
    if (next && next.start < w.start) throw new Error(`Qualidade: ordem invertida em "${w.w}"`);
  });
  lines.forEach((l) => {
    const span = l.words.at(-1).end - l.words[0].start;
    if (span > 8) throw new Error(`Qualidade: linha "${l.words[0].w}..." dura ${span.toFixed(1)}s`);
  });
  if (ws.at(-1).end > durationSec - 0.2) throw new Error('Qualidade: letra cortada no fim do áudio');
}

function buildGap(line, words, language) {
  if (!line.gap) return null;
  const index = words.findIndex((w) => norm(w.w) === norm(line.gap.word));
  if (index < 0) throw new Error(`Lacuna "${line.gap.word}" não está em "${line.t}"`);
  const opts = line.gap.options.map(norm);
  if (opts.length !== 3 || new Set(opts).size !== 3 || !opts.includes(norm(line.gap.word))) throw new Error(`Opções inválidas em "${line.t}"`);
  // Alemão: mantém a grafia da letra (substantivo é maiúsculo); nos demais, minúsculas.
  if (language !== 'de') return { index, answer: norm(line.gap.word), options: opts };
  const written = line.gap.options.map((o) => o.replace(/[,.!?;:]/g, '').trim());
  return { index, answer: written[opts.indexOf(norm(line.gap.word))], options: written };
}

function buildEntry(song, lines, durationSec) {
  return {
    id: song.id,
    title: song.title,
    language: song.language || 'en',
    level: song.level,
    theme: song.theme,
    icon: song.icon,
    colors: song.colors,
    durationSec: Math.round(durationSec * 10) / 10,
    audio: `music/${song.id}.mp3`,
    lines,
  };
}

/** Valida as lacunas ANTES de chamar a API (não gasta crédito com letra inválida). */
function checkGaps(song) {
  for (const sec of song.sections) {
    for (const l of sec.lines) {
      if (!l.gap) continue;
      const tokens = l.t.split(/\s+/).map(norm);
      const opts = l.gap.options.map(norm);
      if (!tokens.includes(norm(l.gap.word))) throw new Error(`Lacuna "${l.gap.word}" não é um token de "${l.t}"`);
      if (opts.length !== 3 || new Set(opts).size !== 3 || !opts.includes(norm(l.gap.word))) throw new Error(`Opções inválidas em "${l.t}"`);
    }
  }
}

module.exports = { checkGaps, buildPlan, parseMultipart, alignLines, buildEntry, checkQuality, norm };
