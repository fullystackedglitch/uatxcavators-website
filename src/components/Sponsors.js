import React, { useState } from "react";
import "./Sponsors.css";

const Sponsors = () => {
  const [hoveredSponsor, setHoveredSponsor] = useState(null);

  const sponsors = [
    {
      src: "/images/simscale sponsor logo.svg",
      alt: "SimScale - Cloud-based simulation platform",
      name: "SimScale",
      description: `We are grateful for SimScale's Academic Sponsorship Plan, which includes:

Access to private projects
Shared team dashboard
One team account
5,000 core hours per team (annually)
One-time 12-month access

Both the CFD and FEA analyses will help optimize our TBM design.`,
    },
  ];

  return (
    <section className="section">
      <h2 className="section-title">Our Sponsors</h2>
      <div className="sponsor-logos">
        {sponsors.map((sponsor, index) => (
          <div
            key={index}
            className="sponsor-container"
            onMouseEnter={() => setHoveredSponsor(index)}
            onMouseLeave={() => setHoveredSponsor(null)}
          >
            <a
              href="https://www.simscale.com/academic-program/"
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-link"
            >
              <img
                src={sponsor.src}
                alt={sponsor.alt}
                className="sponsor-logo"
              />
            </a>
            {hoveredSponsor === index && (
              <div className="sponsor-tooltip">
                <div className="tooltip-content">
                  {sponsor.description.split("\n").map((line, lineIndex) => (
                    <div key={lineIndex} className="tooltip-line">
                      {line}
                    </div>
                  ))}
                </div>
                <div className="tooltip-arrow"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sponsors;
