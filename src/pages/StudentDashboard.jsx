import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserProfile, downloadChallan, verifyChallanStatus } from "../api/user";
import { useModal } from "../context/ModalContext";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const { showError, showSuccess } = useModal();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [verifying, setVerifying] = useState(false);

    // Theme Colors
    const primaryGreen = "#225d0b";
    const primaryGold = "#C9A227";
    const darkBlue = "#1e293b";
    const lightBg = "#f8fafc";

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getUserProfile();
                setProfile(response.data.data);
            } catch (error) {
                console.error("Error fetching profile:", error);
                showError("Failed to load dashboard data. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [showError]);

    const fetchUpdatedProfile = async () => {
        try {
            const response = await getUserProfile();
            setProfile(response.data.data);
        } catch (error) {
            console.error("Error refreshing profile:", error);
        }
    };

    const handleVerifyPayment = async () => {
        if (verifying) return;

        setVerifying(true);
        try {
            const response = await verifyChallanStatus();
            if (response.data.status === "success" && response.data.data.paid) {
                showSuccess(response.data.message || "Payment verified successfully!");
                await fetchUpdatedProfile();
            } else {
                showError(response.data.message || "Payment verification pending.");
            }
        } catch (error) {
            console.error("Verification error:", error);
            const message = error.response?.data?.message || "Failed to communicate with the bank API. Please try again later.";
            showError(message);
        } finally {
            setVerifying(false);
        }
    };

    const [downloading, setDownloading] = useState(false);

    const handleDownloadChallan = async () => {
        if (downloading) return;
        setDownloading(true);
        try {
            const response = await downloadChallan();
            if (response.data.status === "success") {
                const BASE_URL = process.env.REACT_APP_API_URL || "https://backend.neip.org.pk";
                const fileUrl = response.data.data.fileUrl;
                const fullUrl = `${BASE_URL}${fileUrl}`;
                window.open(fullUrl, '_blank');
                showSuccess("Challan downloaded successfully!");
            } else {
                showError("Failed to download challan.");
            }
        } catch (error) {
            console.error("Download error:", error);
            showError("Failed to download challan. Please try again.");
        } finally {
            setDownloading(false);
        }
    };


    if (loading) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center">
                <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    const student = profile?.user;
    const challans = profile?.challans;
    const isTestPassed = student?.testPassed;
    const isPaid = challans?.paidAmount > 0;

    return (
        <div style={{ backgroundColor: lightBg, minHeight: "100vh", paddingTop: "80px" }}>
            <main className="container py-5">
                <div className="row g-4">
                    {/* Welcome Header */}
                    <div className="col-12 mb-2">
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center bg-white p-4 rounded-4 shadow-sm border-start border-4 gap-3 text-center text-md-start" style={{ borderColor: primaryGreen }}>
                            <div>
                                <h1 className="fs-3 fw-bold mb-1" style={{ color: darkBlue }}>Welcome back, {student?.fullName}</h1>
                                <p className="text-muted mb-0 fw-medium small">Candidate Portal â€¢ NEIP â€“ National E-Commerce & Incubation Program</p>
                            </div>
                            <button onClick={logout} className="btn btn-outline-danger rounded-pill px-4 fw-semibold w-100 w-md-auto">
                                <i className="fas fa-sign-out-alt me-2"></i>Sign Out
                            </button>
                        </div>
                    </div>

                    {/* Progress Stepper */}
                    <div className="col-12 mb-4">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="card-body p-4 bg-white">
                                <h5 className="fw-bold mb-4" style={{ color: darkBlue }}>Application Progress</h5>
                                <div className="d-flex align-items-center justify-content-between position-relative stepper-container flex-wrap flex-md-nowrap gap-4 gap-md-0">
                                    {/* Line connecting steps - Hidden on mobile stack */}
                                    <div className="position-absolute top-50 start-0 translate-middle-y w-100 bg-light d-none d-md-block" style={{ height: '3px', zIndex: 0 }}></div>
                                    <div
                                        className="position-absolute top-50 start-0 translate-middle-y bg-success transition-all d-none d-md-block"
                                        style={{
                                            height: '3px',
                                            width: isTestPassed ? (isPaid ? '100%' : '50%') : '0%',
                                            zIndex: 0,
                                            transition: 'width 0.5s ease'
                                        }}
                                    ></div>

                                    {/* Step 1: Registration */}
                                    <div className="text-center position-relative flex-grow-1 flex-md-grow-0" style={{ zIndex: 1, minWidth: '80px' }}>
                                        <div className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 shadow-sm bg-success text-white" style={{ width: '40px', height: '40px' }}>
                                            <i className="fas fa-check"></i>
                                        </div>
                                        <div className="small fw-bold">Registration</div>
                                        <div className="text-success x-small fw-bold">COMPLETED</div>
                                    </div>

                                    {/* Step 2: Admission Test */}
                                    <div className="text-center position-relative flex-grow-1 flex-md-grow-0" style={{ zIndex: 1, minWidth: '80px' }}>
                                        <div
                                            className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 shadow-sm transition-all ${isTestPassed ? 'bg-success text-white' : 'bg-white text-success border border-success border-2'}`}
                                            style={{ width: '40px', height: '40px' }}
                                        >
                                            {isTestPassed ? <i className="fas fa-check"></i> : <i className="fas fa-pen-nib"></i>}
                                        </div>
                                        <div className="small fw-bold">Admission Test</div>
                                        <div className={`x-small fw-bold ${isTestPassed ? 'text-success' : 'text-primary'}`}>
                                            {isTestPassed ? 'COMPLETED' : 'IN PROGRESS'}
                                        </div>
                                    </div>

                                    {/* Step 3: Enrollment */}
                                    <div className="text-center position-relative flex-grow-1 flex-md-grow-0" style={{ zIndex: 1, minWidth: '80px' }}>
                                        <div
                                            className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 shadow-sm transition-all ${isPaid ? 'bg-success text-white' : (isTestPassed ? 'bg-white text-success border border-success border-2' : 'bg-light text-muted border border-2')}`}
                                            style={{ width: '40px', height: '40px' }}
                                        >
                                            {isPaid ? <i className="fas fa-check"></i> : <i className="fas fa-file-invoice-dollar"></i>}
                                        </div>
                                        <div className="small fw-bold">Enrollment</div>
                                        <div className={`x-small fw-bold ${isPaid ? 'text-success' : (isTestPassed ? 'text-primary' : 'text-muted')}`}>
                                            {isPaid ? 'COMPLETED' : (isTestPassed ? 'ACTION REQUIRED' : 'LOCKED')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Success Message & Benefits (Only if test passed and not paid) */}
                    {isTestPassed && !isPaid && (
                        <div className="col-12 mb-4">
                            <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)' }}>
                                <div className="card-body p-4 p-md-5">
                                    <div className="row align-items-center">
                                        <div className="col-lg-8">
                                            <div className="d-flex align-items-center gap-3 mb-4">
                                                <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                                                    <i className="fas fa-trophy fa-lg"></i>
                                                </div>
                                                <h2 className="fw-bold m-0" style={{ color: primaryGreen }}>Congratulations! Youâ€™ve Successfully Passed the Admission Test</h2>
                                            </div>

                                            <p className="fs-5 text-dark mb-4" style={{ lineHeight: '1.6', opacity: 0.9 }}>
                                                We are thrilled to inform you that you have successfully cleared the <strong>NEIP - National Ecommerce & Incubation Program</strong> Admission Test.
                                                Now you are eligible for a <strong>Startup Card</strong>. To confirm your seat & proceed with your enrolled course.
                                                All the courses under the NEIP Startup Card are <strong>100% free</strong>, but the application processing fee is necessary to complete your application.
                                                Your processing fee will be reimbursed if you achieve above 85% Marks in the final evaluation test under the policy of NEIP.
                                            </p>

                                            <div className="p-3 rounded-3 bg-success-subtle border border-success-subtle mb-4">
                                                <p className="fw-bold text-success mb-0">
                                                    <i className="fas fa-rocket me-2"></i> Youâ€™re just one step away from receiving your Startup Card!
                                                </p>
                                            </div>
                                        </div>
                                        <div className="col-lg-4">
                                            <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
                                                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: darkBlue }}>
                                                    <span className="text-warning">âš¡</span> Benefits of the Startup Card:
                                                </h5>
                                                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                                                    {[
                                                        "Access to Advanced IT Courses",
                                                        "Laptop Scheme",
                                                        "Solar Scheme",
                                                        "Access to Taleem Finance",
                                                        "Access to Study Abroad Free Consultancy",
                                                        "Hands-On Learning with Global Curriculum",
                                                        "Career Guidance & Freelancing Support"
                                                    ].map((benefit, i) => (
                                                        <li key={i} className="d-flex align-items-start gap-2 small fw-medium text-muted">
                                                            <i className="fas fa-check-circle text-success mt-1" style={{ fontSize: '0.85rem' }}></i>
                                                            {benefit}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Profile & Info Cards */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-header bg-white border-0 pt-4 px-4">
                                <h5 className="fw-bold mb-0">Profile Information</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="text-center mb-4">
                                    <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: "90px", height: "90px", border: `2px solid ${primaryGreen}` }}>
                                        <i className="fas fa-user-shield fa-3x" style={{ color: primaryGreen }}></i>
                                    </div>
                                    <h6 className="fw-bold mb-0" style={{ color: darkBlue }}>{student?.fullName}</h6>
                                    <span className="badge rounded-pill bg-success px-3 py-2 mt-2" style={{ fontSize: "0.75rem" }}>OFFICIAL CANDIDATE</span>
                                </div>

                                <div className="d-flex flex-column gap-3 mt-4">
                                    <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                        <span className="text-muted">Roll Number</span>
                                        <span className="fw-semibold">{student?.rollNumber || "N/A"}</span>
                                    </div>
                                    <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                        <span className="text-muted">CNIC</span>
                                        <span className="fw-semibold">{student?.cnic || "N/A"}</span>
                                    </div>
                                    <div className="d-flex justify-content-between py-2 border-bottom border-light">
                                        <span className="text-muted">Email</span>
                                        <span className="fw-semibold">{student?.email || "N/A"}</span>
                                    </div>
                                    <div className="d-flex justify-content-between py-2">
                                        <span className="text-muted">Mobile</span>
                                        <span className="fw-semibold">{student?.mobile || "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="row g-4">
                            {/* Academic Status Card */}
                            <div className="col-12">
                                <div className="card border-0 shadow-sm rounded-4">
                                    <div className="card-header bg-white border-0 pt-4 px-4">
                                        <h5 className="fw-bold mb-0">Academic Status</h5>
                                    </div>
                                    <div className="card-body p-4">
                                        <div className="row g-3">
                                            {student?.courses?.map((course, idx) => (
                                                <div key={idx} className="col-md-6">
                                                    <div className="p-3 rounded-3 bg-light border-start border-4" style={{ borderColor: primaryGreen }}>
                                                        <small className="text-muted d-block">Enrolled Course {idx + 1}</small>
                                                        <span className="fw-bold">{course}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Step 2 CTA: Admission Test */}
                                        <div className={`mt-4 p-4 rounded-4 border ${isTestPassed ? 'bg-light border-success-subtle' : 'bg-white border-warning-subtle shadow-sm'}`}>
                                            <div className="d-flex flex-column flex-md-row align-items-center gap-4 text-center text-md-start">
                                                <div className={`${isTestPassed ? 'bg-success' : 'bg-warning'} text-white p-3 rounded-4 shadow-sm`} style={{ width: "60px", height: "60px", minWidth: "60px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    <i className={`fas ${isTestPassed ? 'fa-shield-alt' : 'fa-exclamation-triangle'} fa-lg`}></i>
                                                </div>
                                                <div className="flex-grow-1">
                                                    <h6 className="mb-1 fw-bold" style={{ color: darkBlue }}>Step 2: NEIP Admission Test</h6>
                                                    <p className="small mb-0 text-muted fw-medium">
                                                        {isTestPassed ? "Verification complete. You've successfully passed the evalutaion." : "Your theoretical evaluation is pending. You must pass this test to proceed."}
                                                    </p>
                                                </div>
                                                {!isTestPassed && (
                                                    <Link to="/admission-test" className="btn btn-success rounded-pill px-4 fw-bold shadow-sm w-100 w-md-auto" style={{ backgroundColor: primaryGreen }}>
                                                        START TEST <i className="fas fa-arrow-right ms-2"></i>
                                                    </Link>
                                                )}
                                                {isTestPassed && (
                                                    <div className="text-md-end">
                                                        <div className="text-success fw-bold small mb-1">CERTIFIED</div>
                                                        <span className="badge rounded-pill bg-success px-3">PASSED</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Step 3 CTA: Enrollment & Challan */}
                            <div className="col-12">
                                {isTestPassed ? (
                                    <div
                                        className="card border-0 shadow-lg rounded-4 overflow-hidden position-relative"
                                        style={{
                                            background: isPaid ? '#10b981' : primaryGreen,
                                            transition: "all 0.3s ease"
                                        }}
                                    >
                                        {/* Background icon removed as requested */}

                                        <div className="card-body p-4 p-md-5 text-white position-relative">
                                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-4">
                                                <div className="d-flex align-items-center flex-sm-row flex-column text-sm-start text-center gap-4">
                                                    <div
                                                        className="bg-white bg-opacity-20 p-4 rounded-4 shadow-sm"
                                                        style={{ backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.2)" }}
                                                    >
                                                        <i className={`fas ${isPaid ? 'fa-check-double' : 'fa-file-invoice-dollar'} fa-3x`}></i>
                                                    </div>
                                                    <div>
                                                        <h3 className="fw-bold mb-1 text-white" style={{ fontSize: "1.75rem", letterSpacing: "-0.5px" }}>Step 3: Enrollment Confirmation</h3>
                                                        <p className="mb-3 text-white fw-medium">
                                                            {isPaid ? "Congratulations! Your seat is secured and enrollment is complete." : "Final step: Download your challan and pay the processing fee."}
                                                        </p>
                                                        <div className="d-flex align-items-center justify-content-sm-start justify-content-center gap-2 flex-wrap">
                                                            <span className="badge bg-white text-dark px-3 py-2 rounded-pill fw-bold" style={{ fontSize: "0.9rem" }}>
                                                                Fee: Rs. 3,250
                                                            </span>
                                                            <span
                                                                className={`badge px-3 py-2 rounded-pill fw-bold ${isPaid ? "bg-white text-success" : "bg-white text-dark"}`}
                                                                style={{
                                                                    fontSize: "0.9rem",
                                                                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                                                                }}
                                                            >
                                                                <i className={`fas ${isPaid ? "fa-check-circle" : "fa-clock"} me-1`}></i>
                                                                {isPaid ? "PAYMENT VERIFIED" : "PENDING PAYMENT"}
                                                            </span>
                                                            {!isPaid && (
                                                                <>
                                                                    <button
                                                                        onClick={handleVerifyPayment}
                                                                        disabled={verifying}
                                                                        className="btn btn-sm btn-light rounded-pill px-3 fw-bold shadow-sm"
                                                                        style={{ height: "35px", border: "1px solid rgba(255,255,255,0.3)" }}
                                                                    >
                                                                        {verifying ? (
                                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                        ) : (
                                                                            <i className="fas fa-sync-alt me-2"></i>
                                                                        )}
                                                                        Verify Status
                                                                    </button>
                                                                    <button
                                                                        onClick={handleDownloadChallan}
                                                                        disabled={downloading}
                                                                        className="btn btn-sm btn-outline-light rounded-pill px-3 fw-bold shadow-sm"
                                                                        style={{ height: "35px", border: "1px solid rgba(255,255,255,0.3)" }}
                                                                    >
                                                                        {downloading ? (
                                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                        ) : (
                                                                            <i className="fas fa-download me-2"></i>
                                                                        )}
                                                                        Download Challan
                                                                    </button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {!isPaid && (
                                                    <div className="mt-4 mt-md-0 d-flex flex-column gap-2 flex-grow-1 flex-md-grow-0">
                                                        <div
                                                            className="rounded-4 p-4 text-center border position-relative overflow-hidden"
                                                            style={{
                                                                minWidth: "260px",
                                                                background: "rgba(255, 255, 255, 0.2)",
                                                                backdropFilter: "blur(15px)",
                                                                border: "2px solid rgba(255, 255, 255, 0.3)",
                                                                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)"
                                                            }}
                                                        >
                                                            {/* Unique Security Shield Decoration */}
                                                            <div className="position-absolute" style={{ top: '-10px', right: '-10px', opacity: '0.15', transform: 'rotate(15deg)' }}>
                                                                <i className="fas fa-shield-check fa-6x text-white"></i>
                                                            </div>

                                                            <div className="position-relative" style={{ zIndex: 1 }}>
                                                                <div className="small fw-bold text-uppercase mb-2 text-white" style={{ letterSpacing: "2px", fontSize: "0.7rem" }}>
                                                                    Challan Number
                                                                </div>
                                                                <div className="fs-2 fw-bold text-white font-monospace mb-2" style={{ letterSpacing: "4px", textShadow: "0 2px 4px rgba(0,0,0,0.2)" }}>
                                                                    {String(challans?.challans && challans.challans.length > 0
                                                                        ? (challans.challans.find(c => !c.secondEnrollChallan)?.challanId || student?.challanNumber || "PENDING")
                                                                        : (student?.challanNumber || "PENDING")).replace(/^/, '')}
                                                                </div>
                                                                <div className="d-inline-flex align-items-center gap-2 bg-success bg-opacity-75 px-3 py-1 rounded-pill small fw-bold shadow-sm border border-white border-opacity-25">
                                                                    <div className="pulse-dot me-1"></div>
                                                                    SECURE DIGITAL ID
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p className="small mb-0 text-white text-center fw-medium">
                                                            <i className="fas fa-fingerprint me-1"></i> Official NEIP Payment Key
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* National Program Challan ID Section */}
                                        {profile?.nationalChallanId && (
                                            <div className="mt-3 p-3 rounded-4 bg-white border shadow-sm">
                                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="p-3 rounded-circle" style={{ backgroundColor: `${primaryGold}20`, color: primaryGold }}>
                                                            <i className="fas fa-id-card fa-lg"></i>
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold" style={{ color: darkBlue }}>National Program Challan ID</h6>
                                                            <small className="text-muted">Required for flagship benefit eligibility</small>
                                                        </div>
                                                    </div>
                                                    <div className="bg-light px-4 py-2 rounded-3 text-center border">
                                                        <div className="x-small fw-bold text-muted text-uppercase" style={{ letterSpacing: "1px" }}>Official Challan ID</div>
                                                        <div className="fw-bold fs-5 font-monospace text-dark">{profile.nationalChallanId.challanNumber}</div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className={`badge rounded-pill px-3 py-2 ${profile.nationalChallanId.status === 'paid' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                            {profile.nationalChallanId.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* National Card Status Section */}
                                        {profile?.scholarship && (
                                            <div className="mt-3 p-3 rounded-4 bg-white border shadow-sm">
                                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="p-3 rounded-circle" style={{ backgroundColor: `#e0e7ff`, color: '#4f46e5' }}>
                                                            <i className="fas fa-credit-card fa-lg"></i>
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold" style={{ color: darkBlue }}>National Card Application</h6>
                                                            <small className="text-muted">Applied on {new Date(profile.scholarship.appliedAt).toLocaleDateString()}</small>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className={`badge rounded-pill px-3 py-2 ${profile.scholarship.status === 'approved' ? 'bg-success' : profile.scholarship.status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                                            {profile.scholarship.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Global Solutions (B2B/B2C) Status Section */}
                                        {profile?.globalSolutions?.map((gs, idx) => (
                                            <div key={`gs-${idx}`} className="mt-3 p-3 rounded-4 bg-white border shadow-sm">
                                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="p-3 rounded-circle" style={{ backgroundColor: gs.solutionType === 'B2B' ? '#e0f2fe' : '#fce7f3', color: gs.solutionType === 'B2B' ? '#0284c7' : '#db2777' }}>
                                                            <i className={`fas ${gs.solutionType === 'B2B' ? 'fa-building' : 'fa-users'} fa-lg`}></i>
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold" style={{ color: darkBlue }}>{gs.solutionType} Solutions Application</h6>
                                                            <small className="text-muted">Applied on {new Date(gs.appliedAt).toLocaleDateString()}</small>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className={`badge rounded-pill px-3 py-2 ${gs.status === 'approved' ? 'bg-success' : gs.status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                                            {gs.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    /* Locked Enrollment Card */
                                    <div className="card border-0 shadow-sm rounded-4 bg-light p-5 text-center border-dashed border-2">
                                        <div className="opacity-25 mb-3">
                                            <i className="fas fa-lock fa-4x"></i>
                                        </div>
                                        <h5 className="fw-bold text-muted mb-2">Enrollment Confirmation Locked</h5>
                                        <p className="text-muted small mb-0">Please complete your <strong>Admission Test</strong> (Step 2) to unlock this section.</p>
                                    </div>
                                )}
                            </div>

                            {/* Important Alert for Enrolled Students (Only if Paid) */}
                            {isPaid && (
                                <div className="col-12 mt-4">
                                    <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ background: `linear-gradient(135deg, ${darkBlue} 0%, #0f172a 100%)`, color: 'white' }}>
                                        <div className="card-body p-4 p-md-5">
                                            <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-white">
                                                <div className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', minWidth: '40px' }}>
                                                    <i className="fas fa-exclamation-triangle"></i>
                                                </div>
                                                <h4 className="fw-bold m-0 text-white">Important Alert for Enrolled Students!</h4>
                                            </div>

                                            <div className="row g-4">
                                                <div className="col-md-6">
                                                    <div className="h-100 p-4 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10">
                                                        <div className="d-flex align-items-center gap-2 mb-3">
                                                            <i className="fas fa-key text-warning"></i>
                                                            <h6 className="fw-bold mb-0">LMS Access Details</h6>
                                                        </div>
                                                        <p className="mb-0">
                                                            All students enrolled in the <span style={{ color: 'white', fontWeight: 'bold' }}>NEIP Program</span> will receive their LMS credentials after <span className="text-warning fw-bold">20th August 2025</span>.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-md-6">
                                                    <div className="h-100 p-4 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10">
                                                        <div className="d-flex align-items-center gap-2 mb-3">
                                                            <i className="fas fa-graduation-cap text-warning"></i>
                                                            <h6 className="fw-bold mb-0">Merit & Benefits Note</h6>
                                                        </div>
                                                        <p className="small mb-0 opacity-90">
                                                            <strong>Startup Card & Benefits</strong> are fully based on Merit. Students must achieve at least <span className="text-warning fw-bold">85% Marks</span> in the Final Evaluation Test of their enrolled course.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-md-4">
                                                    <div className="p-3 rounded-3 bg-white bg-opacity-5 border border-white border-opacity-10 text-center h-100">
                                                        <i className="fas fa-wifi text-warning mb-2 fa-lg"></i>
                                                        <h6 className="fw-bold mb-1 small">Stay Connected</h6>
                                                        <p className="x-small mb-0 opacity-75">Check your email and portal regularly for updates.</p>
                                                    </div>
                                                </div>

                                                <div className="col-md-4">
                                                    <div className="p-3 rounded-3 bg-white bg-opacity-5 border border-white border-opacity-10 text-center h-100">
                                                        <i className="fas fa-book-open text-warning mb-2 fa-lg"></i>
                                                        <h6 className="fw-bold mb-1 small">Course Access</h6>
                                                        <p className="x-small mb-0 opacity-75">Content access begins after receiving LMS details.</p>
                                                    </div>
                                                </div>

                                                <div className="col-md-4">
                                                    <div className="p-3 rounded-3 bg-white bg-opacity-5 border border-white border-opacity-10 text-center h-100">
                                                        <i className="fas fa-headset text-warning mb-2 fa-lg"></i>
                                                        <h6 className="fw-bold mb-1 small">Need Help?</h6>
                                                        <p className="x-small mb-0 opacity-75">Contact our helpdesk for technical support.</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4 p-3 rounded-3 bg-warning bg-opacity-10 border border-warning border-opacity-20">
                                                <p className="mt-4 text-white" style={{ fontSize: '15px' }}>
                                                    <span className="text-warning fw-bold">Important Note:</span> As you have paid your Fee, please read the above content carefully!
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <style jsx>{`
                .stepper-container {
                    padding: 0 20px;
                }
                .x-small {
                    font-size: 0.65rem;
                }
                .transition-all {
                    transition: all 0.3s ease;
                }
                .border-dashed {
                    border-style: dashed !important;
                }
                @media (max-width: 576px) {
                    .stepper-container {
                        padding: 0;
                    }
                }
                .pulse-dot {
                    width: 8px;
                    height: 8px;
                    background: #fff;
                    border-radius: 50%;
                    box-shadow: 0 0 0 rgba(255, 255, 255, 0.4);
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0% {
                        box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
                    }
                    70% {
                        box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
                    }
                    100% {
                        box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
                    }
                }
            `}</style>
        </div>
    );
};

export default StudentDashboard;

