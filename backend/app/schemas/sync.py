from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class SyncLastEmailResponse(BaseModel):
    status: str  # "success", "no_new_emails", "duplicate_skipped", "error"
    message: str
    ticket_id: Optional[int] = None
    ticket_number: Optional[str] = None
    email_id: Optional[int] = None
    gmail_message_id: Optional[str] = None
    subject: Optional[str] = None
    sender: Optional[str] = None
    department: Optional[str] = None
    category: Optional[str] = None
    priority: Optional[str] = None
    is_unclassified: Optional[bool] = None
    assigned_to: Optional[str] = None
    timestamp: datetime = datetime.utcnow()

class SyncStatusResponse(BaseModel):
    last_sync_timestamp: Optional[datetime] = None
    last_sync_status: Optional[str] = "idle"
    last_sync_message: Optional[str] = "No sync performed yet in this session."
    total_emails_synced: int = 0
    total_tickets_created: int = 0

