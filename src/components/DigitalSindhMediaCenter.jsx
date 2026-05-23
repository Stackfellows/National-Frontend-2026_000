import React, { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import TextReveal from "./TextReveal";

const DigitalSindhMediaCenter = () => {
  const { t } = useTranslation();
  const [selectedVideo, setSelectedVideo] = useState(0);
  const theatreRef = useRef(null);
  const scrollRef = useRef(null);

  const scrollGallery = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const videos = [
    {
      id: "NC4ExcWTkOE",
      date: "14 May 2026",
      category: "Strategic Update",
      title: "Digital Sindh Roadmap 2030: Transforming the Province",
      desc: "An official overview of the strategic vision to digitize governance and empower the youth of Sindh through advanced tech infrastructure.",
      thumbnail: `https://img.youtube.com/vi/NC4ExcWTkOE/maxresdefault.jpg`
    },
    {
      id: "Ss0cuzczCMM",
      date: "12 May 2026",
      category: "Innovation",
      title: "Launch of Sindh E-Governance Portal: Citizen-First Services",
      desc: "Revolutionizing public service delivery through a unified digital platform, ensuring transparency and efficiency across all districts.",
      thumbnail: `https://img.youtube.com/vi/Ss0cuzczCMM/maxresdefault.jpg`
    },
    {
      id: "9dgJMrVYouo",
      date: "10 May 2026",
      category: "Impact",
      title: "Youth Empowerment Initiative: 100k Scholarships Distributed",
      desc: "Highlighting the impact of the National Startup Card and scholarship programs in bridging the digital divide for rural youth.",
      thumbnail: `https://img.youtube.com/vi/9dgJMrVYouo/maxresdefault.jpg`
    },
    {
      id: "C1PEgg0x2iE",
      date: "08 May 2026",
      category: "Global Outreach",
      title: "Sindh Tech Summits: Connecting with International Markets",
      desc: "Establishing strategic partnerships with global tech giants to bring international opportunities to our local talent.",
      thumbnail: `https://img.youtube.com/vi/C1PEgg0x2iE/maxresdefault.jpg`
    },
    {
      id: "_3hRDF_FQqQ",
      date: "05 May 2026",
      category: "Infrastructure",
      title: "Expanding Broadband Connectivity to Tharparkar & Beyond",
      desc: "Modernizing the digital backbone of Sindh's remotest areas to ensure no one is left behind in the digital revolution.",
      thumbnail: `https://img.youtube.com/vi/_3hRDF_FQqQ/maxresdefault.jpg`
    },
    {
      id: "N5OYV3PkDXo",
      date: "01 May 2026",
      category: "Recognition",
      title: "Excellence in Digital Governance: Sindh Wins Regional Award",
      desc: "A testament to our commitment to excellence, transparency, and innovation in public service digitization.",
      thumbnail: `https://img.youtube.com/vi/N5OYV3PkDXo/maxresdefault.jpg`
    }
  ];

  const handleVideoSelect = (index) => {
    setSelectedVideo(index);
    if (theatreRef.current) {
      const top = theatreRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="sindh-media-hub position-relative border-top">
      {/* Decorative Elements */}
      <div className="mesh-gradient-bg"></div>
      <div className="sindh-pattern-overlay"></div>

      <div className="container py-5 py-lg-6 position-relative" style={{ zIndex: 10 }}>

        {/* Section Header */}
        <div className="row mb-5 align-items-center">
          <div className="col-lg-8" data-aos="fade-up">
            <div className="state-badge mb-3">
              <span className="dot"></span>
              Official Media Broadcast
            </div>
            <h2 className="media-hub-title mb-3">
              Digital Sindh <span className="text-accent">Media Center</span>
            </h2>
            <div className="impact-statement">
              <span className="impact-line"></span>
              <p className="m-0">Strategic Impact & Media Releases</p>
            </div>
          </div>
          <div className="col-lg-4 text-lg-end d-none d-lg-block" data-aos="fade-left">
            <Link to="/media" className="btn-archive">
              View All Releases <i className="fas fa-arrow-right-long ms-2"></i>
            </Link>
          </div>
        </div>

        {/* Featured Broadcast Theatre */}
        <div className="row g-4 mb-5" ref={theatreRef}>
          <div className="col-lg-8" data-aos="fade-right">
            <div className="broadcasting-theatre shadow-hover">
              <div className="theatre-top-bar">
                <div className="channel-info">
                  <img src="/logo.png" alt="Gov" className="mini-seal" />
                  <div className="live-tag">
                    <span className="live-pulse"></span> PREMIERED
                  </div>
                </div>
                <div className="video-quality">4K ULTRA HD</div>
              </div>
              <div className="video-player-container">
                <iframe
                  src={`https://www.youtube.com/embed/${videos[selectedVideo].id}?autoplay=0&rel=0&modestbranding=1&controls=1`}
                  title={videos[selectedVideo].title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              {/* High-fidelity control deck status footer */}
              <div className="theatre-status-indicators">
                <div className="indicator-item">
                  <span className="ind-dot green"></span>
                  <span className="ind-label">Signal Status:</span>
                  <span className="ind-value text-success">Encrypted (Secure)</span>
                </div>
                <div className="indicator-item">
                  <span className="ind-dot yellow"></span>
                  <span className="ind-label">Source:</span>
                  <span className="ind-value">DGPR Sindh Press Office</span>
                </div>
                <div className="indicator-item d-none d-md-flex">
                  <span className="ind-dot blue"></span>
                  <span className="ind-label">Feed type:</span>
                  <span className="ind-value">Official Dispatch</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4" data-aos="fade-left">
            <div className="meta-card-glass h-100 p-4 p-xl-5">
              <div className="meta-header">
                <span className="v-category">{videos[selectedVideo].category}</span>
                <span className="v-date">
                  <i className="far fa-calendar-alt me-2"></i>{videos[selectedVideo].date}
                </span>
              </div>
              <h3 className="v-title mt-4">{videos[selectedVideo].title}</h3>
              <p className="v-desc mt-3">{videos[selectedVideo].desc}</p>

              <div className="v-stats mt-4 mt-xl-5 border-top pt-4">
                <div className="stat-item">
                  <span className="label">Department</span>
                  <span className="value">Information & Archives</span>
                </div>
                <div className="stat-item">
                  <span className="label">Authority</span>
                  <span className="value">Director General Public Relations</span>
                </div>
                <div className="stat-item">
                  <span className="label">Release Code</span>
                  <span className="value">DS-MC-{selectedVideo + 102}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Classification</span>
                  <span className="value text-success-badge">Public Release</span>
                </div>
              </div>

              <div className="mt-auto pt-4 d-flex flex-column gap-3">
                <button className="btn-share w-100">
                  <i className="fas fa-share-nodes me-2"></i> Share Official Update
                </button>
                <button className="btn-download w-100">
                  <i className="far fa-file-pdf me-2"></i> Download Press Kit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Feed */}
        <div className="media-scroll-wrapper position-relative" data-aos="fade-up">
          <div className="scroll-controls d-none d-md-flex">
            <button className="nav-ctrl prev" onClick={() => scrollGallery('left')}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="nav-ctrl next" onClick={() => scrollGallery('right')}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>

          <div className="media-grid-container" ref={scrollRef}>
            {videos.map((video, index) => (
              <div
                key={index}
                className={`media-card-v3 ${selectedVideo === index ? 'is-active' : ''}`}
                onClick={() => handleVideoSelect(index)}
              >
                <div className="card-media-wrap">
                  <img src={video.thumbnail} alt={video.title} />
                  <div className="status-overlay">
                    <div className="play-btn-circle">
                      <i className="fas fa-play"></i>
                    </div>
                  </div>
                  <span className="badge-overlay">{video.category}</span>
                  <div className="card-index-overlay">{String(index + 1).padStart(2, '0')}</div>
                </div>
                <div className="card-text-wrap">
                  <span className="t-date"><i className="far fa-calendar-alt me-1"></i> {video.date}</span>
                  <h5 className="t-title mt-2">{video.title}</h5>
                  <div className="card-progress-bar">
                    <div className="progress-fill" style={{ width: selectedVideo === index ? '100%' : '0%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-5 d-lg-none">
          <Link to="/media" className="btn-archive w-100">
            View All Releases
          </Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .sindh-media-hub {
            background-color: #f8fafc;
            overflow: hidden;
            font-family: 'Inter', sans-serif;
            padding-bottom: 80px;
            position: relative;
        }

        .mesh-gradient-bg {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: 
              radial-gradient(at 100% 0%, rgba(2, 94, 52, 0.03) 0px, transparent 50%),
              radial-gradient(at 0% 100%, rgba(202, 164, 59, 0.02) 0px, transparent 50%);
            pointer-events: none;
        }

        .sindh-pattern-overlay {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background-image: radial-gradient(rgba(2, 94, 52, 0.12) 1px, transparent 1px);
            background-size: 24px 24px;
            opacity: 0.25;
            pointer-events: none;
        }

        .state-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: rgba(2, 94, 52, 0.05);
            border: 1px solid rgba(2, 94, 52, 0.15);
            padding: 8px 16px;
            border-radius: 100px;
            font-size: 11px;
            font-weight: 700;
            color: #025e34;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            box-shadow: 0 4px 12px rgba(2, 94, 52, 0.05);
        }

        .state-badge .dot {
            width: 8px; height: 8px; border-radius: 50%; background: #025e34;
            position: relative;
        }

        .state-badge .dot::after {
            content: '';
            position: absolute;
            top: -2px; left: -2px; right: -2px; bottom: -2px;
            border-radius: 50%;
            border: 2px solid #025e34;
            animation: pulse-dot 2s infinite ease-out;
        }
        
        @keyframes pulse-dot {
            0% { transform: scale(1); opacity: 1; }
            100% { transform: scale(2.5); opacity: 0; }
        }

        .media-hub-title {
            font-size: clamp(34px, 4.5vw, 50px);
            font-weight: 800;
            color: #0f172a;
            letter-spacing: -1.5px;
            line-height: 1.15;
            font-family: 'Outfit', 'Inter', sans-serif;
        }

        .media-hub-title .text-accent {
            color: #025e34;
            position: relative;
            z-index: 1;
        }

        .media-hub-title .text-accent::after {
            content: '';
            position: absolute;
            bottom: 4px; left: 0; width: 100%; height: 8px;
            background: rgba(202, 164, 59, 0.2);
            z-index: -1;
            border-radius: 4px;
        }

        .impact-statement {
            display: flex;
            align-items: center;
            gap: 15px;
            font-size: 16px;
            color: #475569;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1.5px;
        }

        .impact-line {
            width: 40px; height: 3px; background: linear-gradient(90deg, #025e34, #cca43b);
            border-radius: 2px;
        }

        .btn-archive {
            border: 1px solid rgba(2, 94, 52, 0.2);
            background: #ffffff;
            padding: 12px 28px;
            border-radius: 12px;
            color: #025e34;
            font-weight: 700;
            font-size: 14px;
            text-decoration: none;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            display: inline-flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
        }

        .btn-archive i {
            transition: transform 0.3s ease;
        }

        .btn-archive:hover {
            border-color: #025e34;
            background: #025e34;
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 12px 24px -8px rgba(2, 94, 52, 0.3);
        }

        .btn-archive:hover i {
            transform: translateX(4px);
        }

        /* Theatre */
        .broadcasting-theatre {
            background: #090d16;
            border-radius: 24px;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 30px 60px -12px rgba(15, 23, 42, 0.15);
            position: relative;
        }

        .broadcasting-theatre::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; height: 3px;
            background: linear-gradient(90deg, #025e34, #cca43b, #025e34);
            z-index: 10;
        }

        .theatre-top-bar {
            background: #0f172a;
            padding: 18px 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .channel-info { display: flex; align-items: center; gap: 15px; }
        .mini-seal { height: 26px; object-fit: contain; }
        .live-tag {
            font-size: 10px; font-weight: 800; color: #fff;
            background: rgba(2, 94, 52, 0.2); padding: 5px 12px;
            border-radius: 6px; display: flex; align-items: center; gap: 8px;
            letter-spacing: 1px;
            border: 1px solid rgba(2, 94, 52, 0.3);
        }
        .live-pulse {
            width: 8px; height: 8px; background: #10b981; border-radius: 50%;
            position: relative;
        }
        .live-pulse::after {
            content: '';
            position: absolute; top:-2px; left:-2px; right:-2px; bottom:-2px;
            border-radius: 50%; border: 2px solid #10b981;
            animation: pulse-dot 1.5s infinite ease-out;
        }

        .video-quality {
            font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.6);
            letter-spacing: 1px; background: rgba(255,255,255,0.05);
            padding: 4px 10px; border-radius: 4px;
            border: 1px solid rgba(255,255,255,0.08);
        }

        .video-player-container {
            position: relative; padding-bottom: 56.25%; height: 0;
            background: #000;
        }
        .video-player-container iframe {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        }

        .theatre-status-indicators {
            background: #0f172a;
            padding: 15px 25px;
            display: flex;
            gap: 24px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            font-family: 'Inter', sans-serif;
        }

        .indicator-item {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            font-weight: 600;
            color: #94a3b8;
        }

        .ind-dot {
            width: 6px; height: 6px; border-radius: 50%;
        }
        .ind-dot.green { background: #10b981; box-shadow: 0 0 8px #10b981; }
        .ind-dot.yellow { background: #cca43b; box-shadow: 0 0 8px #cca43b; }
        .ind-dot.blue { background: #3b82f6; box-shadow: 0 0 8px #3b82f6; }

        .ind-label {
            text-transform: uppercase;
            font-size: 10px;
            letter-spacing: 0.5px;
            color: #64748b;
        }

        .ind-value {
            color: #e2e8f0;
        }
        .ind-value.text-success {
            color: #34d399 !important;
        }

        /* Meta Card */
        .meta-card-glass {
            background: #ffffff;
            border: 1px solid rgba(2, 94, 52, 0.12);
            border-left: 4px solid #cca43b;
            border-radius: 24px;
            display: flex;
            flex-direction: column;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.02);
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
        }

        .meta-card-glass::after {
            content: '';
            position: absolute;
            top: -50%; right: -50%;
            width: 150px; height: 150px;
            background: radial-gradient(circle, rgba(2, 94, 52, 0.03) 0%, transparent 70%);
            pointer-events: none;
        }

        .media-header { display: flex; justify-content: space-between; align-items: center; }
        .v-category {
            background: rgba(2, 94, 52, 0.08); color: #025e34;
            padding: 5px 14px; border-radius: 8px; font-size: 11px; font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border: 1px solid rgba(2, 94, 52, 0.1);
        }
        .v-date { font-size: 13px; color: #64748b; font-weight: 600; display: inline-flex; align-items: center; }
        .v-title {
            font-size: clamp(20px, 2.5vw, 24px);
            font-weight: 800;
            color: #0f172a;
            line-height: 1.35;
            letter-spacing: -0.5px;
            font-family: 'Outfit', 'Inter', sans-serif;
        }
        .v-desc { font-size: 15px; color: #475569; line-height: 1.65; }

        .v-stats {
            border-color: rgba(2, 94, 52, 0.08) !important;
        }

        .stat-item {
            display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;
        }
        .stat-item .label { font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .stat-item .value { font-size: 12px; color: #0f172a; font-weight: 700; }
        .text-success-badge {
            color: #025e34 !important;
            background: rgba(2, 94, 52, 0.08);
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 10px !important;
            font-weight: 800 !important;
            text-transform: uppercase;
        }

        .btn-share {
            background: #025e34;
            color: #ffffff;
            border: none;
            padding: 14px 20px;
            border-radius: 12px;
            font-weight: 700;
            font-size: 14px;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            box-shadow: 0 4px 12px rgba(2, 94, 52, 0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: 1px solid transparent;
        }
        .btn-share:hover {
            background: #0f172a;
            color: #ffffff;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
        }

        .btn-download {
            background: #ffffff;
            color: #025e34;
            border: 1px solid rgba(2, 94, 52, 0.2);
            padding: 14px 20px;
            border-radius: 12px;
            font-weight: 700;
            font-size: 14px;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .btn-download:hover {
            background: rgba(2, 94, 52, 0.02);
            border-color: #025e34;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        /* Media Grid */
        .media-scroll-wrapper {
            padding: 30px 0 10px;
            position: relative;
        }

        .media-grid-container {
            display: flex;
            gap: 28px;
            overflow-x: auto;
            scroll-behavior: smooth;
            padding: 15px 5px 30px;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }
        .media-grid-container::-webkit-scrollbar { display: none; }

        .media-card-v3 {
            min-width: 330px;
            background: #ffffff;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            border: 1px solid rgba(2, 94, 52, 0.1);
            overflow: hidden;
            flex-shrink: 0;
            position: relative;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.02);
        }

        .media-card-v3:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(2, 94, 52, 0.08);
            border-color: rgba(2, 94, 52, 0.2);
        }

        .media-card-v3.is-active {
            border-color: #025e34;
            background: rgba(2, 94, 52, 0.02);
            box-shadow: 0 15px 30px rgba(2, 94, 52, 0.05);
        }

        .card-media-wrap {
            position: relative;
            height: 185px;
            overflow: hidden;
            background: #090d16;
        }
        
        .card-media-wrap::after {
            content: '';
            position: absolute;
            bottom: 0; left: 0; width: 100%; height: 50%;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
            z-index: 1;
        }

        .card-media-wrap img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .media-card-v3:hover .card-media-wrap img {
            transform: scale(1.08);
        }

        .status-overlay {
            position: absolute; top:0; left:0; width:100%; height:100%;
            background: rgba(2, 94, 52, 0.2); display: flex; align-items: center;
            justify-content: center; opacity: 0; transition: all 0.3s ease;
            z-index: 2;
        }
        .media-card-v3:hover .status-overlay { opacity: 1; }

        .play-btn-circle {
            width: 54px; height: 54px; background: #ffffff; border-radius: 50%;
            display: flex; align-items: center; justify-content: center; color: #025e34;
            font-size: 16px; box-shadow: 0 10px 25px rgba(2, 94, 52, 0.3);
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .media-card-v3:hover .play-btn-circle {
            transform: scale(1.1);
        }

        .badge-overlay {
            position: absolute; top: 15px; left: 15px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(4px);
            color: #025e34; padding: 4px 10px; border-radius: 6px;
            font-size: 9px; font-weight: 800; text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            z-index: 3;
            border: 1px solid rgba(2, 94, 52, 0.1);
        }

        .card-index-overlay {
            position: absolute;
            bottom: 12px;
            right: 15px;
            font-size: 28px;
            font-weight: 800;
            color: rgba(255, 255, 255, 0.4);
            font-family: 'Outfit', sans-serif;
            letter-spacing: -0.5px;
            z-index: 3;
        }

        .card-text-wrap {
            padding: 22px;
            position: relative;
        }
        
        .t-date {
            font-size: 11px;
            font-weight: 700;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            display: inline-flex;
            align-items: center;
        }
        
        .t-title {
            font-size: 16px; font-weight: 700; color: #0f172a;
            line-height: 1.45; margin: 8px 0 12px 0;
            font-family: 'Inter', sans-serif;
            display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
            height: 46px;
            transition: color 0.3s ease;
        }
        
        .media-card-v3:hover .t-title {
            color: #025e34;
        }

        .card-progress-bar {
            width: 100%;
            height: 3px;
            background: rgba(2, 94, 52, 0.05);
            border-radius: 2px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #025e34, #cca43b);
            transition: width 0.4s ease;
        }

        .scroll-controls {
            position: absolute; top: -85px; right: 0; gap: 12px;
        }

        .nav-ctrl {
            width: 46px; height: 46px; border-radius: 12px;
            background: #ffffff; border: 1px solid rgba(2, 94, 52, 0.15); color: #025e34;
            display: flex; align-items: center; justify-content: center;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); cursor: pointer;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
        }

        .nav-ctrl:hover {
            background: #025e34;
            color: #ffffff;
            border-color: #025e34;
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -8px rgba(2, 94, 52, 0.25);
        }
        
        .nav-ctrl:active {
            transform: translateY(0);
        }

        @media (max-width: 991px) {
            .media-hub-title { font-size: 32px; }
            .v-title { font-size: 20px; }
            .media-card-v3 { min-width: 280px; }
            .scroll-controls { display: none !important; }
        }

        @media (max-width: 576px) {
            .card-media-wrap { height: 160px; }
            .meta-card-glass { padding: 25px !important; }
        }
      `}} />
    </section>
  );
};

export default DigitalSindhMediaCenter;



