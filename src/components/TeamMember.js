import React from "react";
import "./TeamMember.css";

const TeamMember = ({ name, role, image, link }) => {
  const content = (
    <>
      <img
        src={image}
        alt={name}
        className="profile-photo"
        width="130"
        height="130"
        loading="lazy"
      />
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
    </>
  );

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="team-member team-member-link"
      >
        {content}
      </a>
    );
  }

  return <div className="team-member">{content}</div>;
};

export default TeamMember;
