const mysql = require('mysql2/promise');

const connectionUri = 'mysql://Cardefiner321:u933584732_definer@srv1987.hstgr.io:3306/u933584732_definer';

async function testConnection() {
  try {
    const url = new URL(connectionUri);
    const pool = mysql.createPool(connectionUri);
    
    const connection = await pool.getConnection();
    console.log('✅ Connection successful!');
    
    const [rows] = await connection.query('SELECT 1');
    console.log('✅ Query test passed:', rows);
    
    connection.release();
    await pool.end();
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
}

testConnection();
