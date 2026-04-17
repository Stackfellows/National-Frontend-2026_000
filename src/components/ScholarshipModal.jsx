import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import Header from "../assets/modal-banner.png";
import { useNavigate } from "react-router-dom";

const ScholarshipModal = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 1000);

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
      scrollable
      size="md"
      className="fade"
      id="scholarshipModal"
    >
      <Modal.Body className="p-0 position-relative">
        <button
          type="button"
          className="btn-close position-absolute top-0 end-0 m-2"
          style={{ zIndex: 1050 }}
          aria-label="Close"
          onClick={handleClose}
        ></button>

        <img
          src={Header}
          alt="Header"
          className="img-fluid w-100"
          style={{ maxHeight: "120px", objectFit: "cover" }}
        />

        <div className="p-4">
          <div
            className="d-flex align-items-start mb-3"
            style={{
              fontSize: "14px",
              background: "#e6f3ff",
              borderRadius: "6px",
              border: "1px solid #cce5ff",
              overflow: "hidden",
            }}
          >
            <div
              className="d-flex align-items-start p-3"
              style={{ gap: "12px" }}
            >
              <i
                className="fas fa-id-card text-primary"
                style={{ fontSize: "16px", marginTop: "2px" }}
              ></i>
              <div>
                <div
                  className="fw-semibold text-primary mb-1"
                  style={{ fontSize: "15px" }}
                >
                  NATIONAL STARTUP CARD PROGRAM
                </div>
                <div
                  className="text-primary urdu-font"
                  style={{
                    fontSize: "10px",
                    direction: "rtl",
                    textAlign: "right",
                  }}
                >
                  پاکستان کے نوجوانوں اور سٹوڈنٹس کے لیے "نیشنل سٹارٹ اپ کارڈ" اور "سکالرشپ پروگرام" کا آغاز۔ اس کارڈ کے ذریعے آپ جدید ترین آئی ٹی کورسز، انکیوبیشن اور حکومت کے خصوصی فنڈز تک رسائی حاصل کر سکتے ہیں۔
                </div>
              </div>
            </div>
          </div>

          <div className="scholarship-card mb-3 w-100">
            <img
              className="w-100 rounded-3 shadow"
              src="/images/Startup Card.png"
              alt="NEIP Card"
              style={{ objectFit: "cover" }}
            />
          </div>

          <p className="text-center text-cont" style={{ fontSize: "13px" }}>
            <strong>Official gateway</strong> to Innovation, Digital Skills, and Entrepreneurial Success.
            Join 50,000+ students already benefiting from the <strong>NEIP Card Program</strong>.
          </p>

          <div
            style={{
              background: "#f8f9fa",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "15px",
              border: "1px solid #dee2e6",
            }}
          >
            <h6
              className="text-uppercase fw-semibold mb-2"
              style={{ fontSize: "12px", color: "#225d0b" }}
            >
              Helpline Center
            </h6>
            <div className="row g-1">
              <div className="col-12">
                <div className="d-flex align-items-center mb-1">
                  <i
                    className="fas fa-phone text-success me-2"
                    style={{ fontSize: "11px", width: "12px" }}
                  ></i>
                  <span style={{ fontSize: "11px" }}>
                    UAN: 03-111-133-053
                  </span>
                </div>
                <div className="d-flex align-items-center mb-1">
                  <i
                    className="fas fa-envelope text-success me-2"
                    style={{ fontSize: "11px", width: "12px" }}
                  ></i>
                  <span
                    style={{ fontSize: "11px", wordBreak: "break-all" }}
                  >
                    support@neip.pk
                  </span>
                </div>
                <div className="d-flex align-items-center mb-1">
                  <i
                    className="fas fa-globe text-success me-2"
                    style={{ fontSize: "11px", width: "12px" }}
                  ></i>
                  <span
                    style={{ fontSize: "11px", wordBreak: "break-all" }}
                  >
                    www.neip.pk
                  </span>
                </div>
                <small className="text-muted" style={{ fontSize: "10px" }}>
                  Monday to Friday, 9:00am to 5:00pm
                </small>
              </div>
            </div>
          </div>

          <p
            dir="rtl"
            lang="ur"
            className="text-end fw-semibold urdu-font text-danger"
            style={{ fontSize: "10px" }}
          >
            نامکمل یا غلط اندراج کی گئی درخواستیں مسترد کر دی جائیں گی۔
          </p>

          <div className="text-start mt-2">
            <button
              onClick={handleApplyNow}
              className="btn-green modal-btn"
            >
              Apply Now?
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ScholarshipModal;
