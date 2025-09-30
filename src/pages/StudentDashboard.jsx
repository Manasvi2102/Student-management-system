import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";
import janvi from "../assets/janvi.jpg";

const defaultStudents = [
  { id: 1, name: "Meet Patel", course: "Full Stack Development", email: "mp4297965@gmail.com" },
  { id: 2, name: "Manasvi Jetavat", course: "Full Stack Development", email: "manasvijetavat6@gmail.com" },
  { id: 3, name: "Yash Patel", course: "Full Stack Development", email: "yashpatel@gmail.com" },
];

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: "", course: "", email: "" });
  const [newlyAddedId, setNewlyAddedId] = useState(null);
  const [editMode, setEditMode] = useState({}); // track edit state per student

  // Load students
  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved && saved !== "[]") {
      try {
        setStudents(JSON.parse(saved));
      } catch (err) {
        setStudents(defaultStudents);
        localStorage.setItem("students", JSON.stringify(defaultStudents));
      }
    } else {
      setStudents(defaultStudents);
      localStorage.setItem("students", JSON.stringify(defaultStudents));
    }
  }, []);

  // Save students
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students]);

  // Add
  const addStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.course || !newStudent.email) return;
    const maxId = students.length ? Math.max(...students.map((s) => s.id)) : 0;
    const studentWithId = { ...newStudent, id: maxId + 1 };
    setStudents([...students, studentWithId]);

    setNewlyAddedId(studentWithId.id);
    setTimeout(() => setNewlyAddedId(null), 1800);

    setNewStudent({ name: "", course: "", email: "" });
  };

  // Update field
  const updateStudent = (id, key, value) => {
    setStudents(students.map((s) => (s.id === id ? { ...s, [key]: value } : s)));
  };

  // Delete
  const deleteStudent = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    setStudents(students.filter((s) => s.id !== id));
  };

  // Toggle Edit Mode
  const toggleEdit = (id) => {
    setEditMode((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="dashboard-bg">
      <div className="container">
        {/* Teacher Profile */}
        <section className="profile-header">
          <img src={janvi} alt="Teacher" className="profile-pic" />
          <div>
            <h2 style={{
              color:'black'
            }}>Welcome, Prof. Janvi Desai </h2>
            <p style={{ color: 'black' }}>Department: Full Stack Development | Subject: Full Stack Development</p>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <h2>Overview</h2>
          <div className="stats-grid">
            <div className="stat-card"><h3>{students.length}</h3><p>Students Enrolled</p></div>
            <div className="stat-card"><h3>5</h3><p>Courses Taught</p></div>
            <div className="stat-card"><h3>12</h3><p>Assignments Pending</p></div>
            <div className="stat-card"><h3>2</h3><p>Exams to Evaluate</p></div>
          </div>
        </section>

        {/* Manage Students */}
        <section className="students">
          <h2>Manage Students</h2>
          <form className="add-form" onSubmit={addStudent}>
            <input type="text" placeholder="Student Name" value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} />
            <input type="text" placeholder="Course" value={newStudent.course}
              onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })} />
            <input type="email" placeholder="Email" value={newStudent.email}
              onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} />
            <button type="submit">Add Student</button>
          </form>

          <table className="students-table">
            <thead>
              <tr><th>Name</th><th>Course</th><th>Email</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className={newlyAddedId === s.id ? "highlight-row" : ""}>
                  <td>
                    {editMode[s.id] ? (
                      <input className="editable-input" value={s.name}
                        onChange={(e) => updateStudent(s.id, "name", e.target.value)} />
                    ) : s.name}
                  </td>
                  <td>
                    {editMode[s.id] ? (
                      <input className="editable-input" value={s.course}
                        onChange={(e) => updateStudent(s.id, "course", e.target.value)} />
                    ) : s.course}
                  </td>
                  <td>
                    {editMode[s.id] ? (
                      <input className="editable-input" value={s.email}
                        onChange={(e) => updateStudent(s.id, "email", e.target.value)} />
                    ) : s.email}
                  </td>
                  <td className="action-buttons">
                    <button className="btn-edit" onClick={() => toggleEdit(s.id)} style={{backgroundColor:'#444468ff', color:'white'}}>
                      {editMode[s.id] ? "💾 Save" : "✏️ Edit"}
                    </button>
                    <button className="btn-delete" onClick={() => deleteStudent(s.id)} style={{backgroundColor:'#444468ff', color:'white'}}>
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Courses */}
        <section className="courses">
          <h2>Courses You Teach</h2>
          <ul>
            <li>📘 Data Structures</li>
            <li>💻 Web Development</li>
            <li>⚙️ Machine Learning</li>
            <li>📊 Database Management</li>
          </ul>
        </section>

        {/* Assignments */}
        <section className="assignments">
          <h2>Assignments Pending Review</h2>
          <div className="assignment-card">Rohan Gupta - Web Dev Project</div>
          <div className="assignment-card">Priya Verma - Case Study Report</div>
        </section>

        {/* Messages */}
        <section className="messages">
          <h2>Student Queries</h2>
          <div className="message-card"><strong>Aarav Sharma:</strong> Can you explain AVL trees again?</div>
          <div className="message-card"><strong>Priya Verma:</strong> When is the next assignment due?</div>
        </section>

        {/* Announcements */}
        <section className="announcements">
          <h2>Announcements</h2>
          <ul>
            <li>📢 Mid-Sem exam evaluation will be done by 15th Oct.</li>
            <li>📝 Project viva scheduled for 20th Oct.</li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© {new Date().getFullYear()} Teacher Dashboard | University</p>
        </footer>
      </div>
    </div>
  );
}

export default StudentDashboard;
