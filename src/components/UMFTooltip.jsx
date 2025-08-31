import { useState, useEffect } from 'react'
import './UMFTooltip.css'

const UMFTooltip = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleToggle = () => {
    setIsVisible(!isVisible)
  }

  const handleClose = () => {
    setIsVisible(false)
  }

  const handleMouseEnter = () => {
    if (!isMobile) {
      setIsVisible(true)
    }
  }

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsVisible(false)
    }
  }

  return (
    <div className="umf-tooltip-container">
      <button 
        className="info-button"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleToggle}
        aria-label="Show UMF and MGO information"
      >
        <svg width="16" height="17" viewBox="0 0 16 17" fill="none">
          <path d="M8 0.5C3.6 0.5 0 4.1 0 8.5C0 12.9 3.6 16.5 8 16.5C12.4 16.5 16 12.9 16 8.5C16 4.1 12.4 0.5 8 0.5ZM8.8 12.1H7.2V7.3H8.8V12.1ZM8.8 5.7H7.2V4.1H8.8V5.7Z" fill="#666666"/>
        </svg>
        <span>What is UMF and MGO?</span>
      </button>
      
      {isVisible && (
        <>

          {isMobile && (
            <div 
              className="tooltip-overlay" 
              onClick={handleClose}
              aria-label="Close tooltip"
            />
          )}
          
          <div className="tooltip-popup">
            <div className="tooltip-arrow"></div>
            <div className="tooltip-content">
              <div className="umf-section">
                <div className="section-header">
                  <p>UMF is the strength and purity rating of Manuka honey.</p>
                </div>
                <div className="scale-container">
                  <div className="scale-row">
                    <div className="scale-item">
                      <span className="scale-label">10+</span>
                      <div className="scale-bar umf-10"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">15+</span>
                      <div className="scale-bar umf-15"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">20+</span>
                      <div className="scale-bar umf-20"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">24+</span>
                      <div className="scale-bar umf-24"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">26+</span>
                      <div className="scale-bar umf-26"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">28+</span>
                      <div className="scale-bar umf-28"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">30+</span>
                      <div className="scale-bar umf-30"></div>
                    </div>
                  </div>
                  <p className="scale-description">The higher the number, the greater the potency and rarity of Manuka honey.</p>
                </div>
              </div>
              
              <div className="mgo-section">
                <div className="section-header">
                  <p>MGO is the key natural compound that gives Manuka honey its special antibacterial strength.</p>
                </div>
                <div className="scale-container">
                  <div className="scale-row">
                    <div className="scale-item">
                      <span className="scale-label">263+</span>
                      <div className="scale-bar mgo-263"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">514+</span>
                      <div className="scale-bar mgo-514"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">829+</span>
                      <div className="scale-bar mgo-829"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">1122+</span>
                      <div className="scale-bar mgo-1122"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">1282+</span>
                      <div className="scale-bar mgo-1282"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">1450+</span>
                      <div className="scale-bar mgo-1450"></div>
                    </div>
                    <div className="scale-item">
                      <span className="scale-label">1620+</span>
                      <div className="scale-bar mgo-1620"></div>
                    </div>
                  </div>
                  <p className="scale-description">The higher the number, the higher the antibacterial properties in the honey.</p>
                </div>
              </div>
            </div>
            <div className="tooltip-footer">
              <button 
                className="learn-more-btn" 
                onClick={handleClose}
                aria-label="Close tooltip"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default UMFTooltip