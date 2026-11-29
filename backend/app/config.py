import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "MailEd - Academic Operations & Email Ticketing SaaS"
    API_V1_STR: str = "/api/v1"
    
    # Database
    # Neon provides DATABASE_URL (pooled, for app queries) and DATABASE_URL_UNPOOLED (direct, for migrations)
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./backend/data/campusdesk.db")
    DATABASE_URL_UNPOOLED: str = os.getenv("DATABASE_URL_UNPOOLED", "")
    
    # JWT & Auth
    SECRET_KEY: str = os.getenv("SECRET_KEY", "campusdesk-super-secret-jwt-key-2026-production-ready")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours
    
    # Gemini AI
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
    
    # Gmail API
    GMAIL_CREDENTIALS_FILE: str = os.getenv("GMAIL_CREDENTIALS_FILE", "backend/credentials.json")
    GMAIL_TOKEN_FILE: str = os.getenv("GMAIL_TOKEN_FILE", "backend/token.json")
    GMAIL_CLIENT_ID: str = os.getenv("GMAIL_CLIENT_ID", "")
    GMAIL_CLIENT_SECRET: str = os.getenv("GMAIL_CLIENT_SECRET", "")
    GMAIL_REFRESH_TOKEN: str = os.getenv("GMAIL_REFRESH_TOKEN", "")
    GMAIL_USER_EMAIL: str = os.getenv("GMAIL_USER_EMAIL", "ajha_be24@thapar.edu")
    GMAIL_PORTAL_ACCESS_CODE: str = ""

    @property
    def hosted(self) -> bool:
        return bool(os.getenv("MAILED_FRONTEND_DIR"))

    @property
    def hosted_mail_requested(self) -> bool:
        return self.hosted and any((self.GMAIL_CLIENT_ID, self.GMAIL_CLIENT_SECRET, self.GMAIL_REFRESH_TOKEN))
    
    # Demo Staff Seed Info
    DEMO_STAFF_INSTITUTE_ID: str = "0001"
    DEMO_STAFF_INSTITUTION: str = "TIET"
    DEMO_STAFF_USERNAME: str = "Aayush_Jha"
    DEMO_STAFF_FULL_NAME: str = "Aayush Jha"
    DEMO_STAFF_EMAIL: str = "ajha_be24@thapar.edu"
    DEMO_STAFF_DEPARTMENT: str = "Lost & Found"
    DEMO_STAFF_PASSWORD: str = "123456"
    DEMO_STAFF_ROLE: str = "staff"

    # Demo Admin Seed Info
    DEMO_ADMIN_INSTITUTE_ID: str = "0001"
    DEMO_ADMIN_INSTITUTION: str = "TIET"
    DEMO_ADMIN_USERNAME: str = "Admin_TIET"
    DEMO_ADMIN_FULL_NAME: str = "Dean of Operations (Admin)"
    DEMO_ADMIN_EMAIL: str = "admin@thapar.edu"
    DEMO_ADMIN_DEPARTMENT: str = "Administration"
    DEMO_ADMIN_PASSWORD: str = "123456"
    DEMO_ADMIN_ROLE: str = "admin"

    # Supported Departments
    DEPARTMENTS: List[str] = [
        "Academic",
        "Hostel",
        "Maintenance",
        "Financial",
        "Lost & Found",
        "Portal",
        "Others"
    ]

    model_config = SettingsConfigDict(env_file=".env", extra="ignore", case_sensitive=False)

settings = Settings()

