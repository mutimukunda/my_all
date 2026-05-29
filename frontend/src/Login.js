import axios from "axios";
import { useState } from "react";

export default function Login() {
  const [currentData, newData] = useState({
    username: "",
    password: "",
  });

  function handleChange(e) {
    newData({ ...currentData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    axios.post("http://localhost:9000/login", currentData)
      .then(function (res) {
        alert(res.data);
      });
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-4">
          <div className="card shadow p-4">

            <h3 className="text-center mb-4">Login</h3>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  name="username"
                  value={currentData.username}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter username"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={currentData.password}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter password"
                  required
                />
              </div>

              <button className="btn btn-primary w-100">
                Login
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}