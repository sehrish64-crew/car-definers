const fs = require('fs');
const mysql = require('mysql2/promise');

function parseEnvFile(path) {
  if (!fs.existsSync(path)) return {};
  const content = fs.readFileSync(path, 'utf8');
  const lines = content.split(/\r?\n/);
  const out = {};
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    out[key] = val;
  }
  return out;
}

async function main() {
  const env = parseEnvFile('.env.local');
  const databaseUrl = process.env.DATABASE_URL || env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('Missing DATABASE_URL in environment or .env.local');
    process.exit(1);
  }

  try {
    const url = new URL(databaseUrl);
    const user = decodeURIComponent(url.username);
    const password = decodeURIComponent(url.password);
    const host = url.hostname;
    const port = Number(url.port || 3306);
    const database = url.pathname.replace('/', '');

    const pool = mysql.createPool({ host, port, user, password, database, waitForConnections: true, connectionLimit: 5 });

    console.log('Altering orders table to add missing columns if needed...');
    await pool.query("ALTER TABLE orders ADD COLUMN IF NOT EXISTS plan_name VARCHAR(255)");
    await pool.query("ALTER TABLE orders ADD COLUMN IF NOT EXISTS plan_price DECIMAL(8,2)");

    console.log('Schema update complete.');
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Schema update failed:', err.message || err);
    process.exit(2);
  }
}

main();
