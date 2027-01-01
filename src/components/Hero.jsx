import './Hero.css'

const Hero = ({ bootComplete, reducedMotion }) => {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <video
        className="hero-video"
        src="/media/hero.mp4"
        poster="/media/hero-poster.webp"
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className={`hero-content ${bootComplete ? 'hero-booted' : ''}`}>
        <h1 className="hero-headline" id="hero-title">
          Precision
          <br />
          at the speed
          <br />
          of light.
        </h1>
        <p className="hero-subheadline">Execute. Dominate. Scale.</p>
      </div>
    </section>
  )
}

export default Hero
