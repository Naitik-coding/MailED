from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserLogin(BaseModel):
    institute_id: str
    username: str
    password: str
    mail_access_code: str = ""

class UserRegister(BaseModel):
    institute_id: str
    institution: Optional[str] = "TIET"
    username: str
    password: str
    full_name: str
    email: str
    department: str

class UserResponse(BaseModel):
    id: int
    institute_id: str
    institution: str
    username: str
    full_name: str
    email: str
    department: str
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
