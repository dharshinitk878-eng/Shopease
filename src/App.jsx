
import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState(0)

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 1499, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
    { id: 2, name: 'Smart Watch', price: 2499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
    { id: 3, name: 'Travel Backpack', price: 999, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600' },
    { id: 4, name: 'Running Shoes', price: 1899, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' }
  ]

  return (
    <div className="website">

      <header className="navbar">
        <h1>ShopEase.</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="cart">
          🛒 Cart ({cart})
        </div>
      </header>

      <section className="hero" id="home">
        <p className="welcome">WELCOME TO SHOPEASE</p>
        <h2>Find Your Perfect Products</h2>
        <p>Discover amazing products at affordable prices.</p>
        <a href="#products" className="shop-button">
          Shop Now →
        </a>
      </section>

      <section className="products" id="products">
        <h2>Our Products</h2>
        <p className="subtitle">Explore our latest collection</p>

        <div className="product-container">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p className="price">
                ₹{product.price.toLocaleString('en-IN')}
              </p>

              <button onClick={() => setCart(cart + 1)}>
                + Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2>About ShopEase</h2>
        <p>
          ShopEase is your one-stop online shopping destination.
          We bring quality products at affordable prices.
        </p>
      </section>

      <footer id="contact">
        <h2>ShopEase.</h2>
        <p>Your one-stop online shopping destination.</p>
        <p>Contact: support@shopease.com</p>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App
