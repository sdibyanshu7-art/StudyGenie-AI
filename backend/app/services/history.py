from ..models import StudyHistory
from sqlalchemy.orm import Session


def log_event(db: Session, user_id: int, event_type: str, note: str | None = None, reference_id: int | None = None):
    history = StudyHistory(user_id=user_id, event_type=event_type, note=note, reference_id=reference_id)
    db.add(history)
    db.commit()
    db.refresh(history)
    return history
