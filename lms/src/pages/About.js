import React from "react";
import AboutImage from "../assets/About.jpeg";

function About() {
  return (
    <section className="py-5 bg-light" id="about">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <h1 className="fw-bold mb-3">
              We Help to <span className="text-primary">Build</span> Your Dream
            </h1>

            <p className="text-muted">
              We are always available to consult on taking your higher
              education to the next level so you can stay competitive
              in the global world.
            </p>

            <p className="text-muted">
              Learn from expert instructors, gain real-world skills,
              and grow your career with confidence.
            </p>

           
          </div>

          <div className="col-lg-6 text-center">
            <div
              className="card border-0 shadow-lg rounded-4 mx-auto"
              style={{ maxWidth: "420px" }}
            >
              <img
                src={AboutImage}
                alt="Student"
                className="card-img-top rounded-4"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
