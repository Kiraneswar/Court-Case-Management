from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: str

class UserCreate(UserBase):
    password: str
    role_id: Optional[str] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    theme_preference: Optional[str] = None
    email_notifications: Optional[bool] = None

class RoleOut(BaseModel):
    id: str
    name: str
    class Config:
        from_attributes = True

class UserOut(UserBase):
    id: str
    role_id: Optional[str] = None
    role: Optional[RoleOut] = None
    theme_preference: str = "system"
    email_notifications: bool = True
    created_at: datetime
    class Config:
        from_attributes = True

class ClientBase(BaseModel):
    name: str
    contact_person: str
    active_cases: Optional[int] = 0
    status: Optional[str] = "Active"
    retention_risk: Optional[str] = "Low"
    avg_value: Optional[int] = 0
    compliance_rate: Optional[str] = "100%"
    image_url: Optional[str] = None

class ClientCreate(ClientBase):
    pass

class ClientOut(ClientBase):
    id: str
    created_at: datetime
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class CaseBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: Optional[str] = "Open"
    lawyer_id: Optional[str] = None
    judge_id: Optional[str] = None

class CaseCreate(CaseBase):
    pass

class CaseOut(CaseBase):
    id: str
    created_at: datetime
    class Config:
        from_attributes = True
