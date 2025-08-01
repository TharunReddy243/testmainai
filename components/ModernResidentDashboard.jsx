"use client"

import { useState } from "react"
import PinterestSidebar from "./PinterestSidebar"

const ModernResidentDashboard = ({ user, community, issues, onNavigate, onLogout, notifications = [] }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const openIssues = issues.filter((i) => i.status === "open").length
  const inProgressIssues = issues.filter((i) => i.status === "in_progress").length
  const assignedIssues = issues.filter((i) => i.status === "assigned").length
  const resolvedThisMonth = issues.filter((i) => {
    const issueDate = new Date(i.createdAt)
    const now = new Date()
    return (
      i.status === "resolved" &&
      issueDate.getMonth() === now.getMonth() &&
      issueDate.getFullYear() === now.getFullYear()
    )
  }).length

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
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

  const getStatusLabel = (status) => {
    switch (status) {
      case "open":
        return "Open"
      case "assigned":
        return "Assigned"
      case "in_progress":
        return "In Progress"
      case "resolved":
        return "Resolved"
      default:
        return "Unknown"
    }
  }

  const handleStatusCardClick = (status) => {
    setSelectedStatus(status)
  }

  return (
    <div className="modern-dashboard">
      <PinterestSidebar
        userType="resident"
        currentPage="residentDashboard"
        onNavigate={onNavigate}
        onLogout={onLogout}
        user={user}
        notifications={notifications}
      />

      <div className="modern-main">
        {/* Top Bar with Search */}
        <div className="top-bar">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search your issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="top-bar-actions">
            <button className="notification-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {notifications.length > 0 && <span className="notification-badge">{notifications.length}</span>}
            </button>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-text">
            <h1>Hello {user.name?.split(" ")[0] || "User"} 👋</h1>
            <p>Have a great day managing your home!</p>
            <button className="primary-action-btn" onClick={() => onNavigate("reportIssue")}>
              Report Issue
            </button>
          </div>
          <div className="welcome-illustration">
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none">
              <rect x="50" y="50" width="200" height="120" rx="20" fill="#f8fafc" />
              <circle cx="150" cy="80" r="20" fill="#4f46e5" />
              <rect x="130" y="100" width="40" height="60" rx="20" fill="#e2e8f0" />
              <rect x="100" y="140" width="100" height="8" rx="4" fill="#cbd5e1" />
              <rect x="120" y="155" width="60" height="6" rx="3" fill="#94a3b8" />
            </svg>
          </div>
        </div>

        {/* Clickable Stats Cards */}
        <div className="stats-grid">
          <div
            className={`stat-card primary clickable ${selectedStatus === "open" ? "selected" : ""}`}
            onClick={() => handleStatusCardClick("open")}
          >
            <div className="stat-content">
              <div className="stat-number">{openIssues}</div>
              <div className="stat-label">Open Issues</div>
            </div>
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
          </div>

          <div
            className={`stat-card secondary clickable ${selectedStatus === "assigned" ? "selected" : ""}`}
            onClick={() => handleStatusCardClick("assigned")}
          >
            <div className="stat-content">
              <div className="stat-number">{assignedIssues}</div>
              <div className="stat-label">Assigned</div>
            </div>
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
          </div>

          <div
            className={`stat-card warning clickable ${selectedStatus === "in_progress" ? "selected" : ""}`}
            onClick={() => handleStatusCardClick("in_progress")}
          >
            <div className="stat-content">
              <div className="stat-number">{inProgressIssues}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12,6 12,12 16,14" />
              </svg>
            </div>
          </div>

          <div
            className={`stat-card success clickable ${selectedStatus === "resolved" ? "selected" : ""}`}
            onClick={() => handleStatusCardClick("resolved")}
          >
            <div className="stat-content">
              <div className="stat-number">{resolvedThisMonth}</div>
              <div className="stat-label">Resolved This Month</div>
            </div>
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filtered Issues */}
        <div className="content-section">
          <div className="section-header">
            <h2>
              {selectedStatus === "all" ? "All Issues" : `${getStatusLabel(selectedStatus)} Issues`}
              {searchTerm && ` matching "${searchTerm}"`}
            </h2>
            <button
              className="view-all-btn"
              onClick={() => {
                setSelectedStatus("all")
                setSearchTerm("")
              }}
            >
              Clear Filters
            </button>
          </div>

          <div className="issues-grid">
            {filteredIssues.map((issue) => (
              <div key={issue.id} className="issue-card-modern">
                <div className="issue-image">
                  <img src={issue.images?.[0] || "/placeholder.svg?height=80&width=80"} alt="Issue" />
                </div>
                <div className="issue-content">
                  <div className="issue-header">
                    <h3>{issue.title}</h3>
                    <span
                      className="status-badge"
                      style={{
                        backgroundColor: getStatusColor(issue.status) + "20",
                        color: getStatusColor(issue.status),
                      }}
                    >
                      {getStatusLabel(issue.status)}
                    </span>
                  </div>
                  <p className="issue-category">{issue.category}</p>
                  <p className="issue-date">{new Date(issue.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredIssues.length === 0 && (
            <div className="no-results">
              <p>No issues found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <div className="action-card" onClick={() => onNavigate("reportIssue")}>
              <div className="action-icon electrical">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" />
                </svg>
              </div>
              <span>Electrical Issue</span>
            </div>

            <div className="action-card" onClick={() => onNavigate("reportIssue")}>
              <div className="action-icon plumbing">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <span>Plumbing Issue</span>
            </div>

            <div className="action-card" onClick={() => onNavigate("reportIssue")}>
              <div className="action-icon civil">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <path d="M3 10h18" />
                </svg>
              </div>
              <span>Civil Issue</span>
            </div>

            <div className="action-card">
              <div className="action-icon emergency">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span>Emergency</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModernResidentDashboard
