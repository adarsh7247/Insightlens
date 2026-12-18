import re
import sqlite3

import pandas as pd

DB_PATH = "insightlens.db"


def table_name(filename: str) -> str:
    # Turn a file name into a safe table name: orders.csv -> orders.
    name = filename.rsplit(".", 1)[0].lower()
    name = re.sub(r"[^a-z0-9_]", "_", name)
    return name or "data"


def save_dataframe(df: pd.DataFrame, table: str) -> None:
    # Save one uploaded CSV as its own table. Other tables stay.
    conn = sqlite3.connect(DB_PATH)
    df.to_sql(table, conn, if_exists="replace", index=False)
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
    # Every table with its columns, types, and sample values.
    # Sample values stop the AI from guessing spellings like "Delivered".
    conn = sqlite3.connect(DB_PATH)
    try:
        tables = [
            r[0]
            for r in conn.execute(
                "SELECT name FROM sqlite_master WHERE type='table' "
                "AND name NOT LIKE 'sqlite_%' ORDER BY name"
            ).fetchall()
        ]
        if not tables:
            return ""
        blocks = []
        for table in tables:
            rows = conn.execute(f'PRAGMA table_info("{table}")').fetchall()
            lines = []
            for _, name, col_type, *_ in rows:
                line = f"{name} ({col_type})"
                if "TEXT" in (col_type or "").upper():
                    values = [
                        r[0]
                        for r in conn.execute(
                            f'SELECT DISTINCT "{name}" FROM "{table}" '
                            f'WHERE "{name}" IS NOT NULL LIMIT 21'
                        ).fetchall()
                    ]
                    if 0 < len(values) <= 20:
                        line += f" values: {values}"
                lines.append(line)
            blocks.append(f"Table: {table}\nColumns:\n" + "\n".join(lines))
    finally:
        conn.close()
    return "\n\n".join(blocks)