# CHILDA — Child Health, Rights & Learning Assistant

A full-stack MERN web application built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Features Implemented
- **Homepage & Navigation**: Responsive navbar with hamburger menu, hero section, SVG illustrations, and **English / Tamil** (`EN / தமிழ்`) language switcher.
- **Child Rights & Awareness**: Detailed pages for **Education**, **Health**, **Protection**, and **Participation** (`/rights/:category`), **Awareness & Safety Guide** (Bullying, Child Labour, Abuse, Discrimination), and **Indian Child Rights Laws** (POCSO 2012, RTE 2009, Juvenile Justice Act 2015).
- **Interactive Learning & Quiz**: Illustrated lessons with progress tracking, 20-question Child Rights quiz with explanations & final score, Search bar, Resources Library, and searchable FAQ accordion.
- **Support, Privacy & AI Assistant**: `/support` page (Childline **1098**, trusted adults, verified links), `/privacy` page, and floating **Ask CHILDA** chatbot.
- **User & Admin Dashboards**: JWT + `bcryptjs` authentication (`/login`, `/register`, `/logout`), `/dashboard` (lessons, quiz donut chart, achievements, bookmarks, announcements), `/bookmarks` (MongoDB), `/children`, `/immunizations`, `/growth`, `/activities`, `/appointments`, and `/admin` (user management, content management, feedback monitoring, announcements).

---

## How to Run in VS Code

### 1. Open the Project in VS Code
1. Open **VS Code**.
2. Go to **File → Open Folder...** and select `c:\app1\greatest\childa-app`.

### 2. Configure MongoDB
- **Option A (Local MongoDB):** Make sure MongoDB Community Server is running on `mongodb://127.0.0.1:27017/childa`.
- **Option B (MongoDB Atlas):** Open `backend/.env` (copy from `backend/.env.example` if needed) and set:
  ```env
  PORT=5000
  MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/childa
  JWT_SECRET=childa_dev_secret_change_in_production
  CLIENT_URL=http://localhost:5173
  ```

### 3. Start Backend & Frontend in VS Code Terminals
Open two **Integrated Terminals** in VS Code (`Ctrl + Shift + ~`):

**Terminal 1 — Backend:**
```powershell
cd backend
npm.cmd install
npm.cmd run seed   # Optional: creates demo@childa.app / password123
npm.cmd run dev
```
Backend runs on `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

**Terminal 2 — Frontend:**
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```
Frontend runs on `http://localhost:5173`.

> **Tip (Windows PowerShell):** If `npm` is blocked by execution policy, use `npm.cmd` as shown above.
