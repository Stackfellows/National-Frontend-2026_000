import React from "react";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import AntigravityBackground from "../components/AntigravityBackground";

const ApplyNow = () => {
  return (
    <div className="apply-now-wrapper">
      {/* Subtle Pattern Overlay for Govt Look */}
      <div className="govt-pattern-overlay"></div>

      {/* Background Animation */}
      <div className="bg-animation">
        <AntigravityBackground particleColor="#ffffff" />
      </div>

      <div className="container apply-now-container d-flex justify-content-center align-items-center min-vh-100 py-5">
        <div className="official-glass-card shadow-lg">
          <div className="card-shine-layer"></div>
          
          <div className="row g-0 align-items-stretch position-relative z-index-2">
            
            {/* Left Content */}
            <div className="col-lg-6 p-4 p-md-5 text-center text-lg-start border-end-lg d-flex flex-column justify-content-center">
              <div className="mb-4">
                <img className="official-logo" src={Logo} alt="NEIP Logo" />
              </div>
              
              <div className="official-badge-wrapper mb-4 mx-auto mx-lg-0">
                 <span className="dot-indicator me-2"></span>
                 NEIP OFFICIAL PORTAL
              </div>

              <h1 className="fw-bold text-white mb-3 tracking-tight display-5">
                National E-Commerce & <br/><span className="text-gold">Incubation Program</span>
              </h1>
              
              <p className="text-white-50 fs-5 mb-5 pe-lg-4">
                Begin your journey towards professional excellence. Register now to access premium IT trainings, startup incubation, and certification programs.
              </p>
              
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start mt-auto">
                 <div className="verified-seal">
                    <i className="fas fa-shield-alt fs-3 text-gold"></i>
                    <div className="ms-3 text-start">
                      <span className="d-block text-white fw-bold">Govt Verified</span>
                      <span className="text-white-50" style={{ fontSize: "12px" }}>Secure National Portal</span>
                    </div>
                 </div>
              </div>
            </div>

            {/* Right Action Area */}
            <div className="col-lg-6 p-4 p-md-5 bg-dark-glass d-flex flex-column justify-content-center">
              <div className="text-center text-lg-start mb-4">
                <h3 className="text-white fw-bold">Access Portal</h3>
                <p className="text-white-50 small">Select an option below to proceed securely</p>
              </div>
              
              <div className="d-flex flex-column gap-3">
                <Link to="/register" className="portal-btn btn-register">
                  <div className="btn-icon bg-gold-light"><i className="fas fa-user-plus text-dark"></i></div>
                  <div className="btn-text">
                    <strong>New Registration</strong>
                    <span>Start your application process</span>
                  </div>
                  <i className="fas fa-arrow-right ms-auto opacity-75"></i>
                </Link>

                <Link to="/login" className="portal-btn btn-login">
                  <div className="btn-icon bg-white-light"><i className="fas fa-sign-in-alt text-white"></i></div>
                  <div className="btn-text">
                    <strong>Candidate Login</strong>
                    <span>Access your learning dashboard</span>
                  </div>
                  <i className="fas fa-arrow-right ms-auto opacity-50"></i>
                </Link>

                <div className="my-2 border-top border-secondary opacity-25"></div>

                <Link to="/howitswork" className="portal-btn btn-guide">
                  <div className="btn-icon"><i className="fas fa-info-circle text-gold"></i></div>
                  <div className="btn-text">
                    <strong>Admission Guide</strong>
                    <span>Learn how the process works</span>
                  </div>
                  <i className="fas fa-chevron-right ms-auto opacity-50 small"></i>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        .apply-now-wrapper {
          background: #225d0b; /* Solid official green */
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .govt-pattern-overlay {
          position: absolute;
          inset: 0;
          background-image: url("https://www.transparenttextures.com/patterns/cubes.png");
          opacity: 0.05;
          pointer-events: none;
          z-index: 0;
        }

        .bg-animation {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0.5;
        }

        .apply-now-container {
          position: relative;
          z-index: 2;
        }

        .official-glass-card {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 24px;
          width: 100%;
          max-width: 1100px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 0 0 1px rgba(255,255,255,0.05);
          overflow: hidden;
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .card-shine-layer {
          position: absolute;
          top: -50%; left: -150%;
          width: 200%; height: 200%;
          background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 60%, transparent 100%);
          transform: rotate(-15deg);
          pointer-events: none;
          animation: shine 6s infinite ease-in-out;
          z-index: 0;
        }

        .z-index-2 { position: relative; z-index: 2; }

        .official-logo {
          height: 60px;
          filter: brightness(0) invert(1);
          transition: transform 0.3s ease;
        }
        .official-logo:hover {
          transform: scale(1.05);
        }

        .official-badge-wrapper {
          display: inline-flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.1);
          padding: 8px 18px;
          border-radius: 50px;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .dot-indicator {
          height: 8px; width: 8px;
          background: #34d399;
          border-radius: 50%;
          animation: blink 2s infinite;
        }

        .text-gold { color: #C9A227; }
        .tracking-tight { letter-spacing: -0.02em; }

        .verified-seal {
          display: flex;
          align-items: center;
          padding: 12px 24px;
          background: rgba(0,0,0,0.25);
          border-radius: 16px;
          border: 1px solid rgba(201, 162, 39, 0.3);
          box-shadow: inset 0 0 20px rgba(0,0,0,0.2);
        }

        .bg-dark-glass {
          background: rgba(0, 0, 0, 0.25);
        }

        @media (max-width: 991px) {
           .border-end-lg { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.1); }
        }
        @media (min-width: 992px) {
           .border-end-lg { border-right: 1px solid rgba(255,255,255,0.1); }
        }

        .portal-btn {
          display: flex;
          align-items: center;
          padding: 20px;
          border-radius: 16px;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-register {
          background: linear-gradient(135deg, #C9A227 0%, #D4AF37 100%);
          border: 1px solid #E6C252;
          color: #000;
        }
        .btn-register:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 30px rgba(201, 162, 39, 0.4);
          color: #000;
        }

        .btn-login {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
          backdrop-filter: blur(10px);
        }
        .btn-login:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.4);
          color: #fff;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
        }

        .btn-guide {
          background: transparent;
          border: 1px dashed rgba(255, 255, 255, 0.3);
          color: #fff;
          padding: 16px 20px;
        }
        .btn-guide:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(201, 162, 39, 0.6);
          color: #fff;
        }

        .btn-icon {
          width: 50px; height: 50px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          margin-right: 20px;
          flex-shrink: 0;
        }
        
        .bg-gold-light { background: rgba(255,255,255,0.3); }
        .bg-white-light { background: rgba(255,255,255,0.1); }

        .btn-text {
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .btn-text strong { font-size: 1.15rem; }
        .btn-text span { font-size: 0.85rem; opacity: 0.8; margin-top: 2px; }

        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shine {
          0% { left: -150%; }
          100% { left: 150%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
};

export default ApplyNow;
