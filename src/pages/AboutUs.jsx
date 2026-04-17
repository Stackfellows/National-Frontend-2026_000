import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import OurPartners from "../components/Ourpartners";
import StatCounter from "../components/StatsCounter";
import AntigravityBackground from "../components/AntigravityBackground";
import NEIPComponent from "../components/NEIPComponent";

const AboutUs = () => {
  const primaryGreen = "#225d0b"; // Official Deep Green

  // Parallax Logic
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    setOffset({ x, y });
  };

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      once: true,
    });

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div className="about-hero-wrapper">
        <div className="about-hero-bg-layer">
          <AntigravityBackground />
        </div>

        <div className="container position-relative py-5" style={{ zIndex: 10 }}>
          <div className="row align-items-center min-vh-70">
            <div className="col-lg-7" data-aos="fade-right">
              <div className="official-badge-hero-glass mb-3">
                <span className="dot-pulse-white me-2"></span> GOVERNMENT OF PAKISTAN INITIATIVE
              </div>
              <h1 className="official-display-title text-white mb-4">
                Innovating the <br />
                <span className="text-white fw-light">Digital Future</span>
              </h1>
              <p className="official-lead-text text-white opacity-100 pe-lg-5 mb-0">
                The National E-Commerce & Incubation Program (NEIP) is a
                national-level skill development, entrepreneurship, and
                incubation initiative designed to empower youth, startups, and
                aspiring entrepreneurs across Pakistan.
              </p>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0" data-aos="zoom-in">
              <div className="hero-frame-clean">
                <img
                  src="/images/About Us.jpeg"
                  alt="NEIP About"
                  className="img-fluid hero-main-img"
                />
                <div className="portal-tag">
                  <span className="tag-head">NEIP 2026</span>
                  <small>Official Portal</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-5 bg-white position-relative">
        <div className="container py-lg-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <div className="pe-lg-5">
                <div className="section-label-green mb-3">Who We Are</div>
                <h2 className="official-sub-title mb-4">
                  National E-Commerce &{" "}
                  <span style={{ color: primaryGreen }}>
                    Incubation Program
                  </span>
                </h2>
                <p className="text-content-para mb-4">
                  NEIP aims to build a digitally skilled, self-reliant, and
                  globically competitive workforce by providing structured
                  training, incubation support, and access to modern e-commerce
                  and business ecosystems.
                </p>

              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="image-stack">
                <img
                  src="/images/Startup Card.png"
                  alt="National Startup Card"
                  className="w-100 rounded-4 shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <NEIPComponent />

      <StatCounter />
      <OurPartners />

      <style jsx>{`
        :global(body) {
          font-family: "Inter", sans-serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .about-hero-wrapper {
          position: relative;
          background: linear-gradient(135deg, #0a4d0a 0%, #1a5d1a 100%);
          padding: 100px 0;
          overflow: hidden;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }

        .about-hero-bg-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .official-badge-hero-glass {
          display: inline-flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 8px 18px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 100px;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 600;
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .dot-pulse-white {
          height: 8px;
          width: 8px;
          background-color: #ffffff;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 10px #fff;
          animation: blink 2s infinite;
        }

        .official-display-title {
          font-size: clamp(35px, 5vw, 60px);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .official-lead-text {
          font-size: 18px;
          color: #ffffff;
          line-height: 1.8;
          font-weight: 400;
          opacity: 0.95 !important;
        }

        .portal-tag {
          position: absolute;
          bottom: 30px;
          left: -15px;
          background: #ffffff;
          color: #0a4d0a;
          padding: 12px 24px;
          border-radius: 4px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          font-weight: 700;
        }

        .tag-head {
          display: block;
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 1px;
        }

        /* --- Content Section Fonts --- */
        .section-label-green {
          color: ${primaryGreen};
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .official-sub-title {
          font-weight: 600;
          color: #0f172a;
          letter-spacing: -0.3px;
        }

        .text-content-para {
          color: #475569;
          font-size: 16px;
          line-height: 1.7;
          font-weight: 400;
        }

        .info-box-clean {
          display: flex;
          gap: 18px;
          padding: 22px;
          background: #ffffff;
          border-radius: 8px;
          border: 1px solid #f1f5f9;
          border-left: 3px solid #cbd5e1;
          transition: all 0.3s ease;
        }

        .info-box-clean.border-green {
          border-left-color: ${primaryGreen};
          background: #f8fafc;
        }

        .info-text h6 {
          font-weight: 600;
          font-size: 16px;
          margin-bottom: 6px;
          color: #1e293b;
        }

        .info-text p,
        .mission-list li {
          font-size: 14.5px;
          color: #64748b;
          line-height: 1.5;
        }

        .mission-list li {
          margin-bottom: 5px;
        }

        .hero-frame-clean {
          position: relative;
          padding: 12px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2), 0 0 30px rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hero-frame-clean:hover {
          transform: translateY(-10px) rotateY(-5deg);
          border-color: rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 35px 70px rgba(0, 0, 0, 0.3), 0 0 40px rgba(255, 255, 255, 0.2);
        }

        .hero-main-img {
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 991px) {
          .about-hero-wrapper {
            padding: 55px 0;
            min-height: auto;
          }
          .official-display-title {
            font-size: clamp(28px, 5vw, 42px);
          }
          .official-lead-text {
            font-size: 16px;
          }
        }

        @media (max-width: 768px) {
          .about-hero-wrapper {
            padding: 50px 0 40px;
          }
          .official-display-title {
            font-size: 26px;
          }
          .official-lead-text {
            font-size: 15px;
            line-height: 1.7;
          }
          .official-badge-hero-glass {
            font-size: 10px;
            letter-spacing: 1.5px;
            padding: 6px 14px;
          }
          /* Fix portal-tag left offset on mobile */
          .portal-tag {
            left: 0;
            bottom: -10px;
            padding: 10px 16px;
            font-size: 13px;
          }
          .hero-frame-clean {
            margin-top: 20px;
          }
          /* Content section */
          .info-box-clean {
            gap: 14px;
            padding: 18px;
          }
          .official-sub-title {
            font-size: clamp(18px, 4vw, 26px);
          }
          .text-content-para {
            font-size: 15px;
          }
        }

        @media (max-width: 576px) {
          .about-hero-wrapper {
            padding: 40px 0 30px;
          }
          .official-display-title {
            font-size: 22px;
            letter-spacing: -0.01em;
          }
          .official-lead-text {
            font-size: 14px;
          }
          .official-badge-hero-glass {
            font-size: 9px;
            letter-spacing: 1px;
            padding: 5px 12px;
          }
          .portal-tag {
            position: static;
            margin-top: 16px;
            display: inline-block;
          }
          .hero-frame-clean {
            padding: 8px;
          }
          .info-box-clean {
            gap: 12px;
            padding: 14px;
          }
          .icon-circle {
            width: 36px;
            height: 36px;
          }
          .text-content-para {
            font-size: 14px;
          }
          .info-text h6 { font-size: 14px; }
          .info-text p, .mission-list li { font-size: 13px; }
        }

        @media (max-width: 480px) {
          .about-hero-wrapper {
            padding: 30px 0 24px;
          }
          .official-display-title { font-size: 20px; }
          .section-label-green { font-size: 10px; }
        }
      `}</style>
    </>
  );
};

export default AboutUs;
