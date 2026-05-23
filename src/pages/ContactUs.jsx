import React, { useState } from "react";
import { submitContactForm } from "../api/user";
import AntigravityBackground from "../components/AntigravityBackground";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const themeAccent = "#225d0b"; // Pure NEIP Green

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data } = await submitContactForm(formData);
      setSuccess("Your message has been sent successfully!");
      setLoading(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to send message.");
      setLoading(false);
    }
  };

  return (
    <div className="contact-page-wrapper">
      {/* Main Section with Solid Background */}
      <section
        className="contact-main py-5"
        style={{ backgroundColor: themeAccent, position: "relative", overflow: "hidden" }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, opacity: 0.4 }}>
            <AntigravityBackground />
        </div>
        <div className="container py-4" style={{ zIndex: 2, position: "relative" }}>
          <div className="row g-5 align-items-center">
            {/* Left Side: Content */}
            <div className="col-lg-6">
              <h1 className="fw-semibold mb-4 display-5 text-pure-white">Contact Us</h1>

              {/* Pure White Paragraphs */}
              <p className="lead mb-4 text-pure-white" style={{ fontWeight: "400", lineHeight: "1.8" }}>
                At NEIP, we are committed to providing transparent support and
                timely assistance to students, startups, businesses, and
                partners. Whether you have questions about our programs,
                trainings, or National Startup Card, our team is here to help.
              </p>

              <div className="contact-info-boxes mt-5">
                <h4 className="fw-semibold mb-4 text-pure-white">
                  We’re Here to Support Your Journey
                </h4>

                <a
                  href="tel:03111133053"
                  className="info-btn-link mb-3 d-flex align-items-center"
                >
                  <div className="icon-circle">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <span className="d-block small text-dark">
                      Helpline Support
                    </span>
                    <span className="fw-semibold text-dark">03-111-133-053</span>
                  </div>
                </a>

                <a
                  href="mailto:contact@neip.pk"
                  className="info-btn-link d-flex align-items-center"
                >
                  <div className="icon-circle">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <span className="d-block small text-dark">
                      Email us at
                    </span>
                    <span className="fw-semibold text-dark">contact@neip.pk</span>
                  </div>
                </a>
              </div>

              <p
                className="mt-5 pt-3 border-top border-light text-pure-white"
                style={{ fontSize: "14px" }}
              >
                NEIP – Empowering Skills, Supporting Startups, Connecting
                Pakistan Globally
              </p>
            </div>

            {/* Right Side: Form */}
            <div className="col-lg-6">
              <div className="form-card p-4 p-md-5 rounded-4 shadow-lg bg-white">
                <h3 className="fw-semibold mb-2 text-dark">Send a Message</h3>
                <p className="text-muted small mb-4">
                  Our team will respond within 24–48 working hours.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Name"
                          required
                          id="fName"
                        />
                        <label htmlFor="fName">Full Name *</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email"
                          required
                          id="eInput"
                        />
                        <label htmlFor="eInput">Email Address *</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input
                          type="tel"
                          className="form-control"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Phone"
                          required
                          id="pInput"
                        />
                        <label htmlFor="pInput">Contact Number *</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className="form-control"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Subject"
                          required
                          id="sInput"
                        />
                        <label htmlFor="sInput">Subject *</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <textarea
                          className="form-control"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Message"
                          style={{ height: "120px" }}
                          id="mInput"
                        ></textarea>
                        <label htmlFor="mInput">Your Message</label>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark w-100 py-2 px-4 mt-2 fw-semibold mx-auto d-block"
                    style={{ maxWidth: "280px" }}
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="map-section">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.32560322234!2d74.26937667531778!3d31.51523414739504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903028d84427f%3A0x6a05e0c657a8a299!2sSabzazar%20E-Library!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          className="w-100"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="NEIP Location"
        />
      </section>

      <style jsx>{`
        .contact-page-wrapper {
          font-family: "Inter", sans-serif;
        }

        .info-btn-link {
          text-decoration: none;
          padding: 15px;
          border-radius: 12px;
          background: #ffffff; /* Solid White for clarity on green background */
          border: 1px solid #ffffff;
          transition: 0.3s;
          color: #000000 !important;
        }

        .info-btn-link:hover {
          background: #C9A227; /* Gold hover effect */
          color: #ffffff !important;
          transform: translateX(8px);
        }

        .icon-circle {
          width: 40px;
          height: 40px;
          background: #fff;
          color: ${themeAccent};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
        }

        .form-card {
          border-top: 6px solid #fff;
        }

        .form-control:focus {
          border-color: ${themeAccent};
          box-shadow: 0 0 0 0.25rem rgba(112, 185, 28, 0.25);
        }
      `}</style>
    </div>
  );
};

export default ContactUs;
