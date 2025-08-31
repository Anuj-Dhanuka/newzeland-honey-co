import { useState } from 'react'
import './UMFScale.css'

const UMFScale = () => {
  const [activeScale, setActiveScale] = useState('UMF™ 24+')

  const scales = [
    { id: 'UMF™ 10+', label: 'UMF™ 10+', color: '#E87722' },
    { id: 'UMF™ 15+', label: 'UMF™ 15+', color: '#E10600' },
    { id: 'UMF™ 20+', label: 'UMF™ 20+', color: '#CE0F69' },
    { id: 'UMF™ 24+', label: 'UMF™ 24+', color: '#830065' },
    { id: 'UMF™ 26+', label: 'UMF™ 26+', color: '#0085CA' },
    { id: 'UMF™ 28+', label: 'UMF™ 28+', color: '#3BAD4E' },
    { id: 'UMF™ 30+', label: 'UMF™ 30+', color: '#203E96' }
  ]

  return (
    <div className="umf-scale-section">
      <h4>UMF™ scale</h4>
      <div className="umf-options">
        {scales.map((scale) => (
          <div
            key={scale.id}
            className={`umf-option ${activeScale === scale.id ? 'active' : ''}`}
            onClick={() => setActiveScale(scale.id)}
            style={{ 
              '--scale-color': scale.color,
              borderBottomColor: scale.color 
            }}
          >
            <span className="umf-label">{scale.label}</span>
            {activeScale === scale.id && (
              <div 
                className="active-indicator"
                style={{ backgroundColor: scale.color }}
              ></div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default UMFScale