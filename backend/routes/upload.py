import io

import pandas as pd
from fastapi import APIRouter, File, UploadFile

from database import clean_records, save_dataframe, table_name

router = APIRouter()


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    # Read the uploaded file content.
    content = await file.read()

    # Convert the CSV content into a pandas table.
    df = pd.read_csv(io.BytesIO(content))

    # Save it as its own table, named after the file.
    table = table_name(file.filename or "data.csv")
    save_dataframe(df, table)

    # Send file details and a small preview back to the frontend.
    return {
        "filename": file.filename,
        "table": table,
        "rows": len(df),
        "columns": list(df.columns),
        "preview": clean_records(df.head(5)),
    }