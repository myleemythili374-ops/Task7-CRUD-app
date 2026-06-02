import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ADD STUDENT
  const addStudent = () => {
    if (name.trim() === "") return;

    setStudents([...students, name]);
    setName("");
  };

  // DELETE STUDENT
  const deleteStudent = (index) => {
    const newList = students.filter((_, i) => i !== index);
    setStudents(newList);
  };

  // EDIT STUDENT
  const editStudent = (index) => {
    setName(students[index]);
    setEditIndex(index);
  };

  // UPDATE STUDENT
  const updateStudent = () => {
    const updatedList = students.map((item, index) =>
      index === editIndex ? name : item
    );

    setStudents(updatedList);
    setName("");
    setEditIndex(null);
  };

  return (
    <div className="container">
      <h1>CRUD App - Student List</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {editIndex === null ? (
        <button className="add" onClick={addStudent}>
          Add
        </button>
      ) : (
        <button className="update" onClick={updateStudent}>
          Update
        </button>
      )}

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student}

            <button className="edit" onClick={() => editStudent(index)}>
              Edit
            </button>

            <button className="delete" onClick={() => deleteStudent(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;