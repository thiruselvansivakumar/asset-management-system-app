const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000', // React runs on 3000
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

// SQLite database setup
const dbFile = path.join(__dirname, 'asset_db.sqlite');
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) {
    console.error("❌ Failed to connect to SQLite:", err.message);
  } else {
    console.log("✅ Connected to SQLite at", dbFile);
  }
});

// Create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS assets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    status TEXT,
    purchase_date TEXT
  )
`);

// ---- CRUD Endpoints ----

// Get all assets
app.get('/assets', (req, res) => {
  db.all('SELECT * FROM assets', [], (err, rows) => {
    if (err) {
      console.error("❌ Fetch error:", err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Add new asset
app.post('/assets', (req, res) => {
  const { name, category, status, purchase_date } = req.body;
  if (!name || !category || !status) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const stmt = db.prepare(`
    INSERT INTO assets (name, category, status, purchase_date)
    VALUES (?, ?, ?, ?)
  `);

  stmt.run([name, category, status, purchase_date], function (err) {
    if (err) {
      console.error("❌ Insert error:", err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID });
  });

  stmt.finalize();
});

// Update asset
app.put('/assets/:id', (req, res) => {
  const { id } = req.params;
  const { name, category, status, purchase_date } = req.body;

  db.run(
    'UPDATE assets SET name = ?, category = ?, status = ?, purchase_date = ? WHERE id = ?',
    [name, category, status, purchase_date, id],
    function (err) {
      if (err) {
        console.error("❌ Update error:", err.message);
        return res.status(500).json({ error: err.message });
      }
      res.json({ changes: this.changes });
    }
  );
});

// Delete asset
app.delete('/assets/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM assets WHERE id = ?', [id], function (err) {
    if (err) {
      console.error("❌ Delete error:", err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json({ changes: this.changes });
  });
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
