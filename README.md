# CareerLens — AI-Powered Resume Analyzer & Job Recommendation Platform

A full-stack career platform built with **React + Tailwind CSS (Vite)**, **Node.js + Express + MongoDB**, and a **Python FastAPI NLP Service**.

---

## Architecture & Ports

| Service | Tech Stack | Default URL |
| --- | --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS | `http://localhost:5175/` |
| **Backend API** | Node.js, Express 5, MongoDB (Mongoose) | `http://localhost:5000/` |
| **NLP Service** | Python, FastAPI, Uvicorn, PyPDF | `http://127.0.0.1:8005/` |
| **Database** | MongoDB | `mongodb://127.0.0.1:27017/resumeai` |

---

## Running on Another Windows Device (Fresh Setup)

### 1. Prerequisites
Install the following on the new Windows PC:
- **Git for Windows** — https://git-scm.com/downloads/win
- **Node.js (v18+ or v20+ LTS, includes `npm`)** — https://nodejs.org/
- **Python (3.10+)** — https://www.python.org/downloads/windows/ *(check **"Add python.exe to PATH"** during installation)*
- **MongoDB Community Server** — https://www.mongodb.com/try/download/community *(or use a cloud MongoDB Atlas URI)*

Verify tools in **PowerShell**:
```powershell
git --version
node -v
npm -v
python --version
```

---

### 2. Get the Project Files
Clone the repository on the new Windows device:
```powershell
git clone <your-repository-url>
cd AI_resume_analyzer
```
*(If copying manually via USB/zip, skip `node_modules` and `.venv` folders and reinstall them below.)*

---

### 3. Install Dependencies

#### A. Backend (`backend/`)
```powershell
cd backend
npm install
cd ..
```

#### B. Frontend (`frontend/my-app/`)
```powershell
cd frontend\my-app
npm install
cd ..\..
```

#### C. NLP Service (`nlp-service/`)
```powershell
cd nlp-service
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install fastapi uvicorn pypdf python-multipart
cd ..
```

---

### 4. Configure Environment Variables (`backend/.env`)
`backend/.env` is ignored by Git and must be created manually on every new device.

Create `backend\.env` with:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/resumeai
JWT_SECRET=replace_with_a_strong_random_secret
NLP_SERVICE_URL=http://127.0.0.1:8005
```
> If using **MongoDB Atlas**, replace `MONGODB_URI` with your Atlas connection string.

---

### 5. Start MongoDB on Windows
If using local MongoDB Community Server, make sure the MongoDB Windows service is running:
```powershell
Get-Service MongoDB
# If stopped, run in an Administrator PowerShell:
Start-Service MongoDB
```

---

### 6. Run the Project

#### Option A: Start Everything with One Command (Recommended)
From the `AI_resume_analyzer` root folder:
```powershell
npm run dev:all
```
This starts:
- **Frontend:** `http://localhost:5175/`
- **Backend API:** `http://localhost:5000/`
- **NLP Service:** `http://127.0.0.1:8005/`

To start only **Backend + Frontend** (without NLP):
```powershell
npm run dev
```

#### Option B: Start Each Service in Separate Terminals
1. **Terminal 1 — NLP Service (`8005`):**
   ```powershell
   cd nlp-service
   .\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8005
   ```
2. **Terminal 2 — Backend (`5000`):**
   ```powershell
   cd backend
   npm run dev
   ```
3. **Terminal 3 — Frontend (`5175`):**
   ```powershell
   cd frontend\my-app
   npm run dev
   ```

Open **`http://localhost:5175/`** in your browser.

---

## Optional: Access from Another Device on the Same Wi-Fi / LAN
If the app is running on one Windows PC and you want to open it from a phone or another laptop on the same network:

1. Find the host Windows PC's local IPv4 address:
   ```powershell
   ipconfig
   ```
   *(Example: `192.168.1.25`)*

2. Create `frontend\my-app\.env` pointing to the host PC's backend:
   ```env
   VITE_API_URL=http://192.168.1.25:5000
   ```
   *(Note: `MCQPreparation.jsx` and `QuizHistory.jsx` default to `http://localhost:5000` unless updated to use `VITE_API_URL`.)*

3. Start the frontend with `--host`:
   ```powershell
   cd frontend\my-app
   npx vite --host
   ```
4. Allow incoming TCP ports `5175` and `5000` in **Windows Defender Firewall** if prompted, then visit `http://192.168.1.25:5175/` on the second device.

---

## Useful Root Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Backend (`5000`) and Frontend (`5175`) |
| `npm run dev:all` | Start Backend (`5000`), Frontend (`5175`), and NLP Service (`8005`) |
| `npm run dev:backend` | Start Backend only (`nodemon server.js`) |
| `npm run dev:frontend` | Start Frontend only (`vite` on port `5175`) |
| `npm run build` | Build Frontend production bundle |
| `npm run lint` | Run ESLint on Frontend |

---

## Common Windows Troubleshooting
- **Port already in use (`5175`, `5000`, or `8005`):**
  ```powershell
  Get-NetTCPConnection -LocalPort 5000,5175,8005 -State Listen
  Stop-Process -Id <OwningProcess_PID> -Force
  ```
- **Backend fails with `MongoDB Connection Failed`:** Verify MongoDB is running on `127.0.0.1:27017` (or check `MONGODB_URI` in `backend\.env`).
- **Resume analysis or MCQ generation fails:** Ensure the Python NLP service is running on `http://127.0.0.1:8005` and `NLP_SERVICE_URL` in `backend\.env` matches.
