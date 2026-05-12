import React from "react";
import HeroImage from "../assets/Hero.jpeg";

function Hero() {
  return (
    <section
      className="min-vh-100 d-flex align-items-center text-white position-relative"
      style={{
        background:
          "linear-gradient(90deg, #240000 0%, #262688 35%, #4e1b34 100%)",
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center gy-5">

          
          <div className="col-lg-6">
            <h1 className="fw-bold display-4 lh-1">
              Explore Our <span className="text-primary">14000+</span>
              <br />
              Online Courses for All
            </h1>

            <p className="text-white-50 mt-3 col-md-10">
              Learn from the best courses online. Upgrade your skills and boost
              your career with our wide range of courses.
            </p>

            
          </div>

          <div className="col-lg-6 d-none d-lg-flex justify-content-end">
            <div className="bg-white rounded-4 p-4" style={{ maxWidth: "500px" }}>
              <img
                src={HeroImage}
                alt="Student"
                className="img-fluid rounded-3"
                style={{
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          <div className="col-12 d-lg-none mt-4">
            <div className="bg-white rounded-4 p-4">
              <img
                src={HeroImage}
                alt="Student"
                className="img-fluid rounded-3"
                style={{
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
