import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const RefundPolicy = () => {
  const primaryGreen = "#225d0b"; // Official Deep Green

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="policy-page">
      <div className="shine-bg"></div>

      <div className="policy-hero py-5">
        <div className="container text-center">
          <div className="gov-emblem mb-3" data-aos="zoom-in">
            <span className="badge-official">NATIONAL PORTAL</span>
          </div>
          <h1 className="display-4 official-title" data-aos="fade-down">
            Refund & <span style={{ color: primaryGreen }}>Cancellation</span>
          </h1>
          <p className="official-subtitle">
            National E-Commerce & Incubation Program (NEIP)
          </p>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="legal-document-card" data-aos="fade-up">


              <div className="content-body p-4 p-md-5">
                <p
                  className="intro-text border-start border-4 ps-3 mb-5"
                  style={{ borderColor: primaryGreen }}
                >
                  This Refund & Cancellation Policy explains the rules related
                  to refunds, cancellations, and withdrawals for trainings,
                  programs, and services offered under the{" "}
                  <strong>
                    National E-Commerce & Incubation Program (NEIP)
                  </strong>
                  .
                </p>

                {/* Main Policy Sections */}
                {[
                  {
                    n: "01",
                    t: "General Policy",
                    p: "NEIP is a national-level initiative focused on skills development. Most programs are free or subsidized. Where any registration fee is charged, refunds are handled according to this policy.",
                  },
                  {
                    n: "02",
                    t: "Application & Registration Fees",
                    p: "Application or registration fees (if applicable) are non-refundable once the application has been processed. Free programs do not qualify for any refund.",
                  },
                ].map((sec, idx) => (
                  <section key={idx} className="mb-5">
                    <div className="section-header d-flex align-items-center mb-3">
                      <div
                        className="section-number"
                        style={{ background: primaryGreen }}
                      >
                        {sec.n}
                      </div>
                      <h3 className="section-title mb-0">{sec.t}</h3>
                    </div>
                    <p className="section-p">{sec.p}</p>
                  </section>
                ))}

                {/* 03. Training Fees Special Card */}
                <section className="mb-5">
                  <h6 className="fw-semibold section-sub-heading">
                    <span
                      className="dot-indicator"
                      style={{ backgroundColor: primaryGreen }}
                    ></span>{" "}
                    03. Training Fees (If Applicable)
                  </h6>
                  <div className="sub-card mt-3">
                    <p>
                      <strong>A. Before Training:</strong> Cancellation requests
                      must be submitted before the official start date. Refund
                      eligibility is reviewed on a case-by-case basis.
                    </p>
                    <p className="mb-0">
                      <strong>B. After Training Starts:</strong> No refunds will
                      be issued once training has started. Access to LMS or live
                      sessions is considered use of the program.
                    </p>
                  </div>
                </section>

                {[
                  {
                    n: "04",
                    t: "National Startup Card",
                    p: "Issued free of cost unless stated otherwise. No refunds apply to card services. Cancellation due to policy violation entitles no compensation.",
                  },
                  {
                    n: "05",
                    t: "Program Withdrawal",
                    p: "Participants who voluntarily withdraw after the program starts are not eligible for refunds and may lose access to benefits and certifications.",
                  },
                  {
                    n: "06",
                    t: "Program Cancellation by NEIP",
                    p: "NEIP reserves the right to modify or cancel any program. Any refund, if applicable, will be decided solely by NEIP management.",
                  },
                  {
                    n: "07",
                    t: "Third-Party Payments",
                    p: "Payments to third-party gateways or partner institutions are subject to their own refund policies. NEIP is not responsible for these.",
                  },
                  {
                    n: "08",
                    t: "Non-Transferability",
                    p: "All paid registrations, enrollments, or benefits are non-transferable and cannot be assigned to another individual.",
                  },
                  {
                    n: "09",
                    t: "Misuse & Disqualification",
                    p: "No refunds in cases of false information, violation of rules, or misuse of NEIP services and benefits.",
                  },
                  {
                    n: "10",
                    t: "Refund Processing",
                    p: "Approved refunds are processed via the original payment method. Processing time varies based on administrative procedures.",
                  },
                  {
                    n: "11",
                    t: "Right to Amend",
                    p: "NEIP reserves the right to update this policy at any time without prior notice.",
                  },
                  {
                    n: "12",
                    t: "Governing Law",
                    p: "This policy is governed by and interpreted in accordance with the laws of the Islamic Republic of Pakistan.",
                  },
                ].map((sec, idx) => (
                  <div key={idx} className="mb-4">
                    <h6 className="fw-semibold section-sub-heading d-flex align-items-center">
                      <span
                        className="dot-indicator"
                        style={{ backgroundColor: primaryGreen }}
                      ></span>
                      {sec.n}. {sec.t}
                    </h6>
                    <p className="ms-4 small section-p">{sec.p}</p>
                  </div>
                ))}

                <div className="contact-banner mt-5 p-4 rounded-4 text-white d-md-flex align-items-center justify-content-between">
                  <div>
                    <h4 className="fw-semibold mb-1">
                      13. Need Help with Refunds?
                    </h4>
                    <p className="mb-0 small text-white">
                      📧 <a href="mailto:support@neip.pk" style={{ color: "white", textDecoration: "none" }}>support@neip.pk</a> | 📞 <a href="tel:03111133053" style={{ color: "white", textDecoration: "none" }}>0311-1133053</a>
                    </p>
                  </div>
                  <div className="mt-3 mt-md-0">
                    <Link
                      to="/contact-us"
                      className="btn btn-light fw-semibold px-4"
                      style={{ color: primaryGreen }}
                    >
                      Contact Finance
                    </Link>
                  </div>
                </div>

                <div className="text-center mt-5">
                  <h5 className="fw-semibold section-sub-heading">
                    14. Acceptance
                  </h5>
                  <p className="section-p">
                    By registering for any NEIP program, you confirm that you
                    have read and agreed to this Refund & Cancellation Policy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;500;600;700&display=swap");

        .policy-page {
          background: #f8fafc;
          font-family: "Public Sans", sans-serif;
          position: relative;
          overflow: hidden;
        }

        .shine-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 500px;
          background: #f8fafc; /* Removed gradient */
        }

        .badge-official {
          background: #1e293b;
          color: #fff;
          padding: 6px 16px;
          font-size: 10px;
          letter-spacing: 2px;
          border-radius: 4px;
          font-weight: 600;
        }

        .official-title {
          font-weight: 700;
          color: #1e293b;
          letter-spacing: -1px;
        }

        .official-subtitle {
          color: #64748b;
          font-size: 1.1rem;
          font-weight: 400;
        }

        .legal-document-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.04);
          position: relative;
          z-index: 1;
          border: 1px solid #f1f5f9;
          overflow: hidden;
        }

        .document-header {
          background: #fcfdfe;
          padding: 15px 40px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 12px;
          color: #94a3b8;
          font-weight: 500;
        }

        .section-number {
          color: #fff;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          font-weight: 600;
          margin-right: 15px;
          font-size: 14px;
        }

        .section-title {
          font-weight: 700;
          font-size: 1.35rem;
          color: #0f172a;
        }

        .section-p {
          color: #475569;
          line-height: 1.7;
          font-size: 15px;
        }

        .section-sub-heading {
          color: #1e293b;
          font-weight: 600;
        }

        .sub-card {
          background: #f8fafc;
          padding: 24px;
          border-radius: 8px;
          border: 1px solid #f1f5f9;
          font-size: 14.5px;
          color: #475569;
          line-height: 1.6;
        }

        .dot-indicator {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          margin-right: 12px;
          display: inline-block;
        }

        .contact-banner {
          background: ${primaryGreen};
        }

        .intro-text {
          font-size: 1.05rem;
          color: #334155;
          line-height: 1.8;
          font-weight: 400;
        }

        @media (max-width: 768px) {
          .document-header {
            padding: 15px 20px;
          }
          .official-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default RefundPolicy;
