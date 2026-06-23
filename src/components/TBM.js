import React, { useEffect, useRef } from "react";
import "./TBM.css";
import { sponsors } from "../data/sponsors";

const TBM = () => {
  const floatingImageRef = useRef(null);
  const leftFloatingImageRef = useRef(null);
  const centerLeftFloatingImageRef = useRef(null);
  const centerRightFloatingImageRef = useRef(null);

  // Only sponsors with images appear in the carousel
  const carouselSponsors = sponsors.filter((s) => s.src);

  useEffect(() => {
    const handleScroll = () => {
      if (
        !floatingImageRef.current ||
        !leftFloatingImageRef.current ||
        !centerLeftFloatingImageRef.current ||
        !centerRightFloatingImageRef.current
      )
        return;

      const scrollY = window.scrollY;
      const tbmSection = document.querySelector(".tbm-section");
      const tbmTitle = document.querySelector(".tbm-title");
      const designEvolution = document.querySelector(".design-progression");
      const evolutionTitle = document.querySelector(".progression-title");

      if (!tbmSection || !tbmTitle || !designEvolution || !evolutionTitle)
        return;

      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      const titleTop = tbmTitle.offsetTop;
      const titleHeight = tbmTitle.offsetHeight;
      const evolutionTitleTop = evolutionTitle.offsetTop;

      const triggerPoint = evolutionTitleTop + windowHeight * 0.5;

      if (scrollY < triggerPoint) {
        floatingImageRef.current.style.opacity = 0;
        leftFloatingImageRef.current.style.opacity = 0;
        centerLeftFloatingImageRef.current.style.opacity = 0;
        centerRightFloatingImageRef.current.style.opacity = 0;
        return;
      }

      if (windowWidth < 1024) {
        floatingImageRef.current.style.opacity = 0;
        leftFloatingImageRef.current.style.opacity = 0;
        centerLeftFloatingImageRef.current.style.opacity = 0;
        centerRightFloatingImageRef.current.style.opacity = 0;
        return;
      }

      const sectionTop = tbmSection.offsetTop;
      const evolutionOffset = designEvolution.offsetTop - sectionTop;

      const animationStart = triggerPoint;
      const animationEnd = triggerPoint + windowHeight * 1.5;
      const sectionProgress = Math.max(
        0,
        Math.min(1, (scrollY - animationStart) / (animationEnd - animationStart))
      );

      const isWideScreen = windowWidth >= 1400;

      const startX = isWideScreen ? -120 : -80;
      const endX = isWideScreen ? -200 : -150;
      const endY = evolutionOffset + windowHeight * 0.5 + 200;

      const zigzagAmplitude = isWideScreen ? 60 : 40;
      const zigzagOffset =
        Math.sin(sectionProgress * Math.PI * 3) * zigzagAmplitude;

      const currentX = startX + (endX - startX) * sectionProgress + zigzagOffset;
      const currentY = (endY) * sectionProgress;

      let scale = 1;
      if (sectionProgress > 0.75) {
        const growthProgress = (sectionProgress - 0.75) / 0.25;
        scale = 1 + growthProgress * 7;
      }

      const titleScreenPosition = titleTop - scrollY;
      const initialY = Math.max(20, titleScreenPosition + titleHeight / 2);
      const finalY = initialY + currentY;

      floatingImageRef.current.style.right = `${Math.abs(currentX)}px`;
      floatingImageRef.current.style.top = `${finalY - 100}px`;
      floatingImageRef.current.style.transform = `scale(${scale}) translateY(-50%)`;

      leftFloatingImageRef.current.style.left = `${Math.abs(currentX)}px`;
      leftFloatingImageRef.current.style.top = `${finalY - 100}px`;
      leftFloatingImageRef.current.style.transform = `scale(${scale}) translateY(-50%)`;

      centerRightFloatingImageRef.current.style.right = `${Math.abs(currentX) + 350}px`;
      centerRightFloatingImageRef.current.style.top = `${finalY - 75}px`;
      centerRightFloatingImageRef.current.style.transform = `scale(${scale * 0.9}) translateY(-50%)`;

      centerLeftFloatingImageRef.current.style.left = `${Math.abs(currentX) + 350}px`;
      centerLeftFloatingImageRef.current.style.top = `${finalY - 75}px`;
      centerLeftFloatingImageRef.current.style.transform = `scale(${scale * 0.9}) translateY(-50%)`;

      const opacity =
        sectionProgress > 0.9 ? 1 - (sectionProgress - 0.9) * 10 : 0.5;
      floatingImageRef.current.style.opacity = Math.max(0, opacity);
      leftFloatingImageRef.current.style.opacity = Math.max(0, opacity);
      centerRightFloatingImageRef.current.style.opacity = Math.max(0, opacity * 0.8);
      centerLeftFloatingImageRef.current.style.opacity = Math.max(0, opacity * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="tbm-section">
      <div className="tbm-container">
        <div className="tbm-header">
          <h2 className="tbm-title">The TBM</h2>
          <img
            ref={floatingImageRef}
            src="/images/September 2025 TBM.png"
            alt="TBM September 2025"
            className="tbm-floating-image"
          />
          <img
            ref={leftFloatingImageRef}
            src="/images/june tbm screenshot.png"
            alt="TBM June"
            className="tbm-floating-image-left"
          />
          <img
            ref={centerRightFloatingImageRef}
            src="/images/august tbm screenshot.png"
            alt="TBM August"
            className="tbm-floating-image-center-right"
          />
          <img
            ref={centerLeftFloatingImageRef}
            src="/images/july tbm screenshot.png"
            alt="TBM July"
            className="tbm-floating-image-center-left"
          />
        </div>

        <div className="design-progression">
          <h3 className="progression-title">Design Evolution</h3>
          <div className="design-timeline">
            <div className="design-item">
              <img
                src="/images/june tbm screenshot.png"
                alt="June TBM Design"
                className="design-image"
              />
              <p className="design-label">June</p>
            </div>
            <div className="design-item">
              <img
                src="/images/july tbm screenshot.png"
                alt="July TBM Design"
                className="design-image"
              />
              <p className="design-label">July</p>
            </div>
            <div className="design-item">
              <img
                src="/images/august tbm screenshot.png"
                alt="August TBM Design"
                className="design-image"
              />
              <p className="design-label">August</p>
            </div>
            <div className="design-item">
              <img
                src="/images/September 2025 TBM.png"
                alt="September TBM Design"
                className="design-image"
              />
              <p className="design-label">September</p>
            </div>
          </div>
        </div>

        {/* Sponsor carousel — auto-generated from data/sponsors.js */}
        <div className="sponsor-carousel">
          <div className="carousel-track">
            {[...carouselSponsors, ...carouselSponsors].map((sponsor, index) => (
              <a
                key={index}
                href={sponsor.link || undefined}
                target={sponsor.link ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="carousel-logo-link"
              >
                <img
                  src={sponsor.src}
                  alt={sponsor.name}
                  className="carousel-logo"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TBM;
