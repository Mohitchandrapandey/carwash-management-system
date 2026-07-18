from fastapi import APIRouter, Depends, HTTPException

from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Service
from app.schemas import ServiceCreate

router = APIRouter()

@router.post("/")
def add_service(
    service: ServiceCreate,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()
    try:
        new_service = Service(
            name=service.name,
            description=service.description,
            price=service.price,
            duration=service.duration,
        )
        db.add(new_service)
        db.commit()
        db.refresh(new_service)
        return {"message": "Service created successfully", "service_id": new_service.id}
    finally:
        db.close()
