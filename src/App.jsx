import { useState } from "react"
import Header from "./components/Header"
import CourseList from "./components/CourseList"
import "./App.css"

function App() {
  const [show, setShow] = useState(true)

  const courses = [
    { id: 1, name: "Artificial Intelligence", instructor: "Ahmad", status: "Active" },
    { id: 2, name: "Machine Learning", instructor: "Sara", status: "Active" },
    { id: 3, name: "Web Development", instructor: "Ali", status: "Completed" }
  ]

  return (
    <main>
      <Header />

      <button onClick={() => setShow(!show)}>
        Show / Hide Courses
      </button>

      {show && <CourseList courses={courses} />}
    </main>
  )
}

export default App