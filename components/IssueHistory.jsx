"use client"

import { useState } from "react"
import Footer from "./Footer"

const IssueHistory = ({ user, community, issues, onBack }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const statusOptions = [
    { value: "all", label: "All" },
    { value: "open", label: "Open" },
    { value: "assigned", label: "Assigned" },
    { value: "in_progress", label: "In Progress" },
    { value: "resolved", label: "Resolved" },
  ]

  const categories = ["All", "Plumbing", "Electrical", "Civil", "Security", "Cleaning", "HVAC", "Other"]

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || issue.status === statusFilter
    const matchesCategory = categoryFilter === "all" || issue.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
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
    <div className="issue-history-page">
      <div className="container">
        <header className="page-header">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back
          </button>
          <h1>My Issues</h1>
        </header>

        <div className="filters-section">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search by title or description"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {statusOptions.map((status) => (
              <button
                key={status.value}
                className={`filter-tab ${statusFilter === status.value ? "active" : ""}`}
                onClick={() => setStatusFilter(status.value)}
              >
                {status.label}
              </button>
            ))}
          </div>

          <div className="filter-row">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="category-filter"
            >
              {categories.map((category) => (
                <option key={category} value={category.toLowerCase()}>
                  {category}
                </option>
              ))}
            </select>

            <div className="sort-options">
              <label>Sort by:</label>
              <select>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priority">By Priority</option>
              </select>
            </div>
          </div>
        </div>

        <div className="issues-list">
          {filteredIssues.map((issue) => (
            <div key={issue.id} className="issue-card expanded">
              <div className="issue-image">
                <img src={issue.images?.[0] || "/placeholder.svg?height=80&width=80"} alt="Issue" />
              </div>
              <div className="issue-details">
                <div className="issue-header">
                  <h3>{issue.title}</h3>
                  <div className="issue-badges">
                    <span className="category-badge">{issue.category}</span>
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
                </div>

                <p className="issue-description">{issue.description}</p>

                <div className="issue-meta">
                  <span className="location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {issue.building} - {issue.unit}
                    {issue.specificArea && ` (${issue.specificArea})`}
                  </span>

                  <span className="priority-indicator" style={{ color: getPriorityColor(issue.priority) }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)}
                  </span>

                  <span className="issue-date">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {new Date(issue.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {issue.aiClassification && (
                  <div className="ai-classification">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                    AI Classification: {issue.aiClassification.category} ({issue.aiClassification.confidence}%)
                  </div>
                )}

                {issue.technicianNotes && (
                  <div className="technician-notes">
                    <strong>Technician Notes:</strong> {issue.technicianNotes}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredIssues.length === 0 && (
          <div className="no-results">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <p>No issues found matching your criteria.</p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  )
}

export default IssueHistory
