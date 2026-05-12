import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css"; 

function Footer() {
  return (
<footer
  style={{ backgroundColor: "#110110" }} 
  className="text-white pt-5 pb-4"
>
      <div className="container">
        <div className="row">

          <div className="col-md-3 mb-4">
            <h5 className="text-uppercase mb-3">About Us</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Our Mission</a></li>
              <li><a href="#" className="text-white text-decoration-none">Instructors</a></li>
              <li><a href="#" className="text-white text-decoration-none">Partnerships</a></li>
              <li><a href="#" className="text-white text-decoration-none">Press & Media</a></li>
              <li><a href="#" className="text-white text-decoration-none">Careers</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="text-uppercase mb-3">Student Support</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">FAQs</a></li>
              <li><a href="#" className="text-white text-decoration-none">Course Catalog</a></li>
              <li><a href="#" className="text-white text-decoration-none">Track Progress</a></li>
              <li><a href="#" className="text-white text-decoration-none">Payment Options</a></li>
              <li><a href="#" className="text-white text-decoration-none">Certificate Verification</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="text-uppercase mb-3">Learning Resources</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Webinars</a></li>
              <li><a href="#" className="text-white text-decoration-none">E-books</a></li>
              <li><a href="#" className="text-white text-decoration-none">Tutorials</a></li>
              <li><a href="#" className="text-white text-decoration-none">Community Forum</a></li>
              <li><a href="#" className="text-white text-decoration-none">Help Center</a></li>
            </ul>
          </div>

          
          <div className="col-md-3 mb-4">
            <h5 className="text-uppercase mb-3">Connect With Us</h5>
            <div className="mb-3">
              <a href="#" className="text-white me-2 fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white me-2 fs-5"><i className="bi bi-x"></i></a>
              <a href="#" className="text-white me-2 fs-5"><i className="bi bi-youtube"></i></a>
              <a href="#" className="text-white me-2 fs-5"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-white me-2 fs-5"><i className="bi bi-instagram"></i></a>
            </div>
            <p className="small mb-2">
              Get updates on new courses and eLearning tips. Subscribe to our newsletter!
            </p>
              <div className="logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
          alt="logo"
        />
        <span>Learny</span>
      </div>
          </div>

        </div>

        <hr className="bg-secondary" />

        <div className="text-center pt-3">
          <p className="mb-0">&copy; 2026 eLearning Platform. All Rights Reserved.</p>
        </div>
      </div>
      
    </footer>
  );
}

export default Footer;
