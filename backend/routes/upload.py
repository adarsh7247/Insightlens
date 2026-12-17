import io

import pandas as pd
from fastapi import APIRouter, File, UploadFile

from database import clean_records, save_dataframe

router = APIRouter()


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    # Read the uploaded file content.
    content = await file.read()

    # Convert the CSV content into a pandas table.
    df = pd.read_csv(io.BytesIO(content))

    # Save the table into the SQLite database.
    save_dataframe(df)

    # Send file details and a small preview back to the frontend.
    return {
        "filename": file.filename,
        "rows": len(df),
        "columns": list(df.columns),
        "preview": clean_records(df.head(5)),
    }