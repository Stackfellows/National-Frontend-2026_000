import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const PrivacyPolicy = () => {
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
            Privacy <span style={{ color: themeAccent }}>Policy</span>
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item">
                <a href="/" style={{ color: themeAccent }}>
                  Home
                </a>
              </li>
              <li className="breadcrumb-item active text-dark">
                Legal Document
              </li>
            </ol>
          </nav>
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
                  This Privacy Policy explains how the{" "}
                  <strong>
                    National E-Commerce & Incubation Program (NEIP)
                  </strong>{" "}
                  collects, uses, stores, and protects personal information of
                  users who access or participate in NEIP programs through{" "}
                  <a
                    href="https://www.neip.pk"
                    className="text-decoration-none"
                    style={{ color: themeAccent }}
                  >
                    www.neip.pk
                  </a>
                  .
                </p>

                {/* 1. Information We Collect */}
                <section className="mb-5">
                  <div className="section-header d-flex align-items-center mb-4">
                    <div className="section-number">01</div>
                    <h3 className="section-title mb-0">
                      Information We Collect
                    </h3>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <div className="sub-card h-100">
                        <h6>
                          <i
                            className="fas fa-user-circle me-2"
                            style={{ color: themeAccent }}
                          ></i>
                          Personal Information
                        </h6>
                        <ul className="list-unstyled custom-bullets">
                          <li>Full name & CNIC / B-Form</li>
                          <li>Date of birth & Gender</li>
                          <li>Contact details (mobile & email)</li>
                          <li>Address & Educational details</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-md-6 mb-4">
                      <div className="sub-card h-100">
                        <h6>
                          <i
                            className="fas fa-laptop-code me-2"
                            style={{ color: themeAccent }}
                          ></i>
                          Technical Data
                        </h6>
                        <ul className="list-unstyled custom-bullets">
                          <li>IP address & Browser type</li>
                          <li>Device info & Usage data</li>
                          <li>Enrollment & Performance history</li>
                          <li>National Startup Card status</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2 & 3 Combined row */}
                <div className="row">
                  <div className="col-md-6 mb-5">
                    <h4 className="title-small">
                      <span className="num-dot">02</span> Purpose of Collection
                    </h4>
                    <ul className="list-unstyled custom-bullets">
                      <li>Program registration & verification</li>
                      <li>Eligibility assessment</li>
                      <li>Incubation management</li>
                      <li>Issuance of National Startup Card</li>
                      <li>Performance & merit ranking</li>
                    </ul>
                  </div>
                  <div className="col-md-6 mb-5">
                    <h4 className="title-small">
                      <span className="num-dot">03</span> Use of Information
                    </h4>
                    <ul className="list-unstyled custom-bullets">
                      <li>Process applications</li>
                      <li>Provide training access</li>
                      <li>Issue official certificates</li>
                      <li>Ensure merit-based selection</li>
                      <li className="fw-semibold">No sale or misuse of data.</li>
                    </ul>
                  </div>
                </div>

                {/* 4. Data Sharing */}
                <section className="info-box-light p-4 rounded-4 mb-5">
                  <h4 className="title-small">
                    <span className="num-dot">04</span> Data Sharing &
                    Disclosure
                  </h4>
                  <p className="mb-0">
                    NEIP shares information only with authorized government
                    partners, training providers, and technology service
                    providers under strict confidentiality obligations.
                  </p>
                </section>

                {/* 5, 6, 7 */}
                <div className="row mb-5">
                  {[
                    {
                      n: "05",
                      t: "Data Security",
                      p: "Technical measures to prevent unauthorized access and data loss.",
                    },
                    {
                      n: "06",
                      t: "Data Retention",
                      p: "Retained for program duration and audit requirements.",
                    },
                    {
                      n: "07",
                      t: "User Duty",
                      p: "Providing accurate info and securing login credentials.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="col-md-4 mb-3">
                      <div className="p-3 border rounded-3 bg-white h-100 shadow-sm">
                        <h6 className="fw-semibold text-dark">
                          <span style={{ color: themeAccent }}>{item.n}.</span>{" "}
                          {item.t}
                        </h6>
                        <p className="small mb-0 text-muted">{item.p}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 8, 9, 10, 11, 12 */}
                {[
                  {
                    n: "08",
                    t: "Cookies & Tracking",
                    p: "Used to improve experience and monitor portal security.",
                  },
                  {
                    n: "09",
                    t: "Third-Party Links",
                    p: "NEIP is not responsible for external sites privacy practices.",
                  },
                  {
                    n: "10",
                    t: "Rights of Users",
                    p: (
                      <>
                        Request correction, inquiry, or account deactivation via{" "}
                        <a
                          href="mailto:support@neip.pk"
                          className="text-decoration-none"
                          style={{ color: themeAccent, fontWeight: "600" }}
                        >
                          Help Desk
                        </a>
                        .
                      </>
                    ),
                  },
                  {
                    n: "11",
                    t: "Policy Updates",
                    p: "NEIP reserves the right to modify this policy at any time.",
                  },
                  {
                    n: "12",
                    t: "Governing Law",
                    p: "Governed by the laws of the Islamic Republic of Pakistan.",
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

                {/* 13. Contact */}
                <div className="contact-banner mt-5 p-4 rounded-4 text-white d-md-flex align-items-center justify-content-between">
                  <div>
                    <h4 className="fw-semibold mb-1">13. Need Assistance?</h4>
                    <p className="mb-0 text-white">
                      For privacy concerns or queries reach out to us.
                    </p>
                  </div>
                  <div className="mt-3 mt-md-0">
                    <Link
                      to="/contact-us"
                      className="btn btn-light fw-semibold px-4"
                    >
                      Contact Help Desk
                    </Link>
                  </div>
                </div>

                {/* 14. Consent */}
                <div className="text-center mt-5">
                  <p className="text-uppercase letter-spacing-2 small text-muted mb-2">
                    Acknowledgement
                  </p>
                  <h5 className="fw-semibold">14. Final Consent</h5>
                  <p className="text-dark">
                    By using NEIP services, you acknowledge that you have read
                    and agreed to this Privacy Policy.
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

        .num-dot {
          color: ${themeAccent};
          margin-right: 8px;
          font-weight: 600;
        }

        .title-small {
          font-weight: 600;
          font-size: 1.15rem;
          margin-bottom: 15px;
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
          color: #555;
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;
