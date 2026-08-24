const API_URL = "http://127.0.0.1:8000/courses"


async function handleResponse(response) {
  const data = await response.json()

  if (!response.ok) {
    let errorMessage = "Something went wrong"

    if (data.detail) {
      if (typeof data.detail === "string") {
        errorMessage = data.detail
      } else {
        errorMessage = "Please check the entered data"
      }
    }

    throw new Error(errorMessage)
  }

  return data
}


export async function getCourses() {
  const response = await fetch(API_URL)

  return handleResponse(response)
}


export async function getCourse(courseId) {
  const response = await fetch(`${API_URL}/${courseId}`)

  return handleResponse(response)
}


export async function createCourse(courseData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(courseData)
  })

  return handleResponse(response)
}


export async function updateCourse(courseId, courseData) {
  const response = await fetch(`${API_URL}/${courseId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(courseData)
  })

  return handleResponse(response)
}


export async function deleteCourse(courseId) {
  const response = await fetch(`${API_URL}/${courseId}`, {
    method: "DELETE"
  })

  return handleResponse(response)
}