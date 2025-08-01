"use client"

import React, { useState } from "react"
import SignUpModal from "./SignUpModal"
import Footer from "./Footer"

const LoginPage = ({ userType, community, onLogin, onSignUp, onBack }) => {
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [error, setError] = useState("")
  const [showSignUp, setShowSignUp] = useState(false)

  // Generate community-specific test credentials
  const getTestCredentials = () => {
    const communityPrefix = community.name.toLowerCase().replace(/\s+/g, "")
    const typePrefix = userType === "resident" ? "res" : "tech"

    return {
      username: `${typePrefix}_${communityPrefix}`,
      password: `${communityPrefix}123`,
    }
  }

  const testCreds = getTestCredentials()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!credentials.username || !credentials.password) {
      setError("Please enter both username and password")
      return
    }

    const success = onLogin(credentials)
    if (!success) {
      setError("Invalid credentials. Please try again.")
    }
  }

  const handleSignUpComplete = (userData) => {
    onSignUp(userData, userType, community)
    setShowSignUp(false)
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

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        <div className="login-split-layout">
          {/* Left Half - Login Form */}
          <div className="login-left">
            <div className="login-card">
              <div className="login-header">
              <button className="back-btn" onClick={onBack}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5" />
                  <path d="M12 19l-7-7 7-7" />
                </svg>
              </button>
              <h1>Welcome Back</h1>
              <p>Sign in to {community.name}</p>
              <div className="community-type-badge">{getCommunityTypeLabel()}</div>
            </div>

            <div className="user-type-badge">{userType === "resident" ? "Issue Reporter" : "Technician"} Login</div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <button type="submit" className="login-btn">
                Sign In
              </button>
            </form>

            <div className="login-divider">
              <span>or</span>
            </div>

            <button className="signup-btn" onClick={() => setShowSignUp(true)}>
              Create New Account
            </button>
          </div>

          {/* Right Half - Community Information */}
          <div className="login-right">
          <div className="login-visual">
            <div className="visual-content">
              <div className="brand-logo">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
                <h2>REPARO</h2>
              </div>
              <div className="community-showcase">
                <div className="community-header">
                  <h1>{community.name}</h1>
                  <div className="community-type-banner">{getCommunityTypeLabel()}</div>
                  <p className="community-location">{community.location}</p>
                </div>
              </div>
              <div className="login-benefits">
                <h3>Why Choose REPARO?</h3>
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
    <Footer />
    <SignUpModal
      isOpen={showSignUp}
      onClose={() => setShowSignUp(false)}
      userType={userType}
      community={community}
      onSignUp={handleSignUpComplete}
    />
  </div> {/* close login-page-wrapper */}
  </div>
)
}

export default LoginPage;