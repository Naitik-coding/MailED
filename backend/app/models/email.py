from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from sqlalchemy.orm import relationship
from backend.app.database import Base

def utcnow():
    return datetime.now(timezone.utc)

class Email(Base):
    __tablename__ = "emails"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    message_id = Column(String(255), unique=True, index=True, nullable=False)
    thread_id = Column(String(255), index=True, nullable=True)
    sender = Column(String(255), index=True, nullable=False)
    recipient = Column(String(255), nullable=False)
    subject = Column(String(500), nullable=False)
    body_text = Column(Text, nullable=False)
    body_html = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=utcnow, nullable=False)
    source = Column(String(100), default="Gmail API", nullable=False)
    is_processed = Column(Boolean, default=False, nullable=False)
    is_ticket_eligible = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    classification = relationship("Classification", back_populates="email", uselist=False, cascade="all, delete-orphan")
    ticket = relationship("Ticket", back_populates="email", uselist=False, cascade="all, delete-orphan")

