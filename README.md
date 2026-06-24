# Role-Based SaaS Billing Portal

## Overview
A Role-Based SaaS Billing Portal built using Node.js, Express.js, MongoDB, and JWT Authentication. The system allows users to register, log in, manage subscription plans, and maintain billing records. Admins can manage users and billing information through protected APIs.

---

## Features

### Authentication
- User Registration
- User Login
- JWT-based Authentication
- Password Hashing using bcryptjs

### Authorization
- Role-Based Access Control (Admin/User)
- Protected Routes using Middleware

### User Management
- View Users
- Update User Subscription Plan

### Billing Management
- Create Billing Records
- Store Billing Information in MongoDB

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Thunder Client (API Testing)

---

## Project Structure

```
server1/
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Billing.js
│
├── routes/
│   ├── authRoutes.js
│   ├── adminRoutes.js
│   └── userRoutes.js
│
├── .env
├── package.json
├── package-lock.json
└── server.js
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Annu-Alex/Saas-billing-portal.git
cd Saas-billing-portal
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### Run Project

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

#### Register User

```
POST /api/auth/register
```

#### Login User

```
POST /api/auth/login
```

---

### Admin Routes

#### Get All Users

```
GET /api/admin/users
```

#### Update User Plan

```
PUT /api/admin/users/:id/plan
```

#### Add Billing Record

```
POST /api/admin/billing
```

---

## Sample User

```json
{
  "name": "Annu",
  "email": "annu@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

---

## Future Enhancements

- Billing History Dashboard
- React Frontend
- Payment Gateway Integration
- Subscription Renewal System
- Analytics Dashboard

---

## Author

Annu Alex

## License

This project is created for educational and learning purposes.
