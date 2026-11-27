
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    year: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";
    if (!/^[0-9]{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.course) newErrors.course = "Please select a course";
    if (!form.year) newErrors.year = "Please select a year";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editingId) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingId ? { ...form, id: editingId } : student
        )
      );
      setEditingId(null);
    } else {
      setStudents((prev) => [...prev, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", email: "", phone: "", course: "", year: "" });
    setErrors({});
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year,
    });
    setEditingId(student.id);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) => prev.filter((student) => student.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ name: "", email: "", phone: "", course: "", year: "" });
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", email: "", phone: "", course: "", year: "" });
    setErrors({});
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>Student<span className="brand-light">Hub</span></span>
        </div>
        <span className="topbar-label">STUDENT MANAGEMENT SYSTEM</span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">STUDENT ADMINISTRATION</p>
            <h1>Student Management</h1>
            <p className="subtitle">
              Register, organize, and manage student information in one place.
            </p>
          </div>
          <div className="welcome-icon">🎓</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple">👥</div>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">📚</div>
            <div>
              <p>Available Courses</p>
              <h2>5</h2>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">✏️</div>
            <div>
              <p>Records Displayed</p>
              <h2>{filteredStudents.length}</h2>
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STUDENT DETAILS</p>
              <h2>{editingId ? "Update Student" : "Register New Student"}</h2>
            </div>
            <span className="form-badge">{editingId ? "EDIT MODE" : "NEW ENTRY"}</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter student's full name"
                />
                {errors.name && <small>{errors.name}</small>}
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                />
                {errors.email && <small>{errors.email}</small>}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  maxLength="10"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <small>{errors.phone}</small>}
              </div>

              <div className="field">
                <label htmlFor="course">Course</label>
                <select
                  id="course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                >
                  <option value="">Select course</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Computer Engineering">Computer Engineering</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Electronics">Electronics</option>
                </select>
                {errors.course && <small>{errors.course}</small>}
              </div>

              <div className="field">
                <label htmlFor="year">Academic Year</label>
                <select
                  id="year"
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                >
                  <option value="">Select academic year</option>
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Final Year">Final Year</option>
                </select>
                {errors.year && <small>{errors.year}</small>}
              </div>
            </div>

            <div className="form-actions">
              {editingId && (
                <button type="button" className="cancel-btn" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
              <button type="submit" className="submit-btn">
                {editingId ? "Save Changes" : "+ Register Student"}
              </button>
            </div>
          </form>
        </section>

        <section className="students-section">
          <div className="list-heading">
            <div>
              <p className="eyebrow">DATABASE</p>
              <h2>Registered Students</h2>
            </div>
            <input
              className="search"
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filteredStudents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>{students.length === 0 ? "No students registered yet" : "No matching students found"}</h3>
              <p>
                {students.length === 0
                  ? "Add your first student using the registration form above."
                  : "Try searching with a different name, email, or course."}
              </p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Contact</th>
                    <th>Course</th>
                    <th>Academic Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-name">
                          <div className="avatar">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{student.name}</strong>
                        </div>
                      </td>
                      <td>
                        <div>{student.email}</div>
                        <span className="phone-text">{student.phone}</span>
                      </td>
                      <td>{student.course}</td>
                      <td><span className="year-badge">{student.year}</span></td>
                      <td>
                        <div className="actions">
                          <button className="edit-btn" onClick={() => handleEdit(student)}>
                            Edit
                          </button>
                          <button className="delete-btn" onClick={() => handleDelete(student.id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer>
          <p>StudentHub · Student Registration & Management App</p>
          <span>Built with React.js</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
