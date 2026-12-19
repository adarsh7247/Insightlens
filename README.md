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

## Demo

![InsightLens demo](demo.gif)

## The problem

A manager needs a small data answer but does not know SQL. They ask
the data team and wait for days. InsightLens removes that wait:
upload a CSV, ask in plain language, get the answer in seconds —
with the generated SQL available to check, so the answer can be
verified.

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
  automatic chart-type recommendation
- Safe SQL only: the AI can only read data (SELECT), never change it
- A "Explain" view showing the exact SQL behind every answer

## How it works

```
Question (Hindi / English)
    -> AI writes SQL (Groq Llama 3.3)
    -> safety check: SELECT only
    -> runs on your CSV (SQLite)
    -> table + chart + plain-language answer

Agent mode:
Big question -> plan 3 sub-questions -> run each (SQL + chart)
             -> final report in the question's language
```

## Tech stack

- Backend: Python, FastAPI, SQLite
- AI: Groq (Llama 3.3 70B)
- Frontend: HTML, CSS, vanilla JavaScript, Chart.js

## Run locally

```bash
cd backend
pip install fastapi uvicorn python-multipart groq python-dotenv
```

Create `backend/.env` with your free Groq key (console.groq.com):

```
GROQ_API_KEY=your_key_here
```

```bash
uvicorn main:app --reload
```

Then open `frontend/index.html` in your browser, upload a CSV
(for example the Olist e-commerce dataset from Kaggle), and ask:

> "har state me kitne order hain?"

## Status

Working end to end: multi-file upload with automatic joins,
Hinglish questions, agent mode with multi-step reports, charts,
and read-only SQL safety checks.
