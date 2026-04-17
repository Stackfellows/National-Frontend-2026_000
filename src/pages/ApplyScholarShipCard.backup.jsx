import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { applyForScholarship } from "../api/public";
import { useCourses } from "../context/CoursesContext";

const ApplyScholarShipCard = () => {
  const navigate = useNavigate();
  const { availableCourses } = useCourses();
  const { showError, showSuccess } = useModal();
  const [loading, setLoading] = useState(false);

  // Theme Colors
  const primaryGreen = "#225d0b"; // NEIP Primary Green
  const lightBg = "#f8f9fa";

  const [formData, setFormData] = useState({
    fullName: "",
    cnic: "",
    rollNumber: "",
    email: "",
    mobileNumber: "",
    firstCourse: "",
    secondCourse: "",
    challanNumber: "",
    image: null,
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters long";
    }

    const cnicRegex = /^\d{13}$/;
    if (!formData.cnic.trim()) {
      newErrors.cnic = "CNIC is required";
    } else if (!cnicRegex.test(formData.cnic.replace(/[^\d]/g, ""))) {
      newErrors.cnic = "Please enter a valid 13-digit CNIC";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const mobileRegex = /^03\d{9}$/;
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobileNumber.replace(/[-\s]/g, ""))) {
      newErrors.mobileNumber = "Enter a valid mobile number (e.g., 03001234567)";
    }

    if (!formData.challanNumber.trim()) {
      newErrors.challanNumber = "Challan number is required";
    }

    if (!formData.firstCourse.trim()) {
      newErrors.firstCourse = "Please select your primary course";
    }

    if (!formData.image) {
      newErrors.image = "Please upload your paid challan (JPG, PNG, or PDF)";
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = "You must accept the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    if (name === "image") {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      let val = value;
      if (name === "cnic") val = value.replace(/[^\d]/g, "").slice(0, 13);
      if (name === "mobileNumber") val = value.replace(/[^\d]/g, "").slice(0, 11);
      setFormData({ ...formData, [name]: val });
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showError("Please fill all required fields correctly");
      return;
    }

    setLoading(true);

    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          if (key === "firstCourse") {
            submitData.append("course", value);
          } else {
            submitData.append(key, value);
          }
        }
      });

      await applyForScholarship(submitData);
      showSuccess("Scholarship application submitted successfully!");
      navigate("/");
    } catch (error) {
      showError(error.response?.data?.message || "Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: lightBg, minHeight: "100vh" }}>

      {/* Hero Section */}
      <div
        className="text-white py-5 mb-5 shadow-sm"
        style={{
          background: primaryGreen,
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div className="container text-center py-4">
          <img
            style={{ width: "150px", filter: "brightness(0) invert(1)", marginBottom: "1.5rem" }}
            src={Logo}
            alt="NEIP Logo"
          />
          <h1 className="display-5 fw-semibold mb-2">National Startup Card</h1>
          <p className="lead text-white mx-auto" style={{ maxWidth: "800px" }}>
            Unlock your future with merit-based rewards including free laptops, solar schemes, and advanced IT training.
          </p>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            {/* Policy Info Card */}
            <div className="card border-0 shadow-sm rounded-4 mb-4" style={{ borderLeft: `6px solid ${primaryGreen}` }}>
              <div className="card-body p-4">
                <h5 className="fw-semibold mb-3 d-flex align-items-center" style={{ color: primaryGreen }}>
                  <i className="fas fa-info-circle me-2"></i> Eligibility & Policy
                </h5>
                <p className="mb-0 text-muted" style={{ lineHeight: "1.7", fontSize: "0.95rem" }}>
                  To become eligible for the <strong>National Startup Card</strong>, students must be actively enrolled in one or more programs under the National Ecommerce & Incubation Program. Recipients who achieve a minimum of <strong>85% marks</strong> in their respective training modules will be eligible for high-value merit-based rewards such as laptops, solar panels, and e-bikes.
                </p>
              </div>
            </div>

            {/* Application Form Card */}
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="card-header bg-white border-bottom py-3 px-4">
                <h4 className="fw-semibold text-dark mb-0">Application Form</h4>
              </div>
              <div className="card-body p-4 p-md-5">
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    {/* Full Name */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.fullName ? "is-invalid" : ""}`}
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="As per CNIC/B-Form"
                      />
                      {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                    </div>

                    {/* CNIC */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        CNIC Number <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.cnic ? "is-invalid" : ""}`}
                        type="text"
                        name="cnic"
                        value={formData.cnic}
                        onChange={handleChange}
                        placeholder="13 digits no dashes"
                        maxLength="13"
                      />
                      {errors.cnic && <div className="invalid-feedback">{errors.cnic}</div>}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.email ? "is-invalid" : ""}`}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Active email for results"
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    {/* Mobile */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Mobile Number <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.mobileNumber ? "is-invalid" : ""}`}
                        type="text"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="e.g. 030000000000"
                        maxLength="11"
                      />
                      {errors.mobileNumber && <div className="invalid-feedback">{errors.mobileNumber}</div>}
                    </div>

                    {/* Roll No */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Roll Number (Optional)
                      </label>
                      <input
                        className="form-control form-control-lg fs-6"
                        type="text"
                        name="rollNumber"
                        value={formData.rollNumber}
                        onChange={handleChange}
                        placeholder="Your NEIP Roll No"
                      />
                    </div>

                    {/* Challan No */}
                    <div className="col-md-6">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Paid Challan Number <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.challanNumber ? "is-invalid" : ""}`}
                        type="text"
                        name="challanNumber"
                        value={formData.challanNumber}
                        onChange={handleChange}
                        placeholder="Enter 10-digit ID"
                      />
                      {errors.challanNumber && <div className="invalid-feedback">{errors.challanNumber}</div>}
                    </div>

                    {/* Course Selection */}
                    <div className="col-md-12">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Select Enrolled Program <span className="text-danger">*</span>
                      </label>
                      <select
                        className={`form-select form-select-lg fs-6 ${errors.firstCourse ? "is-invalid" : ""}`}
                        name="firstCourse"
                        value={formData.firstCourse}
                        onChange={handleChange}
                      >
                        <option value="">Under which program did you enroll?</option>
                        {availableCourses.map((c, i) => (
                          <option key={i} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                      {errors.firstCourse && <div className="invalid-feedback">{errors.firstCourse}</div>}
                    </div>

                    {/* File Upload */}
                    <div className="col-md-12">
                      <label className="form-label fw-medium text-secondary small text-uppercase fw-semibold">
                        Upload Paid Challan Copy <span className="text-danger">*</span>
                      </label>
                      <div className={`p-4 border rounded-3 text-center bg-light ${errors.image ? "border-danger" : ""}`} style={{ borderStyle: "dashed" }}>
                        <input
                          className="form-control d-none"
                          type="file"
                          id="challanUpload"
                          name="image"
                          onChange={handleChange}
                          accept=".jpg,.jpeg,.png,.pdf"
                        />
                        <label htmlFor="challanUpload" style={{ cursor: "pointer" }} className="mb-0">
                          <i className="fas fa-cloud-upload-alt fa-3x mb-3" style={{ color: primaryGreen }}></i>
                          <h6 className="mb-1">{formData.image ? formData.image.name : "Click to select file"}</h6>
                          <p className="small text-muted mb-0">PDF, JPG or PNG (Max 10MB)</p>
                        </label>
                      </div>
                      {errors.image && <div className="text-danger small mt-2">{errors.image}</div>}
                    </div>

                    {/* Terms */}
                    <div className="col-12 mt-4">
                      <div className="form-check p-3 rounded-3 border" style={{ borderColor: primaryGreen }}>
                        <input
                          className="form-check-input ms-0 me-2"
                          type="checkbox"
                          id="termsAccepted"
                          name="termsAccepted"
                          checked={formData.termsAccepted}
                          onChange={handleChange}
                          style={{ width: "20px", height: "20px" }}
                        />
                        <label className="form-check-label pt-1" htmlFor="termsAccepted" style={{ fontSize: "0.9rem" }}>
                          I certify that I am a regular student of NEIP and the information provided is correct.
                        </label>
                      </div>
                      {errors.termsAccepted && <div className="text-danger small mt-2">{errors.termsAccepted}</div>}
                    </div>

                    {/* Submit Button */}
                    <div className="col-12 mt-5">
                      <button
                        type="submit"
                        className="btn btn-lg w-100 py-3 text-white fw-semibold shadow-sm"
                        style={{ backgroundColor: primaryGreen, borderRadius: "10px" }}
                        disabled={loading}
                      >
                        {loading ? (
                          <><span className="spinner-border spinner-border-sm me-2"></span> Processing...</>
                        ) : (
                          "National Startup Card"
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ApplyScholarShipCard;
