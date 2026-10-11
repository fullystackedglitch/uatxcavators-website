import React from "react";
import "./Team.css";
import TeamMember from "./TeamMember";

const teamMembers = [
  {
    name: "Judah Levin",
    role: "Mechanical, Manufacturing, Biz Dev",
    image: "/images/team/judah-levin.jpg",
    link: "https://www.linkedin.com/in/judah-levin/",
  },
  {
    name: "Eitan Zarin",
    role: "Electrical, Biz Dev",
    image: "/images/team/eitan-zarin.jpg",
    link: "https://www.linkedin.com/in/eitanzarin/",
  },
  {
    name: "Samuel Indyk",
    role: "Software",
    image: "/images/team/samuel-indyk.jpg",
    link: "https://www.linkedin.com/in/samuel-indyk-b790b1272/",
  },
  {
    name: "Max Weinstein",
    role: "Manufacturing",
    image: "/images/team/max-weinstein.jpg",
    link: "https://www.linkedin.com/in/maxjweinstein/",
  },
  {
    name: "Samuel McClure",
    role: "Biz Dev",
    image: "/images/team/samuel-mcclure.jpg",
  },
];

const facultyAdvisors = [
  {
    name: "Dave Ruth",
    role: "Provost, UATX",
    image: "/images/team/dave-ruth.jpg",
    link: "https://www.uaustin.org/people/david-ruth",
  },
  {
    name: "Phil Greenwald",
    role: "Executive Director of Future Labs, UATX",
    image: "/images/team/phil-greenwald.jpg",
    link: "https://www.uaustin.org/people/phil-greenwald",
  },
];

const Team = () => {
  return (
    <section className="section">
      <h2 className="section-title">Team</h2>
      <div className="team-grid">
        {teamMembers.map((member) => (
          <TeamMember key={member.name} {...member} />
        ))}
      </div>

      <div className="faculty-section">
        <h3 className="faculty-title">Faculty Advisors</h3>
        <div className="team-grid">
          {facultyAdvisors.map((advisor) => (
            <TeamMember key={advisor.name} {...advisor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
