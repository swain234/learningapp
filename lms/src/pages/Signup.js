import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import signupImg from "../assets/signup.png";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({ email, password })
    );

    alert("Signup successful ");
    navigate("/login");
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row w-50 shadow rounded overflow-hidden bg-white">

        <div className="col-md-6 p-5">
          <h3 className="fw-bold mb-2">Create Account</h3>
          <p className="text-muted mb-4">Sign up to get started</p>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              onChange={(e) => setPassword(e.target.value)}
            />
            <small className="text-muted">
              Password must be at least 6 characters
            </small>
          </div>

          <button
            className="btn btn-success w-100 mb-3"
            onClick={handleSignup}
          >
            Sign Up
          </button>

          <p className="text-center small">
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>

        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light">
          <img
            src={signupImg}
            alt="signup"
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
        </div>

      </div>
    </div>
  );
}

export default Signup;
