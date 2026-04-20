import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero = () => {
  const heroVideos = [
    { id: 1, src: "/images/hero-video01.mp4" },
    { id: 2, src: "/images/hero-video.mp4" },
    { id: 3, src: "/images/hero-vedeo02.mp4" },
  ];

  return (
    <section className="hero-wrapper">
      <div className="w-100 p-0">
        <div className="hero-container">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="hero-swiper"
          >
            {heroVideos.map((video) => (
              <SwiperSlide key={video.id}>
                <div className="video-inner">
                  <video autoPlay loop muted playsInline className="hero-video">
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="video-overlay"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </div>

      <style jsx>{`
        .hero-wrapper {
          background-color: #0f172a;
        }

        .hero-container {
          position: relative;
          overflow: hidden;
          width: 100%;
          height: 90vh;
          min-height: 550px;
        }

        :global(.hero-swiper) {
          height: 100%;
          width: 100%;
        }

        .video-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .hero-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .video-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(
            to right,
            rgba(15, 23, 42, 0.8) 0%,
            rgba(15, 23, 42, 0.4) 50%,
            transparent 100%
          );
          pointer-events: none;
        }


        /* Pagination bullets styling */
        :global(.swiper-pagination-bullet) {
          background: #ffffff !important;
          opacity: 0.3;
          height: 4px !important;
          width: 30px !important;
          border-radius: 2px !important;
          transition: all 0.3s ease !important;
        }

        :global(.swiper-pagination-bullet-active) {
          background: var(--accent-color) !important;
          width: 60px !important;
          opacity: 1;
        }

        .text-gold {
          color: var(--accent-color);
        }

        @media (max-width: 991px) {
          .hero-container { height: 80vh; }
        }
        @media (max-width: 768px) {
          .hero-container { 
            height: auto !important;
            aspect-ratio: 16 / 9;
            min-height: auto !important;
          }
          :global(.hero-swiper),
          :global(.swiper-slide) {
            height: 100% !important;
          }
          .video-overlay {
            background: rgba(15, 23, 42, 0.6);
          }
        }

        @media (max-width: 480px) {
          .hero-container { 
            aspect-ratio: 16 / 9;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
