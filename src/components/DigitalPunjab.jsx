import React, { useState } from "react";
import "./DigitalPunjab.css";

const DigitalPunjab = () => {
  const [selectedVideo, setSelectedVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const videos = [
    {
      id: "NC4ExcWTkOE",
      category: "MILESTONE",
      categoryColor: "#0f766e",
      title: "NEIP Milestone 2026: A New Era of Technical Education",
      thumbnail: `https://img.youtube.com/vi/NC4ExcWTkOE/maxresdefault.jpg`
    },
    {
      id: "Ss0cuzczCMM",
      category: "INNOVATION",
      categoryColor: "#059669",
      title: "Digital Excellence Initiative: Strategic Portal Launch",
      thumbnail: `https://img.youtube.com/vi/Ss0cuzczCMM/maxresdefault.jpg`
    },
    {
      id: "9dgJMrVYouo",
      category: "GOVERNANCE",
      categoryColor: "#0369a1",
      title: "Youth Empowerment: Strategic Vision for Digital Growth",
      thumbnail: `https://img.youtube.com/vi/9dgJMrVYouo/maxresdefault.jpg`
    },
    {
      id: "C1PEgg0x2iE",
      category: "TRAINING",
      categoryColor: "#0e7490",
      title: "IT Skill Development: Expanding High-End Courses",
      thumbnail: `https://img.youtube.com/vi/C1PEgg0x2iE/maxresdefault.jpg`
    },
    {
      id: "_3hRDF_FQqQ",
      category: "PARTNERSHIP",
      categoryColor: "#1d4ed8",
      title: "International Strategic Partnership: Accelerating Tech",
      thumbnail: `https://img.youtube.com/vi/_3hRDF_FQqQ/maxresdefault.jpg`
    },
    {
      id: "N5OYV3PkDXo",
      category: "GOVERNANCE",
      categoryColor: "#0369a1",
      title: "E-Governance Transformation: Modernizing Services in Punjab",
      thumbnail: `https://img.youtube.com/vi/N5OYV3PkDXo/maxresdefault.jpg`
    }
  ];

  const handleVideoSelect = (index) => {
    setSelectedVideo(index);
    setIsPlaying(false);
  };

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  const activeVideo = videos[selectedVideo];

  return (
    <section className="digital-punjab-media-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Section Header */}
        <div className="media-header-container mb-8">
          <div className="media-header-left">
            <span className="media-vertical-bar"></span>
            <h2 className="media-title">Media Releases</h2>
          </div>
          <div className="media-header-line"></div>
          <div className="media-header-right">
            <h3 className="media-subtitle">Digital Punjab Media Center</h3>
          </div>
        </div>

        {/* Media Center Card */}
        <div className="media-center-card">

          {/* Left Column: Video Player */}
          <div className="media-player-pane">
            <div className="media-player-wrapper">
              {!isPlaying ? (
                <div className="video-preview-container" onClick={handlePlayClick}>
                  <img src={activeVideo.thumbnail} alt={activeVideo.title} className="video-preview-img" />
                  <div className="video-overlay"></div>
                  <div className="custom-play-btn">
                    <i className="fas fa-play"></i>
                  </div>
                </div>
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1&controls=1`}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="active-iframe"
                ></iframe>
              )}
            </div>
            {/* White info bar below the video */}
            <div className="media-player-info">
              <span
                className="media-info-category"
                style={{ color: activeVideo.categoryColor, backgroundColor: `${activeVideo.categoryColor}15` }}
              >
                {activeVideo.category}
              </span>
              <h3 className="media-info-title">{activeVideo.title}</h3>
            </div>
          </div>

          {/* Right Column: Playlist */}
          <div className="media-playlist-pane">
            <div className="playlist-header">
              <span className="playlist-title">NEXT EPISODES</span>
              <span className="playlist-count">{videos.length} Videos</span>
            </div>

            <div className="playlist-scroll-container">
              {videos.map((video, index) => {
                const isActive = selectedVideo === index;
                return (
                  <div
                    key={index}
                    className={`playlist-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleVideoSelect(index)}
                  >
                    <div className="playlist-item-left">
                      <div className="playlist-thumb-box">
                        <img src={video.thumbnail} alt={video.title} className="playlist-thumb-img" />
                        <div className="playlist-thumb-icon-bar">
                          {isActive ? (
                            <i className="fas fa-volume-up active-icon"></i>
                          ) : (
                            <i className="fas fa-play inactive-icon"></i>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="playlist-item-right">
                      <span className="playlist-item-category" style={{ color: video.categoryColor }}>
                        {video.category}
                      </span>
                      <h4 className="playlist-item-title">{video.title}</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DigitalPunjab;
