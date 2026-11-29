from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Dict, Any

from backend.app.database import get_db
from backend.app.models.email import Email
from backend.app.models.ticket import Ticket, TicketHistory
from backend.app.models.classification import Classification
from backend.app.models.assignment import Assignment
from backend.app.schemas.database_view import DatabaseViewResponse

router = APIRouter(prefix="/database", tags=["Database & Assignment View"])

from backend.app.services.auth_service import require_hosted_admin

@router.get("/records", response_model=DatabaseViewResponse, dependencies=[Depends(require_hosted_admin)])
def get_database_records(db: Session = Depends(get_db)):
    """
    Returns actual persisted backend records across all 5 core operational tables:
    1. Emails (Record ID, sender, recipient, subject, original body, timestamp, source, Gmail message ID)
    2. Tickets (Ticket ID, title, AI summary, department, category, priority, status, creation time)
    3. Classifications (Predicted department, classification outcome, timestamp)
    4. Assignments (Assignment ID, ticket ID, assigned staff email, department, assignment timestamp)
    5. History (Ingestion, classification, ticket creation, assignment, status changes, notes, replies)
    """
    emails = db.query(Email).order_by(Email.id.desc()).all()
    tickets = db.query(Ticket).order_by(Ticket.id.desc()).all()
    classifications = db.query(Classification).order_by(Classification.id.desc()).all()
    assignments = db.query(Assignment).order_by(Assignment.id.desc()).all()
    history = db.query(TicketHistory).order_by(TicketHistory.id.desc()).all()

    return {
        "emails": emails,
        "tickets": tickets,
        "classifications": classifications,
        "assignments": assignments,
        "history": history
    }

