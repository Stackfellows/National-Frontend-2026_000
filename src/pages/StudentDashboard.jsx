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
            showError("Failed to communicate with the bank API. Please try again later.");
        } finally {
            setVerifying(false);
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
                                <p className="text-muted mb-0 fw-medium small">Candidate Portal • NEIP – National E-Commerce & Incubation Program</p>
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
                                        <div className="position-absolute top-0 end-0 p-5 opacity-10">
                                            <i className="fas fa-file-invoice-dollar fa-10x"></i>
                                        </div>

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
                                                        <h3 className="fw-bold mb-1" style={{ fontSize: "1.75rem", letterSpacing: "-0.5px" }}>Step 3: Enrollment Confirmation</h3>
                                                        <p className="mb-3 opacity-90 fw-medium">
                                                            {isPaid ? "Congratulations! Your seat is secured and enrollment is complete." : "Final step: Download your challan and pay the processing fee."}
                                                        </p>
                                                        <div className="d-flex align-items-center justify-content-sm-start justify-content-center gap-2 flex-wrap">
                                                            <span className="badge bg-white text-dark px-3 py-2 rounded-pill fw-bold" style={{ fontSize: "0.9rem" }}>
                                                                Fee: Rs. 3,250
                                                            </span>
                                                            <span
                                                                className={`badge px-3 py-2 rounded-pill fw-bold ${isPaid ? "bg-white text-success" : "bg-warning text-dark"}`}
                                                                style={{
                                                                    fontSize: "0.9rem",
                                                                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                                                                }}
                                                            >
                                                                <i className={`fas ${isPaid ? "fa-check-circle" : "fa-clock"} me-1`}></i>
                                                                {isPaid ? "PAYMENT VERIFIED" : "PENDING PAYMENT"}
                                                            </span>
                                                            {!isPaid && (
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
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {!isPaid && (
                                                    <div className="mt-3 mt-md-0 d-flex flex-column gap-2 flex-grow-1 flex-md-grow-0">
                                                        <div 
                                                            className="bg-white rounded-3 p-3 shadow-sm text-center border" 
                                                            style={{ 
                                                                minWidth: "220px", 
                                                                backgroundColor: "#ffffff",
                                                                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)"
                                                            }}
                                                        >
                                                            <div className="small fw-bold text-uppercase text-muted mb-1" style={{ letterSpacing: "1.5px", fontSize: "0.75rem" }}>Your Challan ID</div>
                                                            <div className="fs-3 fw-bold text-dark font-monospace" style={{ letterSpacing: "3px" }}>
                                                                {challans?.challans && challans.challans.length > 0 
                                                                    ? (challans.challans.find(c => !c.secondEnrollChallan)?.challanId || student?.challanNumber || "PENDING")
                                                                    : (student?.challanNumber || "PENDING")}
                                                            </div>
                                                        </div>
                                                        <p className="small mb-0 opacity-75 text-center fw-medium" style={{ color: "#ffffff" }}>
                                                            <i className="fas fa-info-circle me-1"></i> Note down this ID for payment
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* National Program PSID Section */}
                                        {profile?.nationalPsid && (
                                            <div className="mt-3 p-3 rounded-4 bg-white border shadow-sm">
                                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="p-3 rounded-circle" style={{ backgroundColor: `${primaryGold}20`, color: primaryGold }}>
                                                            <i className="fas fa-id-card fa-lg"></i>
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-0 fw-bold" style={{ color: darkBlue }}>National Program PSID</h6>
                                                            <small className="text-muted">Required for flagship benefit eligibility</small>
                                                        </div>
                                                    </div>
                                                    <div className="bg-light px-4 py-2 rounded-3 text-center border">
                                                        <div className="x-small fw-bold text-muted text-uppercase" style={{ letterSpacing: "1px" }}>Official PSID</div>
                                                        <div className="fw-bold fs-5 font-monospace text-dark">{profile.nationalPsid.challanNumber}</div>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className={`badge rounded-pill px-3 py-2 ${profile.nationalPsid.status === 'paid' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                            {profile.nationalPsid.status.toUpperCase()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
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
            `}</style>
        </div>
    );
};

export default StudentDashboard;
