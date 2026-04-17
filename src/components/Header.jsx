import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Navbar,
  Nav,
  NavDropdown,
  Offcanvas,
  Container,
} from "react-bootstrap";
import Logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const { user, logout, paidUser } = useAuth();
  const navigate = useNavigate();

  const handleClose = () => setShowOffcanvas(false);
  const handleShow = () => setShowOffcanvas(true);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const primaryGreen = "#225d0b";

  return (
    <header className="header sticky-top">
      <Navbar expand="xl" className="bg-white py-3">
        <Container fluid className="px-2 px-lg-5">
          <div className="d-flex align-items-center">
            <Navbar.Toggle
              aria-controls="offcanvasNavbar-expand-xl"
              className="border-0 shadow-none me-2"
              onClick={handleShow}
            />
            <Navbar.Brand as={Link} to="/" className="logos">
              <img src={Logo} alt="logo" className="nav-logo" />
            </Navbar.Brand>
          </div>

          <div className="d-flex align-items-center gap-3 order-xl-last">
            {user ? (
              <Link
                to="/student-dashboard"
                className="btn-google-style text-decoration-none"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/apply-now"
                className="btn-google-style text-decoration-none"
              >
                Apply Now
              </Link>
            )}
            {user && paidUser && (
              <Link
                to="https://lms.neip.pk/"
                target="_blank"
                className="btn-lms-outline text-decoration-none"
              >
                NEIP LMS Portal
              </Link>
            )}
          </div>

          <Navbar.Offcanvas
            show={showOffcanvas}
            onHide={handleClose}
            placement="end"
            id="offcanvasNavbar-expand-xl"
          >
            <Offcanvas.Header closeButton className="border-bottom">
              <Offcanvas.Title className="fw-semibold text-black">
                MENU
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="mx-auto nav-links-gap align-items-xl-center">
                <Nav.Link as={NavLink} to="/" onClick={handleClose}>
                  Home
                </Nav.Link>
                <Nav.Link as={NavLink} to="/courses" onClick={handleClose}>
                  Trainings
                </Nav.Link>

                {/* --- MEGA MENU: STARTUP CARD --- */}
                <NavDropdown
                  title="Startup Card"
                  id="startup-mega-menu"
                  className="mega-menu-nav-item"
                >
                  <div className="mega-menu-container d-flex">
                    <div className="mega-links-box">
                      <NavDropdown.Item
                        as={Link}
                        to="/startup-card"
                        onClick={handleClose}
                      >
                        <div className="dropdown-title">National Startup Card Program</div>
                        <p className="dropdown-desc">
                          Overview, benefits, and instructions
                        </p>
                      </NavDropdown.Item>
                      <NavDropdown.Item
                        as={Link}
                        to="/startup-card/business"
                        onClick={handleClose}
                      >
                        <div className="dropdown-title"> National Startup Card for Business
                        </div>
                        <p className="dropdown-desc">
                          Empowering local entrepreneurs
                        </p>
                      </NavDropdown.Item>
                      <NavDropdown.Item
                        as={Link}
                        to="/startup-card/student"
                        onClick={handleClose}
                      >
                        <div className="dropdown-title"> National Startup Card for Students</div>
                        <p className="dropdown-desc">
                          Financial support for learners
                        </p>
                      </NavDropdown.Item>
                    </div>
                    <div className="mega-image-box d-none d-xl-flex flex-column align-items-center justify-content-center">
                      <img
                        src="/images/Startup Card.png"
                        alt="Startup Card"
                      />
                      <div className="mt-3 text-center">
                        <span className="badge-tech">2026 Edition</span>
                        <p className="mega-footer-text">
                          National Startup Program
                        </p>
                      </div>
                    </div>
                  </div>
                </NavDropdown>

                {/* --- MEGA MENU: GLOBAL SOLUTIONS (Updated Image Path) --- */}
                <NavDropdown
                  title="Global Solutions"
                  id="solutions-mega-menu"
                  className="mega-menu-nav-item"
                >
                  <div className="mega-menu-container d-flex">
                    <div className="mega-links-box">
                      <NavDropdown.Item
                        as={NavLink}
                        to="/b2b"
                        onClick={handleClose}
                      >
                        <div className="dropdown-title">B2B Solutions</div>
                        <p className="dropdown-desc">
                          Tech partnerships for industry
                        </p>
                      </NavDropdown.Item>
                      <NavDropdown.Item
                        as={NavLink}
                        to="/b2c"
                        onClick={handleClose}
                      >
                        <div className="dropdown-title">B2C Solutions</div>
                        <p className="dropdown-desc">
                          Direct services for individuals
                        </p>
                      </NavDropdown.Item>
                    </div>
                    <div className="mega-image-box d-none d-xl-flex flex-column align-items-center justify-content-center">
                      {/* Is line mein aapki batayi hui image call ki gayi hai */}
                      <img src="/images/Startup Card.png" alt="Global Solutions" />
                      <div className="mt-3 text-center">
                        <span
                          className="badge-tech"
                          style={{ background: "#225d0b" }}
                        >
                          Global Outreach
                        </span>
                        <p className="mega-footer-text">B2B & B2C Excellence</p>
                      </div>
                    </div>
                  </div>
                </NavDropdown>

                <Nav.Link as={NavLink} to="/about-us" onClick={handleClose}>
                  About Us
                </Nav.Link>

                <NavDropdown title="Help Desk" id="help-nav-dropdown">
                  <NavDropdown.Item
                    as={NavLink}
                    to="/faqs"
                    onClick={handleClose}
                  >
                    FAQs
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={NavLink}
                    to="/howitswork"
                    onClick={handleClose}
                  >
                    Process
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={NavLink}
                    to="/contact-us"
                    onClick={handleClose}
                  >
                    Support
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown
                  title={user?.user?.fullName ? `Hi, ${user.user.fullName}` : "Account"}
                  id="portal-nav-dropdown"
                  className="portal-highlight"
                >
                  {!user ? (
                    <>
                      <NavDropdown.Item
                        as={NavLink}
                        to="/login"
                        onClick={handleClose}
                      >
                        Login
                      </NavDropdown.Item>
                      <NavDropdown.Item
                        as={NavLink}
                        to="/apply-now"
                        onClick={handleClose}
                      >
                        Register
                      </NavDropdown.Item>
                    </>
                  ) : (
                    <>
                      <NavDropdown.Item disabled className="text-dark fw-semibold">
                        ID: {user.user.rollNumber}
                      </NavDropdown.Item>
                      <NavDropdown.Item
                        as={Link}
                        to="/student-dashboard"
                        onClick={handleClose}
                      >
                        Student Dashboard
                      </NavDropdown.Item>
                      <NavDropdown.Divider />
                      <NavDropdown.Item
                        onClick={handleLogout}
                        className="text-danger"
                      >
                        Logout
                      </NavDropdown.Item>
                    </>
                  )}
                </NavDropdown>
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>

      <style jsx>{`
        .header {
          border-bottom: 1px solid #000000;
          background: #ffffff;
          font-family: "Inter", sans-serif;
        }

        :global(.nav-link) {
          color: #000000 !important;
          font-weight: 500 !important;
          font-size: clamp(13px, 1.2vw, 15px);
          padding: 8px clamp(10px, 1.5vw, 16px) !important;
          transition: color 0.2s ease;
        }
        :global(.nav-link:hover),
        :global(.nav-link.active) {
          color: ${primaryGreen} !important;
        }

        /* Prevent link active color from overriding dropdown white text color */
        :global(.dropdown-item.active),
        :global(.dropdown-item:hover) {
          color: #ffffff !important;
        }

        .nav-logo {
          height: clamp(35px, 4vw, 50px);
          transition: height 0.3s ease;
        }

        /* Mega Menu Style */
        :global(.mega-menu-nav-item .dropdown-menu) {
          width: 550px;
          padding: 0;
          border: 1px solid #dcdcdc;
          // box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-radius: 12px;
          margin-top: 10px;
          left: 50% !important;
          transform: translateX(-50%) !important;
        }

        .mega-menu-container {
          min-width: 550px;
        }
        .mega-links-box {
          flex: 1;
          padding: 24px;
        }
        .dropdown-title {
          font-weight: 600;
          color: #000;
          font-size: 15px;
          transition: all 0.2s ease;
        }
        .dropdown-desc {
          font-size: 13px;
          color: #64748b; /* Visible by default on white */
          margin: 0;
          transition: all 0.2s ease;
        }

        /* Dropdown states handled globally in global.css */

        /* Specifically target NavLink active state if it differs */
        :global(.dropdown-item.active),
        :global(.dropdown-item:active) {
           background-color: #225d0b !important;
           color: #ffffff !important;
        }

        .mega-image-box {
          flex: 0.8;
          background: #f8f9fa;
          padding: 24px;
          border-left: 1px solid #f1f3f4;
        }
        .mega-image-box img {
          width: 100%;
          border-radius: 8px;
          max-height: 120px;
          object-fit: cover;
        }

        .badge-tech {
          background: ${primaryGreen};
          color: #fff;
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 600;
          text-transform: uppercase;
        }
        .mega-footer-text {
          font-size: 12px;
          font-weight: 600;
          color: #ffffff;
          margin-top: 5px;
        }

        .btn-google-style {
          background-color: ${primaryGreen};
          color: #ffffff;
          border: none;
          padding: clamp(8px, 1vw, 10px) clamp(14px, 2vw, 24px);
          border-radius: 6px;
          font-weight: 600;
          font-size: clamp(11px, 1.2vw, 14px);
          white-space: nowrap;
          min-height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .btn-google-style:hover {
          background-color: #C9A227;
          box-shadow: 0 4px 12px rgba(201, 162, 39, 0.3);
          color: #ffffff;
        }
        .btn-lms-outline {
          background: #ffffff;
          border: 1px solid ${primaryGreen};
          color: ${primaryGreen};
          padding: clamp(8px, 1vw, 10px) clamp(14px, 2vw, 24px);
          border-radius: 6px;
          font-weight: 600;
          font-size: clamp(11px, 1.2vw, 14px);
          white-space: nowrap;
          transition: all 0.2s ease;
          min-height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .btn-lms-outline:hover {
          background-color: ${primaryGreen};
          color: #ffffff;
          border-color: ${primaryGreen};
        }

        @media (max-width: 1199px) {
          :global(.mega-menu-nav-item .dropdown-menu) {
            width: 100%;
            transform: none !important;
            left: 0 !important;
            border-radius: 0;
            border: none;
            box-shadow: none;
          }
          .mega-menu-container {
            min-width: auto;
            flex-direction: column;
          }
          .mega-links-box {
            padding: 15px;
          }
          .mega-image-box {
            display: none !important;
          }
          .dropdown-title { font-size: 14px; }
          .dropdown-desc { font-size: 12px; }
        }

        @media (max-width: 575px) {
          .btn-google-style, .btn-lms-outline {
            padding: 8px 16px;
            font-size: 12px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;

