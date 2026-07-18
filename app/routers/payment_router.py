from datetime import datetime
from random import randint

from fastapi import APIRouter, Depends, HTTPException

from app.auth import get_current_user
from app.database import SessionLocal
from app.models import Booking, Payment, Service
from app.schemas import PaymentCreate, PaymentResponse

router = APIRouter(
    prefix="/payments",
    tags=["payments"]
)


@router.post("", response_model=PaymentResponse)
def create_payment(payment: PaymentCreate, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        booking = db.query(Booking).filter(
            Booking.id == payment.booking_id,
            Booking.user_id == current_user["id"]
        ).first()

        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")

        existing_payment = db.query(Payment).filter(Payment.booking_id == payment.booking_id).first()
        if existing_payment:
            raise HTTPException(status_code=400, detail="Payment already exists")

        if booking.status == "Cancelled":
            raise HTTPException(status_code=400, detail="Booking already Cancelled")

        service = db.query(Service).filter(Service.id == booking.service_id).first()
        if not service:
            raise HTTPException(status_code=404, detail="Service not found")

        new_payment = Payment(
            booking_id=payment.booking_id,
            amount=service.price,
            payment_method=payment.payment_method,
            transaction_id="",
            payment_status="Pending",
            payment_date=datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        )

        db.add(new_payment)
        db.commit()
        db.refresh(new_payment)

        return {
            "id": new_payment.id,
            "booking_id": new_payment.booking_id,
            "amount": new_payment.amount,
            "payment_method": new_payment.payment_method,
            "payment_status": new_payment.payment_status,
            "transaction_id": new_payment.transaction_id,
            "payment_date": new_payment.payment_date,
        }
    finally:
        db.close()


@router.get("", response_model=dict)
def get_payments(current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        bookings = db.query(Booking).filter(Booking.user_id == current_user["id"]).all()
        payment_list = []

        for booking in bookings:
            payment = db.query(Payment).filter(Payment.booking_id == booking.id).first()
            if payment:
                payment_list.append({
                    "payment_id": payment.id,
                    "booking_id": payment.booking_id,
                    "amount": payment.amount,
                    "payment_method": payment.payment_method,
                    "transaction_id": payment.transaction_id,
                    "payment_status": payment.payment_status,
                    "payment_date": payment.payment_date,
                })

        return {"payments": payment_list}
    finally:
        db.close()


@router.get("/{payment_id}", response_model=dict)
def get_payment(payment_id: int, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        payment = db.query(Payment).filter(Payment.id == payment_id).first()
        if not payment:
            raise HTTPException(status_code=404, detail="Payment not found")

        booking = db.query(Booking).filter(
            Booking.id == payment.booking_id,
            Booking.user_id == current_user["id"]
        ).first()

        if not booking:
            raise HTTPException(status_code=404, detail="Payment not found")

        return {
            "payment_id": payment.id,
            "booking_id": payment.booking_id,
            "amount": payment.amount,
            "payment_method": payment.payment_method,
            "transaction_id": payment.transaction_id,
            "payment_status": payment.payment_status,
            "payment_date": payment.payment_date,
        }
    finally:
        db.close()


@router.post("/pay/{booking_id}", response_model=dict)
def pay_booking(booking_id: int, current_user: dict = Depends(get_current_user)):
    db = SessionLocal()
    try:
        booking = db.query(Booking).filter(
            Booking.id == booking_id,
            Booking.user_id == current_user["id"]
        ).first()

        if not booking:
            raise HTTPException(status_code=404, detail="Booking not found")

        if booking.status == "Cancelled":
            raise HTTPException(status_code=400, detail="Booking already Cancelled")

        payment = db.query(Payment).filter(Payment.booking_id == booking_id).first()
        if payment and payment.payment_status == "Success":
            raise HTTPException(status_code=400, detail="Payment already Success")

        if not payment:
            raise HTTPException(status_code=404, detail="Payment not found")

        payment.payment_status = "Success"
        payment.transaction_id = f"TXN{randint(10000000, 99999999)}"
        booking.status = "Confirmed"

        db.commit()
        db.refresh(payment)
        db.refresh(booking)

        return {
            "payment_id": payment.id,
            "transaction_id": payment.transaction_id,
            "amount": payment.amount,
            "payment_method": payment.payment_method,
            "payment_status": payment.payment_status,
        }
    finally:
        db.close()
