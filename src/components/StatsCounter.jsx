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
      label: "National Startup Card Cards",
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
        className="col-lg-3 col-md-6 col-6 mb-3 px-2 px-md-3"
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
    <section className="modern-stats-wrapper py-4">
      {/* 3D Animated Background Elements */}
      <div className="stats-3d-container">
        <div className="floating-cube-wrapper cube-1">
          <div className="cube-inner">
            <div className="cube-face front"></div>
            <div className="cube-face back"></div>
            <div className="cube-face right"></div>
            <div className="cube-face left"></div>
            <div className="cube-face top"></div>
            <div className="cube-face bottom"></div>
          </div>
        </div>
        <div className="floating-cube-wrapper cube-2">
          <div className="cube-inner">
            <div className="cube-face front"></div>
            <div className="cube-face back"></div>
            <div className="cube-face right"></div>
            <div className="cube-face left"></div>
            <div className="cube-face top"></div>
            <div className="cube-face bottom"></div>
          </div>
        </div>
        <div className="floating-cube-wrapper cube-3">
          <div className="cube-inner">
            <div className="cube-face front"></div>
            <div className="cube-face back"></div>
            <div className="cube-face right"></div>
            <div className="cube-face left"></div>
            <div className="cube-face top"></div>
            <div className="cube-face bottom"></div>
          </div>
        </div>

        {/* Glowing Data Streams */}
        <div className="data-stream stream-1"></div>
        <div className="data-stream stream-2"></div>
        <div className="data-stream stream-3"></div>
      </div>

      <div className="container py-lg-4">
        <div className="header-box text-center mb-4" data-aos="fade-up">
          <span className="premium-tag px-3 py-1 mb-3 d-inline-block">
            NEIP Impact Report
          </span>
          <h2 className="display-5 fw-bold text-green premium-heading">
            Our Digital Legacy & Success
          </h2>
          <p className="header-subtitle mx-auto mt-3">
            A premium impact story built on student achievement, innovation, and
            trusted national digital transformation.
          </p>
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
          --primary-color: #225d0b;
          --accent-color: #C9A227;
          background: #f1f5f9;
          position: relative;
          overflow: hidden;
          perspective: 1000px;
          border-bottom: 1px solid #e2e8f0;
        }

        .stats-3d-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        /* 3D Cube Structure */
        .floating-cube-wrapper {
          position: absolute;
          width: 100px;
          height: 100px;
          transform-style: preserve-3d;
        }

        .cube-inner {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: cube-rotate 20s linear infinite;
        }

        .cube-face {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 2px solid rgba(16, 185, 129, 0.15);
          background: rgba(16, 185, 129, 0.03);
          box-shadow: inset 0 0 15px rgba(16, 185, 129, 0.1);
        }

        .cube-face.front  { transform: rotateY(0deg) translateZ(50px); }
        .cube-face.back   { transform: rotateY(180deg) translateZ(50px); }
        .cube-face.right  { transform: rotateY(90deg) translateZ(50px); }
        .cube-face.left   { transform: rotateY(-90deg) translateZ(50px); }
        .cube-face.top    { transform: rotateX(90deg) translateZ(50px); }
        .cube-face.bottom { transform: rotateX(-90deg) translateZ(50px); }

        /* Cube Positions & Sizes */
        .cube-1 {
          top: 10%;
          left: 5%;
          animation: cube-float-1 15s ease-in-out infinite;
        }

        .cube-2 {
          top: 60%;
          right: 10%;
          width: 150px;
          height: 150px;
          animation: cube-float-2 25s ease-in-out infinite;
        }
        .cube-2 .cube-face { width: 150px; height: 150px; }
        .cube-2 .cube-face.front  { transform: rotateY(0deg) translateZ(75px); }
        .cube-2 .cube-face.back   { transform: rotateY(180deg) translateZ(75px); }
        .cube-2 .cube-face.right  { transform: rotateY(90deg) translateZ(75px); }
        .cube-2 .cube-face.left   { transform: rotateY(-90deg) translateZ(75px); }
        .cube-2 .cube-face.top    { transform: rotateX(90deg) translateZ(75px); }
        .cube-2 .cube-face.bottom { transform: rotateX(-90deg) translateZ(75px); }

        .cube-3 {
          bottom: 15%;
          left: 15%;
          width: 80px;
          height: 80px;
          animation: cube-float-3 20s ease-in-out infinite;
        }
        .cube-3 .cube-face { width: 80px; height: 80px; }
        .cube-3 .cube-face.front  { transform: rotateY(0deg) translateZ(40px); }
        .cube-3 .cube-face.back   { transform: rotateY(180deg) translateZ(40px); }
        .cube-3 .cube-face.right  { transform: rotateY(90deg) translateZ(40px); }
        .cube-3 .cube-face.left   { transform: rotateY(-90deg) translateZ(40px); }
        .cube-3 .cube-face.top    { transform: rotateX(90deg) translateZ(40px); }
        .cube-3 .cube-face.bottom { transform: rotateX(-90deg) translateZ(40px); }

        /* Data Streams */
        .data-stream {
          position: absolute;
          background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.4), transparent);
          height: 1px;
          width: 100%;
          opacity: 0.3;
        }

        .stream-1 { top: 20%; animation: stream-slide 8s linear infinite; }
        .stream-2 { top: 50%; animation: stream-slide 12s linear infinite reverse; }
        .stream-3 { top: 80%; animation: stream-slide 10s linear infinite; }

        @keyframes cube-rotate {
          from { transform: rotateX(0) rotateY(0); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }

        @keyframes cube-float-1 {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.1); }
        }

        @keyframes cube-float-2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(40px, -20px); }
        }

        @keyframes cube-float-3 {
          0%, 100% { transform: translateY(0) rotateZ(0); }
          50% { transform: translateY(-20px) rotateZ(10deg); }
        }

        @keyframes stream-slide {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }

        .header-box {
          max-width: 760px;
          margin: 0 auto 40px;
          padding: 0 16px;
          position: relative;
          z-index: 2;
        }

        .premium-tag {
          background: rgba(16, 185, 129, 0.15);
          color: var(--primary-color) !important;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          border-radius: 999px;
          text-transform: uppercase;
        }

        .premium-heading {
          color: var(--primary-color) !important;
          font-size: clamp(2.4rem, 4vw, 3.5rem);
          letter-spacing: -0.05em;
          line-height: 1.03;
          margin-top: 0.8rem;
          position: relative;
          display: inline-block;
          padding-bottom: 16px;
        }

        .premium-heading::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(
            90deg,
            var(--primary-color),
            var(--accent-color),
            var(--primary-color)
          );
          border-radius: 3px;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
          animation: line-shimmer 3s ease-in-out infinite;
        }

        @keyframes line-shimmer {
          0%, 100% { width: 100%; opacity: 1; }
          50% { opacity: 0.8; box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4); }
        }

        .header-subtitle {
          max-width: 660px;
          color: #475569;
          font-size: clamp(1rem, 1.1vw, 1.08rem);
          line-height: 1.8;
          margin: 0 auto;
        }

        .text-green { color: var(--primary-color); }
        
        .premium-stat-card {
          padding: 16px 14px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          border: 1px solid rgba(16, 185, 129, 0.1);
          transition: all 0.35s ease;
          min-height: 160px;
          height: 100%;
          text-align: center;
          position: relative;
          z-index: 2;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.05);
        }

        .premium-stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 55px rgba(16, 185, 129, 0.15);
          border-color: var(--primary-color);
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 10px;
          color: var(--primary-color);
          font-size: 1.1rem;
          background: rgba(16, 185, 129, 0.12);
          border-radius: 50%;
          transition: all 0.35s ease;
        }

        .premium-stat-card:hover .stat-icon {
          color: #ffffff;
          background: var(--primary-color);
          transform: translateY(-2px) scale(1.05);
        }

        .counter-number-modern {
          font-size: clamp(1.4rem, 2.5vw, 1.8rem);
          font-weight: 900;
          color: #0f172a;
          margin-bottom: 2px;
          letter-spacing: -1px;
        }

        .divider-line {
          width: 32px;
          height: 3px;
          background: #e2e8f0;
          margin: 10px auto;
          border-radius: 999px;
          transition: all 0.35s ease;
        }

        .premium-stat-card:hover .divider-line {
          width: 48px;
          background: var(--primary-color);
        }

        .primary-stat-label {
          font-size: 0.75rem;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-top: 0.4rem;
        }

        .secondary-stat-label {
          font-size: 0.75rem;
          color: #64748b;
          font-weight: 500;
          margin-top: 0.2rem;
        }

        @media (max-width: 768px) {
          .floating-cube-wrapper { transform: scale(0.6); }
          .cube-2 { top: 70%; right: 5%; }
        }

        @media (max-width: 576px) {
          .premium-stat-card {
            padding: 12px 8px;
            min-height: 120px;
            border-radius: 12px;
          }
          .stat-icon {
            width: 32px;
            height: 32px;
            font-size: 0.9rem;
            margin-bottom: 6px;
          }
          .counter-number-modern {
            font-size: clamp(1.1rem, 4vw, 1.4rem);
            margin-bottom: 0;
          }
          .divider-line {
            width: 20px;
            height: 2px;
            margin: 6px auto;
          }
          .primary-stat-label {
            font-size: 0.6rem;
            margin-top: 0.2rem;
            letter-spacing: 0.05em;
          }
          .secondary-stat-label {
            font-size: 0.55rem;
            margin-top: 0.1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default StatCounter;
