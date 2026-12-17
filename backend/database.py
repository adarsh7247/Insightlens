import sqlite3

import pandas as pd

DB_PATH = "insightlens.db"


def save_dataframe(df: pd.DataFrame) -> None:
    # Save the uploaded CSV as a table named "data".
    conn = sqlite3.connect(DB_PATH)
    df.to_sql("data", conn, if_exists="replace", index=False)
    conn.close()


def run_select(sql: str) -> pd.DataFrame:
    # Run one SELECT query and return the result as a table.
    conn = sqlite3.connect(DB_PATH)
    try:
        return pd.read_sql(sql, conn)
    finally:
        conn.close()


def clean_records(df: pd.DataFrame) -> list[dict]:
    # Convert empty cells to None so JSON can send them.
    clean = df.astype(object).where(pd.notnull(df), None)
    return clean.to_dict(orient="records")


def get_schema() -> str:
    # Column names, types, and sample values for text columns.
    # Sample values stop the AI from guessing spellings like "Delivered".
    conn = sqlite3.connect(DB_PATH)
    try:
        rows = conn.execute("PRAGMA table_info(data)").fetchall()
        if not rows:
            return ""
        lines = []
        for _, name, col_type, *_ in rows:
            line = f"{name} ({col_type})"
            if "TEXT" in (col_type or "").upper():
                values = [
                    r[0]
                    for r in conn.execute(
                        f'SELECT DISTINCT "{name}" FROM data '
                        f'WHERE "{name}" IS NOT NULL LIMIT 21'
                    ).fetchall()
                ]
                if 0 < len(values) <= 20:
                    line += f" values: {values}"
            lines.append(line)
    finally:
        conn.close()
    return "Table: data\nColumns:\n" + "\n".join(lines)