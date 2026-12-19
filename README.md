# DevTrack

A MERN-stack project and task management application built for the Frigga Cloud Software Developer Intern assessment.

## Features
- JWT-based registration and login
- User-owned projects
- Create, edit and delete projects
- Create, update and delete tasks
- Kanban workflow: To Do, In Progress, Review, Done
- Task priorities and due dates
- Search and status filtering
- Dashboard summary
- Server-side validation and centralized error handling

## Stack
React, Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Zod.

## Architecture
`client/` contains the React SPA. `server/` contains the Express REST API, Mongoose models, validation, authentication middleware and route handlers. The browser communicates with the API using JSON over HTTP and sends a Bearer JWT for protected routes.

## Requirements
- Node.js 20.19+ or 22.12+
- MongoDB Atlas database (or local MongoDB)
- npm

## Setup

### 1. Configure the backend
```bash
cd server
cp .env.example .env
npm install
```
Edit `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.

### 2. Configure the frontend
```bash
cd ../client
cp .env.example .env
npm install
```
The default API URL is `http://localhost:5000/api`.

### 3. Run
Open two terminals:

Terminal 1:
```bash
cd server
npm run dev
```

Terminal 2:
```bash
cd client
npm run dev
```
Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

## Environment variables

Server (`server/.env`):
- `PORT`: API port (default 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: secret used to sign access tokens
- `JWT_EXPIRES_IN`: token lifetime (default `7d`)
- `CLIENT_ORIGIN`: frontend origin (default `http://localhost:5173`)
- `NODE_ENV`: `development` or `production`

Client (`client/.env`):
- `VITE_API_URL`: API base URL (default `http://localhost:5000/api`)

Never commit `.env` files or real credentials.

## API overview
All protected routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current user |
| GET/POST | `/api/projects` | List/create projects |
| GET/PATCH/DELETE | `/api/projects/:id` | Read/update/delete project |
| GET/POST | `/api/tasks` | List/create tasks |
| PATCH/DELETE | `/api/tasks/:id` | Update/delete task |
| GET | `/api/dashboard/summary` | Dashboard counts |

## Testing checklist
- Register with valid details; verify user appears in MongoDB with a password hash, not a plaintext password.
- Attempt duplicate registration and invalid email/password.
- Log in with correct and incorrect credentials.
- Call a protected endpoint without a token; expect 401.
- Create a project and verify it is stored with the logged-in user's ID.
- Create a task in that project, change its status and priority, then delete it.
- Attempt to access another user's project/task; expect 404.
- Try invalid MongoDB IDs and missing required fields; expect a clear 4xx response.

## Code0 AI development experience
Complete this section with your actual Code0 usage. Do not claim tasks that you did not perform. Suggested evidence:
1. Ask Code0 to review the Express route/controller separation; independently inspect the resulting imports and run the API.
2. Ask Code0 to suggest validation cases for registration and task creation; independently test valid and invalid payloads.
3. Ask Code0 to review Mongoose ownership checks; independently test cross-user access.
4. Ask Code0 to help diagnose a frontend/API integration bug; reproduce the issue and verify the fix.
5. Ask Code0 to review the README/setup steps; follow the steps from a clean terminal.

For each activity, record the prompt, what Code0 suggested, what you accepted/changed, how you verified it and the outcome.

## Known limitations
- This assessment MVP uses a single-user workspace model; invitations and team roles are not implemented.
- No real-time updates, file attachments, email notifications or password reset flow.
- JWT is stored in browser localStorage in this starter implementation; for a production deployment, consider secure HttpOnly cookies, refresh-token rotation, rate limiting and additional security monitoring.

## Screenshots

### Login / Signup
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Projects
![Projects](screenshots/projects.png)

### Task Board
![Kanban](screenshots/taskboard.png)

### Create Task
![Create Task](screenshots/createtask.png)