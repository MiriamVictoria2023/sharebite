const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'sharebite.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('DB open error', err);
  else console.log('Connected to SQLite DB:', dbPath);
});

module.exports = db;
