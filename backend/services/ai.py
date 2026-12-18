import os

from dotenv import load_dotenv
from google import genai
from groq import Groq

# Load the API keys from the .env file.
load_dotenv()

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")

# Remembered answers, so the same question does not spend API limit again.
_cache = {}


def _prompt(question: str, schema: str) -> str:
    """Build the prompt that asks the AI to write one SQL query."""
    return f"""You are a SQL expert for SQLite.

{schema}

Question: {question}

The question may be in Hindi, Hinglish, or English.

Return only the SQL query. No other text.
Rules:
- Only a SELECT query.
- Use only tables and columns from the schema above.
- Column names may differ from the question words. Match by meaning:
  "state" can be customer_state, "city" can be customer_city.
- When the answer needs columns from two tables, JOIN them on the
  matching id column, like orders.customer_id = customers.customer_id.
- Use the exact values shown in the schema, including letter case.
- "Alag" or "unique" means COUNT(DISTINCT that column).
- Never take AVG, SUM, or any math directly on a date column.
- For date differences in SQLite use julianday(date1) - julianday(date2).
- Return NO_COLUMN only when no column in any table matches the meaning.
- Never substitute a different column for the one asked.
- Add LIMIT 100 when many rows can come back."""


def _clean(text: str) -> str:
    """Remove markdown fences from the AI reply."""
    return text.strip().replace("```sql", "").replace("```", "").strip()


def _gemini_sql(prompt: str) -> str:
    """Ask Gemini to write the SQL."""
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    response = client.models.generate_content(
        model=GEMINI_MODEL, contents=prompt
    )
    return _clean(response.text or "")


def _groq_sql(prompt: str) -> str:
    """Ask Groq to write the SQL. Used when Gemini fails."""
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[{"role": "user", "content": prompt}],
    )
    return _clean(response.choices[0].message.content or "")


def question_to_sql(question: str, schema: str) -> str:
    """Turn one question into SQL. Gemini first, Groq as backup."""
    # Cache key includes the schema, so a new file never reuses old SQL.
    key = schema + "|" + question.strip().lower()
    if key in _cache:
        return _cache[key]

    prompt = _prompt(question, schema)
    try:
        sql = _gemini_sql(prompt)
    except Exception as e:
        print("Gemini failed:", e)
        sql = _groq_sql(prompt)

    _cache[key] = sql
    return sql