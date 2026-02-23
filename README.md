# Express Validator Demo

A simple Express.js application demonstrating request validation using [express-validator](https://express-validator.github.io/).

## Features

- User registration endpoint with input validation
- Validates username, email, password, and optional full name
- Returns structured error messages on validation failure

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/)

### Installation

```bash
pnpm install
```

### Running the Server

```bash
pnpm start
```

The server starts on **http://localhost:3000**.

## API

### `GET /`

Returns a simple greeting.

### `POST /register`

Register a new user.

**Request body (JSON):**

| Field      | Type   | Required | Rules                        |
|------------|--------|----------|------------------------------|
| `username` | string | Yes      | Must not be empty            |
| `email`    | string | Yes      | Must be a valid email        |
| `password` | string | Yes      | Minimum 6 characters         |
| `fullName` | string | No       | Must be a string if provided |

**Example request:**

```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "email": "john@example.com", "password": "secret123"}'
```

**Success response:** `200 OK` — "User registered successfully!"

**Validation error response:** `400 Bad Request`

```json
{
  "errors": [
    { "msg": "Username is required", "path": "username", "location": "body" }
  ]
}
```

## License

ISC
