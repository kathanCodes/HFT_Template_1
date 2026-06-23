import React, { useState, useEffect } from 'react';
import './Infrastructure.css';

const Infrastructure = () => {
  const [throughput, setThroughput] = useState(Array(20).fill(50));
  const [latency, setLatency] = useState(Array(15).fill(4.0));

  // Simulate network telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput(prev => {
        const next = [...prev.slice(1), Math.floor(Math.random() * 60) + 40];
        return next;
      });
      setLatency(prev => {
        const next = [...prev.slice(1), parseFloat((3.8 + Math.random() * 0.4).toFixed(2))];
        return next;
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="infrastructure-section brutalist-section">
      <div className="brutalist-container infra-container">
        
        {/* Background Typography */}
        <div className="infra-bg-text">
          <span>CHICAGO TO SECAUCUS: &lt; 4.00ms</span>
          <span>NY4 - AURORA - SGX</span>
        </div>

        {/* The Map & Overlay Layer */}
        <div className="infra-map-layer">
          {/* World map mesh */}
          <svg className="world-map-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
            <g stroke="#222" strokeWidth="1" fill="none">
              <path d="M100,100 Q300,50 500,200 T900,100" />
              <path d="M200,400 Q400,300 600,400 T800,200" />
              <path d="M150,250 L850,250" strokeDasharray="5,5" />
            </g>
            
            {/* Laser Line pipelines */}
            <path d="M250,200 L750,220" className="laser-line" />
            <path d="M250,200 L300,350" className="laser-line delay-1" />
            <path d="M750,220 L800,150" className="laser-line delay-2" />

            {/* Nodes */}
            <rect x="245" y="195" width="10" height="10" className="node" />
            <rect x="745" y="215" width="10" height="10" className="node" />
            <rect x="295" y="345" width="10" height="10" className="node" />
            <rect x="795" y="145" width="10" height="10" className="node" />
          </svg>
        </div>

        {/* Polished Telemetry Graphs overlaid on Map */}
        <div className="telemetry-panel panel-left">
          <div className="telemetry-header">NETWORK THROUGHPUT (Gbps)</div>
          <div className="telemetry-bars">
            {throughput.map((val, i) => (
              <div key={i} className="t-bar-container">
                <div className="t-bar" style={{ height: `${val}%`, opacity: val / 100 + 0.2 }}></div>
              </div>
            ))}
          </div>
          <div className="telemetry-value">{throughput[throughput.length - 1]} Gbps</div>
        </div>

        <div className="telemetry-panel panel-right">
          <div className="telemetry-header">LINK LATENCY VARIANCE (ms)</div>
          <div className="telemetry-bars">
             {latency.map((val, i) => (
               <div key={i} className="t-bar-container">
                 <div className="t-bar" style={{ height: `${(val / 4.2) * 100}%`, opacity: (val / 4.2) }}></div>
               </div>
             ))}
          </div>
          <div className="telemetry-value">{latency[latency.length - 1]} ms</div>
        </div>

      </div>
    </section>
  );
};

export default Infrastructure;
