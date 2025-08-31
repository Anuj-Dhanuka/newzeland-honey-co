import { useState } from 'react'
import VariantSelector from './VariantSelector'
import PaymentOptions from './PaymentOptions'
import QuantitySelector from './QuantitySelector'
import CertificationBadges from './CertificationBadges'
import UMFScale from './UMFScale'
import TasteProfile from './TasteProfile'
import BeautyBundle from './BeautyBundle'
import UMFTooltip from './UMFTooltip'
import './ProductInfo.css'

const ProductInfo = ({ onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState('125g')
  const [selectedPayment, setSelectedPayment] = useState('subscription')
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    onAddToCart(quantity)
  }

  return (
    <div className="product-info">
      <div className="product-title">
        <h1>
          <span className="title-line-1">Manuka Honey</span>
          <span className="title-line-2">
            <span className="umf-text">UMF</span>
            <span className="trademark">™</span>
            <span className="umf-rating">24+</span>
          </span>
          <span className="title-line-3">
            <span className="mgo-text">MGO</span>
            <span className="mgo-rating">1122+</span>
          </span>
        </h1>
      </div>

      <UMFTooltip />

      <div className="subtitle-reviews-row">
        <div className="product-subtitle">
          <strong>The Optimiser</strong>
        </div>
        <div className="reviews-section">
          <div className="stars-container">
            <div className="filled-stars">
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                <path d="M9 0L11.0206 6.21885H18L12.4897 10.0623L14.5103 16.2812L9 12.4377L3.48966 16.2812L5.51031 10.0623L0 6.21885H6.97938L9 0Z" fill="#F1B434"/>
              </svg>
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                <path d="M9 0L11.0206 6.21885H18L12.4897 10.0623L14.5103 16.2812L9 12.4377L3.48966 16.2812L5.51031 10.0623L0 6.21885H6.97938L9 0Z" fill="#F1B434"/>
              </svg>
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                <path d="M9 0L11.0206 6.21885H18L12.4897 10.0623L14.5103 16.2812L9 12.4377L3.48966 16.2812L5.51031 10.0623L0 6.21885H6.97938L9 0Z" fill="#F1B434"/>
              </svg>
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                <path d="M9 0L11.0206 6.21885H18L12.4897 10.0623L14.5103 16.2812L9 12.4377L3.48966 16.2812L5.51031 10.0623L0 6.21885H6.97938L9 0Z" fill="#F1B434"/>
              </svg>
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                <path d="M9 0L11.0206 6.21885H18L12.4897 10.0623L14.5103 16.2812L9 12.4377L3.48966 16.2812L5.51031 10.0623L0 6.21885H6.97938L9 0Z" fill="#F1B434"/>
              </svg>
            </div>
          </div>
          <a href="#" className="reviews-link">825 Reviews</a>
        </div>
      </div>

      <div className="product-description">
        <p>For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.</p>
      </div>

      <div className="company-logos">
        <img src="/images/cert-1-56586a.png" alt="UMF Certification" />
        <img src="/images/cert-2-56586a.png" alt="Organic Certification" />
        <img src="/images/cert-3-56586a.png" alt="Quality Assurance" />
        <img src="/images/cert-4-56586a.png" alt="New Zealand Made" />
        <img src="/images/cert-5-56586a.png" alt="Premium Quality" />
        <img src="/images/cert-6-56586a.png" alt="Trusted Brand" />
      </div>

      <VariantSelector 
        selectedVariant={selectedVariant}
        onVariantChange={setSelectedVariant}
      />

      <PaymentOptions 
        selectedPayment={selectedPayment}
        onPaymentChange={setSelectedPayment}
      />

      <div className="cart-action-row">
        <QuantitySelector 
          quantity={quantity}
          onQuantityChange={setQuantity}
        />
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>

      <BeautyBundle onAddToCart={onAddToCart} />

      <div className="reward-section">
        <div className="reward-logo">
          <img src="/images/Colourclub Logo.svg" alt="Colourclub" className="colourclub-logo" />
        </div>
        <span className="reward-text">Colourclub members earn up to</span>
        <div className="reward-points">56</div>
        <span className="reward-text">reward points when buy this item.</span>
        <a href="#" className="reward-link">Sign up or log in</a>
      </div>

      <div className="delivery-afterpay-section">
        <div className="delivery-row">
          <div className="delivery-info">
            <h4>Delivery</h4>
            <p>FREE DELIVERY ON ORDERS OVER $30</p>
          </div>
          <div className="estimated-delivery">
            <h4>Estimated Delivery Date</h4>
            <p>Jun 9 - Jun 13</p>
          </div>
        </div>
        
        <div className="afterpay-row">
          <div className="afterpay-section">
            <h4>After Pay</h4>
            <div className="afterpay-content">
              <span>or 4 interest-free payments of </span>
              <span className="afterpay-price">$13.97</span>
              <span> with </span>
              <span className="afterpay-logo">afterpay</span>
              <button className="afterpay-info">ⓘ</button>
            </div>
          </div>
        </div>
      </div>

      <UMFScale />

      <TasteProfile />
    </div>
  )
}

export default ProductInfo