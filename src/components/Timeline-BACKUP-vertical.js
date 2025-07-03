import React, { useState } from "react";
import "./Timeline.css";

const Timeline = () => {
  const [selectedPhase, setSelectedPhase] = useState(null);

  const timelineData = [
    { 
      category: "Funding", 
      startDate: "6/24/2025", 
      endDate: "6/28/2025",
      description: "Secure $1,011: all software costs"
    },
    { 
      category: "Early Design", 
      startDate: "6/28/2025", 
      endDate: "7/13/2025",
      description: "CAD Motor Assembly • CAD Bottom Disc + Cutterhead • Simulate Spin w/ FEA (various soil conditions) • CAD Top Disc + Linear Actuator Mounts • Simulate Thrust + Spin w/ FEA • CAD Steel Anchor Cage + Thrust System • Simulate Full Load w/ FEA • CAD Spray Nozzle (integration w/ load bearing) • Simulate Spray Nozzle w/ CFD • CAD Conditioning + Mucking Systems • Simulate Conditioning + Mucking Systems w/ CFD • CAD Recycling System • Simulate Recycling System w/ CFD • Simulate Complete System w/ CFD and FEA • CAD Field Site (outline operator tent, power/fluid systems)"
    },
    { 
      category: "Funding", 
      startDate: "6/28/2025", 
      endDate: "9/1/2025",
      description: "Secure $10,549: • $110: includes conditioners and soil types, secure storage and testing space • $556 + $1,755 = $2,311: all mucking + power costs • $533: all remaining conditioning costs • $35: all cooling costs • $307 + $880 = $1,107: all cutterhead + shop use costs • $1,352: all motor assembly costs • $294: all telemetry costs • $3,552: all thrust costs • $275: all safety costs • $980: all transportation costs"
    },
    { 
      category: "Early Design", 
      startDate: "6/28/2025", 
      endDate: "7/4/2025",
      description: "Complete I/O list and state diagram"
    },
    { 
      category: "Conditioning", 
      startDate: "6/28/2025", 
      endDate: "9/1/2025",
      description: "Test soil conditioners at home • Select soil conditioner (e.g. sponsor)"
    },
    { 
      category: "Safety", 
      startDate: "6/28/2025", 
      endDate: "9/1/2025",
      description: "Fulfill shop safety requirements, schedule necessary shop classes"
    },
    { 
      category: "Early Design", 
      startDate: "7/4/2025", 
      endDate: "7/10/2025",
      description: "Design operator GUI mock-up"
    },
    { 
      category: "TBC Deliverable", 
      startDate: "7/10/2025", 
      endDate: "7/14/2025",
      description: "Submit Mid-Summer Check In"
    },
    { 
      category: "Iterative Design", 
      startDate: "7/10/2025", 
      endDate: "11/21/2025",
      description: "Continue CAD/Simulation Iterations"
    },
    { 
      category: "Logistics", 
      startDate: "9/1/2025", 
      endDate: "9/1/2025",
      description: "Arrive at storage and testing space in Austin"
    },
    { 
      category: "Shop Use", 
      startDate: "9/1/2025", 
      endDate: "9/8/2025",
      description: "Take necessary shop classes"
    },
    { 
      category: "Logistics", 
      startDate: "9/1/2025", 
      endDate: "9/8/2025",
      description: "Pick up and store all funded parts/equipment"
    },
    { 
      category: "Conditioning and Mucking", 
      startDate: "9/1/2025", 
      endDate: "9/8/2025",
      description: "Test soil conditioners w/ sponsor products • Test vacuum flow + separator w/ power supplies"
    },
    { 
      category: "TBC Deliverable", 
      startDate: "8/30/2025", 
      endDate: "9/8/2025",
      description: "Submit Preliminary Design Briefing"
    },
    { 
      category: "Conditioning", 
      startDate: "9/8/2025", 
      endDate: "9/15/2025",
      description: "Build and test pump + spray conditioning system"
    },
    { 
      category: "Conditioning", 
      startDate: "9/15/2025", 
      endDate: "9/22/2025",
      description: "Build and test recycling system"
    },
    { 
      category: "Mucking + Conditioning", 
      startDate: "9/22/2025", 
      endDate: "9/29/2025",
      description: "Test mucking/conditioning/recycling + cooling with spinning motor"
    },
    { 
      category: "Cutterhead", 
      startDate: "9/29/2025", 
      endDate: "10/6/2025",
      description: "Fabricate cutterhead and bottom disc with flange"
    },
    { 
      category: "Motor Assembly", 
      startDate: "10/6/2025", 
      endDate: "10/13/2025",
      description: "Assemble bottom with motor assembly (sprocket/chain, mount, crossmember)"
    },
    { 
      category: "Cutterhead", 
      startDate: "10/13/2025", 
      endDate: "10/27/2025",
      description: "Test cutterhead + bottom in unconditioned soil • Test cutterhead + bottom with M/C/R systems + cooling"
    },
    { 
      category: "TBC Deliverable", 
      startDate: "10/20/2025", 
      endDate: "11/3/2025",
      description: "Submit Final Design Package"
    },
    { 
      category: "Thrust", 
      startDate: "10/27/2025", 
      endDate: "11/3/2025",
      description: "Fabricate top disc and central columns • Connect to bottom disc/motor assembly"
    },
    { 
      category: "Thrust", 
      startDate: "11/3/2025", 
      endDate: "11/17/2025",
      description: "Test in soil with simulated thrust (weights on top) • Test full stack (top + bottom + motor) with mucking/conditioning/recycling"
    },
    { 
      category: "Thrust", 
      startDate: "11/21/2025", 
      endDate: "11/25/2025",
      description: "Fabricate and assemble entire steel cage with thrust anchor points"
    },
    { 
      category: "Thrust", 
      startDate: "11/25/2025", 
      endDate: "11/26/2025",
      description: "Attach linear actuators to steel cage and test movement • Connect actuator-mounting plates to full assembly w/ actuators"
    },
    { 
      category: "Thrust", 
      startDate: "11/29/2025", 
      endDate: "12/6/2025",
      description: "Test in soil with real thrust and anchors • Repeat with mucking/conditioning/recycling connected"
    },
    { 
      category: "Full Tests + Safety", 
      startDate: "12/6/2025", 
      endDate: "3/1/2026",
      description: "Wrap in the chassis and do full system tests with safety procedures"
    },
    { 
      category: "Transportation", 
      startDate: "12/6/2025", 
      endDate: "3/1/2026",
      description: "Transportation plan tests"
    }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      "Funding": "#d4af37",
      "Early Design": "#4CAF50",
      "Conditioning": "#2196F3",
      "Safety": "#f44336",
      "TBC Deliverable": "#FF9800",
      "Iterative Design": "#9C27B0",
      "Logistics": "#607D8B",
      "Shop Use": "#795548",
      "Conditioning and Mucking": "#00BCD4",
      "Mucking + Conditioning": "#009688",
      "Cutterhead": "#E91E63",
      "Motor Assembly": "#3F51B5",
      "Thrust": "#FFC107",
      "Full Tests + Safety": "#8BC34A",
      "Transportation": "#CDDC39"
    };
    return colors[category] || "#d4af37";
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric" 
    });
  };

  const calculateDuration = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "1 day";
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.round(diffDays / 7)} weeks`;
    return `${Math.round(diffDays / 30)} months`;
  };

  const groupedData = timelineData.reduce((groups, item, index) => {
    const quarter = index < 9 ? "Q3 2025" : index < 20 ? "Q4 2025" : "Q1 2026";
    if (!groups[quarter]) groups[quarter] = [];
    groups[quarter].push({ ...item, index });
    return groups;
  }, {});

  return (
    <section className="timeline-section">
      <h2 className="timeline-title">Project Timeline</h2>
      <p className="timeline-subtitle">
        Our roadmap to building the future of vertical drilling technology
      </p>

      <div className="timeline-container">
        {Object.entries(groupedData).map(([quarter, phases]) => (
          <div key={quarter} className="timeline-quarter">
            <h3 className="quarter-header">{quarter}</h3>
            <div className="timeline-track">
              {phases.map((phase, phaseIndex) => (
                <div
                  key={phaseIndex}
                  className={`timeline-item ${selectedPhase === phase.index ? "selected" : ""}`}
                  onClick={() => setSelectedPhase(selectedPhase === phase.index ? null : phase.index)}
                >
                  <div 
                    className="timeline-marker"
                    style={{ backgroundColor: getCategoryColor(phase.category) }}
                  >
                    <div className="marker-pulse"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="phase-title">{phase.category}</h4>
                      <span className="phase-duration">
                        {calculateDuration(phase.startDate, phase.endDate)}
                      </span>
                    </div>
                    <div className="timeline-dates">
                      <span className="start-date">{formatDate(phase.startDate)}</span>
                      <span className="date-separator">→</span>
                      <span className="end-date">{formatDate(phase.endDate)}</span>
                    </div>
                    {selectedPhase === phase.index && (
                      <div className="timeline-details">
                        <div className="detail-row">
                          <strong>Phase:</strong> {phase.category}
                        </div>
                        <div className="detail-row">
                          <strong>Duration:</strong> {calculateDuration(phase.startDate, phase.endDate)}
                        </div>
                        <div className="detail-row">
                          <strong>Timeline:</strong> {formatDate(phase.startDate)} - {formatDate(phase.endDate)}
                        </div>
                        <div className="detail-description">
                          <strong>Details:</strong>
                          <div className="description-content">
                            {phase.description.split('•').map((item, index) => (
                              <div key={index} className="description-item">
                                {item.trim()}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="timeline-legend">
        <h4>Project Phases</h4>
        <div className="legend-grid">
          {Array.from(new Set(timelineData.map(item => item.category))).map(category => (
            <div key={category} className="legend-item">
              <div 
                className="legend-color"
                style={{ backgroundColor: getCategoryColor(category) }}
              ></div>
              <span>{category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline; 