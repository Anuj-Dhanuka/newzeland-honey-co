import { useState } from 'react'
import './ProductGallery.css'

const ProductGallery = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const mainImages = [
    {
      id: 1,
      src: '/images/Background.png',
      alt: 'Manuka Honey UMF 24+ - Main Product View'
    },
    {
      id: 2,
      src: '/images/Background.png',
      alt: 'Manuka Honey UMF 24+ - Side View'
    },
    {
      id: 3,
      src: '/images/Background.png',
      alt: 'Manuka Honey UMF 24+ - Back View'
    },
    {
      id: 4,
      type: 'video',
      alt: 'Product Video',
      thumbnail: '/images/Background.png'
    }
  ]

  const handleMainImageClick = (index) => {
    setCurrentImageIndex(index)
  }

  const handlePreviousImage = () => {
    setCurrentImageIndex(prev => prev > 0 ? prev - 1 : mainImages.length - 1)
  }

  const handleNextImage = () => {
    setCurrentImageIndex(prev => prev < mainImages.length - 1 ? prev + 1 : 0)
  }

  const currentImage = mainImages[currentImageIndex]

  return (
    <div className="gallery-viewer">
      <div className="main-product-carousel">
        <div className="carousel-container">
          <div className="carousel-image-container">
            {currentImage.type === 'video' ? (
              <div className="video-container">
                <img src={currentImage.thumbnail} alt={currentImage.alt} className="video-thumbnail" />
                <div className="video-overlay">
                  <div className="play-button">▶</div>
                  <span className="video-label">Watch Product Video</span>
                </div>
              </div>
            ) : (
              <img 
                src={currentImage.src} 
                alt={currentImage.alt}
                className="main-product-image"
              />
            )}
          </div>
          
          <button 
            className="carousel-nav carousel-prev"
            onClick={handlePreviousImage}
            aria-label="Previous image"
          >
            <img src="/images/Vector.svg" alt="Previous" className="carousel-arrow" />
          </button>
          <button 
            className="carousel-nav carousel-next"
            onClick={handleNextImage}
            aria-label="Next image"
          >
            <img src="/images/Button - Next slide → SVG.svg" alt="Next" className="carousel-arrow" />
          </button>
          
        </div>
      </div>

      <div className="thumbnail-gallery-container">
        <div className="thumbnail-grid">
          <div className="thumbnail-row row-2">
            <div className="thumbnail-item" onClick={() => handleMainImageClick(1)}>
              <img src="/images/gallery-image-1.png" alt="View 1" />
            </div>
            <div className="thumbnail-item" onClick={() => handleMainImageClick(2)}>
              <img src="/images/gallery-image-2.png" alt="View 2" />
            </div>
          </div>
          
          <div className="thumbnail-row row-2">
            <div className="thumbnail-item2" onClick={() => handleMainImageClick(1)}>
              <img src="/images/gallery-image-3.png" alt="View 3" />
            </div>
          </div>
          
          <div className="thumbnail-row row-2">
            <div className="thumbnail-item" onClick={() => handleMainImageClick(1)}>
              <img src="/images/gallery-image-4.png" alt="View 3" />
            </div>
            <div className="thumbnail-item" onClick={() => handleMainImageClick(0)}>
              <img src="/images/gallery-image-5.png" alt="View 4" />
            </div>
          </div>
          
          <div className="thumbnail-row row-2">
            <div className="thumbnail-item" onClick={() => handleMainImageClick(2)}>
              <img src="/images/gallery-image-6.png" alt="View 5" />
            </div>
            <div className="thumbnail-item" onClick={() => handleMainImageClick(0)}>
              <img src="/images/gallery-image-7.png" alt="View 6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductGallery