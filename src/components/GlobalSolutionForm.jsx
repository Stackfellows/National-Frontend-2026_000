import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useModal } from "../context/ModalContext";
import { getUserProfile } from "../api/user";
import { applyForGlobalSolution } from "../api/globalSolution";
import { useCourses } from "../context/CoursesContext";
import { useAuth } from "../context/AuthContext";

const GlobalSolutionForm = ({ type }) => {
    const navigate = useNavigate();
    const { availableCourses } = useCourses();
    const { showError, showSuccess } = useModal();
    const { user: authUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(true);
    const [isPaid, setIsPaid] = useState(false);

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

    useEffect(() => {
        const checkPaymentStatus = async () => {
            if (!authUser) {
                setProfileLoading(false);
                return;
            }

            try {
                const response = await getUserProfile();
                const profileData = response.data.data;
                const paid = profileData.challans?.paidAmount > 0;
                setIsPaid(paid);

                if (profileData.user) {
                    setFormData(prev => ({
                        ...prev,
                        fullName: profileData.user.fullName || "",
                        cnic: profileData.user.cnic || "",
                        email: profileData.user.email || "",
                        mobileNumber: profileData.user.mobile || "",
                        rollNumber: profileData.user.rollNumber || "",
                    }));
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setProfileLoading(false);
            }
        };

        checkPaymentStatus();
    }, [authUser]);

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";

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

        if (!formData.challanNumber.trim()) newErrors.challanNumber = "Challan number is required";
        if (!formData.firstCourse.trim()) newErrors.firstCourse = "Please select your primary course";
        if (!formData.image) newErrors.image = "Please upload your paid challan (JPG, PNG, or PDF)";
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

        if (!isPaid) {
            showError("Your fee status is not paid. You cannot apply until your fee is paid.");
            return;
        }

        if (!validateForm()) {
            showError("Please fill all required fields correctly");
            return;
        }

        setLoading(true);

        try {
            const submitData = new FormData();
            submitData.append("solutionType", type);
            Object.entries(formData).forEach(([key, value]) => {
                if (value !== null && value !== undefined && value !== "") {
                    if (key === "firstCourse") {
                        submitData.append("course", value);
                    } else {
                        submitData.append(key, value);
                    }
                }
            });

            await applyForGlobalSolution(submitData);
            showSuccess(`Global Solutions (${type}) application submitted successfully!`);
            navigate("/student-dashboard");
        } catch (error) {
            showError(error.response?.data?.message || "Submission failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (profileLoading) {
        return (
            <div className="py-5 text-center bg-white rounded-4 shadow-sm border-0">
                <div className="spinner-border text-success mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted fw-medium">Verifying your eligibility...</p>
            </div>
        );
    }

    if (!authUser) {
        return (
            <div className="card border-0 shadow-2xl rounded-5 overflow-hidden mb-5">
                <div className="card-body p-5 text-center bg-white d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "400px" }}>
                    <div className="mb-4" style={{ width: "80px", height: "80px", background: "#f8fafc", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <i className="fas fa-user-lock text-secondary fa-2x"></i>
                    </div>
                    <h3 className="fw-bold text-dark mb-3">Login Required</h3>
                    <p className="text-muted mb-4" style={{ maxWidth: "450px" }}>
                        You must be logged in to apply for the National Startup Card.
                    </p>
                    <button 
                        onClick={() => navigate('/login')} 
                        className="btn text-white px-4 py-2 fw-bold"
                        style={{ background: "#225d0b", borderRadius: "8px" }}
                    >
                        Login Now
                    </button>
                </div>
            </div>
        );
    }

    if (!isPaid) {
        return (
            <div className="card border-0 shadow-2xl rounded-5 overflow-hidden mb-5">
                <div className="card-body p-5 text-center bg-white d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "400px" }}>
                    <div className="mb-4" style={{ width: "80px", height: "80px", background: "#fef2f2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <i className="fas fa-lock text-danger fa-2x"></i>
                    </div>
                    <h3 className="fw-bold text-dark mb-3">Admission Fee Required</h3>
                    <p className="text-muted mb-4" style={{ maxWidth: "450px" }}>
                        You cannot apply for Global Solutions until your admission fee has been paid and verified.
                    </p>
                    <button 
                        onClick={() => navigate('/student-dashboard')} 
                        className="btn text-white px-4 py-2 fw-bold"
                        style={{ background: "#225d0b", borderRadius: "8px" }}
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="card border-0 shadow-2xl rounded-5 overflow-hidden mb-5">
            <div className="card-header border-0 py-4 px-4 px-md-5 d-flex align-items-center justify-content-between"
                style={{ background: "linear-gradient(to right, #ffffff, #f8fafc)", borderBottom: "1px solid #edf2f7" }}>
                <div>
                    <h3 className="fw-bold text-dark mb-1 d-flex align-items-center">
                        <i className="fas fa-file-signature me-3 text-success"></i>
                        Application Form
                    </h3>
                    <p className="text-muted small mb-0">Please provide accurate information as per your official documents.</p>
                </div>
                <div className="d-none d-md-block">
                    <span className="badge rounded-pill px-3 py-2 text-success fw-bold" style={{ background: "#e6f4ea", fontSize: "0.8rem" }}>
                        <i className="fas fa-shield-alt me-1"></i> SECURE ENROLLMENT
                    </span>
                </div>
            </div>

            <div className="card-body p-4 p-md-5 bg-white">
                <form onSubmit={handleSubmit}>
                    {/* Section 1: Personal Verification */}
                    <div className="govt-section mb-5">
                        <div className="govt-section-header">
                            <div className="step-number">1</div>
                            <h5 className="section-title">Personal Verification</h5>
                        </div>

                        <div className="row g-4 mt-1">
                            {/* Full Name */}
                            <div className="col-md-6">
                                <label className="govt-label">Full Name (As per CNIC) <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="far fa-user input-icon"></i>
                                    <input
                                        className={`govt-input ${errors.fullName ? "is-invalid" : ""}`}
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                {errors.fullName && <div className="text-danger small mt-2 fw-bold">{errors.fullName}</div>}
                            </div>

                            {/* CNIC */}
                            <div className="col-md-6">
                                <label className="govt-label">CNIC Number <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="far fa-id-card input-icon"></i>
                                    <input
                                        className={`govt-input ${errors.cnic ? "is-invalid" : ""}`}
                                        type="text"
                                        name="cnic"
                                        value={formData.cnic}
                                        onChange={handleChange}
                                        placeholder="13 digits (no dashes)"
                                        maxLength="13"
                                    />
                                </div>
                                {errors.cnic && <div className="text-danger small mt-2 fw-bold">{errors.cnic}</div>}
                            </div>

                            {/* Email */}
                            <div className="col-md-6">
                                <label className="govt-label">Email Address <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="far fa-envelope input-icon"></i>
                                    <input
                                        className={`govt-input ${errors.email ? "is-invalid" : ""}`}
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="active@example.com"
                                    />
                                </div>
                                {errors.email && <div className="text-danger small mt-2 fw-bold">{errors.email}</div>}
                            </div>

                            {/* Mobile */}
                            <div className="col-md-6">
                                <label className="govt-label">Mobile Number <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="fas fa-mobile-alt input-icon"></i>
                                    <input
                                        className={`govt-input ${errors.mobileNumber ? "is-invalid" : ""}`}
                                        type="text"
                                        name="mobileNumber"
                                        value={formData.mobileNumber}
                                        onChange={handleChange}
                                        placeholder="03xxxxxxxxx"
                                        maxLength="11"
                                    />
                                </div>
                                {errors.mobileNumber && <div className="text-danger small mt-2 fw-bold">{errors.mobileNumber}</div>}
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Academic & Payment Details */}
                    <div className="govt-section mb-5">
                        <div className="govt-section-header">
                            <div className="step-number">2</div>
                            <h5 className="section-title">Program & Payment</h5>
                        </div>

                        <div className="row g-4 mt-1">
                            {/* Roll Number */}
                            <div className="col-md-6">
                                <label className="govt-label">NEIP Roll Number (Optional)</label>
                                <div className="govt-input-wrapper">
                                    <i className="fas fa-hashtag input-icon"></i>
                                    <input
                                        className="govt-input"
                                        type="text"
                                        name="rollNumber"
                                        value={formData.rollNumber}
                                        onChange={handleChange}
                                        placeholder="Enter your roll no"
                                    />
                                </div>
                            </div>

                            {/* Challan No */}
                            <div className="col-md-6">
                                <label className="govt-label">Paid Challan ID <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="fas fa-receipt input-icon"></i>
                                    <input
                                        className={`govt-input ${errors.challanNumber ? "is-invalid" : ""}`}
                                        type="text"
                                        name="challanNumber"
                                        value={formData.challanNumber}
                                        onChange={handleChange}
                                        placeholder="Enter 10-digit ID"
                                    />
                                </div>
                                {errors.challanNumber && <div className="text-danger small mt-2 fw-bold">{errors.challanNumber}</div>}
                            </div>

                            {/* Course Selection */}
                            <div className="col-12">
                                <label className="govt-label">Enrolled Program <span className="text-danger">*</span></label>
                                <div className="govt-input-wrapper">
                                    <i className="fas fa-book-reader input-icon"></i>
                                    <select
                                        className={`govt-input ${errors.firstCourse ? "is-invalid" : ""}`}
                                        name="firstCourse"
                                        value={formData.firstCourse}
                                        onChange={handleChange}
                                        style={{ appearance: "none" }}
                                    >
                                        <option value="">Under which program did you enroll?</option>
                                        {availableCourses.map((c, i) => (
                                            <option key={i} value={c.name}>{c.name}</option>
                                        ))}
                                    </select>
                                    <i className="fas fa-chevron-down position-absolute" style={{ right: "16px", top: "50%", transform: "translateY(-50%)", color: "#64748b", pointerEvents: "none" }}></i>
                                </div>
                                {errors.firstCourse && <div className="text-danger small mt-2 fw-bold">{errors.firstCourse}</div>}
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Document Upload */}
                    <div className="govt-section mb-5">
                        <div className="govt-section-header">
                            <div className="step-number">3</div>
                            <h5 className="section-title">Document Upload</h5>
                        </div>

                        <div className={`upload-zone-govt mt-1 ${errors.image ? "border-danger" : ""}`}>
                            <input
                                className="position-absolute inset-0 w-100 h-100 cp opacity-0"
                                type="file"
                                name="image"
                                onChange={handleChange}
                                accept=".jpg,.jpeg,.png,.pdf"
                                style={{ left: 0, top: 0, zIndex: 10 }}
                            />
                            <div className="upload-icon-box">
                                <i className={`fas ${formData.image ? "fa-file-check" : "fa-cloud-upload-alt"} fa-2x`}></i>
                            </div>
                            <h5 className="fw-bold mb-2 text-dark">{formData.image ? formData.image.name : "Upload Paid Challan Copy"}</h5>
                            <p className="text-muted small mb-0 fw-medium">Max file size: 10MB. Formats: PDF, PNG, JPG</p>
                        </div>
                        {errors.image && <div className="text-danger small mt-2 fw-bold">{errors.image}</div>}
                    </div>

                    {/* Final Consent */}
                    <div className="consent-box mb-5">
                        <div className="form-check d-flex align-items-start">
                            <input
                                className="form-check-input flex-shrink-0 mt-1 shadow-none"
                                type="checkbox"
                                id="termsAccepted"
                                name="termsAccepted"
                                checked={formData.termsAccepted}
                                onChange={handleChange}
                                style={{ width: "22px", height: "22px", cursor: "pointer", border: "2px solid #cbd5e1" }}
                            />
                            <label className="form-check-label ms-3 fw-bold text-dark cp lh-base" htmlFor="termsAccepted" style={{ fontSize: "0.95rem" }}>
                                I certify that I am a regular student of NEIP and the information provided above is correct. I understand that providing false information will lead to immediate disqualification.
                            </label>
                        </div>
                        {errors.termsAccepted && <div className="text-danger small mt-3 ms-4 ps-2 fw-bold">{errors.termsAccepted}</div>}
                    </div>

                    {/* Submit Button */}
                    <div className="text-center mt-5">
                        <button
                            type="submit"
                            className="govt-submit-btn cp mx-auto d-flex align-items-center justify-content-center gap-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <><span className="spinner-border spinner-border-sm"></span> Processing...</>
                            ) : (
                                <><i className="fas fa-paper-plane"></i> Submit Application</>
                            )}
                        </button>
                    </div>
                </form>
            </div>
            
            <style jsx>{`
                .cp { cursor: pointer; }
                
                /* Govt Form Styling */
                .govt-section-header {
                    display: flex;
                    align-items: center;
                    border-bottom: 2px solid #225d0b;
                    padding-bottom: 12px;
                    margin-bottom: 20px;
                }
                .step-number {
                    background: #225d0b;
                    color: white;
                    font-weight: 800;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    margin-right: 15px;
                    font-size: 1.1rem;
                    box-shadow: 0 4px 6px rgba(34, 93, 11, 0.2);
                }
                .section-title {
                    color: #0c1e45;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin: 0;
                    font-size: 1.1rem;
                }
                .govt-label {
                    font-weight: 800;
                    color: #1e293b;
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 0.8px;
                    margin-bottom: 8px;
                    display: block;
                }
                .govt-input-wrapper {
                    position: relative;
                }
                .input-icon {
                    position: absolute;
                    left: 16px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #64748b;
                    z-index: 5;
                    font-size: 1.1rem;
                }
                .govt-input {
                    width: 100%;
                    border: 2px solid #cbd5e1;
                    border-radius: 6px;
                    padding: 14px 16px 14px 45px;
                    font-size: 1rem;
                    font-weight: 600;
                    color: #0f172a;
                    background-color: #f8fafc;
                    transition: all 0.2s ease-in-out;
                }
                .govt-input::placeholder {
                    color: #94a3b8;
                    font-weight: 500;
                }
                .govt-input:focus {
                    border-color: #225d0b;
                    background-color: #ffffff;
                    box-shadow: 0 0 0 4px rgba(34, 93, 11, 0.15);
                    outline: none;
                }
                .govt-input.is-invalid {
                    border-color: #dc3545;
                    background-color: #fff5f5;
                }
                .govt-input.is-invalid:focus {
                    box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.15);
                }
                .upload-zone-govt {
                    border: 2px dashed #cbd5e1;
                    background-color: #f8fafc;
                    border-radius: 8px;
                    padding: 40px 20px;
                    text-align: center;
                    transition: all 0.3s ease;
                    position: relative;
                    cursor: pointer;
                }
                .upload-zone-govt:hover {
                    border-color: #225d0b;
                    background-color: #f0fdf4;
                }
                .upload-icon-box {
                    width: 60px;
                    height: 60px;
                    background: white;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 15px;
                    color: #225d0b;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
                }
                .consent-box {
                    background: #f1f5f9;
                    border-left: 4px solid #C9A227;
                    padding: 20px;
                    border-radius: 0 8px 8px 0;
                }
                .govt-submit-btn {
                    background: linear-gradient(135deg, #225d0b 0%, #154205 100%);
                    color: white;
                    border: none;
                    border-radius: 6px;
                    padding: 16px 40px;
                    font-size: 1.15rem;
                    font-weight: 800;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    box-shadow: 0 10px 20px rgba(34, 93, 11, 0.3);
                    transition: all 0.3s ease;
                    width: 100%;
                    max-width: 400px;
                }
                .govt-submit-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 15px 30px rgba(34, 93, 11, 0.4);
                }
                .govt-submit-btn:disabled {
                    background: #94a3b8;
                    box-shadow: none;
                    cursor: not-allowed;
                }

                @media (max-width: 768px) {
                    .upload-zone-govt { padding: 2rem 1rem !important; }
                    .govt-submit-btn { max-width: 100%; }
                }
            `}</style>
        </div>
    );
};

export default GlobalSolutionForm;
