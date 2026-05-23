import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAmazon,
  faShopify,
  faReact,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
import {
  faBullhorn,
  faRobot,
  faLock,
  faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";

const courses = [
  { name: "Amazon Virtual Assistant", icon: faAmazon },
  { name: "Shopify & Daraz", icon: faShopify },
  { name: "Digital Marketing & AI", icon: faBullhorn },
  { name: "Freelancing Program", icon: faLaptopCode },
  { name: "Artificial Intelligence", icon: faRobot },
  { name: "Startup & Business Management", icon: faLaptopCode },
  { name: "Tiktok Shop", icon: faBullhorn },
  { name: "Walmart Expert", icon: faAmazon },
];

const CoursesCategory = () => {
  const primaryGreen = "#225d0b";
  const themeAccent = "#C9A227";

  return (
    <div className="courses-category-section">
      <div className="container">
        {/* Header Section */}
        <div className="header-wrapper mb-5">
          <span className="official-sub-label">Available Skill Programs</span>
          <h2 className="official-main-title">
            <TextReveal text="Explore Our Categories" />
          </h2>
        </div>

        {/* Grid Section */}
        <div className="row g-4">
          {courses.map((course, index) => (
            <div key={index} className="col-xl-3 col-lg-4 col-md-6 col-sm-12">
              <Link to="/courses" className="govt-course-card">
                <div className="icon-box">
                  <FontAwesomeIcon icon={course.icon} />
                </div>
                <div className="text-box">
                  <span className="course-name-text">{course.name}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .courses-category-section {
          padding: 80px 0;
          background: #ffffff;
          font-family: 'Montserrat', sans-serif;
        }

        .header-wrapper {
          text-align: left;
          border-left: 4px solid ${primaryGreen};
          padding-left: 20px;
        }

        .official-sub-label {
          color: ${primaryGreen};
          font-size: 13px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 600;
          display: block;
        }

        .official-main-title {
          font-size: 32px;
          color: #1a1a1a;
          margin-top: 5px;
          font-weight: 500; /* Minimal bold for professional look */
        }

        .govt-course-card {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px 25px;
          background: #ffffff;
          border: 1px solid #f0f0f0;
          border-radius: 8px; /* Clean rectangular look with slight curve */
          text-decoration: none;
          transition: all 0.3s ease;
          height: 100%;
        }

        .icon-box {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${primaryGreen};
          font-size: 20px;
          flex-shrink: 0;
          transition: 0.3s;
        }

        .course-name-text {
          color: #000000;
          font-size: 15px;
          font-weight: 600; /* Slightly bolder for premium look */
          line-height: 1.3;
          transition: 0.3s;
          font-family: 'Montserrat', sans-serif;
        }

        /* Hover Effects - Minimal */
        .govt-course-card:hover {
          background: #fdfaf3;
          border-color: ${themeAccent};
          transform: translateY(-2px);
        }

        .govt-course-card:hover .icon-box {
          color: ${themeAccent};
        }

        .govt-course-card:hover .course-name-text {
          color: ${primaryGreen};
        }

        /* Responsive Settings */
        @media (max-width: 991px) {
          .header-wrapper {
            text-align: center;
            border-left: none;
            padding-left: 0;
          }
          .official-main-title {
            font-size: 28px;
          }
        }

        @media (max-width: 767px) {
          .courses-category-section {
            padding: 50px 15px;
          }
          .govt-course-card {
            padding: 15px 20px;
            justify-content: flex-start;
          }
          .course-name-text {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .official-main-title {
            font-size: 24px;
          }
          .row.g-4 {
            --bs-gutter-y: 1rem;
          } /* Reduce gap on small screens */
        }
      `}</style>
    </div>
  );
};

export default CoursesCategory;
