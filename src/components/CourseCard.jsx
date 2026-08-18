function CourseCard({ name, instructor, status }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Instructor: {instructor}</p>
      <p>Status: {status}</p>
    </div>
  )
}

export default CourseCard