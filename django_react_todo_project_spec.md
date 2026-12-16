# Todo CRUD Application --- Project Specification

## 1. Project Overview

Build a beginner-friendly **Todo CRUD web application** with:

-   **Backend:** Django
-   **API layer:** Django REST Framework (DRF)
-   **Admin panel:** Django Admin
-   **Frontend:** React (using Vite)
-   **Database:** SQLite (Django's default database for the initial
    version)
-   **Frontend API client:** Axios

The goal is to learn how a React frontend communicates with a Django
backend through REST APIs. Keep the implementation simple, readable, and
easy to extend.

Do **not** use FastAPI. Django REST Framework will provide the REST API.

## 2. Main Requirements

The application should allow a user to:

1.  View all todo tasks.
2.  Create a new task.
3.  View a task's details.
4.  Edit an existing task.
5.  Delete a task.
6.  Mark a task as completed or pending.
7.  View task status clearly in the interface.

For the first version, implement a **single-user/local development
application**. Do not add user registration, login, JWT, roles,
multi-tenancy, or complex permissions unless explicitly requested later.

## 3. Technology Stack

### Backend

-   Python
-   Django
-   Django REST Framework
-   `django-cors-headers`
-   SQLite

### Frontend

-   React
-   Vite
-   JavaScript
-   Axios
-   CSS (or Tailwind CSS only if explicitly requested)

Use JavaScript rather than TypeScript for this beginner project.

## 4. Suggested Project Structure

Create one root project directory with separate backend and frontend
folders:

``` text
todo-crud/
├── backend/
│   ├── config/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── todos/
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── views.py
│   │   └── tests.py
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── services/
│   │   │   └── todoApi.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

You may adjust the structure slightly if necessary, but keep backend and
frontend clearly separated.

## 5. Todo Model

Create a Django model named `Todo` with these fields:

  Field            Type            Requirement
  ---------------- --------------- ----------------------------------
  `id`             AutoField       Django-generated primary key
  `title`          CharField       Required, maximum 200 characters
  `description`    TextField       Optional, blank allowed
  `is_completed`   BooleanField    Default `False`
  `created_at`     DateTimeField   Automatically set on creation
  `updated_at`     DateTimeField   Automatically updated on save

Use sensible model metadata, including a readable plural name and
default ordering (newest first).

## 6. Django Admin Requirements

Register the `Todo` model in `todos/admin.py`.

The Django Admin list page should show:

-   Title
-   Completion status
-   Created date
-   Updated date

Also configure:

-   `list_display`
-   `list_filter` for completion status
-   `search_fields` for title and description
-   `list_editable` for completion status, if compatible with the chosen
    `list_display`
-   A useful `__str__()` method in the model

Create a superuser only if needed for local admin access. Do not
hardcode admin credentials in source code.

The admin panel should be available at:

``` text
http://127.0.0.1:8000/admin/
```

## 7. REST API Requirements

Use Django REST Framework.

Create:

-   A `TodoSerializer` using `ModelSerializer`.
-   A `TodoViewSet` using `ModelViewSet`.
-   A DRF router to register the ViewSet.
-   API URLs under `/api/todos/`.

The API must support the following operations:

  HTTP method   Endpoint             Purpose
  ------------- -------------------- -------------------------
  GET           `/api/todos/`        List all todos
  POST          `/api/todos/`        Create a todo
  GET           `/api/todos/{id}/`   Retrieve one todo
  PUT           `/api/todos/{id}/`   Fully update a todo
  PATCH         `/api/todos/{id}/`   Partially update a todo
  DELETE        `/api/todos/{id}/`   Delete a todo

Use appropriate serializer validation. The API should return clear JSON
responses and standard HTTP status codes.

For this local single-user learning project, keep the API open for local
development. Do not add authentication unless requested later.

## 8. CORS Configuration

Configure `django-cors-headers` so the Vite development server can call
the Django API.

-   Add `corsheaders` to `INSTALLED_APPS`.
-   Add `corsheaders.middleware.CorsMiddleware` in the correct
    middleware position.
-   Allow the local frontend origin:

``` text
http://localhost:5173
```

Do not use unrestricted CORS (`CORS_ALLOW_ALL_ORIGINS = True`) as the
default.

If the frontend uses `127.0.0.1` instead of `localhost`, configure that
exact origin too.

## 9. React Frontend Requirements

Build a clean, responsive, beginner-friendly Todo interface.

### Main screen

Show:

-   Application heading: `My Todo App`
-   A form to add a task
-   Todo task list
-   Completed and pending status
-   Edit and delete actions
-   A loading state while fetching data
-   A useful empty state when there are no tasks
-   A visible error message if an API request fails

### Create todo

The form should contain:

-   Title (required)
-   Description (optional)
-   Add Todo button

After successful creation:

-   Refresh or update the displayed list.
-   Clear the form.
-   Show a small success message if appropriate.

### Read todos

-   Fetch todos from Django when the app loads.
-   Display title, description, status, and created date if practical.
-   Show the newest tasks first (the backend should also provide the
    default ordering).

### Update todo

-   Allow the user to edit a task's title and description.
-   Allow the user to change its completion status.
-   Use `PATCH` for partial updates where appropriate.
-   Provide Save and Cancel actions while editing.

### Delete todo

-   Ask for confirmation before deleting.
-   Send a `DELETE` request.
-   Remove the task from the UI after successful deletion.

### Complete / pending toggle

-   Provide an easy control to mark a task complete or pending.
-   Update `is_completed` through the API.
-   Make completed tasks visually distinguishable.

## 10. Frontend API Service

Keep API requests in a separate file:

``` text
frontend/src/services/todoApi.js
```

Create reusable functions such as:

-   `getTodos()`
-   `createTodo(todoData)`
-   `updateTodo(id, todoData)`
-   `deleteTodo(id)`

Use Axios and define the API base URL in one place.

For the initial local setup, the API base URL can be:

``` text
http://127.0.0.1:8000/api
```

Do not scatter API URLs throughout React components.

## 11. UI and Design Guidelines

-   Use a simple, modern layout.
-   Make the application responsive on desktop and mobile.
-   Use clear spacing, readable typography, and accessible form labels.
-   Make buttons visually distinct by action.
-   Show completed tasks differently from pending tasks.
-   Disable submit buttons while a request is in progress to prevent
    duplicate submissions.
-   Do not overcomplicate the design with unnecessary animations or
    libraries.

Start with ordinary CSS. Add Tailwind CSS only if it is specifically
requested; do not install multiple styling frameworks.

## 12. Validation and Error Handling

### Backend

-   Reject a todo with an empty or whitespace-only title.
-   Enforce the title's maximum length.
-   Return serializer validation errors in a clear JSON format.
-   Return standard 404 responses for missing todo records.

### Frontend

-   Validate the required title before submitting.
-   Display backend validation errors to the user.
-   Handle network errors gracefully.
-   Show loading indicators during API calls.
-   Prevent accidental duplicate submissions.
-   Do not silently ignore failed requests.

## 13. Testing Requirements

Write basic backend tests for:

1.  Listing todos.
2.  Creating a todo.
3.  Retrieving a single todo.
4.  Updating a todo.
5.  Partially updating completion status.
6.  Deleting a todo.
7.  Rejecting an empty title.
8.  Returning 404 for a nonexistent todo.

Use Django's test framework and DRF's `APITestCase` or `APIClient`.

After implementation, run:

``` bash
python manage.py check
python manage.py makemigrations
python manage.py migrate
python manage.py test
```

Also manually verify the frontend and API integration in the browser.

## 14. Local Development Commands

### Backend setup

From the project root:

``` bash
mkdir todo-crud
cd todo-crud

mkdir backend
cd backend

python -m venv venv
source venv/bin/activate

pip install django djangorestframework django-cors-headers

django-admin startproject config .
python manage.py startapp todos
```

On Windows PowerShell, activate the environment with:

``` powershell
.\venv\Scripts\Activate.ps1
```

After configuring the project:

``` bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend setup

Open another terminal from the project root:

``` bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios
npm run dev
```

The expected local addresses are:

-   React: `http://localhost:5173/`
-   Django: `http://127.0.0.1:8000/`
-   Django Admin: `http://127.0.0.1:8000/admin/`
-   Todo API: `http://127.0.0.1:8000/api/todos/`

## 15. Environment and Security Rules

For this learning project:

-   Use SQLite initially.
-   Keep Django's `SECRET_KEY` out of public repositories.
-   Keep `DEBUG = True` only for local development.
-   Do not commit the virtual environment, database file, or secret
    environment files.
-   Add an appropriate `.gitignore`.
-   Do not hardcode passwords or API secrets.
-   Do not add production deployment complexity yet.

## 16. Instructions for the AI Coding Agent (OpenAI CLI)

Follow these instructions carefully while creating the project:

1.  First inspect the current working directory. If it already contains
    files, do not overwrite or delete them without asking.
2.  Explain the proposed implementation briefly, then create the project
    files.
3.  Build the backend first: Django project, app, model, admin
    registration, serializer, ViewSet, router, CORS configuration, and
    tests.
4.  Verify the backend with Django checks, migrations, and tests.
5.  Build the React frontend and connect it to the working API.
6.  Run the frontend build to identify compilation errors.
7.  Fix errors rather than hiding or ignoring them.
8.  Keep code beginner-friendly, modular, and readable.
9.  Add short comments only where they help explain non-obvious logic.
10. Do not introduce FastAPI, Docker, Redux, Celery, PostgreSQL, JWT, or
    other unnecessary tools in this first version.
11. Do not claim that a command or test passed unless you actually ran
    it and checked its result.
12. If a command requires a decision or permission, explain why and ask
    before proceeding.
13. Do not leave placeholder functions or unfinished TODO comments in
    required features.
14. At the end, provide:
    -   A summary of the files created.
    -   The packages installed.
    -   The commands to start the backend and frontend.
    -   The local URLs.
    -   The tests run and their actual results.
    -   Any remaining limitations.

## 17. Definition of Done

The project is complete when all of the following work:

-   [ ] Django backend starts successfully.
-   [ ] Django Admin opens and the Todo model is manageable.
-   [ ] Database migrations run successfully.
-   [ ] GET returns the todo list.
-   [ ] POST creates a todo.
-   [ ] GET by ID returns one todo.
-   [ ] PUT/PATCH update a todo.
-   [ ] DELETE removes a todo.
-   [ ] React loads data from the Django API.
-   [ ] React can create, edit, complete, and delete todos.
-   [ ] Loading, empty, validation, and error states are handled.
-   [ ] Backend tests pass.
-   [ ] Frontend production build succeeds.

------------------------------------------------------------------------

## Final Instruction

Build this as a **small but complete learning project**, not as an
enterprise application. Prioritize a working end-to-end CRUD flow, clean
separation between backend and frontend, and code that a beginner can
understand and explain.
