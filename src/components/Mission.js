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
      image: "/images/watermelon meeting.jpg",
      duration: 2000,
      alt: "Watermelon Meeting",
      type: "image",
    },
    {
      image: "/images/SLIDE zoom in mtg photo.jpeg",
      duration: 2000,
      alt: "Team Meeting Zoom In",
      type: "image",
    },
    {
      video: "/images/Prototype_cutterhead_microwave.mp4",
      duration: 3000,
      alt: "Prototype Cutterhead Microwave",
      type: "video",
    },
    {
      video: "/images/SLIDE TBM going into ground.mp4",
      duration: 4000,
      alt: "TBM Going Into Ground",
      type: "video",
    },
    {
      leftImage: "/images/SLIDE frame Pa.png",
      rightImage: "/images/SLIDE lateral Pa.png",
      duration: 2000,
      alt: "Frame and Lateral Pa",
      type: "dual-image",
    },
    {
      image: "/images/SLIDE 1 website building.jpg",
      duration: 2000,
      alt: "Website Building Slide 1",
      type: "image",
    },
    {
      image: "/images/SLIDE Eitan boxes.jpg",
      duration: 2000,
      alt: "Eitan Boxes",
      type: "image",
    },
    {
      image: "/images/prototype_with_flag - Edited.jpg",
      duration: 2000,
      alt: "Prototype with American Flag",
      type: "image",
    },
    {
      video: "/images/prototype_digging.mp4",
      duration: 10000,
      alt: "Prototype Digging",
      type: "video",
    },
  ];

  // Preload images and videos
  useEffect(() => {
    const preloadImages = async () => {
      console.log("Starting to preload images...");
      const mediaPromises = slides.map((slide, index) => {
        if (slide.type === "image") {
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
        } else if (slide.type === "dual-image") {
          return Promise.all([
            new Promise((resolve, reject) => {
              const img = new Image();
              img.onload = () => {
                console.log(
                  `Left image ${index + 1} loaded: ${slide.leftImage}`
                );
                resolve();
              };
              img.onerror = (error) => {
                console.error(
                  `Failed to load left image ${index + 1}: ${slide.leftImage}`,
                  error
                );
                reject(error);
              };
              img.src = slide.leftImage;
            }),
            new Promise((resolve, reject) => {
              const img = new Image();
              img.onload = () => {
                console.log(
                  `Right image ${index + 1} loaded: ${slide.rightImage}`
                );
                resolve();
              };
              img.onerror = (error) => {
                console.error(
                  `Failed to load right image ${index + 1}: ${
                    slide.rightImage
                  }`,
                  error
                );
                reject(error);
              };
              img.src = slide.rightImage;
            }),
          ]);
        } else if (slide.type === "video") {
          return new Promise((resolve, reject) => {
            const video = document.createElement("video");
            video.onloadeddata = () => {
              console.log(`Video ${index + 1} loaded: ${slide.video}`);
              resolve();
            };
            video.onerror = (error) => {
              console.error(
                `Failed to load video ${index + 1}: ${slide.video}`,
                error
              );
              reject(error);
            };
            video.src = slide.video;
          });
        }
      });

      try {
        await Promise.all(mediaPromises);
        console.log("All media loaded successfully");
        setImagesLoaded(true);
      } catch (error) {
        console.error("Error loading some media:", error);
        setImagesLoaded(true); // Still show the component even if some media fails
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
          Math.min(1, (windowHeight - rect.top) / (windowHeight * 1.2))
        );
        const slideUpOffset = (1 - slideUpProgress) * 400; // Starts 400px below, travels more distance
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
          >
            {slide.type === "image" && (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url("${slide.image}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
            )}
            {slide.type === "dual-image" && (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    width: "50%",
                    height: "100%",
                    backgroundImage: `url("${slide.leftImage}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                />
                <div
                  style={{
                    width: "50%",
                    height: "100%",
                    backgroundImage: `url("${slide.rightImage}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                />
              </div>
            )}
            {slide.type === "video" && (
              <video
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={slide.video} type="video/mp4" />
              </video>
            )}
          </div>
        ))}
        <div className="parallax-overlay" />
      </div>

      <div
        className="mission-content"
        style={{
          transform: `translateY(${contentOffset}px)`,
          opacity: Math.max(0, 1 - contentOffset / 400),
        }}
      >
        <h2 className="mission-title">Our Mission</h2>
        <div className="mission-text-container">
          <p className="mission-text">
            We are the student engineering team from UATX, a startup university.
            We began with no funding, no lab, and no background in tunneling.{" "}
            <span className="mission-text-gold">
              We are turning a philosophy class whiteboard into a full-scale
              engineering project.
            </span>
          </p>
          <ul className="mission-bullets">
            <li>
              Sent 1200+ sponsorship emails to secure funding and partnerships.
            </li>
            <li>Learned how to CAD, run simulations, and build electrical architecture from scratch.</li>
            <li>Designed innovations for cooling, mucking, and de-clogging.</li>
            <li>Built a 1/3 scale prototype that digs a 9" diameter vertical hole.</li>
          </ul>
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
