# ShopHub — Full-Stack MERN E-Commerce

A complete, production-ready e-commerce web application built with the **MERN stack** (MongoDB, Express, React, Node.js).

---

## ✨ Features

### Customer Features
- 🔐 JWT-based user authentication (register / login / profile)
- 🛒 Shopping cart (backend-persisted per user)
- 🔍 Product search and category filtering
- 📄 Pagination for product listings
- ⭐ Product reviews and ratings
- 📦 Order placement, history, and tracking
- 💳 Multi-step checkout (Shipping → Payment → Review)
- 📱 Fully responsive design

### Admin Features
- 📊 Dashboard with analytics charts (revenue, order status)
- 📦 Full product CRUD (name, price, description, image upload, stock)
- 🛒 Order management with status updates
- 👥 User management (view, edit role, delete)

---

## 🛠 Tech Stack

| Layer       | Technology                         |
|-------------|-------------------------------------|
| Frontend    | React 18, React Router v6, Context API |
| Charts      | Recharts                            |
| HTTP Client | Axios                               |
| Backend     | Node.js, Express.js                 |
| Database    | MongoDB, Mongoose                   |
| Auth        | JWT (jsonwebtoken), bcryptjs        |
| File Upload | Multer                              |

---

## 📁 Project Structure

```
E-Commerce-Website/
├── backend/
│   ├── config/           # Database connection
│   ├── controllers/      # Route handlers
│   ├── middleware/        # Auth, admin, upload, error
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── uploads/          # Uploaded images
│   ├── seeder.js         # Sample data seeder
│   └── server.js         # Express app entry point
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── context/      # AuthContext, CartContext
│       ├── pages/        # Page components
│       │   └── admin/    # Admin dashboard pages
│       ├── services/     # Axios API calls
│       ├── App.jsx       # Routes
│       └── index.css     # Global styles
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_very_secure_secret_key_here
```

### 3. Seed Sample Data

```bash
cd backend
npm run seed
```

This creates sample products and two users:
| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@shophub.com      | admin123  |
| User  | john@example.com       | user123   |

### 4. Run the App

```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 3000)
cd frontend
npm start
```

Open **http://localhost:3000**

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description        | Auth |
|--------|----------------------|--------------------|------|
| POST   | /api/auth/register   | Register user      | -    |
| POST   | /api/auth/login      | Login user         | -    |
| GET    | /api/auth/profile    | Get profile        | ✓    |
| PUT    | /api/auth/profile    | Update profile     | ✓    |

### Products
| Method | Endpoint                    | Description          | Auth  |
|--------|-----------------------------|----------------------|-------|
| GET    | /api/products               | List (search/paginate) | -   |
| GET    | /api/products/:id           | Get product          | -     |
| GET    | /api/products/top           | Top rated            | -     |
| GET    | /api/products/categories    | All categories       | -     |
| POST   | /api/products               | Create product       | Admin |
| PUT    | /api/products/:id           | Update product       | Admin |
| DELETE | /api/products/:id           | Delete product       | Admin |
| POST   | /api/products/:id/reviews   | Add review           | User  |

### Cart
| Method | Endpoint           | Description      | Auth |
|--------|--------------------|------------------|------|
| GET    | /api/cart          | Get user's cart  | ✓    |
| POST   | /api/cart          | Add / update item| ✓    |
| DELETE | /api/cart          | Clear cart       | ✓    |
| DELETE | /api/cart/:prodId  | Remove item      | ✓    |

### Orders
| Method | Endpoint                 | Description          | Auth  |
|--------|--------------------------|----------------------|-------|
| POST   | /api/orders              | Create order         | User  |
| GET    | /api/orders/myorders     | User's orders        | User  |
| GET    | /api/orders/:id          | Get order            | User  |
| PUT    | /api/orders/:id/pay      | Mark paid            | User  |
| PUT    | /api/orders/:id/deliver  | Mark delivered       | Admin |

### Admin
| Method | Endpoint                       | Description          |
|--------|--------------------------------|----------------------|
| GET    | /api/admin/dashboard           | Analytics stats      |
| GET    | /api/admin/users               | All users            |
| GET/PUT/DELETE | /api/admin/users/:id  | Manage user          |
| GET    | /api/admin/orders              | All orders           |
| PUT    | /api/admin/orders/:id/status   | Update order status  |

---

## 🗄 Database Models

- **User** — name, email, password (hashed), role
- **Product** — name, price, description, category, image, stock, brand, reviews, rating
- **Order** — user, orderItems, shippingAddress, paymentMethod, prices, status
- **Cart** — user, items, totalPrice
