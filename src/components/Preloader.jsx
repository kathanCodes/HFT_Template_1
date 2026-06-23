import React, { useState, useEffect } from 'react';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isShattering, setIsShattering] = useState(false);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 1500; // 1.5 seconds exact

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progressTime = timestamp - startTimestamp;
      const currentProgress = Math.min((progressTime / duration) * 100, 100);
      
      setProgress(currentProgress);

      if (progressTime < duration) {
        requestAnimationFrame(step);
      } else {
        // Trigger shatter animation at exactly 3s
        setIsShattering(true);
        // Call onComplete after the shutter animation finishes (e.g., 400ms)
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 400); 
      }
    };

    requestAnimationFrame(step);
  }, [onComplete]);

  return (
    <div className={`preloader-overlay ${isShattering ? 'shatter' : ''}`}>
      <video 
        className="preloader-video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4" type="video/mp4" />
      </video>
      <div className="preloader-content">
        <div className="preloader-counter">
          {progress.toFixed(2)}%
        </div>
        <div className="preloader-label">SYSTEM BOOT SEQUENCE</div>
      </div>
    </div>
  );
};

export default Preloader;
