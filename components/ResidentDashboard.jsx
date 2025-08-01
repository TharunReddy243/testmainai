"use client"

const ResidentDashboard = ({ user, community, issues, onNavigate, onLogout }) => {
  const openIssues = issues.filter((i) => i.status === "open").length
  const inProgressIssues = issues.filter((i) => i.status === "in_progress").length
  const resolvedThisMonth = issues.filter((i) => {
    const issueDate = new Date(i.createdAt)
    const now = new Date()
    return (
      i.status === "resolved" &&
      issueDate.getMonth() === now.getMonth() &&
      issueDate.getFullYear() === now.getFullYear()
    )
  }).length

  const recentIssues = issues.slice(0, 4)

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

  return (
    <div className="dashboard-page">
      <div className="container">
        <header className="dashboard-header">
          <div className="header-info">
            <h1>{community.name}</h1>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-unit">Unit: {user.unit}</span>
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
              {openIssues}
            </div>
            <div className="stat-label">Open Issues</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#3b82f6" }}>
              {inProgressIssues}
            </div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: "#10b981" }}>
              {resolvedThisMonth}
            </div>
            <div className="stat-label">Resolved This Month</div>
          </div>
        </div>

        <div className="quick-actions">
          <button className="primary-action-btn" onClick={() => onNavigate("reportIssue")}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Report New Issue
          </button>
          <button className="emergency-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Emergency Contact
          </button>
        </div>

        <div className="recent-issues-section">
          <div className="section-header">
            <h2>Recent Issues</h2>
            <button className="view-all-btn" onClick={() => onNavigate("issueHistory")}>
              View All
            </button>
          </div>

          <div className="issues-list">
            {recentIssues.map((issue) => (
              <div key={issue.id} className="issue-card">
                <div className="issue-image">
                  <img src={issue.images?.[0] || "/placeholder.svg?height=60&width=60"} alt="Issue" />
                </div>
                <div className="issue-details">
                  <h3>{issue.title}</h3>
                  <span className="issue-category">{issue.category}</span>
                  <div className="issue-meta">
                    <span
                      className="issue-status"
                      style={{
                        backgroundColor: getStatusColor(issue.status) + "20",
                        color: getStatusColor(issue.status),
                      }}
                    >
                      {getStatusLabel(issue.status)}
                    </span>
                    <span className="issue-date">{new Date(issue.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <nav className="bottom-navigation">
          <button className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            Dashboard
          </button>
          <button className="nav-item" onClick={() => onNavigate("reportIssue")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Report Issue
          </button>
          <button className="nav-item" onClick={() => onNavigate("issueHistory")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v5h5" />
              <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
            </svg>
            History
          </button>
        </nav>
      </div>
    </div>
  )
}

export default ResidentDashboard
