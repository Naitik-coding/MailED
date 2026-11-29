from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from backend.app.database import Base

def utcnow():
    return datetime.now(timezone.utc)

class Classification(Base):
    __tablename__ = "classifications"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    email_id = Column(Integer, ForeignKey("emails.id", ondelete="CASCADE"), unique=True, nullable=False)
    predicted_department = Column(String(100), nullable=False)
    category = Column(String(150), nullable=False)
    priority = Column(String(50), default="Medium", nullable=False)
    classification_outcome = Column(String(100), nullable=False)
    is_unclassified = Column(Boolean, default=False, nullable=False)
    reasoning = Column(Text, nullable=True)
    model_used = Column(String(100), default="gemini-1.5-flash", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    email = relationship("Email", back_populates="classification")

