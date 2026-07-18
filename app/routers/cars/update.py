from fastapi import APIRouter, Depends, HTTPException
from app.schemas import CarUpdate
from app.database import SessionLocal
from app.models import Car
from app.auth import get_current_user

router = APIRouter()


@router.put("/{car_id}")
def update_car(
    car_id: int,
    car: CarUpdate,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()

    try:
        user_id = current_user["id"]

        existing = db.query(Car).filter(
            Car.id == car_id,
            Car.user_id == user_id
        ).first()

        if not existing:
            raise HTTPException(
                status_code=404,
                detail="Car not found"
            )

        # Duplicate Number Plate Check
        duplicate = db.query(Car).filter(
            Car.number_plate == car.number_plate,
            Car.id != car_id
        ).first()

        if duplicate:
            raise HTTPException(
                status_code=400,
                detail="Number Plate already exists"
            )

        existing.brand = car.brand
        existing.model = car.model
        existing.number_plate = car.number_plate
        existing.color = car.color

        db.commit()
        db.refresh(existing)

        return {
            "message": "Car Updated Successfully",
            "car": {
                "id": existing.id,
                "brand": existing.brand,
                "model": existing.model,
                "number_plate": existing.number_plate,
                "color": existing.color
            }
        }

    finally:
        db.close()