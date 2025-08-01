"use client"

import { useState } from "react"
import PinterestSidebar from "./PinterestSidebar"

const TaskDetail = ({ user, community, issue, onUpdateIssue, onBack, onNavigate, onLogout, notifications = [] }) => {
  const [status, setStatus] = useState(issue?.status || "open")
  const [notes, setNotes] = useState(issue?.technicianNotes || "")
  const [workPhotos, setWorkPhotos] = useState(issue?.workPhotos || [])
  const [newPhotos, setNewPhotos] = useState([])

  if (!issue) {
    return (
      <div className="modern-dashboard">
        <PinterestSidebar
          userType="technician"
          currentPage="technicianDashboard"
          onNavigate={onNavigate}
          onLogout={onLogout}
          user={user}
          notifications={notifications}
        />
        <div className="modern-main">
          <div className="error-container">
            <h2>Issue not found</h2>
            <button onClick={onBack} className="back-btn">
              Go Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files)
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setNewPhotos((prev) => [...prev, e.target.result])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleUpdateStatus = () => {
    const allPhotos = [...workPhotos, ...newPhotos]
    onUpdateIssue(issue.id, status, notes, allPhotos)
    onBack()
  }

  const getStatusColor = (currentStatus) => {
    switch (currentStatus) {
      case "open":
        return "#ef4444"
      case "assigned":
        return "#f59e0b"
      case "in_progress":
        return "#3b82f6"
      case "resolved":
        return "#10b981"
      default:
        return "#6b7280"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "emergency":
        return "#dc2626"
      case "high":
        return "#ef4444"
      case "medium":
        return "#f59e0b"
      case "low":
        return "#10b981"
      default:
        return "#6b7280"
    }
  }

  return (
    <div className="modern-dashboard">
      <PinterestSidebar
        userType="technician"
        currentPage="technicianDashboard"
        onNavigate={onNavigate}
        onLogout={onLogout}
        user={user}
        notifications={notifications}
      />

      <div className="modern-main">
        <div className="task-detail-container">
          <div className="task-detail-header">
            <button onClick={onBack} className="back-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
              Back to Dashboard
            </button>
            <h1>Task Details</h1>
          </div>

          <div className="task-detail-content">
            <div className="task-info-section">
              <div className="task-header-info">
                <h2>{issue.title}</h2>
                <div className="task-badges">
                  <span
                    className="status-badge-large"
                    style={{
                      backgroundColor: getStatusColor(issue.status) + "20",
                      color: getStatusColor(issue.status),
                    }}
                  >
                    {issue.status.charAt(0).toUpperCase() + issue.status.slice(1).replace("_", " ")}
                  </span>
                  <span
                    className="priority-badge-large"
                    style={{
                      backgroundColor: getPriorityColor(issue.priority) + "20",
                      color: getPriorityColor(issue.priority),
                    }}
                  >
                    {issue.priority?.toUpperCase() || "MEDIUM"} PRIORITY
                  </span>
                </div>
              </div>

              <div className="task-meta">
                <div className="meta-item">
                  <strong>Location:</strong> {issue.building} - {issue.unit}
                </div>
                <div className="meta-item">
                  <strong>Category:</strong> {issue.category}
                </div>
                <div className="meta-item">
                  <strong>Reported:</strong> {new Date(issue.createdAt).toLocaleDateString()}
                </div>
                <div className="meta-item">
                  <strong>Last Updated:</strong> {new Date(issue.updatedAt).toLocaleDateString()}
                </div>
              </div>

              <div className="task-description">
                <h3>Description</h3>
                <p>{issue.description}</p>
              </div>

              {issue.images && issue.images.length > 0 && (
                <div className="task-images">
                  <h3>Issue Photos</h3>
                  <div className="images-grid">
                    {issue.images.map((image, index) => (
                      <div key={index} className="image-item">
                        <img src={image || "/placeholder.svg"} alt={`Issue photo ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="task-actions-section">
              <div className="status-update-card">
                <h3>Update Task Status</h3>

                <div className="form-group">
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="open">Open</option>
                    <option value="assigned">Assigned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Technician Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add notes about the work performed..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Work Photos</label>
                  <div className="photo-upload-area">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      style={{ display: "none" }}
                      id="work-photos"
                    />
                    <label htmlFor="work-photos" className="photo-upload-btn">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      Upload Work Photos
                    </label>
                  </div>

                  {(workPhotos.length > 0 || newPhotos.length > 0) && (
                    <div className="work-photos-preview">
                      <h4>Work Photos</h4>
                      <div className="photos-grid">
                        {workPhotos.map((photo, index) => (
                          <div key={`existing-${index}`} className="photo-item">
                            <img src={photo || "/placeholder.svg"} alt={`Work photo ${index + 1}`} />
                            <span className="photo-label">Existing</span>
                          </div>
                        ))}
                        {newPhotos.map((photo, index) => (
                          <div key={`new-${index}`} className="photo-item">
                            <img src={photo || "/placeholder.svg"} alt={`New work photo ${index + 1}`} />
                            <span className="photo-label">New</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="action-buttons">
                  <button className="update-btn" onClick={handleUpdateStatus}>
                    Update Task
                  </button>
                  <button className="cancel-btn" onClick={onBack}>
                    Cancel
                  </button>
                </div>
              </div>

              {issue.technicianNotes && (
                <div className="existing-notes-card">
                  <h3>Previous Notes</h3>
                  <p>{issue.technicianNotes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskDetail
