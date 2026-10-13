import React, { useState, useEffect, useRef } from "react";
import "./Mission.css";

// Web-sized copies of the originals live in /images/slideshow
const slides = [
  // 2026–27 season kickoff
  {
    image: "/images/slideshow/kickoff-bowling-1.jpg",
    duration: 2000,
    alt: "Team kickoff at Highland Lanes",
  },
  {
    image: "/images/slideshow/kickoff-signing.jpg",
    duration: 2000,
    alt: "Signing on for the 2026–27 season",
  },
  {
    image: "/images/slideshow/kickoff-bowling-2.jpg",
    duration: 1500,
    alt: "Team bowling at the season kickoff",
  },
  {
    image: "/images/slideshow/kickoff-bowling-3.jpg",
    duration: 1500,
    alt: "Strategy session at the season kickoff",
  },
  // 2025–26 season
  {
    image: "/images/slideshow/sunshot.jpg",
    duration: 2000,
    alt: "Liora famous sunshot",
  },
  {
    image: "/images/slideshow/watermelon-meeting.jpg",
    duration: 1500,
    alt: "UATXcavators Watermelon Meeting",
  },
  {
    image: "/images/slideshow/team-meeting.jpg",
    duration: 1500,
    alt: "Team Meeting Zoom In",
  },
  {
    video: "/images/slideshow/cutterhead-microwave.mp4",
    poster: "/images/slideshow/cutterhead-microwave-poster.jpg",
    duration: 1500,
    alt: "Prototype Cutterhead Microwave",
  },
  {
    video: "/images/slideshow/tbm-into-ground.mp4",
    poster: "/images/slideshow/tbm-into-ground-poster.jpg",
    duration: 2000,
    alt: "TBM Going Into Ground",
  },
  {
    image: "/images/slideshow/prototype-with-flag.jpg",
    duration: 2000,
    alt: "Prototype with American Flag",
  },
  {
    video: "/images/slideshow/prototype-digging.mp4",
    poster: "/images/slideshow/prototype-digging-poster.jpg",
    duration: 3000,
    alt: "Prototype Digging",
  },
  {
    image: "/images/slideshow/website-building.jpg",
    duration: 2000,
    alt: "Website Building Slide 1",
  },
  {
    image: "/images/slideshow/electrical-panel.jpg",
    duration: 2000,
    alt: "UATXcavators Electrical Panel",
  },
  {
    image: "/images/slideshow/judah-weld.jpg",
    duration: 2000,
    alt: "Judah Welding",
  },
  {
    image: "/images/slideshow/sparky.jpg",
    duration: 2000,
    alt: "sparky",
  },
];

// Parallax + slide-up only on larger screens; on phones they cost more than they add
const MOTION_QUERY =
  "(min-width: 769px) and (prefers-reduced-motion: no-preference)";

const Mission = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const contentRef = useRef(null);
  const videoRefs = useRef([]);
  // Slides whose images have been requested. Only the current and next slides are
  // fetched up front, so the page doesn't download every photo on first load.
  const loadedSlides = useRef(new Set());
  loadedSlides.current.add(currentSlide);
  loadedSlides.current.add((currentSlide + 1) % slides.length);

  // Advance the slideshow
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, slides[currentSlide].duration);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  // Only the visible video plays; the rest stay paused on their poster frame
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === currentSlide) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [currentSlide]);

  // Parallax background and slide-up content (desktop only)
  useEffect(() => {
    const media = window.matchMedia(MOTION_QUERY);
    let frame = null;

    const update = () => {
      frame = null;
      const background = backgroundRef.current;
      const content = contentRef.current;
      const section = sectionRef.current;
      if (!background || !content || !section) return;

      if (!media.matches) {
        background.style.transform = "";
        content.style.transform = "";
        content.style.opacity = "";
        return;
      }

      background.style.transform = `translate3d(0, ${
        window.scrollY * -0.15
      }px, 0)`;

      // Content starts 400px low and slides up as the section scrolls into view
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (windowHeight - rect.top) / (windowHeight * 1.2))
      );
      const offset = (1 - progress) * 400;
      content.style.transform = `translateY(${offset}px)`;
      content.style.opacity = Math.max(0, 1 - offset / 400);
    };

    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section className="mission-section" ref={sectionRef}>
      <div className="parallax-background" ref={backgroundRef}>
        {slides.map((slide, index) => (
          <div
            key={slide.image || slide.video}
            className={`background-slide ${
              index === currentSlide ? "active" : ""
            }`}
            aria-hidden={index !== currentSlide}
          >
            {slide.image ? (
              <div
                className="slide-image"
                role="img"
                aria-label={slide.alt}
                style={
                  loadedSlides.current.has(index)
                    ? { backgroundImage: `url("${slide.image}")` }
                    : undefined
                }
              />
            ) : (
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                className="slide-video"
                poster={slide.poster}
                preload="none"
                muted
                loop
                playsInline
                aria-label={slide.alt}
              >
                <source src={slide.video} type="video/mp4" />
              </video>
            )}
          </div>
        ))}
        <div className="parallax-overlay" />
      </div>

      <div className="mission-content" ref={contentRef}>
        <h2 className="mission-title">Our Mission</h2>
        <div className="mission-text-container">
          <p className="mission-text">
            UATX is renewing a civic education that traces the philosophers and
            builders responsible for the ultimate creation of the United States
            of America.
          </p>
          <p className="mission-text">
            <span className="mission-text-gold">
              UATXcavators combine the philosopher and builder into a single
              project.
            </span>
          </p>
        </div>

        <div className="slide-indicators">
          {slides.map((slide, index) => (
            <button
              key={index}
              type="button"
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show slide ${index + 1}: ${slide.alt}`}
              aria-current={index === currentSlide}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
