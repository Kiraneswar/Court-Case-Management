from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, users, cases, documents, hearings, reports, audit, clients
import models
from database import engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Court Case Management System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(cases.router)
app.include_router(documents.router)
app.include_router(hearings.router)
app.include_router(reports.router)
app.include_router(audit.router)
app.include_router(clients.router)

@app.get("/")
def read_root():
    return {"message": "CCMS API is running"}
