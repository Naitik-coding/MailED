from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Dict, Any

from backend.app.config import settings
from backend.app.database import get_db
from backend.app.models.ticket import Ticket

router = APIRouter(prefix="/departments", tags=["Departments"])

from backend.app.services.auth_service import require_hosted_admin

@router.get("", response_model=List[Dict[str, Any]], dependencies=[Depends(require_hosted_admin)])
def get_departments(db: Session = Depends(get_db)):
    """Returns the list of 7 supported departments with active ticket counts."""
    counts = dict(
        db.query(Ticket.department, func.count(Ticket.id))
        .group_by(Ticket.department)
        .all()
    )

    dept_list = []
    for dept in settings.DEPARTMENTS:
        dept_list.append({
            "name": dept,
            "ticket_count": counts.get(dept, 0)
        })

    return dept_list

