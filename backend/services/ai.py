import os

from dotenv import load_dotenv
from google import genai
from groq import Groq

# Load API keys from the .env file.
load_dotenv()

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")
# Cache: remember SQL for questions already asked, to save API limit.
_cache: dict[str, str] = {}


def _prompt(question: str, schema: str) -> str:
    # Instructions sent to the AI with every question.
    return f"""You convert a user's question into one SQLite SELECT query.

Database schema:
{schema}

Rules:
- Return ONLY the SQL query, no explanation, no markdown.
- Only SELECT is allowed. Never INSERT, UPDATE, DELETE or DROP.
- Use only columns that exist in the schema.
- Use the exact values shown in the schema, including letter case.
- "Alag" or "unique" means COUNT(DISTINCT that column).
- Add LIMIT 100 if the question asks for many rows.
- The question may be in Hinglish or English.
- If the question needs a column that is not in the schema, return exactly: NO_COLUMN
- Never substitute a different column for the one asked.

Question: {question}
SQL:"""


def _clean(sql: str) -> str:
    # Remove markdown fences and the trailing semicolon, if present.
    sql = sql.strip().replace("```sql", "").replace("```", "").strip()
    return sql.rstrip(";")


def _gemini_sql(prompt: str) -> str:
    # Primary AI: Google Gemini.
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
    return _clean(response.text)


def _groq_sql(prompt: str) -> str:
    # Backup AI: Groq, used when Gemini fails or its limit ends.
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[{"role": "user", "content": prompt}],
    )
    return _clean(response.choices[0].message.content)


def question_to_sql(question: str, schema: str) -> str:
    # Cache key includes the schema, so a new file never reuses old SQL.
    key = schema + "|" + question.strip().lower()
    if key in _cache:
        return _cache[key]

    prompt = _prompt(question, schema)
    try:
        sql = _gemini_sql(prompt)
    except Exception as e:
        # Log why Gemini failed, then let the backup AI answer.
        print("Gemini failed:", e)
        sql = _groq_sql(prompt)

    _cache[key] = sql
    return sql