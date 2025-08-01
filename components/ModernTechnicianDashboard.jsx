"use client"

import { useState } from "react"
import PinterestSidebar from "./PinterestSidebar"

const ModernTechnicianDashboard = ({
  user,
  community,
  issues,
  onNavigate,
  onUpdateIssue,
  onLogout,
  notifications = [],
}) => {
  const [refreshing, setRefreshing] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  // Filter issues by technician's specialization and community
  const relevantIssues = issues.filter((issue) => {
    if (!user.specialization) return true
    return issue.category === user.specialization && issue.communityId === community.id
  })

  const pendingAssignments = relevantIssues.filter((i) => i.status === "open")
  const acceptedToday = relevantIssues.filter((i) => {
    const today = new Date().toDateString()
    return i.status === "assigned" && new Date(i.updatedAt).toDateString() === today
  })
  const inProgress = relevantIssues.filter((i) => i.status === "in_progress")
  const completedThisWeek = relevantIssues.filter((i) => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return i.status === "resolved" && new Date(i.updatedAt) > weekAgo
  })

  const filteredIssues = relevantIssues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleAcceptTask = async (issueId) => {
    setRefreshing(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    onUpdateIssue(issueId, "assigned", "Task accepted by technician")
    setRefreshing(false)
  }

  const handleDeclineTask = async (issueId) => {
    setRefreshing(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    onUpdateIssue(issueId, "open", "Task declined by technician")
    setRefreshing(false)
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

  const getTimeSince = (date) => {
    const now = new Date()
    const issueDate = new Date(date)
    const diffInHours = Math.floor((now - issueDate) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const handleStatusCardClick = (status) => {
    setSelectedStatus(status)
  }

  return (
    <div className="modern-dashboard technician">
      <PinterestSidebar
        userType="technician"
        currentPage="technicianDashboard"
        onNavigate={onNavigate}
        onLogout={onLogout}
        user={user}
        notifications={notifications}
      />

      <div className="modern-main">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search tasks..."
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
            <h1>Hello {user.name?.split(" ")[0] || "Technician"} 🔧</h1>
            <p>Ready to tackle today's {user.specialization || "maintenance"} tasks!</p>
            <div className="specialization-badge">Specialization: {user.specialization || "General Maintenance"}</div>
          </div>
          <div className="welcome-illustration">
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none">
              <rect x="50" y="50" width="200" height="120" rx="20" fill="#f8fafc" />
              <circle cx="150" cy="80" r="20" fill="#10b981" />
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
              <div className="stat-number">{pendingAssignments.length}</div>
              <div className="stat-label">Pending Tasks</div>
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
              <div className="stat-number">{acceptedToday.length}</div>
              <div className="stat-label">Accepted Today</div>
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
              <div className="stat-number">{inProgress.length}</div>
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
              <div className="stat-number">{completedThisWeek.length}</div>
              <div className="stat-label">Completed This Week</div>
            </div>
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22,4 12,14.01 9,11.01" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filtered Tasks */}
        <div className="content-section">
          <div className="section-header">
            <h2>
              {selectedStatus === "all"
                ? "All Tasks"
                : `${selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1)} Tasks`}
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

          <div className="assignments-list">
            {filteredIssues.map((issue) => (
              <div key={issue.id} className="assignment-card-modern">
                <div className="assignment-image">
                  <img src={issue.images?.[0] || "/placeholder.svg?height=80&width=80"} alt="Issue" />
                </div>
                <div className="assignment-content">
                  <div className="assignment-header">
                    <h3>{issue.title}</h3>
                    <span className="priority-badge" style={{ color: getPriorityColor(issue.priority) }}>
                      {issue.priority?.toUpperCase() || "MEDIUM"}
                    </span>
                  </div>
                  <p className="assignment-category">{issue.category}</p>
                  <p className="assignment-location">
                    {issue.building} - {issue.unit}
                  </p>
                  <p className="assignment-time">{getTimeSince(issue.createdAt)}</p>
                  <div className="assignment-status">
                    Status:{" "}
                    <span
                      style={{
                        color:
                          issue.status === "open"
                            ? "#ef4444"
                            : issue.status === "assigned"
                              ? "#f59e0b"
                              : issue.status === "in_progress"
                                ? "#3b82f6"
                                : "#10b981",
                      }}
                    >
                      {issue.status.charAt(0).toUpperCase() + issue.status.slice(1).replace("_", " ")}
                    </span>
                  </div>
                </div>
                <div className="assignment-actions">
                  {issue.status === "open" && (
                    <>
                      <button
                        className="accept-btn-modern"
                        onClick={() => handleAcceptTask(issue.id)}
                        disabled={refreshing}
                      >
                        Accept
                      </button>
                      <button
                        className="decline-btn-modern"
                        onClick={() => handleDeclineTask(issue.id)}
                        disabled={refreshing}
                      >
                        Decline
                      </button>
                    </>
                  )}
                  <button className="view-task-btn" onClick={() => onNavigate(`taskDetail-${issue.id}`)}>
                    View Details
                  </button>
                </div>
              </div>
            ))}

            {filteredIssues.length === 0 && (
              <div className="no-assignments-modern">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
                <p>No tasks found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModernTechnicianDashboard
