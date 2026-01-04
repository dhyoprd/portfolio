const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');
const db = new Database('portfolio.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );
  
  CREATE TABLE IF NOT EXISTS content (
    key TEXT PRIMARY KEY,
    value TEXT
  );
  
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    category TEXT,
    description TEXT,
    image TEXT,
    link TEXT
  );
`);

// Seed default user (admin/admin123)
const stmt = db.prepare('SELECT count(*) as count FROM users');
if (stmt.get().count === 0) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('admin', hash);
  console.log('Default user seeded: admin / admin123');
}

// Seed default content keys if they don't exist
const contentKeys = [
    { key: 'hero_name', value: 'Your Name' },
    { key: 'hero_title', value: 'Designer & Developer' },
    { key: 'hero_description', value: 'I craft digital experiences that blend creativity with functionality.' },
    { key: 'about_text', value: 'I am a passionate designer and developer...' },
    { key: 'contact_email', value: 'hello@example.com' }
];

const insertContent = db.prepare('INSERT OR IGNORE INTO content (key, value) VALUES (?, ?)');
contentKeys.forEach(item => {
    insertContent.run(item.key, item.value);
});

module.exports = db;
