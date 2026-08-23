from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from course_routes import router as course_router

app = FastAPI(
    title="Course Management API",
    description="A FastAPI backend for managing courses",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/", tags=["Home"])
def home():
    return {
        "message": "Welcome to the Course Management API"
    }


app.include_router(course_router)