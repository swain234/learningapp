import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function ViewProgram() {
  const { courseName } = useParams();
  const navigate = useNavigate();

  const handleEnroll = () => {
    navigate(`/course/${courseName}`);
  };

  return (
    <div className="container my-5">
      <div className="row mb-4">
        <div className="col">
          <h2 className="fw-bold text-capitalize">{courseName} Program</h2>
          <p className="text-muted">
            Structured learning program with practical examples and projects.
          </p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="border rounded p-3">
            <h6 className="fw-bold">Duration</h6>
            <p className="mb-0 text-muted">6–8 Weeks</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="border rounded p-3">
            <h6 className="fw-bold">Level</h6>
            <p className="mb-0 text-muted">Beginner to Advanced</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="border rounded p-3">
            <h6 className="fw-bold">Mode</h6>
            <p className="mb-0 text-muted">Self-paced</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="fw-bold mb-3">What You Will Learn</h4>
        <ul className="list-group">
          <li className="list-group-item">Core fundamentals</li>
          <li className="list-group-item">Hands-on practice</li>
          <li className="list-group-item">Mini projects</li>
          <li className="list-group-item">Real-world use cases</li>
        </ul>
      </div>

      <button className="btn btn-primary px-4" onClick={handleEnroll}>
        Enroll Now
      </button>
    </div>
  );
}

export default ViewProgram;
