import "./App.css"
import React, { useState, useEffect } from 'react';

const images = [
  {
    id: 1,
    src: 'https://picsum.photos/id/1015/1200/800',
    title: 'Mountain Vista',
    alt: 'Snow-capped peaks at sunrise',
  },
  {
    id: 2,
    src: 'https://picsum.photos/id/133/1200/800',
    title: 'Ocean Waves',
    alt: 'Crashing waves on rocky shore',
  },
  {
    id: 3,
    src: 'https://picsum.photos/id/201/1200/800',
    title: 'City Skyline',
    alt: 'Night city lights',
  },
  {
    id: 4,
    src: 'https://picsum.photos/id/237/1200/800',
    title: 'Desert Dunes',
    alt: 'Golden sand dunes at sunset',
  },
  {
    id: 5,
    src: 'https://picsum.photos/id/1016/1200/800',
    title: 'Autumn Forest',
    alt: 'Vibrant fall colors in the woods',
  },
  {
    id: 6,
    src: 'https://picsum.photos/id/106/1200/800',
    title: 'Tropical Beach',
    alt: 'Palm trees and turquoise water',
  },
  {
    id: 7,
    src: 'https://picsum.photos/id/145/1200/800',
    title: 'Snowy Cabin',
    alt: 'Cozy cabin in winter wonderland',
  },
  {
    id: 8,
    src: 'https://picsum.photos/id/160/1200/800',
    title: 'Urban Street',
    alt: 'Bustling city street photography',
  },
  {
    id: 9,
    src: 'https://picsum.photos/id/211/1200/800',
    title: 'Misty Lake',
    alt: 'Calm lake surrounded by mountains',
  },
];

const Gallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Photo Gallery</h1>

      <div className="image-grid">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="image-card"
            onClick={() => openLightbox(index)}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
            <div className="overlay">
              <h3>{image.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeLightbox}>
              ×
            </button>

            <button className="nav-btn prev" onClick={goToPrevious}>
              ←
            </button>

            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className="lightbox-image"
            />

            <button className="nav-btn next" onClick={goToNext}>
              →
            </button>

            <div className="caption">
              <h2>{images[currentIndex].title}</h2>
              <p>{images[currentIndex].alt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;