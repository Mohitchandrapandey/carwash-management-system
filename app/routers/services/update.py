from fastapi import APIRouter, Depends, HTTPException
from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Service
from app.schemas import ServiceUpdate

router = APIRouter()


@router.put("/{service_id}")
def update_service(
    service_id: int,
    service: ServiceUpdate,
    current_user: dict = Depends(get_current_user),
):
    # Only Admin
    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can update services"
        )

    db = SessionLocal()

    try:
        existing = db.query(Service).filter(
            Service.id == service_id
        ).first()

        if not existing:
            raise HTTPException(
                status_code=404,
                detail="Service not found"
            )

        # Duplicate Name Check
        duplicate = db.query(Service).filter(
            Service.name == service.name,
            Service.id != service_id
        ).first()

        if duplicate:
            raise HTTPException(
                status_code=400,
                detail="Service already exists"
            )

        existing.name = service.name
        existing.description = service.description
        existing.price = service.price
        existing.duration = service.duration

        db.commit()
        db.refresh(existing)

        return {
            "message": "Service Updated Successfully",
            "service": {
                "id": existing.id,
                "name": existing.name,
                "description": existing.description,
                "price": existing.price,
                "duration": existing.duration,
            }
        }

    finally:
        db.close()