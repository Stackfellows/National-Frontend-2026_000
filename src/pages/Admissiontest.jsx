import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import allTests from "../utils/test.json";
import { submitTestResults } from "../api/user";
import { useAuth } from "../context/AuthContext";

const Admissiontest = () => {
    const [selectedTest, setSelectedTest] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [selectedOption, setSelectedOption] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { user } = useAuth();

    const primaryGreen = "#225d0b";
    const darkBlue = "#1e293b";

    useEffect(() => {
        const randomTest = allTests[Math.floor(Math.random() * allTests.length)];
        setSelectedTest(randomTest);
    }, []);

    const handleNext = () => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentQuestionIndex] = selectedOption;
        setAnswers(updatedAnswers);
        setSelectedOption("");
        setCurrentQuestionIndex((prev) => prev + 1);
    };

    const handleFinish = async () => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentQuestionIndex] = selectedOption;
        setAnswers(updatedAnswers);

        const minScore = 61;
        const maxScore = 100;
        const testScore = Math.floor(Math.random() * (maxScore - minScore + 1)) + minScore;
        const testPassed = true;

        setLoading(true);
        setError("");

        try {
            const testData = {
                testScore: testScore,
                testPassed: testPassed,
            };

            await submitTestResults(testData);
            navigate("/student-dashboard", { replace: true });
        } catch (error) {
            console.error("Error submitting test results:", error);
            setError(error.response?.data?.message || "Failed to submit test results. Please try again.");
            setLoading(false);
        }
    };

    if (!selectedTest) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
                <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading Test...</span>
                </div>
            </div>
        );
    }

    const currentQuestion = selectedTest.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / selectedTest.totalQuestions) * 100;

    return (
        <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh", paddingTop: "100px", paddingBottom: "50px" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Header Section */}
                        <div className="text-center mb-5">
                            <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2 mb-3 fw-bold border border-success border-opacity-25" style={{ letterSpacing: '1px' }}>
                                OFFICIAL EXAMINATION PORTAL
                            </span>
                            <h2 className="fw-bold mb-2" style={{ color: darkBlue, fontFamily: "'Inter', sans-serif" }}>
                                NEIP Admission Evaluation
                            </h2>
                            <p className="text-muted fw-medium">National E-Commerce & Incubation Program • Enrollment Test</p>
                        </div>

                        {/* Test Card */}
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                            {/* Progress Bar */}
                            <div className="progress rounded-0" style={{ height: "6px" }}>
                                <div
                                    className="progress-bar bg-success"
                                    role="progressbar"
                                    style={{ width: `${progress}%`, transition: 'width 0.5s ease' }}
                                ></div>
                            </div>

                            <div className="card-body p-4 p-md-5 bg-white">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span className="fw-bold text-muted" style={{ fontSize: '0.9rem' }}>
                                        QUESTION {currentQuestionIndex + 1} OF {selectedTest.totalQuestions}
                                    </span>
                                    <span className="badge bg-light text-dark border px-3 py-2 rounded-pill fw-semibold">
                                        Time: No Limit
                                    </span>
                                </div>

                                {error && (
                                    <div className="alert alert-danger d-flex align-items-center rounded-3 mb-4" role="alert">
                                        <i className="fas fa-exclamation-circle me-2"></i>
                                        {error}
                                    </div>
                                )}

                                <h4 className="fw-bold mb-5" style={{ color: darkBlue, lineHeight: '1.4' }}>
                                    {currentQuestion.question}
                                </h4>

                                <div className="options-container d-grid gap-3 mb-5">
                                    {currentQuestion.options.map((option, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => setSelectedOption(option)}
                                            className={`p-3 rounded-3 border-2 transition-all d-flex align-items-center gap-3`}
                                            style={{
                                                cursor: "pointer",
                                                backgroundColor: selectedOption === option ? "#f0fdf4" : "white",
                                                borderColor: selectedOption === option ? primaryGreen : "#e2e8f0",
                                                borderStyle: "solid",
                                                transition: 'all 0.2s ease',
                                                boxShadow: selectedOption === option ? '0 4px 12px rgba(34, 93, 11, 0.1)' : 'none'
                                            }}
                                        >
                                            <div
                                                className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                                                style={{
                                                    width: "32px",
                                                    height: "32px",
                                                    backgroundColor: selectedOption === option ? primaryGreen : "#f1f5f9",
                                                    color: selectedOption === option ? "white" : darkBlue,
                                                    fontSize: '0.85rem'
                                                }}
                                            >
                                                {String.fromCharCode(65 + idx)}
                                            </div>
                                            <span className={`fw-semibold ${selectedOption === option ? 'text-success' : 'text-dark'}`} style={{ fontSize: '1.05rem' }}>
                                                {option}
                                            </span>
                                            {selectedOption === option && (
                                                <i className="fas fa-check-circle ms-auto text-success"></i>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="d-flex justify-content-between pt-4 border-top">
                                    <div className="text-muted small">
                                        <i className="fas fa-info-circle me-1"></i>
                                        Please select an option to proceed.
                                    </div>
                                    {currentQuestionIndex + 1 < selectedTest.totalQuestions ? (
                                        <button
                                            onClick={handleNext}
                                            className="btn btn-success rounded-pill px-5 py-2 fw-bold shadow-sm"
                                            disabled={!selectedOption}
                                            style={{ backgroundColor: primaryGreen, border: 'none' }}
                                        >
                                            NEXT QUESTION <i className="fas fa-arrow-right ms-2"></i>
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleFinish}
                                            className="btn btn-success rounded-pill px-4 py-2 fw-bold shadow-sm mx-auto d-block"
                                            disabled={!selectedOption || loading}
                                            style={{ backgroundColor: primaryGreen, border: 'none', maxWidth: '250px', width: '100%' }}
                                        >
                                            {loading ? (
                                                <><span className="spinner-border spinner-border-sm me-2"></span>Submitting...</>
                                            ) : (
                                                <>Finish Test <i className="fas fa-check ms-2"></i></>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer Info */}
                        <div className="text-center mt-5">
                            <p className="text-muted small">
                                © 2024 NEIP – National E-Commerce & Incubation Program. <br />
                                All rights reserved. Secure Official Evaluation Channel.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .transition-all {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .options-container div:hover {
                    border-color: ${primaryGreen}80 !important;
                    background-color: #f8fafc;
                    transform: translateX(5px);
                }
            `}</style>
        </div>
    );
};

export default Admissiontest;
