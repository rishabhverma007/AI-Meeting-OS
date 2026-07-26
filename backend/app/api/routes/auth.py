"""Authentication and user management API routes."""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from app.auth.jwt import create_access_token, hash_password, verify_password
from app.auth.middleware import get_current_user

router = APIRouter()


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class RegisterRequest(BaseModel):
    email: EmailStr
    name: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict


@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    """Authenticate user and return JWT token."""
    # In production, query database
    if request.email == "demo@meetingmind.ai" and request.password == "demo":
        token = create_access_token({
            "sub": "demo-user-id",
            "email": request.email,
            "role": "user",
        })
        return TokenResponse(
            access_token=token,
            user={"id": "demo-user-id", "email": request.email, "name": "Demo User"},
        )

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid email or password",
    )


@router.post("/register")
async def register(request: RegisterRequest):
    """Register a new user."""
    hashed_pw = hash_password(request.password)
    # In production, save to database
    token = create_access_token({
        "sub": "new-user-id",
        "email": request.email,
        "role": "user",
    })
    return {
        "message": "User created successfully",
        "access_token": token,
        "user": {"id": "new-user-id", "email": request.email, "name": request.name},
    }


@router.get("/me")
async def get_me(user: dict = Depends(get_current_user)):
    """Get the current authenticated user's profile."""
    return {
        "id": user.get("user_id"),
        "email": user.get("email"),
        "role": user.get("role"),
        "name": "Demo User",
    }


@router.post("/refresh")
async def refresh_token(user: dict = Depends(get_current_user)):
    """Refresh the access token."""
    token = create_access_token({
        "sub": user.get("user_id"),
        "email": user.get("email"),
        "role": user.get("role"),
    })
    return {"access_token": token, "token_type": "bearer"}
