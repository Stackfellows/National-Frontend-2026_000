import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import StatCounter from "../components/StatsCounter";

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
                            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-4">
                                <Link to="/apply-startup-card/business" className="btn btn-gold btn-lg px-5 py-3 rounded-2 fw-bold shadow-sm d-flex align-items-center">
                                    Apply Now
                                    <i className="fas fa-arrow-right ms-2 small"></i>
                                </Link>
                                <a href="#details" onClick={scrollToBenefits} className="btn btn-white-secondary btn-lg px-5 py-3 rounded-2 shadow-sm">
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
                                    Official SME Recognition of Pakistan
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
                    <div className="row text-center text-white g-4">
                        <div className="col-md-4">
                            <h2 className="display-5 fw-bold mb-0">1500+</h2>
                            <p className="text-white-50">Businesses Registered</p>
                        </div>
                        <div className="col-md-4">
                            <h2 className="display-5 fw-bold mb-0">250M+</h2>
                            <p className="text-white-50">Capital Facilitated (PKR)</p>
                        </div>
                        <div className="col-md-4">
                            <h2 className="display-5 fw-bold mb-0">50+</h2>
                            <p className="text-white-50">Global Partners</p>
                        </div>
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
                    <h2 className="fw-bold mb-4">Ready to Scale Your Startup?</h2>
                    <p className="text-white-50 mb-5 max-w-700 mx-auto">
                        Join the fastest growing entrepreneurial community in Pakistan. Apply for your National Startup Card today.
                    </p>
                    <Link to="/apply-startup-card/business" className="btn btn-gold btn-lg px-5 py-3 rounded-2 fw-bold shadow">
                        Apply Now
                    </Link>
                </div>
            </section>

            <StatCounter />

            <style jsx>{`
                .business-hero {
                    background: ${primaryGreen};

                    min-height: 80vh;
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
                    background-color: #1a5d1a;
                    color: white;
                    border: none;
                    transition: all 0.3s ease;
                    letter-spacing: 0.5px;
                    font-weight: 600;
                    text-transform: uppercase;
                }
                .btn-gold:hover {
                    background-color: #144a14;
                    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
                    transform: translateY(-3px);
                    color: white;
                }
                .btn-white-secondary {
                    background-color: #f8f9fa;
                    color: #1a5d1a;
                    border: none;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    text-transform: uppercase;
                }
                .btn-white-secondary:hover {
                    background-color: #e9ecef;
                    transform: translateY(-3px);
                    color: #144a14;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                }
                .business-card-glass {
                    position: relative;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border-radius: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: 0 40px 60px rgba(0,0,0,0.4);
                }
                .card-shine {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%);
                    animation: shine 5s infinite linear;
                    pointer-events: none;
                }
                @keyframes shine {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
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
