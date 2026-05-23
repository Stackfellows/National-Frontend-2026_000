import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AntigravityBackground from "../components/AntigravityBackground";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import StatCounter from "../components/StatsCounter";

const BusinessStatItem = ({ end, suffix, label }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    return (
        <div className="col-md-4" ref={ref}>
            <h2 className="display-5 fw-bold mb-0 text-white" style={{ color: "#ffffff !important" }}>
                {inView ? <CountUp end={end} duration={2.5} separator="," /> : "0"}
                {suffix}
            </h2>
            <p className="text-white-50">{label}</p>
        </div>
    );
};

const BusinessStartupCard = () => {
    const primaryGreen = "#225d0b"; // Official NEIP Green

    const accentGold = "#C9A227";

    useEffect(() => {
        AOS.init({
            duration: 800,
            offset: 100,
            once: true,
        });
    }, []);

    const scrollToBenefits = (e) => {
        e.preventDefault();
        const element = document.getElementById("business-benefits");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div style={{ backgroundColor: "#ffffff", fontFamily: "'Inter', sans-serif" }}>
            {/* Hero Section */}
            <div className="business-hero position-relative overflow-hidden py-5 d-flex align-items-center">
                <div className="hero-pattern"></div>
                {/* Antigravity Particles */}
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, opacity: 0.4 }}>
                    <AntigravityBackground />
                </div>
                <div className="container position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-right">
                            <div className="mb-3">
                                <span className="business-badge">
                                    <i className="fas fa-briefcase me-2"></i>
                                    FOR ENTREPRENEURS & SMES
                                </span>
                            </div>
                            <h1 className="display-3 fw-bold text-white mb-3">
                                National <span className="text-gold">Startup Card</span>
                                <br /><small className="fs-2 text-white-50">for Business</small>
                            </h1>
                            <p className="lead text-white-50 mb-5 fs-4">
                                Strategic empowerment for local entrepreneurs. Scale your business with official recognition,
                                funding opportunities, and national-level incubation support.
                            </p>
                            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                                <Link to="/apply-startup-card/business" className="btn btn-gold px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold">
                                    Apply Now
                                    <i className="fas fa-arrow-right ms-2 small"></i>
                                </Link>
                                <a href="#details" onClick={scrollToBenefits} className="btn btn-white-secondary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold">
                                    Benefits
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-5 text-center" data-aos="zoom-in">
                            <div className="card-visual-wrapper">
                                <div className="business-card-glass">
                                    <img src="/images/Startup Card.png" alt="Business Startup Card" className="img-fluid" />
                                    <div className="card-shine"></div>
                                </div>
                                <div className="mt-4 text-white-50 small">
                                    <i className="fas fa-check-circle text-gold me-2"></i>
                                    National Startup Card for Business
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Business value Propositon */}
            <section className="py-5 bg-light" id="details">
                <div className="container py-lg-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-lg-8" data-aos="fade-up">
                            <h2 className="fw-bold mb-4">Empowering Local Entrepreneurs</h2>
                            <p className="text-muted fs-5">
                                The National Startup Card for Business is designed to remove hurdles for Pakistani entrepreneurs,
                                providing a bridge between innovation and commercial success.
                            </p>
                        </div>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: "Company Registration", icon: "fa-file-signature", desc: "Facilitated support for SECP, Chamber of Commerce, and tax registration." },
                            { title: "Access to Funding", icon: "fa-hand-holding-usd", desc: "Priority consideration for NEIP startup grants and venture capital networking." },
                            { title: "Office Space", icon: "fa-building", desc: "Subsidized access to co-working spaces and national incubation centers." },
                            { title: "Legal & IP Support", icon: "fa-gavel", desc: "Guidance on intellectual property rights, trademarks, and legal compliance." }
                        ].map((box, i) => (
                            <div className="col-md-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="p-4 bg-white rounded-4 shadow-sm h-100 border-bottom border-4 border-transparent hover-border-gold transition-all">
                                    <div className="icon-box mb-3 text-gold fs-2">
                                        <i className={`fas ${box.icon}`}></i>
                                    </div>
                                    <h5 className="fw-bold mb-2">{box.title}</h5>
                                    <p className="text-muted small mb-0">{box.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section className="py-5 business-impact-stats">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="text-white fw-bold display-6">Who Choose Us</h2>
                    </div>
                    <div className="row text-center text-white g-4">
                        {[
                            { end: 1500, suffix: "+", label: "Businesses Registered" },
                            { end: 250, suffix: "M+", label: "Capital Facilitated (PKR)" },
                            { end: 50, suffix: "+", label: "Global Partners" }
                        ].map((stat, i) => (
                            <BusinessStatItem key={i} {...stat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Benefits Grid */}
            <section id="business-benefits" className="py-5 bg-white">
                <div className="container py-lg-5">
                    <div className="row align-items-center mb-5">
                        <div className="col-lg-6" data-aos="fade-right">
                            <h2 className="fw-bold mb-4">Strategic Business Benefits</h2>
                            <p className="text-muted">Unlock growth through high-value resources and institutional support tailored for startups.</p>
                        </div>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: "B2B Marketplace", icon: "fa-shopping-cart", desc: "List your services on the NEIP B2B portal to reach national and international buyers." },
                            { title: "Mentor Network", icon: "fa-users", desc: "Connect with industry leaders and experienced entrepreneurs for strategic guidance." },
                            { title: "Marketing Support", icon: "fa-bullhorn", desc: "Gain visibility through NEIP-sponsored events, expos, and digital marketing programs." },
                            { title: "Technical Resources", icon: "fa-tools", desc: "Access premium software tools, cloud credits, and technical workshops." },
                            { title: "Tax Facilitation", icon: "fa-calculator", desc: "Assistance in navigating tax exemptions and financial regulations for startups." },
                            { title: "Industry Connections", icon: "fa-network-wired", desc: "Direct access to key industry stakeholders and government departments." }
                        ].map((benefit, i) => (
                            <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i * 50}>
                                <div className="d-flex p-4 rounded-4 border bg-white h-100 transition-all hover-shadow">
                                    <div className="me-3 text-gold fs-3">
                                        <i className={`fas ${benefit.icon}`}></i>
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-1">{benefit.title}</h6>
                                        <p className="text-muted small mb-0">{benefit.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-5 bg-dark text-white text-center">
                <div className="container py-4" data-aos="zoom-in">
                    <h2 className="fw-bold mb-4 text-white" style={{ color: "#ffffff !important" }}>Ready to Scale Your Startup?</h2>
                    <p className="text-white-50 mb-5 max-w-700 mx-auto">
                        Join the fastest growing entrepreneurial community in Pakistan. Apply for your National Startup Card today.
                    </p>
                    <Link to="/apply-startup-card/business" className="btn btn-gold px-4 py-2 rounded-pill fw-bold shadow">
                        Apply Now
                    </Link>
                </div>
            </section>

            <StatCounter />

            <style jsx>{`
                .business-hero {
                    background: ${primaryGreen};
                    min-height: 60vh;
                    padding: 60px 0;
                }
                .hero-pattern {
                    position: absolute;
                    inset: 0;
                    background-image: url("https://www.transparenttextures.com/patterns/carbon-fibre.png");
                    opacity: 0.1;
                }
                .business-badge {
                    display: inline-block;
                    padding: 8px 20px;
                    background: rgba(201, 162, 39, 0.15);
                    border: 1px solid ${accentGold};
                    border-radius: 100px;
                    color: ${accentGold};
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 1px;
                }
                .text-gold { color: ${accentGold}; }
                .btn-gold {
                    background: linear-gradient(135deg, #C9A227 0%, #D4AF37 100%);
                    color: #000;
                    border: none;
                    letter-spacing: 0.5px;
                    font-size: 1rem;
                    font-weight: 700 !important;
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                    text-transform: uppercase;
                }
                .btn-gold:hover {
                    background: linear-gradient(135deg, #D4AF37 0%, #E6C252 100%);
                    transform: translateY(-3px);
                    box-shadow: 0 8px 15px rgba(201, 162, 39, 0.4);
                    color: #000;
                }
                .btn-white-secondary {
                    background: #ffffff;
                    color: #225d0b !important;
                    border: none;
                    font-size: 1rem;
                    font-weight: 700 !important;
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                    text-transform: uppercase;
                }
                .btn-white-secondary:hover {
                    background: #f8f9fa;
                    transform: translateY(-3px);
                    color: #144a14 !important;
                    box-shadow: 0 8px 15px rgba(255, 255, 255, 0.3);
                }
                .business-card-glass {
                    position: relative;
                    padding: 20px;
                    background: rgba(255, 255, 255, 0.05); /* Frosted glass base */
                    backdrop-filter: blur(15px);
                    border-radius: 24px;
                    border: 1px solid rgba(255, 255, 255, 0.4); /* Glass-white border */
                    box-shadow: 0 25px 60px rgba(0,0,0,0.5);
                    transition: all 0.5s ease;
                    z-index: 1;
                }

                .business-card-glass:hover {
                    transform: translateY(-10px) scale(1.02);
                    box-shadow: 0 35px 70px rgba(0,0,0,0.6);
                    border-color: rgba(255, 255, 255, 0.6);
                }

                .card-shine {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        120deg, 
                        transparent 30%, 
                        rgba(255,255,255,0.2) 45%, 
                        rgba(255,255,255,0.2) 55%, 
                        transparent 70%
                    );
                    animation: shine 4s infinite ease-in-out;
                    pointer-events: none;
                    z-index: 2;
                }
                @keyframes shine {
                    0% { transform: translateX(-150%) skewX(-25deg); }
                    100% { transform: translateX(150%) skewX(-25deg); }
                }
                .hover-border-gold:hover {
                    border-bottom-color: ${accentGold} !important;
                    transform: translateY(-5px);
                }
                .business-impact-stats {
                    background: ${primaryGreen};
                    border-top: 1px solid rgba(255,255,255,0.1);
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                }
                .hover-shadow:hover {
                    box-shadow: 0 15px 30px rgba(0,0,0,0.08);
                    border-color: ${accentGold} !important;
                }
                .transition-all { transition: all 0.3s ease; }
                .max-w-700 { max-width: 700px; }
            `}</style>
        </div>
    );
};

export default BusinessStartupCard;
