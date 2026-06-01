# TodoX

A full-stack todo list application built with **React** (frontend) and **Django REST Framework** (backend).

## Features

- **User Authentication** — Register & login with session-based auth (auto-registers new users)
- **CRUD Operations** — Create, read, update, and delete todos
- **Status Management** — Toggle between In Progress, Completed, and Archived
- **Search** — Real-time search across todo titles and descriptions
- **Filter Tabs** — Filter by All, Completed, In Progress, Archived with live counts
- **Persistent Storage** — SQLite database via Django, data persists across sessions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router, MUI Icons |
| State | React Context + useReducer |
| Backend | Django 6, Django REST Framework |
| Database | SQLite |
| Styling | Vanilla CSS |

## Project Structure

```
todolist/
├── src/                          # React frontend
│   ├── components/
│   │   ├── home/
│   │   │   ├── Filters.jsx       # Filter tabs (All/Completed/InProgress/Archived)
│   │   │   ├── Header.jsx        # Logo + New button + Logout
│   │   │   ├── SearchBar.jsx     # Search input
│   │   │   └── Todos.jsx         # Todo card list
│   │   └── login/
│   │       └── LoginCard.jsx     # Login form
│   ├── pages/
│   │   ├── Home.jsx              # Home page (API calls + state)
│   │   ├── Login.jsx             # Login page
│   │   ├── home.css              # Home styles
│   │   └── login.css             # Login styles
│   ├── recoil/
│   │   └── userInfoAtom.js       # User auth context
│   ├── App.js                    # Routes + auth guard
│   ├── index.js                  # Entry point
│   └── index.css                 # Global styles
├── backend/                      # Django backend
│   ├── api/
│   │   ├── models.py             # Todo model
│   │   ├── serializers.py        # DRF serializer
│   │   ├── views.py              # Auth + CRUD views
│   │   └── urls.py               # API routes
│   ├── todobackend/
│   │   ├── settings.py           # Django config
│   │   └── urls.py               # Root URL config
│   └── manage.py
└── package.json
```

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/register/` | Register a new user |
| POST | `/api/login/` | Login (auto-registers if new) |
| POST | `/api/logout/` | Logout |
| GET | `/api/todos/` | List user's todos |
| POST | `/api/todos/` | Create a todo |
| PUT | `/api/todos/<id>/` | Update a todo |
| DELETE | `/api/todos/<id>/` | Delete a todo |

## Getting Started

### Prerequisites

- Node.js (v18+)
- Python (3.10+)
- pip

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/Kasi-ab/Todo-List.git
   cd Todo-List
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   pip install django djangorestframework django-cors-headers
   ```

4. **Run database migrations**
   ```bash
   cd backend
   python manage.py migrate
   cd ..
   ```

5. **Start the backend** (port 8000)
   ```bash
   cd backend
   python manage.py runserver 8000
   ```

6. **Start the frontend** (port 3000) — in a new terminal
   ```bash
   npm start
   ```

7. Open `http://localhost:3000` — login with any username/password (auto-registers).

## Todo Object Shape

```json
{
  "id": 1,
  "title": "Design landing page",
  "description": "Create wireframes and mockups",
  "status": "inprogress",
  "created_at": "2026-05-31T17:00:00Z"
}
```

Status values: `inprogress` | `completed` | `archived`
