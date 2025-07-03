import React, { useState } from "react";
import "./Timeline.css";

const Timeline = () => {
  const [selectedTask, setSelectedTask] = useState(null);

  const timelineData = [
    {
      category: "Funding",
      taskName: "Secure $1,011: all software costs",
      owner: "Judah Levin",
      startDate: "6/24/2025",
      endDate: "6/28/2025",
    },
    {
      category: "Early Design",
      taskName:
        "CAD Motor Assembly • CAD Bottom Disc + Cutterhead • Simulate Spin w/ FEA (various soil conditions) • CAD Top Disc + Linear Actuator Mounts • Simulate Thrust + Spin w/ FEA • CAD Steel Anchor Cage + Thrust System • Simulate Full Load w/ FEA • CAD Spray Nozzle (integration w/ load bearing) • Simulate Spray Nozzle w/ CFD • CAD Conditioning + Mucking Systems • Simulate Conditioning + Mucking Systems w/ CFD • CAD Recycling System • Simulate Recycling System w/ CFD • Simulate Complete System w/ CFD and FEA • CAD Field Site (outline operator tent, power/fluid systems)",
      owner: "",
      startDate: "6/28/2025",
      endDate: "7/13/2025",
    },
    {
      category: "Funding",
      taskName:
        "Secure $10,549: • $110: includes conditioners and soil types, secure storage and testing space • $556 + $1,755 = $2,311: all mucking + power costs • $533: all remaining conditioning costs • $35: all cooling costs • $307 + $880 = $1,107: all cutterhead + shop use costs • $1,352: all motor assembly costs • $294: all telemetry costs • $3,552: all thrust costs • $275: all safety costs • $980: all transportation costs",
      owner: "",
      startDate: "6/28/2025",
      endDate: "9/1/2025",
    },
    {
      category: "Early Design",
      taskName: "Complete I/O list and state diagram",
      owner: "",
      startDate: "6/28/2025",
      endDate: "7/4/2025",
    },
    {
      category: "Conditioning",
      taskName:
        "Test soil conditioners at home • Select soil conditioner (e.g. sponsor)",
      owner: "",
      startDate: "6/28/2025",
      endDate: "9/1/2025",
    },
    {
      category: "Safety",
      taskName:
        "Fulfill shop safety requirements, schedule necessary shop classes",
      owner: "",
      startDate: "6/28/2025",
      endDate: "9/1/2025",
    },
    {
      category: "Early Design",
      taskName: "Design operator GUI mock-up",
      owner: "",
      startDate: "7/4/2025",
      endDate: "7/10/2025",
    },
    {
      category: "TBC Deliverable",
      taskName: "Submit Mid-Summer Check In",
      owner: "",
      startDate: "7/10/2025",
      endDate: "7/14/2025",
    },
    {
      category: "Iterative Design",
      taskName: "Continue CAD/Simulation Iterations",
      owner: "",
      startDate: "7/10/2025",
      endDate: "11/21/2025",
    },
    {
      category: "Logistics",
      taskName: "Arrive at storage and testing space in Austin",
      owner: "",
      startDate: "9/1/2025",
      endDate: "9/1/2025",
    },
    {
      category: "Shop Class",
      taskName: "Take necessary shop classes",
      owner: "",
      startDate: "9/1/2025",
      endDate: "9/8/2025",
    },
    {
      category: "Logistics",
      taskName: "Pick up and store all funded parts/equipment",
      owner: "",
      startDate: "9/1/2025",
      endDate: "9/8/2025",
    },
    {
      category: "Mucking",
      taskName:
        "Test soil conditioners w/ sponsor products • Test vacuum flow + separator w/ power supplies",
      owner: "",
      startDate: "9/1/2025",
      endDate: "9/8/2025",
    },
    {
      category: "TBC Deliverable",
      taskName: "Submit Preliminary Design Briefing",
      owner: "",
      startDate: "8/30/2025",
      endDate: "9/8/2025",
    },
    {
      category: "Conditioning",
      taskName: "Build and test pump + spray conditioning system",
      owner: "",
      startDate: "9/8/2025",
      endDate: "9/15/2025",
    },
    {
      category: "Conditioning",
      taskName: "Build and test recycling system",
      owner: "",
      startDate: "9/15/2025",
      endDate: "9/22/2025",
    },
    {
      category: "Mucking",
      taskName:
        "Test mucking/conditioning/recycling + cooling with spinning motor",
      owner: "",
      startDate: "9/22/2025",
      endDate: "9/29/2025",
    },
    {
      category: "Cutterhead",
      taskName: "Fabricate cutterhead and bottom disc with flange",
      owner: "",
      startDate: "9/29/2025",
      endDate: "10/6/2025",
    },
    {
      category: "Motor Assembly",
      taskName:
        "Assemble bottom with motor assembly (sprocket/chain, mount, crossmember)",
      owner: "",
      startDate: "10/6/2025",
      endDate: "10/13/2025",
    },
    {
      category: "Cutterhead",
      taskName:
        "Test cutterhead + bottom in unconditioned soil • Test cutterhead + bottom with M/C/R systems + cooling",
      owner: "",
      startDate: "10/13/2025",
      endDate: "10/27/2025",
    },
    {
      category: "TBC Deliverable",
      taskName: "Submit Final Design Package",
      owner: "",
      startDate: "10/20/2025",
      endDate: "11/3/2025",
    },
    {
      category: "Thrust",
      taskName:
        "Fabricate top disc and central columns • Connect to bottom disc/motor assembly",
      owner: "",
      startDate: "10/27/2025",
      endDate: "11/3/2025",
    },
    {
      category: "Thrust",
      taskName:
        "Test in soil with simulated thrust (weights on top) • Test full stack (top + bottom + motor) with mucking/conditioning/recycling",
      owner: "",
      startDate: "11/3/2025",
      endDate: "11/17/2025",
    },
    {
      category: "Thrust",
      taskName:
        "Fabricate and assemble entire steel cage with thrust anchor points",
      owner: "",
      startDate: "11/21/2025",
      endDate: "11/25/2025",
    },
    {
      category: "Thrust",
      taskName:
        "Attach linear actuators to steel cage and test movement • Connect actuator-mounting plates to full assembly w/ actuators",
      owner: "",
      startDate: "11/25/2025",
      endDate: "11/26/2025",
    },
    {
      category: "Thrust",
      taskName:
        "Test in soil with real thrust and anchors • Repeat with mucking/conditioning/recycling connected",
      owner: "",
      startDate: "11/29/2025",
      endDate: "12/6/2025",
    },
    {
      category: "Full Tests + Safety",
      taskName:
        "Wrap in the chassis and do full system tests with safety procedures",
      owner: "",
      startDate: "12/6/2025",
      endDate: "3/1/2026",
    },
    {
      category: "Transportation",
      taskName: "Transportation plan tests",
      owner: "",
      startDate: "12/6/2025",
      endDate: "3/1/2026",
    },
  ];

  const categories = [
    "Funding",
    "Early Design",
    "Conditioning",
    "Safety",
    "TBC Deliverable",
    "Iterative Design",
    "Logistics",
    "Shop Class",
    "Mucking",
    "Cutterhead",
    "Motor Assembly",
    "Thrust",
    "Full Tests + Safety",
    "Transportation",
  ];

  const getCategoryColor = (category) => {
    const colors = {
      Funding: "#d4af37",
      "Early Design": "#4CAF50",
      Conditioning: "#2196F3",
      Safety: "#f44336",
      "TBC Deliverable": "#FF9800",
      "Iterative Design": "#9C27B0",
      Logistics: "#607D8B",
      "Shop Class": "#795548",
      Mucking: "#00BCD4",
      Cutterhead: "#E91E63",
      "Motor Assembly": "#3F51B5",
      Thrust: "#FFC107",
      "Full Tests + Safety": "#8BC34A",
      Transportation: "#CDDC39",
    };
    return colors[category] || "#d4af37";
  };

  const parseDate = (dateStr) => {
    const date = new Date(dateStr);
    return date;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Get date range
  const allDates = timelineData.flatMap((item) => [
    parseDate(item.startDate),
    parseDate(item.endDate),
  ]);
  const minDate = new Date(Math.min(...allDates));
  const maxDate = new Date(Math.max(...allDates));

  // Create time periods (weekly intervals)
  const timePeriods = [];
  const currentDate = new Date(minDate);
  while (currentDate <= maxDate) {
    timePeriods.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 14); // Add 14 days for bi-weekly
  }

  const getTaskPosition = (task) => {
    const startDate = parseDate(task.startDate);
    const endDate = parseDate(task.endDate);
    const totalDuration = maxDate - minDate;
    const taskStart = startDate - minDate;
    const taskDuration = endDate - startDate;

    return {
      left: (taskStart / totalDuration) * 100,
      width: Math.max((taskDuration / totalDuration) * 100, 0.5), // Minimum 0.5% width
    };
  };

  const groupTasksByCategory = () => {
    const grouped = {};
    categories.forEach((cat) => {
      grouped[cat] = timelineData.filter((task) => task.category === cat);
    });
    return grouped;
  };

  const groupedTasks = groupTasksByCategory();

  return (
    <section className="timeline-section">
      <h2 className="timeline-title">Project Timeline</h2>
      <p className="timeline-subtitle">
        Gantt chart showing parallel development phases
      </p>

      <div className="gantt-container">
        {/* Time axis - horizontal across the top */}
        <div className="time-axis">
          {timePeriods.map((period, index) => (
            <div key={index} className="time-period">
              {period.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
          ))}
        </div>

        {/* Gantt chart */}
        <div className="gantt-chart">
          {/* Phase headers - vertical on the left */}
          <div className="chart-headers">
            {categories.map((category) => (
              <div key={category} className="chart-header">
                <span className="header-text">{category}</span>
              </div>
            ))}
          </div>

          {/* Chart body - rows for phases */}
          <div className="chart-body">
            {categories.map((category) => (
              <div key={category} className="chart-row">
                {groupedTasks[category].map((task, taskIndex) => {
                  const position = getTaskPosition(task);
                  const taskId = `${category}-${taskIndex}`;
                  return (
                    <div
                      key={taskId}
                      className={`task-bar ${
                        selectedTask === taskId ? "selected" : ""
                      }`}
                      style={{
                        left: `${position.left}%`,
                        width: `${position.width}%`,
                        backgroundColor: getCategoryColor(category),
                      }}
                      onClick={() =>
                        setSelectedTask(selectedTask === taskId ? null : taskId)
                      }
                      title={task.taskName}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Task details popup */}
      {selectedTask && (
        <div className="task-details">
          {(() => {
            const [category, taskIndex] = selectedTask.split("-");
            const task = groupedTasks[category][parseInt(taskIndex)];
            return (
              <div className="task-popup">
                <button
                  className="close-btn"
                  onClick={() => setSelectedTask(null)}
                >
                  ×
                </button>
                <h4>{task.category}</h4>
                <p className="task-dates">
                  {formatDate(task.startDate)} - {formatDate(task.endDate)}
                </p>
                {task.owner && (
                  <p className="task-owner">Owner: {task.owner}</p>
                )}
                <div className="task-description">
                  {task.taskName.split("•").map((item, index) => (
                    <div key={index} className="task-item">
                      {item.trim()}
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Legend */}
      <div className="timeline-legend">
        <h4>Project Phases</h4>
        <div className="legend-grid">
          {categories.map((category) => (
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
