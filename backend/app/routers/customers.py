from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import models, schemas
from ..auth import get_current_user, require_admin
from ..database import get_db

router = APIRouter(prefix="/customers", tags=["Customers"])

# Note: customers are created via POST /auth/register (self-signup with a password).


@router.get("/me", response_model=schemas.CustomerOut)
def get_my_profile(current_user: models.Customer = Depends(get_current_user)):
    """Return the logged-in customer's own profile."""
    return current_user


@router.get("", response_model=list[schemas.CustomerOut])
def list_customers(
    db: Session = Depends(get_db),
    _admin: models.Customer = Depends(require_admin),
):
    return db.query(models.Customer).all()


@router.get("/{customer_id}", response_model=schemas.CustomerOut)
def get_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    _admin: models.Customer = Depends(require_admin),
):
    customer = db.get(models.Customer, customer_id)
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found."
        )
    return customer


@router.delete("/{customer_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_customer(
    customer_id: int,
    db: Session = Depends(get_db),
    _admin: models.Customer = Depends(require_admin),
):
    customer = db.get(models.Customer, customer_id)
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found."
        )
    db.delete(customer)
    db.commit()
    return None
