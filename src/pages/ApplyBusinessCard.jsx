import React, { useEffect } from "react";
import Logo from "../assets/logo.png";
import AOS from "aos";
import "aos/dist/aos.css";
import NationalCardForm from "../components/NationalCardForm";

const ApplyBusinessCard = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const primaryGreen = "#225d0b";
    const lightBg = "#f1f5f9";

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
            {/* Premium Hero Section */}
            <div
                className="text-white py-5 mb-5 shadow-lg"
                style={{
                    background: `linear-gradient(135deg, ${primaryGreen} 0%, #0c1e45 100%)`,
                    position: "relative",
                    overflow: "hidden",
                    borderBottom: "5px solid #C9A227"
                }}
            >
                <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
                    opacity: 0.1, pointerEvents: "none"
                }}></div>

                <div className="container position-relative py-5" style={{ zIndex: 1 }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-right">
                            <h1 className="display-4 fw-bold mb-3 text-white" style={{ letterSpacing: "-0.05em" }}>
                                National Startup Card <span style={{ color: "#C9A227" }}>for Business</span>
                            </h1>
                            <p className="lead mb-0 fs-4 text-white" style={{ maxWidth: "600px" }}>
                                Strategic empowerment for local entrepreneurs. Scale your business with official recognition, funding opportunities, and national-level incubation support.
                            </p>
                        </div>
                        <div className="col-lg-5 text-center d-none d-lg-block" data-aos="zoom-in">
                            <div className="position-relative">
                                <img
                                    src="/images/ApplyCard.jpeg"
                                    alt="Business Card"
                                    className="img-fluid rounded-4 shadow-lg border border-white border-4"
                                    style={{ transform: "rotate(2deg)" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mb-5 pb-5">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {/* Shared Form Component */}
                        <NationalCardForm />
                    </div>
                </div>
            </div>
            <style jsx>{`
                @media (max-width: 768px) {
                    .display-4 { font-size: 2.5rem; }
                    .card-body { padding: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
};

export default ApplyBusinessCard;
