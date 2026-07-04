# BugFixer AI 🐛

An AI-powered bug fixing tool. Paste your broken code + error message and get an instant explanation and fix powered by Claude AI.

---

## Project Structure

```
bugfixer-ai/
├── frontend/    ← React + Vite + Tailwind (deploy to Vercel)
└── backend/     ← FastAPI + Claude API (deploy to Render)
```

---

## Deploy — Backend (Render)

1. Go to render.com → New Web Service → connect this repo
2. Settings:
   - **Root Directory:** `bugfixer-ai/backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
3. Environment Variable: `ANTHROPIC_API_KEY` = your key
4. Deploy → copy the URL

## Deploy — Frontend (Vercel)

1. Import this repo on vercel.com
2. **Root Directory:** `bugfixer-ai/frontend`
3. Environment Variable: `VITE_API_URL` = Render URL from above
4. Deploy
