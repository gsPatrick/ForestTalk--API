const { LEVELS, TOPICS } = require('./tutor.constants');
const UI = require('./lesson-ui.data');
const english = require('./lessons-en.data');
const others = require('./lessons-other.data');

const CODES = ['es', 'fr', 'it', 'ru', 'de', 'th', 'ja', 'zh', 'ar', 'ko', 'fa', 'pl'];
// Cada idioma tem a trilha completa (4 aulas) e as próprias frases fixas; `others` é só reserva.
const full = Object.fromEntries(CODES.map((c) => [c, require(`./lessons-${c}.data`)]));
const CATALOG = { ...others, en: english, ...Object.fromEntries(CODES.map((c) => [c, full[c].lessons])) };
const UI_ALL = { ...UI, ...Object.fromEntries(CODES.map((c) => [c, full[c].ui])) };

/** Aulas do idioma em ordem, já com as frases fixas (`ui`) do idioma. */
const lessonsOf = (code) => (CATALOG[code] ?? []).map((l) => ({ ...l, ui: UI_ALL[code] }));
const findLesson = (code, id) => lessonsOf(code).find((l) => l.id === id) ?? null;
const levelOf = (code) => LEVELS[code];

module.exports = { lessonsOf, findLesson, levelOf, TOPICS };
