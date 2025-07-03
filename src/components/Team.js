import React from 'react';
import './Team.css';
import TeamMember from './TeamMember';

const Team = () => {
  const teamMembers = [
    {
      name: 'Judah Levin',
      role: 'Mechanical',
      image: '/images/judah headshot.jpeg'
    },
    {
      name: 'Eitan Zarin', 
      role: 'Electrical',
      image: '/images/eitan headshot xcavators.jpeg'
    },
    {
      name: 'Max Weinstein',
      role: 'Software',
      image: '/images/max headshot.jpeg'
    },
    {
      name: 'Sam Indyk',
      role: 'Chemical',
      image: '/images/samuel headshot.jpeg'
    },
    {
      name: 'Hayden Kress',
      role: 'Systems',
      image: '/images/hayden headshot.jpeg'
    },
    {
      name: 'Christian Niczyporuk',
      role: 'General Engineering',
      image: '/images/christian niczyporuk headshot.jpg'
    },
    {
      name: 'Cole Palmer',
      role: 'General Engineering',
      image: '/images/cole headshot.jpeg'
    },
    {
      name: 'Kellen Clark',
      role: 'General Engineering',
      image: '/images/k for kellen image.jpeg'
    }
  ];

  const facultyAdvisors = [
    {
      name: 'Dave Ruth',
      role: 'Dean of STEM, UATX',
      image: '/images/david ruth headshot.jpg'
    },
    {
      name: 'Phil Greenwald',
      role: 'Director of Future Labs, UATX',
      image: '/images/phil greenwald headshot.webp'
    }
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