from fastapi import APIRouter
from pydantic import BaseModel

from database import clean_records, run_select

router = APIRouter()


class QueryRequest(BaseModel):
    sql: str


@router.post("/query")
def run_query(req: QueryRequest):
    sql = req.sql.strip().rstrip(";")
    if not sql.lower().startswith("select"):
        return {"error": "Sirf SELECT query chalegi, data badalna allowed nahi hai"}
    try:
        result = run_select(sql)
    except Exception as e:
        return {"error": str(e)}
    return {
        "columns": list(result.columns),
        "rows": clean_records(result),
    }