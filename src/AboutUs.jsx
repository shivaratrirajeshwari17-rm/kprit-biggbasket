
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Header */}
      <section className="about-header">
        <h1>About BiggBasket</h1>
        <p>Freshness, Quality and Happiness Delivered!</p>
      </section>

      {/* About Content */}
      <section className="about-content">

        <div className="about-text">
          <h2>Who We Are</h2>

          <p>
            Welcome to BiggBasket! We are passionate about bringing
            fresh vegetables, fruits and quality non-vegetarian
            products directly to your doorstep.
          </p>

          <p>
            Our goal is to make grocery shopping simple, convenient
            and affordable for every family. We focus on freshness,
            quality and customer satisfaction.
          </p>
        </div>

        <div className="about-image">
          🛒
        </div>

      </section>

      {/* Mission */}
      <section className="mission-section">
        <h2>Our Mission</h2>

        <p>
          To provide fresh, healthy and quality groceries at
          affordable prices while making online shopping easy
          and convenient.
        </p>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-container">

          <div className="feature-card">
            <span>🥬</span>
            <h3>Fresh Products</h3>
            <p>Fresh vegetables and quality products.</p>
          </div>

          <div className="feature-card">
            <span>💰</span>
            <h3>Affordable Prices</h3>
            <p>Quality groceries at reasonable prices.</p>
          </div>

          <div className="feature-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Get your groceries delivered to your home.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h3>BiggBasket</h3>
        <p>Freshness Delivered With Love ❤️</p>
        <p>© 2026 BiggBasket. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default AboutUs;
