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
                {/* Brand New Animations: Light Beams & Particles */}
                <div className="light-beam beam-1"></div>
                <div className="light-beam beam-2"></div>
                <div className="light-beam beam-3"></div>

                <div className="particle p-1"></div>
                <div className="particle p-2"></div>
                <div className="particle p-3"></div>
                <div className="particle p-4"></div>
                <div className="particle p-5"></div>
            </div>

            <div className="container">
                <div className="row align-items-center g-5">
                    {/* Left Side: Content */}
                    <div className="col-lg-6 order-2 order-lg-1" data-aos="fade-right">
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
                    <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-left">
                        <div className="startup-card-visual-wrapper">
                            <div className="glass-card-container">
                                <img
                                    src="/images/Startup Card.png"
                                    alt="NEIP Startup Card"
                                    className="img-fluid startup-card-img"
                                />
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
                    padding: 60px 0;
                    background: 
                        radial-gradient(
                            circle at 0% 0%,
                            rgba(34, 93, 11, 0.15),
                            transparent 60%
                        ),
                        radial-gradient(
                            circle at 100% 100%,
                            rgba(34, 93, 11, 0.1),
                            transparent 60%
                        ),
                        #e8f2e8;
                    position: relative;
                    overflow: hidden;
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

                /* NEW ANIMATIONS: Light Beams */
                .light-beam {
                    position: absolute;
                    width: 2px;
                    height: 150px;
                    background: linear-gradient(to bottom, transparent, rgba(201, 162, 39, 0.8), transparent);
                    filter: drop-shadow(0 0 8px rgba(201, 162, 39, 0.8));
                    pointer-events: none;
                    animation: beam-drop 8s linear infinite;
                    opacity: 0;
                    z-index: 0;
                }
                .beam-1 { top: -150px; left: 20%; animation-delay: 1s; }
                .beam-2 { top: -150px; left: 50%; height: 250px; animation-duration: 6s; animation-delay: 3s; }
                .beam-3 { top: -150px; left: 80%; animation-delay: 5s; }

                @keyframes beam-drop {
                    0% { transform: translateY(0); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(120vh); opacity: 0; }
                }

                /* NEW ANIMATIONS: Floating Particles */
                .particle {
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: rgba(34, 93, 11, 0.5);
                    border-radius: 50%;
                    box-shadow: 0 0 10px rgba(34, 93, 11, 0.8);
                    animation: float-particle 12s infinite ease-in-out;
                    z-index: 0;
                }
                .p-1 { left: 10%; bottom: 10%; animation-delay: 0s; }
                .p-2 { left: 30%; top: 20%; width: 4px; height: 4px; animation-delay: 2s; }
                .p-3 { right: 20%; top: 40%; width: 8px; height: 8px; animation-delay: 4s; background: rgba(201, 162, 39, 0.5); box-shadow: 0 0 10px rgba(201, 162, 39, 0.8);}
                .p-4 { right: 40%; bottom: 20%; animation-delay: 6s; }
                .p-5 { left: 60%; top: 10%; width: 5px; height: 5px; animation-delay: 8s;}

                @keyframes float-particle {
                    0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
                    50% { transform: translateY(-100px) translateX(30px); opacity: 0.8; }
                }

                .container {
                    position: relative;
                    z-index: 1;
                }

                .official-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: #ffffff;
                    font-weight: 700;
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 1.2px;
                    background: linear-gradient(135deg, ${primaryGreen}, #1a4a08);
                    padding: 6px 14px;
                    border-radius: 50px;
                    box-shadow: 0 4px 10px rgba(34, 93, 11, 0.3);
                    border: 1px solid rgba(255,255,255,0.1);
                }

                .dot-blink {
                    width: 6px;
                    height: 6px;
                    background: #ffffff;
                    border-radius: 50%;
                    animation: blink 2s infinite;
                    box-shadow: 0 0 6px rgba(255,255,255,0.8);
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.2); }
                }

                .section-title {
                    font-size: clamp(26px, 4vw, 36px);
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 12px;
                    line-height: 1.2;
                }

                .section-lead {
                    font-size: 15px;
                    color: #4b5563;
                    line-height: 1.6;
                    max-width: 550px;
                    margin-bottom: 20px;
                }

                .benefits-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 12px;
                }

                .benefit-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 16px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.04);
                    transition: all 0.3s ease;
                    border: 1px solid rgba(34, 93, 11, 0.05);
                }

                .benefit-item:hover {
                    transform: translateY(-3px);
                    border-color: ${primaryGreen};
                    box-shadow: 0 12px 25px rgba(34, 93, 11, 0.1);
                }

                .benefit-icon {
                    width: 32px;
                    height: 32px;
                    background: rgba(34, 93, 11, 0.1);
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: ${primaryGreen};
                    font-size: 14px;
                }

                .benefit-text {
                    font-weight: 600;
                    color: #374151;
                    font-size: 14px;
                }

                .apply-btn-premium {
                    background: ${primaryGreen};
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 8px;
                    font-weight: 700;
                    font-size: 15px;
                    display: inline-flex;
                    align-items: center;
                    transition: all 0.3s ease;
                    box-shadow: 0 8px 15px rgba(34, 93, 11, 0.2);
                }

                .apply-btn-premium:hover {
                    background: #1a4a08;
                    transform: translateY(-2px);
                    box-shadow: 0 12px 20px rgba(34, 93, 11, 0.3);
                }

                .animate-arrow {
                    transition: transform 0.3s ease;
                }

                .apply-btn-premium:hover .animate-arrow {
                    transform: translateX(4px);
                }

                .learn-more-link {
                    color: #6b7280;
                    font-weight: 600;
                    font-size: 14px;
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
                    padding: 15px;
                    max-width: 450px;
                    margin: 0 auto;
                }

                @keyframes smooth-float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }

                .glass-card-container {
                    position: relative;
                    z-index: 2;
                    border-radius: 20px;
                    padding: 8px;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
                    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    animation: smooth-float 4s ease-in-out infinite;
                }

                .glass-card-container:hover {
                    animation-play-state: paused;
                    transform: perspective(1000px) rotateY(-3deg) rotateX(3deg) scale(1.02);
                }

                .startup-card-img {
                    border-radius: 14px;
                    width: 100%;
                }

                .floating-badge {
                    position: absolute;
                    background: white;
                    padding: 8px 16px;
                    border-radius: 50px;
                    font-weight: 700;
                    font-size: 12px;
                    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
                    display: flex;
                    align-items: center;
                    z-index: 3;
                }

                .premium-badge {
                    top: -15px;
                    right: -15px;
                    color: ${accentGold};
                    border: 1px solid rgba(201, 162, 39, 0.2);
                }

                .verify-badge {
                    bottom: 20px;
                    left: -20px;
                    color: #374151;
                }

                .glow-effect {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 110%;
                    height: 110%;
                    background: radial-gradient(circle, rgba(34, 93, 11, 0.1) 0%, transparent 70%);
                    z-index: 0;
                    pointer-events: none;
                }

                .circle-bg {
                    position: absolute;
                    width: 400px;
                    height: 400px;
                    background: rgba(201, 162, 39, 0.05);
                    border-radius: 50%;
                    top: -80px;
                    right: -80px;
                    z-index: -1;
                }

                @media (max-width: 991px) {
                    .startup-showcase-section {
                        padding: 40px 0;
                        text-align: center;
                    }
                    .section-lead {
                        margin: 0 auto 20px auto;
                    }
                    .benefits-grid {
                        margin: 20px auto;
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
                        gap: 12px;
                        align-items: center;
                    }
                    .cta-wrapper .ms-3 {
                        margin-left: 0 !important;
                    }
                }

                @media (max-width: 576px) {
                    .benefits-grid {
                        grid-template-columns: 1fr;
                        gap: 10px;
                    }
                    .apply-btn-premium {
                        width: 100%;
                        max-width: 260px;
                        justify-content: center;
                    }
                }
            `}</style>
        </section>
    );
};

export default StartupShowcase;
