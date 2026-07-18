from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine, ensure_schema
from app.models import User, Car, Booking, Service
from app.routers.auth_router import router as auth_router
from app.routers.car_router import router as car_router
from app.routers.booking_router import router as booking_router
from app.routers.service_router import router as service_router
from app.routers.dashboard_router import router as dashboard_router
from app.routers.admin_router import router as admin_router
from app.routers.payment_router import router as payment_router
from app.routers.admin_router import router as admin_router

print("MAIN FILE LOADED")

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(service_router)

app.include_router(auth_router)
app.include_router(car_router)
app.include_router(booking_router)
app.include_router(dashboard_router)
app.include_router(admin_router)
app.include_router(payment_router)

ensure_schema()
Base.metadata.create_all(bind=engine)