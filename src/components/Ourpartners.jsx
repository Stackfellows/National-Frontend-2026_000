import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const OurPartners = () => {
  const primaryGreen = "#225d0b"; // National Startup Card Primary Green

  const settings = {
    dots: false,
    infinite: true,
    slidesToScroll: 1,
    autoplay: false,
    speed: 6000,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: false,
    slidesToShow: 5,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const partners = [
    {
      name: "Bank of Punjab",
      logo: "https://youthparliament.pk/wp-content/uploads/2022/07/bop111.png",
    },
    {
      name: "Lenovo",
      logo: "https://crystalpng.com/wp-content/uploads/2025/05/lenovo-logo.png",
    },
    { name: "Electric Bike", logo: "/images/Icon-1.png" },
    {
      name: "National Startup Card of Punjab",
      logo: "https://seeklogo.com/images/G/government-of-punjab-logo-DD4D1CC9C4-seeklogo.com.png",
    },
    {
      name: "Taleem Finance",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL0TQwO2v6lvKYL3d7qvmHD6yKA8gUn14-Uw&s",
    },
    {
      name: "Taleem Abroad",
      logo: "https://www.shutterstock.com/image-vector/study-abroad-vector-logo-design-600nw-1711891945.jpg",
    },
    {
      name: "EC-Council",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNdTeSH02aH9-eUut6MYCnwtGlI6kCnNDarQ&s",
    },
    {
      name: "Udemy",
      logo: "https://logowik.com/content/uploads/images/udemy-new-20212512.jpg",
    },
    {
      name: "Coursera",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo3pl_zOXCdfxx2ksowu1H39fbyBpFMdo7Dw&s",
    },
    {
      name: "Meta",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMtdzKPDmF4BYfI0WCuTY416jnhZiJeAK-rg&s",
    },
    {
      name: "Fiverr",
      logo: "https://logowik.com/content/uploads/images/fiverr-new3326.jpg",
    },
    {
      name: "Microsoft",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0LnDYBaUFCBj2hvQqKZkCwjCZZFXalvd3OA&s",
    },
  ];

  return (
    <div className="national-startup-card-partners-section">
      <div className="container">
        {/* Professional Header - Matching your theme */}
        <div className="section-header-clean text-center mb-5">
          <div className="official-tag-mini">Institutional Collaboration</div>
          <h2 className="govt-main-title">Our Supporting Partners</h2>
          <div className="title-underline"></div>
        </div>

        <Slider {...settings} className="partners-slider-custom">
          {partners.map((partner, index) => (
            <div key={index} className="partner-slide-item">
              <div className="official-partner-card">
                <div className="logo-container">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="partner-logo-img"
                  />
                </div>
                <div className="partner-label">
                  <span>{partner.name}</span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <style jsx>{`
        .national-startup-card-partners-section {
          background: linear-gradient(135deg, #f4fbf7 0%, #ffffff 50%, #eaf5ee 100%);
          padding: 120px 0 100px; /* Increased top padding for better spacing */
          margin-top: 40px; /* Added margin for extra separation */
          font-family: "Segoe UI", Roboto, Arial, sans-serif;
          overflow: hidden;
          position: relative;
          z-index: 1;
        }

        .national-startup-card-partners-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: -150%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.9),
            transparent
          );
          transform: skewX(-25deg);
          animation: shine-sweep 6s infinite ease-in-out;
          z-index: -1;
        }

        @keyframes shine-sweep {
          0% { left: -150%; }
          20% { left: 200%; }
          100% { left: 200%; }
        }

        .official-tag-mini {
          font-size: 12px;
          font-weight: 600;
          color: ${primaryGreen};
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 10px;
        }

        .govt-main-title {
          font-weight: 600;
          font-size: clamp(24px, 4vw, 36px);
          color: #1a1a1a;
          margin: 0;
        }

        .title-underline {
          width: 60px;
          height: 3px;
          background: ${primaryGreen};
          margin: 15px auto 0;
          border-radius: 10px;
        }

        /* Card Styling */
        .partner-slide-item {
          padding: 15px;
        }

        .official-partner-card {
          background: #ffffff;
          border: 1px solid #f0f0f0;
          border-radius: 8px;
          height: clamp(120px, 15vw, 160px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          padding: 10px;
        }

        .official-partner-card:hover {
          border-color: ${primaryGreen};
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
          transform: translateY(-5px);
        }

        .logo-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .partner-logo-img {
          max-width: 85%;
          max-height: 65px;
          object-fit: contain;
          filter: grayscale(100%);
          opacity: 0.7;
          transition: 0.4s ease;
        }

        .official-partner-card:hover .partner-logo-img {
          filter: grayscale(0%);
          opacity: 1;
        }

        .partner-label {
          width: 100%;
          text-align: center;
          padding-top: 10px;
          border-top: 1px solid #f8f9fa;
        }

        .partner-label span {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
        }

        /* Slider Dots Styling */
        :global(.slick-dots) {
          bottom: -40px;
        }

        :global(.slick-dots li button:before) {
          font-size: 10px;
          color: ${primaryGreen} !important;
          opacity: 0.2;
        }

        :global(.slick-dots li.slick-active button:before) {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .govt-partners-section {
            padding: 45px 0 85px;
          }
          .official-partner-card {
            height: 130px;
          }
        }

        @media (max-width: 576px) {
          .govt-partners-section {
            padding: 36px 0 55px;
          }
          .partner-logo-img {
            max-height: 50px;
          }
          .official-partner-card {
            height: 110px;
          }
        }
      `}</style>
    </div>
  );
};

export default OurPartners;
