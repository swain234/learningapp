import "./Navbar.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
          alt="logo"
        />
        <span>Learny</span>
      </div>

      <ul className="menu">
        <li>
          <Link to="/">
            <i className="bi bi-house-fill"></i> Home
          </Link>
        </li>
        <li>
          <Link to="/courses">
            <i className="bi bi-journal-bookmark-fill"></i> Courses
          </Link>
        </li>
        <li>
          <Link to="/about">
            <i className="bi bi-people-fill"></i> About
          </Link>
        </li>
        <li>
          <Link to="/contact">
            <i className="bi bi-envelope-fill"></i> Contact
          </Link>
        </li>
      </ul>

      <div className="auth-buttons">
        <Link to="/login">
          <button className="auth-btn login">Login</button>
        </Link>

        <Link to="/signup">
          <button className="auth-btn signup">Sign Up</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
