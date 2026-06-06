# Store Rating Platform

A full-stack web application that allows users to discover stores, submit ratings, and manage feedback through a role-based access control system.

## Tech Stack

**Frontend:** React, React Router, Axios, React Hook Form, Zod, Tailwind CSS

**Backend:** Express.js, Prisma ORM, JWT, bcrypt

**Database:** PostgreSQL (Supabase)


## Features

### System Administrator

* Add stores, users, and admins
* View total users, stores, and ratings
* Manage users and stores
* Filter and search records
* View user details and store ratings

### Normal User

* Register and login
* Browse and search stores
* Submit and update ratings (1–5)
* View personal and overall store ratings
* Change password

### Store Owner

* Login and change password
* View users who rated their store
* View average store rating


## Authentication

* Single login system for all users
* JWT-based authentication
* Role-Based Access Control (RBAC)
* Secure password hashing using bcrypt

# Role-Based Access

| Role         | Dashboard       |
| ------------ | --------------- |
| System Admin | Admin Dashboard |
| Normal User  | Store Listing   |
| Store Owner  | Owner Dashboard |

## Validation Rules

 **Name:** 20–60 characters
 **Address:** Maximum 400 characters
 **Email:** Valid email format
 **Password:** 8–16 characters, at least one uppercase letter and one special character

## Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd store-rating-platform
```

### 2. Backend Setup

Create a `.env` file inside the backend folder:

```env
DATABASE_URL=your_supabase_database_url
DIRECT_URL=your_supabase_direct_url
JWT_SECRET=your_jwt_secret
PORT=3000
```

Install dependencies and start the server:

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### 3. Frontend Setup

```bash
npm install
npm run dev
```

The application will be available at:

```txt
Frontend: http://localhost:5173
Backend: http://localhost:3000
```


