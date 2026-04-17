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
    <div className="login-page">
      {/* Background Animation Layer */}
      <div className="login-background-layer">
        <AntigravityBackground />
      </div>

      {/* Main Content */}
      <div className="login-content-container">
        <div className="login-card">
          {/* Logo Section */}
          <div className="text-center mb-4">
            <img src={Logo} alt="Logo" className="login-logo" />
            <h2 className="login-title">Candidate Login</h2>
            <p className="login-subtitle">
              National Ecommerce & Incubation Program
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="mb-3">
              <label className="login-form-label">Email Address</label>
              <input
                className="login-input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password Input */}
            <div className="mb-3">
              <label className="login-form-label">Password</label>
              <div className="position-relative">
                <input
                  className="login-input"
                  style={{ paddingRight: "40px" }} // Ensure space for eye icon
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={togglePasswordVisibility}
                >
                  <i
                    className={`fas ${showPassword ? "fa-eye" : "fa-eye-slash"}`}
                  ></i>
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error-alert">
                <i className="fas fa-exclamation-triangle"></i>
                {error}
              </div>
            )}

            <div className="text-end mb-4">
              <Link to="/forgot-password" className="forgot-password-link">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  AUTHENTICATING...
                </>
              ) : (
                "Submit"
              )}
            </button>

            {/* Registration Link */}
            <div className="text-center mt-4 pt-2">
              <p className="small text-white-50 mb-0">
                Don't have an account yet?
              </p>
              <Link to="/register" className="register-link">
                Create New Registration
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
