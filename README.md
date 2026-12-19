# Syntecxhub User CRUD API

A REST API for managing users, built with **Node.js, Express and MongoDB (Mongoose)** as part of the Syntecxhub Back-End Development Internship (Task 1, Project 1).

## Features
- Create, read, update and delete users
- Input validation (required name and email, email format, unique email, non-negative age)
- Proper HTTP status codes and JSON messages
- Handles invalid IDs and missing users

## Setup
1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file (see `.env.example`):
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Endpoints
| Method | Endpoint | Description | Success | Errors |
|--------|----------|-------------|---------|--------|
| POST | /api/users | Create a user | 201 | 400 |
| GET | /api/users | Get all users | 200 | 500 |
| GET | /api/users/:id | Get one user | 200 | 400, 404 |
| PUT | /api/users/:id | Update a user | 200 | 400, 404 |
| DELETE | /api/users/:id | Delete a user | 200 | 400, 404 |

## Example body (POST / PUT)
```json
{ "name": "Ali", "email": "ali@test.com", "age": 22 }
```

## Testing
All endpoints were tested with Postman.

### Create user (POST) - 201
![Create user](screenshots/1-create-user.png)

### Get all users (GET) - 200
![Get all](screenshots/2-get-all.png)

### Get one user (GET) - 200
![Get one](screenshots/3-get-one.png)

### Update user (PUT) - 200
![Update](screenshots/4-update.png)

### Validation error (POST) - 400
![Error](screenshots/5-error-400.png)

### Delete user (DELETE) - 200
![Delete](screenshots/6-delete.png)