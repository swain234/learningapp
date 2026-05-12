import React from "react";
import contactImg from "../assets/contact.png";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    console.log(data);
    alert("Message send succssfully successfully ");

    e.target.reset(); 
  };

  return (
    <div className="container my-5">
      <div className="row align-items-center">

        <div className="col-md-8 d-flex justify-content-start">
          <div
            className="card shadow border-0 rounded-2 w-100"
            style={{
              maxWidth: "700px",
              background: "linear-gradient(135deg, #a7f3d0, #fde68a)",
            }}
          >
            <div className="row g-0 align-items-center">

              <div className="col-md-4 text-center p-3">
                <img
                  src={contactImg}
                  alt="Contact"
                  className="img-fluid"
                  style={{ maxHeight: "180px" }}
                />
              </div>

              <div className="col-md-8 p-3">
                <h5 className="fw-bold mb-3">Contact Us</h5>

                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-sm mb-2"
                    placeholder="Name"
                  />

                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-sm mb-2"
                    placeholder="Email"
                  />

                  <textarea
                    name="message"
                    className="form-control form-control-sm mb-3"
                    rows="2"
                    placeholder="Message"
                  ></textarea>

                  <button type="submit" className="btn btn-dark btn-sm w-100">
                    Submit
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>

        <div className="col-md-4 mt-4 mt-md-0">
          <h6 className="fw-bold mb-2">We’d love to hear from you</h6>
          <p className="small">
            Have questions about our courses or need help getting started?
            Reach out anytime.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Contact;
