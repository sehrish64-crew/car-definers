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

  const url = new URL(databaseUrl);
  const user = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  const host = url.hostname;
  const port = Number(url.port || 3306);
  const database = url.pathname.replace('/', '');

  const pool = mysql.createPool({ host, port, user, password, database, waitForConnections: true, connectionLimit: 5 });

  try {
    // Ensure orders table exists (id as CHAR(36) default UUID not auto-generated here)
    const create = `CREATE TABLE IF NOT EXISTS orders (
      id CHAR(36) NOT NULL PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      city VARCHAR(100) NOT NULL,
      vin_plate VARCHAR(100) NOT NULL,
      plan_name VARCHAR(255),
      plan_price DECIMAL(8,2),
      ip VARCHAR(45),
      created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`;
    await pool.query(create);

    const idQuery = 'SELECT UUID() as id';
    const [idRows] = await pool.query(idQuery);
    const id = idRows[0].id.replace(/-/g, '');
    // Use dashed UUID for compatibility with CHAR(36)
    const uuidDashed = idRows[0].id;

    const now = new Date().toISOString();
    const insertSql = 'INSERT INTO orders (id, customer_name, email, phone, city, vin_plate, plan_name, plan_price, ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const vals = [
      uuidDashed,
      'Test User',
      'test@example.com',
      '+1234567890',
      'TestCity',
      'TEST123',
      'Standard Vehicle Digital PDF',
      40.0,
      '127.0.0.1',
    ];
    await pool.query(insertSql, vals);

    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [uuidDashed]);
    console.log('Inserted order:', rows[0]);
  } catch (err) {
    console.error('Insert test failed:', err);
  } finally {
    await pool.end();
  }
}

main();
