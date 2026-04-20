import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const StudentImpact = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const journeySteps = [
    {
      title: "Enroll & Learn",
      desc: "Access premium digital modules endorsed by the Ministry of Education and top tech experts.",
      icon: "fa-user-plus",
      gradient:
        "linear-gradient(135deg, var(--primary-color) 0%, #038d4d 100%)",
    },
    {
      title: "Master Skills",
      desc: "Hands-on projects to build industry-ready expertise in E-Commerce, AI, and Cloud.",
      icon: "fa-lightbulb",
      gradient: "linear-gradient(135deg, var(--accent-color) 0%, #b8860b 100%)",
    },
    {
      title: "Get Certified",
      desc: "Receive official National Certification that opens doors to global opportunities.",
      icon: "fa-certificate",
      gradient:
        "linear-gradient(135deg, var(--primary-color) 0%, #038d4d 100%)",
    },
    {
      title: "Start Earning",
      desc: "Launch your startup or global freelance career with direct NEIP mentorship.",
      icon: "fa-chart-line",
      gradient: "linear-gradient(135deg, var(--accent-color) 0%, #b8860b 100%)",
    },
  ];

  return (
    <section className="student-impact-section py-5 overflow-hidden">
      <div
        className="container py-lg-5"
        style={{ position: "relative", zIndex: 2 }}
      >
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="premium-badge mb-3 d-inline-block">
              Impact Journey
            </span>
            <h2 className="display-5 fw-bold mb-4 text-dark">
              From <span className="text-green">Potential</span> to{" "}
              <span className="text-gold">Profession</span>
            </h2>
            <p
              className="lead text-muted mx-auto"
              style={{ maxWidth: "700px" }}
            >
              We provide a structured, world-class pathway designed to transform
              every student into a high-earning digital leader in the global
              economy.
            </p>
          </div>
        </div>

        <div className="row g-4 position-relative align-items-stretch">
          {journeySteps.map((step, index) => (
            <div
              className="col-lg-3 col-md-6"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="premium-impact-card h-100">
                <div className="step-indicator">0{index + 1}</div>
                <div
                  className="icon-box mb-4"
                  style={{ background: step.gradient }}
                >
                  <i className={`fas ${step.icon} text-white`}></i>
                </div>
                <h4 className="fw-bold mb-3 text-dark">{step.title}</h4>
                <p className="text-muted small mb-0">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center" data-aos="fade-up">
          <div className="success-banner py-3 px-5 d-inline-flex align-items-center gap-3">
            <div className="avatar-group d-none d-md-flex">
              <div className="avatar" style={{ background: "#e2e8f0" }}></div>
              <div className="avatar" style={{ background: "#cbd5e1" }}></div>
              <div className="avatar" style={{ background: "#94a3b8" }}></div>
            </div>
            <span className="fw-bold banner-text">
              Join{" "}
              <span className="graduates-count">
                50,000<span className="plus-symbol">+</span>
              </span>{" "}
              graduates working globally!
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .student-impact-section {
          background: #061e03; /* Deep dark base */
          background-image: 
            radial-gradient(circle at 0% 0%, rgba(34, 93, 11, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 100% 0%, rgba(45, 122, 18, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 100%, rgba(201, 162, 39, 0.15) 0%, transparent 50%);
          position: relative;
          overflow: hidden;
        }

        /* Modern Grid Pattern */
        .student-impact-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.8;
          pointer-events: none;
          z-index: 0;
        }

        .student-impact-section::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, transparent 100%),
            url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 86c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm66 3c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-46-45c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm40 24c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-40-7ac1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='rgba(255,255,255,0.03)' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .premium-badge {
          background: rgba(255, 255, 255, 0.15);
          color: #ffffff;
          padding: 10px 20px;
          border-radius: 100px;
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: 1.5px solid rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
        }

        .text-green {
          color: #6ee75a;
        }
        .text-gold {
          color: #ffd700;
        }

        /* Heading Styling */
        .display-5 {
          color: #ffffff !important;
        }

        .lead {
          color: rgba(255, 255, 255, 0.9) !important;
        }

        .premium-impact-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          padding: 40px 30px;
          border-radius: 24px;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1.5px solid rgba(255, 255, 255, 0.2);
          position: relative;
          box-shadow:
            0 15px 40px rgba(0, 0, 0, 0.15),
            inset 0 1px 1px rgba(255, 255, 255, 0.1);
        }

        .premium-impact-card:hover {
          transform: translateY(-15px) scale(1.02);
          box-shadow:
            0 25px 60px rgba(0, 0, 0, 0.25),
            inset 0 1px 1px rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.35);
          background: rgba(255, 255, 255, 0.15);
        }

        .step-indicator {
          position: absolute;
          top: 20px;
          right: 30px;
          font-size: 28px;
          font-weight: 900;
          color: rgba(255, 255, 255, 0.25);
          transition: all 0.4s ease;
        }

        .premium-impact-card:hover .step-indicator {
          color: rgba(255, 215, 0, 0.6);
          transform: scale(1.3) rotate(10deg);
        }

        .premium-impact-card h4,
        .premium-impact-card p {
          color: #ffffff !important;
        }

        .premium-impact-card p {
          color: rgba(255, 255, 255, 0.85) !important;
        }

        .icon-box {
          width: 70px;
          height: 70px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 28px;
          box-shadow:
            0 15px 40px rgba(0, 0, 0, 0.2),
            inset 0 1px 1px rgba(255, 255, 255, 0.1);
          transition: transform 0.35s ease;
        }

        .premium-impact-card:hover .icon-box {
          transform: scale(1.1) rotateZ(5deg);
        }

        .success-banner {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
          border-radius: 100px;
          border: 1.5px solid rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(15px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          transition: all 0.35s ease;
        }

        .success-banner:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.35);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .banner-text {
          color: #ffffff !important;
          font-weight: 700;
          letter-spacing: 0.3px;
        }

        .graduates-count {
          color: #ffffff;
          font-weight: 900;
          font-size: 1.1em;
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
        }

        .plus-symbol {
          color: #ff6b6b;
          font-weight: 900;
          font-size: 1.3em;
          margin-left: 2px;
          text-shadow: 0 0 10px rgba(255, 107, 107, 0.4);
          animation: pulse-plus 2s ease-in-out infinite;
        }

        @keyframes pulse-plus {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.8;
          }
        }

        .avatar-group {
          display: flex;
        }
        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
          margin-left: -10px;
          background: rgba(255, 255, 255, 0.15) !important;
          transition: all 0.3s ease;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .avatar:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.6);
        }

        @media (max-width: 768px) {
          .display-5 {
            font-size: 2rem;
          }

          .premium-impact-card {
            padding: 28px 18px;
          }

          .step-indicator {
            font-size: 22px;
            right: 20px;
            top: 15px;
          }

          .icon-box {
            width: 60px;
            height: 60px;
            font-size: 24px;
          }
        }

        @media (max-width: 576px) {
          .premium-badge {
            font-size: 10px;
            padding: 8px 16px;
          }

          .display-5 {
            font-size: 1.75rem !important;
          }

          .premium-impact-card {
            padding: 24px 16px;
          }

          .lead {
            font-size: 0.95rem;
          }

          .success-banner {
            flex-direction: column;
            gap: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default StudentImpact;
