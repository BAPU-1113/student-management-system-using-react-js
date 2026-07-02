# Student Management System

A React + Redux student management app with a `json-server` backend, CRUD
operations, sorting/filtering, simple authentication, and Bootstrap styling.

## Folder Structure

```
student-management-system/
├── db.json                        # json-server mock database (students + users)
├── package.json
├── .env                            # REACT_APP_API_URL
├── public/
│   ├── index.html
│   └── manifest.json
└── src/
    ├── index.js                    # ReactDOM root, Provider + BrowserRouter
    ├── index.css                   # Global styles
    ├── App.js                      # Routes
    ├── components/
    │   ├── Navbar.js
    │   ├── Login.js
    │   ├── PrivateRoute.js
    │   ├── StudentList.js          # fetch + sort + filter + search
    │   ├── StudentDetails.js       # inline edit (update) + delete
    │   └── StudentForm.js          # add student
    ├── redux/
    │   ├── store.js                # createStore + thunk middleware
    │   ├── actionTypes.js
    │   ├── actions/
    │   │   ├── studentActions.js   # fetchStudents / addStudent / updateStudent / deleteStudent
    │   │   └── authActions.js      # login / logout / loadAuthFromStorage
    │   └── reducers/
    │       ├── index.js            # combineReducers -> studentState, authState
    │       ├── studentReducer.js
    │       └── authReducer.js
    └── services/
        └── api.js                  # axios instance pointed at json-server
```

## Setup & Run

> **Note:** This project was hand-scaffolded (network access wasn't available
> during generation, so `create-react-app` couldn't be run directly). It's a
> standard CRA-shaped project — just install dependencies and it works the
> same as if `npx create-react-app` had generated it.

1. **Install dependencies**
   ```bash
   cd student-management-system
   npm install
   ```

2. **Run the backend (json-server) and the frontend together**
   ```bash
   npm run dev
   ```
   This runs `json-server --watch db.json --port 5000` and `react-scripts start`
   concurrently.

   Or run them separately in two terminals:
   ```bash
   npm run server   # http://localhost:5000
   npm start        # http://localhost:3000
   ```

3. **Login**
   Demo credentials (from `db.json`):
   - Username: `admin`
   - Password: `admin123`

   Viewing the student list is public; adding, editing, and deleting students
   requires signing in.

## API Routes (json-server)

| Method | Route            | Description          |
|--------|------------------|-----------------------|
| GET    | /students        | List all students     |
| POST   | /students        | Add a student         |
| PUT    | /students/:id    | Update a student      |
| DELETE | /students/:id    | Delete a student      |
| GET    | /users?username=&password= | Login lookup |

## Features Implemented

- **Redux**: actions, reducers, thunks (`redux-thunk`) for async CRUD + auth
- **CRUD**: fetch / add / update / delete students, all synced to json-server
- **Sorting**: by name or roll number, ascending/descending
- **Filtering**: by class, plus free-text search by name/roll number
- **Auth**: simple username/password check against `db.json`, session persisted
  in `localStorage`, protected `/add` route via `PrivateRoute`, edit/delete
  actions hidden when signed out
- **Bootstrap 5**: navbar, cards, forms, tables, buttons, alerts
