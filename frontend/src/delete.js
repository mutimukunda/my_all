import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Delete() {
  const [currentStudents, newStudent] = useState([]);

  useEffect(function () {
    fetchStudent();
  }, []);

  function fetchStudent() {
    axios.get("http://localhost:9000/select")
      .then(function (result) {
        newStudent(result.data);
      });
  }

  function deleteStudent(id) {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios.delete(`http://localhost:9000/delete/${id}`)
        .then(function () {
          alert("Student deleted successfully");
          fetchStudent(); // 🔥 refresh list after delete
        });
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h3 className="text-center mb-4">Delete Student</h3>

        {currentStudents.length > 0 ? (
          <table className="table table-bordered table-striped table-hover">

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
                        className="btn btn-danger btn-sm"
                        onClick={function () {
                          deleteStudent(x.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        ) : (
          <div className="alert alert-warning text-center">
            No student found
          </div>
        )}

      </div>
    </div>
  );
}