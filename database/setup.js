const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mysql = require('mysql2/promise');

const hash = (p, s = crypto.randomBytes(16).toString('hex')) =>
  s + ':' + crypto.scryptSync(p, s, 32).toString('hex');

const cfg = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  allowPublicKeyRetrieval: true
};

(async () => {
  const name = process.env.DB_NAME || 'smart_parking';
  const db = await mysql.createConnection({ ...cfg, multipleStatements: true });
  await db.query(`CREATE DATABASE IF NOT EXISTS \`${name}\`; USE \`${name}\`;`);
  await db.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  for (let i = 1; i <= 10; i++) {
    await db.execute('INSERT IGNORE INTO slots(slot_number,location) VALUES(?,?)', ['A' + i, 'Area A']);
  }
  for (const [n, e, p, r] of [
    ['Admin', 'admin@park.com', process.env.ADMIN_PASSWORD || 'Admin@123', 'admin'],
    ['Staff', 'staff@park.com', process.env.STAFF_PASSWORD || 'Staff@123', 'staff']
  ]) {
    await db.execute('INSERT IGNORE INTO users(name,email,password_hash,role) VALUES(?,?,?,?)', [n, e, hash(p), r]);
  }
  console.log('Database ready');
  await db.end();
  process.exit(0);
})().catch((e) => {
  console.error('Setup failed:', e.message);
  process.exit(1);
});
