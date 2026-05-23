import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero-wrapper">
      <div className="w-100 p-0">
        <div className="hero-container">
          <div className="video-inner">
            <img 
              src="/images/hero-bnnner.png" 
              alt="NEIP Hero Banner" 
              className="hero-image"
            />
            <div className="video-overlay"></div>
          </div>

          <div className="hero-content-overlay">
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-wrapper {
          background-color: #0f172a;
          margin: 0;
          padding: 0;
        }

        .hero-container {
          position: relative;
          overflow: hidden;
          width: 100%;
          height: auto;
          min-height: auto;
        }

        :global(.hero-swiper) {
          height: 100%;
          width: 100%;
        }

        .video-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .hero-image {
          width: 100%;
          height: auto;
          object-fit: contain;
          display: block;
        }

        .video-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(15, 23, 42, 0.5);
          pointer-events: none;
          z-index: 2;
        }

        /* Minimal Centered Content */
        .hero-content-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
          pointer-events: none;
          padding-top: 50px; /* Push content down slightly for better balance */
        }

        .content-box {
          pointer-events: auto;
          max-width: 600px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px; /* Added precise gap */
        }

        /* Subtle Glow behind the box */
        .content-box::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 150%;
          height: 150%;
          background: radial-gradient(circle, rgba(2, 110, 60, 0.15) 0%, transparent 70%);
          z-index: -1;
          pointer-events: none;
        }

        .subtitle-badge {
          display: inline-flex;
          align-items: center;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #ffffff !important;
          margin-bottom: 15px; /* Reduced since container has gap */
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          padding: 12px 32px; /* Increased internal space */
          border-radius: 100px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          animation: float-badge 6s ease-in-out infinite;
        }

        @keyframes float-badge {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.02); }
        }

        .small-apply-btn {
          display: inline-flex;
          align-items: center;
          padding: 18px 55px; /* Increased internal space (padding) */
          background-color: #ffffff;
          color: #026e3c;
          text-decoration: none !important;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          font-size: 1rem; /* Slightly larger for better impact */
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 2px solid #ffffff;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
          position: relative;
          overflow: hidden;
          margin-top: 10px; /* Extra vertical space */
        }
        
        .btn-icon {
          transition: transform 0.4s ease;
        }

        .small-apply-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.4);
          background-color: #026e3c;
          color: #ffffff;
          border-color: #026e3c;
        }

        .small-apply-btn:hover .btn-icon {
          transform: translateX(5px);
        }

        .small-apply-btn:active {
          transform: translateY(1px);
        }

        /* Pagination bullets styling */
        :global(.swiper-pagination-bullet) {
          background: #ffffff !important;
          opacity: 0.3;
          height: 4px !important;
          width: 30px !important;
          border-radius: 2px !important;
          transition: all 0.3s ease !important;
        }

        :global(.swiper-pagination-bullet-active) {
          background: var(--primary-color, #026e3c) !important;
          width: 60px !important;
          opacity: 1;
        }

        @media (max-width: 991px) {
          .hero-container { height: auto; }
        }
        @media (max-width: 768px) {
          .hero-container { 
            height: auto !important;
            min-height: auto !important;
          }
          :global(.hero-swiper),
          :global(.swiper-slide) {
            height: 100% !important;
          }
          .video-overlay {
            background: rgba(15, 23, 42, 0.3);
          }
        }

        @media (max-width: 480px) {
          .hero-container { 
            height: auto !important;
            min-height: auto !important;
            margin-bottom: 0 !important;
          }
        }

        /* Landscape Mobile */
        @media (max-height: 500px) and (orientation: landscape) {
          .hero-container { height: auto; }
          .content-box { transform: scale(0.8); }
        }
      `}</style>
    </section>
  );
};

export default Hero;

