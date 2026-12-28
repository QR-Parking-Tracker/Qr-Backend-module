const express = require('express');
const { pool, explain } = require('./config/db');
const { expire } = require('./utils/helpers');

const app = express();
const allowedOrigin = process.env.CORS_ORIGIN || '*';

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());
app.get('/api/health', (req, res) => res.json({ ok: true, service: 'qr-parking-backend' }));
app.use('/api', async (req, res, next) => {
  await expire();
  next();
});

for (const name of ['auth', 'booking', 'gate', 'admin']) {
  app.use('/api', require(`./routes/${name}Routes`));
}

app.use((e, req, res, next) => {
  if (e.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'Already exists, or this vehicle/slot has an active booking' });
  }
  if (!e.status) console.error(e);
  res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error: ' + explain(e) });
});

const PORT = process.env.PORT || 3000;
pool.query('SELECT 1 FROM users LIMIT 1')
  .then(() => app.listen(PORT, () => console.log(`Backend API running on http://localhost:${PORT}`)))
  .catch((e) => {
    console.error('Cannot start:', explain(e));
    process.exit(1);
  });
