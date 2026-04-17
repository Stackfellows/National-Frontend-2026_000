import React from "react";
import Logo from "../assets/logo-white.png";
import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const themeAccent = "#225d0b";
  const goldAccent = "#fbbf24";

  return (
    <footer
      className="position-relative w-100 overflow-hidden"
      style={{
        backgroundImage: `url("/images/fooooter.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#ffffff",
        minHeight: "clamp(400px, 60vh, 600px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Dark Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: "rgba(10, 77, 10, 0.92)",
          zIndex: 0,
        }}
      ></div>

      <div
        className="container py-5 position-relative"
        style={{ zIndex: 1, marginTop: "40px" }}
      >
        <div className="row g-4 mt-2">
          {/* Column 1: Logo & Mission */}
          <div className="col-lg-3 col-md-12 mb-4">
            <img
              src={Logo}
              alt="NEIP Logo"
              style={{ maxWidth: "200px", marginBottom: "25px" }}
            />
            <p
              className="text-white opacity-90 mb-4"
              style={{ fontSize: "clamp(14px, 1.2vw, 16px)", lineHeight: "1.7" }}
            >
              National E-Commerce & Incubation Program (NEIP) aims to empower
              youth with digital skills and global market access across
              Pakistan.
            </p>
            <div className="d-flex gap-2">
              {[
                {
                  icon: <FaFacebookF />,
                  link: "https://facebook.com/neip.pk",
                },
                {
                  icon: <FaInstagram />,
                  link: "https://instagram.com/neip.pk/",
                },
                {
                  icon: <FaYoutube />,
                  link: "https://youtube.com/@neip",
                },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Startup Card */}
          <div className="col-lg-3 col-md-4 col-6">
            <h5 className="footer-heading">Startup Card</h5>
            <ul className="list-unstyled mt-4">
              <li className="mb-3">
                <Link to="/startup-card" className="footer-link">
                  National Startup Card Program
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/startup-card/business" className="footer-link">
                  For Business
                </Link>
              </li>

              <li className="mb-3">
                <Link to="/startup-card/student" className="footer-link">
                  For Students
                </Link>
              </li>

              <li className="mb-3">
                <Link to="/startup-card" className="footer-link">
                  National Startup Card
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/apply-now" className="footer-link">
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Global Solutions & Info */}
          <div className="col-lg-3 col-md-4 col-6">
            <h5 className="footer-heading">Global Solutions</h5>
            <ul className="list-unstyled mt-4">
              <li className="mb-3">
                <Link to="/b2b" className="footer-link">
                  B2B Solutions
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/b2c" className="footer-link">
                  B2C Solutions
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/privacy-policy" className="footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/terms&policy" className="footer-link">
                  Terms & Conditions
                </Link>
              </li>
              <li className="mb-3">
                <Link to="/refund-policy" className="footer-link">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-lg-3 col-md-4 col-12">
            <h5 className="footer-heading">Contact</h5>
            <div className="mt-4">
              <div className="d-flex gap-3 mb-3">
                <FaMapMarkerAlt
                  style={{
                    color: goldAccent,
                    fontSize: "18px",
                    flexShrink: 0,
                  }}
                />
                <span className="text-white small">
                  NEIP Head Office, Islamabad / Lahore
                </span>
              </div>
              <div className="d-flex gap-3 mb-3">
                <FaPhoneAlt style={{ color: goldAccent, fontSize: "16px" }} />
                <a href="tel:03111133053" className="footer-link small">
                  03-XXX-XXXX-XXX
                </a>
              </div>
              <div className="d-flex gap-3">
                <FaEnvelope style={{ color: goldAccent, fontSize: "16px" }} />
                <a href="mailto:support@neip.pk" className="footer-link small">
                  support@neip.pk
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div
        className="py-4 text-center position-relative mt-auto"
        style={{
          zIndex: 1,
          backgroundColor: "rgba(0,0,0,0.3)",
          borderTop: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <div className="container">
          <p className="m-0 text-white opacity-75 small">
            &copy; {new Date().getFullYear()} NEIP - National E-Commerce &
            Incubation Program. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

        :global(footer) {
          font-family: "Inter", sans-serif !important;
        }

        .footer-heading {
          color: #ffffff;
          font-weight: 600;
          font-size: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          padding-bottom: 12px;
        }

        .footer-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 30px;
          height: 2px;
          background: ${goldAccent};
        }

        .footer-link {
          color: #ffffff !important;
          text-decoration: none;
          transition: 0.3s ease-in-out;
          opacity: 0.85;
          display: inline-block;
          font-size: 15px;
          font-weight: 400;
        }

        .footer-link:hover {
          color: ${goldAccent} !important;
          opacity: 1;
          transform: translateX(5px);
        }

        .social-icon-btn {
          width: 36px;
          height: 36px;
          background: ${themeAccent};
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          text-decoration: none;
          transition: 0.4s;
          font-size: 15px;
        }

        .social-icon-btn:hover {
          background: #ffffff;
          color: ${themeAccent};
          transform: translateY(-3px);
        }

        @media (max-width: 991px) {
          .col-lg-3 { text-align: center; }
          .footer-heading::after { left: 50%; transform: translateX(-50%); }
          .footer-link:hover { transform: translateY(-3px); }
          .d-flex.gap-2 { justify-content: center; }
          .d-flex.gap-3 { justify-content: center; }
        }

        @media (max-width: 767px) {
          .footer-heading {
            margin-top: 24px;
            font-size: 14px;
          }
          .footer-link {
            font-size: 13px;
          }
          .container {
            padding-top: 2rem !important;
            padding-bottom: 1.5rem !important;
          }
        }

        @media (max-width: 576px) {
          .social-icon-btn { width: 40px; height: 40px; font-size: 16px; }
          .footer-link { font-size: 13px; }
          .footer-heading { font-size: 13px; letter-spacing: 0.8px; }
        }

        @media (max-width: 480px) {
          /* Logo sizing on mobile */
          img[alt="NEIP Logo"] { max-width: 150px !important; margin-bottom: 18px; }
          /* Contact items: stack clearly */
          .d-flex.gap-3 { flex-direction: column; align-items: center; gap: 10px !important; }
          /* Slightly smaller copyright text */
          .py-4.text-center p { font-size: 12px !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
