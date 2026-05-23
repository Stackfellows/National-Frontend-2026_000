import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AntigravityBackground from "../components/AntigravityBackground";
import { Link } from "react-router-dom";
import StatCounter from "../components/StatsCounter";

const StudentStartupCard = () => {
    const primaryGreen = "#225d0b"; // Vibrant NEIP Green
    const accentOrange = "#f39c12"; // Energetic Student color

    useEffect(() => {
        AOS.init({
            duration: 800,
            offset: 100,
            once: true,
        });
    }, []);

    const scrollToBenefits = (e) => {
        e.preventDefault();
        const element = document.getElementById("student-benefits");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div style={{ backgroundColor: "#ffffff", fontFamily: "'Inter', sans-serif" }}>
            {/* Student Hero Section */}
            <div className="student-hero position-relative overflow-hidden py-5 d-flex align-items-center">
                <div className="blobs-container">
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                </div>
                {/* Antigravity Particles */}
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, opacity: 0.4 }}>
                    <AntigravityBackground />
                </div>
                <div className="container position-relative" style={{ zIndex: 2 }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-up">
                            <div className="mb-3">
                                <span className="student-badge">
                                    <i className="fas fa-graduation-cap me-2"></i>
                                    SKILLS • SCHOLARSHIPS • SUCCESS
                                </span>
                            </div>
                            <h1 className="display-4 fw-bold text-white mb-3">
                                National <span className="text-highlight">Startup Card</span>
                                <br /><small className="fs-2 text-white-50">for Students</small>
                            </h1>
                            <p className="lead text-white mb-5 opacity-90 fs-4">
                                Empowering the next generation of Pakistan's digital leaders.
                                Unlock exclusive access to premium IT trainings, laptop facilitation, and financial support.
                            </p>
                            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                                <Link to="/apply-startup-card/student" className="btn btn-primary-gradient px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold">
                                    Apply Now
                                    <i className="fas fa-user-graduate ms-2 small"></i>
                                </Link>
                                <a href="#benefits" onClick={scrollToBenefits} className="btn btn-white-secondary px-4 py-2 rounded-pill shadow-sm d-flex align-items-center justify-content-center fw-bold">
                                    Benefits
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-5 text-center" data-aos="zoom-out">
                            <div className="student-card-visual">
                                <div className="card-floating-animation">
                                    <img src="/images/Startup Card.png" alt="Student Startup Card" className="img-fluid rounded-4 shadow-2xl" />
                                    <div className="sparkles-layer"></div>
                                </div>
                                <div className="mt-4 text-white-50 small">
                                    <i className="fas fa-check-circle text-highlight me-2"></i>
                                    National Startup Card for Students
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Financial Support and Scholarship section */}
            <section className="py-5" id="benefits">
                <div className="container py-lg-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-lg-8" data-aos="fade-up">
                            <h2 className="fw-bold mb-4">Financial Support for Learners</h2>
                            <p className="text-muted fs-5">
                                We believe in removing financial barriers. The National Startup Card offers a comprehensive
                                support system for students across Pakistan.
                            </p>
                        </div>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: "Scholarship Support", icon: "fa-award", desc: "Merit-based scholarships for high-performing students in IT & Business tracks." },
                            { title: "Laptop Facilitation", icon: "fa-laptop", desc: "Discounts and easy installments for cutting-edge technology for learning." },
                            { title: "Course Discounts", icon: "fa-book-open", desc: "Up to 100% discount on advanced professional training and certifications." },
                            { title: "Skill Financing", icon: "fa-calculator", desc: "Access to education loans and interest-free financing for career growth." }
                        ].map((box, i) => (
                            <div className="col-md-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                                <div className="p-4 bg-white rounded-4 shadow-sm h-100 hover-lift transition-all border">
                                    <div className="icon-circle mb-3 bg-light text-primary-vibrant fs-3 d-flex align-items-center justify-content-center mx-auto" style={{ width: "60px", height: "60px", borderRadius: "50%" }}>
                                        <i className={`fas ${box.icon}`}></i>
                                    </div>
                                    <h5 className="fw-bold mb-2 text-center">{box.title}</h5>
                                    <p className="text-muted small mb-0 text-center">{box.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Learning ecosystem section */}
            <section id="student-benefits" className="py-5 bg-light-green">
                <div className="container py-lg-5">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6" data-aos="fade-right">
                            <img src="/images/Startup Card.png" alt="Student Benefits" className="img-fluid rounded-4 shadow-lg rotate-left" />
                        </div>
                        <div className="col-lg-6" data-aos="fade-left">
                            <h6 className="text-highlight fw-bold mb-3 uppercase-spacing">Student Learning Ecosystem</h6>
                            <h2 className="fw-bold mb-4">Everything You Need to Succeed</h2>
                            <ul className="list-unstyled custom-list">
                                {[
                                    "Access to NEIP Premium LMS Portal",
                                    "International Mentorship & Guidance",
                                    "Internship Placement Assistance",
                                    "Soft Skills & Communication Training",
                                    "Freelancing Career Path Roadmap",
                                    "Project-Based Learning Assignments"
                                ].map((item, i) => (
                                    <li key={i} className="mb-3 d-flex align-items-center">
                                        <i className="fas fa-check-circle text-primary-vibrant me-3 fs-5"></i>
                                        <span className="fs-6 font-weight-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/courses" className="btn btn-primary-vibrant btn-lg px-4 py-2 mt-4 rounded-2 shadow-sm">
                                All Courses
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact for students */}
            <section className="py-5 bg-white border-top border-bottom">
                <div className="container">
                    <div className="row text-center g-4">
                        <div className="col-md-3">
                            <h2 className="text-primary-vibrant fw-bold mb-1">50,000+</h2>
                            <p className="text-muted small">Active Students</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="text-primary-vibrant fw-bold mb-1">1,000+</h2>
                            <p className="text-muted small">Scholarships Awarded</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="text-primary-vibrant fw-bold mb-1">20,000+</h2>
                            <p className="text-muted small">Certificates Issued</p>
                        </div>
                        <div className="col-md-3">
                            <h2 className="text-primary-vibrant fw-bold mb-1">10,000+</h2>
                            <p className="text-muted small">Jobs Facilitated</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Pre-selection */}
            <section className="py-5 bg-white">
                <div className="container py-lg-5">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-10">
                            <h3 className="fw-bold text-center mb-5">Student FAQs</h3>
                            <div className="accordion border-0 shadow-sm rounded-4 overflow-hidden" id="studentAccordion">
                                {[
                                    { q: "How can I apply for the National Startup Card?", a: "Students can apply through the official NEIP portal by providing their CNIC/B-Form and verification details." },
                                    { q: "What is the eligibility criteria for students?", a: "Any student aged between 15-40 years with a passion for learning digital skills is eligible to apply." },
                                    { q: "Are the laptop discounts applicable to everyone?", a: "Laptop facilitation is merit-based. Students who perform exceptionally in their respective courses are prioritized." },
                                    { q: "How long is the card valid?", a: "The student card is typically valid for the duration of the enrolled course tracks, up to 6 months per phase." }
                                ].map((item, i) => (
                                    <div className="accordion-item border-0 border-bottom" key={i}>
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target={`#collapseS${i}`}>
                                                {item.q}
                                            </button>
                                        </h2>
                                        <div id={`collapseS${i}`} className="accordion-collapse collapse" data-bs-parent="#studentAccordion">
                                            <div className="accordion-body text-muted">
                                                {item.a}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <StatCounter />

            <style jsx>{`
                .student-hero {
                    background: ${primaryGreen};
                    min-height: 60vh;
                    padding: 60px 0;
                    position: relative;
                }
                .blobs-container {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                }
                .blob {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(80px);
                    opacity: 0.2;
                }
                .blob-1 {
                    width: 400px; height: 400px;
                    background: #f39c12;
                    top: -100px; left: -100px;
                    animation: float-blobs 20s infinite alternate;
                }
                .blob-2 {
                    width: 300px; height: 300px;
                    background: #27ae60;
                    bottom: -50px; right: 50px;
                    animation: float-blobs 15s infinite alternate-reverse;
                }
                @keyframes float-blobs {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(100px) translateX(100px); }
                }
                .student-badge {
                    display: inline-block;
                    padding: 8px 24px;
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 100px;
                    color: white;
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: 2px;
                }
                .text-highlight { color: ${accentOrange}; }
                .btn-primary-gradient {
                    background: linear-gradient(135deg, #C9A227 0%, #D4AF37 100%);
                    color: #000;
                    border: none;
                    letter-spacing: 0.5px;
                    font-size: 1rem;
                    font-weight: 700 !important;
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                    text-transform: uppercase;
                }
                .btn-primary-gradient:hover {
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
                .card-floating-animation {
                    animation: card-float 6s infinite ease-in-out;
                }
                @keyframes card-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                .hover-lift:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
                    border-color: ${accentOrange} !important;
                }
                .bg-light-green { background: #f0f7ef; }
                .text-primary-vibrant { color: ${primaryGreen}; }
                .btn-primary-vibrant {
                    background-color: #1a5d1a;
                    color: white;
                    border: none;
                    font-weight: 600;
                    transition: all 0.3s ease;
                }
                .btn-primary-vibrant:hover {
                    background-color: #144a14;
                    color: white;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                }
                .uppercase-spacing { letter-spacing: 2px; text-transform: uppercase; }
                .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
                .rotate-left { transform: rotate(-5deg); }
                .transition-all { transition: all 0.3s ease; }
            `}</style>
        </div>
    );
};

export default StudentStartupCard;
