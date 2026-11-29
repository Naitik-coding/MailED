from datetime import datetime, timedelta, timezone
import hmac
from typing import Optional
import jwt
import bcrypt
from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from backend.app.config import settings
from backend.app.database import get_db
from backend.app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login", auto_error=False)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        # Truncate to 72 bytes max for bcrypt standard
        pw_bytes = plain_password.encode("utf-8")[:72]
        hash_bytes = hashed_password.encode("utf-8")
        return bcrypt.checkpw(pw_bytes, hash_bytes)
    except Exception:
        return False

def get_password_hash(password: str) -> str:
    pw_bytes = password.encode("utf-8")[:72]
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(pw_bytes, salt).decode("utf-8")

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt

def mail_access_claim(code: str) -> str:
    return hmac.new(settings.SECRET_KEY.encode(), code.encode(), "sha256").hexdigest()

def seed_demo_admin(db: Session) -> User:
    """Idempotently seed the official demo administrator account."""
    existing_user = db.query(User).filter(
        (User.username == settings.DEMO_ADMIN_USERNAME) |
        (User.email == settings.DEMO_ADMIN_EMAIL)
    ).first()

    if not existing_user:
        hashed = get_password_hash(settings.DEMO_ADMIN_PASSWORD)
        demo_admin = User(
            institute_id=settings.DEMO_ADMIN_INSTITUTE_ID,
            institution=settings.DEMO_ADMIN_INSTITUTION,
            username=settings.DEMO_ADMIN_USERNAME,
            full_name=settings.DEMO_ADMIN_FULL_NAME,
            email=settings.DEMO_ADMIN_EMAIL,
            department=settings.DEMO_ADMIN_DEPARTMENT,
            role=settings.DEMO_ADMIN_ROLE,
            hashed_password=hashed,
            is_active=True
        )
        db.add(demo_admin)
        db.commit()
        db.refresh(demo_admin)
        return demo_admin
    if existing_user.institute_id != settings.DEMO_ADMIN_INSTITUTE_ID:
        existing_user.institute_id = settings.DEMO_ADMIN_INSTITUTE_ID
        db.commit()
        db.refresh(existing_user)
    return existing_user

def seed_demo_staff(db: Session) -> User:
    """Idempotently seed the required demo staff account."""
    existing_user = db.query(User).filter(
        (User.username == settings.DEMO_STAFF_USERNAME) |
        (User.email == settings.DEMO_STAFF_EMAIL)
    ).first()

    if not existing_user:
        hashed = get_password_hash(settings.DEMO_STAFF_PASSWORD)
        demo_user = User(
            institute_id=settings.DEMO_STAFF_INSTITUTE_ID,
            institution=settings.DEMO_STAFF_INSTITUTION,
            username=settings.DEMO_STAFF_USERNAME,
            full_name=settings.DEMO_STAFF_FULL_NAME,
            email=settings.DEMO_STAFF_EMAIL,
            department=settings.DEMO_STAFF_DEPARTMENT,
            role=settings.DEMO_STAFF_ROLE,
            hashed_password=hashed,
            is_active=True
        )
        db.add(demo_user)
        db.commit()
        db.refresh(demo_user)
        return demo_user
    return existing_user

def get_current_user(token: Optional[str] = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> Optional[User]:
    if not token:
        return None
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            return None
        if settings.hosted_mail_requested and (
            len(settings.GMAIL_PORTAL_ACCESS_CODE) < 24
            or payload.get("mail_access") != mail_access_claim(settings.GMAIL_PORTAL_ACCESS_CODE)
        ):
            return None
    except Exception:
        return None
    
    user = db.query(User).filter(User.username == username).first()
    if user and (not user.is_active or not can_sign_in(user)):
        return None
    return user

def can_sign_in(user: User) -> bool:
    return not settings.hosted_mail_requested or user.username in {
        settings.DEMO_ADMIN_USERNAME, settings.DEMO_STAFF_USERNAME
    }

def require_hosted_user(user: Optional[User] = Depends(get_current_user)) -> Optional[User]:
    return require_current_user(user) if settings.hosted else user

def require_hosted_admin(user: Optional[User] = Depends(get_current_user)) -> Optional[User]:
    return require_admin_user(require_current_user(user)) if settings.hosted else user

def require_current_user(current_user: Optional[User] = Depends(get_current_user)) -> User:
    if not current_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please log in.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return current_user

def require_admin_user(current_user: User = Depends(require_current_user)) -> User:
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted. Administrator privileges required."
        )
    return current_user
