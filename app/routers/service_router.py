from fastapi import APIRouter
from app.routers.services import (
    post_service_router,
    get_services_router,
    get_service_router,
    put_service_router,
    delete_service_router,
)

router = APIRouter(
    prefix="/services",
    tags=["services"]
)

router.include_router(post_service_router, prefix="")
router.include_router(get_services_router, prefix="")
router.include_router(get_service_router, prefix="")
router.include_router(put_service_router, prefix="")
router.include_router(delete_service_router, prefix="")
