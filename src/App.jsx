import { useState } from 'react'
import Header from './components/Header'
import ProductGallery from './components/ProductGallery'
import ProductInfo from './components/ProductInfo'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState(0)

  const addToCart = (quantity = 1) => {
    setCartItems(prev => prev + quantity)
  }

  return (
    <div className="app">
      <Header cartItems={cartItems} />
      <main className="main-content">
        <div className="product-section">
          <ProductGallery />
          <ProductInfo onAddToCart={addToCart} />
        </div>
      </main>
    </div>
  )
}

export default App