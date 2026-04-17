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
      gradient: "linear-gradient(135deg, var(--primary-color) 0%, #038d4d 100%)",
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
      gradient: "linear-gradient(135deg, var(--primary-color) 0%, #038d4d 100%)",
    },
    {
      title: "Start Earning",
      desc: "Launch your startup or global freelance career with direct NEIP mentorship.",
      icon: "fa-chart-line",
      gradient: "linear-gradient(135deg, var(--accent-color) 0%, #b8860b 100%)",
    }
  ];

  return (
    <section className="student-impact-section py-5 overflow-hidden">
      <div className="container py-lg-5">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8" data-aos="fade-up">
            <span className="premium-badge mb-3 d-inline-block">Impact Journey</span>
            <h2 className="display-5 fw-bold mb-4 text-dark">
              From <span className="text-green">Potential</span> to <span className="text-gold">Profession</span>
            </h2>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
              We provide a structured, world-class pathway designed to transform every student into a high-earning digital leader in the global economy.
            </p>
          </div>
        </div>

        <div className="row g-4 position-relative align-items-stretch">
          {journeySteps.map((step, index) => (
            <div className="col-lg-3 col-md-6" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
              <div className="premium-impact-card h-100">
                <div className="step-indicator">0{index + 1}</div>
                <div className="icon-box mb-4" style={{ background: step.gradient }}>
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
               <div className="avatar" style={{background: '#e2e8f0'}}></div>
               <div className="avatar" style={{background: '#cbd5e1'}}></div>
               <div className="avatar" style={{background: '#94a3b8'}}></div>
            </div>
            <span className="fw-bold text-dark">
              Join <span className="text-green">50,000+</span> graduates working globally!
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .student-impact-section {
          background: #ffffff;
          position: relative;
        }

        .premium-badge {
          background: rgba(2, 110, 60, 0.05);
          color: var(--primary-color);
          padding: 8px 18px;
          border-radius: 100px;
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: 1px solid rgba(2, 110, 60, 0.1);
        }

        .text-green { color: var(--primary-color); }
        .text-gold { color: var(--accent-color); }

        .premium-impact-card {
          background: #ffffff;
          padding: 40px 30px;
          border-radius: 30px;
          text-align: center;
          transition: var(--transition-premium);
          border: 1px solid #f1f5f9;
          position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,0.02);
        }

        .premium-impact-card:hover {
          transform: translateY(-15px);
          box-shadow: var(--shadow-premium);
          border-color: var(--accent-color);
        }

        .step-indicator {
          position: absolute;
          top: 20px; right: 30px;
          font-size: 24px;
          font-weight: 900;
          color: #f1f5f9;
          transition: 0.4s;
        }

        .premium-impact-card:hover .step-indicator {
          color: var(--accent-gold-light);
          transform: scale(1.2);
        }

        .icon-box {
          width: 70px; height: 70px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 28px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }

        .success-banner {
          background: #f8fafc;
          border-radius: 100px;
          border: 1px solid #e2e8f0;
        }

        .avatar-group { display: flex; }
        .avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          border: 2px solid white;
          margin-left: -10px;
        }
        .avatar:first-child { margin-left: 0; }

        @media (max-width: 768px) {
          .display-5 { font-size: 2rem; }
          .premium-impact-card { padding: 30px 20px; }
        }
      `}</style>
    </section>
  );
};

export default StudentImpact;
