# Todo CRUD Application

A small learning project: Django + Django REST Framework backend, Django Admin, and a React (Vite) frontend. Tasks can be listed, created, viewed, edited, completed/pended, and deleted.

## Project structure

```text
.
├── backend/
│   ├── config/               # Django project settings, URLs, ASGI/WSGI
│   ├── todos/                # Model, serializer, ViewSet, admin, tests
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/       # TodoForm, TodoList, TodoItem
│   │   ├── services/todoApi.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── django_react_todo_project_spec.md
```

## Backend setup

Run these commands from the project root:

```bash
cd backend
python -m venv venv
source venv/bin/activate          # Windows: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py check
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

Optional admin access:

```bash
python manage.py createsuperuser
```

No admin credentials are stored in the source code. If `DJANGO_SECRET_KEY` is not set, Django generates a throwaway local key at startup; set the environment variable if you want sessions to survive server restarts.

## Frontend setup

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Use `npm run build` for a production build and `npm run preview` to serve it locally.

## Local URLs

| Service | URL |
| --- | --- |
| React app | http://localhost:5173/ |
| Django server | http://127.0.0.1:8000/ |
| Django Admin | http://127.0.0.1:8000/admin/ |
| Todo API | http://127.0.0.1:8000/api/todos/ |

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/todos/` | List all todos (newest first) |
| POST | `/api/todos/` | Create a todo |
| GET | `/api/todos/{id}/` | Retrieve one todo |
| PUT | `/api/todos/{id}/` | Fully update a todo |
| PATCH | `/api/todos/{id}/` | Partially update a todo |
| DELETE | `/api/todos/{id}/` | Delete a todo |

The API is open to local development (no authentication) as requested for this first version. CORS allows only `http://localhost:5173` and `http://127.0.0.1:5173`.

## Packages installed

Backend (pinned in `backend/requirements.txt`):

- Django 5.2.20
- Django REST Framework 3.18.3
- django-cors-headers 4.9.0

Frontend (versions in `frontend/package.json` / `package-lock.json`):

- React 19.3.1
- React DOM 19.3.1
- Axios 1.22.0
- Vite 8.4.3
- @vitejs/plugin-react 6.3.1

## Verification actually performed

All commands were run in this environment with the results shown:

- `python manage.py check` — **no issues (0 silenced)**.
- `python manage.py makemigrations` — created `todos/migrations/0001_initial.py` with an `AutoField` primary key. A later `makemigrations --check --dry-run` reported **no changes detected**.
- `python manage.py migrate` — all migrations applied successfully.
- `python manage.py test` — **Ran 8 tests, OK** (list, create, retrieve, PUT update, PATCH completion toggle, delete, blank-title rejection, 404).
- `npm run build` — **built successfully** (79 modules transformed; ~413 ms).
- Live API smoke test against the running server — POST `201`, GET list/detail `200`, PATCH `200`, PUT `200`, blank title `400`, missing id `404`, DELETE `204`. The temporary record was removed.
- CORS preflight from `http://127.0.0.1:5173` — returned the expected `Access-Control-Allow-*` headers; a request from `http://evil.example` returned no `Access-Control-Allow-Origin` header.
- Django Admin — a temporary superuser logged in and `/admin/todos/todo/` returned `200` with a Todo row visible; the temporary user and task were then deleted.
- Headless Chrome against the running Vite + Django servers — rendered `My Todo App` and the empty state, then completed a real create → complete → edit → delete flow with **no error banner** and the empty state restored. A human click-through was not performed.

## Limitations

- Single-user local development project: no registration, login, JWT, roles, or multi-tenancy.
- SQLite and `DEBUG=True` are for local use only.
- The frontend API base URL is fixed in `frontend/src/services/todoApi.js`.
- No permanent superuser was created; use `createsuperuser` when you need admin access.
