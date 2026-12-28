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
API runs on `http://localhost:3000/api` (health check at `/api/health`).
