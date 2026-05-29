import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Update() {
  const [currentForm, newForm] = useState({ name: "", email: "", phone: "" });
  const [currentStudents, newStudent] = useState([]);
  const [currentEditing, newEditing] = useState(null);

  useEffect(function () {
    handleFetch();
  }, []);

  function handleFetch() {
    axios.get("http://localhost:9000/select").then(function (result) {
      newStudent(result.data);
    });
  }

  function handleForm(e) {
    newForm({ ...currentForm, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!currentEditing) {
      alert("Please select a student to update");
      return;
    }

    axios
      .put(`http://localhost:9000/update/${currentEditing.id}`, currentForm)
      .then(function () {
        alert("Student updated successfully");
        handleFetch();
        newForm({ name: "", email: "", phone: "" });
        newEditing(null);
      });
  }

  function handleEdit(x) {
    newEditing(x);
    newForm({
      name: x.name,
      email: x.email,
      phone: x.phone,
    });
  }

  return (
    <div className="container mt-5">
      <div className="row">
        
        {/* FORM SECTION */}
        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4 className="text-center mb-3">Update Student</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={currentForm.name}
                  onChange={handleForm}
                  className="form-control"
                  placeholder="Enter name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={currentForm.email}
                  onChange={handleForm}
                  className="form-control"
                  placeholder="Enter email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="number"
                  name="phone"
                  value={currentForm.phone}
                  onChange={handleForm}
                  className="form-control"
                  placeholder="Enter phone"
                />
              </div>

              <button className="btn btn-primary w-100">
                Update Student
              </button>
            </form>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="col-md-8">
          <div className="card shadow p-4">
            <h4 className="mb-3">Student List</h4>

            {currentStudents.length > 0 ? (
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {currentStudents.map(function (x) {
                    return (
                      <tr key={x.id}>
                        <td>{x.id}</td>
                        <td>{x.name}</td>
                        <td>{x.email}</td>
                        <td>{x.phone}</td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={function () {
                              handleEdit(x);
                            }}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="alert alert-danger text-center">
                No students found in database
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}