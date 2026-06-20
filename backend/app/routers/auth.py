from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from .. import auth, models, schemas
from ..database import get_db

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post(
    "/register", response_model=schemas.CustomerOut, status_code=status.HTTP_201_CREATED
)
def register(payload: schemas.CustomerCreate, db: Session = Depends(get_db)):
    """Self-service signup for customers."""
    if db.query(models.Customer).filter(models.Customer.email == payload.email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Customer with email '{payload.email}' already exists.",
        )

    customer = models.Customer(
        full_name=payload.full_name,
        email=payload.email,
        phone=payload.phone,
        hashed_password=auth.hash_password(payload.password),
        role="customer",
    )
    db.add(customer)
    db.commit()
    db.refresh(customer)
    return customer


@router.post("/login", response_model=schemas.Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    """Log in with email (as username) + password to receive a JWT."""
    user = (
        db.query(models.Customer)
        .filter(models.Customer.email == form_data.username)
        .first()
    )
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = auth.create_access_token(user)
    return schemas.Token(access_token=token)
