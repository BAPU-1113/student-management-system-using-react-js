import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateStudent, deleteStudent } from "../redux/actions/studentActions";

// Displays a single student row/card. Handles inline editing (update)
// and deletion. `student.id` is the unique identifier used for all
// server + store operations.
const StudentDetails = ({ student }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.authState);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: student.name,
    rollNumber: student.rollNumber,
    class: student.class,
    email: student.email || "",
    phone: student.phone || "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // student.id is the unique identifier ensuring we update the correct record
      await dispatch(updateStudent(student.id, { ...student, ...formData }));
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update student:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete ${student.name}? This cannot be undone.`)) {
      try {
        await dispatch(deleteStudent(student.id));
      } catch (err) {
        console.error("Failed to delete student:", err);
      }
    }
  };

  if (isEditing) {
    return (
      <tr>
        <td colSpan="6">
          <form onSubmit={handleUpdate} className="row g-2 align-items-center py-2">
            <div className="col-md-3">
              <input
                className="form-control form-control-sm"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                className="form-control form-control-sm"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Roll No."
                required
              />
            </div>
            <div className="col-md-2">
              <input
                className="form-control form-control-sm"
                name="class"
                value={formData.class}
                onChange={handleChange}
                placeholder="Class"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                className="form-control form-control-sm"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
              />
            </div>
            <div className="col-md-3 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-success btn-sm"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </td>
      </tr>
    );
  }

  return (
    <tr>
      <td>{student.rollNumber}</td>
      <td>{student.name}</td>
      <td>{student.class}</td>
      <td>{student.email || "-"}</td>
      <td>{student.phone || "-"}</td>
      <td className="text-end">
        {isAuthenticated && (
          <>
            <button
              className="btn btn-outline-primary btn-sm me-2"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleDelete}
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

export default StudentDetails;
