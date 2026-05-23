import React from "react";
import TextReveal from "./TextReveal";

const Testimonials = () => {
  const primaryGreen = "#225d0b"; // National Startup Card Deep Green

  return (
    <div className="testimonials-section">
      <div className="container py-5">
        <div className="row g-5 align-items-center">
          {/* Left Side: Professional Content Area (Same as First Component) */}
          <div className="col-lg-7">
            <div className="content-area">
              <div className="official-label">
                <i className="fa-solid fa-chart-line me-2"></i>
                DIGITAL TRANSFORMATION 2026
              </div>

              <h2 className="govt-display-title">
                <TextReveal text="Strengthening the Digital Economy through Skills & Entrepreneurship" />
              </h2>

              <p className="govt-para-text">
                NEIP – National E-Commerce & Incubation Program empowers youth
                and aspiring entrepreneurs with free digital skills, e-commerce
                training, and National Startup Card certifications, enabling employment, freelancing,
                and business creation across Pakistan.
              </p>

              <div className="impact-box-simple">
                <div className="impact-badge">
                  <span className="dot-pulse"></span>
                  National Impact Program
                </div>
                <p className="impact-subtext">Empowering Pakistan's Youth</p>
              </div>
            </div>
          </div>

          {/* Right Side: Clean Feature Blocks (Matching Style) */}
          <div className="col-lg-5">
            <div className="govt-stats-list">
              <div className="stat-item-simple">
                <div className="stat-icon-square">
                  <span className="stat-val">1900+</span>
                </div>
                <div className="stat-content">
                  <h6>Startups Incubated</h6>
                  <p>
                    Rapidly growing ecosystem creating jobs and attracting
                    investment.
                  </p>
                </div>
              </div>

              <div className="stat-item-simple">
                <div className="stat-icon-square">
                  <span className="stat-val">Global</span>
                </div>
                <div className="stat-content">
                  <h6>Competitive Edge</h6>
                  <p>
                    Bridging the skills gap by developing market-ready digital
                    talent.
                  </p>
                </div>
              </div>

              <div className="stat-item-simple">
                <div className="stat-icon-square">
                  <span className="stat-val">NEIP</span>
                </div>
                <div className="stat-content">
                  <h6>Industry Impact</h6>
                  <p>
                    Strengthening local industries to compete in the global
                    economy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .testimonials-section {
          background: #ffffff;
          padding: 80px 0;
          font-family: "Segoe UI", Arial, sans-serif;
        }

        .official-label {
          font-size: 13px;
          font-weight: 600;
          color: ${primaryGreen};
          letter-spacing: 1.5px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
        }

        .govt-display-title {
          font-size: clamp(24px, 5vw, 38px);
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1.2;
          margin-bottom: 25px;
        }

        .govt-para-text {
          font-size: clamp(15px, 1.2vw, 17px);
          color: #4b5563;
          line-height: 1.7;
          margin-bottom: 35px;
        }

        .impact-box-simple {
          padding-top: 25px;
          border-top: 1px solid #f3f4f6;
        }

        .impact-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #f0fdf4;
          color: ${primaryGreen};
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
        }

        .dot-pulse {
          width: 8px;
          height: 8px;
          background: ${primaryGreen};
          border-radius: 50%;
          box-shadow: 0 0 0 rgba(10, 77, 10, 0.4);
          animation: pulse-green 2s infinite;
        }

        @keyframes pulse-green {
          0% {
            box-shadow: 0 0 0 0px rgba(10, 77, 10, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(10, 77, 10, 0);
          }
          100% {
            box-shadow: 0 0 0 0px rgba(10, 77, 10, 0);
          }
        }

        .impact-subtext {
          font-size: 12px;
          color: #6b7280;
          font-weight: 600;
          text-transform: uppercase;
          margin-top: 10px;
          letter-spacing: 1px;
        }

        /* Right Side Styling */
        .govt-stats-list {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .stat-item-simple {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 15px;
          border: 1px solid #f3f4f6;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .stat-item-simple:hover {
          border-color: ${primaryGreen};
          background: #fcfdfc;
        }

        .stat-item-simple:first-child {
          background: ${primaryGreen};
          border-color: ${primaryGreen};
        }

        .stat-item-simple:first-child:hover {
          background: ${primaryGreen};
          opacity: 0.95;
          transform: translateY(-3px);
        }

        .stat-item-simple:first-child .stat-val,
        .stat-item-simple:first-child .stat-content h6,
        .stat-item-simple:first-child .stat-content p {
          color: #ffffff !important;
        }

        .stat-item-simple:first-child .stat-icon-square {
          background: rgba(255, 255, 255, 0.2);
        }

        .stat-icon-square {
          width: 70px;
          height: 60px;
          background: #f0fdf4;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-val {
          color: ${primaryGreen};
          font-weight: 600;
          font-size: 14px;
        }

        .stat-content h6 {
          font-size: 17px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 4px;
        }

        .stat-content p {
          font-size: 13px;
          color: #6b7280;
          margin: 0;
          line-height: 1.4;
        }

        /* --- ALL SCREEN RESPONSIVENESS --- */

        @media (max-width: 991px) {
          .testimonials-section {
            padding: 50px 0;
            text-align: center;
          }
          .official-label,
          .impact-box-simple {
            justify-content: center;
          }
          .govt-para-text {
            margin-left: auto;
            margin-right: auto;
          }

          .govt-stats-list {
            margin-top: 40px;
            align-items: center;
          }
          .stat-item-simple {
            width: 100%;
            max-width: 500px;
            text-align: left;
          }
        }

        @media (max-width: 768px) {
          .testimonials-section { padding: 40px 0; }
          .govt-display-title { font-size: 22px; }
          .stat-content h6 { font-size: 15px; }
          .stat-content p { font-size: 12px; }
          .govt-stats-list { gap: 18px; }
        }

        @media (max-width: 576px) {
          .testimonials-section { padding: 32px 0; }
          .govt-display-title { font-size: 20px; }
          .stat-item-simple {
            flex-direction: column;
            text-align: center;
            padding: 18px;
          }
          .stat-icon-square {
            width: 90px;
            height: 50px;
          }
          .impact-badge { font-size: 13px; }
        }

        @media (max-width: 480px) {
          .testimonials-section { padding: 28px 0; }
          .stat-item-simple { padding: 14px; }
          .stat-icon-square { width: 80px; height: 44px; }
        }
      `}</style>
    </div>
  );
};

export default Testimonials;
