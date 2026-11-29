from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional

from backend.app.database import get_db
from backend.app.models.sync_log import SyncLog
from backend.app.models.email import Email
from backend.app.models.ticket import Ticket
from backend.app.models.user import User
from backend.app.schemas.sync import SyncLastEmailResponse, SyncStatusResponse
from backend.app.services.email_processor import process_sync_last_email
from backend.app.services.auth_service import require_hosted_admin

router = APIRouter(prefix="/sync", tags=["Gmail Synchronization"])

@router.post("/last-email", response_model=SyncLastEmailResponse)
async def sync_last_email(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_admin)
):
    """
    Manually triggers fetching, classifying, and ticketing the newest unprocessed email.
    Explicitly executed only upon manual button click by an Administrator.
    """
    if current_user and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Permission denied: Only Administrator accounts are authorized to trigger Gmail synchronization."
        )
    result = await process_sync_last_email(db)
    return result

@router.get("/status", response_model=SyncStatusResponse, dependencies=[Depends(require_hosted_admin)])
def get_sync_status(db: Session = Depends(get_db)):
    """Returns the most recent manual sync outcome, timestamp, and totals."""
    last_log = db.query(SyncLog).order_by(SyncLog.timestamp.desc()).first()
    total_emails = db.query(Email).count()
    total_tickets = db.query(Ticket).count()

    if not last_log:
        return {
            "last_sync_timestamp": None,
            "last_sync_status": "idle",
            "last_sync_message": "No manual sync performed yet.",
            "total_emails_synced": total_emails,
            "total_tickets_created": total_tickets
        }

    return {
        "last_sync_timestamp": last_log.timestamp,
        "last_sync_status": last_log.status,
        "last_sync_message": last_log.details or last_log.error or f"Sync status: {last_log.status}",
        "total_emails_synced": total_emails,
        "total_tickets_created": total_tickets
    }

