import React from 'react';
import './TeamMember.css';

const TeamMember = ({ name, role, image }) => {
  return (
    <div className="team-member">
      <img src={image} alt={name} className="profile-photo" />
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
    </div>
  );
};

export default TeamMember; 