function CourseCard({
  id,
  name,
  instructor,
  status,
  hours,
  onEdit,
  onDelete,
  deletingId
}) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>Instructor: {instructor}</p>
      <p>Status: {status}</p>
      <p>Hours: {hours}</p>

      <div className="card-actions">
        <button
          type="button"
          className="edit-button"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={onDelete}
          disabled={deletingId === id}
        >
          {deletingId === id ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  )
}

export default CourseCard