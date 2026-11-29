from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from backend.app.database import get_db
from backend.app.models.email import Email
from backend.app.models.classification import Classification
from backend.app.schemas.email import EmailResponse

router = APIRouter(prefix="/unclassified", tags=["Unclassified Correspondence"])

from backend.app.services.auth_service import require_hosted_admin

@router.get("", response_model=List[Dict[str, Any]], dependencies=[Depends(require_hosted_admin)])
def get_unclassified_emails(db: Session = Depends(get_db)):
    """
    Returns irrelevant, spam, and otherwise ineligible correspondence
    that were intentionally routed away from active support tickets.
    """
    records = db.query(Email, Classification).join(
        Classification, Email.id == Classification.email_id
    ).filter(
        (Email.is_ticket_eligible == False) | (Classification.is_unclassified == True)
    ).order_by(Email.id.desc()).all()

    result = []
    for email, classification in records:
        result.append({
            "email_id": email.id,
            "message_id": email.message_id,
            "sender": email.sender,
            "recipient": email.recipient,
            "subject": email.subject,
            "body_snippet": email.body_text[:200],
            "timestamp": email.timestamp,
            "predicted_department": classification.predicted_department,
            "category": classification.category,
            "classification_outcome": classification.classification_outcome,
            "reasoning": classification.reasoning
        })
    return result

