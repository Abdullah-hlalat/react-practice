import CourseCard from "./CourseCard"

function CourseList({
  courses,
  onEdit,
  onDelete,
  deletingId
}) {
  if (courses.length === 0) {
    return <p className="empty-message">No courses found.</p>
  }

  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          {...course}
          onEdit={() => onEdit(course)}
          onDelete={() => onDelete(course.id)}
          deletingId={deletingId}
        />
      ))}
    </div>
  )
}

export default CourseList