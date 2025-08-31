import './QuantitySelector.css'

const QuantitySelector = ({ quantity, onQuantityChange }) => {
  const handleDecrease = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1)
    }
  }

  const handleIncrease = () => {
    onQuantityChange(quantity + 1)
  }

  return (
    <div className="quantity-section">
      <label className="quantity-label">SELECT QUANTITY</label>
      <div className="quantity-selector">
        <button 
          className="quantity-btn decrease-btn" 
          onClick={handleDecrease}
          disabled={quantity <= 1}
        >
          <svg width="12" height="2" viewBox="0 0 12 2" fill="none">
            <path d="M0 1H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <div className="quantity-display">
          {quantity}
        </div>
        <button 
          className="quantity-btn increase-btn" 
          onClick={handleIncrease}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 0V12M0 6H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default QuantitySelector