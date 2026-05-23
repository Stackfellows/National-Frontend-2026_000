import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import StarRating from "./StarRating";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";
import { AVAILABLE_COURSES } from "../utils/courses";

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const primaryGreen = "#225d0b"; // Official Govt Green

  // Cards per row logic is now handled exclusively via CSS for better performance

  useEffect(() => {
    AOS.init({ duration: 500, once: true, offset: 0 });
  }, []);

  // Filter courses based on search term
  const filteredCourses = AVAILABLE_COURSES.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get only the visible courses
  const visibleCourses = filteredCourses.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="govt-courses-section">
      <div className="container position-relative">
        <div className="row align-items-end mb-5">
          <div className="col-lg-8">
            <div className="official-badge mb-2">
              <span className="dot-blink"></span>
              Professional Training Modules
            </div>
            <h2 className="official-title">
              <TextReveal text="Learn, Grow, Succeed" />
            </h2>
            <p className="official-lead-text">
              NEIP offers structured, practical, and outcome-oriented training
              programs designed to prepare participants for employment,
              freelancing, and entrepreneurship in the digital economy.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mb-2">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search modules..."
                className="course-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="search-icon-btn">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {visibleCourses.map((course, index) => {
            return (
              <div
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                key={index}
              >
                <div className="course-clean-card">
                  <div className="card-img-holder">
                    <img
                      src={course.image}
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
          {filteredCourses.length === 0 && (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">No modules found matching "{searchTerm}"</h4>
            </div>
          )}
        </div>

        {visibleCount < filteredCourses.length && (
          <div className="row mt-5 pt-3">
            <div className="col-12 text-center" data-aos="fade-up">
              <button className="gov-action-btn-main" onClick={handleShowMore}>
                Show More Modules
                <i className="fa-solid fa-angles-down ms-2"></i>
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .govt-courses-section {
          background-color: #ffffff;
          padding: 80px 0;
          font-family: "Segoe UI", Roboto, Arial, sans-serif;
        }

        .official-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: ${primaryGreen};
          font-weight: 600;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: #f0fdf4;
          padding: 5px 15px;
          border-radius: 4px;
        }

        .dot-blink {
          width: 7px;
          height: 7px;
          background: ${primaryGreen};
          border-radius: 50%;
          animation: blink 1.5s infinite;
        }

        @keyframes blink {
          0% {
            opacity: 1;
          }
          50% {
            opacity: 0.4;
          }
          100% {
            opacity: 1;
          }
        }

        .official-title {
          font-size: clamp(24px, 5vw, 42px);
          font-weight: 600;
          color: #1a1a1a;
          margin: 10px 0 15px;
        }

        .official-lead-text {
          font-size: 16px;
          color: #4b5563;
          line-height: 1.6;
          max-width: 600px;
        }

        .search-container {
          position: relative;
          max-width: 350px;
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .course-search-input {
          flex: 1;
          padding: 12px 20px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
          transition: all 0.3s ease;
          background: #f9fafb;
        }

        .course-search-input:focus {
          border-color: ${primaryGreen};
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(34, 93, 11, 0.1);
        }

        .search-icon-btn {
          background: ${primaryGreen};
          color: white;
          border: none;
          width: 45px;
          height: 45px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .search-icon-btn:hover {
          filter: brightness(1.1);
          transform: scale(1.05);
        }

        .gov-outline-btn {
          background: transparent;
          color: ${primaryGreen};
          border: 1px solid ${primaryGreen};
          padding: 10px 24px;
          border-radius: 5px;
          font-weight: 600;
          font-size: 14px;
          transition: 0.3s;
        }

        .gov-outline-btn:hover {
          background: ${primaryGreen};
          color: #ffffff;
        }

        /* Course Card Styling */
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
          background: #f9fafb;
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
          font-family: 'Montserrat', sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 12px;
          line-height: 1.3;
          letter-spacing: -0.2px;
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
          color: #4b5563;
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
          .govt-courses-section {
            padding: 50px 0;
          }
          .official-title {
            font-size: 26px;
          }
          .official-lead-text {
            max-width: 100%;
            text-align: center;
          }
          .row.align-items-end {
            text-align: center;
          }
          .official-badge {
            margin-bottom: 15px;
          }
          .gov-outline-btn {
            display: none;
          } /* Mobile par main button niche kafi hai */
        }
      `}</style>
    </div>
  );
};

export default Courses;
