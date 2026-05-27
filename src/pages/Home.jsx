import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/hero.css';

export default function Home() {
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
    <div className="home-page">
      <header className="hero">
        <div className="hero-content reveal">
          <h1>
            End-to-End <br />
            <span>Digital Transformation.</span>
          </h1>
          <p>
            Delivering smart, scalable, and secure technology solutions
            tailored to bridge the gap between traditional operations and
            modern digital ecosystems.
          </p>
          <Link to="/contact" className="btn-primary">
            Initialize Project
          </Link>
        </div>
      </header>

      <section className="section-pad bg-white reveal">
        <div className="section-header">
          <h2>Company Profile</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            Janaki Digital Solutions Pvt. Ltd. is a forward-thinking technology
            company specializing in end-to-end digital transformation services
            for businesses across diverse industries.
          </p>
          <Link to="/about" className="btn-outline">
            Read Full Profile
          </Link>
        </div>
      </section>

      <section className="section-pad bg-gray">
        <div className="section-header reveal">
          <h2>Core Practice Areas</h2>
        </div>
        <div className="grid">
          <div className="card reveal">
            <h3>Smart Automation</h3>
            <p>
              IoT-based smart home and office solutions, lighting, security,
              HVAC, and energy management seamlessly integrated.
            </p>
          </div>
          <div className="card reveal" style={{ transitionDelay: '100ms' }}>
            <h3>Web Development</h3>
            <p>
              Full-stack custom web applications, corporate websites,
              e-commerce platforms, and scalable SaaS products.
            </p>
          </div>
          <div className="card reveal" style={{ transitionDelay: '200ms' }}>
            <h3>Cloud Infrastructure</h3>
            <p>
              Secure cloud migration, managed hosting, enterprise cybersecurity
              protocols, and network setup.
            </p>
          </div>
        </div>
        <div className="reveal" style={{ marginTop: '3rem' }}>
          <Link to="/services" className="btn-outline">
            Explore All Modules
          </Link>
        </div>
      </section>
    </div>
  );
}
