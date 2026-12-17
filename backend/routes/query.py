from fastapi import APIRouter
from pydantic import BaseModel

from database import clean_records, run_select

router = APIRouter()


# Shape of the request body: {"sql": "SELECT * FROM data LIMIT 5"}
class QueryRequest(BaseModel):
    sql: str


@router.post("/query")
def run_query(req: QueryRequest):
    # Clean the query before running it.
    sql = req.sql.strip().rstrip(";")

    # Safety check: only SELECT queries may run, data cannot be changed.
    if not sql.lower().startswith("select"):
        return {
            "error": "Only SELECT queries are allowed, "
            "changing data is not permitted"
        }

    # Run the SQL on the database.
    try:
        result = run_select(sql)
    except Exception as e:
        return {"error": str(e)}

    # Send the result table back to the frontend.
    return {
        "columns": list(result.columns),
        "rows": clean_records(result),
    }