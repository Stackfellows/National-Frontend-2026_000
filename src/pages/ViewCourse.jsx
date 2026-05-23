import React, { useEffect } from "react";
import AntigravityBackground from "../components/AntigravityBackground";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCourses } from "../context/CoursesContext";
import { useModal } from "../context/ModalContext";
import { courseContentData } from "../data/courseContent";
import {
  FaCheckCircle,
  FaCoins,
  FaConnectdevelop,
  FaGlobe,
  FaLaptop,
} from "react-icons/fa";
import { IoCardOutline } from "react-icons/io5";

const ViewCourse = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, userProfile } = useAuth();
  const { userCourses, addCourse } = useCourses();
  const { showSuccess, showWarning, showInfo } = useModal();

  const themeAccent = "#225d0b"; // Brand Green

  const courseNameFromURL = searchParams.get("course");
  const courseName = courseNameFromURL || "WordPress Website Development";
  const courseContent =
    courseContentData[courseName] ||
    courseContentData["WordPress Website Development"];

  const isAlreadyEnrolled = userProfile && (userProfile.testScore !== null || userProfile.rollNumber);

  const getButtonText = () => {
    if (!isAuthenticated()) return "Login to Register";
    if (isAlreadyEnrolled) return "Already Enrolled ✓";
    if (userCourses.includes(courseName)) return "Already Added ✓";
    if (userCourses.length >= 2) return "Max Courses Reached";
    return "Register Course";
  };

  const getButtonClass = () => {
    if (!isAuthenticated()) return "btn-action login-style";
    if (isAlreadyEnrolled || userCourses.includes(courseName)) return "btn-action added-style";
    if (userCourses.length >= 2) return "btn-action disabled-style";
    return "btn-action register-style";
  };

  const isButtonDisabled = () => {
    if (!isAuthenticated()) return false;
    return isAlreadyEnrolled || userCourses.includes(courseName) || userCourses.length >= 2;
  };

  const handleRegisterClick = (e) => {
    e.preventDefault();
    const btnText = getButtonText();
    if (btnText === "Login to Register") {
      navigate("/login");
      return;
    }
    if (isAuthenticated()) {
      if (userCourses.length >= 2) {
        showWarning("You can only enroll in up to 2 courses.");
        return;
      }
      if (userCourses.includes(courseName)) {
        showInfo("This course is already in your selection!");
        return;
      }
      addCourse(courseName);
      showSuccess(`${courseName} has been added!`);
      navigate("/admission-test");
    } else {
      showInfo("Please login first to register");
      navigate("/login");
    }
  };

  return (
    <div className="view-course-page">
      {/* Interactive Centered Hero Section */}
      <div className="banner-interactive">
        <div className="hero-split-bg"></div>
        {/* Particle color set to Green for interaction */}
        <div className="particle-container">
          <AntigravityBackground />
        </div>

        <div className="container position-relative" style={{ zIndex: 10 }}>
          <div className="row justify-content-center text-center">
            <div className="col-lg-10 px-3">
              <div className="premium-tag mx-auto">
                <span className="pulse-dot"></span> PROFESSIONAL TRAINING
              </div>
              <h1 className="main-title-split">{courseName}</h1>
              <p className="description-split mx-auto">
                {courseContent.description}
              </p>

              <div className="info-glass-pills mt-4 justify-content-center">
                <div className="pill-item">
                  <span className="label">Mode:</span> <span>Recorded</span>
                </div>
                <div className="pill-item">
                  <span className="label">Duration:</span> <span>3 Months</span>
                </div>
                <div className="pill-item">
                  <span className="label">Level:</span>{" "}
                  <span>Beginner to Pro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container py-lg-5 py-4 content-wrapper-move-up">
        <div className="row g-4 g-lg-5">
          {/* Left Column */}
          <div className="col-lg-7 order-2 order-lg-1">
            <section className="course-card-minimal">
              <h3 className="modern-label">Course Overview</h3>
              <p className="modern-text">{courseContent.aboutCourse}</p>

              <hr className="my-4 my-lg-5" />

              <h3 className="modern-label">Target Audience</h3>
              <ul className="modern-list">
                {courseContent.whoCanJoin.map((item, index) => (
                  <li key={index}>
                    <FaCheckCircle className="icon" /> {item}
                  </li>
                ))}
              </ul>

              <div className="experience-box">
                <i className="fa-solid fa-info-circle"></i>
                <span>
                  <strong>No prior experience required.</strong> We start from
                  the very basics.
                </span>
              </div>

              <hr className="my-4 my-lg-5" />

              <h3 className="modern-label">Curriculum Highlights</h3>
              <div className="learning-features-grid">
                {courseContent.whatWillYouLearn.map((item, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-dot"></div>
                    {item}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="sticky-sidebar-modern">
              <div className="sidebar-image-container">
                <img src={courseContent.image} alt={courseName} />
                <div className="image-overlay"></div>
              </div>

              <div className="p-3 p-lg-4 bg-white">
                <button
                  onClick={handleRegisterClick}
                  className={getButtonClass()}
                  disabled={isButtonDisabled()}
                >
                  {getButtonText()}
                </button>

                <h6 className="sidebar-section-title">COURSE BENEFITS</h6>
                <div className="benefit-list-modern">
                  <BenefitRow
                    icon={<FaCheckCircle />}
                    label="Certificate"
                    value="Yes"
                    color={themeAccent}
                  />
                  <BenefitRow
                    icon={<FaLaptop />}
                    label="Evaluation"
                    value="Yes"
                    color={themeAccent}
                  />
                  <BenefitRow
                    icon={<FaGlobe />}
                    label="Language"
                    value="Urdu/Eng"
                    color={themeAccent}
                  />
                  <BenefitRow
                    icon={<FaCoins />}
                    label="Fee"
                    value="FREE"
                    color={themeAccent}
                  />
                  <BenefitRow
                    icon={<IoCardOutline />}
                    label="Startup Card"
                    value="Eligible"
                    color={themeAccent}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .view-course-page {
          background: #fafafa;
          font-family: 'Montserrat', sans-serif;
          overflow-x: hidden;
        }

        /* Interactive Hero Section */
        .banner-interactive {
          position: relative;
          background: #225d0b;
          padding: 140px 0 100px;
          overflow: hidden;
        }

        .hero-split-bg {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 70%;
          height: 100%;
          /* Slightly lighter green or gradient for split effect, or transparent if not needed */
          background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
          clip-path: polygon(10% 0, 100% 0, 90% 100%, 0% 100%);
          z-index: 1;
        }

        .particle-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .premium-tag {
          position: relative;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 0, 0, 0.2);
          color: #fff;
          padding: 6px 16px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background: #fff;
          border-radius: 50%;
          box-shadow: 0 0 10px #fff;
          animation: pulse 2s infinite;
        }

        .main-title-split {
          position: relative;
          z-index: 10;
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(28px, 5vw, 56px);
          font-weight: 800;
          margin-top: 20px;
          letter-spacing: -0.5px;
          text-transform: uppercase;
          line-height: 1.2;
        }

        .description-split {
          position: relative;
          z-index: 10;
          color: #ffffff !important;
          opacity: 1 !important;
          font-weight: 500;
          font-size: clamp(15px, 2vw, 18px);
          max-width: 800px;
          line-height: 1.6;
          margin-top: 15px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3); /* improved contrast */
        }

        .info-glass-pills {
          position: relative;
          z-index: 10;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .pill-item {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 8px 18px;
          border-radius: 50px;
          color: #ffffff;
          font-size: 13px;
          backdrop-filter: blur(10px);
        }

        .pill-item .label {
          opacity: 1;
          color: #ffffff;
          margin-right: 5px;
        }

        /* Content Adjustments */
        .content-wrapper-move-up {
          margin-top: -40px;
          position: relative;
          z-index: 20;
        }

        .course-card-minimal {
          background: #fff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04);
        }

        .modern-label {
          font-size: 22px;
          font-weight: 600;
          color: #000;
          margin-bottom: 15px;
        }
        .modern-text {
          color: #555;
          line-height: 1.8;
          font-size: 15px;
        }

        .modern-list {
          list-style: none;
          padding: 0;
        }
        .modern-list li {
          padding: 10px 0;
          border-bottom: 1px solid #f0f0f0;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: #444;
          font-size: 14px;
        }
        .modern-list li .icon {
          color: ${themeAccent};
          margin-top: 3px;
          flex-shrink: 0;
        }

        .experience-box {
          margin-top: 20px;
          background: #f0f9eb;
          border-left: 4px solid ${themeAccent};
          padding: 15px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #2c5e1a;
          font-size: 14px;
        }

        .learning-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 12px;
        }

        .feature-item {
          background: #fdfdfd;
          border: 1px solid #eee;
          padding: 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .feature-dot {
          width: 6px;
          height: 6px;
          background: ${themeAccent};
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Sidebar Styling */
        .sticky-sidebar-modern {
          position: sticky;
          top: 90px;
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
        }

        .sidebar-image-container {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        .sidebar-image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(0, 0, 0, 0.5)
          );
        }

        .btn-action {
          width: 100%;
          padding: 16px;
          border-radius: 8px;
          font-weight: 600;
          letter-spacing: 0.5px;
          transition: 0.3s;
          border: none;
          margin-bottom: 25px;
          text-transform: uppercase;
          font-size: 14px;
        }

        .register-style {
          background: #000;
          color: #fff;
        }
        .register-style:hover {
          background: ${themeAccent};
          transform: translateY(-2px);
        }

        .login-style {
          background: ${themeAccent};
          color: #fff;
        }
        .added-style {
          background: #f0f0f0;
          color: #888;
          border: 1px solid #ddd;
        }
        .disabled-style {
          background: #eee;
          color: #bbb;
          cursor: not-allowed;
        }

        .sidebar-section-title {
          font-size: 11px;
          font-weight: 600;
          color: #000000;
          letter-spacing: 1.5px;
          margin-bottom: 15px;
          border-bottom: 1px solid #eee;
          padding-bottom: 8px;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.5;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        /* Responsive Breakpoints */
        @media (max-width: 991px) {
          .hero-split-bg {
            width: 100%;
            clip-path: none;
            border-radius: 0;
            display: none; /* Hide split bg on mobile for cleaner look */
          }
          .banner-interactive {
            padding: 100px 0 70px;
          }
          .content-wrapper-move-up {
            margin-top: 15px;
          }
          .sticky-sidebar-modern {
            position: relative;
            top: 0;
            margin-bottom: 20px;
          }
          .course-card-minimal {
            padding: 20px;
          }
        }

        @media (max-width: 576px) {
          .main-title-split {
            font-size: 26px;
          }
          .pill-item {
            width: 100%;
            text-align: center;
          }
          .learning-features-grid {
            grid-template-columns: 1fr;
          }
          .banner-interactive {
            padding: 80px 0 60px;
          }
        }
      `}</style>
    </div>
  );
};

const BenefitRow = ({ icon, label, value, color }) => (
  <div
    className="d-flex justify-content-between align-items-center mb-3"
    style={{ fontSize: "14px" }}
  >
    <div className="d-flex align-items-center gap-2 text-muted">
      <span style={{ color }}>{icon}</span> {label}
    </div>
    <div className="fw-semibold text-dark">{value}</div>
  </div>
);

export default ViewCourse;
