import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function CourseDetails() {
  const { courseName } = useParams();
  const navigate = useNavigate();

const handleStartLearning = () => {
  navigate(`/learn/${courseName}`);
};

  return (
    <div className="container my-5">

      <div className="row align-items-center mb-5">
        <div className="col-md-7">
          <h1 className="fw-bold text-capitalize">{courseName} Course</h1>
          <p className="text-muted mt-3">
            Master {courseName} from beginner to advanced with hands-on
            projects, clear explanations, and real-world examples.
          </p>

          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-primary px-4" onClick={handleStartLearning}>
               Start Learning
            </button>
            <button
              className="btn btn-outline-secondary px-4"
              onClick={() => navigate("/courses")}
            >
              ← Back to Courses
            </button>
          </div>
        </div>

        <div className="col-md-5 text-center">
          <img
            src="https://via.placeholder.com/400x250"
            alt={courseName}
            className="img-fluid rounded shadow"
          />
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold">Course Level</h5>
              <p className="text-muted mb-0">Beginner to Advanced</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold"> Duration</h5>
              <p className="text-muted mb-0">6+ Hours</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="fw-bold">Certificate</h5>
              <p className="text-muted mb-0">Yes, on completion</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          <h3 className="fw-bold mb-3">What you’ll learn</h3>
          <ul className="list-group list-group-flush shadow-sm rounded">
            <li className="list-group-item"> Core concepts of {courseName}</li>
            <li className="list-group-item"> Hands-on practical examples</li>
            <li className="list-group-item"> Best practices & tips</li>
            <li className="list-group-item"> Real-world use cases</li>
            <li className="list-group-item"> Interview-level knowledge</li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default CourseDetails;
