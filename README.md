# Portfolio Website

A modern, responsive portfolio website built with Node.js/Express featuring a horizontal scrolling design powered by GSAP, SQLite database for content management, and a built-in admin CMS.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)

## ✨ Features

### Frontend
- **Horizontal Scrolling Design** - Unique panel-based navigation using GSAP ScrollTrigger
- **Responsive Layout** - Seamless experience across desktop and mobile devices
- **Dark/Light Theme** - Toggle between themes with system preference detection
- **Smooth Animations** - GSAP-powered transitions and micro-interactions
- **Project Modal** - Interactive project showcase with detailed views
- **Mobile Menu** - Hamburger navigation for smaller screens

### Backend
- **Express.js Server** - Fast, minimalist web framework
- **SQLite Database** - Lightweight, file-based database via `better-sqlite3`
- **Session Authentication** - Secure admin access with bcrypt password hashing
- **RESTful API** - Content delivery via `/api/content` endpoint
- **EJS Templating** - Server-rendered admin views

### Admin CMS
- **Content Management** - Update hero section, about text, and contact info
- **Project Management** - Add, edit, and delete portfolio projects
- **Secure Dashboard** - Protected routes with session-based authentication

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhyoprd/Vibe-Code.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Default Admin Credentials
- **URL:** `http://localhost:3000/admin`
- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ **Important:** Change the default credentials in production!

## 🐳 Docker Deployment

### Build and Run
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

### With Persistent Database
```bash
docker run -p 3000:3000 -v portfolio-data:/app portfolio
```

## 📁 Project Structure

```
portfolio/
├── public/                 # Static frontend assets
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS with variables & responsive breakpoints
│   └── script.js          # GSAP animations & UI interactions
├── views/                  # EJS templates for admin
│   ├── login.ejs          # Admin login page
│   └── dashboard.ejs      # Admin dashboard
├── server.js              # Express server & API routes
├── database.js            # SQLite setup, tables & seeding
├── package.json           # Dependencies & scripts
├── Dockerfile             # Docker configuration
└── .gitignore             # Git ignore rules
```

## 🔌 API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/content` | Fetch all content and projects |

### Admin (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/admin/login` | Login page |
| `POST` | `/admin/login` | Authenticate user |
| `GET` | `/admin/dashboard` | Admin dashboard |
| `POST` | `/admin/content/update` | Update site content |
| `POST` | `/admin/projects/add` | Add new project |
| `POST` | `/admin/projects/delete/:id` | Delete project |
| `GET` | `/admin/logout` | End session |

## 🗄️ Database Schema

### Users
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT  -- bcrypt hashed
);
```

### Content
```sql
CREATE TABLE content (
  key TEXT PRIMARY KEY,
  value TEXT
);
```

**Default Content Keys:**
- `hero_name` - Display name in hero section
- `hero_title` - Professional title/tagline
- `hero_description` - Hero section description
- `about_text` - About section content
- `contact_email` - Contact email address

### Projects
```sql
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  category TEXT,
  description TEXT,
  image TEXT,
  link TEXT
);
```

## 🎨 Customization

### CSS Variables
The design uses CSS custom properties for easy theming. Edit `public/styles.css`:

```css
:root {
  --primary-color: #your-color;
  --background: #your-bg;
  --text-color: #your-text;
  /* ... more variables */
}
```

### Responsive Breakpoints
- **Desktop:** Default styles
- **Tablet:** `@media (max-width: 768px)`
- **Mobile:** `@media (max-width: 380px)`

### GSAP Animations
Horizontal scrolling is powered by GSAP ScrollTrigger. Key functions in `script.js`:
- `initHorizontalScroll()` - Main horizontal scroll setup
- `initProjectModal()` - Project modal animations
- `initMobileMenu()` - Mobile navigation

## 🔧 Development

### Adding Dynamic Content
After fetching content dynamically, reinitialize UI handlers:
```javascript
fetchContent().then(() => {
  initProjectModal();
  initReadMore();
});
```

### Database Operations
Using synchronous `better-sqlite3` API:
```javascript
// Query
const projects = db.prepare('SELECT * FROM projects').all();

// Insert
db.prepare('INSERT INTO projects (...) VALUES (?, ?)').run(val1, val2);

// Transaction
const tx = db.transaction((data) => { /* ... */ });
tx(data);
```

## 🛡️ Security Notes

1. **Change Default Credentials** - Update admin password before deployment
2. **Session Secret** - Replace `secret-key-change-me` in `server.js` with a strong secret
3. **HTTPS** - Use a reverse proxy (nginx) with SSL in production
4. **Environment Variables** - Consider using `.env` for sensitive configuration

## 📝 License

ISC License

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using Node.js, Express, and GSAP
