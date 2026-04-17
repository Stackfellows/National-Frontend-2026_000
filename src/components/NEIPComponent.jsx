import React from "react";
import { useNavigate } from "react-router-dom";
import TextReveal from "./TextReveal";

const NEIPComponent = () => {
  const navigate = useNavigate();
  const primaryGreen = "#225d0b"; // Official Primary Green

  const features = [
    {
      icon: "fa-solid fa-eye",
      title: "OUR VISION",
      desc: "Globally competitive digital economy powered by youth.",
      isPriority: true,
    },
    {
      icon: "fa-solid fa-bullseye",
      title: "OUR MISSION",
      desc: "Providing skills and global market access via ecosystem.",
      isPriority: true,
    },
    {
      icon: "fa-solid fa-microchip",
      title: "Digital Skills",
      desc: "Advanced technical training modules for global markets.",
    },
    {
      icon: "fa-solid fa-chart-line",
      title: "Startup Incubation",
      desc: "Transforming innovative ideas into scalable businesses.",
    },
    {
      icon: "fa-solid fa-globe",
      title: "Global E-Commerce",
      desc: "Connecting talent with international trade opportunities.",
    },
  ];

  return (
    <section className="neip-split-section">
      <div className="container">
        <div
          className="row g-0 align-items-center rounded-4 overflow-hidden main-card-row"
          style={{ backgroundColor: primaryGreen }}
        >
          {/* Left Side: Deep Green Content Area */}
          <div
            className="col-lg-7 left-content-side"
            style={{ backgroundColor: primaryGreen }}
          >
            <div className="content-padding">
              <div
                className="empower-badge"
                style={{ color: "#f2f2f2", borderColor: "#f2f2f2" }}
              >
                <span
                  className="dot"
                  style={{ backgroundColor: "#f2f2f2" }}
                ></span>{" "}
                NEIP NATIONAL PROGRAM
              </div>

              {/* Headline with pure #f2f2f2 */}
              <h2 className="hero-title" style={{ color: "#f2f2f2" }}>
                <TextReveal text="Powering Pakistan’s Digital Economy Through Skills, Startups & E-Commerce" />
              </h2>

              {/* Description with pure #f2f2f2 */}
              <p className="hero-description-text" style={{ color: "#f2f2f2" }}>
                The{" "}
                <strong style={{ color: "#f2f2f2" }}>
                  National E-Commerce & Incubation Program (NEIP)
                </strong>{" "}
                is a strategic national initiative to empower youth,
                freelancers, and entrepreneurs. We provide the tools,
                mentorship, and platform needed to thrive in the digital
                landscape.
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap gap-3 mt-4">
                <button
                  className="custom-btn-white"
                  onClick={() => navigate("/register")}
                  style={{
                    backgroundColor: "#C9A227",
                    color: "#ffffff",
                    border: "none",
                  }}
                >
                  APPLY NOW <i className="fa-solid fa-arrow-right ms-2"></i>
                </button>
                <button
                  className="custom-btn-outline"
                  onClick={() => navigate("/apply-startup-card")}
                  style={{
                    color: "#f2f2f2",
                    borderColor: "#f2f2f2",
                    background: "transparent",
                  }}
                >
                  National Startup Card
                </button>
                <button
                  className="custom-btn-outline"
                  onClick={() => navigate("/courses")}
                  style={{
                    color: "#f2f2f2",
                    borderColor: "#f2f2f2",
                    background: "transparent",
                  }}
                >
                  EXPLORE TRAININGS
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Features Area (Integrated into same Green Background) */}
          <div
            className="col-lg-5 right-visual-side"
            style={{ backgroundColor: "transparent" }}
          >
            <div className="blocks-container">
              {features.map((item, idx) => (
                <div
                  className="info-block"
                  key={idx}
                  style={{ border: "1px solid #f2f2f233" }}
                >
                  <div
                    className="block-icon"
                    style={{ backgroundColor: "#f2f2f2" }}
                  >
                    <i
                      className={`${item.icon} icon-style`}
                      style={{ color: primaryGreen }}
                    ></i>
                  </div>
                  <div className="block-text">
                    <h6
                      style={{
                        color: "#f2f2f2",
                        fontWeight: "700",
                        marginBottom: "4px",
                        fontSize: item.isPriority ? "16px" : "15px",
                        letterSpacing: item.isPriority ? "0.5px" : "normal",
                      }}
                    >
                      {item.title}
                    </h6>
                    <p
                      style={{
                        color: "#f2f2f2",
                        opacity: "0.9",
                        margin: "0",
                        fontSize: "13px",
                        lineHeight: "1.4",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .neip-split-section {
          background: #ffffff;
          padding: 80px 0;
          font-family: "Inter", sans-serif;
        }

        .main-card-row {
          min-height: 550px;
        }

        .left-content-side {
          display: flex;
          align-items: center;
        }

        .content-padding {
          padding: 60px 8%;
        }

        .empower-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 6px 18px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 25px;
          border: 1px solid;
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
        }

        .empower-badge .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .hero-title {
          font-size: clamp(22px, 4vw, 36px);
          font-weight: 600;
          line-height: 1.2;
          margin-bottom: 25px;
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
        }

        .hero-description-text {
          font-size: 16px;
          line-height: 1.7;
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
        }

        .custom-btn-white {
          border: none;
          padding: clamp(10px, 1.2vw, 14px) clamp(16px, 2.5vw, 28px);
          font-weight: 600;
          border-radius: 6px;
          transition: 0.3s;
          text-transform: uppercase;
          font-size: clamp(11px, 1.2vw, 13px);
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #225d0b !important;
          text-shadow: none;
          opacity: 1 !important;
          white-space: nowrap;
        }

        .custom-btn-white:hover {
          background-color: #ffffff !important;
          color: #225d0b !important;
        }

        .custom-btn-outline {
          padding: clamp(10px, 1.2vw, 14px) clamp(16px, 2.5vw, 28px);
          font-weight: 600;
          border-radius: 6px;
          transition: 0.3s;
          text-transform: uppercase;
          font-size: clamp(11px, 1.2vw, 13px);
          border: 1px solid;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
          white-space: nowrap;
        }
        
        .custom-btn-outline:hover {
          background-color: #C9A227 !important;
          border-color: #C9A227 !important;
          color: #ffffff !important;
        }

        .right-visual-side {
          padding: 50px;
          height: 100%;
          display: flex;
          align-items: center;
          background-color: rgba(0, 0, 0, 0) !important;
        }

        .blocks-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
        }

        .info-block {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 20px;
          border-radius: 12px;
          background: transparent;
          transition: 0.3s;
        }

        .info-block:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .block-icon {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .block-text h6 {
          font-size: 18px;
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
        }

        .block-text p {
          color: #f2f2f2 !important;
          text-shadow: none;
          opacity: 1 !important;
        }

        @media (max-width: 991px) {
          .neip-split-section {
            padding: 50px 0;
          }
          .hero-title {
            font-size: clamp(22px, 4vw, 30px);
          }
          .content-padding {
            padding: 40px 24px;
            text-align: center;
          }
          .d-flex.flex-wrap.gap-3 {
            justify-content: center;
          }
          .right-visual-side {
            padding: 30px 24px;
          }
        }
        @media (max-width: 768px) {
          .neip-split-section {
            padding: 35px 0;
          }
          .content-padding {
            padding: 28px 18px;
            text-align: center;
          }
          .right-visual-side {
            padding: 20px 18px;
          }
          .info-block {
            padding: 12px 15px;
          }
          .block-icon {
            width: 42px;
            height: 42px;
          }
        }
        @media (max-width: 576px) {
          .neip-split-section {
            padding: 30px 0;
          }
          .content-padding {
            padding: 24px 14px;
          }
          .hero-title {
            font-size: 22px;
            margin-bottom: 18px;
          }
          .hero-description-text {
            font-size: 14px;
          }
          .custom-btn-white,
          .custom-btn-outline {
            padding: 11px 18px;
            font-size: 12px;
            min-height: 44px;
          }
          .empower-badge {
            font-size: 10px;
            padding: 5px 14px;
            margin-bottom: 18px;
          }
          .blocks-container {
            gap: 14px;
          }
          .right-visual-side {
            padding: 16px 14px;
          }
          .info-block {
            gap: 10px;
            padding: 10px 12px;
          }
          .block-icon {
            width: 38px;
            height: 38px;
          }
        }
      `}</style>
    </section>
  );
};

export default NEIPComponent;
