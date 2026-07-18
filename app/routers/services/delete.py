from fastapi import APIRouter, Depends, HTTPException
from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Service

router = APIRouter()


@router.delete("/{service_id}")
def delete_service(
    service_id: int,
    current_user: dict = Depends(get_current_user),
):
    # Only Admin
    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can delete services"
        )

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

        deleted_service = {
            "id": service.id,
            "name": service.name,
            "price": service.price,
        }

        db.delete(service)
        db.commit()

        return {
            "message": "Service Deleted Successfully",
            "service": deleted_service,
        }

    finally:
        db.close()