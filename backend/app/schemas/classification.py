from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ClassificationResponse(BaseModel):
    id: int
    email_id: int
    predicted_department: str
    category: str
    priority: str
    classification_outcome: str
    is_unclassified: bool
    reasoning: Optional[str] = None
    model_used: str
    created_at: datetime

    class Config:
        from_attributes = True

