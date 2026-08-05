<div align="center">

# 🛒 AroBroMart

### Next-Generation E-Commerce Platform with Integrated CRM

<img src="./public/logo.png" width="150"/>

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite)
![NodeJS](https://img.shields.io/badge/Node.js-339933?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-black?logo=jsonwebtokens)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, full-stack e-commerce platform integrated with a powerful Customer Relationship Management (CRM) system — built with React, Node.js, Express, and MongoDB.

[Live Demo](#) • [Documentation](#-installation) • [API Reference](#-api-endpoints) • [Contributing](#-contributing)

</div>

---

## 📖 Table of Contents

1. [About the Project](#-about-the-project)
2. [Key Features](#-key-features)
3. [Tech Stack](#-tech-stack)
4. [System Architecture](#-system-architecture)
5. [Project Structure](#-project-structure)
6. [Getting Started](#-getting-started)
7. [Environment Variables](#-environment-variables)
8. [Available Scripts](#-available-scripts)
9. [API Endpoints](#-api-endpoints)
10. [User Roles & Permissions](#-user-roles--permissions)
11. [Database Design](#-database-design)
12. [Security](#-security)
13. [Screenshots](#-screenshots)
14. [Roadmap](#-roadmap--future-improvements)
15. [Contributing](#-contributing)
16. [Contributors](#-contributors)
17. [License](#-license)

---

## 📌 About the Project

**AroBroMart** is a full-stack e-commerce platform engineered to deliver a seamless online shopping experience for customers while equipping administrators with a complete CRM solution for managing customers, products, orders, support tickets, analytics, and day-to-day business operations.

Unlike a conventional online store, AroBroMart unifies several business-critical systems into a single ecosystem:

- 🛍️ **Online Shopping** — product discovery, cart, and checkout
- 📦 **Inventory Management** — real-time stock and catalog control
- 🤝 **Customer Relationship Management** — customer profiles and engagement tracking
- 📊 **Sales Analytics** — revenue and performance reporting
- 🎫 **Support Ticket System** — customer service and issue resolution
- 🔐 **Secure Authentication** — JWT-based identity management
- 👥 **Role-Based Access Control** — granular permission management

This makes AroBroMart suitable both as a production-ready storefront and as a reference architecture for teams building integrated commerce + CRM systems.

---

## 🚀 Key Features

### Customer Experience

- User registration and secure login
- JWT-based authentication with persistent sessions
- Product search with keyword and filter support
- Category-based browsing and filtering
- Detailed product pages with related product suggestions
- Shopping cart and wishlist management
- Streamlined checkout flow
- Order history and order tracking
- Editable customer profile and password management
- Ability to raise and track support tickets

### Admin Dashboard

- Centralized dashboard overview with key metrics
- Full product and category management (CRUD)
- Inventory tracking and stock control
- Customer account management
- Order lifecycle management
- Integrated CRM panel
- Revenue and sales analytics
- Support ticket management and resolution
- User and role management
- Activity monitoring

### CRM Capabilities

- Detailed customer profiles
- Purchase history per customer
- Customer support and ticket resolution workflows
- Customer behavior analytics
- Revenue reporting
- Customer segmentation for targeted engagement

### Security

- JWT-based authentication
- Password hashing (bcrypt)
- Protected and role-guarded API routes
- Role-based authorization
- Server-side token validation

### User Interface

- Fully responsive design across devices
- Dark mode support
- Toast notifications for user feedback
- Modern, data-rich dashboard
- Interactive charts for analytics
- Loading skeletons for perceived performance
- Error boundaries for graceful failure handling

---

## 🛠 Tech Stack

### Frontend

| Category | Technology |
|---|---|
| Framework | React |
| Build Tool | Vite |
| Routing | React Router |
| Data Fetching | React Query |
| State Management | Zustand |
| Styling | Tailwind CSS |
| HTTP Client | Axios |
| Forms | React Hook Form |
| Animation | Framer Motion |
| 3D Graphics | Three.js, React Three Fiber |

### Backend

| Category | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT (JSON Web Tokens) |
| Password Security | bcrypt |
| File Uploads | Multer |
| Cross-Origin Handling | CORS |
| Configuration | dotenv |

### Development Tools

- Git & GitHub for version control
- Visual Studio Code
- Postman for API testing
- ESLint for code linting
- Prettier for code formatting

---

## 🏗 System Architecture

```
                        Client
                          │
                    React + Vite
                          │
            React Query + Zustand (State/Cache)
                          │
                 REST API Calls (Axios)
                          │
                  Express.js Server
                          │
             Authentication Middleware (JWT)
                          │
                   MongoDB Database
```

The frontend communicates with the backend exclusively through a versioned REST API. Express middleware handles authentication, authorization, and request validation before any request reaches the business logic layer, ensuring a clean separation of concerns between presentation, application, and data layers.

---

## 📂 Project Structure

```
AroBroMart/
│
├── server/
│   ├── config/          # Database and third-party service configuration
│   ├── controllers/     # Request handlers / business logic
│   ├── middleware/      # Auth, validation, and error-handling middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── services/        # Reusable business/service logic
│   ├── uploads/         # Uploaded file storage
│   └── server.js        # Application entry point
│
├── src/
│   ├── assets/          # Static assets (images, fonts, icons)
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route-level page components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API service layer (Axios calls)
│   ├── layouts/         # Shared layout wrappers
│   ├── store/           # Zustand state stores
│   ├── routes/          # Frontend route definitions
│   ├── utils/           # Helper/utility functions
│   ├── App.jsx          # Root application component
│   └── main.jsx         # Frontend entry point
│
├── public/               # Publicly served static files
├── package.json
└── README.md
```

---

## ⚙ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- A running MongoDB instance (local or cloud, e.g., MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/AroBroMart.git
```

### 2. Move into the Project Directory

```bash
cd AroBroMart
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

---

## ▶ Running the Project

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
npm run dev
```

The frontend will typically run on `http://localhost:5173` (Vite default) and the backend on `http://localhost:5000`, unless configured otherwise.

---

## 🌍 Environment Variables

Create a `.env` file inside the `server/` directory with the following variables:

```env
# Server Configuration
PORT=5000

# Database
MONGO_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_jwt_secret_key

# Media Storage (Cloudinary)
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

> ⚠️ **Never commit your `.env` file to version control.** Ensure it is listed in `.gitignore`.

---

## 📜 Available Scripts

| Location | Command | Description |
|---|---|---|
| Root | `npm install` | Install frontend dependencies |
| Root | `npm run dev` | Start the frontend development server |
| Root | `npm run build` | Build the frontend for production |
| `server/` | `npm install` | Install backend dependencies |
| `server/` | `npm run dev` | Start the backend server with hot-reload |
| `server/` | `npm start` | Start the backend server in production mode |

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user and issue a JWT |
| GET | `/api/auth/profile` | Retrieve the authenticated user's profile |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a single product by ID |
| POST | `/api/products` | Create a new product (Admin only) |
| PUT | `/api/products/:id` | Update an existing product (Admin only) |
| DELETE | `/api/products/:id` | Delete a product (Admin only) |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders` | Retrieve orders |
| POST | `/api/orders` | Create a new order |
| PUT | `/api/orders/:id` | Update an order's status |
| DELETE | `/api/orders/:id` | Cancel/delete an order |

### CRM

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/customers` | Retrieve customer records |
| GET | `/api/tickets` | Retrieve support tickets |
| POST | `/api/tickets` | Create a new support ticket |
| PUT | `/api/tickets/:id` | Update a support ticket |
| DELETE | `/api/tickets/:id` | Delete a support ticket |

> All protected routes require a valid `Authorization: Bearer <token>` header.

---

## 👤 User Roles & Permissions

| Permission | Guest | Customer | Admin |
|---|:---:|:---:|:---:|
| Browse Products | ✅ | ✅ | ✅ |
| Search Products | ✅ | ✅ | ✅ |
| Manage Cart | ❌ | ✅ | ✅ |
| Checkout | ❌ | ✅ | ✅ |
| Manage Wishlist | ❌ | ✅ | ✅ |
| View Order History | ❌ | ✅ | ✅ |
| Manage Products | ❌ | ❌ | ✅ |
| Manage Orders | ❌ | ❌ | ✅ |
| Access CRM Dashboard | ❌ | ❌ | ✅ |
| View Analytics | ❌ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ✅ |

---

## 🗄 Database Design

AroBroMart uses MongoDB with the following core collections:

- **Users** — customer and admin account data
- **Products** — product catalog and metadata
- **Categories** — product categorization
- **Orders** — order records
- **OrderItems** — line items associated with each order
- **Cart** — active shopping cart data per user
- **Wishlist** — saved products per user
- **SupportTickets** — customer support requests and resolutions
- **Reviews** — product reviews and ratings
- **Payments** — payment transaction records

---

## 🔒 Security

AroBroMart follows standard security best practices for web applications:

- **JWT Authentication** — stateless, token-based session management
- **Password Encryption** — all passwords hashed with bcrypt before storage
- **Protected Routes** — sensitive endpoints require valid authentication
- **Role-Based Access Control (RBAC)** — enforces least-privilege access per user role
- **Input Validation** — server-side validation to prevent malformed or malicious data
- **Secure REST API** — CORS configuration and structured error handling to reduce attack surface

---

## 🖼 Screenshots

> _Add screenshots or GIFs of the storefront, product pages, and admin dashboard here to give visitors a quick visual overview of the application._

---

## 📈 Roadmap / Future Improvements

- [ ] AI-powered product recommendations
- [ ] Real-time chat support
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Multi-vendor marketplace support
- [ ] Email verification workflow
- [ ] Push notifications
- [ ] Progressive Web App (PWA) support
- [ ] Docker containerization
- [ ] Kubernetes deployment configuration
- [ ] Redis caching layer
- [ ] Elasticsearch-powered search

---

## 🤝 Contributing

Contributions are welcome and appreciated. To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature-name`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feature/your-feature-name`)
5. Open a Pull Request describing your changes

Please ensure your code follows the existing style conventions (ESLint/Prettier) before submitting.

---

## 👥 Contributors

**Aranna Saha**
Full Stack Developer
GitHub: [https://github.com/yourusername](https://github.com/yourusername)

---

## 📜 License

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

</div>

This project is licensed under the **MIT License** — one of the most permissive open-source licenses available.

**What this means for you:**

| You are free to... | As long as you... |
|---|---|
| ✅ Use this project commercially | 📌 Include the original copyright notice |
| ✅ Modify the source code | 📌 Include a copy of the MIT License |
| ✅ Distribute your own version | |
| ✅ Use it privately | |
| ✅ Sublicense it | |

> **In short:** Do almost anything you want with this code, just keep the license and copyright notice intact. The software is provided **"as is"**, without warranty of any kind.

<div align="center">

| 🆓 Free to Use | 🛠️ Free to Modify | 💼 Commercial Use | 🔁 Free to Distribute | 🔒 No Warranty |
|:---:|:---:|:---:|:---:|:---:|
| ✅ | ✅ | ✅ | ✅ | ⚠️ |

</div>

Copyright © 2026 **Aranna Saha**

See the full [LICENSE](./LICENSE) file for the complete legal text.

---

<div align="center">

Made with ❤️ using React, Node.js, Express, and MongoDB.

⭐ **If you found this project useful, please consider giving it a star!**

</div>
