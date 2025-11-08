import { useState, type FormEvent } from 'react';
import type { ContactFormData } from '../types/content';

interface ContactFormProps {
  settings: {
    title: string;
    description: string;
    mapEmbedUrl: string;
    address: string;
    phone: string;
  };
  whatsappLink: string;
  companyEmail: string;
}

export default function ContactForm({ settings, whatsappLink, companyEmail }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      // Simulate form submission - in production, this would send to your backend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For now, just log the data
      console.log('Form submitted:', formData);
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again or contact us directly.');
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">{settings.title}</h2>
        <p className="section-subtitle">{settings.description}</p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3 className="info-title">Email Us</h3>
              <a href={`mailto:${companyEmail}`} className="info-link">
                {companyEmail}
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📱</div>
              <h3 className="info-title">WhatsApp</h3>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="info-link">
                Chat with us on WhatsApp
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3 className="info-title">Visit Us</h3>
              <p className="info-text">{settings.address}</p>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3 className="info-title">Call Us</h3>
              <a href={`tel:+91${settings.phone}`} className="info-link">
                +91 {settings.phone}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                className="form-textarea"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                placeholder="Tell us how we can help you..."
              />
            </div>

            {status === 'success' && (
              <div className="alert alert-success">
                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="alert alert-error">
                ✗ {errorMessage}
              </div>
            )}

            <button
              type="submit"
              className="form-submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="map-container">
          <iframe
            src={settings.mapEmbedUrl}
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: '20px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Queens Care Laboratories Location"
          />
        </div>
      </div>
    </section>
  );
}
