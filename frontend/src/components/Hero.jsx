import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="main-heading">
            Discover Your Style
          </h1>
          <p className="hero-desc">
            Shop the latest trends in fashion with our curated collection of 
            high-quality clothing and accessories
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn-shop">
              Shop Collection
            </Link>
            <Link to="/#about" className="btn-learn">
              Learn More
            </Link>
          </div>
        </div>
      </div>
      
      {/* background */}
      <div 
        className="hero-bg"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
        }}
      ></div>
    </section>
  );
}

export default Hero;
