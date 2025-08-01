import React, { useState } from "react";
import "./Sponsors.css";

const Sponsors = () => {
  const [hoveredSponsor, setHoveredSponsor] = useState(null);

  const sponsors = [
    {
      src: "/images/simscale sponsor logo.svg",
      alt: "SimScale - Cloud-based simulation platform",
      name: "SimScale",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.simscale.com/academic-program/",
      description: `We are grateful for SimScale's Academic Sponsorship Plan, which includes:

Access to private projects
Shared team dashboard
One team account
5,000 core hours per team (annually)
One-time 12-month access

Both the CFD and FEA analyses will help optimize our TBM design.`,
    },
    {
      src: "/images/Master-Builders-Solutions_Logo_Color.svg.png",
      alt: "Master Builders Solutions - Construction chemicals and solutions",
      name: "Master Builders Solutions",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://master-builders-solutions.com/en-us/products/masterroc/masterroc-acp-214/",
      description: `We are grateful for Master Builders Solutions' supply of MasterRoc ACP 214 anti‑clay polymer:

Improves soil conditioning for clay‑rich ground
Reduces cutterhead torque and sticking
Enhances TBM excavation efficiency and reliability`,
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
              href={sponsor.link}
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
            <div className="sponsor-tier">{sponsor.tier}</div>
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
