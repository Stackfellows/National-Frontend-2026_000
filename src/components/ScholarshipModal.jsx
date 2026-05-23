import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ScholarshipModal = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1500);

    const handleShowModal = () => setShow(true);
    window.addEventListener("show-scholarship-modal", handleShowModal);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("show-scholarship-modal", handleShowModal);
    };
  }, []);

  const handleClose = () => {
    setShow(false);
  };

  const handleApplyNow = (e) => {
    e.preventDefault();
    handleClose();
    setTimeout(() => {
      navigate("/apply-startup-card");
    }, 300);
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      size="md"
      className="modern-scholarship-modal"
    >
      <Modal.Body className="p-0 overflow-hidden">
        <div className="modal-content-wrapper">
          
          {/* Official Banner Image Header */}
          <div className="official-header-banner p-0 position-relative">
            <button
              onClick={handleClose}
              className="close-button-modern shadow-sm"
              aria-label="Close"
            >
              <i className="fas fa-times"></i>
            </button>
            <img 
              src="/images/modal-banner%20neip.png" 
              alt="NEIP Official Banner" 
              className="w-100" 
              style={{ display: 'block' }}
            />
            {/* Gold Bottom Accent Line */}
            <div className="header-gold-line"></div>
          </div>

          <div className="modal-main-content">
            
            {/* Official Announcement Box */}
            <div className="official-announcement-box mb-4 shadow-sm">
              <div className="d-flex align-items-center justify-content-between mb-2 border-bottom pb-2 border-success border-opacity-25">
                <span className="gov-badge"><i className="fas fa-check-circle me-1 text-gold"></i> VERIFIED PROGRAM</span>
                <span className="announcement-badge">سرکاری اعلامیہ</span>
              </div>
              <p className="program-urdu-desc urdu-font text-end mb-0 lh-lg" style={{ fontSize: '14px', color: '#1e293b' }}>
                پاکستان کے نوجوانوں اور سٹوڈنٹس کے لیے <strong>نیشنل سٹارٹ اپ کارڈ</strong> کا آغاز۔ اس کارڈ کے ذریعے آپ جدید ترین آئی ٹی کورسز، کاروباری انکیوبیشن اور حکومت کے خصوصی فنڈز تک براہِ راست رسائی حاصل کر سکتے ہیں۔
              </p>
            </div>

            {/* Premium Benefits Grid */}
            <div className="benefits-grid mb-4">
              <div className="benefit-item">
                <div className="benefit-icon"><i className="fas fa-laptop-code"></i></div>
                <div className="benefit-text">High-End Training</div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><i className="fas fa-sack-dollar"></i></div>
                <div className="benefit-text">Startup Funds</div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><i className="fas fa-building"></i></div>
                <div className="benefit-text">Incubation Space</div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon"><i className="fas fa-id-badge"></i></div>
                <div className="benefit-text">Official Recognition</div>
              </div>
            </div>

            {/* Helpdesk Bar */}
            <div className="helpdesk-modern-bar mb-3">
              <div className="desk-item">
                <i className="fas fa-phone-alt text-green me-2"></i> 03-111-133-053
              </div>
              <div className="desk-divider"></div>
              <div className="desk-item">
                <i className="fas fa-envelope text-green me-2"></i> support@neip.pk
              </div>
            </div>

            {/* Warning Statement */}
            <div className="warning-box mb-4">
              <p className="warning-text-urdu urdu-font mb-0">
                <i className="fas fa-exclamation-triangle me-2 text-danger"></i> غلط یا غیر تصدیق شدہ اندراج کی صورت میں درخواست رد کر دی جائے گی۔
              </p>
            </div>

            {/* Action Footer */}
            <div className="modal-action-footer">
              <button
                onClick={handleApplyNow}
                className="btn-apply-govt shadow-lg"
              >
                <span>Proceed to Official Registration</span>
                <i className="fas fa-arrow-right ms-2"></i>
              </button>
            </div>
          </div>
        </div>

        <style jsx>{`
          .modern-scholarship-modal :global(.modal-dialog) {
            max-width: 550px !important;
            margin: 1.75rem auto;
          }

          .modern-scholarship-modal :global(.modal-content) {
            border: none;
            border-radius: 16px;
            overflow: hidden;
            background: #ffffff;
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.25);
            border: 1px solid rgba(2, 94, 52, 0.2);
          }

          .modal-content-wrapper {
            font-family: 'Inter', sans-serif;
            position: relative;
          }

          .close-button-modern {
            position: absolute;
            top: 15px;
            right: 15px;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            color: #1e293b;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 20;
          }

          .close-button-modern:hover {
            background: #ffffff;
            color: #b91c1c;
            transform: scale(1.1);
          }

          .header-gold-line {
            height: 4px;
            background: linear-gradient(90deg, #C9A227 0%, #ffd700 50%, #C9A227 100%);
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
          }

          .modal-main-content {
            padding: 24px 30px 30px;
            background: #ffffff;
            position: relative;
          }

          .modal-main-content::before {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background-image: radial-gradient(rgba(2, 94, 52, 0.03) 1px, transparent 1px);
            background-size: 20px 20px;
            pointer-events: none;
            z-index: 0;
          }

          /* Official Announcement Box */
          .official-announcement-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-left: 5px solid #025e34;
            padding: 16px 20px;
            border-radius: 10px;
            position: relative;
            z-index: 1;
          }

          .gov-badge {
            font-size: 10px;
            font-weight: 800;
            color: #025e34;
            background: rgba(2, 94, 52, 0.1);
            padding: 4px 10px;
            border-radius: 50px;
            letter-spacing: 0.5px;
          }

          .text-gold {
            color: #C9A227 !important;
          }

          .announcement-badge {
            background: #025e34;
            color: white;
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
          }

          .urdu-font {
            font-family: 'Noto Nastaliq Urdu', serif;
          }

          /* Benefits Grid */
          .benefits-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            position: relative;
            z-index: 1;
          }

          .benefit-item {
            display: flex;
            align-items: center;
            background: #fdfdfd;
            border: 1px solid #f1f5f9;
            padding: 12px;
            border-radius: 8px;
            transition: all 0.3s ease;
          }

          .benefit-item:hover {
            border-color: rgba(201, 162, 39, 0.4);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.03);
          }

          .benefit-icon {
            width: 36px;
            height: 36px;
            background: rgba(201, 162, 39, 0.1);
            color: #C9A227;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            font-size: 16px;
            margin-right: 12px;
            flex-shrink: 0;
          }

          .benefit-text {
            font-size: 13px;
            font-weight: 600;
            color: #334155;
          }

          /* Helpdesk Bar */
          .helpdesk-modern-bar {
            background: #f1f5f9;
            border-radius: 8px;
            padding: 12px 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 20px;
            font-size: 13px;
            font-weight: 600;
            color: #475569;
            border: 1px dashed #cbd5e1;
            position: relative;
            z-index: 1;
          }

          .text-green {
            color: #025e34 !important;
          }

          .desk-divider {
            width: 1px;
            height: 20px;
            background: #cbd5e1;
          }

          /* Warning Box */
          .warning-box {
            background: #fef2f2;
            border: 1px solid #fee2e2;
            padding: 12px 16px;
            border-radius: 8px;
            position: relative;
            z-index: 1;
          }

          .warning-text-urdu {
            color: #b91c1c;
            font-size: 12.5px;
            text-align: right;
            font-weight: 600;
            direction: rtl;
          }

          /* Action Footer */
          .modal-action-footer {
            position: relative;
            z-index: 1;
          }

          .btn-apply-govt {
            width: 100%;
            background: linear-gradient(135deg, #025e34 0%, #014124 100%);
            color: #ffffff;
            border: 1px solid #01361e;
            padding: 16px;
            border-radius: 8px;
            font-size: 15px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .btn-apply-govt:hover {
            background: linear-gradient(135deg, #014626 0%, #002b17 100%);
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(2, 94, 52, 0.3) !important;
          }

          .btn-apply-govt:active {
            transform: translateY(0);
          }

          /* Responsive Breakpoints */
          @media (max-width: 768px) {
            .modern-scholarship-modal :global(.modal-dialog) {
              max-width: 92% !important;
              margin: 1.5rem auto;
            }
            .modal-main-content {
              padding: 20px 20px 25px;
            }
            .close-button-modern {
              top: 10px;
              right: 10px;
              width: 28px;
              height: 28px;
            }
          }

          @media (max-width: 480px) {
            .modern-scholarship-modal :global(.modal-dialog) {
              max-width: 95% !important;
              margin: 1rem auto;
            }
            .modal-main-content {
              padding: 16px 14px 20px;
            }
            
            .official-announcement-box {
              padding: 12px 14px;
              border-left: 4px solid #025e34;
            }
            .gov-badge {
              font-size: 9px;
              padding: 3px 8px;
            }
            .announcement-badge {
              font-size: 9.5px;
              padding: 3px 8px;
            }
            .program-urdu-desc {
              font-size: 12.5px !important;
              line-height: 1.7 !important;
            }

            .benefits-grid {
              grid-template-columns: 1fr 1fr;
              gap: 8px;
            }
            .benefit-item {
              padding: 8px;
              flex-direction: column;
              text-align: center;
              justify-content: center;
            }
            .benefit-icon {
              width: 32px;
              height: 32px;
              font-size: 14px;
              margin-right: 0;
              margin-bottom: 6px;
            }
            .benefit-text {
              font-size: 11px;
            }

            .helpdesk-modern-bar {
              flex-direction: row;
              flex-wrap: wrap;
              gap: 8px;
              padding: 10px;
              font-size: 11.5px;
            }
            .desk-divider {
              display: none;
            }

            .warning-box {
              padding: 10px 12px;
            }
            .warning-text-urdu {
              font-size: 11px;
              line-height: 1.5;
            }

            .btn-apply-govt {
              padding: 14px;
              font-size: 13.5px;
            }
          }

          @media (max-width: 360px) {
            .benefits-grid {
              grid-template-columns: 1fr;
            }
            .benefit-item {
              flex-direction: row;
              text-align: left;
              justify-content: flex-start;
            }
            .benefit-icon {
              margin-right: 12px;
              margin-bottom: 0;
            }
            .btn-apply-govt {
              font-size: 12px;
              padding: 12px;
            }
          }
        `}</style>
      </Modal.Body>
    </Modal>
  );
};

export default ScholarshipModal;
