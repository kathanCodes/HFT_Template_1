import React, { useState, useEffect } from 'react';
import './Hardware.css';

const Hardware = () => {
  const [logs, setLogs] = useState([
    "[init] Starting kernel load sequence...",
    "[sys] Memory check OK. 2048GB addressable.",
    "[net] Binding to socket 0x00A4..."
  ]);

  const kernelLogLines = [
    "[eth0] Link up at 100Gbps, full duplex",
    "[pci] Found FPGA accelerator at 0000:41:00.0",
    "[sys] Thread affinity bound to core 0-31",
    "[mem] Allocating 64GB hugepages for ring buffer",
    "[algo] Loaded model weights: alpha_v7.3.bin",
    "[exec] Connecting to NY4 matching engine...",
    "[exec] TCP_NODELAY set on socket 4",
    "[poll] Entering busy-wait loop..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLine = kernelLogLines[Math.floor(Math.random() * kernelLogLines.length)] 
                        + ` [${performance.now().toFixed(3)}ms]`;
        const nextLogs = [...prev, newLine];
        if (nextLogs.length > 15) nextLogs.shift(); // keep it from growing forever
        return nextLogs;
      });
    }, 150); // fast scrolling

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hardware-section">
      <div className="hardware-bg">
        <img 
          src="https://images.unsplash.com/photo-1591405351990-4726e331f141?w=1600&h=900&fit=crop&q=80&sat=-100&con=20" 
          alt="Motherboard Macro" 
          className="hw-bg-img" 
        />
        <div className="hw-overlay"></div>
      </div>

      <div className="brutalist-container hw-content">
        <h2 className="section-title">Bare-Metal Execution</h2>
        
        <div className="hw-grid">
          {/* Stats Blocks */}
          <div className="hw-stat-block">
            <span className="hw-stat-label">CLOCK CYCLE</span>
            <span className="hw-stat-value">3.4 GHz</span>
          </div>
          <div className="hw-stat-block">
            <span className="hw-stat-label">L3 CACHE HIT</span>
            <span className="hw-stat-value">99.8%</span>
          </div>
          <div className="hw-stat-block">
            <span className="hw-stat-label">FPGA GATES</span>
            <span className="hw-stat-value">8.4M</span>
          </div>
          <div className="hw-stat-block">
            <span className="hw-stat-label">NETWORK HOP</span>
            <span className="hw-stat-value">1 Switch</span>
          </div>

          {/* Code Simulator Block */}
          <div className="hw-code-block">
            <div className="hw-code-header">kernel_sys_log.out</div>
            <div className="hw-code-body">
              {logs.map((log, index) => (
                <div key={index} className="log-line">{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hardware;
