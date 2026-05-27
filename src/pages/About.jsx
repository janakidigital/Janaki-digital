import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/globals.css';

export default function About() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    reveals.forEach((reveal) => observer.observe(reveal));

    return () => {
      reveals.forEach((reveal) => observer.unobserve(reveal));
    };
  }, []);

  return (
    <div className="about-page">
      <section
        className="section-pad bg-white reveal"
        style={{ paddingTop: '150px', paddingBottom: '50px', textAlign: 'left' }}
      >
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 800,
            letterSpacing: '-1px',
            marginBottom: '1rem',
            color: 'var(--text-main)',
          }}
        >
          Company{' '}
          <span
            style={{
              background:
                'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Overview
          </span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          Bridging the gap between traditional operations and modern digital
          ecosystems.
        </p>
      </section>

      <section
        className="section-pad bg-gray reveal"
        style={{
          textAlign: 'left',
          maxWidth: '900px',
          margin: '0 auto',
          padding: '5rem 5%',
        }}
      >
        <p
          style={{
            marginBottom: '1.5rem',
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
          }}
        >
          Janaki Digital Solutions Pvt. Ltd. is a forward-thinking technology
          company specializing in end-to-end digital transformation services for
          businesses across diverse industries.
        </p>
        <p
          style={{
            marginBottom: '1.5rem',
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
          }}
        >
          Our integrated approach combines cutting-edge software development,
          cloud infrastructure, IoT-enabled smart systems, and intelligent
          digital marketing strategies all under one roof.
        </p>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)' }}>
          We are committed to excellence, innovation, and building long-term
          client partnerships.
        </p>
      </section>

      <section className="section-pad bg-white">
        <div className="section-header reveal">
          <h2>Our Core Objectives</h2>
        </div>
        <div className="grid">
          <div
            className="card reveal"
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                background: 'rgba(212,0,0,0.1)',
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--brand-primary)',
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ width: '18px', height: '18px' }}
              >
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
              </svg>
            </div>
            <p
              style={{
                margin: 0,
                color: 'var(--text-muted)',
              }}
            >
              Establish a strong digital identity for businesses through
              tailored technology solutions.
            </p>
          </div>

          <div
            className="card reveal"
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              transitionDelay: '100ms',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                background: 'rgba(212,0,0,0.1)',
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--brand-primary)',
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ width: '18px', height: '18px' }}
              >
                <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                <path d="M7 9h10"></path>
                <path d="M7 13h6"></path>
              </svg>
            </div>
            <p
              style={{
                margin: 0,
                color: 'var(--text-muted)',
              }}
            >
              Provide intuitive, fully responsive web and mobile experiences
              across all devices.
            </p>
          </div>

          <div
            className="card reveal"
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              transitionDelay: '200ms',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                background: 'rgba(212,0,0,0.1)',
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--brand-primary)',
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ width: '18px', height: '18px' }}
              >
                <path d="M12 2l4 4-4 4-4-4 4-4z"></path>
                <path d="M4 14l8 8 8-8"></path>
              </svg>
            </div>
            <p
              style={{
                margin: 0,
                color: 'var(--text-muted)',
              }}
            >
              Enable secure client portals with case tracking, document
              exchange, and real-time dashboards.
            </p>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link to="/contact" className="btn-primary">
            Start Your Transformation
          </Link>
        </div>
      </section>
    </div>
  );
}
