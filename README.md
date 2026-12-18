
# Authentication and Authorization API

## 1. Project Overview

This project was developed as part of my Full-Stack Development Internship at Codveda Technologies.

It is a REST API built with Node.js, Express.js, and PostgreSQL. It allows users to create accounts, log in, and access protected routes using JSON Web Tokens (JWT).

The project also includes password hashing and role-based authorization to control access to specific routes.

## 2. Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pg
- bcrypt
- JSON Web Token (JWT)
- dotenv
- Postman

## 3. Installation

Clone the repository:

```bash
git clone https://github.com/yohannesdaniel042/codveda-authentication-api.git
```

Move into the project directory:

```bash
cd codveda-authentication-api
```

Install the dependencies:

```bash
npm install
```

## 4. Database Setup

Create a PostgreSQL database named:

```sql
CREATE DATABASE codveda_auth;
```

Connect to the database and create the users table:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 5. Environment Variables

Create a `.env` file in the project root and add your database configuration and JWT secret:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=codveda_auth
DB_PORT=5432
DB_PASSWORD=YOUR_DATABASE_PASSWORD
JWT_SECRET=YOUR_SECRET_KEY
PORT=3000
```

Replace the example values with your own local configuration. Do not upload your `.env` file to GitHub.

## 6. Running the Project

Start the server:

```bash
node server.js
```

The server will run at:

```text
http://localhost:3000
```

## 7. API Endpoints

### Register a User

**POST** `/api/auth/register`

Request body:

```json
{
    "username": "john",
    "email": "john@example.com",
    "password": "password123"
}
```

Passwords are hashed using bcrypt before being stored in the database.

### Login

**POST** `/api/auth/login`

Request body:

```json
{
    "email": "john@example.com",
    "password": "password123"
}
```

After successful login, the API returns a JWT token.

### Access User Profile

**GET** `/api/profile`

Requires a valid JWT token.

Add this authorization header in Postman:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

### Admin Route

**GET** `/api/admin`

This route is protected and only accessible to users with the `admin` role.

Users without the required role receive a `403 Forbidden` response.

## 8. Author

**Yohannes Daniel**

GitHub: https://github.com/yohannesdaniel042
