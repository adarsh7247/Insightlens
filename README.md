# InsightLens — AI Data Analyst Agent

Ask questions about your data in Hinglish or English. InsightLens writes
the SQL, runs it safely, and shows the answer as a table and chart.

**Example:** "har status ke kitne order hain?" → AI writes
`SELECT order_status, COUNT(*) FROM data GROUP BY order_status` →
answer table + bar chart.

## The problem

A manager needs a small data answer but does not know SQL. They ask the
data team and wait for days. InsightLens removes that wait: upload a CSV,
ask in plain language, get the answer in seconds — with the generated SQL
shown, so the answer can be checked.

## Features

- CSV upload, stored in SQLite
- Questions in Hinglish/English, converted to SQL by AI
- Generated SQL is always shown to the user
- Read-only safety: only SELECT queries can run, data cannot be changed
- Bar chart automatically for grouped results (label + number)
- Raw SQL mode for users who know SQL
- AI fallback: Gemini primary, Groq backup, plus a cache so repeated
  questions cost no API call
  - Tested on 20 Hinglish questions against a 16,091-row orders dataset: 20/20 correct answers

## Tech stack

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: FastAPI (Python)
- Database: SQLite
- AI: Google Gemini, Groq (fallback)

## How it works

```
User question (Hinglish/English)
        ↓
Backend sends question + column names to the AI (never the full data)
        ↓
AI returns one SELECT query
        ↓
Backend checks it is read-only, then runs it on SQLite
        ↓
Answer shown as table + chart, with the SQL
```

## Run locally

Backend:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Create `backend/.env` with your own keys:

```
GEMINI_API_KEY=your_key_here
GROQ_API_KEY=your_key_here
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Roadmap

- Downloadable report
- Live deployment