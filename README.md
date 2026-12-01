# EventHive API

A RESTful event management and booking API built with **Node.js, Express, TypeScript, and PostgreSQL**. Users can register/login, organizers can create and manage events, and authenticated users can book and cancel event tickets.

## Live Deployment

**API URL:** https://event-hive-a2.vercel.app

---

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT
- Zod
- bcrypt

---

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rahim-Ashraf/EventHive-server.git
cd EventHive-server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

### `.env` example

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/eventhive
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### 4. Run the project

Development:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Production:

```bash
npm start
```

---

# API Documentation

### Base URL

```text
Local:      http://localhost:5000
Production: https://event-hive-a2.vercel.app
```

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```
Or
```http
Authorization: <JWT_TOKEN>
```

---

## Authentication

### Register

```http
POST /api/v1/auth/signup
```

**Body:**

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

`role` is optional. Allowed values: `attendee`, `organizer`.

**Response:** `201 Created`

---

### Login

```http
POST /api/v1/auth/login
```

**Body:**

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

**Response:** `200 OK`

Returns a JWT token and user information.

---

# Events

### Create Event

```http
POST /api/v1/events
```

**Auth:** Organizer

**Body:**

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

**Response:** `201 Created`

---

### Get All Events

```http
GET /api/v1/events
```

**Auth:** Not required

**Optional search:**

```http
GET /api/v1/events?search=typescript
```

**Response:** `200 OK`

---

### Get Single Event

```http
GET /api/v1/events/:id
```

**Response:** `200 OK`

---

### Update Event

```http
PATCH /api/v1/events/:id
```

**Auth:** Organizer

**Body:** Any combination of:

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60,
  "category": "Technology",
  "date": "2026-12-15T10:00:00.000Z",
  "location": "Dhaka",
  "total_seats": 60,
  "price": 1800
}
```

**Response:** `200 OK`

---

### Delete Event

```http
DELETE /api/v1/events/:id
```

**Auth:** Organizer

**Response:** `200 OK`

---

# Bookings

### Create Booking

```http
POST /api/v1/bookings
```

**Auth:** Attendee or Organizer

**Body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

**Response:** `201 Created`

---

### Get My Bookings

```http
GET /api/v1/bookings
```

**Auth:** Attendee or Organizer

Returns bookings belonging to the authenticated user.

**Response:** `200 OK`

---

### Cancel Booking

```http
PATCH /api/v1/bookings/:id/cancel
```

**Auth:** Attendee or Organizer

**Response:** `200 OK`

---

## API Summary

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/v1/auth/signup` | Public |
| POST | `/api/v1/auth/login` | Public |
| POST | `/api/v1/events` | Organizer |
| GET | `/api/v1/events` | Public |
| GET | `/api/v1/events/:id` | Public |
| PATCH | `/api/v1/events/:id` | Organizer |
| DELETE | `/api/v1/events/:id` | Organizer |
| POST | `/api/v1/bookings` | Authenticated |
| GET | `/api/v1/bookings` | Authenticated |
| PATCH | `/api/v1/bookings/:id/cancel` | Authenticated |


# 🎤 Technical Interview Videos

**Both:** https://www.youtube.com/playlist?list=PLcp_Rd9nVpQ8

**JWT authentication flow:** https://www.youtube.com/watch?v=Nj8ET9XjW8M&list=PLcp_Rd9nVpQ8&index=2

**RBAC (Role Based Access Control):** https://www.youtube.com/watch?v=7diz7CAWZHI&list=PLcp_Rd9nVpQ8&index=1