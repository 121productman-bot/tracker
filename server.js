const express = require('express');
const cors = require('cors');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Database setup
const db = new Database('goals.db');

// Create tables
db.exec(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

db.exec(`CREATE TABLE IF NOT EXISTS user_data (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  data_type TEXT NOT NULL,
  data TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id)
)`);

db.exec(`CREATE TABLE IF NOT EXISTS user_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  image_type TEXT NOT NULL,
  image_path TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id)
)`);

// Create uploads directory
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password || password.length < 4) {
      return res.status(400).json({ error: 'Username and password (min 4 characters) required' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const stmt = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
      const result = stmt.run(username, hashedPassword);
      const token = jwt.sign({ id: result.lastInsertRowid, username }, JWT_SECRET);
      res.json({ token, userId: result.lastInsertRowid });
    } catch (err) {
      if (err.message && err.message.includes('UNIQUE constraint failed')) {
        return res.status(400).json({ error: 'Username already exists' });
      }
      return res.status(500).json({ error: 'Registration failed' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  try {
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    const user = stmt.get(username);
    
    if (!user) {
      return res.status(401).json({ error: 'Login or password incorrect' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Login or password incorrect' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
    res.json({ token, userId: user.id });
  } catch (error) {
    return res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/user-data', authenticateToken, (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM user_data WHERE user_id = ?');
    const rows = stmt.all(req.user.id);
    res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

app.post('/api/user-data', authenticateToken, (req, res) => {
  const { dataType, data } = req.body;

  try {
    const stmt = db.prepare('INSERT OR REPLACE INTO user_data (user_id, data_type, data) VALUES (?, ?, ?)');
    stmt.run(req.user.id, dataType, JSON.stringify(data));
    res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save user data' });
  }
});

app.post('/api/upload-image', authenticateToken, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' });
  }

  const { imageType } = req.body;
  const imagePath = req.file.filename;

  try {
    const stmt = db.prepare('INSERT OR REPLACE INTO user_images (user_id, image_type, image_path) VALUES (?, ?, ?)');
    stmt.run(req.user.id, imageType, imagePath);
    res.json({ imagePath });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save image' });
  }
});

app.get('/api/user-images', authenticateToken, (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM user_images WHERE user_id = ?');
    const rows = stmt.all(req.user.id);
    res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch user images' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
