from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime
from backend.app.database import Base

def utcnow():
    return datetime.now(timezone.utc)

class SyncLog(Base):
    __tablename__ = "sync_logs"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    sync_type = Column(String(50), default="manual_last_email", nullable=False)
    status = Column(String(50), nullable=False)  # success, no_new_emails, duplicate, error
    gmail_message_id = Column(String(255), nullable=True)
    subject = Column(String(500), nullable=True)
    details = Column(Text, nullable=True)
    error = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=utcnow, nullable=False)

