"""Remove stored AI confidence values and historical confidence text.

Revision ID: c9e18b6a8d41
Revises: ef2bf031af2e
"""
from typing import Sequence, Union
import re

from alembic import op
import sqlalchemy as sa


revision: str = "c9e18b6a8d41"
down_revision: Union[str, Sequence[str], None] = "ef2bf031af2e"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    connection = op.get_bind()
    if "ticket_history" in sa.inspect(connection).get_table_names():
        rows = connection.execute(sa.text("SELECT id, details FROM ticket_history")).mappings()
        for row in rows:
            details = re.sub(
                r"Classified into '([^']+)' with [0-9.]+% confidence\. Category:",
                r"Classified into '\1'. Category:",
                row["details"] or "",
                flags=re.IGNORECASE,
            )
            if details != row["details"]:
                connection.execute(
                    sa.text("UPDATE ticket_history SET details = :details WHERE id = :id"),
                    {"id": row["id"], "details": details},
                )

    inspector = sa.inspect(connection)
    for table in ("classifications", "tickets"):
        if table in inspector.get_table_names() and "confidence" in {
            column["name"] for column in inspector.get_columns(table)
        }:
            with op.batch_alter_table(table) as batch_op:
                batch_op.drop_column("confidence")


def downgrade() -> None:
    inspector = sa.inspect(op.get_bind())
    for table in ("classifications", "tickets"):
        if table in inspector.get_table_names() and "confidence" not in {
            column["name"] for column in inspector.get_columns(table)
        }:
            with op.batch_alter_table(table) as batch_op:
                batch_op.add_column(sa.Column("confidence", sa.Float(), nullable=False, server_default="0"))
    for table in ("classifications", "tickets"):
        if table in inspector.get_table_names() and "confidence" in {
            column["name"] for column in inspector.get_columns(table)
        }:
            with op.batch_alter_table(table) as batch_op:
                batch_op.alter_column("confidence", server_default=None)
