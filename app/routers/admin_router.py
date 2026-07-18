from fastapi import APIRouter, Depends, HTTPException
from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Booking, Car, Service, User, Payment
from app.schemas import AdminBookingStatusUpdate

router = APIRouter(
    prefix="/admin",
    tags=["admin"]
)


def verify_admin(current_user):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Access Denied")


@router.get("/dashboard")
def admin_dashboard(current_user: dict = Depends(get_current_user)):
    verify_admin(current_user)

    db = SessionLocal()
    try:
        total_users = db.query(User).count()
        total_cars = db.query(Car).count()
        total_services = db.query(Service).count()
        total_bookings = db.query(Booking).count()

        pending = db.query(Booking).filter(Booking.status == "Pending").count()
        confirmed = db.query(Booking).filter(Booking.status == "Confirmed").count()
        in_progress = db.query(Booking).filter(Booking.status == "In Progress").count()
        completed = db.query(Booking).filter(Booking.status == "Completed").count()
        cancelled = db.query(Booking).filter(Booking.status == "Cancelled").count()

        return {
            "total_users": total_users,
            "total_cars": total_cars,
            "total_services": total_services,
            "total_bookings": total_bookings,
            "pending": pending,
            "confirmed": confirmed,
            "in_progress": in_progress,
            "completed": completed,
            "cancelled": cancelled,
        }
    finally:
        db.close()


@router.get("/users")
def admin_users(current_user: dict = Depends(get_current_user)):
    verify_admin(current_user)

    db = SessionLocal()
    try:
        users = db.query(User).all()
        result = [
            {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role,
            }
            for user in users
        ]
        return {"count": len(result),
                  "users": result}
    finally:
        db.close()


@router.get("/bookings")
def admin_bookings(current_user: dict = Depends(get_current_user)):
    verify_admin(current_user)

    db = SessionLocal()
    try:
        bookings = db.query(Booking).all()
        result = []

        for booking in bookings:
            user = db.query(User).filter(User.id == booking.user_id).first()
            car = db.query(Car).filter(Car.id == booking.car_id).first()
            service = db.query(Service).filter(Service.id == booking.service_id).first()

            result.append(
                {
                    "booking_id": booking.id,
                    "user": user.name if user else None,
                    "car": f"{car.brand} {car.model}" if car else None,
                    "service": service.name if service else None,
                    "booking_date": booking.booking_date,
                    "booking_time": booking.booking_time,
                    "status": booking.status,
                }
            )

        return {"bookings": result}
    finally:
        db.close()


@router.put("/bookings/{booking_id}")
def update_booking_status(
    booking_id: int,
    payload: AdminBookingStatusUpdate,
    current_user: dict = Depends(get_current_user),
):
    verify_admin(current_user)

    allowed_statuses = [
        "Pending",
        "Confirmed",
        "In Progress",
        "Completed",
        "Cancelled",
    ]

    status = payload.status

    if status not in allowed_statuses:
        raise HTTPException(status_code=400, detail="Invalid Status")

    db = SessionLocal()
    try:
        booking = db.query(Booking).filter(Booking.id == booking_id).first()
        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")

        booking.status = status
        db.commit()
        db.refresh(booking)

        return {
            "message": "Booking status updated successfully",
            "booking_id": booking.id,
            "status": booking.status,
        }
    finally:
        db.close()


@router.get("/payments")
def admin_payments(current_user: dict = Depends(get_current_user)):
    verify_admin(current_user)

    db = SessionLocal()

    try:
        payments = db.query(Payment).all()

        result = []

        for payment in payments:

            booking = db.query(Booking).filter(
                Booking.id == payment.booking_id
            ).first()

            user = None

            if booking:
                user = db.query(User).filter(
                    User.id == booking.user_id
                ).first()

            result.append({
                "payment_id": payment.id,
                "user": user.name if user else None,
                "booking_id": payment.booking_id,
                "amount": payment.amount,
                "payment_method": payment.payment_method,
                "transaction_id": payment.transaction_id,
                "payment_status": payment.payment_status,
                "payment_date": payment.payment_date,
            })

        return {
            "payments": result
        }

    finally:
        db.close()  
