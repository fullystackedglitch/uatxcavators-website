import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./Timeline.css";

const timelineData = [
  {
    category: "Funding",
    taskName: "Raise $10k • Software, CAD, and simulation tools necessary for designs",
    owner: "",
    startDate: "6/1/2025",
    endDate: "7/31/2025",
  },

  {
    category: "Funding",
    taskName:
      "Raise $10k-$30k (Including massive support from University of Austin) • Conditioners and soil types, secure storage and testing space • All mucking + power costs • All remaining conditioning costs • All cooling costs • All cutterhead + shop use costs • All motor assembly costs • All telemetry costs • All thrust costs • All safety costs • All transportation costs",
    owner: "",
    startDate: "8/1/2025",
    endDate: "9/30/2025",
  },
  {
    category: "Safety + Full Tests",
    taskName:
      "Fulfill shop safety requirements, schedule necessary shop classes • Arrive at storage and testing space in Austin • Pick up and store all funded parts/equipment",
    owner: "",
    startDate: "6/28/2025",
    endDate: "9/8/2025",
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
    taskName:
      "CAD Motor Assembly • CAD Bottom Disc + Cutterhead • Simulate Spin w/ FEA (various soil conditions) • CAD Top Disc + Linear Actuator Mounts • Simulate Thrust + Spin w/ FEA • CAD Steel Anchor Cage + Thrust System • Simulate Full Load w/ FEA • CAD Spray Nozzle (integration w/ load bearing) • Simulate Spray Nozzle w/ CFD • CAD Conditioning + Mucking Systems • Simulate Conditioning + Mucking Systems w/ CFD • CAD Recycling System • Simulate Recycling System w/ CFD • Simulate Complete System w/ CFD and FEA • CAD Field Site (outline operator tent, power/fluid systems) • Complete I/O list and state diagram • Design operator GUI mock-up • Continue CAD/Simulation Iterations • Take necessary shop classes",
    owner: "",
    startDate: "6/28/2025",
    endDate: "11/21/2025",
  },

  {
    category: "TBC Deliverable",
    taskName: "Submit Preliminary Design Briefing",
    owner: "",
    startDate: "8/30/2025",
    endDate: "9/8/2025",
  },
  {
    category: "Prototype",
    taskName:
      "$1k for 9500W generator • $1k in parts for the rest of the prototype, most of which can be used for the final machine • Goal: dig a hole 9 inches wide and at least a foot deep",
    owner: "",
    startDate: "9/22/2025",
    endDate: "11/9/2025",
  },
  {
    category: "TBC Deliverable",
    taskName: "Submit Final Design Package (120 pages)",
    owner: "",
    startDate: "10/20/2025",
    endDate: "11/3/2025",
  },
  {
    category: "Final Machine Build",
    taskName: "Final machine build",
    owner: "",
    startDate: "11/16/2025",
    endDate: "1/15/2026",
  },
  {
    category: "Safety + Full Tests",
    taskName:
      "Wrap in the chassis and do full system tests with safety procedures",
    owner: "",
    startDate: "12/6/2025",
    endDate: "3/1/2026",
  },
];

const categoryColors = {
  Funding: "#4CAF50",
  "TBC Deliverable": "#FF9800",
  "Iterative Design": "#9C27B0",
  Prototype: "#E91E63",
  "Final Machine Build": "#3F51B5",
  "Safety + Full Tests": "#8BC34A",
};

const categories = Object.keys(categoryColors);

const parseDate = (dateStr) => new Date(dateStr);

const formatDate = (dateStr) =>
  parseDate(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// Overall date range and the months it spans
const allDates = timelineData.flatMap((item) => [
  parseDate(item.startDate),
  parseDate(item.endDate),
]);
const minDate = new Date(Math.min(...allDates));
const maxDate = new Date(Math.max(...allDates));

const timePeriods = [];
for (
  let month = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  month <= maxDate;
  month.setMonth(month.getMonth() + 1)
) {
  timePeriods.push(new Date(month));
}

const getTaskPosition = (task) => {
  const totalDuration = maxDate - minDate;
  const taskStart = parseDate(task.startDate) - minDate;
  const taskDuration = parseDate(task.endDate) - parseDate(task.startDate);

  return {
    left: (taskStart / totalDuration) * 100,
    width: Math.max((taskDuration / totalDuration) * 100, 0.5), // Minimum 0.5% width
  };
};

const TaskPopup = ({ task, onClose }) => {
  // Close on Escape and keep the page from scrolling behind the popup
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  // Rendered into <body> so no transformed ancestor can trap the fixed overlay
  return createPortal(
    <div className="task-details" onClick={onClose}>
      <div
        className="task-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close"
          autoFocus
        >
          ×
        </button>
        <h4 id="task-popup-title">{task.category}</h4>
        <p className="task-dates">
          {formatDate(task.startDate)} – {formatDate(task.endDate)}
        </p>
        {task.owner && <p className="task-owner">Owner: {task.owner}</p>}
        <ul className="task-description">
          {task.taskName.split("•").map((item, index) => (
            <li key={index} className="task-item">
              {item.trim()}
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
};

const Timeline = () => {
  const [selectedTask, setSelectedTask] = useState(null);
  const closePopup = React.useCallback(() => setSelectedTask(null), []);

  return (
    <section className="timeline-section">
      <h2 className="timeline-title">Project Timeline</h2>
      <p className="timeline-hint">
        <span className="hint-touch">Swipe to scroll · tap</span>
        <span className="hint-pointer">Click</span> a bar for details
      </p>

      <div className="gantt-container">
        <div className="gantt-inner">
          {/* Time axis - horizontal across the top */}
          <div className="time-axis">
            <div className="time-axis-corner" />
            {timePeriods.map((period) => (
              <div key={period.toISOString()} className="time-period">
                <span className="month-long">
                  {period.toLocaleDateString("en-US", { month: "long" })}
                </span>
                <span className="month-short">
                  {period.toLocaleDateString("en-US", { month: "short" })}
                </span>
              </div>
            ))}
          </div>

          {/* One row per category: label on the left, task bars on the right */}
          <div className="gantt-chart">
            {categories.map((category) => (
              <div key={category} className="chart-row">
                <div className="chart-header">
                  <span
                    className="header-swatch"
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                  <span className="header-text">{category}</span>
                </div>
                <div className="chart-track">
                  {timelineData
                    .filter((task) => task.category === category)
                    .map((task) => {
                      const position = getTaskPosition(task);
                      return (
                        <button
                          key={`${task.startDate}-${task.endDate}`}
                          type="button"
                          className={`task-bar ${
                            selectedTask === task ? "selected" : ""
                          }`}
                          style={{
                            left: `${position.left}%`,
                            width: `${position.width}%`,
                            backgroundColor: categoryColors[category],
                          }}
                          onClick={() => setSelectedTask(task)}
                          aria-label={`${category}: ${formatDate(
                            task.startDate
                          )} to ${formatDate(task.endDate)}`}
                        />
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedTask && <TaskPopup task={selectedTask} onClose={closePopup} />}
    </section>
  );
};

export default Timeline;
