import React from "react";
import "./App.css";
import Header from "./components/Header";
import Mission from "./components/Mission";
import TBM from "./components/TBM";
import Team from "./components/Team";
import Timeline from "./components/Timeline";
import BecomeASponsor from "./components/Contact";
import Sponsors from "./components/Sponsors";
import ScrollReveal from "./components/ScrollReveal";

function App() {
  return (
    <div className="App">
      <Header />
      <ScrollReveal>
        <Mission />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={50}>
        <TBM />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={150}>
        <Team />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={250}>
        <Timeline />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={350}>
        <Sponsors />
      </ScrollReveal>
      <ScrollReveal delay={450}>
        <BecomeASponsor />
      </ScrollReveal>
    </div>
  );
}

export default App;
