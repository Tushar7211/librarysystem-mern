# Library System - MERN (CSE 3395 Mini Project)
- `server/` Node + Express + Mongoose API (db `librarysystem`, collections `users`, `library_data`)
- `client/` React (Vite) frontend

## Run locally
1. Start MongoDB locally (mongodb://localhost:27017/librarysystem) or put an Atlas URI in `server/.env`.
2. `cd server && npm install && npm run test:db && npm run dev`
3. `cd client && npm install && npm run dev`  -> http://localhost:5173

## API
POST /api/auth/register | POST /api/auth/login
GET/POST /api/library | DELETE /api/library/:id   (Bearer token required)
