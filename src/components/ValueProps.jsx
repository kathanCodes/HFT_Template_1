import { VALUE_PROPS } from '../content'
import './ValueProps.css'

const ValueProps = () => {
  return (
    <section className="brutalist-section value-props-section" id="algorithms" aria-labelledby="vp-title">
      <div className="brutalist-container">
        <h2 className="section-title" id="vp-title">
          Core Competencies
        </h2>
        <ul className="vp-grid">
          {VALUE_PROPS.map((prop, i) => (
            <li key={prop.title} className="vp-brutal-card">
              <div className="vp-card-content">
                <span className="vp-number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icon whose four squares "explode" on hover */}
                <div className="vp-icon-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="vp-svg">
                    <rect x="3" y="3" width="7" height="7" className="svg-part part-1" />
                    <rect x="14" y="3" width="7" height="7" className="svg-part part-2" />
                    <rect x="14" y="14" width="7" height="7" className="svg-part part-3" />
                    <rect x="3" y="14" width="7" height="7" className="svg-part part-4" />
                  </svg>
                </div>

                <h3 className="vp-title">{prop.title}</h3>
                <p className="vp-desc">{prop.desc}</p>
              </div>

              {/* Mechanical clip-path wipe layer */}
              <div className="vp-hover-wipe" aria-hidden="true"></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ValueProps
