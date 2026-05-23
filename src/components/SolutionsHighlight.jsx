import React from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const SolutionsHighlight = () => {
    const navigate = useNavigate();
    const primaryGreen = "#225d0b";
    const accentGold = "#C9A227";

    const solutions = [
        {
            title: "National Startup Card",
            subtitle: "Innovation & National Startup Card",
            icon: "fa-id-card-clip",
            details: [
                { label: "Overview", text: "The definitive identity for Pakistani startups recognized by national authorities." },
                { label: "Benefits", text: "National Startup Card certification, tax exemptions, and access to National Startup Card startup funds." },
                { label: "Instructions", text: "Register via portal, submit business docs, and undergo National Startup Card verification." }
            ],
            link: "/startup-card",
            btnText: "Apply Now",
            color: primaryGreen,
            applyPopup: true
        },
        {
            title: "B2B Solutions",
            subtitle: "Industrial Tech Partnerships",
            icon: "fa-handshake",
            details: [
                { label: "Industry Reach", text: "Connecting domestic tech talent with global corporate demand and industrial giants." },
                { label: "Partnerships", text: "Structured B2B matchmaking with international trade councils and tech hubs." },
                { label: "Startup Program", text: "Eligible for National Startup Card for industrial tax benefits and R&D support." }
            ],
            link: "/b2b",
            btnText: "B2B Portal",
            color: "#1a1a1a"
        },
        {
            title: "B2C Solutions",
            subtitle: "Direct Individual Success",
            icon: "fa-users-gear",
            details: [
                { label: "Direct Service", text: "Empowering individuals to launch global brands and reach customers directly." },
                { label: "Independence", text: "Financial freedom through verified e-commerce and freelance expertise." },
                { label: "Enablement", text: "Eligible for specialized digital skills training and global brand scaling." }
            ],
            link: "/b2c",
            btnText: "B2C Portal",
            color: "#475569"
        }
    ];

    const handleAction = (item) => {
        if (item.applyPopup) {
            window.dispatchEvent(new CustomEvent("show-scholarship-modal"));
        } else {
            navigate(item.link);
        }
    };

    const handleSecondaryAction = (item) => {
        if (item.secondaryAction && item.secondaryAction.type === "popup") {
            window.dispatchEvent(new CustomEvent("show-scholarship-modal"));
        }
    };

    return (
        <section className="solutions-highlight-section py-5" style={{ background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)" }}>
            {/* Subtle Grid Pattern Overlay */}
            <div className="grid-overlay"></div>

            <div className="container py-lg-4 position-relative" style={{ zIndex: 1 }}>
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-8" data-aos="fade-up">
                        <span className="badge-pill mb-3">NEIP Strategic Framework</span>
                        <h2 className="display-6 fw-bold mb-4" style={{ color: "#1a1a1a" }}>
                            Powering Success Through <span style={{ color: primaryGreen }}>Strategic Solutions</span>
                        </h2>
                        <div className="section-divider mx-auto"></div>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    {solutions.map((item, index) => (
                        <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
                            <div className="solution-card h-100 shadow-sm border-0">
                                <div className="card-top-accent" style={{ backgroundColor: item.color }}></div>
                                <div className="card-content">
                                    <div className="icon-box mb-4" style={{ color: item.color, background: item.color + '10' }}>
                                        <i className={`fa-solid ${item.icon}`}></i>
                                    </div>

                                    <h4 className="fw-bold mb-1" style={{ color: "#1a1a1a", fontSize: "1.1rem" }}>{item.title}</h4>
                                    <p className="subtitle mb-4" style={{ color: item.color }}>{item.subtitle}</p>

                                    <div className="details-list mb-4">
                                        {item.details.map((detail, dIdx) => (
                                            <div key={dIdx} className="detail-item mb-3">
                                                <span className="detail-label">{detail.label}</span>
                                                <p className="detail-text text-muted small s-0">{detail.text}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="actions-wrapper">
                                        <button
                                            className="btn-action w-100 mb-2"
                                            onClick={() => handleAction(item)}
                                            style={{ borderColor: item.color, color: "#fff", background: item.color }}
                                        >
                                            {item.btnText} <i className="fa-solid fa-arrow-right-long ms-2"></i>
                                        </button>

                                        {item.secondaryAction && (
                                            <button
                                                className="btn-secondary-action w-100"
                                                onClick={() => handleSecondaryAction(item)}
                                                style={{ color: item.color, border: `1px dashed ${item.color}` }}
                                            >
                                                <i className="fa-solid fa-id-card me-2"></i> {item.secondaryAction.text}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .solutions-highlight-section {
                    position: relative;
                    overflow: hidden;
                }

                .grid-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
                    background-size: 30px 30px;
                    opacity: 0.2;
                    pointer-events: none;
                }

                .badge-pill {
                    display: inline-block;
                    padding: 8px 18px;
                    background: #f1f5f9;
                    color: #475569;
                    border-radius: 50px;
                    font-weight: 700;
                    font-size: 11px;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                    border: 1px solid #e2e8f0;
                }

                .section-divider {
                    width: 60px;
                    height: 4px;
                    background: ${accentGold};
                    border-radius: 10px;
                }

                .solution-card {
                    background: #ffffff;
                    border-radius: 20px;
                    overflow: hidden;
                    border: 1px solid #f1f1f1;
                    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                    position: relative;
                }

                .solution-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 30px 60px rgba(0,0,0,0.08) !important;
                    border-color: #e2e8f0;
                }

                .card-top-accent {
                    height: 4px;
                    width: 100%;
                }

                .card-content {
                    padding: 40px 30px;
                    display: flex;
                    flex-direction: column;
                    height: calc(100% - 4px);
                }

                .icon-box {
                    width: 65px;
                    height: 65px;
                    border-radius: 16px;
                    background: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    border: 1px solid #f1f1f1;
                }

                .subtitle {
                    font-size: 13px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .detail-item {
                    border-left: 2px solid #f1f1f1;
                    padding-left: 15px;
                }

                .detail-label {
                    display: block;
                    font-weight: 700;
                    font-size: 12px;
                    color: #1a1a1a;
                    margin-bottom: 3px;
                }

                .detail-text {
                    line-height: 1.5;
                }

                .btn-action {
                    background: transparent;
                    border: 1px solid;
                    padding: clamp(10px, 1.2vw, 12px) clamp(14px, 2vw, 20px);
                    border-radius: 10px;
                    font-weight: 700;
                    font-size: clamp(12px, 1.3vw, 14px);
                    transition: all 0.3s ease;
                    min-height: 44px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    white-space: nowrap;
                    width: 100%;
                }

                .btn-action:hover {
                    opacity: 0.9;
                    transform: translateY(-2px);
                }

                .btn-secondary-action {
                    background: transparent;
                    padding: 8px 15px;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 11px;
                    transition: all 0.3s ease;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .btn-secondary-action:hover {
                    background: rgba(0,0,0,0.02);
                }

                .actions-wrapper {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    margin-top: auto;
                }

                @media (max-width: 991px) {
                    .card-content { padding: 28px 20px; }
                    .solutions-highlight-section { padding: 50px 0; }
                }

                @media (max-width: 768px) {
                    .solutions-highlight-section { padding: 40px 0; }
                    .card-content { padding: 24px 18px; }
                    .badge-pill { font-size: 10px; padding: 6px 14px; }
                    .btn-action { padding: 11px; font-size: 13px; min-height: 44px; }
                    .icon-box { width: 56px; height: 56px; font-size: 20px; }
                }

                @media (max-width: 576px) {
                    .solutions-highlight-section { padding: 32px 0; }
                    .card-content { padding: 20px 15px; }
                    .section-divider { width: 48px; }
                    .detail-text { font-size: 12px; }
                    .detail-label { font-size: 11px; }
                }

                @media (max-width: 480px) {
                    .icon-box { width: 50px; height: 50px; border-radius: 12px; }
                    .card-content { padding: 18px 13px; }
                }
            `}</style>
        </section>
    );
};

export default SolutionsHighlight;
