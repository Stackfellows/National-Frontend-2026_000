import React from "react";
import TextReveal from "./TextReveal";

const ApplicationSteps = () => {
  const primaryGreen = "#225d0b";
  const themeAccent = "#C9A227";
  const gradientStyle = `linear-gradient(135deg, ${primaryGreen} 0%, ${themeAccent} 100%)`;

  const stepsData = [
    {
      num: "01",
      icon: "fa-user-plus",
      title: "Create Account",
      desc: "Register your free account in seconds",
    },
    {
      num: "02",
      icon: "fa-lock",
      title: "Login Portal",
      desc: "Login with Registered Email & Password",
    },
    {
      num: "03",
      icon: "fa-file-lines",
      title: "Submit Application",
      desc: "Complete and submit your form",
    },
    {
      num: "04",
      icon: "fa-pen-to-square",
      title: "Attempt Entry Test",
      desc: "Take the online assessment test",
    },
    {
      num: "05",
      icon: "fa-circle-check",
      title: "Confirm Admission",
      desc: "Receive confirmation and start",
    },
    {
      num: "06",
      icon: "fa-id-card",
      title: "Startup Card",
      desc: "Get Startup Card on Merit",
    },
  ];

  return (
    <div className="steps-section py-5" style={{ background: "#fcfcfc", fontFamily: "var(--font-family)" }}>
      <div className="container-fluid px-lg-5">
        <div className="text-center mb-5">
          <span
            style={{
              color: primaryGreen,
              fontWeight: "600",
              fontSize: "clamp(11px, 1.2vw, 13px)",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            Process Flow
          </span>
          <h2 className="fw-semibold mt-2" style={{ color: "#111", fontSize: "clamp(24px, 4vw, 32px)" }}>
            <TextReveal
              text="How to Get Started with National Ecommerce & Incubation Program"
            />
          </h2>
        </div>

        <div className="steps-container">
          {stepsData.map((step, index) => (
            <div className="step-card-pro" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
              <div className="card-content">
                <div className="step-badge">{step.num}</div>
                <div className="icon-wrapper">
                  <i className={`fa-solid ${step.icon}`}></i>
                </div>
                <h5 className="step-title">{step.title}</h5>
                <p className="step-desc">{step.desc}</p>
              </div>
              <div className="card-footer-line"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .steps-section {
          font-family: var(--font-family);
        }
        .steps-container {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 20px;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .step-card-pro {
          background: #ffffff;
          border-radius: 20px;
          padding: 30px 20px;
          text-align: center;
          position: relative;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
          border: 1px solid #f0f0f0;
          overflow: hidden;
          min-height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .step-card-pro:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(34, 93, 11, 0.12);
          border-color: ${primaryGreen}33;
        }

        .step-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          font-size: 10px;
          font-weight: 700;
          color: #fff;
          background: ${gradientStyle};
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(34, 93, 11, 0.3);
        }

        .icon-wrapper {
          font-size: 36px;
          margin-bottom: 20px;
          display: inline-block;
          background: ${gradientStyle};
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          transition: 0.4s;
        }

        .step-card-pro:hover .icon-wrapper {
          transform: scale(1.1);
        }

        .step-title {
          font-size: 16px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 8px;
        }

        .step-desc {
          font-size: 13px;
          color: #64748b;
          line-height: 1.5;
          margin-bottom: 0;
        }

        .card-footer-line {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 4px;
          background: ${gradientStyle};
          transition: 0.4s ease;
        }

        .step-card-pro:hover .card-footer-line {
          width: 100%;
        }

        @media (max-width: 1300px) {
          .steps-container {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 991px) {
          .steps-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
          }
          .steps-section {
            padding: 40px 0;
          }
        }

        @media (max-width: 576px) {
          .steps-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }
          .step-card-pro {
            min-height: 190px;
            padding: 20px 10px;
          }
          .icon-wrapper {
            font-size: 28px;
          }
          .step-title {
            font-size: 14px;
          }
          .step-desc {
            font-size: 11px;
          }
        }

        @media (max-width: 420px) {
          .steps-container {
            grid-template-columns: 1fr;
          }
          .step-card-pro {
            min-height: auto;
            padding: 25px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ApplicationSteps;
