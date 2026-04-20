import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";

const StartupShowcase = () => {
    const primaryGreen = "#225d0b";
    const accentGold = "#C9A227";

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);

    const benefits = [
        { icon: "fa-laptop", text: "Laptop Scheme" },
        { icon: "fa-sun", text: "Solar Scheme" },
        { icon: "fa-graduation-cap", text: "Taleem Finance" },
        { icon: "fa-plane-departure", text: "Taleem Abroad" },
        { icon: "fa-motorcycle", text: "E-Bikes Support" },
        { icon: "fa-globe", text: "Global Curriculum" },
    ];

    return (
        <section className="startup-showcase-section">
            {/* Animated Background Elements */}
            <div className="animated-bg-container">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>

            <div className="container">
                <div className="row align-items-center g-5">
                    {/* Left Side: Content */}
                    <div className="col-lg-6" data-aos="fade-right">
                        <div className="official-badge mb-3">
                            <span className="dot-blink"></span>
                            Priority Initiative
                        </div>
                        <h2 className="section-title">
                            <TextReveal text="National Startup Card" />
                        </h2>
                        <p className="section-lead">
                            Your gateway to a self-reliant future. The NEIP Startup Card is designed to empower youth with advanced skills, financial support, and sustainable lifestyle solutions.
                        </p>

                        <div className="benefits-grid mt-4">
                            {benefits.map((benefit, index) => (
                                <div className="benefit-item" key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
                                    <div className="benefit-icon">
                                        <i className={`fa-solid ${benefit.icon}`}></i>
                                    </div>
                                    <span className="benefit-text">{benefit.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="cta-wrapper mt-5">
                            <Link to="/apply-startup-card" className="text-decoration-none">
                                <button className="apply-btn-premium">
                                    Apply For Startup Card
                                    <i className="fa-solid fa-arrow-right ms-2 animate-arrow"></i>
                                </button>
                            </Link>
                            <Link to="/startup-card" className="text-decoration-none ms-3">
                                <span className="learn-more-link">
                                    Learn More
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Side: Visual representation */}
                    <div className="col-lg-6" data-aos="fade-left">
                        <div className="startup-card-visual-wrapper">
                            <div className="glass-card-container">
                                <img
                                    src="/images/Startup Card.png"
                                    alt="NEIP Startup Card"
                                    className="img-fluid startup-card-img"
                                />
                                <div className="floating-badge premium-badge">
                                    <i className="fa-solid fa-crown me-2"></i>
                                    Premium Access
                                </div>
                                <div className="floating-badge verify-badge">
                                    <i className="fa-solid fa-circle-check me-2 text-success"></i>
                                    Govt Authenticated
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="glow-effect"></div>
                            <div className="circle-bg"></div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .startup-showcase-section {
                    padding: 100px 0;
                    background: 
                        radial-gradient(
                            circle at top,
                            rgba(34, 93, 11, 0.08),
                            transparent 35%
                        ),
                        radial-gradient(
                            circle at top right,
                            rgba(201, 162, 39, 0.06),
                            transparent 30%
                        ),
                        #f8fafc;
                    position: relative;
                    overflow: hidden;
                }

                .startup-showcase-section::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image:
                        linear-gradient(
                            135deg,
                            rgba(34, 93, 11, 0.08) 25%,
                            transparent 25%
                        ),
                        linear-gradient(
                            225deg,
                            rgba(34, 93, 11, 0.08) 25%,
                            transparent 25%
                        ),
                        linear-gradient(
                            315deg,
                            rgba(201, 162, 39, 0.08) 25%,
                            transparent 25%
                        ),
                        linear-gradient(
                            45deg,
                            rgba(201, 162, 39, 0.08) 25%,
                            transparent 25%
                        );
                    background-position:
                        0 0,
                        20px 0,
                        20px -20px,
                        0 -20px;
                    background-size: 40px 40px;
                    background-repeat: repeat;
                    opacity: 1;
                    pointer-events: none;
                    z-index: 0;
                    animation: triangle-shift 8s ease-in-out infinite;
                }

                /* Overlay gradient for depth & Shine Effect */
                .startup-showcase-section::after {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background:
                        linear-gradient(
                            110deg,
                            transparent 40%,
                            rgba(255, 255, 255, 0.4) 45%,
                            rgba(255, 255, 255, 0.6) 50%,
                            rgba(255, 255, 255, 0.4) 55%,
                            transparent 60%
                        ),
                        linear-gradient(
                            180deg,
                            transparent 0%,
                            rgba(34, 93, 11, 0.02) 50%,
                            transparent 100%
                        );
                    background-size: 200% 100%, 100% 100%;
                    background-position: -200% 0, 0 0;
                    pointer-events: none;
                    z-index: 0;
                    animation: shine-sweep 6s infinite linear;
                    opacity: 0.8;
                }

                @keyframes shine-sweep {
                    0% { background-position: -200% 0, 0 0; }
                    30%, 100% { background-position: 200% 0, 0 0; }
                }

                @keyframes triangle-shift {
                    0%,
                    100% {
                        transform: translateY(0) rotate(0deg);
                    }
                    50% {
                        transform: translateY(-10px) rotate(2deg);
                    }
                }

                .animated-bg-container {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                    z-index: 0;
                    pointer-events: none;
                }

                .shape {
                    position: absolute;
                    background: ${primaryGreen};
                    opacity: 0.03;
                    border-radius: 50%;
                    filter: blur(40px);
                    animation: float 20s infinite linear;
                }

                .shape-1 {
                    width: 300px;
                    height: 300px;
                    top: -150px;
                    left: -150px;
                }

                .shape-2 {
                    width: 400px;
                    height: 400px;
                    bottom: -200px;
                    right: -100px;
                    background: ${accentGold};
                    animation-duration: 25s;
                    animation-delay: -5s;
                }

                .shape-3 {
                    width: 250px;
                    height: 250px;
                    top: 20%;
                    right: 15%;
                    animation-duration: 30s;
                    animation-delay: -10s;
                }

                @keyframes float {
                    0% { transform: translate(0, 0) rotate(0deg); }
                    33% { transform: translate(30px, 50px) rotate(120deg); }
                    66% { transform: translate(-20px, 20px) rotate(240deg); }
                    100% { transform: translate(0, 0) rotate(360deg); }
                }

                .container {
                    position: relative;
                    z-index: 1;
                }

                .official-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: #ffffff;
                    font-weight: 700;
                    font-size: 14px;
                    text-transform: uppercase;
                    letter-spacing: 1.5px;
                    background: linear-gradient(135deg, ${primaryGreen}, #1a4a08);
                    padding: 8px 18px;
                    border-radius: 50px;
                    box-shadow: 0 4px 15px rgba(34, 93, 11, 0.3);
                    border: 1px solid rgba(255,255,255,0.1);
                }

                .dot-blink {
                    width: 8px;
                    height: 8px;
                    background: #ffffff;
                    border-radius: 50%;
                    animation: blink 2s infinite;
                    box-shadow: 0 0 8px rgba(255,255,255,0.8);
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.2); }
                }

                .section-title {
                    font-size: clamp(32px, 5vw, 48px);
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 20px;
                    line-height: 1.2;
                }

                .section-lead {
                    font-size: 18px;
                    color: #4b5563;
                    line-height: 1.7;
                    max-width: 550px;
                }

                .benefits-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 20px;
                }

                .benefit-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 15px 20px;
                    background: white;
                    border-radius: 16px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    border: 1px solid rgba(34, 93, 11, 0.05);
                    position: relative;
                }

                .benefit-item:hover {
                    transform: translateY(-5px);
                    border-color: ${primaryGreen};
                    box-shadow: 0 20px 40px rgba(34, 93, 11, 0.12);
                }

                .benefit-icon {
                    width: 40px;
                    height: 40px;
                    background: rgba(34, 93, 11, 0.1);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: ${primaryGreen};
                    font-size: 18px;
                }

                .benefit-text {
                    font-weight: 600;
                    color: #374151;
                    font-size: 15px;
                }

                .apply-btn-premium {
                    background: ${primaryGreen};
                    color: white;
                    border: none;
                    padding: 16px 32px;
                    border-radius: 12px;
                    font-weight: 700;
                    font-size: 16px;
                    display: inline-flex;
                    align-items: center;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 20px rgba(34, 93, 11, 0.2);
                }

                .apply-btn-premium:hover {
                    background: #1a4a08;
                    transform: translateY(-3px);
                    box-shadow: 0 15px 30px rgba(34, 93, 11, 0.3);
                }

                .animate-arrow {
                    transition: transform 0.3s ease;
                }

                .apply-btn-premium:hover .animate-arrow {
                    transform: translateX(5px);
                }

                .learn-more-link {
                    color: #6b7280;
                    font-weight: 600;
                    cursor: pointer;
                    transition: color 0.3s;
                    border-bottom: 2px solid transparent;
                    padding-bottom: 2px;
                }

                .learn-more-link:hover {
                    color: ${primaryGreen};
                    border-bottom-color: ${accentGold};
                }

                .startup-card-visual-wrapper {
                    position: relative;
                    z-index: 1;
                    padding: 20px;
                }

                .glass-card-container {
                    position: relative;
                    z-index: 2;
                    border-radius: 24px;
                    padding: 10px;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 25px 50px rgba(0,0,0,0.15);
                    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                .glass-card-container:hover {
                    transform: perspective(1000px) rotateY(-5deg) rotateX(5deg);
                }

                .startup-card-img {
                    border-radius: 18px;
                    width: 100%;
                }

                .floating-badge {
                    position: absolute;
                    background: white;
                    padding: 10px 20px;
                    border-radius: 50px;
                    font-weight: 700;
                    font-size: 14px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                    display: flex;
                    align-items: center;
                    z-index: 3;
                }

                .premium-badge {
                    top: -20px;
                    right: -20px;
                    color: ${accentGold};
                    border: 1px solid rgba(201, 162, 39, 0.2);
                }

                .verify-badge {
                    bottom: 30px;
                    left: -40px;
                    color: #374151;
                }

                .glow-effect {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 120%;
                    height: 120%;
                    background: radial-gradient(circle, rgba(34, 93, 11, 0.1) 0%, transparent 70%);
                    z-index: 0;
                    pointer-events: none;
                }

                .circle-bg {
                    position: absolute;
                    width: 500px;
                    height: 500px;
                    background: rgba(201, 162, 39, 0.05);
                    border-radius: 50%;
                    top: -100px;
                    right: -100px;
                    z-index: -1;
                }

                @media (max-width: 991px) {
                    .startup-showcase-section {
                        padding: 60px 0;
                        text-align: center;
                    }
                    .section-lead {
                        margin: 0 auto;
                        font-size: 16px;
                        max-width: 90%;
                    }
                    .benefits-grid {
                        max-width: 550px;
                        margin: 30px auto;
                        gap: 15px;
                    }
                    .benefit-item {
                        padding: 12px 15px;
                    }
                    .benefit-text {
                        font-size: 14px;
                    }
                    .verify-badge {
                        left: 10px;
                        bottom: -10px;
                    }
                    .premium-badge {
                        right: 10px;
                        top: -10px;
                    }
                    .cta-wrapper {
                        display: flex;
                        flex-direction: column;
                        gap: 15px;
                        align-items: center;
                    }
                    .cta-wrapper .ms-3 {
                        margin-left: 0 !important;
                    }
                }

                @media (max-width: 576px) {
                    .official-badge {
                        font-size: 11px;
                        padding: 6px 14px;
                    }
                    .section-title {
                        font-size: 26px;
                        margin-bottom: 15px;
                    }
                    .section-lead {
                        font-size: 15px;
                        line-height: 1.6;
                    }
                    .benefits-grid {
                        grid-template-columns: 1fr;
                        max-width: 100%;
                        gap: 10px;
                    }
                    .benefit-item {
                        padding: 10px 15px;
                    }
                    .apply-btn-premium {
                        padding: 12px 24px;
                        font-size: 14px;
                        width: 100%;
                        max-width: 260px;
                        justify-content: center;
                    }
                    .floating-badge {
                        font-size: 11px;
                        padding: 6px 12px;
                    }
                    .verify-badge {
                        left: 0;
                        bottom: -5px;
                    }
                    .premium-badge {
                        right: 0;
                        top: -5px;
                    }
                    .learn-more-link {
                        font-size: 14px;
                    }
                }
            `}</style>
        </section>
    );
};

export default StartupShowcase;
