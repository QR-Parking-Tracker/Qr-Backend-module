# Qr-Backend-module

Backend REST API and MySQL database setup for **QR-Parking-Tracker**.

## Setup
1. Copy `.env.example` to `.env` and set `DB_PASSWORD`, `SECRET`, `ADMIN_PASSWORD`, and `STAFF_PASSWORD`.
2. Install packages and initialize the database:
   ```bash
   npm install
   npm run setup
   ```
3. Start the API server:
   ```bash
   npm start
   ```

## Docker Setup (Recommended)
Run both the MySQL database and backend API with a single command:
```bash
docker compose up -d --build
```
Optional: copy `.env.example` to `.env` before starting if you want to customize passwords, `SECRET`, or `PORT`.

To stop the containers:
```bash
docker compose down
```

API runs on `http://localhost:3000/api` (health check at `/api/health`).
