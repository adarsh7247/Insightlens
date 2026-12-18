from fastapi import APIRouter
from pydantic import BaseModel

from database import clean_records, get_schema, run_select
from services.agent import fix_sql, make_plan, make_report
from services.ai import question_to_sql

router = APIRouter()


# Shape of the request body: {"question": "Why are sales falling?"}
class AgentRequest(BaseModel):
    question: str


def _try_sql(sql: str) -> tuple[list, str]:
    # Run one SQL safely. Return (rows, error).
    if sql.strip().upper() == "NO_COLUMN":
        return [], "The AI said the column is missing."
    if not sql.lower().startswith("select"):
        return [], "Only SELECT queries are allowed"
    try:
        result = run_select(sql)
        return clean_records(result.head(10)), ""
    except Exception as e:
        return [], str(e)


@router.post("/agent")
def run_agent(req: AgentRequest):
    # Read the table structure, so the AI knows the columns.
    schema = get_schema()
    if not schema:
        return {"error": "Upload a CSV first, there is no data yet"}

    # Step 1: break the big question into 3 small questions.
    try:
        plan = make_plan(req.question, schema)
    except Exception as e:
        return {"error": f"AI could not make a plan: {e}"}

    # Step 2: answer each small question one by one.
    steps = []
    for small_question in plan:
        step = {"question": small_question, "sql": "", "rows": [], "error": ""}
        try:
            sql = question_to_sql(small_question, schema)
            rows, error = _try_sql(sql)

            # Self-fix: if the step failed, let the AI repair
            # its own SQL one time and try again.
            if error:
                sql = fix_sql(small_question, schema, sql, error)
                rows, error = _try_sql(sql)

            step["sql"] = sql
            step["rows"] = rows
            step["error"] = error
        except Exception as e:
            step["error"] = str(e)
        steps.append(step)

    # Step 3: join all findings into one short report.
    try:
        report = make_report(req.question, steps)
    except Exception as e:
        report = f"Report could not be written: {e}"

    # Send the plan, every step, and the report to the frontend.
    return {"plan": plan, "steps": steps, "report": report}