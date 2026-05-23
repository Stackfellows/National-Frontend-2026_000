import React from "react";
import icon3 from "../assets/ico-11.png";
import icon4 from "../assets/ico-14.png";
import TextReveal from "./TextReveal";

const Instructors = () => {
  const primaryGreen = "#225d0b"; // Official Primary Green

  return (
    <div className="instructors-section">
      <div className="container py-5">
        <div className="row g-5 align-items-center">
          {/* Left Side: Professional Content Area */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="content-area">
              <div className="official-label">
                <i className="fa-solid fa-government me-2"></i>
                STRATEGIC NATIONAL INITIATIVE
              </div>

              <h2 className="govt-display-title">
                <TextReveal text="Innovating the Digital Future" />
              </h2>

              <p className="govt-para-text">
                The National E-Commerce & Incubation Program (NEIP) is a
                forward-looking initiative focused on building a digitally
                skilled, entrepreneurial, and globally connected Pakistan.
                Bridging the gap between traditional education and the modern
                digital economy.
              </p>

              <div className="vision-mission-grid">
                <div className="vm-item">
                  <div className="vm-header">
                    <i className="fa-solid fa-eye me-2"></i>
                    <h6>OUR VISION</h6>
                  </div>
                  <p>Globally competitive digital economy powered by youth.</p>
                </div>
                <div className="vm-item">
                  <div className="vm-header">
                    <i className="fa-solid fa-rocket me-2"></i>
                    <h6>OUR MISSION</h6>
                  </div>
                  <p>
                    Providing skills and global market access via ecosystem.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Simple Feature List */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="govt-features-list">
              <div className="feature-item-simple mentorship-box">
                <div className="feature-icon-circle">
                  <img
                    src={icon3}
                    alt="Mentorship"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <i className="fa-solid fa-chalkboard-user"></i>
                </div>
                <div className="feature-content">
                  <h6>Expert Mentorship</h6>
                  <p>Professional business support and industry training.</p>
                </div>
              </div>

              <div className="feature-item-simple access-box">
                <div className="feature-icon-circle">
                  <img
                    src={icon4}
                    alt="Access"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <i className="fa-solid fa-globe"></i>
                </div>
                <div className="feature-content">
                  <h6>Global Access</h6>
                  <p>International connectivity for Pakistani enterprises.</p>
                </div>
              </div>

              <div className="govt-tagline-box">
                <i className="fa-solid fa-certificate me-2"></i>
                100% Industry Oriented Programs
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .instructors-section {
          background: #ffffff;
          padding: 80px 0;
          font-family: "Segoe UI", Arial, sans-serif;
          overflow: hidden;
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
          font-size: clamp(24px, 5vw, 40px);
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1.2;
          margin-bottom: 25px;
        }

        .govt-para-text {
          font-size: clamp(15px, 1.2vw, 17px);
          color: #4b5563;
          line-height: 1.7;
          margin-bottom: 40px;
        }

        .vision-mission-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          padding-top: 30px;
          border-top: 1px solid #f3f4f6;
        }

        .vm-header {
          display: flex;
          align-items: center;
          color: ${primaryGreen};
          margin-bottom: 10px;
        }

        .vm-header i {
          font-size: 14px;
        }

        .vm-item h6 {
          font-size: 12px;
          font-weight: 600;
          margin: 0;
          letter-spacing: 0.5px;
        }

        .vm-item p {
          font-size: 14px;
          color: ${primaryGreen};
          margin: 0;
          line-height: 1.5;
          font-weight: 500;
        }

        .govt-features-list {
          display: flex;
          flex-direction: column;
          gap: 35px;
        }

        .feature-item-simple {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 20px;
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .mentorship-box {
          background: ${primaryGreen};
          box-shadow: 0 10px 25px rgba(34, 93, 11, 0.2);
        }

        .access-box {
          border: 1px solid rgba(34, 93, 11, 0.15);
          background: rgba(34, 93, 11, 0.02);
        }

        .mentorship-box .feature-content h6,
        .mentorship-box .feature-content p,
        .mentorship-box .feature-icon-circle i {
          color: #ffffff !important;
        }

        .mentorship-box .feature-icon-circle {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .feature-icon-circle {
          width: 55px;
          height: 55px;
          background: #f0fdf4;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
        }

        .feature-icon-circle img {
          width: 24px;
          z-index: 2;
        }

        .feature-icon-circle i {
          position: absolute;
          font-size: 20px;
          color: ${primaryGreen};
          z-index: 1;
        }

        .feature-content h6 {
          font-size: 18px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 5px;
        }

        .feature-content p {
          font-size: 15px;
          color: #6b7280;
          margin: 0;
        }

        .govt-tagline-box {
          margin-top: 10px;
          padding: 16px 24px;
          background: #f9fafb;
          border-radius: 8px;
          color: ${primaryGreen};
          font-weight: 600;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px dashed #e5e7eb;
        }

        /* --- ALL SCREEN RESPONSIVENESS --- */

        /* Tablets and Small Desktops */
        @media (max-width: 1199px) {
          .instructors-section {
            padding: 60px 0;
          }
          .content-area {
            padding-right: 0;
          }
        }

        /* Large Mobile & Tablets (Landscape) */
        @media (max-width: 991px) {
          .instructors-section {
            padding: 50px 0;
          }
          .official-label,
          .govt-display-title,
          .govt-para-text {
            text-align: center;
            justify-content: center;
          }
          .govt-para-text {
            margin-left: auto;
            margin-right: auto;
            max-width: 600px;
          }

          .vision-mission-grid {
            grid-template-columns: 1fr 1fr;
            text-align: left;
          }

          .govt-features-list {
            margin-bottom: 40px;
            align-items: center;
          }

          .feature-item-simple {
            width: 100%;
            max-width: 500px;
          }
        }

        /* Tablet Portrait */
        @media (max-width: 768px) {
          .instructors-section {
            padding: 40px 0;
          }
          .govt-features-list {
            gap: 25px;
          }
          .feature-icon-circle {
            width: 48px;
            height: 48px;
          }
          .feature-content h6 {
            font-size: 16px;
          }
          .feature-content p {
            font-size: 14px;
          }
        }

        /* Small Mobile Devices */
        @media (max-width: 767px) {
          .vision-mission-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .vm-header {
            justify-content: center;
          }

          .feature-item-simple {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .govt-tagline-box {
            width: 100%;
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .govt-display-title {
            font-size: 22px;
          }
          .govt-para-text {
            font-size: 14px;
          }
          .instructors-section {
            padding: 32px 10px;
          }
          .feature-content h6 {
            font-size: 15px;
          }
          .feature-icon-circle {
            width: 44px;
            height: 44px;
          }
          .govt-tagline-box {
            font-size: 12px;
            padding: 14px 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Instructors;
