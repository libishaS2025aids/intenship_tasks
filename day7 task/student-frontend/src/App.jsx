
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/users";

function App() {

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    role: "student",
  });

  const [image, setImage] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Edit State
  const [editId, setEditId] = useState(null);

  // Local Storage State
  const [savedName, setSavedName] = useState("");
  const [savedAge, setSavedAge] = useState("");

  // GET ALL STUDENTS
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);

      setStudents(
        Array.isArray(response.data)
          ? response.data
          : response.data.users || []
      );

    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Unable to fetch students");
    }
  };

  // LOAD STUDENTS AND LOCAL STORAGE
  useEffect(() => {

    fetchStudents();

    try {
      const storedData = localStorage.getItem("studentProfile");

      if (storedData) {
        const profile = JSON.parse(storedData);

        setSavedName(profile.name || "");
        setSavedAge(String(profile.age || ""));
      }

    } catch (error) {
      console.error("Local Storage Error:", error);
    }

  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // SAVE NAME AND AGE IN LOCAL STORAGE
  const handleSaveLocal = () => {

    if (!formData.name.trim() || !formData.age) {
      alert("Please enter Name and Age!");
      return;
    }

    const profile = {
      name: formData.name.trim(),
      age: formData.age,
    };

    localStorage.setItem(
      "studentProfile",
      JSON.stringify(profile)
    );

    setSavedName(profile.name);
    setSavedAge(profile.age);

    alert("Data saved successfully!");

  };

  // GET NAME AND AGE FROM LOCAL STORAGE
  const handleGetLocal = () => {

    const storedData = localStorage.getItem("studentProfile");

    if (!storedData) {
      alert("No local data found!");
      return;
    }

    try {
      const profile = JSON.parse(storedData);

      setSavedName(profile.name || "");
      setSavedAge(String(profile.age || ""));

      alert("Data retrieved successfully!");

    } catch (error) {
      console.error("Local Storage Error:", error);
      alert("Unable to read saved data!");
    }

  };

  // CLEAR FORM
  const clearForm = () => {

    setFormData({
      name: "",
      email: "",
      age: "",
      role: "student",
    });

    setImage(null);
    setEditId(null);

    const fileInput = document.getElementById("image");

    if (fileInput) {
      fileInput.value = "";
    }

  };

  // ADD OR UPDATE STUDENT
  const handleSubmit = async (e) => {

    e.preventDefault();
    setLoading(true);

    try {

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("age", formData.age);
      data.append("role", formData.role);

      if (image) {
        data.append("image", image);
      }

      if (editId) {

        // UPDATE STUDENT
        await axios.put(`${API_URL}/${editId}`, data);

        alert("Student updated successfully!");

      } else {

        // CREATE STUDENT
        await axios.post(API_URL, data);

        alert("Student added successfully!");

      }

      clearForm();
      fetchStudents();

    } catch (error) {

      console.error("Submit Error:", error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };

  // EDIT STUDENT
  const handleEdit = (student) => {

    setEditId(student._id);

    setFormData({
      name: student.name || "",
      email: student.email || "",
      age: String(student.age || ""),
      role: student.role || "student",
    });

    setImage(null);

    document.getElementById("student-form").scrollIntoView({
      behavior: "smooth",
    });

  };

  // DELETE STUDENT
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Do you want to delete this student?"
    );

    if (confirmDelete) {

      try {

        await axios.delete(`${API_URL}/${id}`, {
          data: { role: "admin" },
        });

        alert("Student deleted successfully!");

        fetchStudents();

      } catch (error) {

        console.error("Delete Error:", error);

        alert(
          error.response?.data?.message ||
          "Unable to delete student"
        );

      }

    }

  };

  return (

    <div className="app">

      <h1>Student Management System</h1>

      <p className="subtitle">
        Add, View, Edit and Delete Student Details
      </p>

      <div className="container">

        {/* STUDENT FORM */}

        <div className="form-section" id="student-form">

          <h2>
            {editId ? "Edit Student" : "Add New Student"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Student Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              required
            />

            <label>Role</label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>

            <label>Profile Image</label>

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(e.target.files[0] || null)
              }
            />

            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : editId
                ? "Update Student"
                : "Add Student"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={clearForm}
              >
                Cancel Edit
              </button>
            )}

          </form>

          <hr />

          {/* LOCAL STORAGE */}

          <h2>Local Storage</h2>

          <button
            type="button"
            onClick={handleSaveLocal}
            disabled={!formData.name.trim() || !formData.age}
          >
            Save Name & Age
          </button>

          <button
            type="button"
            onClick={handleGetLocal}
          >
            Get Name & Age
          </button>

          {/* DISPLAY LOCAL STORAGE DATA */}

          <div className="local-data">

            <h3>Local Storage Data</h3>

            <p>Name: {savedName || "No data"}</p>

            <p>Age: {savedAge || "No data"}</p>

          </div>

        </div>

        {/* ALL STUDENTS */}

        <div className="users-section">

          <h2>All Students ({students.length})</h2>

          {students.length === 0 ? (

            <p>No students found.</p>

          ) : (

            students.map((student) => (

              <div
                className="user-card"
                key={student._id}
              >

                <img
                  src={
                    student.imageUrl ||
                    "https://placehold.co/100x100?text=No+Image"
                  }
                  alt={student.name}
                  className="profile-image"
                />

                <h3>{student.name}</h3>

                <p>Email: {student.email}</p>

                <p>Age: {student.age}</p>

                <p>Role: {student.role}</p>

                {/* EDIT BUTTON */}

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                {/* DELETE BUTTON */}

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student._id)}
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>

  );

}

export default App;
