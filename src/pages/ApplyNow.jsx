import React from "react";
import Logo from "../assets/logo.png";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import AntigravityBackground from "../components/AntigravityBackground";

const ApplyNow = () => {
  // Theme Colors
  const primaryGreen = "#225d0b"; // Deep official green
  const accentGreen = "#225d0b"; // Vibrant action green

  return (
    <div
      style={{
        backgroundColor: primaryGreen,
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Background Animation */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          zIndex: "0",
        }}
      >
        <AntigravityBackground particleColor="#ffffff" />
      </div>

      <div className="container" style={{ position: "relative", zIndex: "1" }}>
        <div className="row justify-content-center text-center">
          <div className="col-lg-10 col-xl-8">
            <div
              className="applynow p-4 p-md-5 rounded-4"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {/* Logo */}
              <img
                className="mb-4 shadow-sm"
                style={{
                  width: "180px",
                  filter: "brightness(0) invert(1)", // Making logo white to match theme
                }}
                src={Logo}
                alt="logo"
              />

              {/* Heading */}
              <h1
                className="mb-4 fw-semibold text-white"
                style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)" }}
              >
                Welcome to the National Ecommerce & Incubation Program!
              </h1>

              {/* Content */}
              <p
                className="mb-5 text-white-50 fs-5 mx-auto"
                style={{ maxWidth: "700px", lineHeight: "1.6" }}
              >
                Start by registering as a new applicant. Once registered, use
                your email and password to log in to the Candidate Portal and
                continue your application journey.
              </p>

              {/* Action Buttons */}
              <div className="auth-buttons d-flex flex-wrap align-items-center justify-content-center gap-3">
                <Link to="/register" className="text-decoration-none">
                  <Button
                    className="px-4 py-3 fw-semibold border-0 shadow"
                    style={{
                      backgroundColor: accentGreen,
                      borderRadius: "10px",
                      minWidth: "180px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.transform = "translateY(-3px)")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.transform = "translateY(0)")
                    }
                  >
                    New Registration
                  </Button>
                </Link>

                <Link to="/login" className="text-decoration-none">
                  <Button
                    className="px-4 py-3 fw-semibold border-0 shadow"
                    style={{
                      backgroundColor: "white",
                      color: primaryGreen,
                      borderRadius: "10px",
                      minWidth: "180px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.transform = "translateY(-3px)")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.transform = "translateY(0)")
                    }
                  >
                    Candidate Login
                  </Button>
                </Link>

                <Link to="/howitswork" className="text-decoration-none">
                  <Button
                    variant="outline-light"
                    className="px-4 py-3 fw-semibold how-it-works-btn"
                    style={{
                      borderRadius: "10px",
                      minWidth: "180px",
                      borderWidth: "2px",
                      transition: "all 0.3s ease",
                    }}
                  >
                    How It Works
                  </Button>
                </Link>
              </div>
              
              <style jsx>{`
                .how-it-works-btn {
                  color: #ffffff !important;
                  border-color: #ffffff !important;
                }
                .how-it-works-btn:hover {
                  background: rgba(255, 255, 255, 0.1) !important;
                  color: #ffffff !important;
                }
                .how-it-works-btn:active, .how-it-works-btn:focus {
                  color: #C9A227 !important;
                  border-color: #C9A227 !important;
                  background: transparent !important;
                }
                .applynow .auth-buttons .btn:hover {
                    color: #C9A227 !important;
                }
              `}</style>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyNow;
