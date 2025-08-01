"use client"

import { useState, useEffect } from "react"
import "./styles.css"
import "./modern-styles.css"
import "./pinterest-sidebar.css"
import "./signup-modal.css"
import HomePage from "./components/HomePage"
import CommunitySearch from "./components/CommunitySearch"
import LoginPage from "./components/LoginPage"
import ModernResidentDashboard from "./components/ModernResidentDashboard"
import ModernTechnicianDashboard from "./components/ModernTechnicianDashboard"
import TechnicianTasks from "./components/TechnicianTasks"
import ReportIssue from "./components/ReportIssue"
import IssueHistory from "./components/IssueHistory"
import TaskDetail from "./components/TaskDetail"
import Profile from "./components/Profile"
import Settings from "./components/Settings"
import { mockCommunities, mockUsers, mockIssues } from "./data/mockData"

function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [userType, setUserType] = useState(null)
  const [selectedCommunity, setSelectedCommunity] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)
  const [issues, setIssues] = useState(mockIssues)
  const [users, setUsers] = useState(mockUsers)
  const [notifications, setNotifications] = useState([])

  // Load saved theme on app start
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark-theme")
    }
  }, [])

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page)
    if (data.userType) setUserType(data.userType)
    if (data.community) setSelectedCommunity(data.community)
    if (data.user) setCurrentUser(data.user)
  }

  const handleSignUp = (userData, userType, community) => {
    const newUser = {
      id: Date.now(),
      username: userData.email?.split("@")[0] || `user${Date.now()}`,
      password: userData.password, // Use the custom password from signup
      name: userData.fullName,
      type: userType,
      communityId: community.id,
      ...userData,
      specialization: userType === "technician" ? userData.specialization : undefined,
      unit: userType === "resident" ? userData.unit || "TBD" : undefined,
    }

    setUsers((prev) => [...prev, newUser])
    setCurrentUser(newUser)

    // Navigate to appropriate dashboard
    if (userType === "resident") {
      navigateTo("residentDashboard")
    } else {
      navigateTo("technicianDashboard")
    }
  }

  const handleLogin = (credentials) => {
    console.log("=== LOGIN DEBUG ===")
    console.log("Selected community:", selectedCommunity)
    console.log("User type:", userType)
    console.log("Credentials:", credentials)

    const eligibleUsers = users.filter((u) => {
      return u.communityId === selectedCommunity.id && u.type === userType
    })

    console.log("Eligible users:", eligibleUsers)

    const user = eligibleUsers.find((u) => {
      return u.username === credentials.username && u.password === credentials.password
    })

    console.log("Found user:", user)

    if (user) {
      setCurrentUser(user)
      if (userType === "resident") {
        navigateTo("residentDashboard")
      } else {
        navigateTo("technicianDashboard")
      }
      return true
    }

    return false
  }

  const addIssue = (newIssue) => {
    const issue = {
      ...newIssue,
      id: Date.now(),
      residentId: currentUser.id,
      communityId: selectedCommunity.id,
      status: "open",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setIssues((prev) => [issue, ...prev])

    // Add notification for technicians
    addNotification({
      id: Date.now(),
      type: "new_issue",
      message: `New ${issue.category} issue reported: ${issue.title}`,
      issueId: issue.id,
      timestamp: new Date().toISOString(),
    })

    return issue
  }

  const updateIssueStatus = (issueId, status, notes = "", workPhotos = []) => {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              status,
              updatedAt: new Date().toISOString(),
              technicianNotes: notes,
              workPhotos: workPhotos.length > 0 ? workPhotos : issue.workPhotos,
            }
          : issue,
      ),
    )

    // Add notification for status updates
    const issue = issues.find((i) => i.id === issueId)
    if (issue) {
      addNotification({
        id: Date.now(),
        type: "status_update",
        message: `Issue "${issue.title}" status updated to ${status.replace("_", " ")}`,
        issueId: issueId,
        timestamp: new Date().toISOString(),
      })
    }
  }

  const updateUserProfile = (updatedData) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedData }))
    setUsers((prev) => prev.map((user) => (user.id === currentUser.id ? { ...user, ...updatedData } : user)))
  }

  const addNotification = (notification) => {
    setNotifications((prev) => [notification, ...prev.slice(0, 9)]) // Keep only 10 notifications
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onRoleSelection={(role) => navigateTo("communitySearch", { userType: role })} />

      case "communitySearch":
        return (
          <CommunitySearch
            userType={userType}
            communities={mockCommunities}
            onCommunitySelect={(community) => navigateTo("login", { community })}
            onBack={() => navigateTo("home")}
          />
        )

      case "login":
        return (
          <LoginPage
            userType={userType}
            community={selectedCommunity}
            onLogin={handleLogin}
            onSignUp={handleSignUp}
            onBack={() => navigateTo("communitySearch")}
          />
        )

      case "residentDashboard":
        return (
          <ModernResidentDashboard
            user={currentUser}
            community={selectedCommunity}
            issues={issues.filter((i) => i.residentId === currentUser.id)}
            onNavigate={navigateTo}
            onLogout={() => navigateTo("home")}
            notifications={notifications}
          />
        )

      case "technicianDashboard":
        return (
          <ModernTechnicianDashboard
            user={currentUser}
            community={selectedCommunity}
            issues={issues.filter((i) => i.communityId === selectedCommunity.id)}
            onNavigate={navigateTo}
            onUpdateIssue={updateIssueStatus}
            onLogout={() => navigateTo("home")}
            notifications={notifications}
          />
        )

      case "technicianTasks":
        return (
          <TechnicianTasks
            user={currentUser}
            community={selectedCommunity}
            issues={issues.filter((i) => i.communityId === selectedCommunity.id)}
            onNavigate={navigateTo}
            onUpdateIssue={updateIssueStatus}
            onLogout={() => navigateTo("home")}
            notifications={notifications}
          />
        )

      case "reportIssue":
        return (
          <ReportIssue
            user={currentUser}
            community={selectedCommunity}
            onSubmit={addIssue}
            onBack={() => navigateTo("residentDashboard")}
          />
        )

      case "issueHistory":
        return (
          <IssueHistory
            user={currentUser}
            community={selectedCommunity}
            issues={issues.filter((i) => i.residentId === currentUser.id)}
            onBack={() => navigateTo("residentDashboard")}
          />
        )

      case "profile":
        return (
          <Profile
            user={currentUser}
            userType={userType}
            onNavigate={navigateTo}
            onLogout={() => navigateTo("home")}
            onUpdateProfile={updateUserProfile}
          />
        )

      case "settings":
        return (
          <Settings
            user={currentUser}
            userType={userType}
            onNavigate={navigateTo}
            onLogout={() => navigateTo("home")}
            onUpdateProfile={updateUserProfile}
          />
        )

      default:
        if (currentPage.startsWith("taskDetail-")) {
          const issueId = Number.parseInt(currentPage.split("-")[1])
          return (
            <TaskDetail
              user={currentUser}
              community={selectedCommunity}
              issue={issues.find((i) => i.id === issueId)}
              onUpdateIssue={updateIssueStatus}
              onBack={() => navigateTo("technicianDashboard")}
              onNavigate={navigateTo}
              onLogout={() => navigateTo("home")}
            />
          )
        }
        return <HomePage onRoleSelection={(role) => navigateTo("communitySearch", { userType: role })} />
    }
  }

  return <div className="app">{renderPage()}</div>
}

export default App
