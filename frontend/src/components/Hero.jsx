import React, { useEffect, useState } from 'react';

function Hero({ about }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const name = about?.name || 'Your Name';
  const title = about?.title || 'Full-Stack Developer';
  const tagline = about?.tagline || 'I build things for the web.';

  return (
    <section id="home" className="hero">
      <div className={`hero__content${visible ? ' hero__content--visible' : ''}`}>
        <p className="hero__greeting">Hi, my name is</p>
        <h1 className="hero__name">{name}<span className="hero__accent">.</span></h1>
        <h2 className="hero__title">{title}</h2>
        <p className="hero__tagline">{tagline}</p>
        <div className="hero__cta">
          <button
            className="btn btn--primary"
            onClick={() => scrollTo('#projects')}
          >
            View My Work
          </button>
          <button
            className="btn btn--outline"
            onClick={() => scrollTo('#contact')}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-grid" />
        <div className="hero__bg-glow" />
      </div>

      <a
        href="#about"
        className="hero__scroll-hint"
        onClick={(e) => { e.preventDefault(); scrollTo('#about'); }}
        aria-label="Scroll to about section"
      >
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll</span>
      </a>
    </section>
  );
}

export default Hero;
