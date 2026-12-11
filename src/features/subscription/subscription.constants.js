const PREMIUM_PLAN_ID = 'premium_monthly';
const ADS_FREE_PLAN_ID = 'ads_free_monthly';

const premium = (id, price, period, note, months) => ({
  id, title: 'Premium', price, period, highlighted: true, note, ...(months > 1 && { months }),
});
const adsFree = (id, price, period, note, months) => ({
  id, title: 'Sem anúncios', price, period, note, ...(months > 1 && { months }),
});

/** Catálogo (espelha `PremiumCatalog.plans` do app): Premium (1, 3 e 6 meses), depois "Sem anúncios". */
const PLANS = [
  premium(PREMIUM_PLAN_ID, 'R$ 39,90', '/mês', 'Sem anúncios + Professor de IA + Simulações', 1),
  premium('premium_quarterly', 'R$ 99,90', '/3 meses', 'Equivale a R$ 33,30/mês', 3),
  premium('premium_semiannual', 'R$ 199,90', '/6 meses', 'Equivale a R$ 33,32/mês', 6),
  adsFree(ADS_FREE_PLAN_ID, 'R$ 9,90', '/mês', 'Remove os anúncios', 1),
  adsFree('ads_free_quarterly', 'R$ 26,90', '/3 meses', 'Equivale a R$ 8,97/mês', 3),
  adsFree('ads_free_semiannual', 'R$ 47,90', '/6 meses', 'Equivale a R$ 7,98/mês', 6),
];

/** Planos que liberam IA e Simulações (Premium em qualquer duração). */
const PREMIUM_PLAN_IDS = PLANS.filter((p) => p.title === 'Premium').map((p) => p.id);

/** Planos que removem os anúncios (todos). */
const ADS_FREE_PLAN_IDS = PLANS.map((p) => p.id);

/** Tipos de evento do RevenueCat que deixam/mantêm o plano ativo. */
const ACTIVATING_EVENTS = [
  'INITIAL_PURCHASE',
  'RENEWAL',
  'PRODUCT_CHANGE',
  'UNCANCELLATION',
  'NON_RENEWING_PURCHASE',
  'SUBSCRIPTION_EXTENDED',
];

/** Plano a partir do product id da loja (ex.: `com.foresttalk.app.ads_free_monthly`); null se não reconhecer. */
function planFromProductId(productId) {
  if (!productId) return null;
  return PLANS.find((p) => productId === p.id || productId.includes(p.id))?.id ?? null;
}

module.exports = { PREMIUM_PLAN_IDS, PREMIUM_PLAN_ID, ADS_FREE_PLAN_ID, ADS_FREE_PLAN_IDS, PLANS, ACTIVATING_EVENTS, planFromProductId };
