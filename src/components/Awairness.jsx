import React from "react";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";
import CountUp from "react-countup";

const Awairness = () => {
  const themeAccent = "#225d0b"; // Primary Dark Green

  return (
    <div className="awareness-simple-section">
      <div className="container">
        <div className="row g-4 align-items-center">
          {/* Left Side: Content */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="content-wrapper">
              <div className="official-tag">
                NEIP – National E-Commerce & Incubation Program
              </div>

              <h2 className="govt-title">
                <TextReveal text="Build Your Future with NEIP – National E-Commerce & Incubation Program " />
              </h2>

              <p className="govt-description">
                Empowering youth through free digital skills education. Join the
                national movement and transform your career today with our
                expert-led programs. Our mission is to bridge the gap between
                talent and opportunity.
              </p>

              <div className="govt-action-group">
                <Link to="/courses" className="text-decoration-none">
                  <button className="btn-govt-solid">View All Courses</button>
                </Link>
                <Link to="/apply-now" className="text-decoration-none">
                  <button className="btn-govt-flat">Student Portal</button>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: Clean Metrics */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="govt-metrics-container">
              <div className="simple-metric">
                <div className="metric-num">
                  <CountUp
                    end={500000}
                    separator=","
                    suffix="+"
                    duration={2.5}
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                  />
                </div>
                <div className="metric-txt">Certified Students</div>
              </div>

              <div className="simple-metric">
                <div className="metric-num">
                  <CountUp
                    end={25}
                    suffix="+"
                    duration={2.5}
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                  />
                </div>
                <div className="metric-txt">Professional Programs</div>
              </div>

              <div className="simple-metric">
                <div className="metric-num">
                  <CountUp
                    end={100}
                    suffix="%"
                    duration={2.5}
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                  />
                </div>
                <div className="metric-txt">Free Education</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .awareness-simple-section {
          background: linear-gradient(135deg, #f4fbf7 0%, #ffffff 50%, #eaf5ee 100%);
          padding: 80px 0;
          font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          overflow: hidden;
          position: relative;
          z-index: 1;
        }

        .awareness-simple-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.9),
            transparent
          );
          transform: skewX(-25deg);
          animation: shine-sweep 6s infinite ease-in-out;
          z-index: -1;
        }

        @keyframes shine-sweep {
          0% { left: -150%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }

        .content-wrapper {
          padding-right: 50px;
        }

        .official-tag {
          font-size: 13px;
          font-weight: 600;
          color: ${themeAccent};
          letter-spacing: 1.5px;
          margin-bottom: 15px;
          text-transform: uppercase;
        }

        .govt-title {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1.2;
          margin-bottom: 25px;
          letter-spacing: -0.5px;
        }

        .govt-description {
          font-size: clamp(16px, 2vw, 18px);
          color: #4b5563;
          max-width: 540px;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .govt-action-group {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .btn-govt-solid {
          padding: clamp(10px, 1.2vw, 14px) clamp(18px, 2.5vw, 30px);
          background: ${themeAccent};
          color: #ffffff;
          border: none;
          border-radius: 4px;
          font-weight: 600;
          font-size: clamp(13px, 1.5vw, 16px);
          cursor: pointer;
          transition: 0.3s;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
        }

        .btn-govt-solid:hover {
          background: #C9A227;
          color: #ffffff;
        }

        .btn-govt-flat {
          padding: clamp(10px, 1.2vw, 14px) clamp(18px, 2.5vw, 30px);
          background: #f3f4f6;
          color: ${themeAccent};
          border: none;
          border-radius: 4px;
          font-weight: 600;
          font-size: clamp(13px, 1.5vw, 16px);
          cursor: pointer;
          transition: 0.3s;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
        }

        /* Metrics Styling */
        .govt-metrics-container {
          display: flex;
          flex-direction: column;
          gap: 35px;
        }

        .simple-metric {
          padding-left: 25px;
          border-left: 3px solid ${themeAccent};
        }

        .metric-num {
          font-size: clamp(30px, 5vw, 36px);
          font-weight: 600;
          color: ${themeAccent};
          line-height: 1;
        }

        .metric-txt {
          font-size: 15px;
          color: #4b5563;
          font-weight: 500;
          margin-top: 5px;
        }

        /* --- ALL MEDIA RESPONSIVENESS --- */

        /* Tablets and IPads (Landscape) */
        @media (max-width: 1199px) {
          .content-wrapper {
            padding-right: 0;
          }
        }

        /* Large Mobile & Tablets (Portrait) */
        @media (max-width: 991px) {
          .awareness-simple-section {
            padding: 55px 0;
            text-align: center;
          }

          .govt-description {
            margin-left: auto;
            margin-right: auto;
          }

          .govt-action-group {
            justify-content: center;
            margin-bottom: 40px;
          }

          .govt-metrics-container {
            flex-direction: row;
            justify-content: center;
            flex-wrap: wrap;
            gap: 20px;
          }

          .simple-metric {
            border-left: none;
            border-top: 3px solid ${themeAccent};
            padding: 15px 10px 0 10px;
            min-width: 140px;
            flex: 1;
          }
        }

        /* Tablet Portrait */
        @media (max-width: 768px) {
          .awareness-simple-section {
            padding: 45px 0;
          }
          .govt-action-group {
            gap: 10px;
          }
          .btn-govt-solid,
          .btn-govt-flat {
            padding: 12px 22px;
            font-size: 15px;
          }
        }

        /* Mobile Devices */
        @media (max-width: 576px) {
          .awareness-simple-section {
            padding: 36px 15px;
          }
          .btn-govt-solid,
          .btn-govt-flat {
            width: 100%;
            min-height: 44px;
          }

          .govt-metrics-container {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 16px;
            justify-content: center;
          }

          .simple-metric {
            width: calc(50% - 8px);
            min-width: 120px;
          }
        }

        /* X-Small Mobile */
        @media (max-width: 400px) {
          .govt-metrics-container {
            flex-direction: column;
            align-items: center;
          }
          .simple-metric {
            width: 100%;
            max-width: 250px;
          }
          .metric-num { font-size: 28px; }
          .metric-txt { font-size: 14px; }
        }
      `}</style>
    </div>
  );
};

export default Awairness;
