from app.database import SessionLocal
from app.models import Car
from app.auth import get_current_user
from fastapi import APIRouter, Depends, HTTPException

router = APIRouter()

@router.get("/{car_id}")
def get_car(
    car_id: int,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()

    user_id = current_user["id"]

    try:
        car = db.query(Car).filter(
            Car.id == car_id,
            Car.user_id == user_id
        ).first()

        if not car:
            raise HTTPException(
                status_code=404,
                detail="Car not found"
            )

        return {
            "id": car.id,
            "brand": car.brand,
            "model": car.model,
            "number_plate": car.number_plate,
            "color": car.color
        }

    finally:
        db.close()