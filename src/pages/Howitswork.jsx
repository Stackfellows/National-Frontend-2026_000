import React from "react";
import AntigravityBackground from "../components/AntigravityBackground";
import "./Howitswork.css";

const HowItsWork = () => {
  const govGreen = "#0a4d0a";
  const lightGovGreen = "#ffffff";
  const goldAccent = "#C9A227";

  const steps = [
    {
      step: "01",
      title: "Go to the Apply Section",
      description: "To apply for NEIP courses, navigate to the Apply section on our website.",
      align: "left"
    },
    {
      step: "02",
      title: "Click New Registration & Submit Admission Form",
      description: "Fill out the admission form by clicking on New Registration and provide all necessary details.",
      align: "right"
    },
    {
      step: "03",
      title: "Verify Your Admission Application",
      description: "To verify your Pakistan residency, documents latest Degree Certificate etc.",
      align: "left"
    },
    {
      step: "04",
      title: "Application Login Credentials Sent To Your Email",
      description: "Check your email for the login credentials needed to access your application.",
      align: "right"
    },
    {
      step: "05",
      title: "Visit Back & Login Using Given Credentials",
      description: "Log in to your account using the provided credentials, and start your Online Admission Test.",
      align: "left"
    },
    {
      step: "06",
      title: "Admission Test Result",
      description: "If you qualify, you will proceed to the next steps. If not, you can try again in the next batch after 3 months.",
      align: "right"
    },
    {
      step: "07",
      title: "Application Processing & Confirm Your Seat",
      description: "If you pass the admission test, you will be prompted to pay a minor application processing fee to confirm your seat in the current batch.",
      align: "left"
    },
    {
      step: "08",
      title: "Application Review",
      description: "Your application will be reviewed by our team to ensure all details and documents are in order.",
      align: "right"
    },
    {
      step: "09",
      title: "LMS Access",
      description: "Final verification by our team will ensure all documents are correct. Upon approval, you will gain access to the LMS portal.",
      align: "left"
    },
    {
      step: "10",
      title: "Startup Card",
      description: "Eligible students will receive a Startup Card confirming their status and providing various course-related benefits.",
      align: "right"
    }
  ];

  const renderStepBox = (item, index) => (
    <div
      className="process-box"
      data-aos={item.align === "left" ? "zoom-in-right" : "zoom-in-left"}
      data-aos-delay={index * 100}
    >
      <div className="d-flex align-items-start gap-4">
        <div className="step-number-wrapper">
          <span className="step-label-new text-uppercase">{item.step === "10" ? "Final" : "Step"}</span>
          <h2 className="step-value-new">{item.step}</h2>
        </div>
        <div className="step-content">
          <h6 className="fw-bold mb-2">{item.title}</h6>
          <p className="step-desc-new mb-0 text-secondary">{item.description}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="how-its-work-page">
      {/* Hero Header Section */}
      <div className="how-header px-3">
        <div className="how-header-bg-layer">
          <AntigravityBackground />
        </div>
        <div className="container position-relative py-5" style={{ zIndex: 10 }}>
          <div className="row align-items-center g-5">
            {/* Left side: Text Content */}
            <div className="col-lg-7 text-center text-lg-start" data-aos="fade-right">
              <div className="official-badge-wrapper mb-3">
                <span className="official-dot-indicator me-2"></span>
                Official NEIP Admission Process 2026
              </div>
              <h1 className="hero-main-title mb-3">
                How It <span className="fw-light">Works</span>
              </h1>
              <p className="hero-sub-text-white mb-4 text-pure-white fs-5">
                Comprehensive guide to the National E-Commerce & Incubation Program
                admission process, from registration to scholarship certification.
              </p>
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mt-4">
                <div className="p-3 bg-white bg-opacity-10 backdrop-blur rounded-3 text-white small border border-white-50">
                  <i className="fas fa-certificate text-warning me-2"></i>
                  Official National Skill Credential
                </div>
                <div className="p-3 bg-white bg-opacity-10 backdrop-blur rounded-3 text-white small border border-white-50">
                  <i className="fas fa-shield-alt text-success me-2"></i>
                  Government Verified Pathway
                </div>
              </div>
            </div>
            {/* Right side: Startup Card Image Illustration */}
            <div className="col-lg-5 text-center" data-aos="zoom-in" data-aos-delay="200">
              <div className="hero-card-display-box">
                <div className="card-aura-effect"></div>
                <img 
                  src="/images/Startup Card.png" 
                  alt="National Startup Card" 
                  className="img-fluid floating-hero-card"
                />
                <div className="mt-4 glass-info-badge d-inline-block px-4 py-2 rounded-pill text-white fw-bold">
                  <i className="fas fa-star text-warning me-2"></i>
                  Unlock Your Future
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Step-by-Step Title Section (Replaces Video) */}
        <div className="row justify-content-center text-center py-5 mt-4">
          <div className="col-lg-8" data-aos="fade-up">
            <h2 className="fw-bold mb-3 section-main-title">Direct Path to Success</h2>
            <div className="divider-gold mx-auto mb-4"></div>
            <p className="text-secondary fs-5">
              Follow our official 10-step process to secure your seat and receive your <strong>National Startup Card</strong>.
            </p>
          </div>
        </div>

        {/* Dynamic Process Steps */}
        <div className="process-wrapper">
          <div className="animated-connector-line"></div>
          {steps.map((item, index) => (
            <div key={index} className="process-step-row row">
              {/* Left Column */}
              <div className="col-lg-5 order-2 order-lg-1">
                {item.align === "left" && renderStepBox(item, index)}
              </div>

              {/* Center Point (Hidden on mobile/tablet) */}
              <div className="col-lg-2 connector-col order-1 order-lg-2">
                <div
                  className="connector-dot"
                  style={{
                    backgroundColor: index === 9 ? govGreen : goldAccent,
                    border: index === 9 ? `3px solid ${goldAccent}` : `3px solid ${lightGovGreen}`
                  }}
                ></div>
              </div>

              {/* Right Column */}
              <div className="col-lg-5 order-3 order-lg-3">
                {item.align === "right" && renderStepBox(item, index)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItsWork;