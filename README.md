# URL Shortener (Fullstack)

A simple fullstack URL shortener prototype implemented in this workspace.

What we built
- Backend: Express API with MongoDB (Mongoose) providing auth, link creation, redirect, and basic analytics (click counts).
- Frontend: Vite + Vue 3 single-page app (shorten form, dashboard, authentication, and responsive UI).

Key features
- Create shortened links with optional custom alias.
- Redirect route that issues an HTTP redirect and increments click counts.
- User authentication (register / login) using JWT.
- Dashboard to list links and view click counts.

Tech stack
- Node.js + Express
- MongoDB + Mongoose
- Vue 3 + Vite
- Pinia (state) + Vue Router
- Axios for API requests
- Tailwind (via CDN for quick styling)
- bcryptjs, jsonwebtoken, express-validator

Quick run (local)
1) Backend

```bash
cd "url-shortener/backend"
cp .env.example .env
# Edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

2) Frontend

```bash
cd "url-shortener/frontend"
npm install
npm run dev
```

Notes
- Default backend port: `4000` (see `backend/.env.example` or `server.js`).
- Shortened links are served at `/r/:shortCode` — full example: `http://localhost:4000/r/okHqPdV`.
- If a redirect does not increment clicks, check the redirect handler in `backend/routes/redirect.js` and server logs.
- We removed `node_modules` from git and added a `.gitignore` to keep the repo clean.

Where to look
- Backend: `backend/server.js`, `backend/controllers`, `backend/models`, `backend/routes`.
- Frontend: `frontend/src/views`, `frontend/src/components`, `frontend/src/services/api.js`.

Next steps I can help with
- Run both dev servers and test a shorten → redirect round-trip.
- Add basic tests, Dockerfile, or CI.
- Improve UI/UX or production Tailwind integration.
