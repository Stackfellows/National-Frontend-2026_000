import React, { useState, useEffect } from "react";
import Logo from "../assets/logo.png";
import { signUp } from "../api/auth";
import { useModal } from "../context/ModalContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AVAILABLE_COURSES } from "../utils/courses";

const Register = () => {
  let navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showSuccess, showError } = useModal();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Theme Colors
  const primaryColor = "#225d0b"; // Darker Government Green
  const accentColor = "#225d0b"; // Vibrant Action Green
  const bgColor = "#ffffff";

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    cnic: "",
    email: "",
    mobile: "",
    dateOfBirth: "",
    gender: "",
    qualification: "",
    firstCourse: "",
    secondCourse: "",
    city: "",
    permanentAddress: "",
    password: "",
    agreement: false,
    referralCode: "",
    program: "national", // Default to national for this portal
  });

  const [documents, setDocuments] = useState({
    cnicFront: null,
    cnicBack: null,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const referralCode =
      searchParams.get("ref") ||
      searchParams.get("referral") ||
      searchParams.get("code");
    if (referralCode) {
      setFormData((prev) => ({
        ...prev,
        referralCode: referralCode,
      }));
    }

    const program = searchParams.get("program");
    if (program) {
      setFormData((prev) => ({
        ...prev,
        program: program,
      }));
    }
  }, [searchParams]);

  const clearError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: "",
      }));
    }
  };

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isLongEnough = password.length >= 8;

    if (password.length === 0) return "";
    if (
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecialChar &&
      isLongEnough
    ) {
      return "strong";
    } else if ((hasUpperCase || hasLowerCase) && hasNumbers && isLongEnough) {
      return "medium";
    } else {
      return "weak";
    }
  };

  const validateAge = (dateOfBirth) => {
    if (!dateOfBirth) return false;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      return age - 1;
    }
    return age;
  };

  const validateFile = (file, maxSize = 5 * 1024 * 1024) => {
    if (!file) return "File is required";
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type))
      return "File must be JPG, JPEG, PNG, or PDF";
    if (file.size > maxSize) return "File size must be less than 5MB";
    return "";
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = "Father's name is required";
    } else if (formData.fatherName.trim().length < 3) {
      newErrors.fatherName = "Father's name must be at least 3 characters";
    }

    if (!formData.cnic.trim()) {
      newErrors.cnic = "CNIC/B-Form number is required";
    } else if (!/^\d{13}$/.test(formData.cnic)) {
      newErrors.cnic = "CNIC/B-Form must be exactly 13 digits";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^03\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must start with 03 and be 11 digits";
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required";
    } else {
      const age = validateAge(formData.dateOfBirth);
      if (age < 16) {
        newErrors.dateOfBirth = "You must be at least 16 years old to register";
      } else if (age > 100) {
        newErrors.dateOfBirth = "Please enter a valid date of birth";
      }
    }

    if (!formData.gender) newErrors.gender = "Gender is required";
    if (!formData.qualification)
      newErrors.qualification = "Qualification is required";
    if (!formData.firstCourse)
      newErrors.firstCourse = "First course selection is required";
    if (
      formData.secondCourse &&
      formData.secondCourse === formData.firstCourse
    ) {
      newErrors.secondCourse =
        "Second course must be different from first course";
    }
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.permanentAddress.trim()) {
      newErrors.permanentAddress = "Address is required";
    } else if (formData.permanentAddress.trim().length < 10) {
      newErrors.permanentAddress = "Address must be at least 10 characters";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    } else {
      const passwordStrength = validatePassword(formData.password);
      if (passwordStrength === "weak") {
        newErrors.password =
          "Password is too weak. Include uppercase, lowercase, numbers, and special characters";
      }
    }

    const cnicFrontError = validateFile(documents.cnicFront);
    if (cnicFrontError) newErrors.cnicFront = cnicFrontError;
    const cnicBackError = validateFile(documents.cnicBack);
    if (cnicBackError) newErrors.cnicBack = cnicBackError;
    if (!formData.agreement)
      newErrors.agreement = "You must agree to the terms and conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    setDocuments((prev) => ({ ...prev, [type]: file }));
    clearError(type);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let processedValue = type === "checkbox" ? checked : value;
    if (name === "cnic" || name === "mobile") {
      processedValue = value.replace(/[^\d]/g, "");
    }
    setFormData((prev) => ({ ...prev, [name]: processedValue }));
    clearError(name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (!isValid) {
      showError("Please fix the errors in the form before submitting.");
      // Scroll to first error
      setTimeout(() => {
        const errorField = document.querySelector(".is-invalid, .text-danger");
        if (errorField) {
          errorField.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
      return;
    }
    setLoading(true);
    try {
      const formDataToSubmit = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          formDataToSubmit.append(key, value);
        }
      });
      const courses = [formData.firstCourse, formData.secondCourse].filter(
        Boolean,
      );
      formDataToSubmit.append("courses", JSON.stringify(courses));
      localStorage.setItem("selectedCourses", JSON.stringify(courses));
      Object.entries(documents).forEach(([key, file]) => {
        if (file) formDataToSubmit.append(key, file);
      });
      const { data } = await signUp(formDataToSubmit);
      showSuccess(
        "Registration successful! You can now log in to your account.",
      );
      navigate("/login");
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";
      if (error.response?.data?.message)
        errorMessage = error.response.data.message;
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    const strength = validatePassword(formData.password);
    switch (strength) {
      case "strong":
        return "text-success";
      case "medium":
        return "text-warning";
      case "weak":
        return "text-danger";
      default:
        return "";
    }
  };

  const getPasswordStrengthText = () => {
    const strength = validatePassword(formData.password);
    switch (strength) {
      case "strong":
        return "Strong security level";
      case "medium":
        return "Medium security level";
      case "weak":
        return "Weak security level";
      default:
        return "";
    }
  };

  return (
    <div
      style={{ backgroundColor: bgColor, minHeight: "100vh" }}
      className="pb-5"
    >
      {/* Header Banner */}
      <div
        className="text-white py-4 mb-4 shadow-sm"
        style={{ backgroundColor: primaryColor }}
      >
        <div className="container text-center">
          <img
            style={{ width: "160px", filter: "brightness(0) invert(1)" }}
            src={Logo}
            alt="Logo"
          />

          <p className="mb-0 text-white fw-medium">
            Skills Development Program (National Ecommerce & Incubation Program)
          </p>
        </div>
      </div>

      <div className="container">
        {/* Step Progress */}
        <div className="row g-2 mb-5">
          {[
            { step: "1", title: "Student Registration", icon: "fa-user-plus" },
            {
              step: "2",
              title: "Online Admission Test",
              icon: "fa-laptop-code",
            },
            {
              step: "3",
              title: "Enrollment Confirmation",
              icon: "fa-check-circle",
            },
          ].map((item, index) => (
            <div className="col-lg-4" key={index}>
              <div
                className="bg-white p-3 rounded-3 shadow-sm d-flex align-items-center gap-3 border-bottom border-4"
                style={{ borderColor: index === 0 ? accentColor : "#ddd" }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: index === 0 ? accentColor : "#f1f1f1",
                  }}
                >
                  <i
                    className={`fas ${item.icon} fs-4 ${index === 0 ? "text-white" : "text-muted"}`}
                  ></i>
                </div>
                <div>
                  <h6
                    className="mb-0 fw-semibold"
                    style={{ color: index === 0 ? primaryColor : "#888" }}
                  >
                    Step {item.step}
                  </h6>
                  <small className="text-muted">{item.title}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="card-header bg-white border-0 pt-4 px-4">
                <h2 className="fs-4 fw-semibold text-dark mb-1">
                  Electronic Admission Form
                </h2>
                <div
                  style={{
                    width: "60px",
                    height: "4px",
                    backgroundColor: accentColor,
                  }}
                ></div>
                <div
                  className="alert mt-4 border-0 rounded-3"
                  style={{
                    backgroundColor: "#f8f9fa",
                    color: primaryColor,
                    border: `1px solid ${primaryColor}`,
                  }}
                >
                  <i className="fas fa-info-circle me-2"></i>
                  To become eligible for scholarship card (free laptops, Solar
                  scheme, Taleem Finance) you must be enrolled in official
                  programs.
                </div>
              </div>

              <div className="card-body p-4 p-md-5">
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    {/* Full Name */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.fullName ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.fullName ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Name as per CNIC"
                      />
                      {errors.fullName && (
                        <div className="invalid-feedback">
                          {errors.fullName}
                        </div>
                      )}
                    </div>

                    {/* Father's Name */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Father's Name <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.fatherName ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.fatherName ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="text"
                        name="fatherName"
                        value={formData.fatherName}
                        onChange={handleChange}
                        placeholder="Father's name as per CNIC"
                      />
                      {errors.fatherName && (
                        <div className="invalid-feedback">
                          {errors.fatherName}
                        </div>
                      )}
                    </div>

                    {/* CNIC */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        CNIC/B-Form Number{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.cnic ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.cnic ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="text"
                        name="cnic"
                        value={formData.cnic}
                        onChange={handleChange}
                        placeholder="13 digits (e.g. 3520112345678)"
                        maxLength="13"
                      />
                      {errors.cnic && (
                        <div className="invalid-feedback">{errors.cnic}</div>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.email ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.email ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Active email for communications"
                      />
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>

                    {/* Mobile */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Mobile Number <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.mobile ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.mobile ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="text"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="e.g. 03001234567"
                        maxLength="11"
                      />
                      {errors.mobile && (
                        <div className="invalid-feedback">{errors.mobile}</div>
                      )}
                    </div>

                    {/* Date of Birth */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Date of Birth <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.dateOfBirth ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.dateOfBirth ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        max={new Date().toISOString().split("T")[0]}
                      />
                      {errors.dateOfBirth && (
                        <div className="invalid-feedback">
                          {errors.dateOfBirth}
                        </div>
                      )}
                    </div>

                    {/* Gender */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Gender <span className="text-danger">*</span>
                      </label>
                      <select
                        className={`form-select form-select-lg fs-6 ${errors.gender ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.gender ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.gender && (
                        <div className="invalid-feedback">{errors.gender}</div>
                      )}
                    </div>

                    {/* Qualification */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Highest Qualification{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <select
                        className={`form-select form-select-lg fs-6 ${errors.qualification ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.qualification ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                      >
                        <option value="">Select qualification</option>
                        <option value="matric">Matric</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="bachelor">Bachelor / Higher</option>
                      </select>
                      {errors.qualification && (
                        <div className="invalid-feedback">
                          {errors.qualification}
                        </div>
                      )}
                    </div>

                    {/* Course Selection */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Primary Course <span className="text-danger">*</span>
                      </label>
                      <select
                        className={`form-select form-select-lg fs-6 ${errors.firstCourse ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.firstCourse ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        name="firstCourse"
                        value={formData.firstCourse}
                        onChange={handleChange}
                      >
                        <option value="">Choose Course</option>
                        {AVAILABLE_COURSES.map((course) => (
                          <option key={course.name} value={course.name}>
                            {course.name}
                          </option>
                        ))}
                      </select>
                      {errors.firstCourse && (
                        <div className="invalid-feedback">
                          {errors.firstCourse}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Secondary Course (Optional)
                      </label>
                      <select
                        className={`form-select form-select-lg fs-6 ${errors.secondCourse ? "is-invalid" : ""}`}
                        style={{ border: `1px solid ${errors.secondCourse ? "#dc3545" : "#e0e0e0"}` }}
                        name="secondCourse"
                        value={formData.secondCourse}
                        onChange={handleChange}
                      >
                        <option value="">Select alternative</option>
                        {AVAILABLE_COURSES.map((course) => (
                          <option key={course.name} value={course.name}>
                            {course.name}
                          </option>
                        ))}
                      </select>
                      {errors.secondCourse && (
                        <div className="invalid-feedback">
                          {errors.secondCourse}
                        </div>
                      )}
                    </div>

                    {/* City */}
                    <div className="col-md-12">
                      <label className="form-label fw-semibold">
                        City <span className="text-danger">*</span>
                      </label>
                      <input
                        className={`form-control form-control-lg fs-6 ${errors.city ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.city ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Current city of residence"
                      />
                      {errors.city && (
                        <div className="invalid-feedback">{errors.city}</div>
                      )}
                    </div>

                    {/* Address */}
                    <div className="col-md-12">
                      <label className="form-label fw-semibold">
                        Permanent Address <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className={`form-control fs-6 ${errors.permanentAddress ? "is-invalid" : ""}`}
                        style={{
                          border: `1px solid ${errors.permanentAddress ? "#dc3545" : "#e0e0e0"}`,
                        }}
                        name="permanentAddress"
                        value={formData.permanentAddress}
                        onChange={handleChange}
                        placeholder="Complete residential address"
                        rows="3"
                      />
                      {errors.permanentAddress && (
                        <div className="invalid-feedback">
                          {errors.permanentAddress}
                        </div>
                      )}
                    </div>

                    {/* Document Uploads */}
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        CNIC Front Side <span className="text-danger">*</span>
                      </label>
                      <div
                        onClick={() =>
                          document.getElementById("cnicFront").click()
                        }
                        className="upload-box p-4 text-center border-2 border-dashed rounded-3"
                        style={{
                          cursor: "pointer",
                          border: `2px dashed ${accentColor}`,
                          backgroundColor: "#fcfdfa",
                        }}
                      >
                        <i
                          className="fas fa-id-card fa-2x mb-2"
                          style={{ color: accentColor }}
                        ></i>
                        <h6 className="mb-1 fw-semibold">Click to Upload</h6>
                        <p className="small text-muted mb-0">
                          {documents.cnicFront
                            ? documents.cnicFront.name
                            : "JPG, PNG or PDF (Max 5MB)"}
                        </p>
                        <input
                          type="file"
                          hidden
                          id="cnicFront"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={(e) => handleFileChange(e, "cnicFront")}
                        />
                      </div>
                      {errors.cnicFront && (
                        <small className="text-danger">
                          {errors.cnicFront}
                        </small>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        CNIC Back Side <span className="text-danger">*</span>
                      </label>
                      <div
                        onClick={() =>
                          document.getElementById("cnicBack").click()
                        }
                        className="upload-box p-4 text-center border-2 border-dashed rounded-3"
                        style={{
                          cursor: "pointer",
                          border: `2px dashed ${accentColor}`,
                          backgroundColor: "#fcfdfa",
                        }}
                      >
                        <i
                          className="fas fa-file-image fa-2x mb-2"
                          style={{ color: accentColor }}
                        ></i>
                        <h6 className="mb-1 fw-semibold">Click to Upload</h6>
                        <p className="small text-muted mb-0">
                          {documents.cnicBack
                            ? documents.cnicBack.name
                            : "JPG, PNG or PDF (Max 5MB)"}
                        </p>
                        <input
                          type="file"
                          hidden
                          id="cnicBack"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={(e) => handleFileChange(e, "cnicBack")}
                        />
                      </div>
                      {errors.cnicBack && (
                        <small className="text-danger">{errors.cnicBack}</small>
                      )}
                    </div>

                    {/* Password */}
                    <div className="col-md-12 mt-4">
                      <label className="form-label fw-semibold">
                        Secure Account Password{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          className={`form-control form-control-lg fs-6 pe-5 ${errors.password ? "is-invalid" : ""}`}
                          style={{
                            border: `1px solid ${errors.password ? "#dc3545" : "#e0e0e0"}`,
                          }}
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Min 8 chars (Uppercase, Special Char)"
                        />
                        <button
                          type="button"
                          className="btn position-absolute top-50 end-0 translate-middle-y me-2 shadow-none border-0"
                          onClick={togglePasswordVisibility}
                        >
                          <i
                            className={`fas ${showPassword ? "fa-eye" : "fa-eye-slash"}`}
                            style={{ color: primaryColor }}
                          ></i>
                        </button>
                      </div>
                      {formData.password && (
                        <small
                          className={`${getPasswordStrengthColor()} mt-1 d-block fw-medium`}
                        >
                          <i className="fas fa-shield-alt me-1"></i>{" "}
                          {getPasswordStrengthText()}
                        </small>
                      )}
                      {errors.password && (
                        <div className="invalid-feedback d-block">
                          {errors.password}
                        </div>
                      )}
                    </div>

                    {/* Agreement */}
                    <div className="col-md-12 mt-2">
                      <div
                        className="form-check p-3 rounded-3"
                        style={{ backgroundColor: "#ffffff" }}
                      >
                        <input
                          className={`form-check-input ms-0 me-2 ${errors.agreement ? "is-invalid" : ""}`}
                          type="checkbox"
                          name="agreement"
                          checked={formData.agreement}
                          onChange={handleChange}
                          id="agreement"
                        />
                        <label
                          className="form-check-label small fw-medium text-dark"
                          htmlFor="agreement"
                          style={{ cursor: "pointer" }}
                        >
                          I solemnly declare that the information provided is
                          correct. I agree to the{" "}
                          <span
                            className="text-decoration-underline"
                            style={{ color: primaryColor }}
                          >
                            Terms & Conditions
                          </span>
                          .
                        </label>
                      </div>
                      {errors.agreement && (
                        <small className="text-danger d-block mt-1">
                          {errors.agreement}
                        </small>
                      )}
                    </div>

                    <div className="col-md-12 text-center mt-4">
                      <button
                        type="submit"
                        className="btn w-100 py-2 shadow-sm rounded-3 fw-semibold text-white border-0 mx-auto"
                        style={{
                          backgroundColor: primaryColor,
                          letterSpacing: "1px",
                          maxWidth: "280px"
                        }}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : (
                          <i className="fas fa-paper-plane me-2"></i>
                        )}
                        {loading
                          ? "Submit"
                          : "Submit"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
