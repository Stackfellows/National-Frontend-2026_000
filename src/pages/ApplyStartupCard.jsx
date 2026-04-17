import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { useCourses } from "../context/CoursesContext";
import { applyForStartupCard } from "../api/user";

const ApplyStartupCard = () => {
    const navigate = useNavigate();
    const { showError, showSuccess } = useModal();
    const [loading, setLoading] = useState(false);

    // Theme Colors - Honhaar Style
    const primaryBlue = "#1e3a8a";
    const lightBg = "#f8fafc";

    const [formData, setFormData] = useState({
        fullName: "",
        cnic: "",
        email: "",
        mobileNumber: "",
        businessName: "",
        province: "",
        district: "",
        startupCategory: "",
        termsAccepted: false,
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
        if (!formData.cnic.trim() || formData.cnic.length !== 13) newErrors.cnic = "Valid 13-digit CNIC is required";
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email is required";
        if (!formData.mobileNumber.trim()) newErrors.mobileNumber = "Mobile number is required";
        if (!formData.province) newErrors.province = "Province is required";
        if (!formData.district) newErrors.district = "District is required";
        if (!formData.termsAccepted) newErrors.termsAccepted = "You must accept the terms";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            showError("Please correct the errors in the form.");
            return;
        }

        setLoading(true);
        try {
            const response = await applyForStartupCard(formData);
            if (response.data && response.data.status === "success") {
                showSuccess("Your National Startup Card application has been submitted successfully!");
                navigate("/student-dashboard");
            }
        } catch (err) {
            const message = err.response?.data?.message || "Submission failed. Please try again.";
            showError(message);

            // If it's a payment blocked error, navigate to dashboard to show challan
            if (err.response?.status === 403) {
                navigate("/student-dashboard");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
            <div
                className="text-white py-5 shadow-sm text-center"
                style={{
                    background: `linear-gradient(135deg, ${primaryBlue} 0%, #0c1e45 100%)`,
                }}
            >
                <div className="container py-4">
                    <img style={{ width: "120px", filter: "brightness(0) invert(1)" }} src={Logo} alt="Logo" className="mb-4" />
                    <h1 className="fw-bold">National Startup Card Application</h1>
                    <p className="opacity-75 lead">Join Pakistan's biggest innovation ecosystem</p>
                </div>
            </div>

            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Full Name</label>
                                        <input name="fullName" value={formData.fullName} onChange={handleChange} className={`form-control ${errors.fullName ? "is-invalid" : ""}`} placeholder="As per CNIC" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">CNIC (13 Digits)</label>
                                        <input name="cnic" value={formData.cnic} onChange={handleChange} maxLength="13" className={`form-control ${errors.cnic ? "is-invalid" : ""}`} placeholder="1234567890123" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Email Address</label>
                                        <input name="email" type="email" value={formData.email} onChange={handleChange} className={`form-control ${errors.email ? "is-invalid" : ""}`} placeholder="email@example.com" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Mobile Number</label>
                                        <input name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} className={`form-control ${errors.mobileNumber ? "is-invalid" : ""}`} placeholder="03XXXXXXXXX" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">Province</label>
                                        <select name="province" value={formData.province} onChange={handleChange} className={`form-select ${errors.province ? "is-invalid" : ""}`}>
                                            <option value="">Select Province</option>
                                            <option>Punjab</option>
                                            <option>Sindh</option>
                                            <option>KPK</option>
                                            <option>Balochistan</option>
                                            <option>Gilgit Baltistan</option>
                                            <option>AJK</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold small text-uppercase text-muted">District</label>
                                        <input name="district" value={formData.district} onChange={handleChange} className={`form-control ${errors.district ? "is-invalid" : ""}`} placeholder="Your district" />
                                    </div>
                                    <div className="col-12 text-center mt-5">
                                        <div className="form-check d-inline-block text-start">
                                            <input className={`form-check-input ${errors.termsAccepted ? "is-invalid" : ""}`} type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} />
                                            <label className="form-check-label small fw-medium">
                                                I agree to the terms and conditions and state that all provided information is accurate.
                                            </label>
                                        </div>
                                    </div>
                                    <div className="col-12 mt-4 text-center">
                                        <button type="submit" disabled={loading} className="btn w-100 py-3 text-white fw-bold shadow-sm d-block mx-auto" style={{ backgroundColor: primaryBlue, borderRadius: "10px", maxWidth: "300px" }}>
                                            {loading ? "SUBMITTING..." : "Submit"}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplyStartupCard;
