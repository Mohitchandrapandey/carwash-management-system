from fastapi import APIRouter, Depends, HTTPException

from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Car
from app.schemas import CarCreate

router = APIRouter()


@router.post("/", summary="Add Car")
def add_car(
    car: CarCreate,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()

    try:
        # Check duplicate number plate
        existing = (
            db.query(Car)
            .filter(Car.number_plate == car.number_plate)
            .first()
        )

        if existing:
            raise HTTPException(
                status_code=400,
                detail="Car with this number plate already exists."
            )

        new_car = Car(
            user_id=current_user["id"],
            brand=car.brand,
            model=car.model,
            number_plate=car.number_plate,
            color=car.color,
        )

        db.add(new_car)
        db.commit()
        db.refresh(new_car)

        return {
            "message": "Car added successfully",
            "car": {
                "id": new_car.id,
                "brand": new_car.brand,
                "model": new_car.model,
                "number_plate": new_car.number_plate,
                "color": new_car.color,
            },
        }

    finally:
        db.close()