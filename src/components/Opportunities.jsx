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
      }, 3000); // Cycle every 3 seconds
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, cardData.length]);

  // Matched Theme Colors
  const themePrimary = "#225d0b"; // Official Primary Green
  const themeAccent = "#C9A227"; // Vibrant Gold Accent
  const themeLight = "#ffffff";

  const cardStyle = (isHovered) => ({
    position: "relative",
    background: "#ffffff",
    borderRadius: "20px", // Cut edges for modern look
    height: "220px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    transition: "all 0.4s ease",
    border: "none", // Sharp borders cut kar diye hain
    boxShadow: isHovered
      ? "0 20px 40px rgba(10, 77, 10, 0.15)"
      : "0 5px 20px rgba(0,0,0,0.05)",
    cursor: "pointer",
    textAlign: "center",
    margin: "0 auto",
    width: "100%",
    maxWidth: "260px",
  });

  const overlayStyle = (isHovered) => ({
    position: "absolute",
    top: isHovered ? "0" : "100%",
    left: 0,
    width: "100%",
    height: "100%",
    background: themePrimary, // Pure deep green overlay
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
    <div className="container" style={{ padding: "80px 15px" }}>
      <div className="row justify-content-center">
        <div className="col-12 text-center mb-5">
          <span
            style={{
              color: themeAccent,
              fontWeight: "600",
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            NCS PROGRAM OPPORTUNITIES
          </span>
          <h2
            className="fw-semibold mt-2"
            style={{ fontSize: "32px", color: "#000000", textShadow: "none" }}
          >
            <TextReveal text="NCS - National Startup Card Benefits" />
          </h2>
          <p
            className="mx-auto mt-3"
            style={{
              maxWidth: "700px",
              color: "#000000",
              fontSize: "16px",
              lineHeight: "1.6",
            }}
          >
            The National Startup Card is a facilitation initiative designed to
            provide structured support, recognition, and access to NEIP
            Trainings & Startup Fundings.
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
                {/* Main Content */}
                <div
                  style={{
                    zIndex: 2,
                    opacity: isHovered ? 0 : 1,
                    transform: isHovered
                      ? "translateY(-15px)"
                      : "translateY(0)",
                    transition: "0.4s",
                    width: "100%",
                    padding: "10px"
                  }}
                >
                  <div
                    style={{
                      width: "70px",
                      height: "70px",
                      background: themeLight,
                      borderRadius: "15px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 15px",
                    }}
                  >
                    <i
                      className={`${item.icon}`}
                      style={{
                        fontSize: "1.8rem",
                        color: themePrimary,
                      }}
                    ></i>
                  </div>
                  <h5
                    style={{
                      fontWeight: "700",
                      color: "#000000", // Clean Black text
                      fontSize: "1rem",
                      margin: 0,
                    }}
                  >
                    {item.title}
                  </h5>
                </div>

                {/* Hover Overlay */}
                <div style={overlayStyle(isHovered)}>
                  <i
                    className={`${item.icon} text-white mb-2`}
                    style={{ fontSize: "2rem" }}
                  ></i>
                  <h5
                    style={{
                      color: "white",
                      fontWeight: "600",
                      margin: 0,
                      fontSize: "1.1rem",
                    }}
                  >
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
  );
};

export default Opportunities;
