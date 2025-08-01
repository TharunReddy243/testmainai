"use client"

import { useState } from "react"

const PinterestSidebar = ({ userType, currentPage, onNavigate, onLogout, user, notifications = [] }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const residentNavItems = [
    {
      section: "Main",
      items: [
        { id: "residentDashboard", label: "Dashboard", icon: "home", active: currentPage === "residentDashboard" },
        { id: "reportIssue", label: "Report Issue", icon: "plus", active: currentPage === "reportIssue" },
        { id: "issueHistory", label: "My Issues", icon: "history", active: currentPage === "issueHistory" },
      ],
    },
    {
      section: "Account",
      items: [
        { id: "profile", label: "Profile", icon: "user", active: currentPage === "profile" },
        { id: "settings", label: "Settings", icon: "settings", active: currentPage === "settings" },
      ],
    },
  ]

  const technicianNavItems = [
    {
      section: "Work",
      items: [
        { id: "technicianDashboard", label: "Dashboard", icon: "home", active: currentPage === "technicianDashboard" },
        { id: "technicianTasks", label: "My Tasks", icon: "clipboard", active: currentPage === "technicianTasks" },
      ],
    },
    {
      section: "Account",
      items: [
        { id: "profile", label: "Profile", icon: "user", active: currentPage === "profile" },
        { id: "settings", label: "Settings", icon: "settings", active: currentPage === "settings" },
      ],
    },
  ]

  const navItems = userType === "resident" ? residentNavItems : technicianNavItems
  const unreadCount = notifications.filter((n) => !n.read).length

  const getIcon = (iconName) => {
    const icons = {
      home: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      ),
      plus: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      ),
      history: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v5h5" />
          <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
        </svg>
      ),
      clipboard: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        </svg>
      ),
      user: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      settings: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
        </svg>
      ),
      bell: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      logout: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16,17 21,12 16,7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      ),
    }
    return icons[iconName] || icons.home
  }

  const handleLogout = () => {
    setShowLogoutModal(false)
    onLogout()
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20,6 9,17 4,12" />
          </svg>
        )
      case "warning":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        )
      case "error":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        )
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        )
    }
  }

  return (
    <>
      <div className={`pinterest-sidebar ${isCollapsed ? "collapsed" : ""}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo">R</div>
          <div className="sidebar-title">Reparo</div>
        </div>

        {/* Sidebar Content */}
        <div className="sidebar-content">
          <nav className="sidebar-nav">
            {navItems.map((section) => (
              <div key={section.section} className="nav-section">
                <div className="nav-section-title">{section.section}</div>
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className={`nav-item ${item.active ? "active" : ""}`}
                    onClick={() => onNavigate(item.id)}
                  >
                    <div className="nav-icon">{getIcon(item.icon)}</div>
                    <span className="nav-text">{item.label}</span>
                  </div>
                ))}
              </div>
            ))}

            {/* Notifications */}
            <div className="nav-section">
              <div className="nav-section-title">Notifications</div>
              <div className="nav-item" onClick={() => setShowNotifications(true)}>
                <div className="nav-icon">{getIcon("bell")}</div>
                <span className="nav-text">Notifications</span>
                {unreadCount > 0 && <span className="notification-badge-sidebar">{unreadCount}</span>}
              </div>
            </div>

            {/* Logout */}
            <div className="nav-section">
              <div className="nav-section-title">Account</div>
              <div className="nav-item" onClick={() => setShowLogoutModal(true)}>
                <div className="nav-icon">{getIcon("logout")}</div>
                <span className="nav-text">Logout</span>
              </div>
            </div>
          </nav>
        </div>

        {/* User Profile */}
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.profilePhoto ? (
              <img src={user.profilePhoto || "/placeholder.svg"} alt="Profile" />
            ) : (
              <div className="user-avatar-placeholder">{user?.name?.charAt(0) || "U"}</div>
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || "User"}</div>
            <div className="user-role">{userType === "resident" ? "Resident" : "Technician"}</div>
          </div>
        </div>

        {/* Collapse Toggle */}
        <button className="sidebar-toggle" onClick={() => setIsCollapsed(!isCollapsed)}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ transform: isCollapsed ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>
      </div>

      {/* Notifications Panel */}
      <div className={`notifications-panel ${showNotifications ? "open" : ""}`}>
        <div className="notifications-header">
          <h3>Notifications</h3>
          <button className="close-notifications" onClick={() => setShowNotifications(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="notifications-list">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div key={notification.id} className={`notification-item ${!notification.read ? "unread" : ""}`}>
                <div className={`notification-icon ${notification.type}`}>{getNotificationIcon(notification.type)}</div>
                <div className="notification-content">
                  <div className="notification-title">{notification.title}</div>
                  <div className="notification-message">{notification.message}</div>
                  <div className="notification-time">{notification.time}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-notifications">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <p>No notifications yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="logout-modal-overlay">
          <div className="logout-modal">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout? You'll need to sign in again to access your account.</p>
            <div className="logout-modal-actions">
              <button className="cancel-logout" onClick={() => setShowLogoutModal(false)}>
                Cancel
              </button>
              <button className="confirm-logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay for notifications */}
      {showNotifications && (
        <div
          className="notifications-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            zIndex: 25,
          }}
          onClick={() => setShowNotifications(false)}
        />
      )}
    </>
  )
}

export default PinterestSidebar
