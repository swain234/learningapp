import "./Navbar.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link, useNavigate } from "react-router-dom";

function UserNavbar({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("email");
    setIsLoggedIn(false);
    navigate("/"); 
  };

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
        <span className="user-email">
          <i className="bi bi-person-circle"></i> {email}
        </span>

        <button className="auth-btn logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default UserNavbar;
