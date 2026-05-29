import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Select() {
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

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        
        <h3 className="text-center mb-4">Student List</h3>

        {currentStudents.length > 0 ? (
          <table className="table table-striped table-bordered table-hover">
            
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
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