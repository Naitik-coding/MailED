import logging
from typing import Optional, Tuple
from sqlalchemy.orm import Session

from backend.app.config import settings
from backend.app.models.user import User
from backend.app.models.ticket import Ticket, TicketHistory
from backend.app.models.assignment import Assignment

logger = logging.getLogger(__name__)

def find_eligible_staff_for_department(db: Session, department: str) -> Optional[User]:
    """
    Finds an active staff member who strictly belongs to the target department.
    For 'Lost & Found', prioritizes the demo assignee: ajha_be24@thapar.edu.
    """
    if department == "Lost & Found":
        demo_staff = db.query(User).filter(
            User.email == settings.DEMO_STAFF_EMAIL,
            User.department == "Lost & Found",
            User.is_active == True
        ).first()
        if demo_staff:
            return demo_staff

    # Generic search for department staff
    staff = db.query(User).filter(
        User.department == department,
        User.is_active == True
    ).first()

    return staff

def validate_and_assign_ticket(
    db: Session,
    ticket: Ticket,
    assigned_by: str = "AI Auto-Dispatcher"
) -> Tuple[Optional[User], Optional[Assignment]]:
    """
    Validates department membership and assigns the ticket to eligible staff.
    Records the assignment in the assignments table and ticket history ledger.
    """
    staff = find_eligible_staff_for_department(db, ticket.department)

    if not staff:
        logger.warning(f"No active staff found for department '{ticket.department}'. Ticket #{ticket.ticket_number} remains in unassigned pool.")
        
        # Log unassigned state in history
        history_entry = TicketHistory(
            ticket_id=ticket.id,
            action_type="assignment",
            actor=assigned_by,
            details=f"No dedicated staff currently registered for {ticket.department}. Placed in departmental triage queue."
        )
        db.add(history_entry)
        return None, None

    # Enforce strict department validation
    if staff.department != ticket.department:
        raise ValueError(f"Staff member {staff.email} belongs to '{staff.department}', not ticket department '{ticket.department}'.")

    # Update ticket assignee
    ticket.assigned_staff_id = staff.id
    ticket.assigned_staff_email = staff.email

    # Create persistent assignment record
    assignment = Assignment(
        ticket_id=ticket.id,
        staff_id=staff.id,
        assigned_staff_email=staff.email,
        department=ticket.department,
        assigned_by=assigned_by
    )
    db.add(assignment)

    # Log in ticket audit trail
    history_entry = TicketHistory(
        ticket_id=ticket.id,
        action_type="assignment",
        actor=assigned_by,
        details=f"Assigned to {staff.full_name} ({staff.email}) in {staff.department} department."
    )
    db.add(history_entry)

    return staff, assignment

