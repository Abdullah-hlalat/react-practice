import { useEffect, useState } from "react"

const emptyForm = {
  name: "",
  instructor: "",
  status: "Active",
  hours: ""
}

function CourseForm({
  editingCourse,
  onSubmit,
  onCancel,
  submitting
}) {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingCourse) {
      setFormData({
        name: editingCourse.name,
        instructor: editingCourse.instructor,
        status: editingCourse.status,
        hours: editingCourse.hours
      })
    } else {
      setFormData(emptyForm)
    }

    setErrors({})
  }, [editingCourse])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })

    setErrors({
      ...errors,
      [name]: ""
    })
  }

  function validateForm() {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Course name is required"
    }

    if (!formData.instructor.trim()) {
      newErrors.instructor = "Instructor is required"
    }

    const hours = Number(formData.hours)

    if (!formData.hours) {
      newErrors.hours = "Credit hours are required"
    } else if (!Number.isInteger(hours) || hours < 1 || hours > 6) {
      newErrors.hours = "Hours must be an integer between 1 and 6"
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    const courseData = {
      name: formData.name.trim(),
      instructor: formData.instructor.trim(),
      status: formData.status,
      hours: Number(formData.hours)
    }

    const success = await onSubmit(courseData)

    if (success && !editingCourse) {
      setFormData(emptyForm)
      setErrors({})
    }
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <h2>
        {editingCourse ? "Edit Course" : "Add New Course"}
      </h2>

      <div className="form-group">
        <label htmlFor="name">Course Name</label>

        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter course name"
        />

        {errors.name && (
          <span className="field-error">{errors.name}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="instructor">Instructor</label>

        <input
          id="instructor"
          name="instructor"
          type="text"
          value={formData.instructor}
          onChange={handleChange}
          placeholder="Enter instructor name"
        />

        {errors.instructor && (
          <span className="field-error">
            {errors.instructor}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>

        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="hours">Credit Hours</label>

        <input
          id="hours"
          name="hours"
          type="number"
          min="1"
          max="6"
          value={formData.hours}
          onChange={handleChange}
          placeholder="Enter credit hours"
        />

        {errors.hours && (
          <span className="field-error">{errors.hours}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting
            ? "Saving..."
            : editingCourse
              ? "Update Course"
              : "Add Course"}
        </button>

        {editingCourse && (
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default CourseForm