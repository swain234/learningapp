import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import courseData from "../data/courseData";
import "bootstrap/dist/css/bootstrap.min.css";

function LearnCourse() {
  const { courseName } = useParams();
  const navigate = useNavigate();

  const courseKey = courseName
    ?.toLowerCase()
    .replace(/\s+/g, "")
    .replace(/\./g, "");

  const course = courseData[courseKey];

  const [currentLesson, setCurrentLesson] = useState(0);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("isLoggedIn")) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (!course) return;

    const saved = JSON.parse(
      localStorage.getItem(`progress-${courseKey}`)
    );
    if (saved) setCompleted(saved);
  }, [course, courseKey]);

  if (!course) {
    return (
      <div className="text-center mt-5">
        <h3 className="text-danger"> Course not found</h3>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/courses")}
        >
          Back to Courses
        </button>
      </div>
    );
  }

  const markComplete = () => {
    const lessonId = course.lessons[currentLesson].id;

    if (!completed.includes(lessonId)) {
      const updated = [...completed, lessonId];
      setCompleted(updated);
      localStorage.setItem(
        `progress-${courseKey}`,
        JSON.stringify(updated)
      );
    }

    if (currentLesson < course.lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const isCourseComplete =
    completed.length === course.lessons.length;

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        
        <div className="col-md-3 bg-light border-end p-4">
          <h5 className="fw-bold mb-3">{course.title}</h5>
          <ul className="list-group">
            {course.lessons.map((lesson, index) => (
              <li
                key={lesson.id}
                className={`list-group-item ${
                  index === currentLesson ? "active" : ""
                }`}
                style={{ cursor: "pointer" }}
                onClick={() => setCurrentLesson(index)}
              >
                {lesson.title}
                {completed.includes(lesson.id)}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-md-9 p-5">
          {isCourseComplete ? (
            <div className="text-center">
              <h2 className="text-success fw-bold">
                 Course Completed
              </h2>
            </div>
          ) : (
            <>
              <h3 className="fw-bold mb-3">
                {course.lessons[currentLesson].title}
              </h3>

              <div className="ratio ratio-16x9 mb-4">
                <iframe
                  src={course.lessons[currentLesson].video}
                  title="lesson"
                  allowFullScreen
                />
              </div>

              <button
                className="btn btn-success"
                onClick={markComplete}
              >
                Mark as Complete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LearnCourse;
