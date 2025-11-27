const express = require('express');
const db = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Create donation (donor only)
router.post('/', authenticate, (req, res) => {
  const user = req.user;
  const { title, description, quantity, food_type, expires_at, pickup_location, pickup_time, image_url } = req.body;
  const stmt = db.prepare(`INSERT INTO donations 
    (donor_id,title,description,quantity,food_type,expires_at,pickup_location,pickup_time,image_url) VALUES (?,?,?,?,?,?,?,?,?)`);
  stmt.run(user.id, title, description, quantity, food_type, expires_at, pickup_location, pickup_time, image_url, function (err) {
    if (err) return res.status(500).json({ message: 'DB error', err });
    db.get('SELECT * FROM donations WHERE id = ?', [this.lastID], (err2, row) => {
      if (err2) return res.status(500).json({ message: 'DB error', err: err2 });
      res.json({ donation: row });
    });
  });
});

// Get all available donations (public)
router.get('/', (req, res) => {
  db.all(`SELECT d.*, u.name as donor_name FROM donations d JOIN users u ON d.donor_id = u.id WHERE d.status='available' ORDER BY d.created_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ donations: rows });
  });
});

// Claim a donation (recipient)
router.post('/:id/claim', authenticate, (req, res) => {
  const donationId = req.params.id;
  const recipientId = req.user.id;
  // create claim
  const stmt = db.prepare(`INSERT INTO claims (donation_id, recipient_id, status) VALUES (?,?,?)`);
  stmt.run(donationId, recipientId, 'pending', function (err) {
    if (err) return res.status(500).json({ message: 'DB error', err });
    res.json({ claimId: this.lastID, message: 'Claim requested. Donor will be notified.' });
    // TODO: notify donor via email/SMS
  });
});

module.exports = router;
