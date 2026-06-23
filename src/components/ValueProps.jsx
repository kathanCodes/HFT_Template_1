import React from 'react';
import './ValueProps.css';

const ValueProps = () => {
  const propsData = [
    {
      id: 1,
      number: "01",
      title: "Algorithms",
      desc: "Neural-net driven predictive modeling for preemptive market positioning.",
    },
    {
      id: 2,
      number: "02",
      title: "Latency",
      desc: "Ultra-low latency infrastructure ensuring execution before the curve.",
    },
    {
      id: 3,
      number: "03",
      title: "Scale",
      desc: "Co-located servers in all major global exchanges for instant arbitrage.",
    },
    {
      id: 4,
      number: "04",
      title: "Insight",
      desc: "Deep-learning analytics providing real-time alpha generation.",
    }
  ];

  return (
    <section className="brutalist-section value-props-section">
      <div className="brutalist-container">
        <h2 className="section-title">Core Competencies</h2>
        <div className="vp-grid">
          {propsData.map((prop) => (
            <div key={prop.id} className="vp-brutal-card">
              <div className="vp-card-content">
                <span className="vp-number">{prop.number}</span>
                
                {/* Exploding SVG icon mock */}
                <div className="vp-icon-wrapper">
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
              <div className="vp-hover-wipe"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
