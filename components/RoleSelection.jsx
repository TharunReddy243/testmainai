"use client"

const RoleSelection = ({ onRoleSelect }) => {
  return (
    <div className="page-container role-selection-page">
      <div className="role-content">
        <h2 className="page-title">Choose Your Role</h2>
        <p className="page-subtitle">Select how you'd like to use REPARO</p>

        <div className="role-options">
          <div className="role-card" onClick={() => onRoleSelect("resident")}>
            <div className="role-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h3>I am a Resident</h3>
            <p>Report maintenance issues in your apartment</p>
            <div className="role-features">
              <span>• Submit maintenance requests</span>
              <span>• Track issue status</span>
              <span>• Upload photos</span>
            </div>
          </div>

          <div className="role-card" onClick={() => onRoleSelect("technician")}>
            <div className="role-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <h3>I am a Technician</h3>
            <p>Manage and resolve maintenance tasks</p>
            <div className="role-features">
              <span>• View assigned tasks</span>
              <span>• Update task status</span>
              <span>• Manage workload</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
