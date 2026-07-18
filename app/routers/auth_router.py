from fastapi import APIRouter, HTTPException, Depends, Request
from fastapi.security import OAuth2PasswordRequestForm
from app.schemas import UserRegister, UserLogin
from app.database import SessionLocal
from app.models import User
from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)

router = APIRouter(
    prefix="/auth",
    tags=["auth"]
)


@router.post("/register")
def register(user: UserRegister):
    db = SessionLocal()

    try:
        existing = db.query(User).filter(
            User.email == user.email
        ).first()

        if existing:
            raise HTTPException(
                status_code=400,
                detail="Email already registered"
            )

        new_user = User(
            name=user.name,
            email=user.email,
            password=hash_password(user.password),
            role="user"
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {
            "message": "User Registered Successfully",
            "user_id": new_user.id
        }

    finally:
        db.close()

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    db = SessionLocal()

    try:
        stored = db.query(User).filter(
            User.email == form_data.username
        ).first()

        if not stored:
            raise HTTPException(
                status_code=404,
                detail="User not found"
            )

        if not verify_password(form_data.password, stored.password):
            raise HTTPException(
                status_code=401,
                detail="Invalid password"
            )

        token = create_access_token(
            {
                "sub": stored.email,
                "user_id": stored.id,
                "role": stored.role,
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer",
        }

    finally:
        db.close()

@router.get("/profile")
def profile(
    current_user: dict = Depends(get_current_user)
):
    return {
        "message": "Profile Access Granted",
        "user": current_user
    }