"use client"

import Footer from './Footer';

const HomePage = ({ onRoleSelection }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="landing-page">
      {/* Header Navigation */}
      <header className="header">
        <div className="container">
          <div className="nav-brand">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9,22 9,12 15,12 15,22" />
              </svg>
              <span className="brand-name">REPARO</span>
            </div>
          </div>
          <div className="nav-right">
            <nav className="nav-menu">
              <a href="#home">Home</a>
              <a href="#services" onClick={() => scrollToSection("service-cards")}>
                Our Services
              </a>
              <a href="#about" onClick={() => scrollToSection("about-section")}>
                About Us
              </a>
              
              <a href="#report" onClick={() => onRoleSelection("resident")}>
                Report Issue
              </a>
            </nav>
            <button className="cta-button" onClick={() => onRoleSelection("resident")}>
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                We will manage your <br />
                maintenance issues <span className="highlight">using AI technology</span>
              </h1>
              <p>
                Professional and experienced maintenance management powered by artificial intelligence that delivers the
                results you expect. We pride ourselves on providing reliable, fast and AI-enhanced detailed service.
              </p>
              <div className="hero-buttons">
                <button className="primary-btn" onClick={() => onRoleSelection("resident")}>
                  I'm an Issue Reporter
                </button>
                <button className="secondary-btn" onClick={() => onRoleSelection("technician")}>
                  I'm a Technician
                </button>
              </div>
            </div>
            <div className="hero-image">
              <div className="illustration">
                <img src="/image2.jpeg" alt="AI-enhanced maintenance worker" style={{ width: '100%', height: 'auto', borderRadius: '16px', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="service-categories">
        <div className="container">
          <div className="breadcrumb">
            <span>Home</span>
            <span>•</span>
            <span>Office</span>
            <span>•</span>
            <span>Apartment</span>
            <span></span>
          </div>
          <p className="service-description">
            Call us today to schedule a comprehensive AI-powered maintenance service for your home, office or apartment,
            based on your specific needs. Our intelligent system guarantees satisfaction and will deliver the service
            you expect!
          </p>
          <div className="frequency-options">
            <div className="frequency-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
              <span>Emergency</span>
            </div>
            <div className="frequency-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
              <span>Scheduled</span>
            </div>
            <div className="frequency-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
              <span>AI-Preventive</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="service-cards" id="service-cards">
        <div className="container">
          <div className="cards-grid">
            <div className="service-card">
              <div className="card-icon electrical">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" />
                </svg>
              </div>
              <h3>Electrical Issues</h3>
              <p>
                Expert electrical maintenance and repair services for all your power-related problems and installations.
              </p>
              <a href="#" className="read-more">
                Read More →
              </a>
            </div>

            <div className="service-card">
              <div className="card-icon plumbing">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <h3>Plumbing & Water</h3>
              <p>
                Professional plumbing services including leak repairs, pipe maintenance, and water system optimization.
              </p>
              <a href="#" className="read-more">
                Read More →
              </a>
            </div>

            {/* <div className="service-card">
              <div className="card-icon civil">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <path d="M3 10h18" />
                </svg>
              </div>
              <h3>Civil Works</h3>
              <p>
                Complete civil maintenance including structural repairs, construction work, and building maintenance.
              </p>
              <a href="#" className="read-more">
                Read More →
              </a>
            </div> */}

            <div className="service-card">
              <div className="card-icon general">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
              </div>
              <h3>Civil Works</h3>
              <p>Complete civil maintenance including structural repairs, construction work, and building maintenance.</p>
              <a href="#" className="read-more">
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 1 */}
      <section className="feature-section" id="about-section">
        <div className="container">
          <div className="feature-content">
            <div className="feature-image">
              <div className="illustration">
                <img src="/image1.jpeg" alt="AI-enhanced maintenance worker" style={{ width: '100%', height: 'auto', borderRadius: '16px', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="feature-text">
              <h2>
                Maintenance management <br />
                <span className="highlight">at your convenience</span>
              </h2>
              <p>
                We will work with your schedule to have your issues resolved at your convenience. We are available 7
                days a week to meet your specific needs.
              </p>
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span>Expert maintenance technicians</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v6m0 6v6" />
                    </svg>
                  </div>
                  <span>Affordable pricing</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  </div>
                  <span>Guaranteed results</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 2 */}
      <section className="feature-section reverse">
        <div className="container">
          <div className="feature-content">
            <div className="feature-text">
              <h2>
                AI-powered solutions <br />
                <span className="highlight">safe for your property</span>
              </h2>
              <p>
                We will service your home to help keep you and your family safe. We are equipped with the newest,
                proven, and advanced AI-powered maintenance monitoring supplies.
              </p>
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <span>We only use environmentally safe products</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12l2 2 4-4" />
                      <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" />
                      <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" />
                    </svg>
                  </div>
                  <span>Tools and equipment are safe for safety</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22,4 12,14.01 9,11.01" />
                    </svg>
                  </div>
                  <span>We disinfect to kill harmful bacteria</span>
                </div>
              </div>
            </div>
            <div className="feature-image">
              <div className="illustration">
               <img src="/image3.jpeg" alt="AI-enhanced maintenance worker" style={{ width: '100%', height: 'auto', borderRadius: '16px', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default HomePage;
