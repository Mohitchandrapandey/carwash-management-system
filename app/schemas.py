from pydantic import BaseModel
from typing import Optional

class UserRegister(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class CarCreate(BaseModel):
    brand: str
    model: str
    number_plate: str
    color: str

class CarUpdate(BaseModel):
    brand: Optional[str] = None
    model: Optional[str] = None
    number_plate: Optional[str] = None
    color: Optional[str] = None

class BookingCreate(BaseModel):
    car_id: int
    service_id: int
    booking_date: str
    booking_time: str


class BookingUpdate(BaseModel):
    service_id: Optional[int] = None
    booking_date: Optional[str] = None
    booking_time: Optional[str] = None
    status: Optional[str] = None

from typing import Optional

class ServiceCreate(BaseModel):
    name: str
    description: str
    price: int
    duration: int


class ServiceUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[int] = None
    duration: Optional[int] = None


class AdminBookingStatusUpdate(BaseModel):
    status: str


class PaymentCreate(BaseModel):
    booking_id: int
    payment_method: str


class PaymentUpdate(BaseModel):
    payment_method: Optional[str] = None
    payment_status: Optional[str] = None
    transaction_id: Optional[str] = None


class PaymentResponse(BaseModel):
    id: int
    booking_id: int
    amount: int
    payment_method: str
    transaction_id: str
    payment_status: str
    payment_date: str