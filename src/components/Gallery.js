import React from 'react';
import './Gallery.css';

function Gallery() {
  // Placeholder colors for gallery items
  const galleryItems = [
    { id: 1, color: '#e8d5b5' },
    { id: 2, color: '#d4a574' },
    { id: 3, color: '#c9a961' },
    { id: 4, color: '#b89651' },
    { id: 5, color: '#a68444' },
    { id: 6, color: '#947238' }
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2>Our Work</h2>
        <p className="gallery-subtitle">Explore our latest transformations and styles</p>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item" style={{ backgroundColor: item.color }}>
              <div className="gallery-overlay">
                <p>Beautiful Transformation</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
