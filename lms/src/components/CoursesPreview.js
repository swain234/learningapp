import React from "react";
import { Link, useNavigate } from "react-router-dom";

import aiImg from "../assets/ai.jpeg";
import fullstackImg from "../assets/fullstack.jpeg";
import dsaImg from "../assets/dsa.jpeg";
import pythonImg from "../assets/python.jpeg";

import "./CoursesPreview.css";

function CoursesPreview() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleProtectedClick = (path) => {
    if (!isLoggedIn) {
      navigate("/login", {
        state: { redirectTo: path },
      });
    } else {
      navigate(path);
    }
  };

  const courses = [
    {
      title: "Artificial Intelligence",
      students: "32.8k+",
      hours: "6 hrs",
      img: aiImg,
    },
    {
      title: "Web Full Stack Development",
      students: "28.9k+",
      hours: "2 hrs",
      img: fullstackImg,
    },
    {
      title: "Data Structures & Algorithms",
      students: "27.3k+",
      hours: "4 hrs",
      img: dsaImg,
    },
    {
      title: "Python Mastery",
      students: "30.1k+",
      hours: "3 hrs",
      img: pythonImg,
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <p className="text-danger fw-semibold mb-1">FREE COURSES</p>
        <h2 className="fw-bold mb-4">
          Get started with a <span className="text-danger">free course</span>
        </h2>

        <div className="row g-4">
          {courses.map((course, index) => (
            <div className="col-md-3" key={index}>
              <div className="card h-100 shadow-sm course-card">
                <img
                  src={course.img}
                  className="card-img-top"
                  alt={course.title}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{course.title}</h5>

                  <p className="text-muted small mb-3">
                    👥 {course.students} learners &nbsp; ⏱ {course.hours}
                  </p>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() =>
                        handleProtectedClick(
                          `/program/${course.title}`
                        )
                      }
                    >
                      View Program
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleProtectedClick(
                          `/course/${course.title}`
                        )
                      }
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/courses" className="btn btn-dark px-4">
            Explore All Free Courses →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CoursesPreview;
