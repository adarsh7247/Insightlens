import io

import pandas as pd
from fastapi import APIRouter, File, UploadFile

from database import clean_records, save_dataframe

router = APIRouter()


@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    content = await file.read()
    df = pd.read_csv(io.BytesIO(content))
    save_dataframe(df)
    return {
        "filename": file.filename,
        "rows": len(df),
        "columns": list(df.columns),
        "preview": clean_records(df.head(5)),
    }