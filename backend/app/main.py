import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models
from .auth import hash_password
from .database import Base, SessionLocal, engine
from .routers import auth, customers, orders, products

# Create tables on startup (simple approach — no migrations needed for this scope).
Base.metadata.create_all(bind=engine)


def seed_admin():
    """Create a default admin account if one doesn't exist yet."""
    email = os.getenv("ADMIN_EMAIL", "admin@example.com")
    password = os.getenv("ADMIN_PASSWORD", "admin123")

    db = SessionLocal()
    try:
        existing = (
            db.query(models.Customer).filter(models.Customer.email == email).first()
        )
        if not existing:
            admin = models.Customer(
                full_name="Administrator",
                email=email,
                phone=None,
                hashed_password=hash_password(password),
                role="admin",
            )
            db.add(admin)
            db.commit()
    finally:
        db.close()


seed_admin()

app = FastAPI(
    title="Inventory & Order Management System",
    description="Manage products, customers, orders, and inventory.",
    version="1.0.0",
)

# Allow the React frontend to call the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(products.router)
app.include_router(customers.router)
app.include_router(orders.router)


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "service": "inventory-order-management"}
