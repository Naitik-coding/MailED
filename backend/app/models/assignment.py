from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from backend.app.database import Base

def utcnow():
    return datetime.now(timezone.utc)

class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    ticket_id = Column(Integer, ForeignKey("tickets.id", ondelete="CASCADE"), nullable=False, index=True)
    staff_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    assigned_staff_email = Column(String(150), nullable=False)
    department = Column(String(100), nullable=False)
    assigned_by = Column(String(100), default="AI Auto-Dispatcher", nullable=False)
    timestamp = Column(DateTime, default=utcnow, nullable=False)

    ticket = relationship("Ticket", back_populates="assignments")
    staff = relationship("User", back_populates="assignments")

