import React, { useState } from "react";
import "./Timeline.css";

const Timeline = () => {
  const [selectedTask, setSelectedTask] = useState(null);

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

  const categories = [
    "Funding",
    "TBC Deliverable",
    "Iterative Design",
    "Prototype",
    "Final Machine Build",
    "Safety + Full Tests",
  ];

  const getCategoryColor = (category) => {
    const colors = {
      Funding: "#4CAF50",
      "TBC Deliverable": "#FF9800",
      "Iterative Design": "#9C27B0",
      Prototype: "#E91E63",
      "Final Machine Build": "#3F51B5",
      "Safety + Full Tests": "#8BC34A",
    };
    return colors[category] || "#c5a863";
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

  // Create time periods (monthly intervals)
  const timePeriods = [];
  const currentDate = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  while (currentDate <= maxDate) {
    timePeriods.push(new Date(currentDate));
    currentDate.setMonth(currentDate.getMonth() + 1); // Add 1 month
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

      <div className="gantt-container">
        {/* Time axis - horizontal across the top */}
        <div className="time-axis">
          {timePeriods.map((period, index) => (
            <div key={index} className="time-period">
              {period.toLocaleDateString("en-US", {
                month: "long",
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
    </section>
  );
};

export default Timeline;
