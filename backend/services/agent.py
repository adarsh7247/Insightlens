import json
import os

from dotenv import load_dotenv
from google import genai
from groq import Groq

# Load the API keys from the .env file.
load_dotenv()

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")


def _ask_ai(prompt: str) -> str:
    """Ask Gemini first. If Gemini fails, ask Groq."""
    try:
        client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
        response = client.models.generate_content(
            model=GEMINI_MODEL, contents=prompt
        )
        return response.text or ""
    except Exception as e:
        print("Gemini failed:", e)
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[{"role": "user", "content": prompt}],
        )
        return response.choices[0].message.content or ""


def _plan_prompt(question: str, schema: str) -> str:
    """Build the prompt that asks the AI for a 3-step plan."""
    return f"""You are a data analyst agent.

{schema}

Main question: {question}

Break the main question into exactly 3 small questions.
Each small question must be answerable with one SQL query.
Tables can be joined on matching id columns when needed.
Use only tables and columns from the schema.
Write the 3 small questions in English, even if the main question is in Hindi.
Never ask for the average of a date. Ask for days between two dates instead.

Return only a JSON list of 3 strings. No other text.
Example: ["question one", "question two", "question three"]"""


def _clean_list(text: str) -> list:
    """Turn the AI reply into a list of 3 question strings."""
    cleaned = text.strip().replace("```json", "").replace("```", "").strip()
    plan = json.loads(cleaned)
    return [str(item) for item in plan][:3]


def make_plan(question: str, schema: str) -> list:
    """Make a 3-step plan for one big question."""
    return _clean_list(_ask_ai(_plan_prompt(question, schema)))


def make_report(question: str, steps: list) -> str:
    """Join all step findings into one short report."""
    findings = "\n".join(
        f"- {step['question']} Answer: {step['rows']}" for step in steps
    )
    prompt = f"""You are a data analyst.

Main question: {question}

Findings:
{findings}

Write a report of 3 to 5 simple sentences explaining what the data says.
Rules:
- Reply in the same language as the main question.
- If the question is in Hindi or Hinglish, reply in Hinglish using only English letters.
- Never use Devanagari script or Hindi letters.
- If the question is in English, reply in English.
- Use only the exact numbers given in the findings. Do not invent numbers.
- Do not calculate totals, percentages, or any new number yourself.
- Write large numbers with commas, like 14,121.
- Round decimal numbers to 2 places, like 7.45.
- Do not use markdown, stars, or bullet points."""
    return _ask_ai(prompt).strip()


def fix_sql(question: str, schema: str, bad_sql: str, error: str) -> str:
    """Ask the AI to correct its own failed SQL, once."""
    prompt = f"""You are a SQL expert for SQLite.

{schema}

Question: {question}

This SQL failed:
{bad_sql}

Error:
{error}

Return only the corrected SQL query. No other text.
Rules:
- Only a SELECT query.
- Use only tables and columns from the schema.
- When needed, JOIN tables on the matching id column.
- Never take AVG, SUM, or any math directly on a date column.
- For date differences in SQLite use julianday(date1) - julianday(date2).
- If the needed column is truly not in any table, return exactly: NO_COLUMN"""
    cleaned = _ask_ai(prompt).strip()
    return cleaned.replace("```sql", "").replace("```", "").strip()