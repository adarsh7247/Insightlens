# InsightLens — AI Data Analyst Agent

Ask questions about your data in Hindi (Hinglish) or English.
InsightLens writes the SQL, runs it safely, and shows the answer
as a table and chart. For big questions, the agent plans the work,
checks the data step by step, and writes a report.

**Example:** "har status ke kitne order hain?" → AI writes
`SELECT order_status, COUNT(*) FROM data GROUP BY order_status` →
answer table + bar chart.

**Agent example:** "Order delivery ki halat kaisi hai, pata karo" →
the agent breaks it into 3 small questions, runs each one with its
own chart, and writes a summary in the same language you asked in.

## The problem

A manager needs a small data answer but does not know SQL. They ask
the data team and wait for days. InsightLens removes that wait:
upload a CSV, ask in plain language, get the answer in seconds —
with the generated SQL available to check, so the answer can be
verified.

## Demo

![InsightLens demo](demo.gif)

[Watch the full demo video](https://github.com/user-attachments/assets/ba7bde66-ae48-44d4-8a40-df2c0bd1d45d)

## Features

- Multiple CSV files, each stored as its own SQLite table, with
  column names shown on screen
- Tables are joined automatically when a question needs two files,
  like orders joined with customers to answer by state
- Ask AI: questions in Hindi (Hinglish) or English, converted to
  SQL by AI
- Agent mode: one big question is broken into 3 small questions,
  each answered with SQL and a chart, then joined into a report
  in the same language as the question
- Charts for grouped results: bar, line, and pie views with an
  insight line
- Honest answers: if the column asked for is not in the data, the
  app says so instead of guessing a different column
- Read-only safety: only SELECT queries can run, data cannot be
  changed
- Raw SQL mode for users who know SQL
- Recent questions history, click to run a question again
- Download any answer table as a CSV file
- Download the full agent report as a text file
- AI fallback: Gemini primary, Groq backup, plus a cache so
  repeated questions cost no API call
- Tested on 20 Hinglish questions against a 16,091-row orders
  dataset: 20/20 correct answers

## Tech stack

- Frontend: Next.js + TypeScript + Tailwind CSS + Recharts
- Backend: FastAPI (Python), clean separated routes and services
- Database: SQLite
- AI: Google Gemini (primary), Groq (fallback)

## How it works

Ask AI (one question, one SQL):

```
User question (Hindi/English)
        ↓
Backend sends question + column names to the AI (never the full data)
        ↓
AI returns one SELECT query
        ↓
Backend checks it is read-only, then runs it on SQLite
        ↓
Answer shown as table + chart, SQL available under "Show SQL"
```

Agent (one big question):

```
Big question
        ↓
AI makes a plan of 3 small questions
        ↓
Each small question becomes SQL and runs, with its own chart
        ↓
If a step fails, the AI sees its mistake and fixes the SQL once
        ↓
AI writes a report from the findings, in the question's language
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

## Accuracy test

With the backend running and `orders.csv` uploaded:

```bash
cd backend
python accuracy_test.py
```

It asks 20 Hinglish questions and checks every answer.

