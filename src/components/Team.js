import React from "react";
import "./Team.css";
import TeamMember from "./TeamMember";

const Team = () => {
  const teamMembers = [
    {
      name: "Judah Levin",
      role: "Motor + Propulsion",
      image: "/images/judah headshot.jpeg",
      link: "https://www.linkedin.com/in/judah-levin/",
    },
    {
      name: "Eitan Zarin",
      role: "Electrical + website",
      image: "/images/eitan headshot xcavators.jpeg",
      link: "https://www.linkedin.com/in/eitanzarin/",
    },
    {
      name: "Max Weinstein",
      role: "Programming",
      image: "/images/max clean headshot.jpg",
      link: "https://www.linkedin.com/in/maxjweinstein/",
    },
    {
      name: "Samuel Indyk",
      role: "Chemical",
      image: "/images/samuel headshot.jpeg",
      link: "https://www.linkedin.com/in/samuel-indyk-b790b1272/",
    },
    {
      name: "Thomas Olson",
      role: "Cutter head + spray nozzles",
      image: "/images/Thomas Olson headshot.jpg",
      link: "https://www.linkedin.com/in/thomaslukeolson/",
    },
  ];

  const facultyAdvisors = [
    {
      name: "Dave Ruth",
      role: "Dean of STEM, UATX",
      image: "/images/david ruth headshot.jpg",
      link: "https://www.uaustin.org/people/david-ruth",
    },
    {
      name: "Phil Greenwald",
      role: "Executive Director of Future Labs, UATX",
      image: "/images/phil greenwald headshot.webp",
      link: "https://www.uaustin.org/people/phil-greenwald",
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
