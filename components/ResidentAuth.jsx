"use client"

import { useState } from "react"

const ResidentAuth = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    flatNumber: "",
    password: "",
  })
  const [issueData, setIssueData] = useState({
    description: "",
    image: null,
  })

  const [pastIssues] = useState([
    {
      id: 1,
      type: "Electrical",
      description: "Kitchen light not working",
      status: "Resolved",
      timestamp: "2024-01-15",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      id: 2,
      type: "Plumbing",
      description: "Bathroom tap leaking",
      status: "Ongoing",
      timestamp: "2024-01-20",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      id: 3,
      type: "General",
      description: "Door handle loose",
      status: "Open",
      timestamp: "2024-01-22",
      image: "/placeholder.svg?height=60&width=60",
    },
  ])

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowUploadModal(true)
  }

  const handleUploadSubmit = () => {
    setShowUploadModal(false)
    setShowSuccessModal(true)
    setTimeout(() => {
      setShowSuccessModal(false)
    }, 2000)
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    setIssueData({ ...issueData, image: file })
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      // Camera functionality would be implemented here
      console.log("Camera started")
    } catch (err) {
      console.error("Error accessing camera:", err)
    }
  }

  return (
    <div className="page-container resident-auth-page">
      <div className="auth-content">
        <div className="auth-form-section">
          <h2 className="page-title">{isLogin ? "Welcome Back" : "Join REPARO"}</h2>

          <div className="auth-toggle">
            <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>
              Login
            </button>
            <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>
              Sign Up
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label>Flat Number</label>
                <input
                  type="text"
                  value={formData.flatNumber}
                  onChange={(e) => setFormData({ ...formData, flatNumber: e.target.value })}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>
        </div>

        <div className="issues-section">
          <h3>Your Maintenance History</h3>
          <div className="issues-list">
            {pastIssues.map((issue) => (
              <div key={issue.id} className="issue-card">
                <div className="issue-image">
                  <img src={issue.image || "/placeholder.svg"} alt={issue.type} />
                </div>
                <div className="issue-details">
                  <div className="issue-header">
                    <span className={`issue-type ${issue.type.toLowerCase()}`}>{issue.type}</span>
                    <span className={`issue-status ${issue.status.toLowerCase()}`}>{issue.status}</span>
                  </div>
                  <p className="issue-description">{issue.description}</p>
                  <span className="issue-timestamp">{issue.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Upload Your Problem</h3>
            <div className="upload-options">
              <div className="upload-option">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  id="file-upload"
                  style={{ display: "none" }}
                />
                <label htmlFor="file-upload" className="upload-btn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21,15 16,10 5,21" />
                  </svg>
                  Upload Image
                </label>
              </div>

              <div className="upload-option">
                <button className="upload-btn" onClick={startCamera}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  Take Photo
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Description (Optional)</label>
              <textarea
                value={issueData.description}
                onChange={(e) => setIssueData({ ...issueData, description: e.target.value })}
                placeholder="Describe the issue..."
              />
            </div>

            <div className="modal-actions">
              <button onClick={() => setShowUploadModal(false)} className="cancel-btn">
                Cancel
              </button>
              <button onClick={handleUploadSubmit} className="submit-btn">
                Submit Issue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal success-modal">
            <div className="success-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
            <h3>Issue Submitted Successfully!</h3>
            <p>It will be sorted soon!</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResidentAuth
