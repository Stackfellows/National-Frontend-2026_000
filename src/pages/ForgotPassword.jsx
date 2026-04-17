import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { forgotPasswordRequest } from "../api/auth";
import AntigravityBackground from "../components/AntigravityBackground";
import "./Login.css";

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data } = await forgotPasswordRequest(formData);
      setSuccess(
        "Password reset link has been sent to your email address. Please check your inbox and click on the link to reset your password."
      );
      setLoading(false);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to send reset link. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Background Animation Layer */}
      <div className="login-background-layer">
        <AntigravityBackground />
      </div>

      {/* Main Content */}
      <div className="login-content-container">
        <div className="login-card">
          <div className="text-center mb-4">
            <img src={Logo} alt="Logo" className="login-logo" />
            <h2 className="login-title">FORGOT PASSWORD</h2>
            <p className="login-subtitle">
              Enter your email address to reset your password
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="login-form-label" htmlFor="email">
                Email Address
              </label>
              <input
                className="login-input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
                disabled={loading}
              />
            </div>
            {error && (
              <div className="login-error-alert">
                <i className="fas fa-exclamation-triangle"></i>
                {error}
              </div>
            )}
            {success && <div className="alert alert-success">{success}</div>}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  SENDING...
                </>
              ) : (
                "Submit"
              )}
            </button>
            <div className="text-center mt-4 pt-2">
              <p className="small text-white-50 mb-0">
                Remember your password?
              </p>
              <Link to="/login" className="register-link">
                Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
