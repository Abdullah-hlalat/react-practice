from fastapi import APIRouter, HTTPException, Query, status
from models import CourseCreate
from data import courses

router = APIRouter(
    prefix="/courses",
    tags=["Courses"]
)


@router.get("")
def get_courses(
    instructor: str | None = None,
    limit: int = Query(default=10, ge=1)
):
    filtered_courses = courses

    if instructor:
        filtered_courses = [
            course
            for course in filtered_courses
            if instructor.lower() in course["instructor"].lower()
        ]

    filtered_courses = filtered_courses[:limit]

    return {
        "message": "Courses retrieved successfully",
        "count": len(filtered_courses),
        "courses": filtered_courses
    }


@router.get("/{course_id}")
def get_course(course_id: int):
    for course in courses:
        if course["id"] == course_id:
            return {
                "message": "Course retrieved successfully",
                "course": course
            }

    raise HTTPException(
        status_code=404,
        detail="Course not found"
    )


@router.post("", status_code=status.HTTP_201_CREATED)
def create_course(course: CourseCreate):
    new_id = max(
        (item["id"] for item in courses),
        default=0
    ) + 1

    new_course = {
        "id": new_id,
        **course.model_dump()
    }

    courses.append(new_course)

    return {
        "message": "Course created successfully",
        "course": new_course
    }


@router.put("/{course_id}")
def update_course(course_id: int, updated_course: CourseCreate):
    for index, course in enumerate(courses):
        if course["id"] == course_id:
            courses[index] = {
                "id": course_id,
                **updated_course.model_dump()
            }

            return {
                "message": "Course updated successfully",
                "course": courses[index]
            }

    raise HTTPException(
        status_code=404,
        detail="Course not found"
    )


@router.delete("/{course_id}")
def delete_course(course_id: int):
    for index, course in enumerate(courses):
        if course["id"] == course_id:
            deleted_course = courses.pop(index)

            return {
                "message": "Course deleted successfully",
                "course": deleted_course
            }

    raise HTTPException(
        status_code=404,
        detail="Course not found"
    )