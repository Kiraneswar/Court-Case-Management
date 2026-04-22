import uuid
import random
from datetime import datetime, timedelta
from database import SessionLocal
from models import Case, Hearing

def dump_hearings():
    db = SessionLocal()
    cases = db.query(Case).all()
    
    if not cases:
        print("No cases found. Please run seed_db.py first.")
        return
        
    print(f"Found {len(cases)} cases. Dumping some hearings...")
    
    # Clear existing hearings for a fresh start if user wants, 
    # but better just to add some.
    
    hearings_to_add = []
    rooms = ["Dept 14B - Family Law", "Room 302 - Civil", "Judge's Chambers", "Room 501", "Main Courtroom"]
    statuses = ["Scheduled", "Ongoing", "Pending"]
    
    for _ in range(5):
        c = random.choice(cases)
        h = Hearing(
            case_id=c.id,
            date=datetime.now() + timedelta(days=random.randint(1, 14), hours=random.randint(9, 17)),
            courtroom=random.choice(rooms),
            status=random.choice(statuses)
        )
        hearings_to_add.append(h)
        
    db.add_all(hearings_to_add)
    db.commit()
    print("Successfully dumped 5 new hearings into the database.")
    db.close()

if __name__ == "__main__":
    dump_hearings()
