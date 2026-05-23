import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const B2BPage = () => {
    const primaryGreen = "#0a4d0a"; // NEIP Brand Green
    const accentGold = "#fbbf24";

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
        <div className="official-portal-wrapper">
            {/* Head Banner - Following About Us Structure */}
            <div className="about-hero-wrapper" style={{ background: `linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)` }}>
                <div className="hero-diagonal-bg" style={{ background: primaryGreen, opacity: 0.08 }}></div>

                <div
                    className="hero-shape shape-1"
                    style={{
                        background: primaryGreen,
                        opacity: 0.1,
                        transform: `translate(${offset.x * 0.5}px, ${offset.y * 0.5}px)`,
                    }}
                ></div>

                <div className="container position-relative py-5" style={{ zIndex: 5 }}>
                    <div className="row align-items-center min-vh-70">
                        <div className="col-lg-7" data-aos="fade-right">
                            <div className="official-badge-hero mb-3" style={{ color: primaryGreen, borderColor: primaryGreen }}>
                                <span className="dot-pulse" style={{ background: primaryGreen }}></span> NEIP GLOBAL SOLUTIONS
                            </div>
                            <h1 className="official-display-title mb-4">
                                Global Solutions - <br />
                                <span style={{ color: primaryGreen }}>B2B</span>
                            </h1>
                            <p className="official-lead-text pe-lg-5 mb-4" style={{ color: "#000000" }}>
                                The NEIP Global Solutions platform is designed to connect Pakistani talent, startups, and businesses with national and international markets. Through structured digital, trade, and e-commerce solutions, NEIP enables organizations and entrepreneurs to scale their operations globally.
                            </p>
                            <Link to="/apply-global-solution/b2b" className="btn px-4 py-2 fw-bold shadow-sm" style={{ background: primaryGreen, color: "white", borderRadius: "8px", textDecoration: "none" }}>
                                <i className="fas fa-paper-plane me-2"></i> Apply Now
                            </Link>
                        </div>
                        <div className="col-lg-5 mt-5 mt-lg-0" data-aos="zoom-in">
                            <div className="hero-frame-clean">
                                <img
                                    src="/images/B2B.jpeg"
                                    alt="NEIP B2B"
                                    className="img-fluid hero-main-img"
                                    style={{ maxHeight: "300px", objectFit: "contain" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Section */}
            <section className="py-5 bg-white position-relative">
                <div className="container py-lg-5">
                    <div className="row align-items-center mb-5">
                        <div className="col-lg-6 order-lg-1 mb-4 mb-lg-0" data-aos="fade-right">
                            <div className="image-stack text-center">
                                <img
                                    src="/images/B2B.jpeg"
                                    alt="B2B Growth"
                                    className="img-fluid rounded-4 shadow-lg p-2 bg-white"
                                    style={{ border: `1px solid ${primaryGreen}20` }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 order-lg-2" data-aos="fade-left">
                            <div className="ps-lg-5">
                                <div className="section-label-green mb-3" style={{ color: primaryGreen }}>BUSINESS-TO-BUSINESS</div>
                                <h2 className="official-sub-title mb-4" style={{ color: "#000000" }}>
                                    Empowering Businesses to <span style={{ color: primaryGreen }}>Scale Globally</span>
                                </h2>
                                <p className="text-content-para mb-4" style={{ color: "#000000" }}>
                                    NEIP B2B Global Solutions are designed to help enterprises, startups, and organizations expand into national and international markets through digital transformation, outsourcing, and trade facilitation.
                                </p>
                                <p className="text-content-para mb-4" style={{ color: "#000000" }}>
                                    We provide structured support that enables businesses to optimize operations, access skilled talent, and build long-term global partnerships.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Services Grid */}
                    <div className="row g-4 mt-5">
                        <div className="col-12 text-center mb-4">
                            <h3 className="fw-bold" style={{ color: "#000000" }}>Our B2B Services</h3>
                        </div>

                        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
                            <div className="service-card shadow-sm h-100 p-4 rounded-4 border-0 text-center" style={{ background: `${primaryGreen}08`, borderTop: `4px solid ${primaryGreen}` }}>
                                <i className="fas fa-globe-americas fa-2x mb-3" style={{ color: primaryGreen }}></i>
                                <h5 className="fw-bold" style={{ color: "#000000" }}>Outsourcing</h5>
                                <p className="small" style={{ color: "#000000" }}>IT, design, and technical workforce support for global projects.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
                            <div className="service-card shadow-sm h-100 p-4 rounded-4 border-0 text-center" style={{ background: `${primaryGreen}08`, borderTop: `4px solid ${primaryGreen}` }}>
                                <i className="fas fa-shopping-cart fa-2x mb-3" style={{ color: primaryGreen }}></i>
                                <h5 className="fw-bold" style={{ color: "#000000" }}>Cross-Border E-Commerce</h5>
                                <p className="small" style={{ color: "#000000" }}>Supply chain and international payment compliance guidance.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
                            <div className="service-card shadow-sm h-100 p-4 rounded-4 border-0 text-center" style={{ background: `${primaryGreen}08`, borderTop: `4px solid ${primaryGreen}` }}>
                                <i className="fas fa-chart-line fa-2x mb-3" style={{ color: primaryGreen }}></i>
                                <h5 className="fw-bold" style={{ color: "#000000" }}>Market Entry</h5>
                                <p className="small" style={{ color: "#000000" }}>Global market research and entry strategy matchmaking.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
                            <div className="service-card shadow-sm h-100 p-4 rounded-4 border-0 text-center" style={{ background: `${primaryGreen}08`, borderTop: `4px solid ${primaryGreen}` }}>
                                <i className="fas fa-laptop-code fa-2x mb-3" style={{ color: primaryGreen }}></i>
                                <h5 className="fw-bold" style={{ color: "#000000" }}>Digital Transformation</h5>
                                <p className="small" style={{ color: "#000000" }}>Workforce upskilling and business process digitization.</p>
                            </div>
                        </div>
                    </div>

                    {/* Targeted Audience & Why NEIP */}
                    <div className="row mt-5 pt-5 g-4">
                        <div className="col-lg-6" data-aos="fade-right">
                            <div className="p-4 rounded-4 h-100" style={{ background: "#ffffff", border: "1px solid #e2e8f0" }}>
                                <h4 className="fw-bold mb-4" style={{ color: "#000000" }}>Who Should Choose NEIP B2B</h4>
                                <ul className="list-unstyled">
                                    <li className="mb-3 d-flex align-items-center text-dark" style={{ color: "#000000" }}><i className="fas fa-check-circle me-3" style={{ color: primaryGreen }}></i> SMEs & growing enterprises</li>
                                    <li className="mb-3 d-flex align-items-center text-dark" style={{ color: "#000000" }}><i className="fas fa-check-circle me-3" style={{ color: primaryGreen }}></i> Export-focused businesses</li>
                                    <li className="mb-3 d-flex align-items-center text-dark" style={{ color: "#000000" }}><i className="fas fa-check-circle me-3" style={{ color: primaryGreen }}></i> Startups seeking international clients</li>
                                    <li className="mb-3 d-flex align-items-center text-dark" style={{ color: "#000000" }}><i className="fas fa-check-circle me-3" style={{ color: primaryGreen }}></i> Global companies seeking Pakistani talent</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6" data-aos="fade-left">
                            <div className="p-4 rounded-4 h-100" style={{ background: `${primaryGreen}10`, border: `1px solid ${primaryGreen}20` }}>
                                <h4 className="fw-bold mb-4" style={{ color: "#000000" }}>Why NEIP B2B</h4>
                                <ul className="list-unstyled">
                                    <li className="mb-3 d-flex align-items-center text-dark" style={{ color: "#000000" }}><i className="fas fa-star me-3" style={{ color: accentGold }}></i> National-level structured program</li>
                                    <li className="mb-3 d-flex align-items-center"><i className="fas fa-star me-3" style={{ color: accentGold }}></i> Skilled, trained, and verified talent pool</li>
                                    <li className="mb-3 d-flex align-items-center"><i className="fas fa-star me-3" style={{ color: accentGold }}></i> Transparent and scalable solutions</li>
                                    <li className="mb-3 d-flex align-items-center"><i className="fas fa-star me-3" style={{ color: accentGold }}></i> Industry-aligned frameworks</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Footer Card */}
                    <div className="row mt-5 pt-4">
                        <div className="col-12" data-aos="zoom-in">
                            <div className="p-5 rounded-4 text-center text-white" style={{ background: `linear-gradient(135deg, ${primaryGreen} 0%, #000000 100%)` }}>
                                <div className="mb-2 text-white-50 small fw-bold text-uppercase letter-spacing-1">Ready to Scale Your Startup?</div>
                                <h3 className="fw-bold mb-3 text-white" style={{ color: "#ffffff !important" }}>Get Started with B2B Global Solutions</h3>
                                <div className="d-flex justify-content-center gap-4 flex-wrap mt-4">
                                    <div className="d-flex align-items-center"><i className="fas fa-envelope me-2"></i> b2b@neip.pk</div>
                                    <div className="d-flex align-items-center"><i className="fas fa-globe me-2"></i> www.neip.pk</div>
                                </div>
                                <div className="mt-4 pt-3 border-top border-white">
                                    <p className="mb-0 small text-white fw-bold" style={{ color: "#ffffff !important", opacity: 1 }}>NEIP Global Solutions – Powering Businesses. Empowering People.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .official-portal-wrapper {
          font-family: 'Inter', sans-serif;
        }
        .about-hero-wrapper {
          position: relative;
          padding: 40px 0;
          overflow: hidden;
          min-height: auto;
          display: flex;
          align-items: center;
        }
        .hero-diagonal-bg {
          position: absolute;
          top: 0;
          right: 0;
          width: 45%;
          height: 100%;
          clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
          z-index: 1;
        }
        .hero-shape {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          top: -100px;
          right: -100px;
          z-index: 2;
        }
        .official-badge-hero {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #ffffff;
          padding: 6px 14px;
          border-radius: 2px;
          font-size: 11px;
          letter-spacing: 2px;
          border: 1px solid #edf2f7;
          font-weight: 600;
        }
        .dot-pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
        .official-display-title {
          font-size: clamp(28px, 4vw, 46px);
          font-weight: 600;
          color: #1e293b;
          line-height: 1.2;
          letter-spacing: -0.5px;
        }
        .official-lead-text {
          font-size: clamp(15px, 2vw, 17px);
          color: #475569;
          line-height: 1.7;
          font-weight: 400;
        }
        .hero-frame-clean {
          position: relative;
          background: white;
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
        }
        .portal-tag {
          position: absolute;
          bottom: 20px;
          left: -20px;
          color: white;
          padding: 12px 24px;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        }
        @media (max-width: 1199px) {
          .about-hero-wrapper { padding: 60px 0; }
          .hero-diagonal-bg { width: 50%; }
        }
        @media (max-width: 991px) {
          .about-hero-wrapper { min-height: auto; padding: 80px 0 40px; text-align: center; }
          .hero-diagonal-bg { 
            width: 100%; 
            height: 40%; 
            top: auto; 
            bottom: 0; 
            clip-path: polygon(0% 25%, 100% 0%, 100% 100%, 0% 100%); 
            opacity: 0.12;
          }
          .hero-shape { width: 200px; height: 200px; top: -50px; right: -50px; }
          .official-badge-hero { margin: 0 auto 1.5rem; }
          .official-display-title { font-size: 2.8rem; margin-bottom: 1.5rem; }
          .official-lead-text { font-size: 1.1rem; padding-right: 0 !important; margin-bottom: 2rem; }
          .hero-frame-clean { margin-top: 3rem; max-width: 400px; margin-left: auto; margin-right: auto; }
          .portal-tag { 
            left: 50%; 
            right: auto; 
            bottom: -15px; 
            transform: translateX(-50%); 
            width: 80%; 
            text-align: center;
          }
          .section-label-green { text-align: center; }
          .official-sub-title { text-align: center; font-size: 2.2rem; }
          .text-content-para { text-align: center; }
          .image-stack { margin-top: 3rem; }
        }
        @media (max-width: 767px) {
          .about-hero-wrapper { padding: 60px 0 30px; }
          .official-display-title { font-size: 2.2rem; }
          .p-5 { padding: 2.5rem 1.5rem !important; }
          .service-card { margin-bottom: 1rem; }
          .portal-tag { width: 90%; padding: 10px 15px; }
        }
        @media (max-width: 575px) {
          .official-display-title { font-size: 1.8rem; }
          .official-lead-text { font-size: 1rem; }
          .hero-diagonal-bg { height: 30%; }
          .portal-tag .tag-head { font-size: 12px; }
          .portal-tag small { font-size: 10px; }
        }
        .tag-head {
          display: block;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 1px;
        }
        .official-sub-title {
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 700;
          color: #0f172a;
        }
        .text-content-para {
          color: #475569;
          font-size: 16px;
          line-height: 1.8;
        }
        .service-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
        </div>
    );
};

export default B2BPage;
