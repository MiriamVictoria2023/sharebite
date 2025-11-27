const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'changemepls';
const SALT_ROUNDS = 10;

// Register
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const stmt = db.prepare('INSERT INTO users (name,email,password,role,verified) VALUES (?,?,?,?,?)');
  stmt.run(name, email, hashed, role || 'donor', 0, function (err) {
    if (err) {
      return res.status(400).json({ message: 'User exists or DB error', err: err.message });
    }
    const user = { id: this.lastID, name, email, role: role || 'donor' };
    const token = jwt.sign(user, SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, row) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (!row) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, row.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const user = { id: row.id, name: row.name, email: row.email, role: row.role };
    const token = jwt.sign(user, SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  });
});

module.exports = router;
