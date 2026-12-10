# SkillUp — Online Learning Platform

A professional, fully functional online learning platform selling courses in technology, marketing, business and professional development. Built with the MERN stack (MongoDB, Express, React + Vite, Node.js).

> Demo project — no real payments are processed. Checkout is a demo flow.

## Folder Structure & Implementation Plan

```
skillup/
├── README.md
├── backend/                 # Express + Mongoose API (port 5000)
│   ├── server.js            # Entry point, CORS, routes, error handler
│   ├── config/db.js         # MongoDB connection (graceful fallback)
│   ├── store.js             # In-memory store when MongoDB is unavailable
│   ├── models/              # Course, Order, Enrollment, Subscriber
│   ├── routes/              # courses, orders, enrollments, newsletter
│   ├── middleware/          # errorHandler, validate
│   ├── data/courses.js      # 12 realistic courses
│   └── seed/seed.js         # npm run seed
└── frontend/                # React + Vite + Tailwind v3 (port 5173)
    ├── src/
    │   ├── main.jsx / App.jsx
    │   ├── index.css        # Tailwind + base styles
    │   ├── services/api.js  # API client
    │   ├── context/StudentContext.jsx
    │   ├── data/fallbackCourses.js
    │   ├── components/      # Navbar, Footer, CourseCard, Newsletter, Toast, ProgressBar
    │   └── pages/           # Home, Courses, CourseDetail, Checkout,
    │                        #   EnrollmentSuccess, Dashboard
    └── vite.config.js       # /api proxy to localhost:5000
```

**Implementation plan (how it was built, step by step):**
1. Backend first — Mongoose models, in-memory fallback store, REST routes.
2. Seed data — 12 courses across 7 categories + 2 demo enrollments.
3. Orders — prices are **never trusted from the frontend**; the server looks up the course price and recalculates the total. A successful order creates an `Order` **and** an `Enrollment` in one flow (`routes/orders.js` / `services` logic kept isolated).
4. Frontend — pages, Context API for the student, API service with fallback courses if the API is unreachable, localStorage persistence of student identity and demo progress.
5. Dashboard — enrollments fetched from the API (or local demo data), progress updates via `PATCH /api/enrollments/:id/progress`.
6. Test — API smoke tests (including a tampered-price order) + `npm run build`.

## Features

| Area | What works |
|---|---|
| Home | Hero, featured & best-selling courses, categories, benefits, testimonials, newsletter |
| Courses | Search, category filter, price filter, sort by popularity / price / rating |
| Course detail | Instructor, curriculum, outcomes, duration, level, related courses, Enroll Now |
| Checkout | Name / email / phone validation, course summary, demo payment (UPI / Card / NetBanking), place order |
| Success | Unique order ID, course + customer details, order total, Go to Dashboard |
| Dashboard | Enrolled / in-progress / completed stats, progress bars, Continue Learning, Mark Lesson Complete (updates progress via API) |
| Backend | Courses, orders, enrollments, newsletter; server-side price calculation |

## Quick Start

```bash
# 1. Backend
cd backend && npm install && npm run dev   # http://localhost:5000
# (optional, with MongoDB running) npm run seed

# 2. Frontend (new terminal)
cd frontend && npm install && npm run dev  # http://localhost:5173
```

**MongoDB is optional.** Without it the API runs in-memory with the same 12 courses and 2 demo enrollments for `demo@skillup.in`. With MongoDB running locally, run `npm run seed` in `backend` first.

Demo student for the dashboard: enrol in any course with any email, or use `demo@skillup.in` — the seed creates 2 demo enrollments for that email (one 65% in progress, one 100% completed).

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses?category&search&minPrice&maxPrice&sort | List courses |
| GET | /api/courses/:slug | Course detail |
| POST | /api/orders | Create order + enrollment (price recalculated server-side) |
| GET | /api/orders/:orderId | Order detail |
| GET | /api/enrollments?email= | Student enrollments |
| PATCH | /api/enrollments/:id/progress | Update progress `{progress}` or `{completedLessons}` (0–100) |
| POST | /api/newsletter | Subscribe `{email}` |
| GET | /api/health | Health check |

**Order response** (marketing-ready shape, no tracking included):
```json
{ "orderId": "SU-20261210-XXXXXX", "total": 4999, "currency": "INR",
  "course": { "courseId": "...", "title": "...", "price": 4999 },
  "enrollmentId": "EN-..." }
```

## Future Marketing Integration

No GTM, GA4, Google Ads, Meta Pixel, dataLayer or analytics library is included. Order and enrollment logic is isolated in `backend/routes/orders.js`, and the order response already carries `orderId`, `total`, `currency`, course and `enrollmentId` — so purchase / enrollment conversion events can be added later without rewriting checkout.

## Environment Variables

Backend — copy `backend/.env.example` to `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillup
```
Frontend — copy `frontend/.env.example` to `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```
Never commit real secrets.
