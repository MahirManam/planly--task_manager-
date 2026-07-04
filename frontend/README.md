# Ledger — Task Manager Frontend

A React (JSX, not TypeScript) frontend built for your FastAPI task manager backend
(`/user` auth routes + `/tasks` CRUD routes).

## Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env` and point `VITE_API_BASE_URL` at your running FastAPI server
(default assumed: `http://localhost:8000`).

Make sure your FastAPI backend has CORS enabled for the Vite dev origin, e.g. in your
FastAPI app:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Run

```bash
npm run dev
```

Visit `http://localhost:5173`.

## How it maps to your backend

| Feature              | Endpoint                          |
|-----------------------|-----------------------------------|
| Register              | `POST /user/register`             |
| Login                 | `POST /user/login` → `{ token }`  |
| Fetch current user    | `GET /user/is_auth`               |
| List tasks             | `GET /tasks/all_tasks`            |
| Get one task            | `GET /tasks/one_task/{id}`        |
| Create task            | `POST /tasks/create`              |
| Update task             | `PUT /tasks/update_task/{id}`     |
| Delete task             | `DELETE /tasks/delete_task/{id}`  |

The JWT is stored in `localStorage` under `ledger_token` and sent as
`authorization: Bearer <token>` on every request (your backend's
`is_authenticated` helper splits on whitespace and reads the last segment,
so the `Bearer` prefix is handled correctly).

## Structure

```
src/
  api/            axios client + auth/task request functions
  context/        AuthContext (login, register, logout, current user)
  components/     Navbar, StatsStrip, TaskCard, TaskModal, ProtectedRoute
  pages/          Login, Register, Dashboard
  App.jsx         routes
  main.jsx        entry point
  index.css       design system (dark "ledger" theme)
```
