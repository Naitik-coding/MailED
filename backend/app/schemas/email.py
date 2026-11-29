from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class EmailBase(BaseModel):
    message_id: str
    thread_id: Optional[str] = None
    sender: str
    recipient: str
    subject: str
    body_text: str
    body_html: Optional[str] = None
    timestamp: datetime
    source: str = "Gmail API"

class EmailCreate(EmailBase):
    pass

class EmailResponse(EmailBase):
    id: int
    is_processed: bool
    is_ticket_eligible: bool
    created_at: datetime

    class Config:
        from_attributes = True

