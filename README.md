# Course Management Project

A full-stack Course Management application built using React and FastAPI.

## Project Features

- Display all courses
- Retrieve a course by ID
- Filter courses by instructor
- Limit the number of returned courses
- Create a new course
- Update an existing course
- Delete a course
- Validate incoming data using Pydantic
- Handle missing courses using HTTP 404 errors
- Test API endpoints using Swagger UI
- Connect the React frontend to the FastAPI backend

## Technologies

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic

## Project Structure

```text
react-practice/
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── data.py
│   ├── course_routes.py
│   └── requirements.txt
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── CourseList.jsx
│   │   └── CourseCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md