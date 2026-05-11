# Fixly.ps

> A university MVP for a full-stack home services booking platform — connecting Palestinian homeowners with verified technicians.

---

## 1. Project Title and Short Description

**Fixly.ps** is a full-stack web application designed to connect homeowners with local technicians, including electricians, plumbers, AC specialists, carpenters, and more.

The goal of this project is to provide an accessible booking experience where users can search for technicians, view profiles, book appointments, and manage service requests through a responsive web application.

---

## 2. Team

| Name | Role |
|------|------|
| Mohammed Allan Yadak | Backend Developer & Project Lead |
| Mohammed Daraghmeh | Frontend Developer & Integration Lead |
| Amro Drar Bolas | QA Lead & Documentation Lead |

**Supervisor:** Dr. Khitam Abdo Qadiri  
**University:** An-Najah National University  
**Academic Year:** 2025/2026

---

## 3. Features

- ✅ User registration and login (JWT authentication)
- ✅ Technician search and filtering (by category, rating, price, distance)
- ✅ Technician profile pages with services, pricing, and reviews
- ✅ Booking system with appointment creation, rescheduling, and cancellation
- ✅ Emergency service request with nearest-technician dispatch
- ✅ Mock payment flow (Jawwal Pay, PalPay)
- ✅ In-app chat between customer and technician
- ✅ Ratings and reviews for completed bookings
- ✅ Admin dashboard for managing users, technicians, and bookings
- ✅ Responsive UI for desktop and tablet layouts

---

## 4. Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js, Create React App, React Scripts |
| Backend | Node.js, Express.js, Sequelize ORM |
| Database | PostgreSQL / MySQL compatible (SQLite for local demo) |
| Authentication | JWT (JSON Web Tokens), bcryptjs |
| Notifications | Firebase Cloud Messaging (FCM) — stub in MVP |
| Maps | Google Maps API — stub in MVP |
| API | REST API, JSON |
| Tools | npm, dotenv, cors, Postman |

---

## 5. Project Structure

```
fixly-project/
├── backend/
│   ├── models/               # Sequelize models and associations
│   ├── routes/               # API route handlers (auth, bookings, technicians, admin)
│   ├── middleware/           # JWT auth and request validation middleware
│   ├── server.js             # Express server entry point
│   ├── seed.js               # Seed script for demo data (20+ technicians, 50+ bookings)
│   ├── package.json          # Backend dependencies and scripts
│   └── .env.example          # Environment variable template
├── public/
│   └── index.html            # Frontend HTML template
├── src/
│   ├── App.jsx               # Main React app with routing and screen logic
│   └── index.js              # React entry point
├── package.json              # Frontend scripts and dependencies
└── README.md                 # Project documentation
```

---

## 6. Prerequisites

Before running the project, make sure the following are installed:

- **Node.js** v18 or higher → [nodejs.org](https://nodejs.org)
- **npm** v9 or higher (included with Node.js)
- **PostgreSQL** 14+ **or** SQLite (for local demo mode)

Verify versions:
```bash
node --version    # v18.x.x or higher
npm --version     # 9.x.x or higher
```

---

## 7. Installation Instructions

### Clone repository

```bash
git clone https://github.com/your-org/fixly.ps.git
cd fixly-project
```

### Install frontend dependencies

```bash
npm install
```

### Install backend dependencies

```bash
cd backend
npm install
```

### Configure environment variables

```bash
cd backend
cp .env.example .env
```

Then edit `backend/.env` with your values (see Section 8 below).

### Seed demo data

```bash
cd backend
npm run seed
```

This creates 20+ fake technicians, test customer accounts, 50+ bookings, and sample reviews.

**Default test accounts after seeding:**

| Role | Email | Password |
|------|-------|----------|
| Customer | customer@test.com | Test@1234 |
| Technician | tech@test.com | Test@1234 |
| Admin | admin@fixly.ps | Admin@1234 |

---

## 8. Environment Variables

Create `backend/.env` with the following values:

```env
# Server
PORT=4000
NODE_ENV=development

# Authentication
JWT_SECRET=your_jwt_secret_here

# Database — choose one:
DATABASE_URL=postgres://user:password@localhost:5432/fixly
DATABASE_STORAGE=backend/fixly.sqlite    # For local SQLite demo

# Google Maps (optional in MVP — uses static fallback if absent)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Firebase (optional in MVP — notifications are stubbed if absent)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

**Notes:**
- `PORT` controls where the API listens (default: 4000)
- `JWT_SECRET` secures authentication tokens — use a long random string
- Use `DATABASE_STORAGE` for local SQLite demo; use `DATABASE_URL` for PostgreSQL/MySQL
- Google Maps and Firebase keys are optional; the MVP uses stubs if not provided

---

## 9. Database Setup

### Option A — PostgreSQL (recommended for full deployment)

```bash
psql -U postgres
CREATE DATABASE fixly_db;
\q
```

Update `DATABASE_URL` in `backend/.env`, then seed:

```bash
cd backend && npm run seed
```

### Option B — SQLite (easiest for local demo)

Set `DATABASE_STORAGE=backend/fixly.sqlite` in `.env`, then seed:

```bash
cd backend && npm run seed
```

No additional database setup is required for SQLite.

---

## 10. Running the Project

### Start backend server (port 4000)

```bash
cd backend
npm start
```

API available at: `http://localhost:4000`

### Start frontend server (port 3000)

From the project root:

```bash
npm start
```

App available at: `http://localhost:3000`

---

## 11. API Endpoints

Base URL: `http://localhost:4000/api`

### Authentication

```http
POST /api/auth/register       # Register new customer or technician
POST /api/auth/login          # Login and receive JWT
GET  /api/auth/me             # Get current user profile (requires auth)
```

### Technicians

```http
GET  /api/technicians         # List/search technicians (supports filters)
GET  /api/technicians/:id     # Get technician profile and services
```

### Bookings

```http
POST   /api/bookings          # Create new booking
GET    /api/bookings/mine     # Get current user's bookings
DELETE /api/bookings/:id      # Cancel a booking
```

### Reviews

```http
POST /api/reviews             # Submit a rating and review
GET  /api/reviews/:techId     # Get reviews for a technician
```

### Admin (requires admin role)

```http
GET  /api/admin/users              # List all users
GET  /api/admin/bookings           # List all bookings
PUT  /api/admin/users/:id/suspend  # Suspend a user account
```

**Authorization:** All protected routes require a Bearer token:
```http
Authorization: Bearer <jwt_token>
```

---

## 12. Running Tests

### Frontend

```bash
npm test
```

### Backend

The current MVP does not include a dedicated backend test suite.  
Recommended tools for next phase: **Jest**, **Supertest**, or **Mocha**.

Manual API testing was performed using **Postman** during development (Sprint 6–9).

---

## 13. Known Limitations

- Payment integration is currently **mocked** (sandbox UI only — no real transactions)
- Live technician GPS tracking is **not implemented** (static location display only)
- Push notifications (Firebase) are **stubbed** — booking confirmations are logged only
- Admin panel is limited to basic user and booking management
- No native mobile app — current version is **responsive web only**

---

## 14. Future Improvements

- Real payment gateway integration (Jawwal Pay, PalPay production APIs)
- Full live GPS tracking with WebSocket updates
- Native iOS and Android mobile apps
- Email/SMS notifications via Firebase and Twilio
- Expanded admin panel with reporting, analytics, and dispute management
- Automated backend test suite (Jest + Supertest)
- Continuous Integration / Continuous Deployment (CI/CD) pipeline

---

## 15. Screenshots

> Screenshots are included in the `docs/screenshots/` folder.

```md
![Login Screen](./docs/screenshots/login.png)
![Home Dashboard](./docs/screenshots/home.png)
![Technician Profile](./docs/screenshots/technician-profile.png)
![Booking Flow](./docs/screenshots/booking-flow.png)
![Admin Dashboard](./docs/screenshots/admin.png)
```

---

*Fixly.ps — Find. Book. Fix.*
