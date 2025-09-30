import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";

function Students({ students, onUpdate, onDelete, newlyAddedId }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", course: "", email: "" });

  useEffect(() => {
    if (editingId != null) {
      const s = students.find((st) => st.id === editingId);
      if (s) setEditForm({ name: s.name, course: s.course, email: s.email });
    } else {
      setEditForm({ name: "", course: "", email: "" });
    }
  }, [editingId, students]);

  const handleEditChange = (e) =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const saveEdit = (id) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!editForm.name.trim() || !editForm.course.trim() || !emailRegex.test(editForm.email)) {
      alert("Please enter valid values before saving.");
      return;
    }
    onUpdate({
      id,
      name: editForm.name.trim(),
      course: editForm.course.trim(),
      email: editForm.email.trim(),
    });
    setEditingId(null);
  };

  return (
    <div className="students-table mt-4">
      <h2 className="mb-3">📋 Student List</h2>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-primary">
            <tr>
              <th style={{ width: 70 }}>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Email</th>
              <th style={{ width: 170 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  No students yet.
                </td>
              </tr>
            )}

            {students.map((s) => (
              <tr
                key={s.id}
                className={s.id === newlyAddedId ? "row-highlight" : ""}
              >
                <td>{s.id}</td>
                <td>
                  {editingId === s.id ? (
                    <input
                      name="name"
                      className="form-control"
                      value={editForm.name}
                      onChange={handleEditChange}
                    />
                  ) : (
                    s.name
                  )}
                </td>
                <td>
                  {editingId === s.id ? (
                    <input
                      name="course"
                      className="form-control"
                      value={editForm.course}
                      onChange={handleEditChange}
                    />
                  ) : (
                    s.course
                  )}
                </td>
                <td>
                  {editingId === s.id ? (
                    <input
                      name="email"
                      className="form-control"
                      value={editForm.email}
                      onChange={handleEditChange}
                    />
                  ) : (
                    s.email
                  )}
                </td>
                <td>
                  {editingId === s.id ? (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => saveEdit(s.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-outline-primary btn-sm me-2"
                        onClick={() => setEditingId(s.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => onDelete(s.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;
