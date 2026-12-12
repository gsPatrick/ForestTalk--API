const { Router } = require('express');
const auth = require('../../middlewares/auth');
const requirePremium = require('../../middlewares/require-premium');
const validate = require('../../middlewares/validate');
const { speechLimiter } = require('../../middlewares/rate-limit');
const controller = require('./speech.controller');
const { speakBody, wordBody } = require('./speech.schema');

// Voz do personagem (ElevenLabs): Premium, como a conversa. Sem chave, o app usa a voz do aparelho.
const router = Router();
// Palavras de jogo em fa/ar/ko/pl (aparelho sem voz): qualquer plano, só texto curto, com limite por aparelho.
router.post('/word', auth, speechLimiter, validate({ body: wordBody }), controller.word);
router.post('/', auth, requirePremium, speechLimiter, validate({ body: speakBody }), controller.speak);

module.exports = router;
