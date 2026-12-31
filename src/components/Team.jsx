import { TEAM } from '../content'
import './Team.css'

const Team = () => {
  return (
    <section className="team-section brutalist-section" id="team" aria-labelledby="team-title">
      <div className="brutalist-container">
        <h2 className="section-title" id="team-title">
          The Brain Trust
        </h2>
        <ul className="team-grid">
          {TEAM.map((member) => (
            <li key={member.name} className="team-portrait-card">
              <div className="portrait-wrapper">
                <img
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  className="portrait-image"
                  width="640"
                  height="960"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="portrait-overlay">
                <h3 className="portrait-name">{member.name}</h3>
                <p className="portrait-role">{member.role.toUpperCase()}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Team
