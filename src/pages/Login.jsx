import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { logIn } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import AntigravityBackground from "../components/AntigravityBackground";
import { useModal } from "../context/ModalContext";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  // eslint-disable-next-line no-unused-vars
  const { showError } = useModal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await logIn(formData);
      login({ user: data.user, token: data.token });

      setLoading(false);
      navigate("/student-dashboard", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="modern-login-wrapper">
      {/* Background Layer */}
      <div className="modern-login-bg">
        <AntigravityBackground />
      </div>

      {/* Centered Content */}
      <div className="modern-login-container">
        <div className="modern-login-card">

          {/* Header & Logo */}
          <div className="modern-login-header">
            <div className="modern-logo-container">
              <img src={Logo} alt="Government Logo" className="modern-logo" />
            </div>
            <h1 className="modern-title">Candidate Login</h1>
            <p className="modern-subtitle">National Ecommerce & Incubation Program</p>
            <div className="modern-divider"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="modern-form">
            <div className="modern-input-group">
              <label className="modern-label">Email Address</label>
              <div className="modern-input-wrapper">
                <i className="fas fa-envelope modern-input-icon"></i>
                <input
                  className="modern-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="modern-input-group">
              <label className="modern-label">Password</label>
              <div className="modern-input-wrapper">
                <i className="fas fa-lock modern-input-icon"></i>
                <input
                  className="modern-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="modern-password-toggle"
                  onClick={togglePasswordVisibility}
                  tabIndex="-1"
                >
                  <i className={`fas ${showPassword ? "fa-eye" : "fa-eye-slash"}`}></i>
                </button>
              </div>
            </div>

            {error && (
              <div className="modern-error-alert">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            <div className="modern-form-actions">
              <Link to="/forgot-password" className="modern-forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="modern-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  AUTHENTICATING...
                </>
              ) : (
                <>
                  Secure Login <i className="fas fa-arrow-right ms-2"></i>
                </>
              )}
            </button>

            <div className="modern-register-section">
              <span className="modern-register-text">Don't have an account yet?</span>
              <Link to="/register" className="modern-register-link">
                Create New Registration
              </Link>
            </div>
          </form>

        </div>

        <div className="modern-footer-text">
          &copy; {new Date().getFullYear()} National Ecommerce & Incubation Program. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Login;
