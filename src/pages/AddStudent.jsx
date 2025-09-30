import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./StudentDashboard.css";

function AddStudent({ addStudent }) {
  const [form, setForm] = useState({ name: "", course: "", email: "" });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim() || !form.course.trim() || !emailRegex.test(form.email)) {
      alert("Please enter valid values for name, course and a valid email.");
      return;
    }

    setSaving(true);
    addStudent({
      name: form.name.trim(),
      course: form.course.trim(),
      email: form.email.trim(),
    });

    setTimeout(() => {
      setForm({ name: "", course: "", email: "" });
      setSaving(false);
    }, 300);
  };

  return (
    <div className="form-card-container mb-4">
      <div className="form-card shadow p-4 rounded">
        <h2 className="text-center mb-3">➕ Add New Student</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              name="name"
              className="form-control"
              placeholder="Ex: Aarav Sharma"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Course</label>
            <input
              name="course"
              className="form-control"
              placeholder="Ex: B.Tech"
              value={form.course}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={saving}>
            {saving ? "Adding..." : "Add Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
