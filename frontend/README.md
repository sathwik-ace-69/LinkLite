# LinkLite Frontend

React + Vite frontend for the LinkLite Express API.

## Requirements
- Node.js and npm
- LinkLite backend running at `http://localhost:3000`

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Backend CORS
Install CORS in the backend project:
```bash
npm install cors
```
In `src/server.js`, before registering routes:
```js
const cors = require("cors");
app.use(cors({ origin: "http://localhost:5173" }));
```
Restart the backend after changing it.

## API routes expected
- `POST /api/auth/register` — `{ name, email, password }`
- `POST /api/auth/login` — `{ email, password }`, returns `{ token }`
- `POST /api/urls` — authenticated, `{ original_url }`
- `GET /api/urls/my-urls` — authenticated
- `GET /api/urls/:id/analytics` — authenticated
- `GET /:code` — redirects to original URL

The dashboard displays the total click count returned by the backend. It does not invent time-series or geographic analytics.
