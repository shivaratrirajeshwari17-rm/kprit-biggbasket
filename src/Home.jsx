
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">bigg<span>basket</span></h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non Veg</a>
          <a href="/about">About Us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">FRESHNESS AT YOUR DOORSTEP</p>

          <h1>
            Fresh Food,<br />
            Happy <span>Living!</span>
          </h1>

          <p className="description">
            Shop fresh vegetables, fruits and quality meat.
            Everything you need, delivered to your doorstep.
          </p>

          <button className="shop-btn"
            onClick={() => window.location.href = "/veg"}>
            Shop Now →
          </button>
        </div>

        <div className="hero-image">
          <div className="food-circle">
            🥦🥕🍅🍎
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Explore Our Categories</h2>
        <p>Freshness you can trust, quality you deserve.</p>

        <div className="category-container">

          <div className="category-card">
            <div className="category-icon">🥬</div>
            <h3>Fresh Vegetables</h3>
            <p>Farm fresh vegetables and fruits.</p>
            <a href="/veg">Explore →</a>
          </div>

          <div className="category-card">
            <div className="category-icon">🍗</div>
            <h3>Fresh Non-Veg</h3>
            <p>Quality chicken, fish and meat.</p>
            <a href="/nonveg">Explore →</a>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <h3>bigg<span>basket</span></h3>
        <p>Freshness Delivered With Love ❤️</p>
        <p>© 2026 BiggBasket. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
