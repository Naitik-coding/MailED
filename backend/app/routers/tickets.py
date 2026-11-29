from datetime import datetime, timezone
from email.utils import parseaddr
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from backend.app.database import get_db
from backend.app.models.ticket import Ticket, TicketNote, TicketReply, TicketHistory
from backend.app.models.user import User
from backend.app.schemas.ticket import (
    TicketResponse,
    TicketDetailResponse,
    TicketUpdateStatus,
    TicketNoteCreate,
    TicketNoteResponse,
    TicketReplyCreate,
    TicketReplyResponse
)
from backend.app.services.auth_service import require_hosted_user
from backend.app.config import settings
from backend.app.services.gmail_service import send_approved_gmail_reply

router = APIRouter(prefix="/tickets", tags=["Tickets"])

def visible_tickets(db: Session, user: Optional[User]):
    query = db.query(Ticket)
    if settings.hosted and user and user.role != "admin":
        query = query.filter(Ticket.department == user.department)
    return query

@router.get("", response_model=List[TicketResponse])
def get_tickets(
    department: Optional[str] = Query(None, description="Filter by department"),
    status: Optional[str] = Query(None, description="Filter by status"),
    search: Optional[str] = Query(None, description="Search query"),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_user)
):
    """Retrieve all tickets with optional filtering by department, status, or search term."""
    query = visible_tickets(db, current_user)

    if department and department != "All Departments":
        query = query.filter(Ticket.department == department)

    if status:
        query = query.filter(Ticket.status == status)

    if search:
        search_fmt = f"%{search}%"
        query = query.filter(
            (Ticket.ticket_number.ilike(search_fmt)) |
            (Ticket.title.ilike(search_fmt)) |
            (Ticket.summary.ilike(search_fmt))
        )

    return query.order_by(Ticket.created_at.desc()).all()

@router.get("/{ticket_id}", response_model=TicketDetailResponse)
def get_ticket_detail(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_user),
):
    """Retrieve complete ticket detail including email thread, notes, replies, assignments, and audit trail."""
    ticket = visible_tickets(db, current_user).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail=f"Ticket #{ticket_id} not found.")
    return ticket

@router.patch("/{ticket_id}/status", response_model=TicketResponse)
def update_ticket_status(
    ticket_id: int,
    status_update: TicketUpdateStatus,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_user)
):
    """Update ticket workflow status and record the change in the ticket audit ledger."""
    ticket = visible_tickets(db, current_user).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail=f"Ticket #{ticket_id} not found.")

    old_status = ticket.status
    new_status = status_update.status
    ticket.status = new_status
    ticket.updated_at = datetime.now(timezone.utc)

    actor_name = current_user.full_name if current_user else "Authorized Staff"
    history_entry = TicketHistory(
        ticket_id=ticket.id,
        action_type="status_change",
        actor=actor_name,
        details=f"Status transitioned from '{old_status}' to '{new_status}'."
    )
    db.add(history_entry)
    db.commit()
    db.refresh(ticket)
    return ticket

@router.post("/{ticket_id}/notes", response_model=TicketNoteResponse)
def add_internal_note(
    ticket_id: int,
    note_in: TicketNoteCreate,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_user)
):
    """Add an internal staff note to the ticket dossier."""
    ticket = visible_tickets(db, current_user).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail=f"Ticket #{ticket_id} not found.")

    staff_id = current_user.id if current_user else None
    staff_name = current_user.full_name if current_user else "Operations Staff"

    note = TicketNote(
        ticket_id=ticket.id,
        staff_id=staff_id,
        staff_name=staff_name,
        note=note_in.note
    )
    db.add(note)

    history_entry = TicketHistory(
        ticket_id=ticket.id,
        action_type="note_added",
        actor=staff_name,
        details=f"Internal note added: {note_in.note[:100]}..."
    )
    db.add(history_entry)
    db.commit()
    db.refresh(note)
    return note

@router.post("/{ticket_id}/reply", response_model=TicketReplyResponse)
def send_ticket_reply(
    ticket_id: int,
    reply_in: TicketReplyCreate,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(require_hosted_user)
):
    """
    Staff-reviewed and staff-approved email response dispatch via Gmail API.
    Crucial Rule: AI-generated replies are NEVER dispatched automatically.
    Staff must explicitly approve and trigger this endpoint.
    Actual delivery status is recorded. Never claims sent if delivery fails.
    """
    if not reply_in.approve_and_send or not reply_in.body.strip():
        raise HTTPException(status_code=422, detail="A non-empty reply and explicit approval are required.")
    ticket = visible_tickets(db, current_user).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail=f"Ticket #{ticket_id} not found.")

    # Gmail's From header is commonly formatted as `Display Name <address>`;
    # pass only the parsed address to the Gmail API. Never send to UI/demo fallbacks.
    sender_address = parseaddr(ticket.email.sender or "")[1].strip()
    recipient = sender_address if settings.hosted else parseaddr(reply_in.recipient or sender_address)[1].strip()
    if not recipient or "@" not in recipient or recipient.lower() in {
        "student@thapar.edu", "emily.watson@thapar.edu"
    }:
        raise HTTPException(
            status_code=422,
            detail="This ticket has no verified sender email address. The reply was not sent."
        )
    subject = reply_in.subject or f"Re: {ticket.title}"
    staff_id = current_user.id if current_user else None
    staff_name = current_user.full_name if current_user else "Authorized Staff"

    # Dispatch outbound message via Gmail
    send_result = send_approved_gmail_reply(
        to_email=recipient,
        subject=subject,
        body_text=reply_in.body,
        in_reply_to_message_id=ticket.email.message_id
    )

    reply_record = TicketReply(
        ticket_id=ticket.id,
        staff_id=staff_id,
        staff_name=staff_name,
        recipient=recipient,
        subject=subject,
        body=reply_in.body,
        status=send_result["status"],
        gmail_message_id=send_result.get("gmail_message_id"),
        error_message=send_result.get("error"),
        sent_at=datetime.now(timezone.utc) if send_result["success"] else None
    )
    db.add(reply_record)

    # Record in ticket history
    if send_result["success"]:
        ticket.status = "Resolved"
        history_entry = TicketHistory(
            ticket_id=ticket.id,
            action_type="reply_sent",
            actor=staff_name,
            details=f"Official reply approved & sent to {recipient} via Gmail API (Message ID: {send_result.get('gmail_message_id')})."
        )
    else:
        history_entry = TicketHistory(
            ticket_id=ticket.id,
            action_type="reply_failed",
            actor=staff_name,
            details=f"Attempted to send reply to {recipient}, but delivery failed: {send_result.get('error')}."
        )

    db.add(history_entry)
    db.commit()
    db.refresh(reply_record)
    return reply_record

