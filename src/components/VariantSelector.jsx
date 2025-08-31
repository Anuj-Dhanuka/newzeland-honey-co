import './VariantSelector.css'

const VariantSelector = ({ selectedVariant, onVariantChange }) => {
  const variants = [
    { 
      id: '125g', 
      size: '125g', 
      display: '125g | 4.4oz', 
      image: '/images/variant-image-2.png'
    },
    { 
      id: '250g', 
      size: '250g', 
      display: '250g | 8.8oz', 
      image: '/images/variant-image-2.png'
    },
    { 
      id: '500g', 
      size: '500g', 
      display: '500g | 17.6oz', 
      image: '/images/variant-image-3.png'
    },
    { 
      id: '1kg', 
      size: '1kg', 
      display: '1kg | 35.2oz', 
      image: '/images/variant-image-4.png'
    },
    { 
      id: '300g', 
      size: '300g', 
      display: '300g | 10.6oz', 
      image: '/images/variant-image-5.png'
    },
    { 
      id: '400g', 
      size: '400g', 
      display: '400g | 14.1oz', 
      image: '/images/variant-image-6.png'
    },
    { 
      id: '750g', 
      size: '750g', 
      display: '750g | 26.5oz', 
      image: '/images/variant-image-7.png'
    }
  ]

  const currentVariant = variants.find(v => v.id === selectedVariant)

  return (
    <div className="variant-selector">
      <label className="variant-label">Size (Select One)</label>
      <div className="current-variant">
        Variant: {currentVariant ? currentVariant.display : variants[0].display}
      </div>
      <div className="variant-options">
        {variants.map((variant) => (
          <div
            key={variant.id}
            className={`variant-option ${selectedVariant === variant.id ? 'selected' : ''}`}
            onClick={() => onVariantChange(variant.id)}
          >
            <div className="jar-container">
              <img 
                src={variant.image} 
                alt={`${variant.size} jar`}
                className="jar-image"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VariantSelector