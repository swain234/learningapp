import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import htmlImg from "../assets/html.jpeg";
import cssImg from "../assets/css.jpeg";
import jsImg from "../assets/javascript.jpeg";
import reactImg from "../assets/react.jpeg";
import pythonImg from "../assets/python.jpeg";
import javaImg from "../assets/java.jpeg";
import sqlImg from "../assets/sql.jpeg";
import nodeImg from "../assets/net.jpeg";
import bootstrapImg from "../assets/ms.jpeg";
import fullstackImg from "../assets/fullstack.jpeg";
import dsaImg from "../assets/dsa.jpeg";
import aiImg from "../assets/ai.jpeg";
import machineImg from "../assets/machine.jpeg";
import deepImg from "../assets/deep.jpeg";
import cloudImg from "../assets/cloud.jpeg";
import awsImg from "../assets/aws.jpeg";
import cyberImg from "../assets/cyber.jpeg";
import graphicImg from "../assets/graphic.jpeg";
import flutterImg from "../assets/flutter.jpeg";
import iosImg from "../assets/ios.jpeg";
import phpImg from "../assets/php.jpeg";

function ExploreCourses() {
  const navigate = useNavigate();

  const coursesData = {
    "Web Development": [
      { title: "HTML", img: htmlImg, students: "22k+", hours: "5 hrs" },
      { title: "CSS", img: cssImg, students: "18k+", hours: "4 hrs" },
      { title: "JavaScript", img: jsImg, students: "26k+", hours: "6 hrs" },
      { title: "React", img: reactImg, students: "30k+", hours: "6 hrs" },
      { title: "Bootstrap", img: bootstrapImg, students: "15k+", hours: "3 hrs" },
      { title: "Node.js", img: nodeImg, students: "21k+", hours: "5 hrs" },
      { title: "PHP", img: phpImg, students: "14k+", hours: "4 hrs" },
      { title: "SQL", img: sqlImg, students: "20k+", hours: "4 hrs" },
      { title: "Full Stack", img: fullstackImg, students: "28k+", hours: "8 hrs" },
    ],
    Programming: [
      { title: "Python", img: pythonImg, students: "30k+", hours: "6 hrs" },
      { title: "Java", img: javaImg, students: "24k+", hours: "6 hrs" },
      { title: "DSA", img: dsaImg, students: "27k+", hours: "7 hrs" },
    ],
    "AI / ML": [
      { title: "Artificial Intelligence", img: aiImg, students: "32k+", hours: "6 hrs" },
      { title: "Machine Learning", img: machineImg, students: "29k+", hours: "6 hrs" },
      { title: "Deep Learning", img: deepImg, students: "25k+", hours: "7 hrs" },
    ],
    "Cloud & DevOps": [
      { title: "Cloud Computing", img: cloudImg, students: "18k+", hours: "5 hrs" },
      { title: "AWS", img: awsImg, students: "20k+", hours: "6 hrs" },
    ],
    "Cyber & Design": [
      { title: "Cyber Security", img: cyberImg, students: "17k+", hours: "5 hrs" },
      { title: "Graphic Design", img: graphicImg, students: "16k+", hours: "4 hrs" },
    ],
    "Mobile Development": [
      { title: "Flutter", img: flutterImg, students: "19k+", hours: "5 hrs" },
      { title: "iOS", img: iosImg, students: "14k+", hours: "4 hrs" },
    ],
  };

  const [selectedCategory, setSelectedCategory] = useState("Web Development");
  const [searchTerm, setSearchTerm] = useState("");

  const allCourses = Object.values(coursesData).flat();
  const filteredCourses = allCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  const handleViewProgram = (courseTitle) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/login", {
        state: { redirectTo: `/program/${courseTitle}` },
      });
    } else {
      navigate(`/program/${courseTitle}`);
    }
  };

  const handleEnroll = (courseTitle) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/login", {
        state: { redirectTo: `/course/${courseTitle}` },
      });
    } else {
      navigate(`/course/${courseTitle}`);
    }
  };


  return (
    <div className="container-fluid my-5" style={{ minHeight: "70vh" }}>
      <div className="row mb-5 justify-content-center">
        <div className="col-md-6 col-sm-9">
          <div
            className="d-flex align-items-center px-4"
            style={{
              height: "52px",
              borderRadius: "50px",
              border: "2px solid #0d6efd",
            }}
          >
            <input
              type="text"
              className="form-control border-0"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ boxShadow: "none", background: "transparent" }}
            />
          </div>
        </div>
      </div>

      <div className="row">
        {!searchTerm && (
          <div className="col-md-3 mb-4">
            <div className="list-group shadow-sm">
              {Object.keys(coursesData).map((category) => (
                <button
                  key={category}
                  className={`list-group-item list-group-item-action ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={searchTerm ? "col-md-12" : "col-md-9"}>
          <h3 className="fw-bold mb-4">
            {searchTerm ? "Search Results" : selectedCategory}
          </h3>

          <div className="row g-4">
            {(searchTerm ? filteredCourses : coursesData[selectedCategory]).map(
              (course, index) => (
                <div className="col-md-4" key={index}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={course.img}
                      className="card-img-top"
                      alt={course.title}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{course.title}</h5>
                      <p className="text-muted small mb-3">
                        👥 {course.students} ⏱ {course.hours}
                      </p>
                      <div className="mt-auto d-flex justify-content-between">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleViewProgram(course.title)}
                        >
                          View Program
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleEnroll(course.title)}
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}

            {searchTerm && filteredCourses.length === 0 && (
              <p className="text-danger mt-4">No courses found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExploreCourses;
