import mysql from 'mysql2/promise';

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '3306'),
      user: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE || 'motortech',
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      connectTimeout: 10000,
    });
  }
  return pool;
}

/**
 * Busca um cliente pelo CPF na tabela `cliente`.
 * Remove formatação do cpf_cnpj armazenado para comparar.
 * @param {string} cpf - CPF com apenas dígitos
 * @returns {object|null} - { id, nome, cpf_cnpj } ou null
 */
export async function getClienteByCpf(cpf) {
  const db = getPool();
  const [rows] = await db.execute(
    `SELECT id, nome, cpf_cnpj
     FROM cliente
     WHERE REPLACE(REPLACE(REPLACE(cpf_cnpj, '.', ''), '-', ''), '/', '') = ?
     LIMIT 1`,
    [cpf]
  );

  return rows.length > 0 ? rows[0] : null;
}
