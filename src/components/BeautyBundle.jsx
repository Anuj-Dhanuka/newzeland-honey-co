import { useState } from 'react'
import './BeautyBundle.css'

const BeautyBundle = ({ onAddToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const bundleProducts = [
    {
      id: 1,
      name: 'UMF 20+',
      image: '/images/beauty-bundle-1.png',
      size: '250g'
    },
    {
      id: 2,
      name: 'UMF 24+',
      image: '/images/beauty-bundle-2.png',
      size: '250g'
    },
    {
      id: 3,
      name: 'Wooden Spoon',
      image: '/images/image 152.png',
      size: null
    }
  ]

  const handlePrevious = () => {
    setCurrentSlide(prev => prev > 0 ? prev - 1 : 0)
  }

  const handleNext = () => {
    setCurrentSlide(prev => prev < bundleProducts.length - 1 ? prev + 1 : prev)
  }

  const handleAddBundle = () => {
    onAddToCart(3)
  }

  return (
    <div className="beauty-bundle">
      <div className="bundle-header">
        <div className="bundle-nav">
          <button 
            className="bundle-arrow bundle-prev" 
            onClick={handlePrevious}
            disabled={currentSlide === 0}
          >
            <img src="/images/Vector.svg" alt="Previous" className="bundle-arrow-icon" />
          </button>
          <h3>Beauty Bundle</h3>
          <button 
            className="bundle-arrow bundle-next"
            onClick={handleNext}
            disabled={currentSlide === bundleProducts.length - 1}
          >
            <img src="/images/Button - Next slide → SVG.svg" alt="Next" className="bundle-arrow-icon" />
          </button>
        </div>
      </div>
      
      <div className="bundle-content">
        <div className="bundle-combo">
          {bundleProducts.map((product, index) => (
            <div key={product.id} className="bundle-item-group">
              <div className="bundle-product">
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} />
                </div>
                <h4>{product.name}</h4>
                <div className="product-quantity-container">
                  {product.size && (
                    <select className="bundle-size">
                      <option value={product.size}>{product.size}</option>
                      <option value="125g">125g</option>
                      <option value="500g">500g</option>
                    </select>
                  )}
                </div>
              </div>
              {index < bundleProducts.length - 1 && (
                <div className="bundle-plus">+</div>
              )}
            </div>
          ))}
        </div>
        
        <div className="bundle-pricing">
          <div className="bundle-prices">
            <div className="original-price">$478.75 USD</div>
            <div className="bundle-price">$430.88 USD</div>
            <div className="savings">Save 10%</div>
          </div>
          <button className="bundle-add-btn" onClick={handleAddBundle}>
            Add bundle to cart 
          </button>
        </div>
      </div>
    </div>
  )
}

export default BeautyBundle