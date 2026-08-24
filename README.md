# Full-Stack Course Management Application

A full-stack Course Management application built using React and FastAPI.

## Features

- Display courses using GET
- Add courses using POST
- Edit courses using PUT
- Delete courses using DELETE
- React form with frontend validation
- Backend validation using Pydantic
- Loading, success, and error messages
- CORS configuration
- Swagger UI documentation
- Organized frontend API service layer

## Project Structure

```text
react-practice/
├── backend/
│   ├── main.py
│   ├── course_routes.py
│   ├── models.py
│   ├── data.py
│   └── requirements.txt
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── CourseCard.jsx
│   │   ├── CourseList.jsx
│   │   └── CourseForm.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
└── package.json
```

## Run the Backend

```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

FastAPI:

```text
http://127.0.0.1:8000
```

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

## Run the Frontend

Open another terminal in the main project folder:

```bash
npm install
npm run dev
```

React:

```text
http://localhost:5173
```

Both applications must run at the same time.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/courses` | Retrieve all courses |
| GET | `/courses/{course_id}` | Retrieve one course |
| POST | `/courses` | Create a course |
| PUT | `/courses/{course_id}` | Update a course |
| DELETE | `/courses/{course_id}` | Delete a course |

## Validation

The React form validates required fields and ensures that credit hours are between 1 and 6.

FastAPI independently validates incoming data using Pydantic.

## CORS

CORS allows React on port 5173 to communicate with FastAPI on port 8000.

## Data Storage

The backend uses temporary Python lists. Data resets when the FastAPI server restarts.