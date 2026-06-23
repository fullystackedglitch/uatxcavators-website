import React from "react";
import "./Team.css";
import TeamMember from "./TeamMember";

const teamMembers = [
  {
    name: "Judah Levin",
    role: "Mechanical, Manufacturing, Biz Dev",
    image: "/images/judah headshot.jpeg",
    link: "https://www.linkedin.com/in/judah-levin/",
  },
  {
    name: "Eitan Zarin",
    role: "Electrical, Biz Dev",
    image: "/images/eitan headshot xcavators.jpeg",
    link: "https://www.linkedin.com/in/eitanzarin/",
  },
  {
    name: "Samuel Indyk",
    role: "Software",
    image: "/images/samuel headshot.jpeg",
    link: "https://www.linkedin.com/in/samuel-indyk-b790b1272/",
  },
  {
    name: "Max Weinstein",
    role: "Manufacturing",
    image: "/images/max clean headshot.jpg",
    link: "https://www.linkedin.com/in/maxjweinstein/",
  },
  {
    name: "Samuel McClure",
    role: "Biz Dev",
    image: "/images/Sam McClure headshot.jpeg",
  },
];

const facultyAdvisors = [
  {
    name: "Dave Ruth",
    role: "Provost, UATX",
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

const Team = () => {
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
