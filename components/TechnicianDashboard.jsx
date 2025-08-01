"use client"

import { useState } from "react"

const TechnicianDashboard = ({ user, community, issues, onNavigate, onUpdateIssue, onLogout }) => {
  const [refreshing, setRefreshing] = useState(false)

  const pendingAssignments = issues.filter((i) => i.status === "open")
  const acceptedToday = issues.filter((i) => {
    const today = new Date().toDateString()
    return i.status === "assigned" && new Date(i.updatedAt).toDateString() === today
  })
  const inProgress = issues.filter((i) => i.status === "in_progress")
  const completedThisWeek = issues.filter((i) => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return i.status === "resolved" && new Date(i.updatedAt) > weekAgo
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

  const getTimeSince = (date) => {
    const now = new Date()
    const issueDate = new Date(date)
    const diffInHours = Math.floor((now - issueDate) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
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
    <div className="dashboard-page technician">
      <div className="container">
        <header className="dashboard-header">
          <div className="header-info">
            <h1>{community.name}</h1>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-specialization">{user.specialization}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </header>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#ef4444" }}>
              {pendingAssignments.length}
            </div>
            <div className="stat-label">Pending Assignments</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#f59e0b" }}>
              {acceptedToday.length}
            </div>
            <div className="stat-label">Accepted Today</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#3b82f6" }}>
              {inProgress.length}
            </div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#10b981" }}>
              {completedThisWeek.length}
            </div>
            <div className="stat-label">Completed This Week</div>
          </div>
        </div>

        <div className="assignments-section">
          <div className="section-header">
            <h2>New Assignments (Require Action)</h2>
            <div className="refresh-indicator">
              {refreshing && <div className="loading-spinner small"></div>}
              <span>Auto-refresh</span>
            </div>
          </div>

          <div className="assignments-list">
            {pendingAssignments.map((issue) => (
              <div key={issue.id} className="assignment-card">
                <div className="assignment-image">
                  <img src={issue.images?.[0] || "/placeholder.svg?height=80&width=80"} alt="Issue" />
                </div>
                <div className="assignment-details">
                  <div className="assignment-header">
                    <h3>{issue.title}</h3>
                    <span className="category-badge">{issue.category}</span>
                  </div>
                  <div className="assignment-meta">
                    <span className="location">
                      {issue.building} - {issue.unit}
                    </span>
                    <span className="priority" style={{ color: getPriorityColor(issue.priority) }}>
                      {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)} Priority
                    </span>
                  </div>
                  <p className="assignment-description">{issue.description}</p>
                  <span className="time-since">{getTimeSince(issue.createdAt)}</span>
                </div>
                <div className="assignment-actions">
                  <button className="accept-btn" onClick={() => handleAcceptTask(issue.id)} disabled={refreshing}>
                    Accept
                  </button>
                  <button className="decline-btn" onClick={() => handleDeclineTask(issue.id)} disabled={refreshing}>
                    Decline
                  </button>
                </div>
              </div>
            ))}

            {pendingAssignments.length === 0 && (
              <div className="no-assignments">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
                <p>No new assignments at the moment</p>
              </div>
            )}
          </div>
        </div>

        <div className="active-tasks-section">
          <div className="section-header">
            <h2>Active Tasks</h2>
          </div>

          <div className="tasks-list">
            {[...acceptedToday, ...inProgress].map((issue) => (
              <div key={issue.id} className="task-card">
                <div className="task-image">
                  <img src={issue.images?.[0] || "/placeholder.svg?height=60&width=60"} alt="Issue" />
                </div>
                <div className="task-details">
                  <h3>{issue.title}</h3>
                  <span className="task-location">
                    {issue.building} - {issue.unit}
                  </span>
                  <span
                    className="task-status"
                    style={{
                      backgroundColor: issue.status === "assigned" ? "#f59e0b20" : "#3b82f620",
                      color: issue.status === "assigned" ? "#f59e0b" : "#3b82f6",
                    }}
                  >
                    {issue.status === "assigned" ? "Accepted" : "In Progress"}
                  </span>
                </div>
                <div className="task-actions">
                  <button className="view-details-btn" onClick={() => onNavigate(`taskDetail-${issue.id}`)}>
                    View Details
                  </button>
                  {issue.status === "assigned" && (
                    <button
                      className="start-work-btn"
                      onClick={() => onUpdateIssue(issue.id, "in_progress", "Work started")}
                    >
                      Start Work
                    </button>
                  )}
                </div>
              </div>
            ))}

            {[...acceptedToday, ...inProgress].length === 0 && (
              <div className="no-tasks">
                <p>No active tasks</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TechnicianDashboard
