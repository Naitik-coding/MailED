from typing import List, Dict, Any
import hmac
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from backend.app.database import get_db
from backend.app.config import settings
from backend.app.models.user import User
from backend.app.models.ticket import Ticket
from backend.app.schemas.auth import UserLogin, UserRegister, UserResponse, Token
from backend.app.services.auth_service import (
    verify_password,
    can_sign_in,
    mail_access_claim,
    require_hosted_admin,
    get_password_hash,
    create_access_token,
    require_current_user,
    seed_demo_staff,
    seed_demo_admin
)

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/login", response_model=Token)
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate staff or admin member using Institute ID, username, and password.
    Returns JWT bearer token and user profile with role.
    """
    # Ensure demo accounts are seeded
    seed_demo_staff(db)
    seed_demo_admin(db)

    user = db.query(User).filter(
        User.username == credentials.username,
        User.institute_id == credentials.institute_id
    ).first()

    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Institute ID, username, or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active or not can_sign_in(user):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is deactivated."
        )

    claims = {"sub": user.username, "dept": user.department, "role": user.role}
    if settings.hosted_mail_requested:
        access_code = settings.GMAIL_PORTAL_ACCESS_CODE
        if len(access_code) < 24:
            raise HTTPException(status_code=503, detail="The hosted Gmail access code is not configured.")
        if not hmac.compare_digest(credentials.mail_access_code.encode(), access_code.encode()):
            raise HTTPException(status_code=401, detail="Enter the private Gmail access code to sign in.")
        claims["mail_access"] = mail_access_claim(access_code)
    access_token = create_access_token(data=claims)
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@router.post("/register", response_model=Token)
def register(user_in: UserRegister, db: Session = Depends(get_db)):
    """
    Register a standard staff account.
    Demo registration creates standard staff accounts without approval,
    but never grants administrator privileges automatically.
    """
    if settings.hosted_mail_requested:
        raise HTTPException(status_code=403, detail="Self-registration is disabled for the connected mailbox.")

    # Check if username or email already exists
    existing = db.query(User).filter(
        (User.username == user_in.username) | (User.email == user_in.email)
    ).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this username or email already exists."
        )

    hashed_pw = get_password_hash(user_in.password)
    new_user = User(
        institute_id=user_in.institute_id,
        institution=user_in.institution or "TIET",
        username=user_in.username,
        full_name=user_in.full_name,
        email=user_in.email,
        department=user_in.department,
        role="staff",  # Never grant admin automatically
        hashed_password=hashed_pw,
        is_active=True
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    access_token = create_access_token(data={"sub": new_user.username, "dept": new_user.department, "role": new_user.role})
    return {"access_token": access_token, "token_type": "bearer", "user": new_user}

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(require_current_user)):
    """Retrieve profile of the currently authenticated user."""
    return current_user

@router.get("/users", response_model=List[Dict[str, Any]], dependencies=[Depends(require_hosted_admin)])
def get_registered_users(db: Session = Depends(get_db)):
    """
    Retrieve registered staff and admin accounts for Staff Management view,
    including department, role, contact info, and assigned ticket counts.
    """
    users = db.query(User).order_by(User.id.asc()).all()
    result = []
    for u in users:
        ticket_count = db.query(func.count(Ticket.id)).filter(Ticket.assigned_staff_id == u.id).scalar() or 0
        result.append({
            "id": u.id,
            "institute_id": u.institute_id,
            "institution": u.institution,
            "username": u.username,
            "full_name": u.full_name,
            "email": u.email,
            "department": u.department,
            "role": u.role,
            "is_active": u.is_active,
            "created_at": u.created_at,
            "assigned_ticket_count": ticket_count
        })
    return result

@router.post("/seed-demo", response_model=Dict[str, Any], dependencies=[Depends(require_hosted_admin)])
def seed_demo(db: Session = Depends(get_db)):
    """Idempotently seed the official demo accounts (Staff and Admin)."""
    staff = seed_demo_staff(db)
    admin = seed_demo_admin(db)
    return {
        "status": "success",
        "staff": staff.username,
        "admin": admin.username
    }

