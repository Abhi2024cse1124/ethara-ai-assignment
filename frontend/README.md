# Inventory & Order Management — Frontend (React)

Modern SaaS-style dashboard built with **React + Vite**, Tailwind CSS, React Router,
Axios, React Hook Form, React Toastify, and Lucide icons. State is managed with the
Context API. Runs in Docker behind nginx.

## Run (with the full stack)

From the project root:

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

Sign in with the seeded admin (`admin@example.com` / `admin123`) or register a new customer.

## Run locally (dev)

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

The API base URL comes from `VITE_API_URL` (defaults to `http://localhost:8000`).

## Structure

```
src/
  components/  layout, ui, dashboard, products, customers, orders
  pages/       Dashboard, Products, Customers, Orders, CreateOrder, Login, Register, NotFound
  services/    api (axios instance) + product/customer/order/auth services
  context/     AuthContext, DataContext
  hooks/       useAuth, useData
  utils/       format, errors, constants
  routes/      AppRoutes, ProtectedRoute
```

## Notes on backend behavior

- **Auth**: products are admin-only to mutate; customer management and the full
  order list are admin-only. The UI adapts to the logged-in role.
- **Orders**: the backend associates a new order with the **signed-in account**
  (the customer comes from the JWT, not the request body). The Create Order screen
  notes this. To order as a specific customer, log in as that customer.
