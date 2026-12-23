
import React from "react";
import "./AboutUs.css";

// Store information page, divided into introduction, mission, and feature sections.
function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-header">
        <div className="about-header-content">
          <span className="about-tag">WELCOME TO BIGGBASKET</span>

          <h1>
            Bringing Freshness
            <br />
            <span>To Your Doorstep</span>
          </h1>

          <p>
            Your everyday grocery shopping partner.
            Fresh vegetables, fruits and quality products
            delivered with care and convenience.
          </p>

          <a href="/veg" className="about-btn">
            Explore Products →
          </a>
        </div>

        <div className="about-header-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh vegetables and groceries"
          />
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-content">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1543168256-418811576931?w=800"
            alt="Fresh grocery shopping"
          />
        </div>

        <div className="about-text">
          <span className="about-tag">ABOUT OUR STORE</span>

          <h2>
            Who <span>We Are</span>
          </h2>

          <p>
            Welcome to BiggBasket! We are passionate about
            bringing fresh vegetables, fruits and quality
            non-vegetarian products directly to your doorstep.
          </p>

          <p>
            Our goal is to make grocery shopping simple,
            convenient and affordable for every family.
            We focus on freshness, quality and customer
            satisfaction.
          </p>

          <div className="about-highlight">
            <span>🥬</span>
            <div>
              <h3>Freshness You Can Trust</h3>
              <p>
                Quality groceries for your everyday needs.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* Mission Section */}
      <section className="mission-section">

        <span className="about-tag">OUR PURPOSE</span>

        <h2>Our Mission</h2>

        <p>
          To provide fresh, healthy and quality groceries
          at affordable prices while making online shopping
          easy and convenient for every household.
        </p>

        <div className="mission-decoration">
          🌱
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="features">

        <div className="section-heading">
          <span className="about-tag">THE BIGGBASKET EXPERIENCE</span>
          <h2>Why Choose Us?</h2>
          <p>
            Making your everyday grocery shopping easier
            and more enjoyable.
          </p>
        </div>

        <div className="feature-container">

          <div className="feature-card">
            <div className="feature-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>
              Fresh vegetables, fruits and quality grocery
              products for your family.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>
              Shop for your daily essentials at
              reasonable and affordable prices.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>
              Convenient grocery shopping with
              doorstep delivery.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Customer Care</h3>
            <p>
              Your satisfaction and shopping experience
              are important to us.
            </p>
          </div>

        </div>

      </section>

      {/* Closing Banner */}
      <section className="about-banner">

        <h2>Freshness Delivered With Love ❤️</h2>

        <p>
          Make every meal special with fresh and quality groceries.
        </p>

        <a href="/veg" className="about-btn">
          Start Shopping →
        </a>

      </section>

      {/* Footer */}
      <footer className="about-footer">

        <h2>
          bigg<span>basket</span>
        </h2>

        <p>Freshness Delivered With Love ❤️</p>

        <div className="footer-links">
          <a href="/home">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non Veg</a>
          <a href="/cart">Cart</a>
        </div>

        <div className="footer-line"></div>

        <p className="copyright">
          © 2026 BiggBasket. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default AboutUs;
