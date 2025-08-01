"use client"

import { useState } from "react"
import Footer from "./Footer"

const CommunitySearch = ({ userType, communities, onCommunitySelect, onBack }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")

  const communityTypes = [
    { id: "all", label: "All" },
    { id: "gated", label: "Gated Communities" },
    { id: "university", label: "Universities" },
    { id: "hostel", label: "Hostels" },
    { id: "corporate", label: "Corporate" },
  ]

  const filteredCommunities = communities.filter((community) => {
    const matchesSearch =
      community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      community.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === "all" || community.type === selectedFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="community-search-page">
      <div className="container">
        <header className="search-header">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back
          </button>
          <h1>{userType === "resident" ? "Find Your Community" : "Select Work Area"}</h1>
        </header>

        <div className="search-section">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search by community name or location"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {communityTypes.map((type) => (
              <button
                key={type.id}
                className={`filter-tab ${selectedFilter === type.id ? "active" : ""}`}
                onClick={() => setSelectedFilter(type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="communities-grid">
          {filteredCommunities.map((community) => (
            <div key={community.id} className="community-card">
              <div className="community-image">
                <img src={community.image || "/placeholder.svg"} alt={community.name} />
              </div>
              <div className="community-info">
                <h3>{community.name}</h3>
                <span className="community-type">{community.typeLabel}</span>
                <p className="community-location">{community.location}</p>
                <div className="community-stats">
                  {userType === "resident" ? (
                    <span>{community.residents} residents</span>
                  ) : (
                    <span>{community.activeIssues} active issues</span>
                  )}
                </div>
              </div>
              <button className="select-community-btn" onClick={() => onCommunitySelect(community)}>
                {userType === "resident" ? "Login as Resident" : "Login as Technician"}
              </button>
            </div>
          ))}
        </div>

        {filteredCommunities.length === 0 && (
          <div className="no-results">
            <p>No communities found matching your search criteria.</p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  )
}

export default CommunitySearch
