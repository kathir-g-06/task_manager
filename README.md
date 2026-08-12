# Task Manager (MERN Stack)

A simple full-stack task manager with JWT authentication, built using MongoDB, Express, React, and Node.js (Material UI for styling).

## Features
- Signup / Login with JWT auth
- Create, view, update, delete tasks (title, description, status)
- Each user only sees their own tasks
- Material UI interface

## Folder Structure
```
task-manager/
├── backend/     -> Express + MongoDB API
└── frontend/    -> React + Material UI client
```

## Prerequisites
- Node.js (v16 or later) installed
- MongoDB installed and running locally (`mongod` service should be running)
  - Default connection: `mongodb://127.0.0.1:27017/taskmanager`

## Backend Setup

```bash
cd backend
npm install
```

The `.env` file is already created with default values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
```

**Important:** Change `JWT_SECRET` to a long random string before using this for anything beyond local testing.

Start MongoDB locally (if not already running):
```bash
mongod
```

Run the backend:
```bash
npm run dev
```
Server runs at `http://localhost:5000`

## Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
npm start
```
App runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint          | Description         | Auth Required |
|--------|-------------------|----------------------|----------------|
| POST   | /api/auth/signup  | Register new user    | No             |
| POST   | /api/auth/login   | Login user            | No             |
| GET    | /api/auth/me      | Get current user      | Yes            |
| GET    | /api/tasks        | Get all user's tasks  | Yes            |
| POST   | /api/tasks        | Create a task         | Yes            |
| PUT    | /api/tasks/:id    | Update a task         | Yes            |
| DELETE | /api/tasks/:id    | Delete a task         | Yes            |

## Usage
1. Start MongoDB, backend, then frontend (in that order)
2. Open `http://localhost:3000`
3. Sign up for a new account
4. Start adding, editing, and deleting tasks

## Notes for Development
- JWT token is stored in `localStorage` on the frontend
- Passwords are hashed with bcrypt before saving
- Protected routes use middleware (`authMiddleware.js`) to verify JWT and attach the user to `req.user`
- Frontend uses React Router for navigation and an Axios instance (`src/api/axios.js`) that auto-attaches the token to every request
