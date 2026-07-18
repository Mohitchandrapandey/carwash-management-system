from fastapi import APIRouter, Depends
from app.database import SessionLocal
from app.models import Car
from app.auth import get_current_user

router = APIRouter()

@router.get("/")
def get_cars(current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        user_id = current_user["id"]
        cars = db.query(Car).filter(Car.user_id == user_id).all()
        return {"cars": [{"id": c.id, "brand": c.brand, "model": c.model, "number_plate": c.number_plate, "color": c.color} for c in cars]}
    finally:
        db.close()
