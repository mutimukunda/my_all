import React, { useState } from "react";
import axios from "axios";

export default function Add() {
  const [currentData, newData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function handleChanges(e) {
    newData({ ...currentData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("http://localhost:9000/add", currentData)
      .then(function () {
        alert("Student added successfully");
        newData({ name: "", email: "", phone: "" }); // clear form
      });
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        
        <div className="col-md-5">
          <div className="card shadow p-4">
            
            <h3 className="text-center mb-4">Register Student</h3>

            <form onSubmit={handleSubmit}>
              
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={currentData.name}
                  onChange={handleChanges}
                  className="form-control"
                  placeholder="Enter name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={currentData.email}
                  onChange={handleChanges}
                  className="form-control"
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="number"
                  name="phone"
                  value={currentData.phone}
                  onChange={handleChanges}
                  className="form-control"
                  placeholder="Enter phone"
                  required
                />
              </div>

              <button className="btn btn-success w-100">
                Register
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}