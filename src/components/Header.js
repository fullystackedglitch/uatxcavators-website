import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <a
        href="https://uaustin.org"
        target="_blank"
        rel="noopener noreferrer"
        className="uatx-logo-link"
      >
        <img
          src="/images/UATX standard logo.png"
          alt="UATX Logo"
          className="uatx-logo"
        />
      </a>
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
