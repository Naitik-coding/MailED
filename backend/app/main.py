from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from backend.app.config import settings
from backend.app.database import engine, Base, SessionLocal
from backend.app.services.auth_service import seed_demo_staff, seed_demo_admin
from backend.app.routers import (
    auth,
    sync,
    tickets,
    database_view,
    unclassified,
    departments
)

def seed_initial_demo_records(db: Session):
    """Seed demo accounts without inserting sample email or ticket records."""
    seed_demo_staff(db)
    seed_demo_admin(db)
    db.commit()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: ensure tables exist and demo accounts are seeded
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_initial_demo_records(db)
    finally:
        db.close()
    yield
    # Shutdown

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Production-grade AI-powered email ticketing SaaS for university academic operations.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(sync.router, prefix=settings.API_V1_STR)
app.include_router(tickets.router, prefix=settings.API_V1_STR)
app.include_router(database_view.router, prefix=settings.API_V1_STR)
app.include_router(unclassified.router, prefix=settings.API_V1_STR)
app.include_router(departments.router, prefix=settings.API_V1_STR)

@app.get("/health", tags=["Health"])
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "database": "connected",
        "gemini_api": "active" if bool(settings.GEMINI_API_KEY) else "heuristic-fallback",
        "timestamp": datetime.now(timezone.utc)
    }

frontend_directory = os.getenv("MAILED_FRONTEND_DIR")

@app.get("/", tags=["Root"])
def root():
    if frontend_directory:
        return FileResponse(Path(frontend_directory) / "index.html")
    return {
        "message": f"Welcome to {settings.PROJECT_NAME}",
        "docs_url": "/docs",
        "api_v1": settings.API_V1_STR
    }

if frontend_directory:
    app.mount("/", StaticFiles(directory=frontend_directory), name="frontend")

