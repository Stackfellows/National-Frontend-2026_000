import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { applyForScholarship } from "../api/public";
import { useCourses } from "../context/CoursesContext";
import AOS from "aos";
import "aos/dist/aos.css";

const ApplyScholarShipCard = () => {
    const navigate = useNavigate();
    const { availableCourses } = useCourses();
    const { showError, showSuccess } = useModal();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    // Theme Colors
    const primaryGreen = "#225d0b"; // NEIP Primary Green
    const lightBg = "#f1f5f9"; // Softer slate background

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
            showSuccess("National Startup Card application submitted successfully!");
            navigate("/");
        } catch (error) {
            showError(error.response?.data?.message || "Submission failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

            {/* Premium Hero Section */}
            <div
                className="text-white py-5 mb-5 shadow-lg"
                style={{
                    background: `linear-gradient(135deg, ${primaryGreen} 0%, #0c1e45 100%)`,
                    position: "relative",
                    overflow: "hidden",
                    borderBottom: "5px solid #C9A227"
                }}
            >
                {/* Background Pattern */}
                <div style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
                    opacity: 0.1,
                    pointerEvents: "none"
                }}></div>

                <div className="container position-relative py-5" style={{ zIndex: 1 }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-right">
                            <img
                                style={{ width: "120px", filter: "brightness(0) invert(1)", marginBottom: "2rem" }}
                                src={Logo}
                                alt="NEIP Logo"
                            />
                            <h1 className="display-4 fw-bold mb-3 tracking-tight">National <span style={{ color: "#C9A227" }}>Startup Card</span></h1>
                            <p className="lead mb-0 fs-4 text-white" style={{ maxWidth: "600px" }}>
                                Unlock your future with merit-based rewards including free laptops, solar schemes, and advanced IT training.
                            </p>
                        </div>
                        <div className="col-lg-5 text-center d-none d-lg-block" data-aos="zoom-in">
                            <div className="position-relative">
                                <img
                                    src="/images/ApplyCard.jpeg"
                                    alt="Startup Card"
                                    className="img-fluid rounded-4 shadow-2xl border border-white border-4"
                                    style={{ transform: "rotate(2deg)" }}
                                />
                                <div style={{
                                    position: "absolute",
                                    top: "-20px", right: "-20px",
                                    background: "#C9A227",
                                    color: "#000",
                                    padding: "10px 20px",
                                    borderRadius: "50px",
                                    fontWeight: "bold",
                                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
                                }}>
                                    2026 OFFICIAL
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mb-5 pb-5">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {/* Policy Info Card - Premium Look */}
                        <div className="card border-0 shadow-sm rounded-4 mb-5 overflow-hidden" data-aos="fade-up">
                            <div className="row g-0">
                                <div className="col-md-1" style={{ background: primaryGreen, minHeight: "10px" }}></div>
                                <div className="col-md-11">
                                    <div className="card-body p-4 p-md-5 bg-white">
                                        <h5 className="fw-bold mb-4 d-flex align-items-center" style={{ color: primaryGreen, letterSpacing: "0.5px" }}>
                                            <i className="fas fa-info-circle me-3 fs-4"></i> ELIGIBILITY & POLICY
                                        </h5>
                                        <p className="mb-0 text-muted fs-5 lh-base">
                                            To become eligible for the <strong>National Startup Card</strong>, students must be actively enrolled in one or more programs under the National Ecommerce & Incubation Program. Recipients who achieve a minimum of <strong>85% marks</strong> in their respective training modules will be eligible for high-value merit-based rewards such as laptops, solar panels, and e-bikes.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Application Form Card - Modern Grid */}
                        <div className="card border-0 shadow-2xl rounded-5 overflow-hidden" data-aos="fade-up" data-aos-delay="200">
                            <div className="card-header border-0 py-4 px-4 px-md-5" style={{ background: "#fcfcfc" }}>
                                <div className="d-flex align-items-center justify-content-between">
                                    <h3 className="fw-bold text-dark mb-0 d-flex align-items-center">
                                        <span className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: "35px", height: "35px", fontSize: "0.9rem" }}>
                                            <i className="fas fa-edit"></i>
                                        </span>
                                        Application Form
                                    </h3>
                                    <span className="badge bg-light text-muted fw-normal px-3 py-2 rounded-pill border">Required fields *</span>
                                </div>
                            </div>

                            <div className="card-body p-4 p-md-5 bg-white">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4 gx-md-5">
                                        {/* Full Name */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Full Name <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-user text-muted"></i></span>
                                                <input
                                                    className={`form-control border-start-0 ps-0 ${errors.fullName ? "is-invalid" : ""}`}
                                                    type="text"
                                                    name="fullName"
                                                    value={formData.fullName}
                                                    onChange={handleChange}
                                                    placeholder="As per CNIC/B-Form"
                                                />
                                            </div>
                                            {errors.fullName && <div className="text-danger small mt-2">{errors.fullName}</div>}
                                        </div>

                                        {/* CNIC */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                CNIC Number <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-id-card text-muted"></i></span>
                                                <input
                                                    className={`form-control border-start-0 ps-0 ${errors.cnic ? "is-invalid" : ""}`}
                                                    type="text"
                                                    name="cnic"
                                                    value={formData.cnic}
                                                    onChange={handleChange}
                                                    placeholder="13 digits no dashes"
                                                    maxLength="13"
                                                />
                                            </div>
                                            {errors.cnic && <div className="text-danger small mt-2">{errors.cnic}</div>}
                                        </div>

                                        {/* Email */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Email Address <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-envelope text-muted"></i></span>
                                                <input
                                                    className={`form-control border-start-0 ps-0 ${errors.email ? "is-invalid" : ""}`}
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="Active email for results"
                                                />
                                            </div>
                                            {errors.email && <div className="text-danger small mt-2">{errors.email}</div>}
                                        </div>

                                        {/* Mobile */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Mobile Number <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-phone text-muted"></i></span>
                                                <input
                                                    className={`form-control border-start-0 ps-0 ${errors.mobileNumber ? "is-invalid" : ""}`}
                                                    type="text"
                                                    name="mobileNumber"
                                                    value={formData.mobileNumber}
                                                    onChange={handleChange}
                                                    placeholder="e.g. 03001234567"
                                                    maxLength="11"
                                                />
                                            </div>
                                            {errors.mobileNumber && <div className="text-danger small mt-2">{errors.mobileNumber}</div>}
                                        </div>

                                        {/* Roll No */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Roll Number (Optional)
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-list-ol text-muted"></i></span>
                                                <input
                                                    className="form-control border-start-0 ps-0"
                                                    type="text"
                                                    name="rollNumber"
                                                    value={formData.rollNumber}
                                                    onChange={handleChange}
                                                    placeholder="Your NEIP Roll No"
                                                />
                                            </div>
                                        </div>

                                        {/* Challan No */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Paid Challan Number <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-receipt text-muted"></i></span>
                                                <input
                                                    className={`form-control border-start-0 ps-0 ${errors.challanNumber ? "is-invalid" : ""}`}
                                                    type="text"
                                                    name="challanNumber"
                                                    value={formData.challanNumber}
                                                    onChange={handleChange}
                                                    placeholder="Enter 10-digit ID"
                                                />
                                            </div>
                                            {errors.challanNumber && <div className="text-danger small mt-2">{errors.challanNumber}</div>}
                                        </div>

                                        {/* Course Selection */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Select Enrolled Program <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-graduation-cap text-muted"></i></span>
                                                <select
                                                    className={`form-select border-start-0 ps-0 ${errors.firstCourse ? "is-invalid" : ""}`}
                                                    name="firstCourse"
                                                    value={formData.firstCourse}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Under which program did you enroll?</option>
                                                    {availableCourses.map((c, i) => (
                                                        <option key={i} value={c.name}>{c.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            {errors.firstCourse && <div className="text-danger small mt-2">{errors.firstCourse}</div>}
                                        </div>

                                        {/* File Upload - Premium Upload Area */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">
                                                Upload Paid Challan Copy <span className="text-danger">*</span>
                                            </label>
                                            <div className={`upload-container p-5 border-2 rounded-4 text-center bg-light position-relative ${errors.image ? "border-danger" : ""}`}
                                                style={{ borderStyle: "dashed", transition: "all 0.3s ease", cursor: "pointer" }}>
                                                <input
                                                    className="form-control position-absolute inset-0 opacity-0 w-100 h-100"
                                                    style={{ cursor: "pointer", zIndex: 2 }}
                                                    type="file"
                                                    id="challanUpload"
                                                    name="image"
                                                    onChange={handleChange}
                                                    accept=".jpg,.jpeg,.png,.pdf"
                                                />
                                                <div className="position-relative" style={{ zIndex: 1 }}>
                                                    <div className="icon-circle mb-3 mx-auto" style={{
                                                        width: "80px", height: "80px",
                                                        background: `${primaryGreen}15`,
                                                        borderRadius: "50%",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center"
                                                    }}>
                                                        <i className="fas fa-cloud-upload-alt fa-2x" style={{ color: primaryGreen }}></i>
                                                    </div>
                                                    <h5 className="fw-bold mb-2">{formData.image ? formData.image.name : "Drop file here or click to upload"}</h5>
                                                    <p className="text-muted mb-0">Accepted formats: PDF, JPG, PNG (Max size: 10MB)</p>
                                                    {formData.image && (
                                                        <div className="mt-3 text-success fw-bold">
                                                            <i className="fas fa-check-circle me-1"></i> File selected successfully
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            {errors.image && <div className="text-danger small mt-2">{errors.image}</div>}
                                        </div>

                                        {/* Terms - Styled Checkbox */}
                                        <div className="col-12 mt-4">
                                            <div className={`form-check p-4 rounded-4 border-2 transition-all ${formData.termsAccepted ? "bg-light border-success" : "bg-white border-light"}`}
                                                style={{ borderStyle: "solid", transition: "all 0.3s ease" }}>
                                                <input
                                                    className="form-check-input ms-0 me-3"
                                                    type="checkbox"
                                                    id="termsAccepted"
                                                    name="termsAccepted"
                                                    checked={formData.termsAccepted}
                                                    onChange={handleChange}
                                                    style={{ width: "22px", height: "22px", cursor: "pointer" }}
                                                />
                                                <label className="form-check-label pt-1 fw-medium text-dark cp" htmlFor="termsAccepted" style={{ fontSize: "1rem", cursor: "pointer" }}>
                                                    I certify that I am a regular student of NEIP and the information provided above is correct and true.
                                                </label>
                                            </div>
                                            {errors.termsAccepted && <div className="text-danger small mt-2">{errors.termsAccepted}</div>}
                                        </div>

                                        {/* Submit Button - Premium Button */}
                                        <div className="col-12 mt-5">
                                            <button
                                                type="submit"
                                                className="btn w-100 py-3 text-white fw-bold shadow-sm position-relative overflow-hidden group btn-submit d-block mx-auto"
                                                style={{
                                                    backgroundColor: primaryGreen,
                                                    borderRadius: "15px",
                                                    fontSize: "1.1rem",
                                                    letterSpacing: "1px",
                                                    transition: "all 0.4s ease",
                                                    maxWidth: "300px"
                                                }}
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <><span className="spinner-border spinner-border me-2" role="status" aria-hidden="true"></span> Submitting...</>
                                                ) : (
                                                    <>
                                                        <i className="fas fa-paper-plane me-2"></i>
                                                        Submit
                                                    </>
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

            <style jsx>{`
                .tracking-tight { letter-spacing: -0.05em; }
                .fw-bold { font-weight: 700; }
                .shadow-2xl {
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                }
                .btn-submit:hover {
                    background-color: #1a4a08 !important;
                    transform: translateY(-5px);
                    box-shadow: 0 30px 60px -12px rgba(34, 93, 11, 0.45) !important;
                }
                .upload-container:hover {
                    border-color: ${primaryGreen} !important;
                    background: ${primaryGreen}05 !important;
                }
                .upload-container:hover .icon-circle {
                    transform: scale(1.1);
                    transition: transform 0.3s ease;
                }
                .input-group-text {
                    border-color: #dee2e6;
                }
                .form-control:focus, .form-select:focus {
                    border-color: ${primaryGreen};
                    box-shadow: 0 0 0 0.25rem ${primaryGreen}15;
                }
                .cp { cursor: pointer; }

                .form-control::placeholder, .form-select::placeholder {
                    font-weight: 300;
                    color: #94a3b8;
                    font-size: 0.95rem;
                    opacity: 0.8;
                }
                
                @media (max-width: 768px) {
                    .display-4 { font-size: 2.5rem; }
                    .card-body { padding: 1.5rem !important; }
                }
            `}</style>

        </div>
    );
};

export default ApplyScholarShipCard;
