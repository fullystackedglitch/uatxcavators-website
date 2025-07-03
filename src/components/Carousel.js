import React, { useEffect, useRef, useState } from 'react';
import './Carousel.css';

const Carousel = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselItems = [
    { src: '/images/300x200 placeholder.svg', alt: 'Prototype 1' },
    { src: '/images/300x200 placeholder.svg', alt: 'CAD Model' },
    { src: '/images/300x200 placeholder.svg', alt: 'Testing Phase' },
    { src: '/images/300x200 placeholder.svg', alt: 'Drilling Tests' },
    { src: '/images/300x200 placeholder.svg', alt: 'Assembly Process' },
    { src: '/images/300x200 placeholder.svg', alt: 'Final Design' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % carouselItems.length;
        
        // Smooth scroll to the next image
        if (carouselRef.current) {
          const imageWidth = 400 + 32; // image width + gap (2rem = 32px)
          carouselRef.current.scrollTo({
            left: nextIndex * imageWidth,
            behavior: 'smooth'
          });
        }
        
        return nextIndex;
      });
    }, 4000); // 2 seconds hold + 2 seconds transition = 4 seconds total

    return () => clearInterval(interval);
  }, [carouselItems.length]);

  return (
    <section className="section">
      <h2 className="section-title">Our Progress</h2>
      <div className="carousel" ref={carouselRef}>
        {carouselItems.map((item, index) => (
          <img 
            key={index}
            src={item.src} 
            alt={item.alt} 
            className="carousel-image"
          />
        ))}
      </div>
    </section>
  );
};

export default Carousel; 