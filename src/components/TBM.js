import React, { useEffect, useRef } from "react";
import "./TBM.css";

const TBM = () => {
  const floatingImageRef = useRef(null);
  const leftFloatingImageRef = useRef(null);
  const centerLeftFloatingImageRef = useRef(null);
  const centerRightFloatingImageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (
        !floatingImageRef.current ||
        !leftFloatingImageRef.current ||
        !centerLeftFloatingImageRef.current ||
        !centerRightFloatingImageRef.current
      )
        return;

      const scrollY = window.scrollY;
      const tbmSection = document.querySelector(".tbm-section");
      const tbmTitle = document.querySelector(".tbm-title");
      const designEvolution = document.querySelector(".design-progression");
      const evolutionTitle = document.querySelector(".progression-title");

      if (!tbmSection || !tbmTitle || !designEvolution || !evolutionTitle)
        return;

      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      const titleTop = tbmTitle.offsetTop;
      const titleHeight = tbmTitle.offsetHeight;
      const evolutionTitleTop = evolutionTitle.offsetTop;

      // Start animation half a screen after "Design Evolution" hits top
      const triggerPoint = evolutionTitleTop + windowHeight * 0.5;

      if (scrollY < triggerPoint) {
        floatingImageRef.current.style.opacity = 0;
        leftFloatingImageRef.current.style.opacity = 0;
        centerLeftFloatingImageRef.current.style.opacity = 0;
        centerRightFloatingImageRef.current.style.opacity = 0;
        return;
      }

      // Hide on small screens (mobile/tablet)
      if (windowWidth < 1024) {
        floatingImageRef.current.style.opacity = 0;
        leftFloatingImageRef.current.style.opacity = 0;
        centerLeftFloatingImageRef.current.style.opacity = 0;
        centerRightFloatingImageRef.current.style.opacity = 0;
        return;
      }

      const sectionTop = tbmSection.offsetTop;
      const sectionHeight = tbmSection.offsetHeight;
      const evolutionOffset = designEvolution.offsetTop - sectionTop;

      // Calculate progress from when trigger point is reached
      const animationStart = triggerPoint;
      const animationEnd = triggerPoint + windowHeight * 1.5; // Animation lasts for 1.5 screen heights
      const sectionProgress = Math.max(
        0,
        Math.min(
          1,
          (scrollY - animationStart) / (animationEnd - animationStart)
        )
      );

      // Responsive positioning based on screen size
      const isWideScreen = windowWidth >= 1400;
      const isDesktop = windowWidth >= 1024;

      // Starting position: close to right edge to avoid text obstruction
      const startX = isWideScreen ? -120 : -80;
      const startY = 0; // Align with title baseline

      // Ending position: travel farther down to land on actual design images
      const endX = isWideScreen ? -200 : -150;
      const endY = evolutionOffset + windowHeight * 0.5 + 200; // Travel half a page further down + 200px lower

      // Zigzag movement - smaller amplitude to stay on right side
      const zigzagAmplitude = isWideScreen ? 60 : 40;
      const zigzagFrequency = 3;
      const zigzagOffset =
        Math.sin(sectionProgress * Math.PI * zigzagFrequency) * zigzagAmplitude;

      // Calculate current position
      const currentX =
        startX + (endX - startX) * sectionProgress + zigzagOffset;
      const currentY = startY + (endY - startY) * sectionProgress;

      // Size growth - only starts growing at 75% progress
      let scale = 1; // Default size
      if (sectionProgress > 0.75) {
        const growthProgress = (sectionProgress - 0.75) / 0.25; // 0 to 1 in the last 25%
        scale = 1 + growthProgress * 7; // Grows from 1x to 8x in final 25%
      }

      // Calculate title position on screen for initial placement
      const titleScreenPosition = titleTop - scrollY;
      const initialY = Math.max(20, titleScreenPosition + titleHeight / 2);

      // Current position for animation
      const finalY = initialY + currentY;

      // Apply transformations for right floating image (September)
      floatingImageRef.current.style.right = `${Math.abs(currentX)}px`;
      floatingImageRef.current.style.top = `${finalY - 100}px`;
      floatingImageRef.current.style.transform = `scale(${scale}) translateY(-50%)`;

      // Apply transformations for left floating image (June)
      leftFloatingImageRef.current.style.left = `${Math.abs(currentX)}px`;
      leftFloatingImageRef.current.style.top = `${finalY - 100}px`;
      leftFloatingImageRef.current.style.transform = `scale(${scale}) translateY(-50%)`;

      // Apply transformations for center-right floating image (August)
      centerRightFloatingImageRef.current.style.right = `${
        Math.abs(currentX) + 350
      }px`;
      centerRightFloatingImageRef.current.style.top = `${finalY - 75}px`;
      centerRightFloatingImageRef.current.style.transform = `scale(${
        scale * 0.9
      }) translateY(-50%)`;

      // Apply transformations for center-left floating image (July)
      centerLeftFloatingImageRef.current.style.left = `${
        Math.abs(currentX) + 350
      }px`;
      centerLeftFloatingImageRef.current.style.top = `${finalY - 75}px`;
      centerLeftFloatingImageRef.current.style.transform = `scale(${
        scale * 0.9
      }) translateY(-50%)`;

      // Visibility - show immediately when triggered (more transparent)
      const opacity =
        sectionProgress > 0.9 ? 1 - (sectionProgress - 0.9) * 10 : 0.5;
      floatingImageRef.current.style.opacity = Math.max(0, opacity);
      leftFloatingImageRef.current.style.opacity = Math.max(0, opacity);
      centerRightFloatingImageRef.current.style.opacity = Math.max(
        0,
        opacity * 0.8
      );
      centerLeftFloatingImageRef.current.style.opacity = Math.max(
        0,
        opacity * 0.8
      );
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="tbm-section">
      <div className="tbm-container">
        <div className="tbm-header">
          <h2 className="tbm-title">The TBM</h2>
          <img
            ref={floatingImageRef}
            src="/images/September 2025 TBM.png"
            alt="TBM Animation"
            className="tbm-floating-image"
          />
          <img
            ref={leftFloatingImageRef}
            src="/images/june tbm screenshot.png"
            alt="TBM Animation Left"
            className="tbm-floating-image-left"
          />
          <img
            ref={centerRightFloatingImageRef}
            src="/images/august tbm screenshot.png"
            alt="TBM Animation Center Right"
            className="tbm-floating-image-center-right"
          />
          <img
            ref={centerLeftFloatingImageRef}
            src="/images/july tbm screenshot.png"
            alt="TBM Animation Center Left"
            className="tbm-floating-image-center-left"
          />
        </div>

        <div className="innovations-grid">
          <div className="innovation-card">
            <div className="innovation-header">
              <h3 className="innovation-title">Regenerative Cooling</h3>
            </div>
            <div className="innovation-content">
              <p>
                We route conditioning tubes in the walls of our Tunnel Boring Machine (TBM) like a
                rocket nozzle. Conditioning the water makes cutting easier and
                keeps the Tunnel Boring Machine (TBM) cool 😎.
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

        <div className="design-progression">
          <h3 className="progression-title">Design Evolution</h3>
          <div className="design-timeline">
            <div className="design-item">
              <img
                src="/images/june tbm screenshot.png"
                alt="June TBM Design"
                className="design-image"
              />
              <p className="design-label">June</p>
            </div>
            <div className="design-item">
              <img
                src="/images/july tbm screenshot.png"
                alt="July TBM Design"
                className="design-image"
              />
              <p className="design-label">July</p>
            </div>
            <div className="design-item">
              <img
                src="/images/august tbm screenshot.png"
                alt="August TBM Design"
                className="design-image"
              />
              <p className="design-label">August</p>
            </div>
            <div className="design-item">
              <img
                src="/images/September 2025 TBM.png"
                alt="September TBM Design"
                className="design-image"
              />
              <p className="design-label">September</p>
            </div>
          </div>
        </div>

        <div className="sponsor-carousel">
          <div className="carousel-track">
            <a href="" className="carousel-logo-link">
              <img
                src="/images/philip and susan klein logo.png"
                alt="Philip and Susan Klein"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.ulyssesholdings.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/UDH Logo Stacked FULL - 300dpi.jpg"
                alt="Ulysses Holdings"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.simscale.com/academic-program/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/simscale sponsor logo.svg"
                alt="SimScale"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://master-builders-solutions.com/en-us/products/masterroc/masterroc-acp-214/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Master-Builders-Solutions_Logo_Color.svg.png"
                alt="Master Builders Solutions"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.mscdirect.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/msc industrial logo.png"
                alt="MSC Industrial"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://about.automationdirect.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/automation direct screenshot.png"
                alt="Automation Direct"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.meanwell.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/updated meanwell logo.png"
                alt="MEAN WELL"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.surewerx.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/SureWerx Logo.jpg"
                alt="SureWerx"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.cableleader.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Cable Leader logo.png"
                alt="Cable Leader"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.budind.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Bud Industries logo.png"
                alt="Bud Industries"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://fkengineering.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Logo-FK Engineering below-transparent-high resolution.png"
                alt="FK Engineering"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://standardmetrics.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Standard Metrics updated logo.png"
                alt="Standard Metrics"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://ezsbc.shop/?srsltid=AfmBOop8S1bLegzS21TkCgbTkllzOL5YjYOyxIs0LNCXpvc4nXA39caX"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/EzSBC logo.png"
                alt="EzSBC"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://peerbasics.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/updated peerbasics logo.png"
                alt="PeerBasics"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.sunbeltrentals.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Sunbelt Rentals Logo.jpg"
                alt="Sunbelt Rentals"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.agspray.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/AgSpray_Logo_18.jpg"
                alt="AG Spray Equipment"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://fieldstations.utexas.edu/field-stations/brackenridge-field-laboratory"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Brackenridge Field Laboratory logo.png"
                alt="Brackenridge Field Laboratory"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.valin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Valin-Process-Control-and-Automation-Trademark-Logo.png"
                alt="Valin"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.trystar.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Trystar logo.png"
                alt="Trystar"
                className="carousel-logo"
              />
            </a>
            <a href="" className="carousel-logo-link">
              <img
                src="/images/Brent Bellm logo.jpg"
                alt="Brent Bellm"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://formlabs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/formlabs logo.png"
                alt="Formlabs"
                className="carousel-logo"
              />
            </a>
            <a
              href="http://shannonwilson.com//"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Shannon and Wilson logo.png"
                alt="Shannon and Wilson"
                className="carousel-logo"
              />
            </a>

            {/* Duplicate set for seamless loop */}
            <a href="" className="carousel-logo-link">
              <img
                src="/images/philip and susan klein logo.png"
                alt="Philip and Susan Klein"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.ulyssesholdings.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/UDH Logo Stacked FULL - 300dpi.jpg"
                alt="Ulysses Holdings"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.simscale.com/academic-program/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/simscale sponsor logo.svg"
                alt="SimScale"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://master-builders-solutions.com/en-us/products/masterroc/masterroc-acp-214/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Master-Builders-Solutions_Logo_Color.svg.png"
                alt="Master Builders Solutions"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.mscdirect.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/msc industrial logo.png"
                alt="MSC Industrial"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://about.automationdirect.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/automation direct screenshot.png"
                alt="Automation Direct"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.meanwell.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/updated meanwell logo.png"
                alt="MEAN WELL"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.surewerx.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/SureWerx Logo.jpg"
                alt="SureWerx"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.cableleader.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Cable Leader logo.png"
                alt="Cable Leader"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.budind.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Bud Industries logo.png"
                alt="Bud Industries"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://fkengineering.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Logo-FK Engineering below-transparent-high resolution.png"
                alt="FK Engineering"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://standardmetrics.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Standard Metrics updated logo.png"
                alt="Standard Metrics"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://ezsbc.shop/?srsltid=AfmBOop8S1bLegzS21TkCgbTkllzOL5YjYOyxIs0LNCXpvc4nXA39caX"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/EzSBC logo.png"
                alt="EzSBC"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://peerbasics.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/updated peerbasics logo.png"
                alt="PeerBasics"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.sunbeltrentals.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Sunbelt Rentals Logo.jpg"
                alt="Sunbelt Rentals"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.agspray.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/AgSpray_Logo_18.jpg"
                alt="AG Spray Equipment"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://fieldstations.utexas.edu/field-stations/brackenridge-field-laboratory"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Brackenridge Field Laboratory logo.png"
                alt="Brackenridge Field Laboratory"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.valin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Valin-Process-Control-and-Automation-Trademark-Logo.png"
                alt="Valin"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.trystar.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Trystar logo.png"
                alt="Trystar"
                className="carousel-logo"
              />
            </a>
            <a href="" className="carousel-logo-link">
              <img
                src="/images/Brent Bellm logo.jpg"
                alt="Brent Bellm"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://formlabs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/formlabs logo.png"
                alt="Formlabs"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.shanwil.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/Shannon and Wilson logo.png"
                alt="Shannon and Wilson"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.jema.es/en/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/JEMA Logo - White Background.png"
                alt="JEMA"
                className="carousel-logo"
              />
            </a>
            <a
              href="https://www.phoenixcontact.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/phoenix contact logo.png"
                alt="Phoenix Contact"
                className="carousel-logo"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TBM;
