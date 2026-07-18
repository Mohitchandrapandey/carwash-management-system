from fastapi import APIRouter, HTTPException
from app.database import SessionLocal
from app.models import Service

router = APIRouter()


@router.get("/{service_id}")
def get_service(service_id: int):
    db = SessionLocal()

    try:
        service = db.query(Service).filter(
            Service.id == service_id
        ).first()

        if not service:
            raise HTTPException(
                status_code=404,
                detail="Service not found"
            )

        return {
            "id": service.id,
            "name": service.name,
            "description": service.description,
            "price": service.price,
            "duration": service.duration,
        }

    finally:
        db.close()