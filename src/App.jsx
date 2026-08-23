import { useEffect, useState } from "react"
import Header from "./components/Header"
import CourseList from "./components/CourseList"
import "./App.css"

function App() {
  const [show, setShow] = useState(true)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("http://127.0.0.1:8000/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to retrieve courses")
        }

        return response.json()
      })
      .then((data) => {
        setCourses(data.courses)
        setLoading(false)
      })
      .catch(() => {
        setError("Could not connect to the FastAPI backend")
        setLoading(false)
      })
  }, [])

  return (
    <main>
      <Header />

      <button onClick={() => setShow(!show)}>
        Show / Hide Courses
      </button>

      {loading && <p>Loading courses...</p>}

      {error && <p>{error}</p>}

      {show && !loading && !error && (
        <CourseList courses={courses} />
      )}
    </main>
  )
}

export default App