import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import StarRating from "../components/StarRating";
import AntigravityBackground from "../components/AntigravityBackground";
import { Link } from "react-router-dom";
import StatCounter from "../components/StatsCounter";
import TextReveal from "../components/TextReveal";
import { AVAILABLE_COURSES } from "../utils/courses";

const AllCourses = () => {
  const [cardsPerRow, setCardsPerRow] = useState(3);
  const [showAll, setShowAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const primaryGreen = "#225d0b"; // Official Govt Green
  const themeAccent = "#225d0b"; // Using primary green for accent too as per "No overlapping" rule

  const updateCardsPerRow = () => {
    const width = window.innerWidth;
    if (width <= 600) setCardsPerRow(1);
    else if (width <= 992) setCardsPerRow(2);
    else setCardsPerRow(3);
  };

  useEffect(() => {
    updateCardsPerRow();
    window.addEventListener("resize", updateCardsPerRow);
    AOS.init({ duration: 800, once: false });
    return () => window.removeEventListener("resize", updateCardsPerRow);
  }, []);

  const filteredCourses = AVAILABLE_COURSES.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const coursesToShow = showAll
    ? filteredCourses
    : filteredCourses.slice(0, 9);

  return (
    <>
      {/* --- MODERN BANNER SECTION --- */}
      <div className="modern-banner-wrapper">
        <div className="modern-banner">
          <div className="particle-container">
            <AntigravityBackground />
          </div>

          <div className="banner-overlay"></div>

          <div className="container position-relative" style={{ zIndex: 3 }}>
            <div className="row align-items-center py-5 banner-content-row">
              {/* Left Content */}
              <div className="col-lg-7 text-start" data-aos="fade-right">
                <div className="badge-wrapper mb-3">
                  <div className="official-badge-banner">
                    <span className="dot-blink"></span>
                    Professional Training Modules
                  </div>
                </div>
                <h1 className="banner-title fw-bold text-white mb-2">
                  <TextReveal text="Professional Training Modules" />
                </h1>
                <p className="banner-subtitle text-white opacity-100 mb-4">
                  NEIP offers high-impact, outcome-oriented training programs designed to prepare
                  participants for global employment and entrepreneurial excellence.
                </p>

                {/* --- Search Bar Integration --- */}
                <div className="search-bar-wrapper mb-4">
                  <div className="search-input-group">
                    <input
                      type="text"
                      placeholder="Search for a course (e.g. Graphic Design, Web Development)..."
                      className="course-search-field"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="search-btn-glass">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-3 mt-2">
                  <div className="stat-pill-glass">
                    <span className="fw-semibold">{AVAILABLE_COURSES.length}+</span> Modules
                  </div>
                  <div className="stat-pill-glass">
                    <span className="fw-semibold">4.9</span> Rating
                  </div>
                  <div className="stat-pill-glass">
                    <i className="fa-solid fa-shield-check me-2 text-white"></i> Govt Verified
                  </div>
                </div>
              </div>

              {/* Right Image with Glassmorphism */}
              <div className="col-lg-5 mt-5 mt-lg-0 d-flex justify-content-center" data-aos="zoom-in">
                <div className="image-frame-wrapper-glass">
                  <img
                    src="/images/Advanced IT Courses -2.jpeg"
                    alt="NEIP Advanced IT Courses"
                    className="modern-banner-img-glass"
                  />
                  <div className="floating-badge-glass">
                    <i className="fa-solid fa-certificate me-2 text-success"></i>
                    NEIP Certified
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- COURSES GRID SECTION --- */}
      <div className="all-courses-section py-5">
        <div className="container">
          <div className="row g-4">
            {coursesToShow.map((course, index) => {
              const delay = Math.floor(index / cardsPerRow) * 100;
              return (
                <div
                  className="col-lg-4 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay={delay}
                  key={index}
                >
                  <div className="course-clean-card">
                    <div className="card-img-holder">
                      <img
                        src={course.image || "/images/course-placeholder.jpg"}
                        alt={course.name}
                        className="img-fluid"
                      />
                      <div className="elearning-tag">E-Learning</div>
                    </div>

                    <div className="card-content-area">
                      <h5 className="course-title-main">{course.name}</h5>

                      <p className="certification-label">
                        <i className="fa-solid fa-circle-check me-1"></i>
                        NEIP Certified Program
                      </p>

                      <div className="rating-info mb-4">
                        <StarRating />
                        <span className="rating-score">4.9</span>
                      </div>

                      <Link
                        to={`/course-detail?course=${encodeURIComponent(course.name)}`}
                        className="text-decoration-none mt-auto"
                      >
                        <button className="view-detail-btn">
                          View Details
                          <i className="fa-solid fa-chevron-right ms-2 small"></i>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {!showAll && AVAILABLE_COURSES.length > 9 && (
            <div className="text-center mt-5">
              <button
                className="gov-action-btn-main"
                onClick={() => setShowAll(true)}
              >
                View More Courses <i className="fa-solid fa-plus ms-2"></i>
              </button>
            </div>
          )}
        </div>
      </div>

      <StatCounter />

      <style jsx>{`
        /* --- Banner Fixes --- */
        .modern-banner-wrapper {
          background: #225d0b;
          padding-top: 80px; /* Top se space taake animation cut na ho */
          overflow: hidden; /* Prevent overflow */
        }

        .modern-banner {
          position: relative;
          min-height: 500px;
          display: flex;
          align-items: center;
          padding-bottom: 60px;
        }

        .particle-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          /* Solid background as per requirements */
          background: #225d0b;
          z-index: 2;
        }

        .official-badge-banner {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: white;
          font-weight: 600;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 2px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 8px 20px;
          border-radius: 100px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        /* --- Search Bar Styling --- */
        .search-bar-wrapper {
          max-width: 600px;
          position: relative;
          z-index: 10;
        }

        .search-input-group {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .course-search-field {
          flex: 1;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 15px 25px;
          border-radius: 12px;
          color: #ffffff;
          font-size: 16px;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .search-btn-glass {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          width: 55px;
          height: 55px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: all 0.3s ease;
        }

        .search-btn-glass:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
        }

        .course-search-field::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .course-search-field:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.5);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }

        .stat-pill-glass {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          color: white;
          padding: 10px 22px;
          border-radius: 100px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          font-size: 14px;
          font-weight: 500;
        }

        /* --- Image Frame with Glassmorphism --- */
        .image-frame-wrapper-glass {
          position: relative;
          padding: 12px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3), 0 0 30px rgba(255, 255, 255, 0.1);
          max-width: 440px;
          z-index: 3;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .image-frame-wrapper-glass:hover {
          transform: translateY(-10px) rotateY(-5deg);
          border-color: rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.15);
        }

        .modern-banner-img-glass {
          width: 100%;
          border-radius: 16px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .floating-badge-glass {
          position: absolute;
          bottom: 25px;
          left: -20px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          color: #1a5d1a;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 700;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          font-size: 14px;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        /* --- Course Card Styling (Copied from Courses Component) --- */
        .all-courses-section {
          background-color: #fcfcfc;
        }

        .course-clean-card {
          background: #ffffff;
          border: 1px solid #f1f1f1;
          border-radius: 15px;
          height: 100%;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .course-clean-card:hover {
          border-color: ${primaryGreen};
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.18);
        }

        .card-img-holder {
          position: relative;
          height: 220px;
          overflow: hidden;
          background: #f8fafc;
        }

        .card-img-holder img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .course-clean-card:hover .card-img-holder img {
          transform: scale(1.08);
        }

        .elearning-tag {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background: rgba(255, 255, 255, 0.95);
          color: #000000;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 3px;
          text-transform: uppercase;
        }

        .card-content-area {
          padding: 22px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .course-title-main {
          font-size: 18px;
          font-weight: 600;
          color: #000000;
          margin-bottom: 10px;
          line-height: 1.4;
        }

        .certification-label {
          color: ${primaryGreen};
          font-weight: 500;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .rating-info {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rating-score {
          font-size: 14px;
          font-weight: 600;
          color: #000000;
        }

        .view-detail-btn {
          width: 100%;
          background: #f8fafc;
          border: 1px solid #edf2f7;
          color: #000000;
          padding: 11px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          transition: 0.3s;
        }

        .course-clean-card:hover .view-detail-btn {
          background: ${primaryGreen};
          color: #ffffff;
          border-color: ${primaryGreen};
        }

        .gov-action-btn-main {
          background: ${primaryGreen};
          color: #ffffff;
          border: none;
          padding: 14px 40px;
          border-radius: 6px;
          font-weight: 600;
          transition: 0.3s;
        }

        .gov-action-btn-main:hover {
          filter: brightness(1.2);
          transform: translateY(-2px);
        }

        @media (max-width: 991px) {
          .modern-banner-wrapper { padding-top: 60px; }
          .modern-banner { min-height: auto; padding-bottom: 80px; flex-direction: column; }
          .banner-title { font-size: 2rem !important; text-align: center; }
          .text-start { text-align: center !important; }
          .d-flex.flex-wrap { justify-content: center; }
          /* Updated overlay color for mobile to match theme */
          .banner-overlay { background: #225d0b; }
          .image-frame-wrapper { margin-top: 40px; }
          .stat-pill { margin-bottom: 10px; }
        }
      
      `}</style>
    </>
  );
};

export default AllCourses;