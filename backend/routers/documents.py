from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from sqlalchemy.orm import Session
from uuid import UUID
from database import get_db
import models, os

router = APIRouter(prefix="/documents", tags=["documents"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
def upload_document(case_id: str, file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as f:
        f.write(file.file.read())
    
    doc = models.Document(case_id=case_id, file_path=file_path)
    db.add(doc)
    
    # Audit log
    audit_log = models.AuditLog(action="UPLOAD", entity="DOCUMENT")
    db.add(audit_log)

    db.commit()
    return {"filename": file.filename, "case_id": case_id}

@router.get("/")
def list_documents(db: Session = Depends(get_db)):
    return db.query(models.Document).all()

@router.get("/{doc_id}")
def get_document(doc_id: str, db: Session = Depends(get_db)):
    doc = db.query(models.Document).filter(models.Document.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"id": doc.id, "file_path": doc.file_path}
