# Vibe API

An Express/SQLite authentication API with signup and login functionality.

## Features

- User signup with email, username, and password
- User login with JWT authentication
- Password hashing with bcrypt
- SQLite database for user storage
- Protected routes with JWT verification

## Installation

```bash
npm install
```

## Configuration

Edit the `.env` file to configure:

```
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
DB_NAME=vibeapi.db
```

**Important:** Change the `JWT_SECRET` to a secure random string in production.

## Usage

Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

### Signup

**POST** `/api/auth/signup`

Request body:
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

Response:
```json
{
  "message": "User created successfully",
  "token": "jwt-token",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username"
  }
}
```

### Login

**POST** `/api/auth/login`

Request body:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "jwt-token",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username"
  }
}
```

### Protected Route Example

**GET** `/api/profile`

Headers:
```
Authorization: Bearer <your-jwt-token>
```

Response:
```json
{
  "message": "This is a protected route",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username"
  }
}
```

## Testing with curl

Signup:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","password":"password123"}'
```

Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Access protected route:
```bash
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
