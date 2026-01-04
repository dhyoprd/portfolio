# Portfolio Project - Copilot Instructions

## Architecture Overview

This is a **Node.js/Express portfolio website** with:
- **Frontend**: Static HTML/CSS/JS in `public/` with GSAP-powered horizontal scrolling
- **Backend**: Express server with EJS templating for admin views
- **Database**: SQLite via `better-sqlite3` (synchronous API, file: `portfolio.db`)
- **Admin CMS**: Dashboard at `/admin` for managing content and projects

## Key Data Flow

```
Frontend (public/script.js)
    ↓ fetch('/api/content')
Server (server.js)
    ↓ db.prepare().all()
Database (database.js → portfolio.db)
```

Dynamic content is fetched via `/api/content` and injected by `fetchContent()` in `script.js`. After dynamic content loads, interactive features (modals, read more) must be reinitialized.

## Critical Patterns

### Database Operations
Use synchronous `better-sqlite3` API - no async/await needed:
```javascript
// Query
const projects = db.prepare('SELECT * FROM projects').all();
// Insert
db.prepare('INSERT INTO projects (...) VALUES (?, ?, ...)').run(val1, val2);
// Transaction
const tx = db.transaction((data) => { /* ... */ });
tx(data);
```

### Frontend Animation (GSAP)
- Horizontal scrolling uses `ScrollTrigger` with `containerAnimation`
- Elements inside `.horizontal-container` have transforms - **never place fixed-position modals inside it**
- After dynamically adding elements, reinitialize event handlers:
```javascript
initProjectModal();
initReadMore();
```

### Project Cards Structure
Dynamic cards must include `data-project` attribute and proper classes:
```html
<article class="project-card" data-project="1">
  <button class="project-link">View Project →</button>
  <div class="project-description">
    <p class="description-text">...</p>
    <button class="read-more-btn">Read More</button>
  </div>
</article>
```

## File Responsibilities

| File | Purpose |
|------|---------|
| `server.js` | Express routes, auth middleware, API endpoints |
| `database.js` | SQLite setup, table creation, seeding |
| `public/script.js` | GSAP animations, dynamic content, UI interactions |
| `public/styles.css` | CSS variables, responsive breakpoints at 768px/380px |
| `views/*.ejs` | Admin dashboard templates |

## Commands

```bash
npm start          # Run server (port 3000)
docker build -t portfolio . && docker run -p 3000:3000 portfolio
```

## Admin Access
- URL: `/admin` → redirects to `/admin/dashboard`
- Default credentials: `admin` / `admin123`
- Auth uses `express-session` with `requireLogin` middleware

## Mobile Considerations
- `isMobile()` checks `window.innerWidth <= 768`
- Horizontal scroll disabled on mobile - uses vertical layout
- CSS media queries: `@media (max-width: 768px)` and `@media (max-width: 380px)`

## Rules
- Analyze existing code patterns before adding features
- Maintain synchronous DB operations
- Reinitialize UI handlers after dynamic content loads
- Follow established HTML structure for dynamic elements
- Use provided CSS variables and responsive breakpoints
- Ensure admin routes are protected with authentication middleware
- Test both desktop and mobile layouts for responsiveness
- Create todos before major changes for clarity
- Ensure code readability and maintainability
- Explain if user requests is possible
- Always use GSAP for animations