import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Navbar,
  Nav,
  NavDropdown,
  Container,
} from "react-bootstrap";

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
    <>
      <header className="header fixed-top">
      <Navbar expand="xl" className="py-2 header-navbar" expanded={showOffcanvas}>
        <Container fluid className="px-2 px-lg-5">
          <div className="d-flex align-items-center">
            <Navbar.Toggle
              aria-controls="basic-navbar-nav"
              className="border-0 shadow-none me-2 custom-toggle p-1"
              onClick={() => setShowOffcanvas(!showOffcanvas)}
            />
            <Navbar.Brand as={Link} to="/" className="logos m-0 p-0">
              <img src="/neip-logo.png" alt="NEIP Logo" className="nav-logo" />
            </Navbar.Brand>
          </div>

          <div className="d-flex align-items-center gap-2 gap-lg-3 order-xl-last header-actions">
            {user ? (
              <Link
                to="/student-dashboard"
                className="btn-google-style text-decoration-none shine-btn"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/apply-now"
                className="btn-google-style text-decoration-none shine-btn"
              >
                Apply Now
              </Link>
            )}
            {user && paidUser && (
              <Link
                to="https://lms.neip.pk/"
                target="_blank"
                className="btn-lms-outline text-decoration-none d-none d-md-inline-flex"
              >
                LMS Portal
              </Link>
            )}
          </div>

          <Navbar.Collapse id="basic-navbar-nav" className="navbar-collapse-custom">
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
                          National Startup Card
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
                    Contact Us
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
                      {paidUser && (
                        <NavDropdown.Item
                          as="a"
                          href="https://lms.neip.pk/"
                          target="_blank"
                          onClick={handleClose}
                        >
                          LMS Portal
                        </NavDropdown.Item>
                      )}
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
          </Navbar.Collapse>
        </Container>
      </Navbar>
      </header>

      <div className="header-spacer"></div>

      <style>{`
        .header {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.5);
          font-family: "Inter", sans-serif;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
          position: fixed !important;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1030;
        }

        .header-spacer {
          height: 80px;
        }

        /* Shine effect across the navbar top border */
        .header::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(34, 93, 11, 0.8), transparent);
          animation: navbarShine 4s infinite linear;
          z-index: 1031;
        }

        @keyframes navbarShine {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        
        .header-navbar {
          transition: all 0.3s ease;
        }

        .nav-link {
          color: #334155 !important;
          font-weight: 500 !important;
          font-size: clamp(13px, 1.2vw, 15px);
          padding: 8px clamp(10px, 1.5vw, 16px) !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          display: inline-block;
        }

        /* Animated underline for links */
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 2px;
          left: 50%;
          background-color: ${primaryGreen};
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateX(-50%);
          border-radius: 2px;
          opacity: 0;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 70%;
          opacity: 1;
        }

        .nav-link:hover,
        .nav-link.active {
          color: ${primaryGreen} !important;
          transform: translateY(-2px);
        }

        /* Prevent link active color from overriding dropdown white text color */
        .dropdown-item.active,
        .dropdown-item:hover {
          color: #ffffff !important;
          transform: translateX(4px);
          transition: all 0.2s ease;
        }
        .dropdown-item {
          transition: all 0.2s ease;
        }

        .nav-logo {
          height: clamp(35px, 5vw, 55px);
          width: auto;
          max-width: 180px;
          object-fit: contain;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-logo:hover {
          transform: scale(1.05);
        }

        /* Mega Menu & Regular Dropdown Style */
        .mega-menu-nav-item .dropdown-menu {
          width: 550px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 12px;
          margin-top: 15px;
          left: 50% !important;
          transform: translateX(-50%) translateY(10px) !important;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: block; /* to allow opacity transition */
          pointer-events: none;
          position: absolute;
          top: 100%;
        }

        .mega-menu-nav-item.show .dropdown-menu,
        .mega-menu-nav-item:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0) !important;
          pointer-events: auto;
        }

        /* Regular Dropdowns (Help Desk, Account) */
        .nav-item.dropdown .dropdown-menu {
          margin-top: 10px;
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 8px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          position: absolute;
          top: 100%;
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
          color: #1e293b;
          font-size: 15px;
          transition: all 0.2s ease;
        }
        .dropdown-desc {
          font-size: 13px;
          color: #64748b; 
          margin: 0;
          transition: all 0.2s ease;
        }

        .dropdown-item.active,
        .dropdown-item:active {
           background-color: #225d0b !important;
           color: #ffffff !important;
        }

        .mega-image-box {
          flex: 0.8;
          background: linear-gradient(135deg, #f8f9fa 0%, #e2e8f0 100%);
          padding: 24px;
          border-radius: 0 12px 12px 0;
        }
        .mega-image-box img {
          width: 100%;
          border-radius: 8px;
          max-height: 120px;
          object-fit: cover;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: transform 0.4s ease;
        }
        .mega-menu-nav-item:hover .mega-image-box img {
          transform: scale(1.05);
        }

        .badge-tech {
          background: ${primaryGreen};
          color: #fff;
          font-size: 10px;
          padding: 4px 10px;
          border-radius: 20px;
          font-weight: 600;
          text-transform: uppercase;
          box-shadow: 0 2px 8px rgba(34, 93, 11, 0.3);
        }
        .mega-footer-text {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
          margin-top: 10px;
        }

        .btn-google-style {
          background-color: ${primaryGreen};
          color: #ffffff;
          border: none;
          padding: clamp(6px, 1vw, 8px) clamp(14px, 2vw, 24px);
          border-radius: 8px;
          font-weight: 600;
          font-size: clamp(12px, 1.2vw, 14px);
          white-space: nowrap;
          min-height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        .btn-google-style::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: all 0.4s ease;
        }
        .btn-google-style:hover::before {
          left: 100%;
        }
        .btn-google-style:hover {
          background-color: #1a4708;
          box-shadow: 0 6px 16px rgba(34, 93, 11, 0.3);
          transform: translateY(-2px);
          color: #ffffff;
        }
        
        .btn-lms-outline {
          background: rgba(255,255,255,0.8);
          border: 1.5px solid ${primaryGreen};
          color: ${primaryGreen};
          padding: clamp(6px, 1vw, 8px) clamp(14px, 2vw, 24px);
          border-radius: 8px;
          font-weight: 600;
          font-size: clamp(12px, 1.2vw, 14px);
          white-space: nowrap;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          min-height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .btn-lms-outline:hover {
          background-color: ${primaryGreen};
          color: #ffffff;
          border-color: ${primaryGreen};
          box-shadow: 0 6px 16px rgba(34, 93, 11, 0.2);
          transform: translateY(-2px);
        }

        .custom-toggle {
          transition: transform 0.2s ease;
        }
        .custom-toggle:active {
          transform: scale(0.9);
        }

        @media (max-width: 1199px) {
          .navbar-collapse-custom {
            background: #ffffff;
            padding: 15px;
            border-radius: 12px;
            margin-top: 10px;
            max-height: calc(100vh - 80px);
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          }
          .mega-menu-nav-item .dropdown-menu,
          .nav-item.dropdown .dropdown-menu {
            width: 100%;
            transform: none !important;
            left: 0 !important;
            border-radius: 0;
            border: none;
            box-shadow: none;
            position: static !important;
            opacity: 1;
            visibility: visible;
            display: none;
            pointer-events: auto;
            background: transparent;
            margin-top: 0;
          }
          .mega-menu-nav-item.show .dropdown-menu,
          .nav-item.dropdown.show .dropdown-menu {
             display: block;
          }
          .mega-menu-container {
            min-width: auto;
            flex-direction: column;
          }
          .mega-links-box {
            padding: 10px 0;
          }
          .mega-image-box {
            display: none !important;
          }
          .dropdown-title { font-size: 14px; }
          .dropdown-desc { font-size: 12px; }
        }

        @media (max-width: 991px) {
          .header-spacer {
            height: 70px;
          }
        }

        @media (max-width: 575px) {
          .btn-google-style, .btn-lms-outline {
            padding: 5px 12px;
            font-size: 12px;
            min-height: 32px;
          }
          .header-actions {
            gap: 6px !important;
          }
          .nav-logo {
            height: clamp(28px, 6vw, 40px);
            max-width: 120px;
            margin-top: 4px;
          }
          .header-spacer {
            height: 60px;
          }
        }

        @media (max-width: 400px) {
           .btn-google-style {
              padding: 4px 10px;
              font-size: 11px;
           }
           .header-actions {
              gap: 4px !important;
           }
           .nav-logo {
              height: clamp(24px, 5vw, 32px);
              max-width: 100px;
              margin-top: 3px;
           }
        }
      `}</style>
    </>
  );
};

export default Header;

