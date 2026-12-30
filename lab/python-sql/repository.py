"""SQLite example: parameterized queries scoped by organization."""
import sqlite3
from pathlib import Path

def init_db(connection: sqlite3.Connection) -> None:
    connection.executescript(Path(__file__).with_name("schema.sql").read_text(encoding="utf-8"))

def list_products(connection: sqlite3.Connection, organization_id: str) -> list[tuple[str, str]]:
    if not isinstance(organization_id, str) or not organization_id.strip():
        raise ValueError("Organization context required")
    return connection.execute(
        "SELECT id, name FROM products WHERE organization_id = ? ORDER BY id",
        (organization_id,),
    ).fetchall()
