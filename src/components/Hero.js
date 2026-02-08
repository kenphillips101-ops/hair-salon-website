import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Our Salon</h1>
        <p className="hero-subtitle">Where Beauty Meets Expertise</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn">Book Appointment</a>
          <a href="#services" className="btn btn-secondary">Our Services</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
