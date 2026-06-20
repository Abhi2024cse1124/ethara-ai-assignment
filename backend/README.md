# Inventory & Order Management — Backend (FastAPI)

Simple FastAPI backend for managing Products, Customers, Orders, and inventory,
backed by PostgreSQL. Runs fully via Docker.

## Run

From the project root (where `docker-compose.yml` lives):

```bash
docker compose up --build
```

- API: http://localhost:8000
- Interactive docs (Swagger): http://localhost:8000/docs

## Authentication & Roles

JWT-based auth with two roles:

- **customer** — self-registers, logs in, and places/views their own orders.
- **admin** — manages products and can view all customers/orders. A default
  admin is seeded on startup (`ADMIN_EMAIL` / `ADMIN_PASSWORD`, default
  `admin@example.com` / `admin123`).

Log in to get a token, then send it as `Authorization: Bearer <token>`.
In Swagger UI, click **Authorize** and enter the email + password.

| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| POST | `/auth/register` | public | Customer signup (`full_name`, `email`, `phone`, `password`) |
| POST | `/auth/login` | public | Returns a JWT (`username` = email) |

## API Endpoints

### Products — fields: `name`, `sku`, `price`, `quantity_in_stock`
| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| POST | `/products` | admin | Create a product (SKU must be unique) |
| GET | `/products` | public | List all products |
| GET | `/products/{id}` | public | Get one product |
| PUT | `/products/{id}` | admin | Update a product |
| DELETE | `/products/{id}` | admin | Delete a product |

### Customers — fields: `full_name`, `email`, `phone`
| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| GET | `/customers/me` | customer | Get your own profile |
| GET | `/customers` | admin | List all customers |
| GET | `/customers/{id}` | admin | Get one customer |
| DELETE | `/customers/{id}` | admin | Delete a customer |

### Orders — fields: `items[]`, auto `customer_id` + `total_amount`
| Method | Path | Auth | Description |
| ------ | ---- | ---- | ----------- |
| POST | `/orders` | customer | Place an order (checks stock, reduces it, computes total) |
| GET | `/orders` | customer/admin | List orders (own for customers, all for admin) |
| GET | `/orders/{id}` | owner/admin | Get one order |
| DELETE | `/orders/{id}` | owner/admin | Delete an order |

## Business Rules

- Product SKU is unique; customer email is unique.
- Product quantity can never be negative (validation + DB check constraint).
- Orders are rejected (HTTP 400) when inventory is insufficient.
- Creating an order automatically reduces product stock.
- `total_amount` is calculated by the backend from product prices.

## Example

```bash
# Log in as admin to manage products
ADMIN_TOKEN=$(curl -s -X POST http://localhost:8000/auth/login \
  -d 'username=admin@example.com&password=admin123' | python3 -c 'import sys,json;print(json.load(sys.stdin)["access_token"])')

# Admin creates a product
curl -X POST http://localhost:8000/products \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Widget","sku":"W-001","price":9.99,"quantity_in_stock":100}'

# Customer registers
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Jane Doe","email":"jane@example.com","phone":"555-1234","password":"secret123"}'

# Customer logs in
TOKEN=$(curl -s -X POST http://localhost:8000/auth/login \
  -d 'username=jane@example.com&password=secret123' | python3 -c 'import sys,json;print(json.load(sys.stdin)["access_token"])')

# Customer places an order (customer_id comes from the token)
curl -X POST http://localhost:8000/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"product_id":1,"quantity":2}]}'
```
