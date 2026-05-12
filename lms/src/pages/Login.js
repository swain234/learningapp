import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import loginImg from "../assets/login.png";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("email", email); 
      setIsLoggedIn(true);
      navigate(location.state?.redirectTo || "/");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row w-50 shadow bg-white">
        <div className="col-md-6 p-5">
          <h3>Welcome back</h3>

          {error && <p className="text-danger">{error}</p>}

          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100" onClick={handleLogin}>
            Sign In
          </button>

          <p className="text-center mt-3 mb-0">
            Don’t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>

        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center">
          <img src={loginImg} alt="login" className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default Login;
