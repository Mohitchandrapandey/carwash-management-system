from fastapi import APIRouter, Depends, HTTPException
from app.schemas import BookingCreate, BookingUpdate
from app.database import SessionLocal
from app.auth import get_current_user
from app.models import Booking, Car, Service

router = APIRouter(prefix="/bookings", tags=["bookings"])
@router.post("/")
def add_booking(
    booking: BookingCreate,
    current_user: dict = Depends(get_current_user),
):
    db = SessionLocal()

    user_id = current_user["id"]

    try:
        # Check if car belongs to logged in user
        car = db.query(Car).filter(
            Car.id == booking.car_id,
            Car.user_id == user_id
        ).first()

        if not car:
            raise HTTPException(
                status_code=403,
                detail="You can book only your own car"
            )

        # Check if service exists
        service = db.query(Service).filter(
            Service.id == booking.service_id
        ).first()

        if not service:
            raise HTTPException(
                status_code=404,
                detail="Service not found"
            )

        # Check if slot already booked
        slot = db.query(Booking).filter(
            Booking.booking_date == booking.booking_date,
            Booking.booking_time == booking.booking_time
        ).first()

        if slot:
            raise HTTPException(
                status_code=409,
                detail="This slot is already booked"
            )

        # Create booking
        new_booking = Booking(
            user_id=user_id,
            car_id=booking.car_id,
            service_id=booking.service_id,
            booking_date=booking.booking_date,
            booking_time=booking.booking_time,
            status="Pending"
        )

        db.add(new_booking)
        db.commit()
        db.refresh(new_booking)

        return {
            "message": "Booking Created Successfully",
            "booking_id": new_booking.id,
            "car": f"{car.brand} {car.model}",
            "service": service.name,
            "price": service.price,
            "booking_date": new_booking.booking_date,
            "booking_time": new_booking.booking_time,
            "status": new_booking.status
        }

    finally:
        db.close()

@router.get("/")
def get_bookings(current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        user_id = current_user["id"]

        bookings = db.query(Booking).filter(
            Booking.user_id == user_id
        ).all()

        result = []

        for b in bookings:
            car = db.query(Car).filter(
                Car.id == b.car_id
            ).first()

            service = db.query(Service).filter(
                Service.id == b.service_id
            ).first()

            result.append(
                {
                    "booking_id": b.id,
                    "car": f"{car.brand} {car.model}",
                    "number_plate": car.number_plate,
                    "service": service.name,
                    "price": service.price,
                    "duration": service.duration,
                    "booking_date": b.booking_date,
                    "booking_time": b.booking_time,
                    "status": b.status
                }
            )

        return {"bookings": result}
    finally:
        db.close()

@router.get("/{booking_id}")
def get_booking(booking_id: int, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        user_id = current_user["id"]

        booking = db.query(Booking).filter(
            Booking.id == booking_id,
            Booking.user_id == user_id
        ).first()
        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")

        car = db.query(Car).filter(
            Car.id == booking.car_id
        ).first()

        service = db.query(Service).filter(
            Service.id == booking.service_id
        ).first()

        return {
            "booking_id": booking.id,
            "car": f"{car.brand} {car.model}",
            "number_plate": car.number_plate,
            "service": service.name,
            "price": service.price,
            "duration": service.duration,
            "booking_date": booking.booking_date,
            "booking_time": booking.booking_time,
            "status": booking.status
        }
    finally:
        db.close()

@router.put("/{booking_id}")
def update_booking(booking_id: int, booking: BookingUpdate, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        user_id = current_user["id"]

        existing = db.query(Booking).filter(Booking.id == booking_id, Booking.user_id == user_id).first()
        if not existing:
            raise HTTPException(status_code=404, detail="Booking not found")

        if booking.service_id is not None:
            service = db.query(Service).filter(
                Service.id == booking.service_id
            ).first()

            if not service:
                raise HTTPException(
                    status_code=404,
                    detail="Service not found"
                )

        date = booking.booking_date if booking.booking_date else existing.booking_date
        time = booking.booking_time if booking.booking_time else existing.booking_time

        slot = db.query(Booking).filter(
            Booking.id != booking_id,
            Booking.booking_date == date,
            Booking.booking_time == time
        ).first()

        if slot:
            raise HTTPException(
                status_code=409,
                detail="This slot is already booked"
            )

        update_data = booking.dict(exclude_unset=True)

        for key, value in update_data.items():
            setattr(existing, key, value)

        db.commit()
        db.refresh(existing)

        return {
            "message": "Booking Updated Successfully",
            "booking_id": existing.id
        }
    finally:
        db.close()


@router.delete("/{booking_id}")
def delete_booking(booking_id: int, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        user_id = current_user["id"]

        existing = db.query(Booking).filter(Booking.id == booking_id, Booking.user_id == user_id).first()
        if not existing:
            raise HTTPException(status_code=404, detail="Booking not found")

        if existing.status == "Completed":
            raise HTTPException(
                status_code=400,
                detail="Completed booking cannot be deleted"
            )

        db.delete(existing)
        db.commit()

        return {
            "message": "Booking deleted successfully"
        }
    finally:
        db.close()

