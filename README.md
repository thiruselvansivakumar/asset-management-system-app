# Asset Management Web App (React + Node + SQLite)

This project is a **simple responsive Asset Management System** built with:
- Frontend: React.js
- Backend: Node.js + Express
- Database: SQLite (file-based, no separate DB server required)

## Contents
- `backend/` - Node.js backend with Express and SQLite database file
- `frontend/` - React frontend (create-react-app style)
- `README.md` - this file

---

## Quick setup (Windows / Linux / Mac)

### Prerequisites
- Node.js and npm installed.

### 1. Backend
```bash
cd backend
npm install
node server.js
```
The backend runs on port **5000** by default and will create a `asset_db.sqlite` file in backend folder.

### 2. Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
By default the frontend runs on port **3000** and expects the API at `http://localhost:5000`.
You can change the API URL by setting `REACT_APP_API` environment variable.

### 3. Use
- Open `http://localhost:3000` in your browser.
- Add, edit, delete assets using the form and table.

## Notes for demo / submission
- Include this repo on GitHub/GitLab.
- Record a 2-minute video demonstrating: add asset, edit asset, delete asset, and show README.
- If you need to pre-populate sample data, use the frontend form or add rows directly to `asset_db.sqlite` using any SQLite viewer.

## Troubleshooting
- If ports are occupied, change ports in `backend/server.js` and `frontend/package.json` scripts.
- If CORS errors occur, ensure backend is running and accessible.

Good luck with your demo! 🚀
