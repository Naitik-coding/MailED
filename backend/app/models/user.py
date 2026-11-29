from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from backend.app.database import Base

def utcnow():
    return datetime.now(timezone.utc)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    institute_id = Column(String(50), index=True, nullable=False)
    institution = Column(String(100), default="TIET", nullable=False)
    username = Column(String(100), unique=True, index=True, nullable=False)
    full_name = Column(String(150), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    department = Column(String(100), nullable=False)
    role = Column(String(50), default="staff", nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    assigned_tickets = relationship("Ticket", back_populates="assigned_staff")
    assignments = relationship("Assignment", back_populates="staff")
    notes = relationship("TicketNote", back_populates="staff")
    replies = relationship("TicketReply", back_populates="staff")

