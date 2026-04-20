import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";

const DigitalPunjab = () => {
  const [selectedVideo, setSelectedVideo] = useState(0);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const videos = [
    {
      id: "NC4ExcWTkOE",
      title: "Digital Frontier: Advanced Web Systems",
      desc: "Architecting the future of Pakistan's digital infrastructure through advanced web tracks.",
      date: "Nov 15, 2024",
      tag: "EXECUTIVE TRACK",
    },
    {
      id: "Ss0cuzczCMM",
      title: "Cyber Security & National Defense",
      desc: "Securing the digital borders and fundamental data assets of the youth.",
      date: "Oct 10, 2024",
      tag: "SECURITY MODULE",
    },
    {
      id: "9dgJMrVYouo",
      title: "Cloud Computing Enterprise",
      desc: "Scalable architecture for provincial data management and cloud services.",
      date: "Sep 05, 2024",
      upcoming: true,
      tag: "CLOUD MODULE",
    },
    {
      id: "C1PEgg0x2iE",
      title: "Strategic Digital Marketing",
      desc: "Leveraging global markets to boost the local IT economy.",
      date: "Aug 20, 2024",
      tag: "MARKETING MODULE",
    },
    {
      id: "MwaXTW0_jc8",
      title: "Visual Communication Masterclass",
      desc: "Graphic designing for high-impact government and private sectors.",
      date: "July 15, 2024",
      tag: "DESIGN MODULE",
    },
  ];

  return (
    <div className="gov-video-section py-5">
      <div className="tech-pattern"></div>

      <div className="container px-3 position-relative" style={{ zIndex: 5 }}>
        {/* Header Section */}
        <div className="row mb-5 align-items-end">
          <div className="col-lg-7" data-aos="fade-up">
            <div className="d-flex align-items-center gap-3 mb-3">
              <span className="live-status-badge">
                <span className="pulse-dot"></span>
                OFFICIAL KNOWLEDGE HUB
              </span>
            </div>
            <h2 className="official-section-title mb-0 text-dark">
              Strategic <span className="text-gold">Training Media</span>
            </h2>
          </div>
          <div className="col-lg-5 text-lg-end" data-aos="fade-up">
            <p className="official-subtitle mb-0">
              Access high-definition training modules and professional workshops designed by national experts.
            </p>
          </div>
        </div>

        {/* 1. MAIN THEATER SECTION */}
        <div className="main-broadcast-theater mb-5" data-aos="zoom-in">
          <div className="theater-frame">
            <div className="video-viewport">
              <iframe
                src={`https://www.youtube.com/embed/${videos[selectedVideo].id}?autoplay=0&rel=0&showinfo=0`}
                title="Main Video"
                allowFullScreen
              ></iframe>
              <div className="official-watermark">
                <i className="fa-solid fa-shield-halved me-2"></i>
                NATIONAL BROADCAST
              </div>
            </div>
            <div className="theater-details p-4 p-md-5 bg-white">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="premium-tag px-3 py-1">{videos[selectedVideo].tag}</span>
                <span className="text-muted small fw-bold">Released: {videos[selectedVideo].date}</span>
              </div>
              <h3 className="fw-bold text-dark mb-3">{videos[selectedVideo].title}</h3>
              <p className="text-muted mb-0 lead fs-6">{videos[selectedVideo].desc}</p>
            </div>
          </div>
        </div>

        {/* 2. SLIDER SECTION */}
        <div className="slider-header-official mb-4 d-flex align-items-center gap-3" data-aos="fade-up">
          <h5 className="mb-0 fw-bold text-uppercase text-gold" style={{ letterSpacing: '2px', fontSize: '14px' }}>Explore Modules</h5>
          <div className="flex-grow-1 header-line"></div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={15}
          navigation={!isMobile}
          breakpoints={{
            320: { slidesPerView: 3.2, spaceBetween: 6 },
            576: { slidesPerView: 3.2, spaceBetween: 10 },
            992: { slidesPerView: 3.2, spaceBetween: 20 },
            1200: { slidesPerView: 4, spaceBetween: 25 },
          }}
          className="gov-swiper pb-4"
        >
          {videos.map((video, index) => (
            <SwiperSlide key={index}>
              <div
                className={`gov-video-card ${selectedVideo === index ? "active" : ""}`}
                onClick={() => setSelectedVideo(index)}
              >
                <div className="thumbnail-box">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    alt={video.title}
                  />
                  <div className="card-overlay">
                    {video.upcoming ? (
                      <span className="badge-upcoming">COMING SOON</span>
                    ) : (
                      <div className="play-circle">
                        <i className="fa-solid fa-play"></i>
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-meta p-4 p-md-4">
                  <span className="tag-mini mb-2 d-inline-block">{video.tag}</span>
                  <h6 className="small-title mb-0">{video.title}</h6>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx>{`
        .gov-video-section {
          background: #f8fafc;
          position: relative;
          overflow: hidden;
        }

        .tech-pattern {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background-image: 
            radial-gradient(var(--primary-color) 0.5px, transparent 0.5px),
            radial-gradient(var(--accent-color) 0.5px, transparent 0.5px);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
          opacity: 0.03;
        }

        .official-section-title {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 900;
        }

        .text-gold {
          color: var(--accent-color);
        }

        .live-status-badge {
          font-size: 11px;
          font-weight: 800;
          color: white;
          background: var(--primary-color);
          padding: 8px 16px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          letter-spacing: 1px;
        }

        .pulse-dot {
          width: 8px; height: 8px;
          background: var(--accent-color);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(212, 175, 55, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
        }

        .main-broadcast-theater {
          background: white;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 40px 80px -20px rgba(0,0,0,0.1);
          border: 1px solid #f1f5f9;
        }

        .theater-frame {
          display: flex;
          flex-direction: column;
        }

        .video-viewport {
          position: relative;
          padding-bottom: 56.25%;
          background: #000;
        }

        .video-viewport iframe {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          border: none;
        }

        .official-watermark {
          position: absolute;
          top: 30px; left: 30px;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          color: white;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 800;
          border: 1px solid rgba(255,255,255,0.1);
          z-index: 10;
        }

        .premium-tag {
          background: var(--primary-color);
          color: white;
          font-size: 10px;
          font-weight: 800;
          border-radius: 4px;
        }

        .gov-video-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #f1f5f9;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          cursor: pointer;
        }

        .gov-video-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-color);
          box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        }

        .gov-video-card.active {
          border-color: var(--primary-color);
          background: rgba(2, 110, 60, 0.02);
          box-shadow: 0 0 0 4px rgba(2, 110, 60, 0.05);
        }

        .thumbnail-box {
          position: relative;
          aspect-ratio: 16/9;
          overflow: hidden;
        }

        .thumbnail-box img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .gov-video-card:hover .thumbnail-box img {
          transform: scale(1.1);
        }

        .play-circle {
          width: 45px; height: 45px;
          background: var(--accent-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 3px solid white;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .tag-mini {
          font-size: 9px;
          font-weight: 800;
          color: var(--primary-color);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .small-title {
          font-size: 14px;
          color: #0f172a;
          line-height: 1.4;
        }

        .header-line {
          height: 1px;
          background: linear-gradient(to right, #e2e8f0, transparent);
        }

        @media (min-width: 992px) {
          .theater-frame {
            flex-direction: row;
          }
          .video-viewport {
            flex: 0 0 65%;
            padding-bottom: 36.5%;
          }
          .theater-details {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .official-section-title { font-size: 28px; }
          .main-broadcast-theater { border-radius: 20px; }
          .official-watermark { top: 15px; left: 15px; }

          /* Mobile Optimizations - Ultra Compact V2 */
          .card-meta {
            padding: 6px !important;
          }
          .small-title {
            font-size: 9px !important;
            line-height: 1.2;
          }
          .tag-mini {
            font-size: 6px !important;
            margin-bottom: 2px !important;
            letter-spacing: 0.5px;
          }
          .play-circle {
            width: 24px !important;
            height: 24px !important;
            border-width: 1.5px !important;
          }
          .play-circle i {
            font-size: 8px;
          }
        }
      `}</style>
    </div>
  );
};

export default DigitalPunjab;
