import json
import os

from dotenv import load_dotenv
from google import genai
from groq import Groq

# Load API keys from the .env file.
load_dotenv()

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")


def _plan_prompt(question: str, schema: str) -> str:
    # Instructions for breaking one big question into small questions.
    return f"""You are a data analyst planning how to answer a big question.

Database schema:
{schema}

Big question: {question}

Break it into exactly 3 small questions that can each be answered
with one SQL query on this schema.
Return ONLY a JSON list of 3 strings, no explanation, no markdown.
Example: ["question one", "question two", "question three"]"""


def _clean_list(text: str) -> list[str]:
    # Remove markdown fences, then read the JSON list.
    text = text.strip().replace("```json", "").replace("```", "").strip()
    plan = json.loads(text)
    return [str(item) for item in plan][:3]


def make_plan(question: str, schema: str) -> list[str]:
    # Ask the AI to break the big question into 3 small questions.
    prompt = _plan_prompt(question, schema)
    try:
        client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
        response = client.models.generate_content(
            model=GEMINI_MODEL, contents=prompt
        )
        return _clean_list(response.text)
    except Exception as e:
        # Log why Gemini failed, then let the backup AI answer.
        print("Gemini failed:", e)
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[{"role": "user", "content": prompt}],
        )
        return _clean_list(response.choices[0].message.content)