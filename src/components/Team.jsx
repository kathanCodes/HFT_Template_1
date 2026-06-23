import React from 'react';
import './Team.css';

const Team = () => {
  const teamData = [
    {
      id: 1,
      name: "ELENA ROSTOVA",
      role: "CHIEF QUANT ARCHITECT",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=1200&fit=crop&q=80&sat=-100&con=20"
    },
    {
      id: 2,
      name: "MARCUS VANCE",
      role: "HEAD OF INFRASTRUCTURE",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1200&fit=crop&q=80&sat=-100&con=20"
    },
    {
      id: 3,
      name: "SARAH CHEN",
      role: "SECURITY SYSTEMS LEAD",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=1200&fit=crop&q=80&sat=-100&con=20"
    }
  ];

  return (
    <section className="team-section brutalist-section">
      <div className="brutalist-container">
        <h2 className="section-title">The Brain Trust</h2>
        <div className="team-grid">
          {teamData.map((member) => (
            <div key={member.id} className="team-portrait-card">
              <div className="portrait-wrapper">
                <img src={member.image} alt={member.name} className="portrait-image" />
              </div>
              <div className="portrait-overlay">
                <h3 className="portrait-name">{member.name}</h3>
                <p className="portrait-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
