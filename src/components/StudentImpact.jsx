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
      tag: "MINISTRY APPROVED",
      badgeBg: "rgba(2, 94, 52, 0.08)",
      badgeColor: "#025e34",
      gradient: "linear-gradient(135deg, #025e34 0%, #059669 100%)",
    },
    {
      title: "Master Skills",
      desc: "Hands-on projects to build industry-ready expertise in E-Commerce, AI, and Cloud.",
      icon: "fa-lightbulb",
      tag: "INDUSTRY ALIGNED",
      badgeBg: "rgba(184, 134, 11, 0.08)",
      badgeColor: "#b8860b",
      gradient: "linear-gradient(135deg, #b8860b 0%, #d97706 100%)",
    },
    {
      title: "Get Certified",
      desc: "Receive National Startup Card National Certification that opens doors to global opportunities.",
      icon: "fa-certificate",
      tag: "NEIP ACCREDITED",
      badgeBg: "rgba(2, 94, 52, 0.08)",
      badgeColor: "#025e34",
      gradient: "linear-gradient(135deg, #025e34 0%, #059669 100%)",
    },
    {
      title: "Start Earning",
      desc: "Launch your startup or global freelance career with direct NEIP mentorship.",
      icon: "fa-chart-line",
      tag: "CAREER ACCELERATED",
      badgeBg: "rgba(184, 134, 11, 0.08)",
      badgeColor: "#b8860b",
      gradient: "linear-gradient(135deg, #b8860b 0%, #d97706 100%)",
    },
    {
      title: "Startup Card",
      desc: "Unlock merit-based rewards, premium IT trainings, and exclusive incubation facilitation.",
      icon: "fa-id-card",
      tag: "OFFICIAL ACCESS",
      badgeBg: "rgba(201, 162, 39, 0.1)",
      badgeColor: "#C9A227",
      gradient: "linear-gradient(135deg, #C9A227 0%, #b8860b 100%)",
    },
  ];

  return (
    <section className="student-impact-section py-5 overflow-hidden">
      <div className="glow-overlay-left"></div>
      <div
        className="container py-lg-5"
        style={{ position: "relative", zIndex: 2 }}
      >
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="premium-badge mb-3">
              National Talent Pathway
            </span>
            <h2 className="display-5 fw-bold mb-4 text-dark">
              From <span className="text-green">Potential</span> to{" "}
              <span className="text-gold">Profession</span>
            </h2>
            <p
              className="lead text-muted mx-auto"
              style={{ maxWidth: "720px" }}
            >
              We provide a structured, world-class pathway designed to transform
              every student into a high-earning digital leader in the global
              economy.
            </p>
          </div>
        </div>

        <div className="row g-3 justify-content-center position-relative align-items-stretch">
          {journeySteps.map((step, index) => (
            <div
              className="col-lg col-12"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              style={{ position: "relative", zIndex: 2 }}
            >
              <div className="premium-impact-card h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="step-indicator">0{index + 1}</div>
                  <div
                    className="icon-box"
                    style={{ background: step.gradient }}
                  >
                    <i className={`fas ${step.icon} text-white`}></i>
                  </div>
                  <h4 className="fw-bold text-dark">{step.title}</h4>
                  <p className="text-muted small">{step.desc}</p>
                </div>

                <div className="mt-3">
                  <span
                    className="card-accreditation"
                    style={{ backgroundColor: step.badgeBg, color: step.badgeColor }}
                  >
                    <i className="fas fa-circle-check me-1"></i> {step.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center" data-aos="fade-up">
          <div className="success-banner py-3 px-5 d-inline-flex align-items-center gap-3">
            <div className="badge-crest">
              <i className="fas fa-award"></i>
            </div>
            <span className="banner-text">
              Join{" "}
              <span className="graduates-count">
                50,000<span className="plus-symbol">+</span>
              </span>{" "}
              certified graduates working globally!
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .student-impact-section {
          background-color: #f8fafc;
          position: relative;
          overflow: hidden;
          padding: 90px 0;
          font-family: 'Inter', sans-serif;
        }

        /* Subtle Grid Pattern */
        .student-impact-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(rgba(2, 94, 52, 0.04) 1.5px, transparent 1.5px),
            radial-gradient(rgba(2, 94, 52, 0.04) 1.5px, transparent 1.5px);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
          opacity: 0.8;
          pointer-events: none;
          z-index: 0;
        }

        .student-impact-section::after {
          content: "";
          position: absolute;
          top: -20%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(2, 94, 52, 0.03) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .glow-overlay-left {
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(184, 134, 11, 0.02) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }



        .premium-badge {
          background: rgba(2, 94, 52, 0.05);
          color: #025e34;
          padding: 8px 18px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          border: 1px solid rgba(2, 94, 52, 0.15);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .premium-badge::before {
          content: "";
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #025e34;
          animation: badge-pulse 2s infinite;
        }

        @keyframes badge-pulse {
          0% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(0.8); opacity: 0.5; }
        }

        .text-green {
          color: #025e34;
        }

        .text-gold {
          color: #b8860b;
        }

        /* Heading Styling */
        .display-5 {
          color: #0f172a !important;
          font-size: 2.75rem;
          letter-spacing: -1px;
        }

        .lead {
          color: #475569 !important;
          font-size: 1.125rem;
          line-height: 1.6;
        }

        .premium-impact-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 20px 16px;
          border-radius: 12px;
          text-align: left;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.01), 0 2px 4px -1px rgba(0, 0, 0, 0.01);
          z-index: 2;
        }

        .premium-impact-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
        }

        .step-indicator {
          position: absolute;
          top: 15px;
          right: 15px;
          font-size: 11px;
          font-weight: 700;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #f1f5f9;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .premium-impact-card:hover .step-indicator {
          background: rgba(2, 94, 52, 0.1);
          color: #025e34;
          transform: scale(1.1);
        }

        .premium-impact-card h4 {
          font-size: 1.05rem;
          color: #0f172a !important;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .premium-impact-card p {
          font-size: 0.825rem;
          color: #475569 !important;
          line-height: 1.45;
          margin-bottom: 0px !important;
        }

        .icon-box {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.04);
          transition: transform 0.3s ease;
          margin-bottom: 15px;
        }

        .premium-impact-card:hover .icon-box {
          transform: scale(1.15) rotate(3deg);
        }

        .card-accreditation {
          display: inline-flex;
          align-items: center;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.3px;
          padding: 4px 8px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .success-banner {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 20px 40px;
          border-radius: 100px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.02);
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 15px;
        }

        .success-banner:hover {
          border-color: rgba(2, 94, 52, 0.2);
          box-shadow: 0 15px 35px rgba(2, 94, 52, 0.05);
          transform: translateY(-2px);
        }

        .badge-crest {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(184, 134, 11, 0.08);
          border: 1px solid rgba(184, 134, 11, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #b8860b;
          flex-shrink: 0;
          animation: float-crest 3s ease-in-out infinite;
        }

        @keyframes float-crest {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        .banner-text {
          color: #334155 !important;
          font-size: 1.05rem;
          font-weight: 600;
          letter-spacing: -0.1px;
        }

        .graduates-count {
          color: #025e34;
          font-weight: 800;
          font-size: 1.25rem;
          background: linear-gradient(135deg, #025e34, #059669);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
        }

        .plus-symbol {
          color: #b8860b;
          font-weight: 800;
          font-size: 1.25rem;
          margin-left: 1px;
        }

        @media (max-width: 991px) {
          .display-5 {
            font-size: 2.25rem;
          }

          .premium-impact-card {
            padding: 28px 22px;
          }
          
          .student-impact-section {
            padding: 70px 0;
          }
        }

        @media (max-width: 768px) {
          .premium-badge {
            font-size: 10px;
            padding: 6px 14px;
          }

          .display-5 {
            font-size: 1.85rem !important;
          }

          .premium-impact-card {
            padding: 24px 20px;
          }

          .lead {
            font-size: 0.975rem;
          }

          .success-banner {
            padding: 16px 28px;
            border-radius: 20px;
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default StudentImpact;
