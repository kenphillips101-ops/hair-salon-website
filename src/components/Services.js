import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      icon: '✂️',
      title: 'Haircuts & Styling',
      description: 'Professional cuts and styling for all hair types',
      price: 'From $45'
    },
    {
      icon: '🎨',
      title: 'Hair Coloring',
      description: 'Full color, highlights, balayage, and more',
      price: 'From $85'
    },
    {
      icon: '💆',
      title: 'Hair Treatments',
      description: 'Deep conditioning, keratin, and repair treatments',
      price: 'From $60'
    },
    {
      icon: '👰',
      title: 'Special Occasions',
      description: 'Bridal, events, and updo styling',
      price: 'From $120'
    },
    {
      icon: '💇',
      title: 'Blowouts',
      description: 'Professional blow-dry and styling',
      price: 'From $35'
    },
    {
      icon: '✨',
      title: 'Extensions',
      description: 'Clip-in, tape-in, and permanent extensions',
      price: 'From $200'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p className="service-price">{service.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
