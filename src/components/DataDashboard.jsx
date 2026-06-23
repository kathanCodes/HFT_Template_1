import React, { useEffect, useRef } from 'react';
import './DataDashboard.css';

const DataDashboard = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const domWidth = 200; // Width of the Depth of Market heatmap
    const chartWidth = width - domWidth;

    // Simulation settings
    const numCandles = 100;
    const dt = 1;
    const mu = 0.0001; // Drift
    const sigma = 0.005; // Volatility
    
    // Initial data generation
    let currentPrice = 1.4500;
    const candles = [];
    
    for (let i = 0; i < numCandles; i++) {
      let open = currentPrice;
      let close = open * Math.exp((mu - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * ((Math.random() - 0.5) * 2));
      let high = Math.max(open, close) + Math.random() * 0.002;
      let low = Math.min(open, close) - Math.random() * 0.002;
      candles.push({ open, high, low, close });
      currentPrice = close;
    }

    // DOM state
    let orderBook = Array(40).fill(0).map(() => Math.random() * 100);

    const drawGrid = () => {
      ctx.strokeStyle = '#1a1a1a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= chartWidth; x += 20) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += 20) {
        ctx.moveTo(0, y);
        ctx.lineTo(chartWidth, y);
      }
      ctx.stroke();
    };

    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      drawGrid();

      // Update data via GBM
      const lastClose = candles[candles.length - 1].close;
      let open = lastClose;
      let rand = (Math.random() + Math.random() + Math.random() - 1.5) * 2; // Approximated normal dist
      let close = open * Math.exp((mu - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * rand);
      let high = Math.max(open, close) + Math.random() * 0.001;
      let low = Math.min(open, close) - Math.random() * 0.001;
      
      candles.shift();
      candles.push({ open, high, low, close });

      // Auto-scaling
      const allPrices = candles.flatMap(c => [c.high, c.low]);
      const minPrice = Math.min(...allPrices);
      const maxPrice = Math.max(...allPrices);
      const range = maxPrice - minPrice || 1;

      const candleWidth = chartWidth / numCandles;

      // Draw Candlesticks
      for (let i = 0; i < numCandles; i++) {
        const c = candles[i];
        const x = i * candleWidth;
        
        const yOpen = height - (((c.open - minPrice) / range) * height);
        const yClose = height - (((c.close - minPrice) / range) * height);
        const yHigh = height - (((c.high - minPrice) / range) * height);
        const yLow = height - (((c.low - minPrice) / range) * height);

        // Wick
        ctx.strokeStyle = '#555';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + candleWidth / 2, yHigh);
        ctx.lineTo(x + candleWidth / 2, yLow);
        ctx.stroke();

        // Body
        ctx.fillStyle = c.close >= c.open ? '#ffffff' : '#333333';
        ctx.fillRect(x + 1, Math.min(yOpen, yClose), candleWidth - 2, Math.abs(yOpen - yClose) || 1);
      }

      // Draw DOM Heatmap (Right Side)
      // Slightly animate orderbook
      orderBook = orderBook.map(v => Math.max(0, Math.min(100, v + (Math.random() - 0.5) * 10)));
      
      const rowHeight = height / orderBook.length;
      for (let i = 0; i < orderBook.length; i++) {
        const val = orderBook[i];
        const y = i * rowHeight;
        
        // Background color based on density (white to grey)
        const intensity = Math.floor((val / 100) * 255);
        ctx.fillStyle = `rgba(${intensity}, ${intensity}, ${intensity}, 0.2)`;
        ctx.fillRect(chartWidth, y, domWidth, rowHeight - 1);

        // Bar length
        ctx.fillStyle = i < 20 ? 'rgba(255,255,255,0.4)' : 'rgba(100,100,100,0.4)'; // Ask vs Bid simulation
        ctx.fillRect(chartWidth, y, (val / 100) * domWidth, rowHeight - 1);
      }

      // Current Price Line across DOM
      const currentY = height - (((candles[numCandles - 1].close - minPrice) / range) * height);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(chartWidth, currentY);
      ctx.lineTo(width, currentY);
      ctx.stroke();

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="dashboard-section brutalist-section">
      <div className="brutalist-container">
        <div className="dashboard-header">
          <h2 className="section-title" style={{border: 'none', margin: 0, padding: 0}}>Market Microstructure</h2>
          <div className="dashboard-meta">
            <span className="meta-label">LATENCY</span>
            <span className="meta-value">0.02ms</span>
            <span className="meta-label">NODE</span>
            <span className="meta-value">NY4-A</span>
          </div>
        </div>

        <div className="canvas-wrapper">
          <canvas 
            ref={canvasRef} 
            width={1200} 
            height={500} 
            className="bloomberg-canvas"
          />
          {/* Hardware-accelerated DOM overlay labels */}
          <div className="dom-labels">
            <span>ASK (L2)</span>
            <span style={{color: '#666'}}>BID (L2)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataDashboard;
