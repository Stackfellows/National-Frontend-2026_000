import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const TermsAndConditions = () => {
  const themeAccent = "#225d0b";

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="policy-page">
      {/* Animated Shine Background */}
      <div className="shine-bg"></div>

      {/* Hero Section */}
      <div className="policy-hero py-5">
        <div className="container text-center">
          <div className="gov-emblem mb-3" data-aos="zoom-in">
            <span className="badge-official">NATIONAL PORTAL</span>
          </div>
          <h1 className="display-4 fw-semibold text-dark" data-aos="fade-down">
            Terms & <span style={{ color: themeAccent }}>Conditions</span>
          </h1>
          <p className="lead text-muted">
            National E-Commerce & Incubation Program (NEIP)
          </p>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Main Document Card with Glowing Border */}
            <div className="legal-document-card" data-aos="fade-up">


              <div className="content-body p-4 p-md-5">
                <p
                  className="intro-text border-start border-4 ps-3 mb-5"
                  style={{ borderColor: themeAccent }}
                >
                  By accessing, registering, or participating in any program,
                  service, training, or facility offered under the{" "}
                  <strong>
                    National E-Commerce & Incubation Program (NEIP)
                  </strong>
                  , you agree to comply with and be bound by the following Terms
                  & Conditions. Please read them carefully.
                </p>

                {/* 1. Program Overview */}
                <section className="mb-5">
                  <div className="section-header d-flex align-items-center mb-4">
                    <div className="section-number">01</div>
                    <h3 className="section-title mb-0">Program Overview</h3>
                  </div>
                  <p>
                    NEIP is a national-level initiative aimed at empowering
                    students, youth, startups, entrepreneurs, freelancers, and
                    businesses through digital skills training, startup
                    incubation, e-commerce enablement, and global market access.
                    Participation is voluntary and subject to eligibility,
                    merit, and compliance.
                  </p>
                </section>

                {/* 2. Eligibility */}
                <section className="mb-5">
                  <div className="section-header d-flex align-items-center mb-4">
                    <div className="section-number">02</div>
                    <h3 className="section-title mb-0">Eligibility</h3>
                  </div>
                  <div className="sub-card">
                    <p className="fw-semibold mb-2">
                      Applicants must fulfill the following:
                    </p>
                    <ul className="list-unstyled custom-bullets">
                      <li>Be a resident of Pakistan</li>
                      <li>
                        Meet age and eligibility criteria for the respective
                        program
                      </li>
                      <li>Hold a valid CNIC or B-Form (where applicable)</li>
                      <li>
                        Provide accurate, complete, and verifiable information
                      </li>
                      <li>
                        Fulfill the requirements of the selected training or
                        service
                      </li>
                    </ul>
                  </div>
                </section>

                {/* 3, 4, 5 Quick Info Grid */}
                <div className="row mb-5">
                  <div className="col-md-4 mb-3">
                    <div className="p-3 border rounded-3 bg-white h-100 shadow-sm border-top-accent">
                      <h6 className="fw-semibold text-dark">03. Registration</h6>
                      <p className="small mb-0 text-muted">
                        Register via official platform (neip.pk). Users are
                        responsible for account security and login credentials.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="p-3 border rounded-3 bg-white h-100 shadow-sm border-top-accent">
                      <h6 className="fw-semibold text-dark">04. Startup Card</h6>
                      <p className="small mb-0 text-muted">
                        A facilitation card only; non-transferable and not a
                        financial/credit card. Misuse leads to disqualification.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="p-3 border rounded-3 bg-white h-100 shadow-sm border-top-accent">
                      <h6 className="fw-semibold text-dark">05. Trainings</h6>
                      <p className="small mb-0 text-muted">
                        Designed to be industry-aligned. Completion doesn't
                        guarantee income. Certificates issued on merit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sections 6 to 18 */}
                {[
                  {
                    n: "06",
                    t: "Performance & Merit",
                    p: "Benefits like scholarships, laptops, and incubation are awarded strictly on merit ranking and program availability.",
                  },
                  {
                    n: "07",
                    t: "Fees & Charges",
                    p: "Any application or card fees will be clearly communicated. NEIP reserves the right to revise fees with prior notice.",
                  },
                  {
                    n: "08",
                    t: "Code of Conduct",
                    p: "Participants must follow ethical behavior. Academic dishonesty or harassment may result in termination.",
                  },
                  {
                    n: "09",
                    t: "Prohibited Activities",
                    p: "False info, selling benefits, or damaging NEIP reputation can lead to blacklisting and legal action.",
                  },
                  {
                    n: "10",
                    t: "Verification & Monitoring",
                    p: "NEIP reserves the right to verify academic info and monitor participation. Failure to cooperate leads to disqualification.",
                  },
                  {
                    n: "11",
                    t: "Intellectual Property",
                    p: "All training materials, content, and logos remain the property of NEIP. Unauthorized copying is strictly prohibited.",
                  },
                  {
                    n: "12",
                    t: "Privacy & Data Protection",
                    p: "Data is handled securely for program administration. By participating, you consent to our data practices.",
                  },
                  {
                    n: "13",
                    t: "Third-Party Services",
                    p: "NEIP is not responsible for the independent actions, services, or policies of collaborating third-party entities.",
                  },
                  {
                    n: "14",
                    t: "Modification of Programs",
                    p: "NEIP reserves the right to modify, suspend, or discontinue any program or change criteria without prior notice.",
                  },
                  {
                    n: "15",
                    t: "Limitation of Liability",
                    p: "NEIP is not liable for direct/indirect losses, technical disruptions, or specific participant career outcomes.",
                  },
                  {
                    n: "16",
                    t: "Termination",
                    p: "NEIP may terminate participation if terms are violated or false information is provided. Decisions are final.",
                  },
                  {
                    n: "17",
                    t: "Governing Law",
                    p: "Governed and interpreted in accordance with the laws of the Islamic Republic of Pakistan.",
                  },
                  {
                    n: "18",
                    t: "Final Authority",
                    p: "All management decisions regarding eligibility, participation, and benefits shall be final and binding.",
                  },
                ].map((sec, idx) => (
                  <div key={idx} className="mb-4">
                    <h6 className="fw-semibold text-dark d-flex align-items-center">
                      <span
                        className="dot-indicator"
                        style={{ backgroundColor: themeAccent }}
                      ></span>
                      {sec.n}. {sec.t}
                    </h6>
                    <p className="ms-4 small">{sec.p}</p>
                  </div>
                ))}

                {/* 19. Contact */}
                <div className="contact-banner mt-5 p-4 rounded-4 text-white d-md-flex align-items-center justify-content-between">
                  <div>
                    <h4 className="fw-semibold mb-1">19. Contact Information</h4>
                    <p className="mb-0 text-white small">
                      📧 <a href="mailto:support@neip.pk" style={{ color: "white", textDecoration: "none" }}>support@neip.pk</a>
                    </p>
                  </div>
                  <div className="mt-3 mt-md-0">
                    <Link
                      to="/contact-us"
                      className="btn btn-light fw-semibold px-4"
                    >
                      Get Support
                    </Link>
                  </div>
                </div>

                {/* 20. Consent */}
                <div className="text-center mt-5">
                  <p className="text-uppercase letter-spacing-2 small text-muted mb-2">
                    Acknowledgement
                  </p>
                  <h5 className="fw-semibold">20. Final Acceptance</h5>
                  <p className="text-dark">
                    By registering or participating in NEIP, you confirm that
                    you have read, understood, and agreed to these Terms &
                    Conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap");

        .policy-page {
          background: #f4f7f6;
          font-family: "Inter", sans-serif !important;
          position: relative;
          overflow: hidden;
          color: #1a1a1a;
        }

        .shine-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 500px;
          background: #f4f7f6; /* Removed gradient */
          z-index: 0;
        }

        .badge-official {
          background: #000;
          color: #fff;
          padding: 5px 15px;
          font-size: 11px;
          letter-spacing: 2px;
          border-radius: 50px;
          font-weight: 600;
        }

        .legal-document-card {
          background: #fff;
          border-radius: 24px;
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.08);
          position: relative;
          z-index: 1;
          border: 1px solid rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .legal-document-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: ${themeAccent}; /* Solid color instead of linear gradient */
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .document-header {
          background: #fafafa;
          padding: 15px 40px;
          border-bottom: 1px solid #000000;
          font-size: 12px;
          font-weight: 600;
          color: #888;
        }

        .section-number {
          background: ${themeAccent};
          color: #fff;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          font-weight: 600;
          margin-right: 15px;
          box-shadow: 0 4px 15px rgba(112, 185, 28, 0.3);
        }

        .section-title {
          font-weight: 600;
          font-size: 1.5rem;
          color: #000;
        }

        .sub-card {
          background: #f9fbf9;
          padding: 25px;
          border-radius: 15px;
          border: 1px solid rgba(112, 185, 28, 0.1);
        }

        .border-top-accent {
          border-top: 3px solid ${themeAccent} !important;
        }

        .custom-bullets li {
          position: relative;
          padding-left: 20px;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .custom-bullets li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 10px;
          width: 6px;
          height: 6px;
          background: ${themeAccent};
          border-radius: 50%;
        }

        .dot-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-right: 12px;
          display: inline-block;
        }

        .contact-banner {
          background: #1a1a1a; /* Solid background */
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .intro-text {
          font-size: 1.1rem;
          color: #444;
          line-height: 1.8;
        }

        p {
          color: white;
        }
      `}</style>
    </div>
  );
};

export default TermsAndConditions;
