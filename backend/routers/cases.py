from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID
from database import get_db
import models, schemas

router = APIRouter(prefix="/cases", tags=["cases"])

@router.get("/", response_model=List[schemas.CaseOut])
def read_cases(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    cases = db.query(models.Case).offset(skip).limit(limit).all()
    return cases

@router.post("/", response_model=schemas.CaseOut)
def create_case(case: schemas.CaseCreate, db: Session = Depends(get_db)):
    if not case.judge_id:
        judge_role = db.query(models.Role).filter(models.Role.name == "Judge").first()
        if judge_role:
            judges = db.query(models.User).filter(models.User.role_id == judge_role.id).all()
            if judges:
                import random
                case.judge_id = random.choice(judges).id

    db_case = models.Case(**case.dict())
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    # create audit log
    audit_log = models.AuditLog(action="CREATE", entity="CASE")
    db.add(audit_log)
    db.commit()
    return db_case

@router.get("/{case_id}", response_model=schemas.CaseOut)
def read_case(case_id: str, db: Session = Depends(get_db)):
    db_case = db.query(models.Case).filter(models.Case.id == case_id).first()
    if db_case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    return db_case

@router.delete("/{case_id}")
def delete_case(case_id: str, db: Session = Depends(get_db)):
    db_case = db.query(models.Case).filter(models.Case.id == case_id).first()
    if db_case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    db.delete(db_case)
    db.commit()
    return {"ok": True}
