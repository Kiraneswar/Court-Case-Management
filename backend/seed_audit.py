import random
from datetime import datetime, timedelta
from database import SessionLocal
from models import AuditLog, User

def seed_audit():
    db = SessionLocal()
    users = db.query(User).all()
    if not users:
        print("No users found.")
        return
        
    actions = ["CREATE", "UPDATE", "DELETE", "VIEW", "UPLOAD", "SCHEDULE", "LOGIN"]
    entities = ["CASE", "DOCUMENT", "HEARING", "USER PROFILE", "SYSTEM"]
    
    logs = []
    for _ in range(25):
        user = random.choice(users)
        action = random.choice(actions)
        entity = random.choice(entities)
        ts = datetime.utcnow() - timedelta(days=random.randint(0, 7), hours=random.randint(0, 23))
        
        log = AuditLog(user_id=user.id, action=action, entity=entity, timestamp=ts)
        logs.append(log)
        
    db.add_all(logs)
    db.commit()
    print("Added fake audit logs.")
    db.close()

if __name__ == "__main__":
    seed_audit()
