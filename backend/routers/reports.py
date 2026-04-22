from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
import models

router = APIRouter(prefix="/reports", tags=["reports"])

@router.get("/")
def get_reports(db: Session = Depends(get_db)):
    total_cases = db.query(models.Case).count()
    total_users = db.query(models.User).count()
    total_documents = db.query(models.Document).count()
    total_hearings = db.query(models.Hearing).count()
    return {
        "metrics": {
            "total_cases": total_cases,
            "total_users": total_users,
            "total_documents": total_documents,
            "total_hearings": total_hearings
        }
    }
