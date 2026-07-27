import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;

function getPool() {
  if (pool) return pool;

  const connectionUri = process.env.DATABASE_URL || process.env.MYSQL_URL || '';

  if (!connectionUri) {
    throw new Error('Missing DATABASE_URL or MYSQL_URL environment variable');
  }

  pool = mysql.createPool(connectionUri);
  return pool;
}

export async function query(sql: string, params?: any[]) {
  const p = getPool();
  const [rows] = await p.query(sql, params);
  return rows;
}

export async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
