from fastapi import APIRouter, Depends
from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Booking, Car, Service, User

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("")
def get_dashboard(current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    user_id = current_user["id"]

    try:
        user = db.query(User).filter(User.id == user_id).first()

        cars = db.query(Car).filter(Car.user_id == user_id).count()
        bookings = db.query(Booking).filter(Booking.user_id == user_id).count()
        pending = db.query(Booking).filter(
            Booking.user_id == user_id,
            Booking.status == "Pending"
        ).count()
        completed = db.query(Booking).filter(
            Booking.user_id == user_id,
            Booking.status == "Completed"
        ).count()
        cancelled = db.query(Booking).filter(
            Booking.user_id == user_id,
            Booking.status == "Cancelled"
        ).count()
        services = db.query(Service).count()

        return {
            "welcome": f"Welcome {user.name if user else 'User'}",
            "total_cars": cars,
            "total_bookings": bookings,
            "pending": pending,
            "completed": completed,
            "cancelled": cancelled,
            "available_services": services,
        }
    finally:
        db.close()
