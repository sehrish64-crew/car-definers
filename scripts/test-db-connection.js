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

    console.log('Attempting connect to MySQL at', host + ':' + port, 'db=', database);

    const pool = mysql.createPool({ host, port, user, password, database, waitForConnections: true, connectionLimit: 5 });
    const [rows] = await pool.query('SELECT NOW() AS now');
    console.log('Connected. Server time:', rows[0].now);
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('DB connection test failed:', err.message || err);
    process.exit(2);
  }
}

main();
