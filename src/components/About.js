import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Expert Hair Care Since 2010</h3>
            <p>
              Our salon has been serving the community with passion and dedication for over a decade.
              We believe that great hair is more than just a look – it's a feeling of confidence and beauty.
            </p>
            <p>
              Our team of experienced stylists stays up-to-date with the latest trends and techniques
              to ensure you receive the best service possible. We use only premium products and
              provide personalized consultations to understand your unique style and needs.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>10,000+</h4>
                <p>Happy Clients</p>
              </div>
              <div className="stat">
                <h4>15+</h4>
                <p>Expert Stylists</p>
              </div>
              <div className="stat">
                <h4>14</h4>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-placeholder">
              <p>Your Salon Image</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
