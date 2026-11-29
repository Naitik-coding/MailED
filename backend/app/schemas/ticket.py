from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from backend.app.schemas.email import EmailResponse
from backend.app.schemas.classification import ClassificationResponse

class TicketBase(BaseModel):
    title: str
    summary: str
    department: str
    category: str
    priority: str
    status: str = "Open"

class TicketUpdateStatus(BaseModel):
    status: str

class TicketNoteCreate(BaseModel):
    note: str

class TicketNoteResponse(BaseModel):
    id: int
    ticket_id: int
    staff_id: Optional[int] = None
    staff_name: str
    note: str
    created_at: datetime

    class Config:
        from_attributes = True

class TicketReplyCreate(BaseModel):
    body: str
    subject: Optional[str] = None
    recipient: Optional[str] = None
    approve_and_send: bool = True  # Explicit staff approval flag

class TicketReplyResponse(BaseModel):
    id: int
    ticket_id: int
    staff_id: Optional[int] = None
    staff_name: str
    recipient: str
    subject: str
    body: str
    status: str
    gmail_message_id: Optional[str] = None
    error_message: Optional[str] = None
    sent_at: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True

class TicketHistoryResponse(BaseModel):
    id: int
    ticket_id: int
    action_type: str
    actor: str
    details: str
    timestamp: datetime

    class Config:
        from_attributes = True

class AssignmentResponse(BaseModel):
    id: int
    ticket_id: int
    staff_id: Optional[int] = None
    assigned_staff_email: str
    department: str
    assigned_by: str
    timestamp: datetime

    class Config:
        from_attributes = True

class TicketResponse(TicketBase):
    id: int
    ticket_number: str
    email_id: int
    assigned_staff_id: Optional[int] = None
    assigned_staff_email: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class TicketDetailResponse(TicketResponse):
    email: EmailResponse
    notes: List[TicketNoteResponse] = []
    replies: List[TicketReplyResponse] = []
    history: List[TicketHistoryResponse] = []
    assignments: List[AssignmentResponse] = []

