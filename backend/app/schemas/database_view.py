from pydantic import BaseModel
from typing import List
from backend.app.schemas.email import EmailResponse
from backend.app.schemas.ticket import TicketResponse, TicketHistoryResponse, AssignmentResponse
from backend.app.schemas.classification import ClassificationResponse

class DatabaseViewResponse(BaseModel):
    emails: List[EmailResponse]
    tickets: List[TicketResponse]
    classifications: List[ClassificationResponse]
    assignments: List[AssignmentResponse]
    history: List[TicketHistoryResponse]

