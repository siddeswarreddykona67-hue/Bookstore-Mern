# BookStore — MERN Stack Book Shopping Platform

A full-stack online bookstore where **Users** browse and buy books, **Sellers** list
and fulfill orders, and **Admins** manage the whole platform. Built with
MongoDB, Express.js, React (Vite), and Node.js, following the MVC pattern.

## Live Demo
Check out the live application here: [BookStore MERN Platform](https://bookstore-mern-1-w9oi.onrender.com)

## Project structure
```
bookstore/
├── server/                # Express + MongoDB backend
│   ├── config/connect.js  # DB connection
│   ├── models/            # Mongoose schemas (Admin, Seller, Book, User, MyOrder)
│   ├── controllers/       # Business logic (Admin, Seller, User)
│   ├── routes/            # REST API routes
│   ├── middlewares/       # JWT auth + role guard, Multer file upload
│   ├── uploads/            # Uploaded book cover images
│   └── server.js           # App entry point
└── client/                # React (Vite) frontend
    └── src/
        ├── Components/     # Home.jsx, Footer.jsx (shared landing page)
        ├── User/           # Signup, Login, Uhome, Products, MyOrders, ...
        ├── Seller/         # Ssignup, Slogin, Shome, MyProducts, Addbook, Orders
        ├── Admin/          # Asignup, Alogin, Ahome, Users, Seller, items
        ├── api.js          # Axios instance + auth helpers
        └── App.jsx         # Route definitions
```

## Getting started

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET as needed
npm run dev                # starts on http://localhost:8000
```

Requires a running MongoDB instance (local `mongod` or a MongoDB Atlas URI).

### 2. Frontend

```bash
cd client
npm install
npm run dev                # starts on http://localhost:5173
```

The Vite dev server proxies `/api` and `/uploads` requests to `http://localhost:8000`,
so both servers should be running at the same time during development.

## Roles & flows

- **User** — register/login → browse & search books by title/author/genre →
  place an order with a delivery address → track orders in "My Orders".
- **Seller** — register/login → add books (with cover image) → view "My Products" →
  manage incoming orders and update delivery status.
- **Admin** — register/login → view dashboard stats (users, vendors, items, orders) →
  manage users (edit/delete/view their orders), sellers, and the full book catalog.

## API overview

All endpoints are prefixed with `/api`.

| Role   | Method & Path                          | Description                       |
|--------|-----------------------------------------|------------------------------------|
| Public | `POST /user/signup`, `/user/login`      | User auth                          |
| Public | `POST /seller/signup`, `/seller/login`  | Seller auth                        |
| Public | `POST /admin/signup`, `/admin/login`    | Admin auth                         |
| Public | `GET /user/books`                       | Browse/search/filter books         |
| User   | `POST /user/orders`, `GET /user/orders` | Place order / order history        |
| Seller | `POST /seller/books` (multipart)        | Add a book with cover image        |
| Seller | `GET/DELETE /seller/books/:id`          | Manage own books                   |
| Seller | `GET /seller/orders`, `PUT .../status`  | View & update order status         |
| Admin  | `GET /admin/dashboard`                  | Aggregate stats                    |
| Admin  | `GET/PUT/DELETE /admin/users/:id`       | Manage users                       |
| Admin  | `GET/DELETE /admin/sellers/:id`         | Manage sellers                     |
| Admin  | `GET/DELETE /admin/books/:id`           | Manage catalog                     |

All protected routes require an `Authorization: Bearer <token>` header, obtained
from the corresponding login/signup endpoint.

## Notes

- Passwords are hashed with `bcryptjs`; sessions are stateless JWTs (`jsonwebtoken`).
- Book cover images are uploaded via `multer` and served statically from `/uploads`.
- This is a scaffold generated from the project's architecture docs, ER design,
  and UI mockups — review validation, error handling, and add automated tests
  before shipping to production.
