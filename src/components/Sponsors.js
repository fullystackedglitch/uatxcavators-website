import React, { useState } from "react";
import "./Sponsors.css";

const Sponsors = () => {
  const [hoveredSponsor, setHoveredSponsor] = useState(null);

  const sponsors = [
    {
      src: "/images/UDH Logo Stacked FULL - 300dpi.jpg",
      alt: "Ulysses Holdings - Investment and business development",
      name: "Ulysses Holdings",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.ulyssesholdings.com/",
      description: `Major founding sponsor - cash

Ulysses Holdings develops, finances, and supports high-growth companies through investments and professional support. UH is a long-term partner for the world's most innovative entrepreneurs.`,
    },
    {
      src: "/images/simscale sponsor logo.svg",
      alt: "SimScale - Cloud-based simulation platform",
      name: "SimScale",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.simscale.com/academic-program/",
      description: `SimScale's Academic Sponsorship Plan includes:

Access to private projects
Shared team dashboard
5,000 core hours per team (annually)

CFD and FEA analyses help optimize our TBM design.`,
    },
    {
      src: "/images/Master-Builders-Solutions_Logo_Color.svg.png",
      alt: "Master Builders Solutions - Construction chemicals and solutions",
      name: "Master Builders Solutions",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://master-builders-solutions.com/en-us/products/masterroc/masterroc-acp-214/",
      description: `Master Builders Solutions supplies MasterRoc ACP 214 anti‑clay polymer:

Improves soil conditioning for clay‑rich ground
Reduces cutterhead torque and sticking
Enhances TBM excavation efficiency`,
    },
    {
      src: "/images/JEMA Logo - White Background.png",
      alt: "Jema Motors - Electric motor solutions",
      name: "Jema Motors",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.jemamotors.com/",
      description: `Jema Motors provides specialized electric motor solutions:

Mucking motor for TBM material handling system
High-performance motors for industrial applications
Reliable power solutions for demanding environments`,
    },
    {
      src: "/images/phoenix contact logo.png",
      alt: "Phoenix Contact - Industrial automation and connectivity",
      name: "Phoenix Contact",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.phoenixcontact.com/",
      description: `Phoenix Contact supplies comprehensive electrical components:

60 terminal blocks for secure connections
Power supply for system reliability
20 relay modules for control systems
Programming software for automation`,
    },
    {
      src: "/images/msc industrial logo.png",
      alt: "MSC Industrial - Industrial supplies and tools",
      name: "MSC Industrial",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://www.mscdirect.com/",
      description: `MSC Industrial provides comprehensive industrial supplies:

Wide range of cutting tools and equipment
Quality industrial supplies
Expert technical support and consultation
Reliable supply chain for project needs`,
    },
    {
      src: "/images/Brackenridge Field Laboratory logo.png",
      alt: "Brackenridge Field Laboratory - Testing site provider",
      name: "Brackenridge Field Laboratory",
      tier: "Shai Hulud Founding Sponsor",
      link: "https://fieldstations.utexas.edu/field-stations/brackenridge-field-laboratory",
      description: `Brackenridge Field Laboratory provides the testing site:

82 acre tract of land for field testing
Research facility operated by UT Austin`,
    },
    {
      src: "/images/philip and susan klein logo.png",
      alt: "Philip and Susan Klein - Cash sponsors",
      name: "Philip and Susan Klein",
      tier: "TBM Partner",
      link: "",
      description: `Philip and Susan Klein Sponsorship:

We are grateful for Philip and Susan Klein's cash sponsorship, which will be incredibly helpful in purchasing parts and giving us the opportunity to acquire parts that are more rare or not sponsored in-kind. Huge thanks!`,
    },
    {
      src: "/images/Brent Bellm logo.jpg",
      alt: "Brent Bellm - Cash sponsor",
      name: "Brent Bellm",
      tier: "TBM Partner",
      link: "",
      description: `Brent Bellm Sponsorship:

We are grateful for Brent Bellm's cash sponsorship, which will be incredibly helpful in purchasing parts that are more difficult to find or not sponsored in-kind. Huge thanks!`,
    },
    {
      src: "/images/automation direct screenshot.png",
      alt: "Automation Direct - Industrial automation and control",
      name: "Automation Direct",
      tier: "TBM Partner",
      link: "https://about.automationdirect.com/",
      description: `Automation Direct provides critical automation components:

HMI (Human Machine Interface) systems
Protective covers and enclosures
Safety relay systems
PLC (Programmable Logic Controller) equipment

These components are essential for our TBM's control and safety systems.`,
    },
    {
      src: "/images/updated meanwell logo.png",
      alt: "MEAN WELL - Power supply solutions",
      name: "MEAN WELL",
      tier: "TBM Partner",
      link: "https://www.meanwell.com/",
      description: `MEAN WELL supplies high-quality power systems:

2 RSP-750-24 power supply units
Reliable 24V DC power conversion
Industrial-grade power solutions
Essential for TBM electrical systems`,
    },
    {
      src: "/images/SureWerx Logo.jpg",
      alt: "SureWerx - Safety equipment and PPE",
      name: "SureWerx",
      tier: "TBM Partner",
      link: "https://www.surewerx.com/",
      description: `SureWerx provides comprehensive safety PPE equipment:

Safety hard hats with premium crown protection
Hi-visibility safety jackets and protective wear
Electrical safety gloves and specialized equipment
N95 respirators and protective breathing equipment
Essential safety gear for TBM operation and testing`,
    },
    {
      src: "/images/Cable Leader logo.png",
      alt: "Cable Leader - Ethernet cabling and equipment",
      name: "Cable Leader",
      tier: "TBM Partner",
      link: "https://www.cableleader.com/",
      description: `Cable Leader supplies essential networking infrastructure:

High-quality ethernet cabling solutions
Professional networking equipment and connectors
Reliable data transmission components
Critical infrastructure for TBM communication systems`,
    },
    {
      src: "/images/Bud Industries logo.png",
      alt: "Bud Industries - Electronic enclosures and cases",
      name: "Bud Industries",
      tier: "TBM Partner",
      link: "https://www.budind.com/",
      description: `Bud Industries provides protective enclosure solutions:

High-quality electronic enclosures
Protective cases for control systems
Industrial-grade housing solutions
Essential protection for TBM electrical components`,
    },
    {
      src: "/images/Trystar logo.png",
      alt: "Trystar - Power distribution solutions",
      name: "Trystar",
      tier: "TBM Partner",
      link: "https://www.trystar.com/",
      description: `Trystar provides power distribution solutions:

Power distribution box for TBM electrical systems
Reliable power management equipment
Essential for safe and efficient power distribution`,
    },
    {
      src: "/images/Logo-FK Engineering below-transparent-high resolution.png",
      alt: "FK Engineering - Engineering consulting",
      name: "FK Engineering",
      tier: "Groundhog Supporter",
      link: "https://fkengineering.com/",
      description: `FK Engineering provides cash sponsorship and engineering expertise:

Professional engineering consultation
Financial support for project development
Technical guidance and industry insights
Partnership in innovative tunnel boring solutions`,
    },
    {
      src: "/images/Standard Metrics updated logo.png",
      alt: "Standard Metrics - Data analytics and metrics",
      name: "Standard Metrics",
      tier: "Groundhog Supporter",
      link: "https://standardmetrics.io/",
      description: `Standard Metrics provides financial support:

Cash sponsorship for project development
Support for innovative engineering solutions
Partnership in advancing tunneling technology
Investment in student-led engineering projects`,
    },
    {
      src: "/images/EzSBC logo.png",
      alt: "EzSBC - Single board computers and electronics",
      name: "EzSBC",
      tier: "Groundhog Supporter",
      link: "https://ezsbc.shop/?srsltid=AfmBOop8S1bLegzS21TkCgbTkllzOL5YjYOyxIs0LNCXpvc4nXA39caX",
      description: `EzSBC supplies essential microcontroller systems:

ESP32 microcontrollers for system control
WiFi connectivity modules
Embedded computing solutions
Critical components for TBM automation`,
    },
    {
      src: "/images/updated peerbasics logo.png",
      alt: "PeerBasics - Safety equipment and PPE",
      name: "PeerBasics",
      tier: "Groundhog Supporter",
      link: "https://peerbasics.com/",
      description: `PeerBasics provides essential safety equipment:

High-visibility safety vests
Personal protective equipment (PPE)
Worker safety solutions
Ensuring safe operation during TBM testing`,
    },
    {
      src: "/images/Sunbelt Rentals Logo.jpg",
      alt: "Sunbelt Rentals - Equipment rental services",
      name: "Sunbelt Rentals",
      tier: "Groundhog Supporter",
      link: "https://www.sunbeltrentals.com/",
      description: `Sunbelt Rentals provides specialized lifting equipment:

Duct lift equipment for material handling
Professional-grade rental equipment
Support for TBM assembly and testing
Essential tools for project construction`,
    },
    {
      src: "/images/AgSpray_Logo_18.jpg",
      alt: "AG Spray Equipment - Agricultural and fluid handling equipment",
      name: "AG Spray Equipment",
      tier: "Groundhog Supporter",
      link: "https://www.agspray.com/",
      description: `AG Spray Equipment supplies high-performance pump systems:

Model #5059-1310-D011 12V electric diaphragm pump
5.3 GPM flow rate with 60 PSI pressure capability
Viton® valves and Santoprene® diaphragm for durability
Self-priming up to 8 feet with automatic demand switch
Essential for TBM fluid handling and conditioning systems`,
    },
    {
      src: "/images/Valin-Process-Control-and-Automation-Trademark-Logo.png",
      alt: "Valin - Motion control and automation solutions",
      name: "Valin",
      tier: "Groundhog Supporter",
      link: "https://www.valin.com/",
      description: `Valin supplies advanced motion control solutions:

Linear actuators for TBM mechanical systems
Precision automation components for tunneling operations`,
    },
    {
      src: "/images/formlabs logo.png",
      alt: "Formlabs - 3D printing and resin solutions",
      name: "Formlabs",
      tier: "Groundhog Supporter",
      link: "https://formlabs.com/",
      description: `Formlabs provides advanced 3D printing materials:

Resin for prototype cutterhead development
Enabled rapid prototyping and design testing
Critical for validating cutterhead designs before final production
Essential for iterative design optimization`,
    },
    {
      src: "/images/Shannon and Wilson logo.png",
      alt: "Shannon and Wilson - Cash sponsor",
      name: "Shannon and Wilson",
      tier: "Groundhog Supporter",
      link: "https://www.shannonwilson.com/",
      description: `Shannon and Wilson Sponsorship:

We are grateful for Shannon and Wilson's cash sponsorship, which will be incredibly helpful in purchasing parts and giving us the opportunity to acquire components that are more difficult to source or not sponsored in-kind. Huge thanks!`,
    },
  ];

  // Group sponsors by tier
  const groupedSponsors = sponsors.reduce((acc, sponsor) => {
    if (!acc[sponsor.tier]) {
      acc[sponsor.tier] = [];
    }
    acc[sponsor.tier].push(sponsor);
    return acc;
  }, {});

  const tierOrder = [
    "Shai Hulud Founding Sponsor",
    "TBM Partner",
    "Groundhog Supporter",
  ];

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
                  const globalIndex = sponsors.findIndex((s) => s === sponsor);
                  return (
                    <div
                      key={globalIndex}
                      className="sponsor-container"
                      onMouseEnter={() => setHoveredSponsor(globalIndex)}
                      onMouseLeave={() => setHoveredSponsor(null)}
                    >
                      {sponsor.src ? (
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
