import React from "react";

const Notificationbar = () => {
  const notifications = [
    "Important Announcement: Admissions Open!",
    "Applications Are Closing Soon",
    "Endorsed By Ministry of School & Higher Education",
    "Laptop Opportunities",
    "Startup Card Opportunities",
    "National & Global Internship Opportunities",
    "25+ Hands on Practical Courses",
  ];

  // Colors from Login component
  const primaryGreen = "#225d0b"; // Deep official green
  const accentGreen = "#225d0b"; // Vibrant action green

  const displayNotifications = [...notifications, ...notifications];

  return (
    <div className="notification-bar-container">
      <div className="scrolling-wrapper">
        <div className="marquee-content">
          {displayNotifications.map((text, index) => (
            <span key={index} className="marquee-text">
              {text}
              <span className="separator">★</span>
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .notification-bar-container {
          background-color: ${primaryGreen};
          width: 100%;
          padding: 8px 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          border-bottom: 2px solid #fbbf24;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: relative;
          z-index: 1000;
        }

        .scrolling-wrapper {
          width: 100%;
          overflow: hidden;
        }

        .marquee-content {
          display: flex;
          white-space: nowrap;
          animation: marquee-animation 25s linear infinite;
        }

        .marquee-text {
          font-size: 14px;
          font-weight: 600;
          padding: 0 40px;
          font-family: "Inter", "Poppins", sans-serif;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          text-transform: uppercase;
          
          /* Clean White/Silver Shine Effect */
          background: linear-gradient(
            90deg, 
            #ffffff 0%, 
            #e2e8f0 25%, 
            #ffffff 50%, 
            #e2e8f0 75%, 
            #ffffff 100%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: shine 4s linear infinite;
        }

        @keyframes shine {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        .separator {
          margin-left: 40px;
          color: #ffffff;
          font-weight: 700;
          font-size: 16px;
          opacity: 0.6;
        }

        @keyframes marquee-animation {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }


        @media (max-width: 768px) {
          .marquee-text {
            font-size: 12px;
            padding: 0 15px;
          }
          .notification-bar-container {
            padding: 2px 0;
          }
        }

        @media (max-width: 480px) {
          .marquee-text {
            font-size: 11px;
            padding: 0 10px;
            letter-spacing: 0.5px;
          }
          .separator {
            margin-left: 10px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default Notificationbar;
