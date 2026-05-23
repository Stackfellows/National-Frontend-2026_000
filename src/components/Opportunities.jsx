import React, { useState } from "react";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";

const Opportunities = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const cardData = [
    {
      title: "National Startup Card",
      icon: "fas fa-id-card",
      link: "/apply-startup-card",
    },
    {
      title: "Incubation",
      icon: "fas fa-rocket",
      link: "/apply-now",
    },
    {
      title: "NEIP Trainings",
      icon: "fas fa-user-graduate",
      link: "/courses",
    },
    {
      title: "Startup Wallets",
      icon: "fas fa-wallet",
      link: "/apply-startup-card",
    },
  ];

  // Automatic cycling logic
  React.useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setHoverIndex((prevIndex) =>
          prevIndex === null || prevIndex === cardData.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, cardData.length]);

  const themeAccent = "#C9A227";

  const cardStyle = (isHovered) => ({
    position: "relative",
    background: isHovered ? "transparent" : "rgba(255,255,255,0.7)",
    borderRadius: "18px",
    height: "220px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    transition: "all 0.4s ease",
    border: isHovered
      ? "1.5px solid rgba(201,162,39,0.5)"
      : "1.5px solid rgba(2,94,52,0.1)",
    boxShadow: isHovered
      ? "0 24px 50px rgba(0,0,0,0.35)"
      : "0 4px 20px rgba(0,0,0,0.2)",
    cursor: "pointer",
    textAlign: "center",
    margin: "0 auto",
    width: "100%",
    maxWidth: "260px",
    backdropFilter: "blur(10px)",
  });

  const overlayStyle = (isHovered) => ({
    position: "absolute",
    top: isHovered ? "0" : "100%",
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(135deg, #025e34 0%, #014a28 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    zIndex: 3,
  });

  const buttonStyle = {
    background: themeAccent,
    color: "white",
    border: "none",
    padding: "10px 24px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    marginTop: "15px",
    cursor: "pointer",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  return (
    <section style={{
      background: "linear-gradient(160deg, #f1f8f4 0%, #e2f1e8 50%, #d4eadd 100%)",
      position: "relative",
      overflow: "hidden",
      padding: "90px 0",
    }}>
      {/* Radial Glow — Top Left */}
      <div style={{
        position: "absolute", top: "-15%", left: "-10%",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(2, 94, 52, 0.25) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* Radial Glow — Bottom Right */}
      <div style={{
        position: "absolute", bottom: "-15%", right: "-10%",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(201, 162, 39, 0.08) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* Subtle dot grid overlay */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        pointerEvents: "none", zIndex: 0,
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="row justify-content-center">
          <div className="col-12 text-center mb-5">
            {/* Gold pill badge */}
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(201,162,39,0.12)",
              color: themeAccent,
              border: "1px solid rgba(201,162,39,0.25)",
              fontWeight: "700",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "2px",
              padding: "8px 18px",
              borderRadius: "100px",
              marginBottom: "20px",
            }}>
              <span style={{
                width: "6px", height: "6px", borderRadius: "50%",
                background: themeAccent,
                display: "inline-block",
                animation: "ncs-pulse 2s infinite",
              }} />
              NCS Program Opportunities
            </span>

            <h2 className="fw-bold mt-2" style={{
              fontSize: "2.5rem",
              color: "#025e34",
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}>
              <TextReveal text="NCS - National Startup Card Benefits" />
            </h2>

            <p className="ncs-subtitle mx-auto mt-3">
              The National Startup Card is a facilitation initiative designed to
              provide structured support, recognition, and access to NEIP
              Trainings &amp; Startup Fundings.
            </p>
          </div>

          {cardData.map((item, index) => {
            const isHovered = hoverIndex === index;
            return (
              <div
                className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 mb-4"
                key={index}
              >
                <div
                  style={cardStyle(isHovered)}
                  onMouseEnter={() => {
                    setHoverIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  onMouseLeave={() => {
                    setHoverIndex(null);
                    setIsAutoPlaying(true);
                  }}
                >
                  {/* Default State Content */}
                  <div style={{
                    zIndex: 2,
                    opacity: isHovered ? 0 : 1,
                    transform: isHovered ? "translateY(-15px)" : "translateY(0)",
                    transition: "0.4s",
                    width: "100%",
                    padding: "10px",
                  }}>
                    <div style={{
                      width: "70px", height: "70px",
                      background: "rgba(2, 94, 52, 0.25)",
                      border: "1px solid rgba(2, 94, 52, 0.4)",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 15px",
                    }}>
                      <i className={`${item.icon}`} style={{
                        fontSize: "1.8rem",
                        color: "#025e34",
                      }} />
                    </div>
                    <h5 style={{
                      fontWeight: "700",
                      color: "#0f172a",
                      fontSize: "1rem",
                      margin: 0,
                    }}>
                      {item.title}
                    </h5>
                  </div>

                  {/* Hover Overlay */}
                  <div style={overlayStyle(isHovered)}>
                    <i className={`${item.icon} mb-2`} style={{
                      fontSize: "2rem", color: "#6ee7b7",
                    }} />
                    <h5 style={{
                      color: "white", fontWeight: "600",
                      margin: 0, fontSize: "1.1rem",
                    }}>
                      {item.title}
                    </h5>
                    <Link to={item.link} style={{ textDecoration: "none" }}>
                      <button style={buttonStyle}>Apply Now</button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes ncs-pulse {
          0%, 100% { transform: scale(0.8); opacity: 0.6; }
          50%       { transform: scale(1.3); opacity: 1; }
        }

        .ncs-subtitle {
          max-width: 680px;
          color: #475569 !important;
          font-size: 1.05rem;
          line-height: 1.7;
        }
      `}</style>
    </section>
  );
};

export default Opportunities;
