from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class CourseCreate(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True
    )

    name: str = Field(
        min_length=2,
        max_length=100
    )

    instructor: str = Field(
        min_length=2,
        max_length=100
    )

    status: Literal[
        "Active",
        "Completed"
    ] = "Active"

    hours: int = Field(
        ge=1,
        le=6
    )