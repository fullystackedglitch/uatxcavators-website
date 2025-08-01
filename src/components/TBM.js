import React from "react";
import "./TBM.css";
import CADViewer from "./CADViewer";

const TBM = () => {
  return (
    <section className="tbm-section">
      <div className="tbm-container">
        <h2 className="tbm-title">The TBM</h2>

        <div className="innovations-grid">
          <div className="innovation-card">
            <div className="innovation-header">
              <h3 className="innovation-title">Regenerative Cooling</h3>
            </div>
            <div className="innovation-content">
              <p>
                We route conditioning tubes in the walls of our TBM like a
                rocket nozzle. Conditioning the water makes cutting easier and
                we keep the TBM cool 😎.
              </p>
            </div>
          </div>

          <div className="innovation-card">
            <div className="innovation-header">
              <h3 className="innovation-title">Ultrasonic Emitters</h3>
            </div>
            <div className="innovation-content">
              <p>
                Our high-frequency ultrasonic emitters use powerful acoustic
                cavitation to break up clogging, reduce particle adhesion, and
                fluidize muck in real time, keeping our closed-loop mucking
                system clear, efficient, and maintenance‑free even in dense
                soils.
              </p>
            </div>
          </div>
        </div>

        <div className="tbm-specs">
          <h3 className="specs-title">Competition Requirements</h3>
          <div className="specs-grid">
            <div className="spec-item">
              <span className="spec-label">Minimum Depth</span>
              <span className="spec-value">1 meter</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Minimum Width</span>
              <span className="spec-value">0.5 meters</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Competition</span>
              <span className="spec-value">Digging Mini</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Host</span>
              <span className="spec-value">The Boring Company</span>
            </div>
          </div>
        </div>

        <CADViewer
          modelUrl="/models/Assembly 1.gltf"
          title="Interactive TBM Design"
        />
      </div>
    </section>
  );
};

export default TBM;
