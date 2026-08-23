from pydantic import BaseModel, Field


class CourseCreate(BaseModel):
    name: str
    instructor: str
    status: str = "Active"
    hours: int = Field(gt=0)