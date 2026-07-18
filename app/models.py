from sqlalchemy import Column, Integer, String, ForeignKey
from app.database import Base
from sqlalchemy import ForeignKey


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    email = Column(String(100), unique=True)
    password = Column(String(255))
    role = Column(String(20), default="user")

class Car(Base):
    __tablename__ = "cars"

    id = Column(Integer, primary_key=True, index=True)
    brand = Column(String(100))
    model = Column(String(100))
    number_plate = Column(String(30), unique=True)
    color = Column(String(50))
    
    user_id = Column(Integer, ForeignKey("users.id"))

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))
    car_id = Column(Integer, ForeignKey("cars.id"))
    service_id = Column(Integer, ForeignKey("services.id"))

    booking_date = Column(String(20))
    booking_time = Column(String(20))

    status = Column(String(50), default="Pending")


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"))
    amount = Column(Integer)
    payment_method = Column(String(50))
    transaction_id = Column(String(100), default="")
    payment_status = Column(String(50), default="Pending")
    payment_date = Column(String(50))
    
class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    description = Column(String(255))
    price = Column(Integer)
    duration = Column(Integer)   # Minutes

