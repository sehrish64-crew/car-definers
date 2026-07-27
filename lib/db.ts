import mysql from 'mysql2/promise';

const connectionUri = process.env.DATABASE_URL || process.env.MYSQL_URL || '';

if (!connectionUri) {
  throw new Error('Missing DATABASE_URL or MYSQL_URL environment variable');
}

export const pool = mysql.createPool(connectionUri);

export async function query(sql: string, params?: any[]) {
  const [rows] = await pool.query(sql, params);
  return rows;
}

export async function closePool() {
  await pool.end();
}
