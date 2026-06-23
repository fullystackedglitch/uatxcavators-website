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
      </p>
      <div className="social-links">
        <a href="https://x.com/UATXcavators" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="X (Twitter)">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <a href="https://www.instagram.com/uatxcavators" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Instagram">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/company/uatxcavators" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
      </div>
    </header>
  );
};

export default Header;
