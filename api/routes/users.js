const express = require('express');
const db = require('../db');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

// Get current user
router.get('/me', authenticate, (req, res) => {
  db.get('SELECT id, name, email, role, verified FROM users WHERE id = ?', [req.user.id], (err, row) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ user: row });
  });
});

// Dashboard: donations by user
router.get('/me/donations', authenticate, (req, res) => {
  db.all('SELECT * FROM donations WHERE donor_id = ? ORDER BY created_at DESC', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ donations: rows });
  });
});

module.exports = router;
