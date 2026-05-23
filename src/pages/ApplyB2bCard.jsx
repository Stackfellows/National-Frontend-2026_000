import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import GlobalSolutionForm from "../components/GlobalSolutionForm";

const ApplyB2bCard = () => {
    const primaryGreen = "#0a4d0a"; // NEIP Brand Green

    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;
        setOffset({ x, y });
    };

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="official-portal-wrapper">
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
                                <span style={{ color: primaryGreen }}>B2B Application</span>
                            </h1>
                            <p className="official-lead-text pe-lg-5 mb-0" style={{ color: "#000000" }}>
                                Submit your application to join the NEIP B2B Global Solutions platform. Get ready to scale your business operations, access skilled talent, and connect with international markets.
                            </p>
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

            <section className="py-5" style={{ background: "#f8f9fa" }}>
                <div className="container" style={{ marginTop: "-80px", position: "relative", zIndex: 10 }}>
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <GlobalSolutionForm type="B2B" />
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
                .official-portal-wrapper { font-family: 'Inter', sans-serif; }
                .about-hero-wrapper { position: relative; padding: 80px 0 120px; overflow: hidden; display: flex; align-items: center; }
                .hero-diagonal-bg { position: absolute; top: 0; right: 0; width: 45%; height: 100%; clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%); z-index: 1; }
                .hero-shape { position: absolute; width: 300px; height: 300px; border-radius: 50%; top: -100px; right: -100px; z-index: 2; }
                .official-badge-hero { display: inline-flex; align-items: center; gap: 12px; background: #ffffff; padding: 6px 14px; border-radius: 2px; font-size: 11px; letter-spacing: 2px; border: 1px solid #edf2f7; font-weight: 600; }
                .dot-pulse { width: 8px; height: 8px; border-radius: 50%; animation: pulse 2s infinite; }
                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
                .official-display-title { font-size: clamp(32px, 5vw, 56px); font-weight: 700; color: #1e293b; line-height: 1.1; }
                .official-lead-text { font-size: 18px; color: #475569; line-height: 1.8; }
                .hero-frame-clean { position: relative; background: white; padding: 20px; border-radius: 20px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1); }
                .portal-tag { position: absolute; bottom: 20px; left: -20px; color: white; padding: 12px 24px; border-radius: 12px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); }
                .tag-head { display: block; font-weight: 700; font-size: 14px; letter-spacing: 1px; }
            `}</style>
        </div>
    );
};

export default ApplyB2bCard;
