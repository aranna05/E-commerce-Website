<div align="center">

# 🚀 AroBroMart
### Multi-Tenant E-Commerce & CRM Microservices Platform

**An enterprise-grade, event-driven platform unifying customer-facing commerce, real-time logistics, multi-warehouse operations, CRM intelligence, and support ticketing — built on a decoupled Node.js microservices architecture.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database--per--Service-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![RabbitMQ](https://img.shields.io/badge/RabbitMQ-Event--Bus-FF6600?logo=rabbitmq&logoColor=white)](https://www.rabbitmq.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

[Live Demo](#) · [Documentation](#) · [Report a Bug](#) · [Request a Feature](#)

</div>

---

## 📚 Table of Contents

- [Overview](#-overview)
- [System Architecture](#-system-architecture-overview)
- [Core Features](#-core-features--technical-highlights)
- [User Roles & Access Control](#-user-roles--access-control-matrix)
- [Tech Stack](#-tech-stack--infrastructure)
- [Repository Structure](#-repository-structure)
- [Quick Start](#️-quick-start--local-setup)
- [Environment Variables](#-environment-variables)
- [Testing](#-testing)
- [Reliability & Fault Tolerance](#️-reliability--fault-tolerance-strategies)
- [Roadmap](#-roadmap--planned-integrations)
- [Contributing](#-contributing)
- [License](#-license)

---

## 📖 Overview

AroBroMart bridges the gap between customer-facing e-commerce operations, real-time logistics, multi-warehouse management, customer lifetime value tracking, and support ticketing — into a single, unified system. It's built for teams that need commerce and CRM to share the same source of truth instead of living in separate tools.

---

## 📐 System Architecture Overview

The system uses a **Database-per-Service** pattern to maintain strict decoupling between business domains. Services communicate synchronously via **REST / gRPC** through a centralized **API Gateway**, and asynchronously using **RabbitMQ** for event distribution.

```
                               ┌─────────────────────────────────────┐
                               │         REACT SPA FRONTEND           │
                               │  (Storefront, CRM & Support Hub)     │
                               └─────────────────────────────────────┘
                                                 │
                                        HTTPS / REST / WS
                                                 ▼
                               ┌─────────────────────────────────────┐
                               │        EXPRESS API GATEWAY           │
                               │  Rate Limiting │ Auth Proxy │ WAF    │
                               └─────────────────────────────────────┘
                                                 │
       ┌──────────────────┬──────────────────┬──────────────────┬──────────────────┐
       ▼                  ▼                  ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Auth Service │  │ CRM Service  │  │  Catalog &   │  │  Order &     │  │ Support Desk │
│ Express /    │  │ Express /    │  │  Inventory   │  │  Checkout    │  │ Service      │
│ PostgreSQL   │  │ PostgreSQL   │  │ Elastic / PG │  │ PostgreSQL   │  │ Socket.io    │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
       │                  │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┴──────────────────┘
                                                 │
                                          Pub / Sub Events
                                                 ▼
                               ┌─────────────────────────────────────┐
                               │      EVENT BUS BROKER (RabbitMQ)     │
                               └─────────────────────────────────────┘
                                                 │
                               ┌─────────────────┴─────────────────┐
                               ▼                                   ▼
               ┌───────────────────────────────┐   ┌───────────────────────────────┐
               │  Marketing & Campaign Service  │   │   Notification Service        │
               │  Express / BullMQ              │   │   Express / SendGrid / Twilio │
               └───────────────────────────────┘   └───────────────────────────────┘
```

> 💡 **Tip:** Swap the ASCII diagram above for an exported [Mermaid](https://mermaid.js.org/) or [Excalidraw](https://excalidraw.com/) image once the repo is public — GitHub renders Mermaid natively in Markdown and it reads far better on mobile.

---

## ✨ Core Features & Technical Highlights

### 🛒 1. Advanced Storefront & Customer Portal
- **Full-Text & Vector Search** — Elasticsearch / Meilisearch with auto-complete, typo tolerance, and multi-attribute filtering
- **AI Visual Similarity Search** — search products via uploaded images mapped through vector embeddings
- **Interactive 3D / AR Product Viewer** — WebGL / Three.js 360° visualization with WebAR support
- **Custom Bundle Studio** — drag-and-drop builder (e.g., build-your-own PC) with real-time price updates
- **Social Commerce & Group Buying** — shared cart links with automatic bulk-tier discounts on threshold

### 🔐 2. Enterprise Checkout & Concurrency Controls
- **Distributed Stock Locking** — Redis-backed locks to eliminate overselling during flash sales
- **Dynamic Tax & Shipping Engine** — real-time geo-located tax + courier rate integration (FedEx, DHL, local carriers)
- **Multi-Gateway Payment Orchestration** — tokenized checkout supporting **bKash**, **Nagad**, **Rocket**, **Bank/Debit/Credit Card**, and **Cash on Delivery (COD)**, PCI-DSS compliant
- **Split & Mixed Checkout** — combine store credit, gift cards, and card payments
- **Cart Abandonment Automation** — background jobs triggering time-sensitive recovery discounts

### 💼 3. Integrated CRM & Support Hub
- **360° Customer Intelligence** — real-time RFM (Recency, Frequency, Monetary), LTV, AOV, and risk scoring
- **Split-Screen Support Console** — agents manage tickets, live order history, and CRM actions (refunds, RMA) in one view
- **Internal Notes vs. Customer Chat** — toggleable modes so internal notes never leak to customers
- **Real-Time WebSockets** — live agent chat routing and instant ticket updates via Socket.io

### 📦 4. Multi-Warehouse Operations & Reverse Logistics (RMA)
- **Smart Warehouse Routing** — auto-fulfillment from nearest warehouse by stock + geo-distance
- **End-to-End RMA Lifecycle**

  `Return Request → Inspection → Auto-Label Gen → Restock → Store Credit / Refund`

- **Audit Trails & Governance** — full logging of price overrides, manual refunds, and permission changes

---

## 👥 User Roles & Access Control Matrix

Fine-grained **Role-Based Access Control (RBAC)** across four tiers:

| Role | Access Level | Primary Scope | Key Modules |
| :--- | :--- | :--- | :--- |
| **Customer** | Public / Authenticated | Public Shopping & Account Portal | Catalog, Checkout, Orders, Support Tickets |
| **Sales & Marketing** | Staff (CRM) | Customer Pipelines & Growth | Lead Management, Segmentation, Campaigns |
| **Warehouse & Support Agent** | Staff (Ops) | Order Fulfillment & Service | Ticket Workspace, Multi-Warehouse Inventory, RMA |
| **Super Admin / Executive** | Super Admin / IT | System Governance & BI | Financial Analytics, Staff RBAC, Audit Logs |

---

## 🧰 Tech Stack & Infrastructure

| Layer | Technology |
| :--- | :--- |
| **Frontend UI** | React 18, Tailwind CSS, Lucide React, Three.js, React Query (TanStack) |
| **Backend API** | Node.js, Express.js |
| **API Gateway** | Express Gateway (JWT Validation, Rate Limiting, Proxying) |
| **Databases** | PostgreSQL (Relational), Redis (Caching & Distributed Locks) |
| **Search Engine** | Elasticsearch / Meilisearch, PGVector / Qdrant |
| **Message Broker** | RabbitMQ / Apache Kafka |
| **Real-Time Service** | Socket.io |
| **Queues & Jobs** | BullMQ |

---

## 📁 Repository Structure

```
.
├── apps/
│   ├── web-storefront/         # React customer-facing shopping web app
│   └── crm-dashboard/          # React internal CRM & Support Agent workspace
├── services/
│   ├── api-gateway/            # Express API Gateway & Auth Interceptor
│   ├── auth-service/           # User authentication & RBAC management
│   ├── crm-service/            # Customer profiles, RFM scoring, lead tracking
│   ├── catalog-service/        # Products, Elasticsearch indexing, stock allocation
│   ├── order-service/          # Cart, payments, tax calculations, state machine
│   ├── support-service/        # Support tickets, Socket.io live chat engine
│   ├── marketing-service/      # Automated email/SMS campaigns, abandoned carts
│   └── notification-service/   # Email (SendGrid) and SMS (Twilio) consumer
├── docker-compose.yml          # Multi-container local deployment spec
└── README.md
```

---

## 🛠️ Quick Start & Local Setup

### Prerequisites
- **Node.js** v18+ and `npm` / `pnpm`
- **Docker Desktop** (for PostgreSQL, Redis, RabbitMQ, Elasticsearch)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/arobromart-ecommerce.git
cd arobromart-ecommerce
```

### 2. Start Infrastructure Services
```bash
docker-compose up -d
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
```bash
cp .env.example .env
```

### 5. Run Database Migrations
```bash
npm run db:migrate
```

### 6. Start Development Servers
```bash
npm run dev
```

---

## 🔑 Environment Variables

Each service reads its own `.env`. Common variables across the platform:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string per service | `postgres://user:pass@localhost:5432/crm` |
| `REDIS_URL` | Redis connection for caching & locks | `redis://localhost:6379` |
| `RABBITMQ_URL` | Event bus connection string | `amqp://localhost:5672` |
| `JWT_SECRET` | Signing secret for auth tokens | `change-me-in-production` |
| `BKASH_APP_KEY` / `BKASH_APP_SECRET` | bKash payment gateway credentials | — |
| `NAGAD_MERCHANT_ID` / `NAGAD_PRIVATE_KEY` | Nagad payment gateway credentials | — |
| `ROCKET_MERCHANT_ID` / `ROCKET_API_KEY` | Rocket payment gateway credentials | — |
| `BANK_CARD_GATEWAY_KEY` | Bank/debit/credit card gateway credentials | — |
| `SENDGRID_API_KEY` / `TWILIO_AUTH_TOKEN` | Notification provider credentials | — |
| `ELASTICSEARCH_URL` | Search cluster endpoint | `http://localhost:9200` |

> Add a `.env.example` per service so contributors know exactly what's required without hunting through code.

---

## 🧪 Testing

```bash
# Run unit tests across all services
npm run test

# Run integration tests (requires docker-compose up)
npm run test:integration

# Run end-to-end tests (Playwright/Cypress)
npm run test:e2e
```

> Suggested stack: **Jest** / **Vitest** for unit tests, **Supertest** for API integration, **Playwright** for e2e across the storefront and CRM dashboard.

---

## 🛡️ Reliability & Fault Tolerance Strategies

- **Saga Orchestration Pattern** — distributed transactions (e.g., reserving stock + processing payment) use compensating events to roll back on failure
- **Distributed Locks** — Redis locks (`redlock`) guarantee atomic stock updates under flash-sale concurrency
- **Eventual Consistency** — async queues ensure non-critical updates (LTV recalculation, confirmation emails) never block API responses
- **Rate Limiting & Bot Protection** — gateway-level token buckets block scrapers and inventory-hoarding bots

---

## 🗺️ Roadmap / Planned Integrations

- [ ] **Observability stack** — OpenTelemetry tracing + Prometheus/Grafana dashboards across all microservices
- [ ] **GraphQL federation / BFF layer** alongside REST at the gateway
- [ ] **Subscription & recurring billing** module on top of existing payment orchestration
- [ ] **Loyalty & rewards engine** tied into RFM/LTV scoring
- [ ] **Outbound webhooks** so external systems (ERP, accounting) can subscribe to RabbitMQ events
- [ ] **Multi-currency & i18n** support for the storefront
- [ ] **Feature flag service** for safer, staged microservice rollouts
- [ ] **CI/CD pipeline** — GitHub Actions for lint/test/build on every PR
- [ ] **PWA / offline support** for the storefront
- [ ] **Admin BI dashboard** — Metabase or custom Recharts-based analytics for Super Admin

Have an idea? Open an issue tagged `enhancement`.

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repo and create a feature branch (`git checkout -b feature/your-feature`)
2. Commit your changes with clear messages
3. Open a pull request describing the change and why it's needed

See `CONTRIBUTING.md` for coding standards and commit conventions (once added).

---

## 📜 License
 
<div align="center">
💛 **This project is open source and free to use!** 💛
 
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
 
Distributed under the **MIT License** — feel free to use, modify, and share it.
Just give a little ⭐ if AroBroMart helped you out!
 
See [`LICENSE`](./LICENSE) for the full text.
 
</div>
 
