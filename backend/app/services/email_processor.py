import asyncio
import logging
from typing import Dict, Any, Optional
from sqlalchemy.orm import Session
from sqlalchemy import func

from backend.app.models.email import Email
from backend.app.models.classification import Classification
from backend.app.models.ticket import Ticket, TicketHistory
from backend.app.models.sync_log import SyncLog
from backend.app.services.gmail_service import fetch_latest_unread_email
from backend.app.services.gemini_service import classify_and_summarize_email
from backend.app.services.assignment_service import validate_and_assign_ticket

logger = logging.getLogger(__name__)

# Mutex lock to prevent race conditions during simultaneous synchronization requests
sync_mutex = asyncio.Lock()

def generate_ticket_number(db: Session) -> str:
    """Generates sequential ticket identifier (e.g. TK-8943, TK-8944)."""
    max_id = db.query(func.max(Ticket.id)).scalar() or 0
    return f"TK-{8940 + max_id + 1}"

async def process_sync_last_email(db: Session) -> Dict[str, Any]:
    """
    Core Gmail-to-Ticket workflow triggered manually by staff clicking 'Sync Last Email'.
    Thread-safe and concurrency-safe via sync_mutex.
    Executes in a safe transactional manner with duplicate prevention.
    """
    async with sync_mutex:
        # Step 1: Gather existing processed message IDs to prevent duplicates
        existing_msg_ids = [row[0] for row in db.query(Email.message_id).all()]

        try:
            # Step 2: Fetch newest unprocessed email from Gmail inbox
            raw_email = fetch_latest_unread_email(existing_msg_ids)

            if not raw_email:
                log_entry = SyncLog(
                    sync_type="manual_last_email",
                    status="no_new_emails",
                    details="No new unprocessed emails found in the monitored Gmail inbox."
                )
                db.add(log_entry)
                db.commit()
                return {
                    "status": "no_new_emails",
                    "message": "No new unprocessed emails found in the monitored inbox.",
                    "timestamp": log_entry.timestamp
                }

            msg_id = raw_email["id"]

            # Double-check inside session in case of race condition
            duplicate_check = db.query(Email).filter(Email.message_id == msg_id).first()
            if duplicate_check:
                return {
                    "status": "duplicate_skipped",
                    "message": f"Email with Gmail Message ID '{msg_id}' has already been processed.",
                    "gmail_message_id": msg_id,
                    "timestamp": duplicate_check.created_at
                }

            # Step 3: Run AI classification and summarization (Gemini API with heuristic fallback)
            ai_result = await classify_and_summarize_email(
                raw_email["subject"],
                raw_email["body"]
            )

            # Step 4: Begin Database Transaction
            new_email = Email(
                message_id=msg_id,
                thread_id=raw_email.get("threadId", msg_id),
                sender=raw_email["sender"],
                recipient=raw_email["recipient"],
                subject=raw_email["subject"],
                body_text=raw_email["body"],
                body_html=raw_email.get("body_html", ""),
                timestamp=raw_email["timestamp"],
                source=raw_email.get("source", "Gmail API"),
                is_processed=True,
                is_ticket_eligible=not ai_result["is_unclassified"]
            )
            db.add(new_email)
            db.flush()  # Flush to acquire new_email.id

            # Save classification record
            classification = Classification(
                email_id=new_email.id,
                predicted_department=ai_result["department"],
                category=ai_result["category"],
                priority=ai_result["priority"],
                classification_outcome=ai_result["classification_outcome"],
                is_unclassified=ai_result["is_unclassified"],
                reasoning=ai_result.get("reasoning", ""),
                model_used=ai_result.get("model_used", "gemini-1.5-flash")
            )
            db.add(classification)
            db.flush()

            ticket = None
            assigned_staff = None

            # Step 5: If eligible for ticketing, create Ticket and execute staff assignment
            if not ai_result["is_unclassified"]:
                ticket_num = generate_ticket_number(db)
                ticket = Ticket(
                    ticket_number=ticket_num,
                    email_id=new_email.id,
                    title=new_email.subject,
                    summary=ai_result["summary"],
                    department=ai_result["department"],
                    category=ai_result["category"],
                    priority=ai_result["priority"],
                    status="Open"
                )
                db.add(ticket)
                db.flush()

                # Audit History 1: Ingestion
                h_ingest = TicketHistory(
                    ticket_id=ticket.id,
                    action_type="ingestion",
                    actor="Gmail Synchronizer",
                    details=f"Email ingested from {new_email.sender} via {new_email.source} (Message ID: {msg_id})"
                )
                db.add(h_ingest)

                # Audit History 2: Classification
                h_class = TicketHistory(
                    ticket_id=ticket.id,
                    action_type="classification",
                    actor=f"Gemini AI ({classification.model_used})",
                    details=f"Classified into '{ticket.department}'. Category: {ticket.category}."
                )
                db.add(h_class)

                # Step 6: Validate department membership & assign staff
                assigned_staff, _ = validate_and_assign_ticket(db, ticket, assigned_by="AI Auto-Dispatcher")

            # Log sync operation
            sync_log = SyncLog(
                sync_type="manual_last_email",
                status="success",
                gmail_message_id=msg_id,
                subject=new_email.subject,
                details=f"Processed email '{new_email.subject}'. Assigned: {assigned_staff.email if assigned_staff else 'Unassigned/Unclassified'}."
            )
            db.add(sync_log)

            # Commit all operations atomically
            db.commit()

            return {
                "status": "success",
                "message": f"Successfully processed email '{new_email.subject}'.",
                "ticket_id": ticket.id if ticket else None,
                "ticket_number": ticket.ticket_number if ticket else None,
                "email_id": new_email.id,
                "gmail_message_id": msg_id,
                "subject": new_email.subject,
                "sender": new_email.sender,
                "department": ai_result["department"],
                "category": ai_result["category"],
                "priority": ai_result["priority"],
                "is_unclassified": ai_result["is_unclassified"],
                "assigned_to": assigned_staff.email if assigned_staff else None,
                "timestamp": sync_log.timestamp
            }

        except Exception as e:
            db.rollback()
            logger.error(f"Error during manual email synchronization: {e}", exc_info=True)
            err_log = SyncLog(
                sync_type="manual_last_email",
                status="error",
                error=str(e),
                details="Synchronization aborted due to transaction error."
            )
            db.add(err_log)
            db.commit()
            return {
                "status": "error",
                "message": f"Synchronization failed: {str(e)}",
                "timestamp": err_log.timestamp
            }

