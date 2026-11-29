import os
import base64
import email
from email.mime.text import MIMEText
from datetime import datetime, timezone
from typing import Optional, Dict, Any, List
import logging

from backend.app.config import settings

logger = logging.getLogger(__name__)

# Sandbox simulated inbox queue for demonstration & testing when real credentials are not supplied
SIMULATED_TEST_INBOX = [
    {
        "id": "gmail_msg_demo_lost_found_101",
        "threadId": "thread_demo_101",
        "sender": "Emily Watson <emily.watson@thapar.edu>",
        "recipient": settings.GMAIL_USER_EMAIL,
        "subject": "Lost Blue Dell Laptop Backpack in Central Library 2nd Floor",
        "body": "Hello Lost & Found team,\n\nI accidentally left my navy blue Dell backpack near Desk 14 in the Central Library 2nd floor silent study area around 4:30 PM today. It contains my TIET student identity card (Emily Watson) and spiral notebook for CHEM 210.\n\nPlease let me know if anyone turned it in.\n\nThank you,\nEmily Watson",
        "timestamp": datetime.now(timezone.utc)
    },
    {
        "id": "gmail_msg_demo_hostel_102",
        "threadId": "thread_demo_102",
        "sender": "Rohan Sharma <rohan.sharma@thapar.edu>",
        "recipient": settings.GMAIL_USER_EMAIL,
        "subject": "Hostel J Block Room 304 - Geyser not heating water",
        "body": "Respected Warden / Hostel Office,\n\nThe geyser in Room 304, Hostel J Block has stopped heating since yesterday morning. With morning temperatures dropping, please send an electrician or maintenance staff to inspect the heating element.\n\nRegards,\nRohan Sharma (Hostel J-304)",
        "timestamp": datetime.now(timezone.utc)
    },
    {
        "id": "gmail_msg_demo_academic_103",
        "threadId": "thread_demo_103",
        "sender": "Aman Verma <aman.verma@thapar.edu>",
        "recipient": settings.GMAIL_USER_EMAIL,
        "subject": "Formal Grade Appeal - Mid-Term Exam Question 3 Grading",
        "body": "Respected Dean of Academic Affairs,\n\nI am submitting a formal appeal regarding Question 3 in the Operating Systems mid-term paper. My scheduling algorithm derivation matched standard textbook proofs, but 4 marks were deducted.\n\nKindly review the paper.\n\nSincerely,\nAman Verma\nRoll #102103445",
        "timestamp": datetime.now(timezone.utc)
    },
    {
        "id": "gmail_msg_demo_spam_104",
        "threadId": "thread_demo_104",
        "sender": "Rewards Team <blast@crypto-bonus-global.xyz>",
        "recipient": settings.GMAIL_USER_EMAIL,
        "subject": "Congratulations! Claim your $500 Bitcoin voucher immediately",
        "body": "Click here to claim your cash bonus voucher! Unsubscribe from newsletter if you do not want free tokens.",
        "timestamp": datetime.now(timezone.utc)
    }
]

def get_gmail_credentials():
    """
    Attempts to load Google OAuth credentials from token.json, environment variables, or credentials.json.
    Returns credentials object if valid, else None.
    """
    if settings.hosted_mail_requested and (
        len(settings.DEMO_ADMIN_PASSWORD) < 16 or len(settings.DEMO_STAFF_PASSWORD) < 16
    ):
        return None

    try:
        from google.oauth2.credentials import Credentials
        from google.auth.transport.requests import Request

        token_path = settings.GMAIL_TOKEN_FILE
        if os.path.exists(token_path):
            creds = Credentials.from_authorized_user_file(token_path, scopes=[
                'https://www.googleapis.com/auth/gmail.readonly',
                'https://www.googleapis.com/auth/gmail.send',
                'https://www.googleapis.com/auth/gmail.modify'
            ])
            if creds and creds.expired and creds.refresh_token:
                creds.refresh(Request())
            return creds
        
        # Check environment variables
        if settings.GMAIL_CLIENT_ID and settings.GMAIL_CLIENT_SECRET and settings.GMAIL_REFRESH_TOKEN:
            creds = Credentials(
                token=None,
                refresh_token=settings.GMAIL_REFRESH_TOKEN,
                token_uri="https://oauth2.googleapis.com/token",
                client_id=settings.GMAIL_CLIENT_ID,
                client_secret=settings.GMAIL_CLIENT_SECRET,
                scopes=[
                    'https://www.googleapis.com/auth/gmail.readonly',
                    'https://www.googleapis.com/auth/gmail.send',
                    'https://www.googleapis.com/auth/gmail.modify'
                ]
            )
            creds.refresh(Request())
            return creds

        return None
    except Exception as e:
        logger.warning(f"Could not load Gmail credentials: {e}")
        return None

def is_gmail_configured() -> bool:
    return get_gmail_credentials() is not None

def fetch_latest_unread_email(existing_message_ids: List[str]) -> Optional[Dict[str, Any]]:
    """
    Fetches the newest eligible unprocessed email from Gmail inbox.
    Uses real Gmail API if credentials exist; otherwise draws from the simulated sandbox inbox queue.
    Guarantees duplicate prevention by excluding existing_message_ids.
    """
    creds = get_gmail_credentials()

    if creds:
        try:
            from googleapiclient.discovery import build
            service = build('gmail', 'v1', credentials=creds)

            # Query newest messages in INBOX
            query = "in:inbox"
            results = service.users().messages().list(userId='me', q=query, maxResults=10).execute()
            messages = results.get('messages', [])

            for msg_meta in messages:
                msg_id = msg_meta['id']
                if msg_id in existing_message_ids:
                    continue  # Already processed in our database

                # Fetch full message payload
                msg_data = service.users().messages().get(userId='me', id=msg_id, format='full').execute()
                payload = msg_data.get('payload', {})
                headers = {h['name'].lower(): h['value'] for h in payload.get('headers', [])}

                subject = headers.get('subject', '(No Subject)')
                sender = headers.get('from', 'Unknown Sender')
                recipient = headers.get('to', settings.GMAIL_USER_EMAIL)
                date_str = headers.get('date', None)

                # Extract body
                body_text = ""
                body_html = ""
                if 'parts' in payload:
                    for part in payload['parts']:
                        mime = part.get('mimeType', '')
                        data = part.get('body', {}).get('data', '')
                        if data:
                            decoded = base64.urlsafe_b64decode(data.encode('ASCII')).decode('utf-8', errors='ignore')
                            if mime == 'text/plain' and not body_text:
                                body_text = decoded
                            elif mime == 'text/html' and not body_html:
                                body_html = decoded
                else:
                    data = payload.get('body', {}).get('data', '')
                    if data:
                        body_text = base64.urlsafe_b64decode(data.encode('ASCII')).decode('utf-8', errors='ignore')

                if not body_text:
                    body_text = body_html or subject

                return {
                    "id": msg_id,
                    "threadId": msg_data.get('threadId', msg_id),
                    "sender": sender,
                    "recipient": recipient,
                    "subject": subject,
                    "body": body_text,
                    "body_html": body_html,
                    "timestamp": datetime.now(timezone.utc),
                    "source": "Gmail API (Live Inbox)"
                }

            # If all messages in Gmail inbox were already processed
            return None

        except Exception as e:
            logger.error(f"Gmail API error while fetching messages: {e}")
            raise RuntimeError(f"Gmail API connection failed: {str(e)}")

    if settings.hosted_mail_requested:
        raise RuntimeError("Live Gmail could not connect. Check OAuth credentials and hosted account passwords.")

    # Fallback to simulated test inbox
    logger.info("Gmail credentials not active. Using sandbox test inbox queue.")
    for item in SIMULATED_TEST_INBOX:
        if item["id"] not in existing_message_ids:
            return {
                "id": item["id"],
                "threadId": item["threadId"],
                "sender": item["sender"],
                "recipient": item["recipient"],
                "subject": item["subject"],
                "body": item["body"],
                "body_html": f"<p>{item['body'].replace(chr(10), '<br>')}</p>",
                "timestamp": item["timestamp"],
                "source": "Sandbox Test Inbox (Monitored Address)"
            }

    # If all simulated messages are already in database
    return None

def send_approved_gmail_reply(
    to_email: str,
    subject: str,
    body_text: str,
    in_reply_to_message_id: Optional[str] = None
) -> Dict[str, Any]:
    """
    Dispatches staff-approved email reply through Gmail API.
    Records actual send delivery or failure status.
    Never claims sent if Gmail is unavailable.
    """
    creds = get_gmail_credentials()

    if not creds:
        # Cannot deliver via live Gmail because credentials are missing
        err_msg = "Gmail OAuth credentials not configured on backend. Outbound live delivery aborted."
        logger.warning(err_msg)
        return {
            "success": False,
            "status": "failed",
            "gmail_message_id": None,
            "error": err_msg
        }

    try:
        from googleapiclient.discovery import build
        service = build('gmail', 'v1', credentials=creds)

        message = MIMEText(body_text)
        message['to'] = to_email
        message['subject'] = subject if subject.startswith("Re:") else f"Re: {subject}"
        if in_reply_to_message_id:
            message['In-Reply-To'] = in_reply_to_message_id
            message['References'] = in_reply_to_message_id

        raw_msg = base64.urlsafe_b64encode(message.as_bytes()).decode()
        sent_response = service.users().messages().send(
            userId='me',
            body={'raw': raw_msg}
        ).execute()

        return {
            "success": True,
            "status": "sent",
            "gmail_message_id": sent_response.get('id'),
            "error": None
        }
    except Exception as e:
        logger.error(f"Failed to dispatch approved Gmail reply: {e}")
        return {
            "success": False,
            "status": "failed",
            "gmail_message_id": None,
            "error": str(e)
        }

