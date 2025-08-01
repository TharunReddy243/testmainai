"use client"

import { useState } from "react"
import Footer from "./Footer"

const ReportIssue = ({ user, community, onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    priority: "medium",
    building: "",
    floor: "",
    unit: user.unit,
    specificArea: "",
    images: [],
  })
  const [aiAnalysis, setAiAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const categories = ["Plumbing", "Electrical", "Civil", "Security", "Cleaning", "HVAC", "Other"]

  const priorities = [
    { value: "low", label: "Low", color: "#10b981" },
    { value: "medium", label: "Medium", color: "#f59e0b" },
    { value: "high", label: "High", color: "#ef4444" },
    { value: "emergency", label: "Emergency", color: "#dc2626" },
  ]

  const handleImageUpload = async (files) => {
    const newImages = Array.from(files).slice(0, 3 - formData.images.length)
    const imageUrls = newImages.map((file) => URL.createObjectURL(file))

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...imageUrls],
    }))

    // Simulate AI analysis
    if (imageUrls.length > 0) {
      setIsAnalyzing(true)
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const categories = ["Plumbing", "Electrical", "Civil", "HVAC"]
      const randomCategory = categories[Math.floor(Math.random() * categories.length)]
      const confidence = Math.floor(Math.random() * 15) + 85 // 85-99%

      setAiAnalysis({
        category: randomCategory,
        confidence,
        description: getAiDescription(randomCategory),
      })

      if (!formData.category) {
        setFormData((prev) => ({ ...prev, category: randomCategory }))
      }

      setIsAnalyzing(false)
    }
  }

  const getAiDescription = (category) => {
    const descriptions = {
      Plumbing: "Water damage or plumbing fixtures detected",
      Electrical: "Electrical components or wiring visible",
      Civil: "Structural damage or construction issue identified",
      HVAC: "Heating, ventilation, or cooling system components detected",
    }
    return descriptions[category] || "Issue components detected"
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files)
    }
  }

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const issue = {
      ...formData,
      aiClassification: aiAnalysis,
    }
    onSubmit(issue)
    onBack()
  }

  return (
    <div className="report-issue-page">
      <div className="container">
        <header className="page-header">
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Back
          </button>
          <h1>Report New Issue</h1>
        </header>

        <form onSubmit={handleSubmit} className="report-form">
          <div className="form-section">
            <h2>Issue Details</h2>

            <div className="form-group">
              <label>Issue Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Brief description of the issue"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Priority Level</label>
                <div className="priority-options">
                  {priorities.map((priority) => (
                    <label key={priority.value} className="priority-option">
                      <input
                        type="radio"
                        name="priority"
                        value={priority.value}
                        checked={formData.priority === priority.value}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      />
                      <span style={{ color: priority.color }}>{priority.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed description of the issue"
                rows="4"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Location Details</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Building/Block</label>
                <input
                  type="text"
                  value={formData.building}
                  onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                  placeholder="e.g., Block A"
                />
              </div>

              <div className="form-group">
                <label>Floor</label>
                <input
                  type="text"
                  value={formData.floor}
                  onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                  placeholder="e.g., 2nd Floor"
                />
              </div>

              <div className="form-group">
                <label>Unit/Room</label>
                <input
                  type="text"
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="Unit number"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Specific Area</label>
              <input
                type="text"
                value={formData.specificArea}
                onChange={(e) => setFormData({ ...formData, specificArea: e.target.value })}
                placeholder="e.g., Kitchen, Bathroom, Living Room"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Photo Upload</h2>

            <div
              className={`upload-area ${dragActive ? "drag-active" : ""}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleImageUpload(e.target.files)}
                style={{ display: "none" }}
                id="image-upload"
              />
              <label htmlFor="image-upload" className="upload-label">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21,15 16,10 5,21" />
                </svg>
                <p>Upload up to 3 photos</p>
                <span>Drag & drop or click to browse</span>
              </label>
            </div>

            {formData.images.length > 0 && (
              <div className="image-preview-grid">
                {formData.images.map((image, index) => (
                  <div key={index} className="image-preview">
                    <img src={image || "/placeholder.svg"} alt={`Upload ${index + 1}`} />
                    <button type="button" className="remove-image" onClick={() => removeImage(index)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            {isAnalyzing && (
              <div className="ai-analysis analyzing">
                <div className="loading-spinner"></div>
                <span>Analyzing images...</span>
              </div>
            )}

            {aiAnalysis && (
              <div className="ai-analysis result">
                <div className="ai-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="ai-result">
                  <strong>AI Detected: {aiAnalysis.category}</strong>
                  <span>({aiAnalysis.confidence}% confidence)</span>
                  <p>{aiAnalysis.description}</p>
                </div>
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Submit Issue Report
          </button>
        </form>
      </div>
      
      <Footer />
    </div>
  )
}

export default ReportIssue
