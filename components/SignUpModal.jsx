"use client"

import { useState } from "react"
import Footer from "./Footer"

const SignUpModal = ({ isOpen, onClose, userType, community, onSignUp }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    about: "",
    // Community-specific fields
    unit: userType === "resident" ? "" : null,
    specialization: userType === "technician" ? "" : null,
    department: "",
    studentId: "",
    employeeId: "",
    roomNumber: "",
    profilePhoto: null,
    // User-defined credentials
    username: "",
    password: "",
    confirmPassword: "",
  })

  const [passwordError, setPasswordError] = useState("")

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear password error when user types
    if (field === "password" || field === "confirmPassword") {
      setPasswordError("")
    }
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFormData((prev) => ({ ...prev, profilePhoto: e.target.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const validatePasswords = () => {
    if (!formData.password) {
      setPasswordError("Password is required")
      return false
    }

    if (formData.password.length < 6) {
      setPasswordError("Password must be at least 6 characters long")
      return false
    }

    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match")
      return false
    }

    return true
  }

  const handleSubmit = () => {
    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields")
      return
    }

    if (!formData.username) {
      alert("Please enter a username")
      return
    }

    if (!validatePasswords()) {
      return
    }

    if (userType === "technician" && !formData.specialization) {
      alert("Please select your specialization")
      return
    }

    // Community-specific validation
    if (community.type === "gated" && userType === "resident" && !formData.unit) {
      alert("Please enter your unit number")
      return
    }

    if (community.type === "university" && userType === "resident" && !formData.studentId) {
      alert("Please enter your student ID")
      return
    }

    if (community.type === "hostel" && userType === "resident" && !formData.roomNumber) {
      alert("Please enter your room number")
      return
    }

    onSignUp(formData)
    onClose()
  }

  const getCommunitySpecificFields = () => {
    if (userType === "technician") {
      return (
        <div className="form-row">
          <div className="form-group">
            <label>Specialization *</label>
            <select
              value={formData.specialization}
              onChange={(e) => handleInputChange("specialization", e.target.value)}
              required
            >
              <option value="">Select Specialization</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Electrical">Electrical</option>
              <option value="Civil">Civil</option>
              <option value="General">General Maintenance</option>
            </select>
          </div>
          {community.type === "corporate" && (
            <div className="form-group">
              <label>Employee ID</label>
              <input
                type="text"
                placeholder="Enter Employee ID"
                value={formData.employeeId}
                onChange={(e) => handleInputChange("employeeId", e.target.value)}
              />
            </div>
          )}
        </div>
      )
    }

    // Resident fields based on community type
    switch (community.type) {
      case "gated":
        return (
          <div className="form-row">
            <div className="form-group">
              <label>Unit Number *</label>
              <input
                type="text"
                placeholder="e.g., A-101, Tower 1-205"
                value={formData.unit}
                onChange={(e) => handleInputChange("unit", e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Resident Type</label>
              <select value={formData.residentType} onChange={(e) => handleInputChange("residentType", e.target.value)}>
                <option value="">Select Type</option>
                <option value="owner">Owner</option>
                <option value="tenant">Tenant</option>
                <option value="family-member">Family Member</option>
              </select>
            </div>
          </div>
        )

      case "university":
        return (
          <div className="form-row">
            <div className="form-group">
              <label>Student ID *</label>
              <input
                type="text"
                placeholder="Enter Student ID"
                value={formData.studentId}
                onChange={(e) => handleInputChange("studentId", e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select value={formData.department} onChange={(e) => handleInputChange("department", e.target.value)}>
                <option value="">Select Department</option>
                <option value="engineering">Engineering</option>
                <option value="business">Business</option>
                <option value="arts">Arts & Sciences</option>
                <option value="medicine">Medicine</option>
                <option value="law">Law</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        )

      case "hostel":
        return (
          <div className="form-row">
            <div className="form-group">
              <label>Room Number *</label>
              <input
                type="text"
                placeholder="e.g., 201, A-15"
                value={formData.roomNumber}
                onChange={(e) => handleInputChange("roomNumber", e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Occupancy Type</label>
              <select
                value={formData.occupancyType}
                onChange={(e) => handleInputChange("occupancyType", e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="single">Single Occupancy</option>
                <option value="shared">Shared Room</option>
                <option value="dormitory">Dormitory</option>
              </select>
            </div>
          </div>
        )

      case "corporate":
        return (
          <div className="form-row">
            <div className="form-group">
              <label>Employee ID *</label>
              <input
                type="text"
                placeholder="Enter Employee ID"
                value={formData.employeeId}
                onChange={(e) => handleInputChange("employeeId", e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select value={formData.department} onChange={(e) => handleInputChange("department", e.target.value)}>
                <option value="">Select Department</option>
                <option value="it">Information Technology</option>
                <option value="hr">Human Resources</option>
                <option value="finance">Finance</option>
                <option value="operations">Operations</option>
                <option value="marketing">Marketing</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const getCommunityTypeLabel = () => {
    switch (community.type) {
      case "gated":
        return "Gated Community"
      case "university":
        return "University"
      case "hostel":
        return "Hostel"
      case "corporate":
        return "Corporate Campus"
      default:
        return "Community"
    }
  }

  if (!isOpen) return null

  return (
    <div className="signup-modal-overlay">
      <div className="signup-modal-split">
        {/* Left Half - Form */}
        <div className="signup-left">
          <div className="signup-content-left">
            <div className="signup-header">
              <h2>Join {community.name}</h2>
              <div className="signup-login-link">
                Already a Member? <span onClick={onClose}>Sign in</span>
              </div>
              <button className="close-btn" onClick={onClose}>
                ×
              </button>
            </div>

            <div className="community-info">
              <div className="community-type-badge">{getCommunityTypeLabel()}</div>
              <div className="user-type-indicator">
                Registering as: <strong>{userType === "resident" ? "Issue Reporter" : "Technician"}</strong>
              </div>
            </div>

            <div className="signup-tabs">
              <div className={`tab ${currentStep === 1 ? "active" : ""}`} onClick={() => setCurrentStep(1)}>
                Basic Details
              </div>
              <div className={`tab ${currentStep === 2 ? "active" : ""}`} onClick={() => setCurrentStep(2)}>
                Contact & Location
              </div>
              <div className={`tab ${currentStep === 3 ? "active" : ""}`} onClick={() => setCurrentStep(3)}>
                Account Setup
              </div>
            </div>

            <div className="signup-form-content">
              {currentStep === 1 && (
                <div className="step-content">
                  <h3>Basic Information</h3>

                  <div className="photo-upload-section">
                    <div className="photo-upload-circle">
                      {formData.profilePhoto ? (
                        <img src={formData.profilePhoto || "/placeholder.svg"} alt="Profile" />
                      ) : (
                        <div className="camera-icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                          </svg>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        style={{ display: "none" }}
                        id="photo-upload"
                      />
                      <label htmlFor="photo-upload" className="photo-upload-label">
                        Add Photo
                      </label>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Gender</label>
                      <select value={formData.gender} onChange={(e) => handleInputChange("gender", e.target.value)}>
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>About Yourself</label>
                    <textarea
                      placeholder="Tell us a bit about yourself"
                      value={formData.about}
                      onChange={(e) => handleInputChange("about", e.target.value)}
                      rows="3"
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="step-content">
                  <h3>Contact & Location Details</h3>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    <textarea
                      placeholder="Enter your address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      rows="2"
                    />
                  </div>

                  {getCommunitySpecificFields()}
                </div>
              )}

              {currentStep === 3 && (
                <div className="step-content">
                  <h3>Account Setup</h3>

                  <div className="form-group">
                    <label>Username *</label>
                    <input
                      type="text"
                      placeholder="Choose a username"
                      value={formData.username}
                      onChange={(e) => handleInputChange("username", e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Password *</label>
                      <input
                        type="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Confirm Password *</label>
                      <input
                        type="password"
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {passwordError && <div className="error-message">{passwordError}</div>}

                  <div className="password-requirements">
                    <h4>Password Requirements:</h4>
                    <ul>
                      <li className={formData.password.length >= 6 ? "valid" : ""}>At least 6 characters long</li>
                      <li
                        className={
                          formData.password && formData.confirmPassword && formData.password === formData.confirmPassword
                            ? "valid"
                            : ""
                        }
                      >
                        Passwords match
                      </li>
                    </ul>
                  </div>

                  <div className="terms-section">
                    <label className="checkbox-label">
                      <input type="checkbox" required />I agree to the Terms of Service and Privacy Policy for{" "}
                      {community.name}
                    </label>
                  </div>

                  <div className="registration-summary">
                    <h4>Registration Summary</h4>
                    <div className="summary-item">
                      <strong>Community:</strong> {community.name}
                    </div>
                    <div className="summary-item">
                      <strong>Type:</strong> {getCommunityTypeLabel()}
                    </div>
                    <div className="summary-item">
                      <strong>Role:</strong> {userType === "resident" ? "Issue Reporter" : "Technician"}
                    </div>
                    <div className="summary-item">
                      <strong>Name:</strong> {formData.fullName || "Not provided"}
                    </div>
                    <div className="summary-item">
                      <strong>Email:</strong> {formData.email || "Not provided"}
                    </div>
                    <div className="summary-item">
                      <strong>Username:</strong> {formData.username || "Not provided"}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="signup-footer">
              {currentStep > 1 && (
                <button className="back-btn-modal" onClick={() => setCurrentStep(currentStep - 1)}>
                  Back
                </button>
              )}

              {currentStep < 3 ? (
                <button className="continue-btn" onClick={() => setCurrentStep(currentStep + 1)}>
                  Continue
                </button>
              ) : (
                <button className="continue-btn" onClick={handleSubmit}>
                  Complete Registration
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Half - Community Information */}
        <div className="signup-right">
          <div className="signup-visual">
            <div className="visual-content">
              <div className="brand-logo">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
                <h2>REPARO</h2>
              </div>
              
              {/* Community Showcase */}
              <div className="community-showcase">
                <div className="community-header">
                  <h1>{community.name}</h1>
                  <div className="community-type-banner">{getCommunityTypeLabel()}</div>
                  <p className="community-location">{community.location}</p>
                </div>
                
                <div className="community-stats-large">
                  <div className="stat-card">
                    <div className="stat-number">{community.residents}</div>
                    <div className="stat-label">Active Residents</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{community.activeIssues}</div>
                    <div className="stat-label">Issues Resolved</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">24/7</div>
                    <div className="stat-label">Support Available</div>
                  </div>
                </div>
              </div>
              
              <div className="signup-benefits">
                <h3>Why Join Our Community?</h3>
                <div className="benefit-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4" />
                    <path d="M21 12c-1.5 0-3-1-3-3s1.5-3 3-3 3 1 3 3-1.5 3-3 3" />
                    <path d="M3 12c1.5 0 3-1 3-3s-1.5-3-3-3-3 1-3 3 1.5 3 3 3" />
                  </svg>
                  <div>
                    <h4>Smart Issue Management</h4>
                    <p>AI-powered categorization and instant technician matching</p>
                  </div>
                </div>
                
                <div className="benefit-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <div>
                    <h4>Real-time Tracking</h4>
                    <p>Live updates on issue status with photo documentation</p>
                  </div>
                </div>
                
                <div className="benefit-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  <div>
                    <h4>Emergency Response</h4>
                    <p>Priority handling for urgent maintenance requests</p>
                  </div>
                </div>
              </div>

              <div className="progress-indicator">
                <div className="progress-steps">
                  <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
                    <span>1</span>
                    <label>Basic Info</label>
                  </div>
                  <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
                    <span>2</span>
                    <label>Contact</label>
                  </div>
                  <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
                    <span>3</span>
                    <label>Account</label>
                  </div>
                </div>
              </div>

              {/* Community Features */}
              <div className="community-features">
                <h4>Community Features</h4>
                <div className="feature-grid">
                  <div className="feature-card">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="m22 21-3-3m3 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                    <span>Expert Technicians</span>
                  </div>
                  <div className="feature-card">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span>Direct Communication</span>
                  </div>
                  <div className="feature-card">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                      <line x1="4" x2="4" y1="22" y2="15" />
                    </svg>
                    <span>Quality Assurance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default SignUpModal
