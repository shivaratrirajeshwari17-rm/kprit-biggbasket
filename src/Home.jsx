
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// Landing page with links to the shop categories and store information.
function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">
            ✨ FRESHNESS AT YOUR DOORSTEP
          </span>

          <h1>
            Eat Fresh.
            <br />
            Live <span>Healthy.</span>
          </h1>

          <p className="description">
            Discover fresh vegetables, seasonal fruits and
            quality non-vegetarian products. Everything your
            family needs, delivered with care.
          </p>

          <Link to="/veg" className="shop-btn">
            Shop Fresh Products →
          </Link>

          <div className="hero-features">
            <div>
              <span>🥬</span>
              <p>Fresh Products</p>
            </div>

            <div>
              <span>💚</span>
              <p>Quality You Trust</p>
            </div>

            <div>
              <span>🚚</span>
              <p>Home Delivery</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh vegetables and fruits"
          />

          <div className="hero-image-label">
            <span>🌱</span>
            <div>
              <h3>Fresh Everyday</h3>
              <p>Good food, happy living</p>
            </div>
          </div>
        </div>

      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <span className="home-tag">WELCOME TO BIGGBASKET</span>

        <h2>
          Your Everyday Grocery
          <span> Shopping Partner</span>
        </h2>

        <p>
          From farm-fresh vegetables to quality meat,
          find your everyday essentials in one convenient place.
          We make grocery shopping simple and enjoyable.
        </p>
      </section>

      {/* Categories Section */}
      <section className="categories">

        <div className="section-heading">
          <span className="home-tag">SHOP BY CATEGORY</span>
          <h2>Explore Our Fresh Collection</h2>
          <p>
            Choose your favourites from our carefully selected products.
          </p>
        </div>

        <div className="category-container">

          {/* Vegetable Category */}
          <Link to="/veg" className="category-card">

            <div className="category-image">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
                alt="Fresh vegetables"
              />
            </div>

            <div className="category-content">
              <span className="category-label">FRESH & HEALTHY</span>
              <h3>Fresh Vegetables & Fruits</h3>

              <p>
                Naturally fresh goodness for your everyday meals.
              </p>

              <span className="category-explore">
                Explore Collection →
              </span>
            </div>

          </Link>

          {/* Non-Veg Category */}
          <Link to="/nonveg" className="category-card">

            <div className="category-image">
              <img
                src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700"
                alt="Fresh meat products"
              />
            </div>

            <div className="category-content">
              <span className="category-label">QUALITY SELECTION</span>
              <h3>Fresh Non-Veg Products</h3>

              <p>
                Explore chicken, fish, mutton and seafood.
              </p>

              <span className="category-explore">
                Explore Collection →
              </span>
            </div>

          </Link>

          {/* Desserts Category */}
          <Link to="/deserts" className="category-card">

            <div className="category-image">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
                alt="Chocolate cake and desserts"
              />
            </div>

            <div className="category-content">
              <span className="category-label">SWEET & DELICIOUS</span>
              <h3>Desserts</h3>

              <p>
                Treat yourself to cakes, brownies and other sweet favourites.
              </p>

              <span className="category-explore">
                Explore Collection →
              </span>
            </div>

          </Link>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-benefits">

        <div className="section-heading">
          <span className="home-tag">THE BIGGBASKET PROMISE</span>
          <h2>Why Shop With Us?</h2>
          <p>
            Making your everyday grocery shopping easier.
          </p>
        </div>

        <div className="benefit-container">

          <div className="benefit-card">
            <div className="benefit-icon">🌿</div>
            <h3>Fresh Selection</h3>
            <p>
              A selection of fresh vegetables, fruits and groceries.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">⭐</div>
            <h3>Quality Products</h3>
            <p>
              Carefully selected products for your daily needs.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>
              Everyday grocery essentials at reasonable prices.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">🚚</div>
            <h3>Easy Shopping</h3>
            <p>
              Convenient online shopping from the comfort of home.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom Banner */}
      <section className="home-banner">

        <div>
          <span>❤️ MADE FOR YOUR FAMILY</span>
          <h2>Bring Home Freshness Today!</h2>
          <p>
            Make every meal special with quality everyday groceries.
          </p>
        </div>

        <Link to="/veg" className="banner-btn">
          Start Shopping →
        </Link>

      </section>

      {/* Footer */}
      <footer className="home-footer">

        <h2>
          bigg<span>basket</span>
        </h2>

        <p>Freshness Delivered With Love ❤️</p>

        <div className="home-footer-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables</Link>
          <Link to="/nonveg">Non Veg</Link>
          <Link to="/deserts">Desserts</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <div className="home-footer-line"></div>

        <p className="home-copyright">
          © 2026 BiggBasket. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;
