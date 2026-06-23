import React from 'react';
import './Research.css';

const Research = () => {
  const papers = [
    {
      id: 1,
      title: "Stochastic Volatility Modeling in Millisecond Regimes",
      author: "Dr. Elena Rostova",
      math: "dS_t = \\mu S_t dt + \\sqrt{v_t} S_t dW_t^S"
    },
    {
      id: 2,
      title: "Optimizing FPGA Execution Paths via Kernel Bypass",
      author: "Marcus Vance",
      math: "O(1) \\rightarrow \\text{Latency}_{hw} \\approx 14ns"
    },
    {
      id: 3,
      title: "Deep Reinforcement Learning for Order Book Imbalance",
      author: "Sarah Chen",
      math: "Q^*(s, a) = \\max_\\pi \\mathbb{E}[R_t | s_t=s, a_t=a]"
    }
  ];

  return (
    <section className="research-section">
      <div className="brutalist-container">
        <h2 className="section-title inverted-title">Research & Whitepapers</h2>
        
        <div className="research-list">
          {papers.map(paper => (
            <div key={paper.id} className="research-row">
              <div className="research-info">
                <h3 className="research-title">{paper.title}</h3>
                <span className="research-author">{paper.author}</span>
              </div>
              <div className="research-math">
                {/* Simulated math rendering via monospace text block */}
                <code>{paper.math}</code>
              </div>
              <div className="research-action">
                <span>READ_</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
