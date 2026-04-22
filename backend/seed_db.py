import uuid
import random
from datetime import datetime, timedelta
from database import SessionLocal, engine
from models import Base, User, Role, Case, Hearing, Client, Document
from auth import get_password_hash

Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()
    
    if db.query(User).count() > 5:
        print("Database already has records.")
        return
        
    roles = ["Admin", "Lawyer", "Clerk", "Judge", "Client"]
    role_objs = {}
    for r in roles:
        role = db.query(Role).filter_by(name=r).first()
        if not role:
            role = Role(name=r)
            db.add(role)
            db.commit()
            db.refresh(role)
        role_objs[r] = role

    pw = get_password_hash("password123")
    
    admin = User(name="System Admin", email="admin@ccms.com", password=pw, role_id=role_objs["Admin"].id)
    lawyer = User(name="Harvey Specter", email="lawyer@ccms.com", password=pw, role_id=role_objs["Lawyer"].id)
    clerk = User(name="Court Clerk", email="clerk@ccms.com", password=pw, role_id=role_objs["Clerk"].id)
    judge = User(name="Judge Judy", email="judge@ccms.com", password=pw, role_id=role_objs["Judge"].id)
    client = User(name="John Doe", email="client@ccms.com", password=pw, role_id=role_objs["Client"].id)
    
    db.add_all([admin, lawyer, clerk, judge, client])
    db.commit()

    # Create Clients with image URLs
    images = [
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256",
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256",
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256",
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"
    ]
    
    companies = ["Nexus Corp", "AeroTech Solutions", "Vanguard Industries", "Stellar Bio", "Apex Trading", "Nova Group", "Hyperion Systems", "Quantum Logic", "Meridian Trust", "Zenith Corp"]
    clients = []
    
    for i in range(12):
        c = Client(
            name=random.choice(companies) + f" {i}",
            contact_person=f"Contact {i}",
            active_cases=random.randint(1, 5),
            status=random.choice(["Active", "Pending"]),
            retention_risk=random.choice(["Low", "Medium", "High"]),
            avg_value=random.randint(5000, 100000),
            compliance_rate=f"{random.randint(85, 100)}%",
            image_url=random.choice(images)
        )
        clients.append(c)
        
    db.add_all(clients)
    db.commit()

    # Create Cases
    cases = []
    titles = ["Intellectual Property Infringement", "Breach of Contract", "Merger & Acquisition", "Employment Dispute", "Tax Liability Claim", "Patent Registration", "Property Foreclosure", "Class Action Defense", "Regulatory Compliance", "Antitrust Violation"]
    for i in range(25):
        cases.append(Case(
            title=f"{random.choice(titles)} - Case {i}",
            description="Confidential legal matter requiring extensive review. Active discovery phase.",
            status=random.choice(["Open", "In Progress", "Closed", "Pending"]),
            lawyer_id=lawyer.id,
            judge_id=judge.id
        ))
        
    db.add_all(cases)
    db.commit()

    # Create Hearings
    hearings = []
    for c in cases[:10]:
        hearings.append(Hearing(
            case_id=c.id, 
            date=datetime.now() + timedelta(days=random.randint(-10, 30)), 
            courtroom=f"Room {random.randint(101, 505)}", 
            status=random.choice(["Scheduled", "Completed", "Postponed"])
        ))
    db.add_all(hearings)
    db.commit()
    
    # Create Documents
    docs = []
    for c in cases:
        for _ in range(random.randint(1, 4)):
            docs.append(Document(
                case_id=c.id,
                file_path=f"uploads/document_{random.randint(1000, 9999)}.pdf",
                uploaded_by=lawyer.id
            ))
    db.add_all(docs)
    db.commit()
    
    print("Database fully seeded successfully with rich fake data!")
    db.close()

if __name__ == "__main__":
    seed()
