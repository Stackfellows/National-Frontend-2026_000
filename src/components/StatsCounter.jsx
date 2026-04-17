import React, { useEffect } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import AOS from "aos";
import "aos/dist/aos.css";

const StatCounter = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const statsData = [
    {
      end: 50000,
      label: "Digital Students",
      subLabel: "National & Active",
      suffix: "+",
      icon: "fa-user-graduate",
    },
    {
      end: 25,
      label: "Global Partners",
      subLabel: "Strategic Alliances",
      suffix: "+",
      icon: "fa-handshake",
    },
    {
      end: 25000,
      label: "E-Governance Cards",
      subLabel: "Digital Identity Issued",
      suffix: "+",
      icon: "fa-id-card",
    },
    {
      end: 18,
      label: "Specialized Tracks",
      subLabel: "Training Modules",
      suffix: "+",
      icon: "fa-book-open",
    },
  ];

  const StatItem = ({ end, label, subLabel, suffix, icon }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
      <div
        className="col-xl-3 col-md-6 col-12 mb-4"
        ref={ref}
        data-aos="fade-up"
      >
        <div className="premium-stat-card">
          <div className="stat-icon mb-3">
             <i className={`fas ${icon}`}></i>
          </div>
          <div className="stat-value-wrapper">
            <h3 className="counter-number-modern">
              {inView && (
                <CountUp
                  end={end}
                  duration={2.5}
                  separator=","
                  suffix={suffix}
                />
              )}
            </h3>
          </div>
          <h5 className="primary-stat-label">{label}</h5>
          <div className="divider-line"></div>
          <p className="secondary-stat-label">{subLabel}</p>
        </div>
      </div>
    );
  };

  return (
    <section className="modern-stats-wrapper py-5">
      <div className="container py-lg-5">
        <div className="header-box text-center mb-5" data-aos="fade-up">
          <span className="premium-tag px-3 py-1 mb-3 d-inline-block">NEIP Impact Report</span>
          <h2 className="display-5 fw-bold text-dark">
            Our <span className="text-green">Digital</span> Legacy & <span className="text-gold">Success</span>
          </h2>
        </div>

        <div className="row justify-content-center">
          {statsData.map((stat, index) => (
            <StatItem
              key={index}
              end={stat.end}
              label={stat.label}
              subLabel={stat.subLabel}
              suffix={stat.suffix}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .modern-stats-wrapper {
          background: #ffffff;
          position: relative;
          overflow: hidden;
        }

        .premium-tag {
          background: rgba(2, 110, 60, 0.05);
          color: var(--primary-color);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .text-green { color: var(--primary-color); }
        .text-gold { color: var(--accent-color); }

        .premium-stat-card {
          padding: 50px 30px;
          background: #ffffff;
          border-radius: 30px;
          border: 1px solid #f1f5f9;
          transition: var(--transition-premium);
          height: 100%;
          text-align: center;
          position: relative;
          box-shadow: 0 10px 30px rgba(0,0,0,0.02);
        }

        .premium-stat-card:hover {
          transform: translateY(-12px);
          box-shadow: var(--shadow-premium);
          border-color: var(--accent-color);
        }

        .stat-icon {
          font-size: 32px;
          color: var(--primary-color);
          opacity: 0.15;
          transition: 0.4s;
        }

        .premium-stat-card:hover .stat-icon {
          color: var(--accent-color);
          opacity: 1;
          transform: scale(1.1);
        }

        .counter-number-modern {
          font-size: clamp(2.2rem, 5vw, 3.2rem);
          font-weight: 900;
          color: #0f172a;
          margin-bottom: 10px;
          letter-spacing: -1px;
        }

        .divider-line {
          width: 40px;
          height: 4px;
          background: #e2e8f0;
          margin: 15px auto;
          border-radius: 20px;
          transition: 0.4s;
        }

        .premium-stat-card:hover .divider-line {
          width: 60px;
          background: var(--accent-color);
        }

        .primary-stat-label {
          font-size: 16px;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .secondary-stat-label {
          font-size: 13px;
          color: #64748b;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .display-5 { font-size: 2rem; }
          .premium-stat-card { padding: 40px 20px; }
        }
      `}</style>
    </section>
  );
};

export default StatCounter;
