from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID
from pydantic import BaseModel
from datetime import datetime
from database import get_db
import models

class HearingBase(BaseModel):
    case_id: str
    date: datetime
    courtroom: str
    status: Optional[str] = "Scheduled"

class CaseSimple(BaseModel):
    id: str
    title: str
    class Config:
        from_attributes = True

class HearingOut(HearingBase):
    id: str
    case: Optional[CaseSimple] = None
    class Config:
        from_attributes = True

router = APIRouter(prefix="/hearings", tags=["hearings"])

@router.get("/", response_model=List[HearingOut])
def get_hearings(db: Session = Depends(get_db)):
    return db.query(models.Hearing).all()

@router.post("/", response_model=HearingOut)
def create_hearing(hearing: HearingBase, db: Session = Depends(get_db)):
    db_hearing = models.Hearing(**hearing.dict())
    db.add(db_hearing)
    
    audit_log = models.AuditLog(action="SCHEDULE", entity="HEARING")
    db.add(audit_log)
    
    db.commit()
    db.refresh(db_hearing)
    return db_hearing
