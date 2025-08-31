import './TasteProfile.css'

const TasteProfile = () => {
  const indicatorPosition = 47.5;

  return (
    <div className="taste-profile-section">
      <h4>Taste Profile</h4>
      <div className="taste-slider-container">
        <div className="taste-slider">
          <div 
            className="taste-indicator"
            style={{ left: `calc(${indicatorPosition}% - 9px)` }}
          >
            <div className="indicator-dot"></div>
          </div>
        </div>
        <div className="taste-labels">
          <span className="taste-left">Clean & Intense</span>
          <span className="taste-right">Bold & Intense</span>
        </div>
      </div>
    </div>
  )
}

export default TasteProfile