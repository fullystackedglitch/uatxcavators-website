import React, { useState, useEffect } from "react";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = React.useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      // Set scrolling flag
      setIsScrolling(true);
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      // Reset scrolling flag after scroll ends
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [scrolled]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false); // Close menu after clicking
  };

  const toggleMenu = (e) => {
    // Prevent default and stop propagation
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    // Don't toggle if user is actively scrolling
    if (isScrolling) {
      return;
    }
    setMenuOpen(!menuOpen);
  };

  const handleTouchStart = (e) => {
    // Store the touch start position
    e.currentTarget.touchStartY = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    // Only toggle if there was no vertical movement (not a scroll)
    const touchStartY = e.currentTarget.touchStartY;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaY = Math.abs(touchEndY - touchStartY);
    
    // If movement is less than 10px, it's a tap, not a scroll
    if (deltaY < 10 && !isScrolling) {
      e.preventDefault();
      toggleMenu(e);
    }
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
          onClick={toggleMenu}
          onTouchStart={handleTouchStart}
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
