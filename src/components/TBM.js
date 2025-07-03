import React from "react";
import "./TBM.css";
import CADViewer from "./CADViewer";

const TBM = () => {
  return (
    <section className="tbm-section">
      <div className="tbm-container">
        <h2 className="tbm-title">The TBM</h2>

        <div className="tbm-intro">
          <p className="tbm-description">
            A tunnel boring machine (TBM) digs holes. Our TBM must dig a hole at
            least 1m deep and .5m wide for the Digging Mini Competition hosted
            by The Boring Company (owned by Elon Musk). Additionally, we
            introduced several innovations that set us apart from competitors,
            including:
          </p>
        </div>

        <div className="innovations-grid">
          <div className="innovation-card">
            <div className="innovation-header">
              <h3 className="innovation-title">Dual-Purpose Conditioning</h3>
            </div>
            <div className="innovation-content">
              <p>
                Analogous to the regenerative cooling tubes inside a rocket
                nozzle, we are pumping soil conditioner through copper coils
                around the motor to cool it while transporting the fluid to the
                spray nozzle. Conditioning the water makes cutting easier.
              </p>
            </div>
          </div>

          <div className="innovation-card">
            <div className="innovation-header">
              <h3 className="innovation-title">Conditioner Recycling</h3>
            </div>
            <div className="innovation-content">
              <p>
                Instead of requiring huge amounts of fluid and disposal, we save
                space, weight, and money by vacuuming the muck from intakes at
                the cutter head, filtering out mud particles, and sending back
                clean conditioner. We can also use the vacuum blow-out to
                generate foam for efficient conditioning.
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
          modelUrl="/models/july 2 tbm mk5.stl"
          title="Interactive TBM Design"
        />
      </div>
    </section>
  );
};

export default TBM;
