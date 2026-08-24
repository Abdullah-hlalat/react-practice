import { useEffect, useState } from "react"
import Header from "./components/Header"
import CourseForm from "./components/CourseForm"
import CourseList from "./components/CourseList"
import {
  createCourse,
  deleteCourse,
  getCourse,
  getCourses,
  updateCourse
} from "./services/api"
import "./App.css"

function App() {
  const [courses, setCourses] = useState([])
  const [show, setShow] = useState(true)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [editingCourse, setEditingCourse] = useState(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    loadCourses()
  }, [])

  async function loadCourses() {
    setLoading(true)
    setError("")

    try {
      const data = await getCourses()
      setCourses(data.courses)
    } catch (requestError) {
      setError(
        requestError.message ||
        "Unable to load courses"
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleFormSubmit(courseData) {
    setSubmitting(true)
    setError("")
    setSuccess("")

    try {
      if (editingCourse) {
        const data = await updateCourse(
          editingCourse.id,
          courseData
        )

        setCourses((currentCourses) =>
          currentCourses.map((course) =>
            course.id === editingCourse.id
              ? data.course
              : course
          )
        )

        setEditingCourse(null)
        setSuccess("Course updated successfully")
      } else {
        const data = await createCourse(courseData)

        setCourses((currentCourses) => [
          ...currentCourses,
          data.course
        ])

        setSuccess("Course added successfully")
      }

      setShow(true)
      return true
    } catch (requestError) {
      setError(
        requestError.message ||
        "Unable to save the course"
      )

      return false
    } finally {
      setSubmitting(false)
    }
  }

  async function handleEdit(course) {
    setError("")
    setSuccess("")

    try {
      const data = await getCourse(course.id)
      setEditingCourse(data.course)

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      })
    } catch (requestError) {
      setError(
        requestError.message ||
        "Unable to retrieve the course"
      )
    }
  }

  async function handleDelete(courseId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    )

    if (!confirmed) {
      return
    }

    setDeletingId(courseId)
    setError("")
    setSuccess("")

    try {
      await deleteCourse(courseId)

      setCourses((currentCourses) =>
        currentCourses.filter(
          (course) => course.id !== courseId
        )
      )

      if (editingCourse?.id === courseId) {
        setEditingCourse(null)
      }

      setSuccess("Course deleted successfully")
    } catch (requestError) {
      setError(
        requestError.message ||
        "Unable to delete the course"
      )
    } finally {
      setDeletingId(null)
    }
  }

  function handleCancelEdit() {
    setEditingCourse(null)
    setError("")
    setSuccess("")
  }

  return (
    <main>
      <Header />

      <CourseForm
        editingCourse={editingCourse}
        onSubmit={handleFormSubmit}
        onCancel={handleCancelEdit}
        submitting={submitting}
      />

      {error && (
        <p className="message error-message">
          {error}
        </p>
      )}

      {success && (
        <p className="message success-message">
          {success}
        </p>
      )}

      <button
        className="toggle-button"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide Courses" : "Show Courses"}
      </button>

      {loading && (
        <p className="loading-message">
          Loading courses...
        </p>
      )}

      {show && !loading && (
        <CourseList
          courses={courses}
          onEdit={handleEdit}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </main>
  )
}

export default App