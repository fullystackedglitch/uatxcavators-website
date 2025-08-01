import React from "react";
import "./Team.css";
import TeamMember from "./TeamMember";

const Team = () => {
  const teamMembers = [
    {
      name: "Judah Levin",
      role: "Lead Mechanical",
      image: "/images/judah headshot.jpeg",
    },
    {
      name: "Eitan Zarin",
      role: "Lead Electrical",
      image: "/images/eitan headshot xcavators.jpeg",
    },
    {
      name: "Max Weinstein",
      role: "Lead Software",
      image: "/images/max headshot.jpeg",
    },
    {
      name: "Sam Indyk",
      role: "Lead Chemical",
      image: "/images/samuel headshot.jpeg",
    },
  ];

  const facultyAdvisors = [
    {
      name: "Dave Ruth",
      role: "Dean of STEM, UATX",
      image: "/images/david ruth headshot.jpg",
    },
    {
      name: "Phil Greenwald",
      role: "Director of Future Labs, UATX",
      image: "/images/phil greenwald headshot.webp",
    },
  ];

  return (
    <section className="section">
      <h2 className="section-title">Team</h2>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <TeamMember key={index} {...member} />
        ))}
      </div>

      <div className="faculty-section">
        <h3 className="faculty-title">Faculty Advisors</h3>
        <div className="team-grid">
          {facultyAdvisors.map((advisor, index) => (
            <TeamMember key={index} {...advisor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
