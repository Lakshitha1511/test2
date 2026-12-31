# CHILDA — Child Health, Immunization & Learning Assistant

A full-stack MERN web application built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MongoDB**.

## Structure

- `backend/` — Express REST API, Mongoose models, JWT auth, and sample data seeder
- `frontend/` — React + Vite dashboard with responsive UI

## Setup & Run

### 1. Start MongoDB
Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017/childa`, or update `MONGODB_URI` in `backend/.env` (e.g., with a MongoDB Atlas connection string).

### 2. Backend
```bash
cd childa-app/backend
npm install
npm run seed   # optional: creates demo@childa.app / password123
npm run dev
```
Runs at `http://localhost:5000` (health check: `GET /api/health`).

### 3. Frontend
```bash
cd childa-app/frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`.
