import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AntigravityBackground from "../components/AntigravityBackground";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import StatCounter from "../components/StatsCounter";

const NationalStartupCard = () => {
    const primaryGreen = "#225d0b"; // NEIP Brand Green
    const accentGold = "#C9A227";

    useEffect(() => {
        AOS.init({
            duration: 800,
            offset: 200,
            once: true,
        });
    }, []);

    const scrollToBenefits = (e) => {
        e.preventDefault();
        const element = document.getElementById("benefits-section");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div style={{ backgroundColor: "#ffffff", fontFamily: "'Inter', sans-serif" }}>
            <div className="startup-banner-official position-relative overflow-hidden py-5 d-flex align-items-center">
                {/* Subtle Pattern Overlay for Govt Look */}
                <div className="govt-pattern-overlay"></div>

                {/* Antigravity Particles */}
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, opacity: 0.4 }}>
                    <AntigravityBackground />
                </div>

                <div className="container position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center g-5">
                        {/* Left Column: Text Content */}
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-right">
                            <div className="official-badge-wrapper mb-3">
                                <span className="glass-badge-pill">
                                    <span className="dot-indicator me-2"></span>
                                    NEIP FLAGSHIP INITIATIVE
                                </span>
                            </div>

                            <h1 className="display-4 fw-extra-bold text-white mb-3 tracking-tight">
                                National <span className="text-accent-gold">Startup Card</span>
                            </h1>

                            <div className="divider-sm mb-4 d-none d-lg-block"></div>

                            <p className="lead text-white opacity-90 mb-5 pe-lg-5">
                                Your official gateway to innovation, digital skills, and entrepreneurial success.
                                Empowering Pakistan’s youth through high-impact learning and startup support.
                            </p>

                            <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                                <Link to="/apply-startup-card" className="btn btn-govt-primary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold">
                                    Apply Now
                                    <i className="fas fa-id-card ms-2 small"></i>
                                </Link>
                                <a
                                    href="#benefits-section"
                                    onClick={scrollToBenefits}
                                    className="btn btn-white-secondary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold"
                                >
                                    Benefits
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Professional Card Display */}                        <div className="col-lg-5 text-center" data-aos="fade-left">
                            <div className="card-presentation-box">
                                <div className="glass-card-wrapper shadow-lg">
                                    <div className="shine-layer"></div>
                                    <img
                                        src="/images/Startup Card.png"
                                        alt="National Startup Card"
                                        className="img-fluid official-card-glass"
                                    />
                                    <div className="glass-overlay"></div>
                                </div>
                                <div className="mt-4 text-white-50 small">
                                    <i className="fas fa-check-circle text-accent-gold me-2"></i>
                                    National Startup Card
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Overview Section */}
            <section className="py-5" style={{ backgroundColor: "#ffffff" }}>
                <div className="container py-lg-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6" data-aos="fade-right">
                            <div className="p-4 p-md-5 rounded-4" style={{ background: `${primaryGreen}08`, borderLeft: `6px solid ${primaryGreen} ` }}>
                                <h2 className="fw-bold mb-4" style={{ color: "#000000" }}>Overview</h2>
                                <p className="text-dark fs-5 mb-4" style={{ color: "#000000" }}>
                                    The NEIP National Startup Card is a flagship facilitation initiative launched under the National E-Commerce & Incubation Program (NEIP).
                                </p>
                                <p className="text-dark mb-4" style={{ color: "#000000" }}>
                                    This initiative is designed to empower students, youth, startups, and aspiring entrepreneurs by providing skill-based training access, startup enablement, and national-level opportunities through a transparent, secure, and digitally managed system.
                                </p>
                                <p className="text-dark mb-0" style={{ color: "#000000" }}>
                                    The program focuses on transforming ideas into viable startups, enhancing employability, and accelerating Pakistan’s digital and entrepreneurial ecosystem.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6" data-aos="fade-left">
                            <h3 className="fw-bold mb-4" style={{ color: "#000000" }}>Key Benefits</h3>
                            <div className="row g-3">
                                {[
                                    { icon: "fa-rocket", text: "Business registration facilitation" },
                                    { icon: "fa-shopping-bag", text: "E-commerce store setup support" },
                                    { icon: "fa-bullhorn", text: "Marketing & branding assistance" },
                                    { icon: "fa-users", text: "Access to incubation & mentors" },
                                    { icon: "fa-tools", text: "Digital tools & resources" },
                                    { icon: "fa-award", text: "Priority access to NEIP services" },
                                    { icon: "fa-graduation-cap", text: "Discounted professional trainings" },
                                    { icon: "fa-user-tie", text: "Startup & freelancing guidance" }
                                ].map((item, idx) => (
                                    <div className="col-md-6" key={idx}>
                                        <div className="d-flex align-items-center p-3 rounded-3 border bg-white h-100">
                                            <i className={`fas ${item.icon} me-3`} style={{ color: primaryGreen }}></i>
                                            <span className="small fw-semibold text-dark" style={{ color: "#000000" }}>{item.text}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Counters Section like Hunarmand Punjab */}
            <CountersSection primaryGreen={primaryGreen} />

            {/* Benefits Section */}
            <section id="benefits-section" className="py-5 bg-white">
                <div className="container py-lg-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="fw-bold" style={{ color: "#000000" }}>Benefits of National Startup Card</h2>
                        <p className="text-dark" style={{ color: "#000000" }}>Designed to support Students, entrepreneurs and SMEs with digital, financial, and incubation benefits.</p>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: "IT Trainings", desc: "Advanced IT & Digital Skills Trainings", icon: "fa-laptop-code" },
                            { title: "Incubation", desc: "Incubation Center Opportunities", icon: "fa-building" },
                            { title: "Laptops", desc: "Laptop Facilitation Programs", icon: "fa-laptop" },
                            { title: "Funding", desc: "Startup Funding Opportunities", icon: "fa-hand-holding-usd" },
                            { title: "Financing", desc: "Education & Skill Financing Support", icon: "fa-calculator" },
                            { title: "Global Exposure", desc: "International Exposure & Learning Opportunities", icon: "fa-globe" }
                        ].map((item, idx) => (
                            <div className="col-md-4" key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
                                <div className="p-4 rounded-4 shadow-sm border h-100 transition-all hover-up bg-white">
                                    <i className={`fas ${item.icon} fa-2x mb-3`} style={{ color: primaryGreen }}></i>
                                    <h5 className="fw-bold" style={{ color: "#000000" }}>{item.title}</h5>
                                    <p className="text-dark small mb-0" style={{ color: "#000000" }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Coverage & Policy Grid */}
            <section className="py-5" style={{ backgroundColor: "#f9f9f9" }}>
                <div className="container py-lg-5">
                    <div className="row g-4">
                        <div className="col-lg-6" data-aos="fade-right">
                            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm h-100">
                                <h3 className="fw-bold mb-4" style={{ color: "#000000" }}>Coverage & Card Type</h3>
                                <ul className="list-unstyled">
                                    <li className="mb-3 d-flex align-items-baseline">
                                        <i className="fas fa-check text-success me-3"></i>
                                        <span>Access to NEIP Learning Management System (LMS)</span>
                                    </li>
                                    <li className="mb-3 d-flex align-items-baseline">
                                        <i className="fas fa-check text-success me-3"></i>
                                        <span>Advanced professional courses & learning materials</span>
                                    </li>
                                    <li className="mb-3 d-flex align-items-baseline">
                                        <i className="fas fa-check text-success me-3"></i>
                                        <span>Discount vouchers & partner offers</span>
                                    </li>
                                    <li className="mb-3 d-flex align-items-baseline">
                                        <i className="fas fa-check text-success me-3"></i>
                                        <span>Startup incubation & mentorship access</span>
                                    </li>
                                </ul>
                                <hr className="my-4" style={{ opacity: "0.1", borderColor: "#000000" }} />
                                <div className="d-flex gap-3 mt-4">
                                    <div className="p-3 rounded-3 border flex-fill text-center bg-light">
                                        <h6 className="fw-bold mb-1">Digital E-Card</h6>
                                        <small className="text-muted">Instant Access</small>
                                    </div>
                                    <div className="p-3 rounded-3 border flex-fill text-center bg-light">
                                        <h6 className="fw-bold mb-1">Physical Card</h6>
                                        <small className="text-muted">National Issued</small>
                                    </div>
                                </div>
                                <p className="mt-4 small text-muted"><b>Validity:</b> Course duration (up to 6 months per phase).</p>
                                <p className="small text-muted"><b>Fees:</b> Free of Cost (Card & SMS Alerts).</p>
                            </div>
                        </div>

                        <div className="col-lg-6" data-aos="fade-left">
                            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm h-100">
                                <h3 className="fw-bold mb-4" style={{ color: "#000000" }}>Key Conditions</h3>
                                <div className="alert alert-warning border-0 rounded-4 mb-4">
                                    <div className="d-flex">
                                        <i className="fas fa-exclamation-triangle me-3 mt-1"></i>
                                        <div className="small">
                                            <b>Performance Requirement:</b> Participants must maintain minimum 85% performance in evaluations to remain eligible.
                                        </div>
                                    </div>
                                </div>
                                <div className="alert alert-danger border-0 rounded-4 mb-0">
                                    <div className="d-flex">
                                        <i className="fas fa-shield-alt me-3 mt-1"></i>
                                        <div className="small">
                                            <b>Misuse Warning:</b> Any misuse (transferring/selling) results in immediate cancellation and blacklisting.
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h5 className="fw-bold mb-3" style={{ color: "#000000" }}>Eligibility</h5>
                                    <ul className="text-dark small" style={{ color: "#000000" }}>
                                        <li>Resident of Pakistan (15-40 years)</li>
                                        <li>Valid CNIC or B-Form</li>
                                        <li>Enrolled in NEIP training/incubation program</li>
                                        <li>Not holding a previous NEIP Startup Card</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Terms & Conditions Accordion */}
            <section className="py-5 bg-white">
                <div className="container py-lg-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <h3 className="fw-bold mb-4 text-center" style={{ color: "#000000" }}>Detailed Terms & Conditions</h3>
                            <div className="accordion border-0 shadow-sm rounded-4 overflow-hidden" id="termsAccordion">
                                {[
                                    { title: "1. Eligibility", content: "Only participants officially enrolled in NEIP-approved training, incubation, or startup programs are eligible to apply for the National Startup Card. Participants must secure at least 85% marks in evaluations to qualify for merit-based benefits." },
                                    { title: "2. Merit-Based Selection", content: "Issuance of additional benefits (laptops, solar support, e-bikes, international exposure, etc.) is strictly merit-based. Meeting minimum eligibility criteria does not guarantee selection for all benefits." },
                                    { title: "3. Course & Program Completion", content: "Participants must attend all required sessions, complete assignments/assessments, and appear in final evaluations. Failure to meet these requirements may result in disqualification." },
                                    { title: "4. Verification Process", content: "NEIP reserves the right to verify academic records, attendance, and performance scores. Any misrepresentation or academic misconduct will lead to immediate disqualification." },
                                    { title: "5. Distribution of Benefits", content: "Benefits are distributed in phases subject to availability and program funding. NEIP reserves the right to modify, replace, or discontinue any benefit without prior notice." },
                                    { title: "6. Non-Transferable", content: "The National Startup Card and all associated benefits are strictly non-transferable." }
                                ].map((term, idx) => (
                                    <div className="accordion-item border-0 border-bottom" key={idx}>
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${idx}`} style={{ color: "#000000" }}>
                                                {term.title}
                                            </button>
                                        </h2>
                                        <div id={`collapse${idx}`} className="accordion-collapse collapse" data-bs-parent="#termsAccordion">
                                            <div className="accordion-body text-dark small" style={{ color: "#000000" }}>
                                                {term.content}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Helpline Footer */}
                    <div className="mt-5 text-center" data-aos="fade-up">
                        <div className="p-4 rounded-4 d-inline-block shadow-sm bg-white border">
                            <div className="d-flex align-items-center gap-4 flex-wrap justify-content-center">
                                <div className="text-start">
                                    <small className="text-dark d-block" style={{ color: "#000000" }}>Helpline & Support</small>
                                    <span className="fw-bold">
                                        <a href="mailto:support@neip.pk" style={{ color: primaryGreen, textDecoration: "none" }}>support@neip.pk</a>
                                    </span>
                                </div>
                                <div className="vr d-none d-md-block"></div>
                                <div className="text-start">
                                    <small className="text-muted d-block">Timings</small>
                                    <span className="fw-bold text-dark">Mon – Fri (9 AM – 5 PM)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <StatCounter />

            <style jsx>{`
            /* Official Color Palette */
            :root {
                --govt-green: #225d0b;      /* Deep Official Green */
                --accent-gold: #C9A227;     /* Elegant Gold */
                --soft-white: #f8f9fa;
            }

            .startup-banner-official {
                background: #225d0b;
                min-height: 60vh;
                padding: 60px 0;
            }

            /* Subtle Geometric Pattern for Government sites */
            .govt-pattern-overlay {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                background-image: url("https://www.transparenttextures.com/patterns/cubes.png");
                opacity: 0.05;
                pointer-events: none;
            }

            .fw-extra-bold { font-weight: 800; }

            .text-accent-gold { color: var(--accent-gold); }
            
            .tracking-tight { letter-spacing: -0.025em; }

            .divider-sm {
                width: 80px;
                height: 4px;
                background: var(--accent-gold);
            }

            /* Badge Styling with Glassmorphism */
            .glass-badge-pill {
                display: inline-flex;
                align-items: center;
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                padding: 8px 20px;
                border-radius: 100px;
                color: #ffffff;
                font-size: 13px;
                font-weight: 600;
                letter-spacing: 1.5px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                text-transform: uppercase;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            }

            .dot-indicator {
                height: 10px;
                width: 10px;
                background-color: #28a745;
                border-radius: 50%;
                display: inline-block;
                animation: blink 2s infinite;
            }

            /* Button Styling - Clean & Modern */
            .btn-govt-primary {
                background: linear-gradient(135deg, #C9A227 0%, #D4AF37 100%);
                color: #000;
                border: none;
                letter-spacing: 0.5px;
                font-size: 1rem;
                font-weight: 700 !important;
                transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            }

            .btn-govt-primary:hover {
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
            }

            .btn-white-secondary:hover {
                background: #f8f9fa;
                transform: translateY(-3px);
                color: #144a14 !important;
                box-shadow: 0 8px 15px rgba(255, 255, 255, 0.3);
            }

            .official-card-glass {
                position: relative;
                z-index: 1;
                border-radius: 12px;
                width: 100%;
            }

            .glass-card-wrapper {
                position: relative;
                padding: 12px;
                background: rgba(255, 255, 255, 0.05);
                backdrop-filter: blur(15px) saturate(180%);
                border-radius: 24px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                overflow: hidden;
                box-shadow: 
                    0 20px 40px rgba(0, 0, 0, 0.4),
                    inset 0 0 0 1px rgba(255, 255, 255, 0.1);
                transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                transform-style: preserve-3d;
            }

            .glass-card-wrapper:hover {
                transform: translateY(-15px) rotateX(5deg) rotateY(-5deg);
                border-color: rgba(201, 162, 39, 0.6);
                box-shadow: 
                    0 30px 60px rgba(0, 0, 0, 0.5),
                    0 0 40px rgba(201, 162, 39, 0.2);
            }

            /* The Premium Shine Animation */
            .shine-layer {
                position: absolute;
                top: -50%;
                left: -150%;
                width: 200%;
                height: 200%;
                background: linear-gradient(
                    115deg,
                    transparent 0%,
                    rgba(255, 255, 255, 0) 40%,
                    rgba(255, 255, 255, 0.4) 50%,
                    rgba(255, 255, 255, 0) 60%,
                    transparent 100%
                );
                transform: rotate(-15deg);
                z-index: 2;
                animation: premium-shine 6s infinite ease-in-out;
                filter: blur(5px);
            }

            @keyframes premium-shine {
                0% { left: -150%; opacity: 0; }
                10% { opacity: 0.8; }
                40% { left: 100%; opacity: 0; }
                100% { left: 100%; opacity: 0; }
            }

            .glass-overlay {
                position: absolute;
                inset: 0;
                background: linear-gradient(
                    135deg, 
                    rgba(255,255,255,0.15) 0%, 
                    rgba(255,255,255,0) 50%, 
                    rgba(0,0,0,0.1) 100%
                );
                z-index: 3;
                pointer-events: none;
                border-radius: 20px;
            }

            /* Glowing Border Pulse */
            @keyframes pulse-border {
                0% { box-shadow: 0 0 20px rgba(255,255,255,0.05); }
                50% { box-shadow: 0 0 40px rgba(201, 162, 39, 0.15); }
                100% { box-shadow: 0 0 20px rgba(255,255,255,0.05); }
            }

            .glass-card-wrapper {
                animation: pulse-border 4s infinite ease-in-out;
            }

            /* Responsive Adjustments */
            @media (max-width: 991.98px) {
                .startup-banner-official {
                    padding: 60px 0;
                    text-align: center;
                }
                .display-4 { font-size: 2.5rem; }
            }

            @keyframes blink {
                0% { opacity: 1; }
                50% { opacity: 0.3; }
                100% { opacity: 1; }
            }

            .hover-up {
                transition: all 0.3s ease;
            }
            .hover-up:hover {
                transform: translateY(-10px);
                box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
                border-color: ${primaryGreen} !important;
            }
            .transition-all {
                transition: all 0.3s ease;
            }
`}</style>
        </div >
    );
};

const CountersSection = ({ primaryGreen }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="py-5" style={{ background: primaryGreen }} ref={ref}>
            <div className="container">
                <div className="row text-center text-white g-4">
                    <div className="col-md-3">
                        <i className="fas fa-user-graduate fa-2x mb-3 text-white"></i>
                        <h2 className="fw-bold mb-1 text-white">
                            {inView && <CountUp start={0} end={50000} duration={2.5} separator="," suffix="+" />}
                        </h2>
                        <p className="small mb-0 text-white">NEIP Students</p>
                    </div>
                    <div className="col-md-3">
                        <i className="fas fa-handshake fa-2x mb-3 text-white"></i>
                        <h2 className="fw-bold mb-1 text-white">
                            {inView && <CountUp start={0} end={25} duration={2.5} suffix="+" />}
                        </h2>
                        <p className="small mb-0 text-white">National & International Partnerships</p>
                    </div>
                    <div className="col-md-3">
                        <i className="fas fa-id-card fa-2x mb-3 text-white"></i>
                        <h2 className="fw-bold mb-1 text-white">
                            {inView && <CountUp start={0} end={25000} duration={2.5} separator="," suffix="+" />}
                        </h2>
                        <p className="small mb-0 text-white">National Startup Cards Issued</p>
                    </div>
                    <div className="col-md-3">
                        <i className="fas fa-chart-line fa-2x mb-3 text-white"></i>
                        <h2 className="fw-bold mb-1 text-white">
                            {inView && <CountUp start={0} end={15} duration={2.5} suffix="+" />}
                        </h2>
                        <p className="small mb-0 text-white">Startups Funded & Training Tracks</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NationalStartupCard;
