# AroBroMart

> A full-stack e-commerce storefront with a role-based administrator CRM dashboard.

AroBroMart lets guests browse products, customers register and place orders, and administrators manage customers, inventory, orders, support tickets, and business metrics from a separate dashboard.

## Features

### Storefront

- Animated welcome screen with guest, customer, and admin entry paths
- Product catalog with search, category, price, and stock filters
- Interactive 3D product viewer with image-gallery fallback
- Customer authentication, cart, checkout, and personal order history
- bKash, Nagad, Rocket, card, and cash-on-delivery checkout forms
- Support-ticket form and responsive light/dark theme

### Administrator CRM

- Separate `/admin` route with role-based access control
- One-time first-admin setup (no hard-coded public admin password)
- Customer profiles and their purchase histories
- Order-status management and low-inventory alerts
- Inventory product creation, editing API, and deletion
- Support-ticket resolution and sales/order/user metrics

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, Vite, React Router, Tailwind CSS |
| UI & animation | Framer Motion, Lucide React |
| State & data | Zustand, TanStack React Query |
| 3D | Three.js, React Three Fiber, drei |
| Backend | Node.js, Express, CORS |
| Security | `crypto.scrypt` password hashes and signed Bearer tokens |
| Persistence | Local JSON database at `server/database.json` |

## Project structure

```text
AbrobroMart/
├── index.html
├── package.json                 # Root scripts and frontend dependencies
├── vite.config.js               # Vite and /api proxy configuration
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── server/
│   ├── index.js                 # Express API, auth, roles, orders, CRM routes
│   ├── data.js                  # Initial seed data
│   ├── database.json            # Persistent local data (created/updated at runtime)
│   └── package.json
└── src/
    ├── main.jsx                 # React + React Query bootstrap
    ├── App.jsx                  # Application routes and shared layout
    ├── index.css
    ├── assets/
    ├── components/
    │   ├── account/             # Login, sign-up, profile, order history
    │   ├── cart/                # Cart drawer and cart items
    │   ├── checkout/            # Address, payment, and order summary forms
    │   ├── home/                # Storefront landing-page sections
    │   ├── layout/              # Navigation, footer, mobile menu
    │   ├── product/             # Cards, gallery, detail panel, 3D viewer
    │   ├── support/             # Ticket and chat components
    │   └── ui/                  # Reusable buttons, badges, ratings, loaders
    ├── data/                    # Local catalog/category/testimonial fallback data
    ├── hooks/                   # Product fetching hooks
    ├── pages/
    │   ├── WelcomePage.jsx      # Guest/customer/admin animated entry screen
    │   ├── HomePage.jsx
    │   ├── ProductListPage.jsx
    │   ├── ProductDetailPage.jsx
    │   ├── CartPage.jsx
    │   ├── CheckoutPage.jsx
    │   ├── AccountPage.jsx      # Customer dashboard
    │   ├── AdminPage.jsx        # Admin login and first-time setup
    │   ├── CrmPage.jsx          # Administrator CRM dashboard
    │   └── SupportPage.jsx
    ├── store/                   # Zustand auth, cart, and UI stores
    ├── styles/                  # Theme tokens and global styles
    └── utils/                   # Currency, class-name, and WebGL helpers
```

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Install

```bash
git clone <your-repository-url>
cd AbrobroMart
npm install
```

### Run locally

Open two terminals in the project directory.

**Terminal 1 — Express API**

```powershell
npm.cmd run server
```

**Terminal 2 — React app**

```powershell
npm.cmd run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

> On Windows PowerShell, use `npm.cmd` if the `npm` PowerShell script is blocked by your execution policy.

## First administrator setup

1. Start the API server.
2. Open `http://localhost:5173/admin`.
3. Create the first administrator account with a password of at least 10 characters.
4. After that account exists, the setup screen closes permanently and `/admin` becomes an admin sign-in page.

The administrator account and all application data are stored in `server/database.json`. Do not commit this file if it contains real user or order data.

## Roles and access

| Role | Permissions |
| --- | --- |
| Guest | Browse products only |
| Customer | Register, sign in, manage cart, order, view own history, submit tickets |
| Administrator | Access CRM, customer profiles, all orders, inventory, tickets, and analytics |

## API overview

| Area | Selected endpoints |
| --- | --- |
| Authentication | `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/bootstrap-admin` |
| Catalog | `GET /api/products`, `GET /api/products/:id`, `GET /api/categories` |
| Customer orders | `GET /api/orders`, `POST /api/orders` |
| CRM | `/api/crm/customers`, `/api/crm/orders/:id`, `/api/crm/products`, `/api/crm/tickets`, `/api/crm/analytics` |
| Support | `POST /api/support/ticket` |

Protected endpoints require an `Authorization: Bearer <token>` header. The frontend receives the token after a successful login and sends it with customer/admin requests.

## Available scripts

```bash
npm run dev       # Start the Vite frontend
npm run server    # Start the Express API on port 5000
npm run dev:all   # Start frontend and backend together
npm run build     # Create a production frontend bundle
npm run preview   # Preview the production bundle
```

## Notes for production

This project uses a local JSON file as a simple persistence layer suitable for learning and demonstration. A production deployment should use a database, HTTPS, secure cookie-based sessions or refresh tokens, input rate-limiting, and real payment-provider integrations.

## License

Distributed under the [MIT License](LICENSE).
