"use client"

import { useState } from "react"
import PinterestSidebar from "./PinterestSidebar"

const TechnicianTasks = ({ user, community, issues, onNavigate, onUpdateIssue, onLogout, notifications }) => {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  // Filter issues based on technician's specialization and community
  const technicianIssues = issues.filter((issue) => {
    if (issue.communityId !== community.id) return false

    // Show issues that are assigned to this technician or match their specialization
    const matchesSpecialization =
      user.specialization === "General Maintenance" ||
      issue.category.toLowerCase().includes(user.specialization.toLowerCase()) ||
      issue.specialization === user.specialization

    return matchesSpecialization
  })

  // Filter by status
  const filteredIssues = technicianIssues.filter((issue) => {
    const matchesFilter = activeFilter === "all" || issue.status === activeFilter
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.category.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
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
      case "closed":
        return "#6b7280"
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

  const getTimeSince = (date) => {
    const now = new Date()
    const issueDate = new Date(date)
    const diffInHours = Math.floor((now - issueDate) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const statusCounts = {
    all: technicianIssues.length,
    open: technicianIssues.filter((i) => i.status === "open").length,
    assigned: technicianIssues.filter((i) => i.status === "assigned").length,
    in_progress: technicianIssues.filter((i) => i.status === "in_progress").length,
    resolved: technicianIssues.filter((i) => i.status === "resolved").length,
  }

  return (
    <div className="modern-dashboard">
      <PinterestSidebar
        userType="technician"
        currentPage="technicianTasks"
        onNavigate={onNavigate}
        onLogout={onLogout}
        user={user}
        notifications={notifications}
      />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <div className="header-left">
            <h1>My Tasks</h1>
            <p>Manage your assigned maintenance tasks</p>
          </div>
          <div className="header-right">
            <div className="search-container">
              <svg
                className="search-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="filter-tabs">
          {[
            { key: "all", label: "All Tasks", count: statusCounts.all },
            { key: "open", label: "Available", count: statusCounts.open },
            { key: "assigned", label: "Assigned", count: statusCounts.assigned },
            { key: "in_progress", label: "In Progress", count: statusCounts.in_progress },
            { key: "resolved", label: "Completed", count: statusCounts.resolved },
          ].map((filter) => (
            <button
              key={filter.key}
              className={`filter-tab ${activeFilter === filter.key ? "active" : ""}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
              <span className="filter-count">{filter.count}</span>
            </button>
          ))}
        </div>

        {/* Tasks Grid */}
        <div className="tasks-grid">
          {filteredIssues.length > 0 ? (
            filteredIssues.map((issue) => (
              <div key={issue.id} className="task-card">
                <div className="task-header">
                  <div className="task-priority" style={{ backgroundColor: getPriorityColor(issue.priority) }}>
                    {issue.priority}
                  </div>
                  <div className="task-time">{getTimeSince(issue.createdAt)}</div>
                </div>

                <div className="task-image">
                  <img
                    src={issue.images?.[0] || "/placeholder.svg?height=200&width=300"}
                    alt="Issue"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=200&width=300"
                    }}
                  />
                </div>

                <div className="task-content">
                  <h3 className="task-title">{issue.title}</h3>
                  <p className="task-description">{issue.description}</p>

                  <div className="task-meta">
                    <div className="task-location">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {issue.building} - {issue.unit}
                    </div>
                    <div className="task-category">{issue.category}</div>
                  </div>

                  <div className="task-status" style={{ color: getStatusColor(issue.status) }}>
                    {issue.status.replace("_", " ").toUpperCase()}
                  </div>
                </div>

                <div className="task-actions">
                  <button className="view-details-btn" onClick={() => onNavigate(`taskDetail-${issue.id}`)}>
                    View Details
                  </button>

                  {issue.status === "open" && (
                    <button
                      className="accept-task-btn"
                      onClick={() => onUpdateIssue(issue.id, "assigned", "Task accepted by technician")}
                    >
                      Accept Task
                    </button>
                  )}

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
            ))
          ) : (
            <div className="no-tasks">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              </svg>
              <h3>No tasks found</h3>
              <p>
                {searchTerm
                  ? `No tasks match "${searchTerm}"`
                  : activeFilter === "all"
                    ? "No tasks available for your specialization"
                    : `No ${activeFilter.replace("_", " ")} tasks`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TechnicianTasks
