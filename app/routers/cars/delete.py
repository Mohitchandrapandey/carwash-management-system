from fastapi import APIRouter, Depends, HTTPException
from app.database import SessionLocal
from app.models import Car
from app.auth import get_current_user

router = APIRouter()


@router.delete("/{car_id}")
def delete_car(
    car_id: int,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()

    try:
        user_id = current_user["id"]

        car = db.query(Car).filter(
            Car.id == car_id,
            Car.user_id == user_id
        ).first()

        if not car:
            raise HTTPException(
                status_code=404,
                detail="Car not found"
            )

        deleted_car = {
            "id": car.id,
            "brand": car.brand,
            "model": car.model,
            "number_plate": car.number_plate,
        }

        db.delete(car)
        db.commit()

        return {
            "message": "Car Deleted Successfully",
            "deleted_car": deleted_car
        }

    finally:
        db.close()