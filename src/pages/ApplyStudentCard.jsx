import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { applyForScholarship } from "../api/public";
import { useCourses } from "../context/CoursesContext";
import AOS from "aos";
import "aos/dist/aos.css";

const ApplyStudentCard = () => {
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
    const primaryGreen = "#225d0b"; // Vibrant NEIP Green
    const accentOrange = "#f39c12"; // Energetic Student color
    const lightBg = "#f0f9ff"; // Light blue/cyan tint for learning vibe

    const [formData, setFormData] = useState({
        fullName: "",
        cnic: "",
        rollNumber: "",
        institutionName: "",
        currentCourse: "",
        email: "",
        mobileNumber: "",
        challanNumber: "",
        image: null,
        termsAccepted: false,
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
        
        const cnicRegex = /^\d{13}$/;
        if (!formData.cnic.trim()) {
            newErrors.cnic = "CNIC/B-Form is required";
        } else if (!cnicRegex.test(formData.cnic.replace(/[^\d]/g, ""))) {
            newErrors.cnic = "Please enter a valid 13-digit number";
        }

        if (!formData.institutionName.trim()) newErrors.institutionName = "Institution name is required";
        if (!formData.rollNumber.trim()) newErrors.rollNumber = "Your NEIP Roll Number is required";
        if (!formData.currentCourse.trim()) newErrors.currentCourse = "Please select your course";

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
                    if (key === "currentCourse") {
                        submitData.append("course", value);
                    } else {
                        submitData.append(key, value);
                    }
                }
            });

            await applyForScholarship(submitData);
            showSuccess("Student Startup Card application submitted successfully!");
            navigate("/");
        } catch (error) {
            showError(error.response?.data?.message || "Submission failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>

            {/* Student Form Hero */}
            <div
                className="text-white py-5 mb-5 shadow-lg"
                style={{
                    background: primaryGreen,


                    position: "relative",
                    overflow: "hidden",
                    borderBottom: `5px solid ${accentOrange}`

                }}
            >
                {/* Energetic Blobs */}
                <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "200px", height: "200px", background: accentOrange, borderRadius: "50%", opacity: 0.1, filter: "blur(40px)" }}></div>
                <div style={{ position: "absolute", bottom: "-50px", right: "-100px", width: "250px", height: "250px", background: "#fff", borderRadius: "50%", opacity: 0.05, filter: "blur(50px)" }}></div>

                <div className="container position-relative py-5" style={{ zIndex: 1 }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7 text-center text-lg-start" data-aos="fade-up">
                            <img
                                style={{ width: "100px", filter: "brightness(0) invert(1)", marginBottom: "1.5rem" }}
                                src={Logo}
                                alt="NEIP Logo"
                            />
                            <h1 className="display-4 fw-bold mb-3 tracking-tight">Student <span style={{ color: accentOrange }}>Startup Card</span></h1>
                            <p className="lead mb-0 fs-4 text-white opacity-90" style={{ maxWidth: "600px" }}>
                                Empower your educational journey. Apply for your National Startup Card to unlock 
                                scholarships, laptop facilitation, and professional IT training.
                            </p>
                        </div>
                        <div className="col-lg-5 text-center d-none d-lg-block" data-aos="zoom-out">
                            <div className="position-relative">
                                <img
                                    src="/images/ApplyCard.jpeg"
                                    alt="Student Card Illustration"
                                    className="img-fluid rounded-4 shadow-lg border border-white-50 border-1 p-2"
                                    style={{ 
                                        width: "100%", 
                                        maxWidth: "450px", 
                                        height: "auto", 
                                        objectFit: "contain",
                                        background: "rgba(255, 255, 255, 0.1)",
                                        backdropFilter: "blur(10px)",
                                        WebkitBackdropFilter: "blur(10px)"
                                    }}
                                />
                                <div style={{
                                    position: "absolute",
                                    top: "-15px", right: "-15px",
                                    background: accentOrange,
                                    color: "#fff",
                                    width: "75px", height: "75px",
                                    borderRadius: "50%",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontWeight: "800", fontSize: "0.85rem", textAlign: "center",
                                    boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)",
                                    border: "3px solid #fff",
                                    zIndex: 5
                                }}>
                                    2026<br/>NEW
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
                            <div className="card-header border-0 py-4 px-4 px-md-5 bg-white border-bottom">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h3 className="fw-bold text-dark mb-0 d-flex align-items-center">
                                        <span className="bg-primary-vibrant text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: "35px", height: "35px", fontSize: "0.9rem", backgroundColor: primaryGreen }}>
                                            <i className="fas fa-graduation-cap"></i>
                                        </span>
                                        Student Information
                                    </h3>
                                    <span className="badge bg-light text-muted fw-normal px-3 py-2 rounded-pill border">B-Form / CNIC Required</span>
                                </div>
                            </div>

                            <div className="card-body p-4 p-md-5 bg-white">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4 gx-md-5">
                                        {/* Full Name */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Full Name <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-user-graduate text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.fullName ? "is-invalid" : ""}`} type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="As per B-Form / CNIC" />
                                            </div>
                                            {errors.fullName && <div className="text-danger small mt-2">{errors.fullName}</div>}
                                        </div>

                                        {/* CNIC */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">CNIC / B-Form <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-id-badge text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.cnic ? "is-invalid" : ""}`} type="text" name="cnic" value={formData.cnic} onChange={handleChange} placeholder="13 digits no dashes" maxLength="13" />
                                            </div>
                                            {errors.cnic && <div className="text-danger small mt-2">{errors.cnic}</div>}
                                        </div>

                                        {/* Institution */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Institution Name <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-university text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.institutionName ? "is-invalid" : ""}`} type="text" name="institutionName" value={formData.institutionName} onChange={handleChange} placeholder="College/University Name" />
                                            </div>
                                            {errors.institutionName && <div className="text-danger small mt-2">{errors.institutionName}</div>}
                                        </div>

                                        {/* Roll No */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">NEIP Roll Number <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-barcode text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.rollNumber ? "is-invalid" : ""}`} type="text" name="rollNumber" value={formData.rollNumber} onChange={handleChange} placeholder="Your unique enrollment ID" />
                                            </div>
                                            {errors.rollNumber && <div className="text-danger small mt-2">{errors.rollNumber}</div>}
                                        </div>

                                        {/* Email */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Email Address <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-envelope text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.email ? "is-invalid" : ""}`} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="active@example.com" />
                                            </div>
                                            {errors.email && <div className="text-danger small mt-2">{errors.email}</div>}
                                        </div>

                                        {/* Mobile */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Active Mobile Number <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-mobile-alt text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.mobileNumber ? "is-invalid" : ""}`} type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="e.g. 03001234567" maxLength="11" />
                                            </div>
                                            {errors.mobileNumber && <div className="text-danger small mt-2">{errors.mobileNumber}</div>}
                                        </div>

                                        {/* Course Selection */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Select Enrolled Course <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-list text-muted"></i></span>
                                                <select className={`form-select border-start-0 ps-0 ${errors.currentCourse ? "is-invalid" : ""}`} name="currentCourse" value={formData.currentCourse} onChange={handleChange}>
                                                    <option value="">Under which program did you enroll?</option>
                                                    {availableCourses.map((c, i) => (
                                                        <option key={i} value={c.name}>{c.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            {errors.currentCourse && <div className="text-danger small mt-2">{errors.currentCourse}</div>}
                                        </div>

                                        {/* Challan No */}
                                        <div className="col-md-6">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Paid Challan Number <span className="text-danger">*</span></label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light border-end-0"><i className="fas fa-receipt text-muted"></i></span>
                                                <input className={`form-control border-start-0 ps-0 ${errors.challanNumber ? "is-invalid" : ""}`} type="text" name="challanNumber" value={formData.challanNumber} onChange={handleChange} placeholder="ID from your bank receipt" />
                                            </div>
                                            {errors.challanNumber && <div className="text-danger small mt-2">{errors.challanNumber}</div>}
                                        </div>

                                        {/* File Upload */}
                                        <div className="col-md-12">
                                            <label className="form-label fw-bold text-dark small text-uppercase mb-2">Upload Paid Challan Copy <span className="text-danger">*</span></label>
                                            <div className={`upload-container-student p-5 border-2 rounded-4 text-center bg-light position-relative ${errors.image ? "border-danger" : ""}`} style={{ borderStyle: "dashed", cursor: "pointer", transition: "all 0.3s ease" }}>
                                                <input className="form-control position-absolute inset-0 opacity-0 w-100 h-100" style={{ cursor: "pointer", zIndex: 2 }} type="file" name="image" onChange={handleChange} accept=".jpg,.jpeg,.png,.pdf" />
                                                <div className="position-relative" style={{ zIndex: 1 }}>
                                                    <div className="mb-3 mx-auto" style={{ width: "60px", height: "60px", display: "flex", alignItems: "center", justifyContent: "center", background: "#f39c1220", borderRadius: "50%", color: accentOrange }}>
                                                        <i className="fas fa-camera-retro fa-2x"></i>
                                                    </div>
                                                    <h5 className="fw-bold mb-2">{formData.image ? formData.image.name : "Capture or Upload Receipt"}</h5>
                                                    <p className="text-muted small">Max 10MB. Clear image or PDF preferred.</p>
                                                </div>
                                            </div>
                                            {errors.image && <div className="text-danger small mt-2">{errors.image}</div>}
                                        </div>

                                        {/* Terms */}
                                        <div className="col-12 mt-4">
                                            <div className="form-check p-4 rounded-4 border-2 bg-light border-white shadow-sm">
                                                <input className="form-check-input ms-0 me-3" type="checkbox" id="termsAccepted" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} style={{ width: "22px", height: "22px" }} />
                                                <label className="form-check-label pt-1 fw-bold" htmlFor="termsAccepted" style={{ color: primaryGreen }}>
                                                    I certify that I am a regular student of NEIP and the information provided above is correct.
                                                </label>
                                            </div>
                                            {errors.termsAccepted && <div className="text-danger small mt-2">{errors.termsAccepted}</div>}
                                        </div>

                                        {/* Submit Section */}
                                        <div className="col-12 mt-5">
                                            <button 
                                                type="submit" 
                                                className="btn w-100 py-3 text-white fw-bold shadow-sm position-relative overflow-hidden group btn-submit d-block mx-auto"
                                                style={{ 
                                                    background: `linear-gradient(135deg, ${primaryGreen}, #1a4308)`, 
                                                    borderRadius: "10px", 
                                                    fontSize: "clamp(1rem, 2.5vw, 1.1rem)", 
                                                    border: "1px solid rgba(255,255,255,0.1)", 
                                                    textTransform: "uppercase", 
                                                    letterSpacing: "1.5px",
                                                    transition: "all 0.3s ease",
                                                    maxWidth: "300px"
                                                }} 
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                ) : (
                                                    <>
                                                        <i className="fas fa-check-double me-2 d-none d-sm-inline"></i>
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
                .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
                .btn-student-submit:hover {
                    box-shadow: 0 15px 30px rgba(243, 156, 18, 0.45) !important;
                    transform: translateY(-3px);
                }
                .upload-container-student:hover {
                    border-color: ${accentOrange} !important;
                    background: #fdf6ec !important;
                }
                .form-control:focus, .form-select:focus {
                    border-color: ${accentOrange};
                    box-shadow: 0 0 0 0.25rem ${accentOrange}25;
                }
            `}</style>
        </div>
    );
};

export default ApplyStudentCard;
