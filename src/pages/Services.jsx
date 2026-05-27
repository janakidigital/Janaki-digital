import { useEffect } from 'react';
import '../styles/globals.css';

export default function Services() {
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

  const services = [
    {
      title: 'Smart Automation',
      description:
        'IoT-based smart home and office solutions — lighting, security, HVAC, and energy management.',
      icon: '⚡',
    },
    {
      title: 'Web Development',
      description:
        'Full-stack custom web applications, corporate websites, e-commerce platforms, and SaaS products.',
      icon: '💻',
    },
    {
      title: 'Mobile Apps',
      description:
        'Cross-platform Android & iOS apps for business operations, client portals, and service delivery.',
      icon: '📱',
    },
    {
      title: 'Cloud & IT Infrastructure',
      description:
        'Cloud migration, managed hosting, cybersecurity, network setup, and ongoing IT support.',
      icon: '☁️',
    },
    {
      title: 'ERP/CRM Systems',
      description:
        'Custom enterprise resource planning and customer relationship management software.',
      icon: '📊',
    },
    {
      title: 'Digital Marketing',
      description:
        'SEO optimization, content marketing, social media campaigns, and performance analytics.',
      icon: '📈',
    },
  ];

  return (
    <div className="services-page">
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
          Key Services{' '}
          <span
            style={{
              background:
                'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            & Modules
          </span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          Our service portfolio is structured to deliver end-to-end enterprise
          capabilities.
        </p>
      </section>

      <section className="section-pad bg-gray">
        <div className="grid" style={{ marginTop: 0 }}>
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card reveal"
              style={{
                transitionDelay: index % 3 === 0 ? '0ms' : `${(index % 3) * 100}ms`,
              }}
            >
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  background: 'rgba(212,0,0,0.1)',
                  borderRadius: '12px',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--brand-primary)',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                }}
              >
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white reveal">
        <div className="section-header">
          <h2>Why Choose Janaki Digital?</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            We combine technical expertise, industry best practices, and a
            client-first approach to deliver transformative solutions.
          </p>
        </div>

        <div className="grid">
          <div className="card reveal">
            <h3>Expert Team</h3>
            <p>
              Our engineers and consultants bring years of experience across
              diverse industries and technologies.
            </p>
          </div>

          <div className="card reveal" style={{ transitionDelay: '100ms' }}>
            <h3>Custom Solutions</h3>
            <p>
              Every project is tailored to your specific needs, not off-the-shelf
              implementations.
            </p>
          </div>

          <div className="card reveal" style={{ transitionDelay: '200ms' }}>
            <h3>24/7 Support</h3>
            <p>
              Dedicated support team ensures your systems are always running
              smoothly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
