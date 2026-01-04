const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const db = require('./database');
const path = require('path');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(session({
    secret: 'secret-key-change-me',
    resave: false,
    saveUninitialized: true
}));
app.set('view engine', 'ejs');

// Auth Middleware
function requireLogin(req, res, next) {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/admin/login');
    }
}

// API Routes
app.get('/api/content', (req, res) => {
    const content = db.prepare('SELECT * FROM content').all();
    const projects = db.prepare('SELECT * FROM projects').all();

    // Transform content array to object
    const contentObj = {};
    content.forEach(item => contentObj[item.key] = item.value);

    res.json({ content: contentObj, projects });
});

// Admin Routes
app.get('/admin', (req, res) => {
    res.redirect('/admin/dashboard');
});

app.get('/admin/login', (req, res) => {
    res.render('login', { error: null });
});

app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

    if (user && bcrypt.compareSync(password, user.password)) {
        req.session.userId = user.id;
        res.redirect('/admin/dashboard');
    } else {
        res.render('login', { error: 'Invalid credentials' });
    }
});

app.get('/admin/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login');
});

app.get('/admin/dashboard', requireLogin, (req, res) => {
    const content = db.prepare('SELECT * FROM content').all();
    const projects = db.prepare('SELECT * FROM projects').all();

    // Transform content for easier access in view
    const contentObj = {};
    content.forEach(item => contentObj[item.key] = item.value);

    res.render('dashboard', { content: contentObj, projects });
});

app.post('/admin/content/update', requireLogin, (req, res) => {
    const updates = req.body;
    const updateStmt = db.prepare('INSERT OR REPLACE INTO content (key, value) VALUES (?, ?)');

    const Transaction = db.transaction((data) => {
        for (const [key, value] of Object.entries(data)) {
            updateStmt.run(key, value);
        }
    });

    try {
        Transaction(updates);
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating content');
    }
});

app.post('/admin/projects/add', requireLogin, (req, res) => {
    const { title, category, description, image, link } = req.body;
    db.prepare('INSERT INTO projects (title, category, description, image, link) VALUES (?, ?, ?, ?, ?)').run(title, category, description, image, link);
    res.redirect('/admin/dashboard');
});

app.post('/admin/projects/delete', requireLogin, (req, res) => {
    const { id } = req.body;
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
