import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { site } from '../data/site';
import {
  services,
  budgetOptions,
  GENERAL_ENQUIRY,
  getServiceBySlug,
} from '../data/services';
import '../styles/contact.css';

const initialForm = {
  name: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
  website: '', // honeypot
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const serviceOptions = useMemo(
    () => [...services.map((s) => s.title), GENERAL_ENQUIRY],
    []
  );

  useEffect(() => {
    const slug = searchParams.get('service');
    const product = searchParams.get('product');

    if (slug === 'general') {
      setForm((prev) => ({ ...prev, service: GENERAL_ENQUIRY }));
    } else if (slug) {
      const match = getServiceBySlug(slug);
      if (match) {
        setForm((prev) => ({ ...prev, service: match.title }));
      }
    }

    if (product) {
      setForm((prev) => ({
        ...prev,
        service: prev.service || GENERAL_ENQUIRY,
        message: prev.message.trim()
          ? prev.message
          : `I am interested in: ${product}. Please share availability and details.`,
      }));
    }
  }, [searchParams]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    else if (form.name.trim().length > 100) next.name = 'Name is too long';

    if (!form.phone.trim()) next.phone = 'Phone is required';
    else if (!/^(\+?\d[\d\s\-()]{6,18}\d)$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid phone number';
    }

    if (!form.service) next.service = 'Please select a service';
    if (!form.budget) next.budget = 'Please select a budget range';

    if (!form.message.trim()) next.message = 'Message is required';
    else if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters';
    } else if (form.message.trim().length > 2000) {
      next.message = 'Message must be under 2000 characters';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    // Honeypot — silently ignore bots
    if (form.website) return;

    if (!validate()) return;

    setSubmitting(true);

    const text = [
      'Hello Zar-e-Fishan Interiors,',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Budget: ${form.budget}`,
      '',
      'Message:',
      form.message.trim(),
    ].join('\n');

    const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(href, '_blank', 'noopener,noreferrer');

    setStatus({
      type: 'success',
      message: 'Opening WhatsApp with your enquiry…',
    });
    setForm({ ...initialForm, service: '', budget: '' });
    setSubmitting(false);
  };

  return (
    <>
      <SEO
        title="Contact Us | ZAR-E-FISHAN INTERIORS"
        description="Let's create something beautiful. Contact Zar-e-Fishan Interiors in DHA Phase V, Karachi."
      />

      <section
        className="contact-page"
        style={{
          '--contact-image': "url('/images/home/contact-hero.jpg')",
        }}
      >
        <div className="container contact-page__grid">
          <motion.div
            className="contact-page__info"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="section-label">Contact</p>
            <h1>
              Let&apos;s Create <em>Something Beautiful</em>
            </h1>
            <p className="contact-page__lead">
              Tell us about your space and vision. We&apos;ll help you shape a refined,
              practical plan with premium materials and careful execution.
            </p>

            <ul className="contact-page__details">
              <li>
                <span className="contact-page__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6.5 4.5h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3A2 2 0 0 1 17.5 19 13.5 13.5 0 0 1 4 5.5 2 2 0 0 1 6.5 4.5Z" />
                  </svg>
                </span>
                <div>
                  <strong>Phone</strong>
                  <a href={site.phoneHref}>{site.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-page__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-page__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                </span>
                <div>
                  <strong>Location</strong>
                  <span>
                    {site.addressLines.map((line) => (
                      <span key={line} className="address-line">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.form
            className="contact-card"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            <h2>Send a Message</h2>

            <div className="contact-card__row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <span id="name-error" className="field-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="03XX-XXXXXXX"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && (
                  <span id="phone-error" className="field-error">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="contact-card__row">
              <div className="form-field">
                <label htmlFor="service">Service</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span id="service-error" className="field-error">
                    {errors.service}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="budget">Budget (PKR)</label>
                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? 'budget-error' : undefined}
                >
                  <option value="">Select a budget range</option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <span id="budget-error" className="field-error">
                    {errors.budget}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Tell us about your space and vision..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <span id="message-error" className="field-error">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Honeypot — hidden from users */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={onChange}
              />
            </div>

            {status.message && (
              <div className={`form-status form-status--${status.type}`} role="status">
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary contact-card__submit"
              disabled={submitting}
            >
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
};

export default Contact;
