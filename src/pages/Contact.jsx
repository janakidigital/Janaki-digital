import { useState, useEffect } from 'react';
import '../styles/globals.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission (integrate with backend or email service)
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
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
          Contact{' '}
          <span
            style={{
              background:
                'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Hub
          </span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          Ready to modernize your infrastructure? Reach out to our engineering
          team.
        </p>
      </section>

      <section className="section-pad bg-gray">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '4rem',
            maxWidth: '1200px',
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '2rem' }}>
              <div
                style={{
                  width: '45px',
                  height: '45px',
                  background: 'rgba(212,0,0,0.1)',
                  borderRadius: '10px',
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
                  style={{ width: '20px', height: '20px' }}
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.3rem', color: 'var(--text-main)' }}>Email Us</h3>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                  janakidigitalsolutions@gmail.com
                  <br />
                  Support & General Inquiries
                </p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '2rem' }}>
              <div
                style={{
                  width: '45px',
                  height: '45px',
                  background: 'rgba(212,0,0,0.1)',
                  borderRadius: '10px',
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
                  style={{ width: '20px', height: '20px' }}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.3rem', color: 'var(--text-main)' }}>Call Us</h3>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                  +977 9700227418
                  <br />
                  Mon-Fri, 9am - 6pm
                </p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '2rem' }}>
              <div
                style={{
                  width: '45px',
                  height: '45px',
                  background: 'rgba(212,0,0,0.1)',
                  borderRadius: '10px',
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
                  style={{ width: '20px', height: '20px' }}
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.3rem', color: 'var(--text-main)' }}>Headquarters</h3>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                  Bengaluru, India
                  <br />
                  Enterprise Digital Operations
                </p>
              </div>
            </div>
          </div>

          <div className="card reveal" style={{ padding: '3rem', transitionDelay: '100ms' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
              Send a Message
            </h2>
            <p style={{ marginBottom: '2.5rem', color: 'var(--text-muted)' }}>
              Fill out the form below and we will get back to you shortly.
            </p>

            {submitted && (
              <div
                style={{
                  padding: '1rem',
                  marginBottom: '1.5rem',
                  background: 'rgba(0, 200, 0, 0.1)',
                  color: 'var(--brand-primary)',
                  borderRadius: '8px',
                  border: '1px solid rgba(0, 200, 0, 0.2)',
                }}
              >
                ✓ Message sent! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-main)',
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    outline: 'none',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-main)',
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    outline: 'none',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-main)',
                  }}
                >
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+977 9700227418"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    outline: 'none',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-main)',
                  }}
                >
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    outline: 'none',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                    color: 'var(--text-main)',
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  required
                  rows="5"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    outline: 'none',
                    background: '#f8fafc',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                  }}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
