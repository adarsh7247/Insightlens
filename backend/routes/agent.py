from fastapi import APIRouter
from pydantic import BaseModel

from database import clean_records, get_schema, run_select
from services.agent import make_plan
from services.ai import question_to_sql

router = APIRouter()


# Shape of the request body: {"question": "Why are sales falling?"}
class AgentRequest(BaseModel):
    question: str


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
            step["sql"] = sql
            if sql.strip().upper() == "NO_COLUMN":
                step["error"] = "This information is not in the data."
            elif not sql.lower().startswith("select"):
                step["error"] = "Only SELECT queries are allowed"
            else:
                result = run_select(sql)
                step["rows"] = clean_records(result.head(10))
        except Exception as e:
            step["error"] = str(e)
        steps.append(step)

    # Send the plan and every step result back to the frontend.
    return {"plan": plan, "steps": steps}