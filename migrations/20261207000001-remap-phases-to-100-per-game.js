'use strict';

/**
 * Cada jogo passou de 50 para 100 fases: a numeração global dos jogos 2–5 andou (51→101, 101→201, 151→301, 201→401).
 * Remapeia o progresso já salvo (fase concluída e baú aberto) para continuar apontando para a mesma fase do mesmo jogo.
 * O jogo 1 (V/F, 1–50) não muda. Linha a linha, da maior para a menor (up) ou da menor para a maior (down),
 * para nunca bater no índice único no meio do caminho. Reversível: o down remapeia as fases 1–50 de cada bloco e descarta o progresso das 51–100.
 */
const TABLES = [
  { table: 'phase_progress', column: 'phase_number' },
  { table: 'opened_chests', column: 'after_phase_number' },
];

const toNew = (n) => n + 50 * Math.floor((n - 1) / 50);
const toOld = (n) => n - 50 * Math.floor((n - 1) / 100);

async function remap(queryInterface, transaction, up) {
  for (const { table, column } of TABLES) {
    const [rows] = await queryInterface.sequelize.query(`SELECT id, ${column} AS n FROM ${table} ORDER BY ${column} DESC`, { transaction });
    const ordered = up ? rows : [...rows].reverse();
    for (const { id, n } of ordered) {
      if (!up && ((n - 1) % 100) + 1 > 50) {
        // down: fases 51–100 de cada jogo não existem na numeração antiga; o progresso nelas é descartado.
        await queryInterface.sequelize.query(`DELETE FROM ${table} WHERE id = :id`, { replacements: { id }, transaction });
        continue;
      }
      const next = up ? toNew(n) : toOld(n);
      if (next !== n) {
        await queryInterface.sequelize.query(`UPDATE ${table} SET ${column} = :next WHERE id = :id`, { replacements: { next, id }, transaction });
      }
    }
  }
}

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.transaction((transaction) => remap(queryInterface, transaction, true));
  },
  async down(queryInterface) {
    await queryInterface.sequelize.transaction((transaction) => remap(queryInterface, transaction, false));
  },
};
