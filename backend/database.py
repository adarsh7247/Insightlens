import sqlite3

import pandas as pd

DB_PATH = "insightlens.db"


def save_dataframe(df: pd.DataFrame) -> None:
    conn = sqlite3.connect(DB_PATH)
    df.to_sql("data", conn, if_exists="replace", index=False)
    conn.close()


def run_select(sql: str) -> pd.DataFrame:
    conn = sqlite3.connect(DB_PATH)
    try:
        return pd.read_sql(sql, conn)
    finally:
        conn.close()


def clean_records(df: pd.DataFrame) -> list[dict]:
    clean = df.astype(object).where(pd.notnull(df), None)
    return clean.to_dict(orient="records")

def get_schema() -> str:
    # Read column names and types of the data table.
    conn = sqlite3.connect(DB_PATH)
    try:
        rows = conn.execute("PRAGMA table_info(data)").fetchall()
    finally:
        conn.close()
    if not rows:
        return ""
    columns = ", ".join(f"{r[1]} ({r[2]})" for r in rows)
    return f"Table: data\nColumns: {columns}"