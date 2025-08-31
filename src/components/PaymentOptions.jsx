import './PaymentOptions.css'

const PaymentOptions = ({ selectedPayment, onPaymentChange }) => {
  const options = [
    {
      id: 'one-time',
      title: 'One-time purchase',
      price: '$55.88 USD',
      isDefault: false
    },
    {
      id: 'subscription',
      title: 'Subscribe & save 20%',
      price: '$44.70 USD',
      isDefault: true
    }
  ]

  return (
    <div className="payment-section">
      <h3 className="payment-title">PAYMENT OPTIONS (SELECT ONE)</h3>
      <div className="payment-container">
        <div className="payment-options">
          {options.map((option) => (
            <button
              key={option.id}
              className={`payment-button ${selectedPayment === option.id ? 'selected' : ''}`}
              onClick={() => onPaymentChange(option.id)}
            >
              <div className="payment-content">
                <div className="payment-title-text">{option.title}</div>
                <div className="payment-price">{option.price}</div>
              </div>
            </button>
          ))}
        </div>
        
        <div className="subscription-info">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM8.8 11.2H7.2V6.4H8.8V11.2ZM8.8 4.8H7.2V3.2H8.8V4.8Z" fill="#313131"/>
          </svg>
          <span>What is a Subscription?</span>
        </div>
      </div>
    </div>
  )
}

export default PaymentOptions