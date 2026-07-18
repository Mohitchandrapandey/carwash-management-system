from fastapi import APIRouter
from app.database import SessionLocal
from app.models import Service

router = APIRouter()


@router.get("/")
def get_services():
    db = SessionLocal()

    try:
        services = db.query(Service).all()

        return {
            "count": len(services),
            "services": [
                {
                    "id": service.id,
                    "name": service.name,
                    "description": service.description,
                    "price": service.price,
                    "duration": service.duration,
                }
                for service in services
            ]
        }

    finally:
        db.close()