import React, { useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import AOS from "aos";
import "aos/dist/aos.css";
import AntigravityBackground from "../components/AntigravityBackground";

const FAQs = () => {
  // Brand Color
  const themePrimary = "#225d0b";

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const faqData = [
    {
      q: "1. What is NEIP?",
      a: "NEIP (National E-Commerce & Incubation Program) is a national-level initiative aimed at empowering youth, startups, and businesses through skill-based training, e-commerce education, and structured incubation support to promote entrepreneurship and digital economic growth in Pakistan.",
    },
    {
      q: "2. Who can apply for NEIP programs?",
      a: (
        <>
          Anyone who:
          <ul className="mt-2">
            <li>Is a resident of Pakistan</li>
            <li>No Age Limit is Required</li>
            <li>Has a valid CNIC or B-Form</li>
            <li>Meets the basic education criteria of the selected course</li>
            <li>Freelancers and professionals</li>
            <li>Aspiring entrepreneurs and startups</li>
            <li>Small and medium enterprises (SMEs)</li>
            <li>Students and fresh graduates</li>
            <li>Individuals seeking digital and e-commerce skills</li>
          </ul>
        </>
      ),
    },
    {
      q: "3. Are NEIP training free?",
      a: "All the Trainings under National Ecommerce & Incubation Program - NEIP are completely free of cost. Only processing charges will be paid by the candidate.",
    },
    {
      q: "4. Will I receive a certificate after completing a course?",
      a: "After successful completion, you'll get an e-certification by NEIP which will be verifiable online on NEIP Website. Furthermore, you'll be able to join our Internships based on your performance & other benefits under the National Startup Card after completing any course.",
    },
    {
      q: "5. What is the NEIP National Startup Card?",
      a: "The NEIP National Startup Card is a flagship facilitation initiative that enables eligible students and entrepreneurs to access NEIP training resources, incubation support, and selected national and international opportunities, subject to eligibility and program terms.",
    },
    {
      q: "6. Is there any fee for the National Startup Card?",
      a: "The National Startup Card is issued free of cost, unless explicitly stated otherwise for specific services or programs.",
    },
    {
      q: "7. How can I apply for NEIP programs?",
      a: (
        <span>
          You can apply online through the official website:{" "}
          <a
            href="https://www.neip.pk"
            target="_blank"
            rel="noreferrer"
            style={{ color: themePrimary, fontWeight: "500" }}
          >
            www.neip.pk
          </a>
          . Click on the Apply button and complete the registration form.
        </span>
      ),
    },
    {
      q: "8. How do I get access to the LMS?",
      a: "After successful registration and verification, eligible participants receive LMS access via email or SMS within the defined onboarding period.",
    },
    {
      q: "9. What if I do not receive LMS access?",
      a: (
        <span>
          If LMS access is not provided within 30 working days after program
          start and successful enrollment, you may contact the Support Team or
          Email us:{" "}
          <a
            href="mailto:lms@neip.pk"
            style={{ color: themePrimary, fontWeight: "500" }}
          >
            lms@neip.pk
          </a>
        </span>
      ),
    },
    {
      q: "10. Does NEIP provide job placement?",
      a: (
        <>
          NEIP focuses on skills development, entrepreneurship, and incubation.
          While job placement is not guaranteed, participants may receive access
          to:
          <ul className="mt-2">
            <li>Freelancing opportunities</li>
            <li>Internships</li>
            <li>Startup and project-based work</li>
            <li>Industry exposure</li>
          </ul>
        </>
      ),
    },
    {
      q: "11. How will I know if my application is approved?",
      a: (
        <>
          Approved trainees will be notified via:
          <ul className="mt-2">
            <li>SMS or email</li>
            <li>Direct call from the center or finance department</li>
            <li>Verification of Processing Fee</li>
          </ul>
        </>
      ),
    },
    {
      q: "13. Can international participants apply for NEIP?",
      a: "Yes, NEIP allows international participation, subject to program-specific eligibility criteria.",
    },
    {
      q: "14. Is the NEIP National Startup Card transferable?",
      a: "No. The National Startup Card is non-transferable and can only be used by the approved cardholder.",
    },
    {
      q: "15. How can I contact NEIP for support?",
      a: (
        <ul className="list-unstyled">
          <li>
            <strong>📧 Email:</strong>{" "}
            <a
              href="mailto:support@neip.pk"
              style={{ color: themePrimary, fontWeight: "500" }}
            >
              support@neip.pk
            </a>
          </li>
          <li>
            <strong>📞 Helpline:</strong>{" "}
            <a
              href="tel:03111133053"
              style={{ color: themePrimary, fontWeight: "500" }}
            >
              0311-1133053
            </a>
          </li>
          <li>
            <strong>🌐 Website:</strong>{" "}
            <a
              href="https://www.neip.pk"
              target="_blank"
              rel="noreferrer"
              style={{ color: themePrimary, fontWeight: "500" }}
            >
              www.neip.pk
            </a>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <div className="custom-hero-section">
        <div className="shape-blob"></div>
        <div className="shape-blob-2"></div>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, opacity: 0.4 }}>
          <AntigravityBackground />
        </div>
        <div className="container position-relative py-5" style={{ zIndex: 2 }}>
          <div className="row align-items-center min-vh-60">
            <div className="col-lg-7 text-white text-center text-lg-start mb-5 mb-lg-0" data-aos="fade-right">
              <div className="official-badge-wrapper mb-3">
                <span className="official-dot-indicator me-2"></span>
                NEIP OFFICIAL SUPPORT PORTAL
              </div>
              <h1 className="hero-main-title mb-3">
                Got <span className="text-white fw-light">Questions?</span> <br />
                We Have <span className="text-white">Answers.</span>
              </h1>
              <p className="hero-sub-text-white mb-4 pe-lg-5">
                Empowering the next generation of digital entrepreneurs in Pakistan.
                Everything you need to know about our high-impact training programs,
                LMS access, and international certification.
              </p>
              <div className="hero-stats-grid">
                <div className="hero-stat-box">
                  <span className="h-stat-value">24/7</span>
                  <span className="h-stat-label">SUPPORT ACCESS</span>
                </div>
                <div className="h-stat-divider"></div>
                <div className="hero-stat-box">
                  <span className="h-stat-value">VERIFIED</span>
                  <span className="h-stat-label">RESOURCES</span>
                </div>
              </div>
            </div>
            <div className="col-lg-5" data-aos="zoom-in">
              <div className="image-card-container">
                <div className="tech-frame">
                  <img
                    src="/images/FAQs.jpeg"
                    alt="NEIP FAQ"
                    className="img-fluid hero-image"
                  />
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5 mt-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="badge-custom">KNOWLEDGE BASE</span>
          <h2
            className="fw-medium display-5 mt-3"
            style={{ letterSpacing: "-1px" }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <Accordion defaultActiveKey="0" className="neip-accordion">
              {faqData.map((item, index) => (
                <Accordion.Item
                  eventKey={index.toString()}
                  key={index}
                  className="mb-4 border-0"
                >
                  <Accordion.Header>
                    <span className="fw-medium" style={{ fontSize: "1.05rem" }}>
                      {item.q}
                    </span>
                  </Accordion.Header>
                  <Accordion.Body className="bg-white text-muted">
                    {item.a}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Import Professional Font */
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap");

        :global(body) {
          font-family: "Inter", sans-serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .custom-hero-section {
          background-color: #225d0b;
          position: relative;
          overflow: hidden;
          padding: 30px 0;
          min-height: auto;
          display: flex;
          align-items: center;
          border-bottom: 5px solid ${themePrimary};
        }

        .shape-blob {
          position: absolute;
          width: 500px;
          height: 500px;
          background: ${themePrimary};
          filter: blur(150px);
          opacity: 0.15;
          top: -10%;
          right: -5%;
          z-index: 0;
        }

        .shape-blob-2 {
          position: absolute;
          width: 300px;
          height: 300px;
          background: #4e8311;
          filter: blur(100px);
          opacity: 0.1;
          bottom: 10%;
          left: 5%;
          z-index: 0;
        }

        .official-badge-wrapper {
          display: inline-flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.15); 
          color: #ffffff;
          padding: 8px 18px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          text-transform: uppercase;
        }
        
        .official-dot-indicator {
          height: 8px;
          width: 8px;
          background: #34d399; /* Vibrant success green */
          border-radius: 50%;
          display: inline-block;
          animation: pulse-glow 2s infinite;
        }

        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7); opacity: 1; }
          70% { box-shadow: 0 0 0 10px rgba(52, 211, 153, 0); opacity: 0.8; }
          100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); opacity: 1; }
        }

        .hero-main-title {
          font-size: clamp(2.2rem, 4vw, 3.2rem);
          font-weight: 600;
          line-height: 1.2;
          color: #ffffff !important;
          letter-spacing: -1px;
        }

        .hero-sub-text-white {
          font-size: 1.15rem;
          color: #ffffff !important;
          line-height: 1.8;
          opacity: 0.9;
          max-width: 600px;
        }

        .hero-stats-grid {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .hero-stat-box {
          text-align: left;
        }

        .h-stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 600;
          color: #ffffff !important;
          letter-spacing: 0;
        }

        .h-stat-label {
          color: #ffffff !important;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 1px;
          opacity: 0.8;
          text-transform: uppercase;
        }

        .h-stat-divider {
          width: 1px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
        }

        .tech-frame {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          padding: 15px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .hero-image {
          border-radius: 20px;
        }

        .floating-badge {
          position: absolute;
          top: 20px;
          right: -10px;
          background: #ffffff;
          color: #225d0b;
          padding: 10px 24px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(34, 93, 11, 0.1);
        }

        /* --- Accordion Adjustments --- */
        :global(.neip-accordion .accordion-button) {
          background-color: ${themePrimary} !important;
          color: white !important;
          border-radius: 10px !important;
          padding: 1.1rem 1.4rem;
          font-weight: 500;
          box-shadow: none !important;
        }

        :global(.neip-accordion .accordion-item) {
          border-radius: 10px !important;
          margin-bottom: 16px;
          background: transparent;
        }

        :global(.neip-accordion .accordion-body) {
          font-weight: 400;
          font-size: 0.95rem;
          color: #4b5563 !important;
          padding: 1.8rem;
          line-height: 1.8;
        }

        .badge-custom {
          background: #225d0b;
          color: #ffffff;
          padding: 6px 20px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        @media (max-width: 991px) {
          .hero-stats-grid {
            justify-content: center;
          }
          .custom-hero-section {
            padding: 50px 0;
            min-height: auto;
          }
        }
        @media (max-width: 768px) {
          .custom-hero-section {
            padding: 40px 0;
          }
          .image-card-container {
            margin-top: 20px;
          }
          .floating-badge {
            top: auto;
            bottom: -15px;
            right: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default FAQs;
