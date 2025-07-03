import React, { useState, useEffect, useRef } from "react";
import "./Mission.css";

const Mission = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [contentOffset, setContentOffset] = useState(0);
  const sectionRef = useRef(null);

  const slides = [
    {
      image: "/images/SLIDE zoom in mtg photo.jpeg",
      duration: 3000,
      alt: "Team Meeting Zoom In",
    },
    {
      image: "/images/SLIDE 1 website building.jpg",
      duration: 1000,
      alt: "Website Building Slide 1",
    },
    {
      image: "/images/SLIDE 2 website building.jpg",
      duration: 1000,
      alt: "Website Building Slide 2",
    },
    {
      image: "/images/SLIDE 3 website building.jpg",
      duration: 1000,
      alt: "Website Building Slide 3",
    },
    {
      image: "/images/SLIDE 4 website building.jpg",
      duration: 1000,
      alt: "Website Building Slide 4",
    },
    {
      image: "/images/SLIDE 5 website building.jpg",
      duration: 1000,
      alt: "Website Building Slide 5",
    },
    {
      image: "/images/SLIDE full mtg photo.jpeg",
      duration: 3000,
      alt: "Full Team Meeting Photo",
    },
  ];

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      console.log("Starting to preload images...");
      const imagePromises = slides.map((slide, index) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            console.log(`Image ${index + 1} loaded: ${slide.image}`);
            resolve();
          };
          img.onerror = (error) => {
            console.error(
              `Failed to load image ${index + 1}: ${slide.image}`,
              error
            );
            reject(error);
          };
          img.src = slide.image;
        });
      });

      try {
        await Promise.all(imagePromises);
        console.log("All images loaded successfully");
        setImagesLoaded(true);
      } catch (error) {
        console.error("Error loading some images:", error);
        setImagesLoaded(true); // Still show the component even if some images fail
      }
    };

    preloadImages();
  }, []);

  // Slideshow timer
  useEffect(() => {
    if (!imagesLoaded) return;

    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, slides[currentSlide].duration);

    return () => clearTimeout(timer);
  }, [currentSlide, slides, imagesLoaded]);

  // Parallax and slide-up scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      setScrollY(scrolled);

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Calculate slide-up offset (starts from bottom, slides up as you scroll)
        const slideUpProgress = Math.max(
          0,
          Math.min(1, (windowHeight - rect.top) / windowHeight)
        );
        const slideUpOffset = (1 - slideUpProgress) * 200; // Starts 200px below
        setContentOffset(slideUpOffset);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial calculation
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate parallax offset for background
  const getParallaxOffset = () => {
    const rate = scrollY * -0.15; // Very subtle background movement
    return rate;
  };

  if (!imagesLoaded) {
    return (
      <section className="mission-section" ref={sectionRef}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading slideshow images...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mission-section" ref={sectionRef}>
      <div
        className="parallax-background"
        style={{
          transform: `translate3d(0, ${getParallaxOffset()}px, 0)`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`background-slide ${
              index === currentSlide ? "active" : ""
            }`}
            style={{
              backgroundImage: `url("${slide.image}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}
        <div className="parallax-overlay" />
      </div>

      <div
        className="mission-content"
        style={{
          transform: `translateY(${contentOffset}px)`,
          opacity: Math.max(0, 1 - contentOffset / 200),
        }}
      >
        <h2 className="mission-title">Our Mission</h2>
        <div className="mission-text-container">
          <p className="mission-text">
            We are the <strong>UATXcavators</strong>: a student team from the
            University of Austin, a startup university built on truth, merit,
            and bold ideals. We began with no funding, no lab, and no background
            in tunneling—but we were fueled by vision and conviction.
          </p>
          <p className="mission-text">
            Competing against the world's top engineering schools, we don't seek
            to diminish them. We aim to prove that <em>grit, not prestige</em>,
            determines what's possible.
          </p>
          <p className="mission-text-highlight">
            <span className="quote-mark quote-start">"</span>We're not just
            building a tunnel. We're building proof.
            <span className="quote-mark quote-end">"</span>
          </p>
        </div>

        <div className="slide-indicators">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
