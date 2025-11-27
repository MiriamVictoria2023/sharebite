-- users table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'donor', -- donor, recipient, admin
  verified INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- donations table
CREATE TABLE IF NOT EXISTS donations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  donor_id INTEGER NOT NULL,
  title TEXT,
  description TEXT,
  quantity INTEGER,
  food_type TEXT,
  expires_at DATETIME,
  pickup_location TEXT,
  pickup_time TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'available', -- available, claimed, completed
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (donor_id) REFERENCES users(id)
);

-- claims table (recipient claims)
CREATE TABLE IF NOT EXISTS claims (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  donation_id INTEGER NOT NULL,
  recipient_id INTEGER NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected, collected
  requested_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (donation_id) REFERENCES donations(id),
  FOREIGN KEY (recipient_id) REFERENCES users(id)
);
