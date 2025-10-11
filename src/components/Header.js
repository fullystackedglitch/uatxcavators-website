import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = React.useRef(window.scrollY);
  const scrollTimeoutRef = React.useRef(null);
  const touchStartY = React.useRef(0);
  const touchStartX = React.useRef(0);
  const isTouchMoving = React.useRef(false);
  const touchHandled = React.useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrolled = currentScrollY > 50;
      
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      // Close menu if user scrolls
      if (menuOpen && Math.abs(currentScrollY - lastScrollY.current) > 10) {
        setMenuOpen(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled, menuOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
    isTouchMoving.current = false;
  };

  const handleTouchMove = (e) => {
    const touchY = e.touches[0].clientY;
    const touchX = e.touches[0].clientX;
    const deltaY = Math.abs(touchY - touchStartY.current);
    const deltaX = Math.abs(touchX - touchStartX.current);
    
    // If finger moves more than 10px, it's a scroll/swipe, not a tap
    if (deltaY > 10 || deltaX > 10) {
      isTouchMoving.current = true;
    }
  };

  const handleTouchEnd = (e) => {
    // Only toggle menu if there was no movement (pure tap)
    if (!isTouchMoving.current) {
      // Don't use preventDefault - let the click event handle it
      touchHandled.current = true;
      
      // Reset flag after a short delay
      setTimeout(() => {
        touchHandled.current = false;
      }, 100);
    }
    isTouchMoving.current = false;
  };

  const handleClick = (e) => {
    // Always toggle - this works for both touch and click
    e.preventDefault();
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="header">
      <div className={`sticky-nav ${scrolled ? 'scrolled' : ''}`}>
        <a
          href="https://uaustin.org"
          target="_blank"
          rel="noopener noreferrer"
          className="uatx-logo-link"
        >
          <img
            src="/images/UATX corner logo.png"
            alt="UATX Logo"
            className="uatx-logo"
          />
        </a>
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={handleClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav-bar ${menuOpen ? 'active' : ''}`}>
        <button onClick={() => scrollToSection("tbm")} className="nav-item">
          TBM
        </button>
        <button onClick={() => scrollToSection("team")} className="nav-item">
          Team
        </button>
        <button onClick={() => scrollToSection("timeline")} className="nav-item">
          Timeline
        </button>
        <button onClick={() => scrollToSection("sponsors")} className="nav-item">
          Sponsors
        </button>
        <button onClick={() => scrollToSection("become-a-sponsor")} className="nav-item">
          Become a Sponsor
        </button>
      </nav>
      </div>
      <h1 className="header-title">UATXcavators</h1>
      <p className="header-subtitle">
        From startup school to tunnel boring team.
        <br />
        Grit &gt; Prestige.
      </p>
      <div className="social-links">
        <a
          href="https://x.com/UATXcavators"
          target="_blank"
          rel="noopener noreferrer"
          className="x-button"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            className="x-icon"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Follow @UATXcavators
        </a>
      </div>
    </header>
  );
};

export default Header;
