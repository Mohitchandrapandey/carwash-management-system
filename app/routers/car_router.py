from fastapi import APIRouter
from app.routers.cars import (
    post_car_router,
    get_cars_router,
    get_car_router,
    put_car_router,
    delete_car_router,
)

from fastapi import Header
from app.auth import get_current_user

router = APIRouter(prefix="/cars", tags=["cars"])
router.include_router(post_car_router, prefix="")
router.include_router(get_cars_router, prefix="")
router.include_router(get_car_router, prefix="")
router.include_router(put_car_router, prefix="")
router.include_router(delete_car_router, prefix="")
