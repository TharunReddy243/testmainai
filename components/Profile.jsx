"use client"

import { useState } from "react"
import PinterestSidebar from "./PinterestSidebar"

const Profile = ({ user, userType, onNavigate, onLogout, onUpdateProfile, notifications = [] }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    unit: user?.unit || "",
    specialization: user?.specialization || "",
    vision: user?.vision || "",
    degree: user?.degree || "",
    college: user?.college || "",
    graduationYear: user?.graduationYear || "",
    profilePhoto: user?.profilePhoto || null,
  })

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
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

  const handleSave = () => {
    onUpdateProfile(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
      unit: user?.unit || "",
      specialization: user?.specialization || "",
      vision: user?.vision || "",
      degree: user?.degree || "",
      college: user?.college || "",
      graduationYear: user?.graduationYear || "",
      profilePhoto: user?.profilePhoto || null,
    })
    setIsEditing(false)
  }

  return (
    <div className="modern-dashboard">
      <PinterestSidebar
        userType={userType}
        currentPage="profile"
        onNavigate={onNavigate}
        onLogout={onLogout}
        user={user}
        notifications={notifications}
      />

      <div className="modern-main">
        <div className="profile-container">
          <div className="profile-header">
            <div className="profile-header-content">
              <h1>My Profile</h1>
              <p>Manage your personal information and preferences</p>
            </div>
            <button
              className={`profile-edit-btn ${isEditing ? "cancel" : ""}`}
              onClick={isEditing ? handleCancel : () => setIsEditing(true)}
            >
              {isEditing ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  Cancel
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  Edit Profile
                </>
              )}
            </button>
          </div>

          <div className="profile-content">
            <div className="profile-sidebar">
              <div className="profile-photo-section">
                <div className="profile-photo-large">
                  {formData.profilePhoto ? (
                    <img src={formData.profilePhoto || "/placeholder.svg"} alt="Profile" />
                  ) : (
                    <div className="photo-placeholder">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                  )}
                </div>
                {isEditing && (
                  <div className="photo-upload-controls">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      style={{ display: "none" }}
                      id="profile-photo-upload"
                    />
                    <label htmlFor="profile-photo-upload" className="upload-photo-btn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7,10 12,15 17,10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Change Photo
                    </label>
                  </div>
                )}
              </div>

              <div className="profile-stats">
                <div className="stat-item">
                  <div className="stat-value">{userType === "resident" ? "Resident" : "Technician"}</div>
                  <div className="stat-label">Role</div>
                </div>
                {userType === "technician" && (
                  <div className="stat-item">
                    <div className="stat-value">{user?.specialization || "General"}</div>
                    <div className="stat-label">Specialization</div>
                  </div>
                )}
                {userType === "resident" && (
                  <div className="stat-item">
                    <div className="stat-value">{user?.unit || "N/A"}</div>
                    <div className="stat-label">Unit</div>
                  </div>
                )}
              </div>
            </div>

            <div className="profile-main">
              <div className="profile-form">
                <div className="form-section">
                  <h3>Basic Information</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="form-value">{user?.name || "Not provided"}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="Enter your email"
                        />
                      ) : (
                        <div className="form-value">{user?.email || "Not provided"}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Phone Number</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="Enter your phone number"
                        />
                      ) : (
                        <div className="form-value">{user?.phone || "Not provided"}</div>
                      )}
                    </div>

                    {userType === "resident" && (
                      <div className="form-group">
                        <label>Unit Number</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={formData.unit}
                            onChange={(e) => handleInputChange("unit", e.target.value)}
                            placeholder="Enter your unit number"
                          />
                        ) : (
                          <div className="form-value">{user?.unit || "Not provided"}</div>
                        )}
                      </div>
                    )}

                    {userType === "technician" && (
                      <div className="form-group">
                        <label>Specialization</label>
                        {isEditing ? (
                          <select
                            value={formData.specialization}
                            onChange={(e) => handleInputChange("specialization", e.target.value)}
                          >
                            <option value="">Select Specialization</option>
                            <option value="Plumbing">Plumbing</option>
                            <option value="Electrical">Electrical</option>
                            <option value="Civil">Civil</option>
                            <option value="General">General Maintenance</option>
                          </select>
                        ) : (
                          <div className="form-value">{user?.specialization || "Not provided"}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-section">
                  <h3>Contact Information</h3>
                  <div className="form-group">
                    <label>Address</label>
                    {isEditing ? (
                      <textarea
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        rows="3"
                        placeholder="Enter your address"
                      />
                    ) : (
                      <div className="form-value">{user?.address || "Not provided"}</div>
                    )}
                  </div>
                </div>

                <div className="form-section">
                  <h3>About Me</h3>
                  <div className="form-group">
                    <label>Vision & Mission</label>
                    {isEditing ? (
                      <textarea
                        value={formData.vision}
                        onChange={(e) => handleInputChange("vision", e.target.value)}
                        rows="4"
                        placeholder="Tell us about your vision and mission..."
                      />
                    ) : (
                      <div className="form-value">{user?.vision || "Not provided"}</div>
                    )}
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button className="save-btn" onClick={handleSave}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                      Save Changes
                    </button>
                    <button className="cancel-btn" onClick={handleCancel}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
