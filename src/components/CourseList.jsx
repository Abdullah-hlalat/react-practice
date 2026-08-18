import CourseCard from "./CourseCard"

function CourseList({ courses }) {
  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard key={course.id} {...course} />
      ))}
    </div>
  )
}

export default CourseList