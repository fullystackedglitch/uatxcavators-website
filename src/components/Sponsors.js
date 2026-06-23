import React, { useState } from "react";
import "./Sponsors.css";
import { sponsors, tierOrder } from "../data/sponsors";

const Sponsors = () => {
  const [hoveredSponsor, setHoveredSponsor] = useState(null);

  const groupedSponsors = sponsors.reduce((acc, sponsor) => {
    if (!acc[sponsor.tier]) acc[sponsor.tier] = [];
    acc[sponsor.tier].push(sponsor);
    return acc;
  }, {});

  return (
    <section className="section sponsors-section">
      <div className="sponsors-content">
        <h2 className="section-title">Our Sponsors</h2>
        {tierOrder.map((tierName) => {
          const tierSponsors = groupedSponsors[tierName] || [];
          if (tierSponsors.length === 0) return null;

          return (
            <div key={tierName} className="sponsor-tier-section">
              <h3 className="tier-title">{tierName}s</h3>
              <div className="sponsor-logos">
                {tierSponsors.map((sponsor, index) => {
                  const globalIndex = sponsors.indexOf(sponsor);
                  return (
                    <div
                      key={globalIndex}
                      className="sponsor-container"
                      onMouseEnter={() => setHoveredSponsor(globalIndex)}
                      onMouseLeave={() => setHoveredSponsor(null)}
                    >
                      {sponsor.src ? (
                        <a
                          href={sponsor.link || undefined}
                          target={sponsor.link ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="sponsor-link"
                        >
                          <img
                            src={sponsor.src}
                            alt={sponsor.name}
                            className="sponsor-logo"
                          />
                        </a>
                      ) : (
                        <div className="sponsor-text-only">
                          {sponsor.link ? (
                            <a
                              href={sponsor.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sponsor-text-link"
                            >
                              {sponsor.name}
                            </a>
                          ) : (
                            <span className="sponsor-text-name">
                              {sponsor.name}
                            </span>
                          )}
                        </div>
                      )}
                      <div className="sponsor-name">{sponsor.name}</div>
                      {hoveredSponsor === globalIndex && (
                        <div className="sponsor-tooltip">
                          <div className="tooltip-content">
                            {sponsor.description
                              .split("\n")
                              .map((line, lineIndex) => (
                                <div key={lineIndex} className="tooltip-line">
                                  {line}
                                </div>
                              ))}
                          </div>
                          <div className="tooltip-arrow"></div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Sponsors;
