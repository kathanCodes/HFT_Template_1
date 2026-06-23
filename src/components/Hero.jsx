import React from 'react';
import './Hero.css';

const Hero = ({ bootComplete }) => {
  return (
    <section className="hero-section">
      <video 
        className="hero-video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay"></div>
      
      <div className={`hero-content ${bootComplete ? 'hero-booted' : ''}`}>
        <h1 className="hero-headline">
          Precision<br/>
          at the speed<br/>
          of light:
        </h1>
        <p className="hero-subheadline">
          Execute. Dominate. Scale.
        </p>
      </div>
    </section>
  );
};

export default Hero;
