import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { applyForScholarship } from "../api/public";
import AOS from "aos";
import "aos/dist/aos.css";

const ApplyBusinessCard = () => {
    const navigate = useNavigate();
    const { showError, showSuccess } = useModal();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    // Theme Colors
    const primaryGreen = "#225d0b"; // Official NEIP Green

    const lightBg = "#f8fafc"; 

    const [formData, setFormData] = useState({
        fullName: "",
        cnic: "",
        businessName: "",
        businessType: "",
        email: "",
        mobileNumber: "",
        businessAddress: "",
        challanNumber: "",
        image: null,
        termsAccepted: false,
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "CEO/Proprietor name is required";
        
        const cnicRegex = /^\d{13}$/;
        if (!formData.cnic.trim()) {
            newErrors.cnic = "CNIC is required";
        } else if (!cnicRegex.test(formData.cnic.replace(/[^\d]/g, ""))) {
            newErrors.cnic = "Please enter a valid 13-digit CNIC";
        }

        if (!formData.businessName.trim()) newErrors.businessName = "Business name is required";
        if (!formData.businessType.trim()) newErrors.businessType = "Please select a business type";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = "Business email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        const mobileRegex = /^03\d{9}$/;
        if (!formData.mobileNumber.trim()) {
            newErrors.mobileNumber = "Mobile number is required";
        } else if (!mobileRegex.test(formData.mobileNumber.replace(/[-\s]/g, ""))) {
            newErrors.mobileNumber = "Enter a valid mobile number (e.g., 03001234567)";
        }

        if (!formData.businessAddress.trim()) newErrors.businessAddress = "Business address is required";
        if (!formData.challanNumber.trim()) newErrors.challanNumber = "Challan number is required";
        if (!formData.image) newErrors.image = "Please upload your paid challan copy";
        if (!formData.termsAccepted) newErrors.termsAccepted = "You must accept the terms and conditions";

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
                    submitData.append(key, value);
                }
            });
            
            // Reusing existing API for simplicity, backend might need adjustment
            await applyForScholarship(submitData);
            showSuccess("Business Startup Card application submitted successfully!");
            navigate("/");
        } catch (error) {
            showError(error.response?.data?.message || "Submission failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

            {/* Business Form Hero */}
            <div
                className="text-white py-5 mb-5 shadow-lg"
                style={{
                    background: primaryGreen,


                    position: "relative",
                    overflow: "hidden",
                    borderBottom: "5px solid #C9A227"
                }}
            >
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
                            <h1 className="display-4 fw-bold mb-3 tracking-tight">Business <span style={{ color: "#C9A227" }}>Registration</span></h1>
                            <p className="lead mb-0 fs-4 text-white-50" style={{ maxWidth: "600px" }}>
                                Secure your official National Startup Card for Business. Gain access to funding, 
                                incubation networks, and national-level facilitation.
                            </p>
                        </div>
                        <div className="col-lg-5 text-center d-none d-lg-block" data-aos="zoom-in">
                            <div className="position-relative">
                                <img
                                    src="/images/Startup Card.png"
                                    alt="Business Card"
                                    className="img-fluid rounded-4 shadow-2xl border border-white-50 border-2"
                                    style={{ transform: "rotate(-2deg)", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}
                                />
                                <div style={{
                                    position: "absolute",
                                    bottom: "-20px", left: "-20px",
                                    background: "#C9A227",
                                    color: "#000",
                                    padding: "10px 25px",
                                    borderRadius: "50px",
                                    fontWeight: "bold",
                                    boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                                }}>
                                    CORPORATE EDITION
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mb-5 pb-5">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        {/* Application Form */}
                        <div className="card border-0 shadow-2xl rounded-5 overflow-hidden" data-aos="fade-up">
                            <div className="card-header border-0 py-4 px-4 px-md-5" style={{ background: "#fcfcfc" }}>
                                <div className="d-flex align-items-center justify-content-between">
                                    <h3 className="fw-bold text-dark mb-0 d-flex align-items-center">
                                        <span className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: "35px", height: "35px", fontSize: "0.9rem" }}>
                                            <i className="fas fa-briefcase"></i>
                                        </span>
                                        Business Details
                                    </h3>
                                    <span className="badge bg-light text-muted fw-normal px-3 py-2 rounded-pill border">B2B Registration Form</span>
                                </div>
                            </div>

                            <div className="card-body p-4 p-md-5 bg-white">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4 gx-md-5">
                                        {/* CEO Name */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">CEO / Proprietor Name <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-user-tie text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.fullName ? "is-invalid" : ""}`} type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full name as per CNIC" />
                                            </div>
                                            {errors.fullName && <div className="text-danger small mt-2">{errors.fullName}</div>}
                                        </div>

                                        {/* CNIC */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Personal CNIC <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-id-card text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.cnic ? "is-invalid" : ""}`} type="text" name="cnic" value={formData.cnic} onChange={handleChange} placeholder="13 digits no dashes" maxLength="13" />
                                            </div>
                                            {errors.cnic && <div className="text-danger small mt-2">{errors.cnic}</div>}
                                        </div>

                                        {/* Business Name */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Registered Business Name <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-building text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.businessName ? "is-invalid" : ""}`} type="text" name="businessName" value={formData.businessName} onChange={handleChange} placeholder="e.g. Acme Solutions Pvt Ltd" />
                                            </div>
                                            {errors.businessName && <div className="text-danger small mt-2">{errors.businessName}</div>}
                                        </div>

                                        {/* Business Type */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Business Industry <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-tag text-muted"></i></span>
                                                <select className={`form-select border-start-0 ps-0 ${errors.businessType ? "is-invalid" : ""}`} name="businessType" value={formData.businessType} onChange={handleChange}>
                                                    <option value="">Select Industry</option>
                                                    <option value="IT/Software">IT & Software</option>
                                                    <option value="E-commerce">E-commerce</option>
                                                    <option value="Manufacturing">Manufacturing</option>
                                                    <option value="Services">Professional Services</option>
                                                    <option value="Retail">Retail / Wholesale</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                            {errors.businessType && <div className="text-danger small mt-2">{errors.businessType}</div>}
                                        </div>

                                        {/* Email */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Business Email <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-envelope text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.email ? "is-invalid" : ""}`} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="contact@yourbusiness.com" />
                                            </div>
                                            {errors.email && <div className="text-danger small mt-2">{errors.email}</div>}
                                        </div>

                                        {/* Mobile */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Primary Contact No <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-phone text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.mobileNumber ? "is-invalid" : ""}`} type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="e.g. 03001234567" maxLength="11" />
                                            </div>
                                            {errors.mobileNumber && <div className="text-danger small mt-2">{errors.mobileNumber}</div>}
                                        </div>

                                        {/* Address */}
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Office / Business Address <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-map-marker-alt text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.businessAddress ? "is-invalid" : ""}`} type="text" name="businessAddress" value={formData.businessAddress} onChange={handleChange} placeholder="Complete physical address of your business" />
                                            </div>
                                            {errors.businessAddress && <div className="text-danger small mt-2">{errors.businessAddress}</div>}
                                        </div>

                                        {/* Challan No */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Registration Challan No <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-receipt text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.challanNumber ? "is-invalid" : ""}`} type="text" name="challanNumber" value={formData.challanNumber} onChange={handleChange} placeholder="10-digit ID from paid challan" />
                                            </div>
                                            {errors.challanNumber && <div className="text-danger small mt-2">{errors.challanNumber}</div>}
                                        </div>

                                        {/* File Upload */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Upload Paid Challan Copy <span className="text-danger">*</span></label>
                                            <div className={`upload-container p-5 border-2 rounded-4 text-center bg-light position-relative ${errors.image ? "border-danger" : ""}`} style={{ borderStyle: "dashed", cursor: "pointer" }}>
                                                <input className="form-control position-absolute inset-0 opacity-0 w-100 h-100" style={{ cursor: "pointer", zIndex: 2 }} type="file" name="image" onChange={handleChange} accept=".jpg,.jpeg,.png,.pdf" />
                                                <div className="position-relative" style={{ zIndex: 1 }}>
                                                    <i className="fas fa-file-invoice-dollar fa-3x mb-3" style={{ color: primaryGreen }}></i>
                                                    <h5 className="fw-bold mb-2">{formData.image ? formData.image.name : "Select your challan receipt"}</h5>
                                                    <p className="text-muted small">Max file size: 10MB. Formats: PDF, PNG, JPG</p>
                                                </div>
                                            </div>
                                            {errors.image && <div className="text-danger small mt-2">{errors.image}</div>}
                                        </div>

                                        {/* Terms */}
                                        <div className="col-12 mt-4">
                                            <div className="form-check p-4 rounded-4 border bg-white">
                                                <input className="form-check-input ms-0 me-3" type="checkbox" id="termsAccepted" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} style={{ width: "22px", height: "22px" }} />
                                                <label className="form-check-label pt-1 fw-medium" htmlFor="termsAccepted">
                                                    I confirm that the business information provided is authentic and I represent this entity.
                                                </label>
                                            </div>
                                            {errors.termsAccepted && <div className="text-danger small mt-2">{errors.termsAccepted}</div>}
                                        </div>

                                        {/* Submit */}
                                        <div className="col-12 mt-5">
                                            <button type="submit" className="btn w-100 py-3 text-white fw-bold shadow-sm btn-submit d-block mx-auto" style={{ backgroundColor: primaryGreen, borderRadius: "15px", fontSize: "1.1rem", maxWidth: "300px" }} disabled={loading}>
                                                {loading ? <span className="spinner-border spinner-border me-2"></span> : "Submit"}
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
                .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
                .btn-submit:hover {
                    background-color: #000 !important;
                    transform: translateY(-5px);
                }
                .upload-container:hover {
                    border-color: ${primaryGreen} !important;
                    background: ${primaryGreen}05 !important;
                }
                .form-control:focus, .form-select:focus {
                    border-color: ${primaryGreen};
                    box-shadow: 0 0 0 0.25rem ${primaryGreen}15;
                }
            `}</style>
        </div>
    );
};

export default ApplyBusinessCard;
