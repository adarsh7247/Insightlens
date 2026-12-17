from fastapi import APIRouter
from pydantic import BaseModel

from database import clean_records, get_schema, run_select
from services.ai import question_to_sql

router = APIRouter()


# Shape of the request body: {"question": "kitne order delivered hue?"}
class AskRequest(BaseModel):
    question: str


@router.post("/ask")
def ask(req: AskRequest):
    # Read the table structure so the AI knows the column names.
    schema = get_schema()
    if not schema:
        return {"error": "Upload a CSV first, there is no data yet"}

    # Ask the AI to convert the question into SQL.
    try:
        sql = question_to_sql(req.question, schema)
    except Exception as e:
        print("AI failed:", e)
        return {"error": f"AI did not return an answer: {e}"}

    # The AI says the asked column is not in this data.
    if sql.strip().upper() == "NO_COLUMN":
        return {
            "error": "This information is not in the data. "
            "The column asked for is not present in this file."
        }

    # Safety check: only SELECT queries may run.
    if not sql.lower().startswith("select"):
        return {"error": "Only SELECT queries are allowed", "sql": sql}

    # Run the SQL on the database.
    try:
        df = run_select(sql)
    except Exception as e:
        return {"error": str(e), "sql": sql}

    # Send the SQL and the result table back to the frontend.
    return {"sql": sql, "columns": list(df.columns), "rows": clean_records(df)}